import React, {useEffect, useMemo, useState} from 'react';
import {View, ScrollView, StyleProp, ViewStyle} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';

import {DrawerNavigation} from '../navigation';
import {Button, Content, CustomizableSkeleton} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {
  useGetActiveDebt,
  useGetDebtComparision,
  useGetPaymentSchedule,
  useTheme,
  useUpdateDebtPaymentStatus,
} from '../hooks';
import useGetDebtChartData from '../hooks/useGetDebtChartData';
import {IBills} from '../hooks/index.type';

import {SCREEN_HEIGHT} from '../theme/layout';
import {scale} from '../theme/scale';
import useDebtStyle from '../components/pages/Debt/useDebtStyle';
import {
  ActiveDebts,
  DebtSummary,
  PaymentSchedule,
} from '../components/pages/Debt';
import DebtChart from '../components/pages/Debt/DebtChart';
import { isPlatformIos } from '../utils/helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export interface IfilterState {
  startDate: string;
  endDate: string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '';
}

export interface LoaderProps {
  loading: boolean;
  skeletonStyle: StyleProp<ViewStyle>;
  children: React.ReactNode;
  card?: number;
}

const DebtManagement = () => {
  // Hooks
  const {styles} = useDebtStyle();
  const {Colors, Fonts} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();

  const [selectedTab, setSelectedTab] = useState<
    'snowballMethod' | 'avalancheMethod'
  >('snowballMethod');
  const [selectedBill, setSelectedBill] = useState<IBills | null>(null);
  const [currentBottomSheet, setCurrentBottomSheet] = useState<
    'addEdit' | 'calendar' | 'selectStartDate' | 'selectEndDate' | ''
  >('');
  const [filterDates, setFilterDates] = useState({startDate: '', endDate: ''});

  const {activeDebt, isActiveDebtLoading, getActiveDebts} = useGetActiveDebt();
  const {isDebtComparisionLoading, getDebtComparision} =
    useGetDebtComparision();
  const {isPaymentScheduleLoading, getPaymentSchedule} =
    useGetPaymentSchedule();
  const {isDebtChartDataLoading, getDebtChartData} = useGetDebtChartData();
  const {updateDebtPaymentStatus, updatePaymentStatusLoading} =
    useUpdateDebtPaymentStatus(selectedBill?._id);

  // Side Effects
  useEffect(() => {
    if (!selectedBill?._id) return;

    const updateAndRefresh = async () => {
      await updateDebtPaymentStatus({
        ...selectedBill,
        status: 'Paid',
        type: 'email',
      });
      setSelectedBill(null);
      await Promise.all([
        getActiveDebts(),
        getDebtChartData(),
        getDebtComparision(),
      ]);
    };

    updateAndRefresh();
  }, [selectedBill]);

  // Aggregate loading state
  const isLoading = useMemo(
    () =>
      isActiveDebtLoading ||
      isPaymentScheduleLoading ||
      isDebtComparisionLoading ||
      updatePaymentStatusLoading ||
      isDebtChartDataLoading,
    [
      isActiveDebtLoading,
      isPaymentScheduleLoading,
      isDebtComparisionLoading,
      updatePaymentStatusLoading,
      isDebtChartDataLoading,
    ],
  );

  // Button Tabs
  const tabButtons: ButtonProps[] = (
    ['snowballMethod', 'avalancheMethod'] as const
  ).map(type => ({
    label: type === 'snowballMethod' ? 'Snowball Method' : 'Avalanche Method',
    withGradient: false,
    containerStyle:[ isPlatformIos()? {} : { width:"46%" }],
    style: [
      styles.button,
      {
        backgroundColor:
          selectedTab === type ? Colors.backgroundColor2 : Colors.black,
        borderColor: selectedTab === type ? Colors.primaryColor : Colors.grey,
      },
    ],
    textStyle: {
      ...Fonts.sz12,
      color: selectedTab === type ? Colors.primaryColor : Colors.white,
    },
    onPress: () => {
      setSelectedTab(type);
      setCurrentBottomSheet('');
    },
  }));

  // Bottom Sheet Logic
  const getBottomSheetDetails = () => {
    const emptyContent = <></>;
    let text = '';
    if (currentBottomSheet === 'selectStartDate') {
      text = 'Select start date';
    } else if (currentBottomSheet === 'selectEndDate') {
      text = 'Select end date';
    }

    return {
      text,
      content: emptyContent,
      contentHeight: 560,
      handleClose: () => setCurrentBottomSheet(''),
    };
  };

  const LoadingOrContent = ({loading, skeletonStyle, children}: LoaderProps) =>
    loading ? (
      <CustomizableSkeleton card={1} style={skeletonStyle} />
    ) : (
      <>{children}</>
    );

  // Render
  return (
    <Content
      onBackPress={() => navigation.goBack()}
      headerText="Debt Management"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={!!currentBottomSheet}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={false}
        //showsVerticalScrollIndicator={false}
        style={{height: SCREEN_HEIGHT - scale(185)}}>
        <LoadingOrContent
          loading={isLoading}
          skeletonStyle={styles.addDebtButtonSkeleton}>
          <Button
            onPress={() => navigation.navigate('AddDebt', {id: undefined})}
            withGradient={false}
            style={styles.addDebtButton}
            label="Add a Debt +"
            textStyle={styles.addDebtText}
          />
        </LoadingOrContent>

        <LoadingOrContent
          loading={isLoading}
          skeletonStyle={styles.tabContainerSkeleton}>
          <View style={styles.tabContainer}>
            {tabButtons.map(button => (
              <Button key={button.label} {...button} />
            ))}
          </View>
        </LoadingOrContent>

        <DebtSummary loading={isLoading} activeTab={selectedTab} />

        <ActiveDebts
          loading={isLoading}
          activeDebt={activeDebt}
          onMarkPaid={bill => {
            setSelectedBill(bill);
            getActiveDebts();
          }}
        />

        <PaymentSchedule loading={isLoading} />

        <DebtChart
          loading={isLoading}
          filterDates={filterDates}
          setfilterDates={setFilterDates}
          handleCustomFilter={() => setCurrentBottomSheet('calendar')}
        />
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default DebtManagement;

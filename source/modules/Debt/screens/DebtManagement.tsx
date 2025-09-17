import React, {useEffect, useMemo, useState} from 'react';
import {View, ScrollView, StyleProp, ViewStyle} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {DrawerNavigation} from '../../../navigation';
import {
  BannerAdComponent,
  Button,
  Content,
  CustomizableSkeleton,
} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {
  useGetActiveDebt,
  useGetDebtComparision,
  useGetPaymentSchedule,
  useUpdateDebtPaymentStatus,
} from '../hooks';
import useGetDebtChartData from '../hooks/useGetDebtChartData';
import {verticalScale} from '../../../theme/scale';
import {useDebtStyle} from '../components';
import {
  ActiveDebts,
  DebtSummary,
  PaymentSchedule,
  DebtChart,
} from '../components';
import {isPlatformIos} from '../../../utils/helper';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import adUnits from '../../../utils/bannerAdsId';
import {useTheme} from '../../../hooks';
import {IBills} from '../../Bills/types';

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
  cardWidth?: number;
  cardHeight?: number;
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

  useEffect(() => {
    if (!selectedBill?._id) {
      return;
    }
    const updateAndRefresh = async () => {
      try {
        await updateDebtPaymentStatus({
          ...selectedBill,
          status: 'Paid',
          type: 'email',
        });

        CrashReporter.logEvent('Debt marked as paid', {
          debtId: selectedBill._id,
          name: selectedBill.name,
          amount: selectedBill.amount,
        });

        setSelectedBill(null);

        await Promise.all([
          getActiveDebts(),
          getDebtChartData(),
          getDebtComparision(),
        ]);

        CrashReporter.logEvent('Debt data refreshed after payment');
      } catch (error) {
        CrashReporter.reportScreenError('DebtManagement', error, {
          reason: 'Failed to update debt payment',
        });
      }
    };
    updateAndRefresh();
  }, [selectedBill]);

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

  const tabButtons: ButtonProps[] = (
    ['snowballMethod', 'avalancheMethod'] as const
  ).map(type => ({
    label: type === 'snowballMethod' ? 'Snowball Method' : 'Avalanche Method',
    withGradient: false,
    containerStyle: [isPlatformIos() ? {} : {width: '46%'}],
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
      CrashReporter.logEvent('Changed DebtManagement tab', {tab: type});
    },
  }));

  const getBottomSheetDetails = () => {
    const emptyContent = <></>;
    let text = '';
    if (currentBottomSheet === 'selectStartDate') {
      text = 'Select start date';
    } else if (currentBottomSheet === 'selectEndDate') {
      text = 'Select end date';
    }

    if (currentBottomSheet) {
      CrashReporter.logEvent('Opened bottom sheet', {
        sheet: currentBottomSheet,
      });
    }

    return {
      text,
      content: emptyContent,
      contentHeight: verticalScale(560),
      handleClose: () => {
        setCurrentBottomSheet('');
        CrashReporter.logEvent('Closed bottom sheet');
      },
    };
  };

  const LoadingOrContent = ({loading, skeletonStyle, children}: LoaderProps) =>
    loading ? (
      <CustomizableSkeleton card={1} style={skeletonStyle} />
    ) : (
      <>{children}</>
    );

  return (
    <Content
      onBackPress={() => {
        navigation.goBack();
        CrashReporter.logEvent('Navigated back from DebtManagement');
      }}
      headerText="Debt Management"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={!!currentBottomSheet}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flex: 1}}>
        <LoadingOrContent
          loading={isLoading}
          skeletonStyle={styles.addDebtButtonSkeleton}>
          <Button
            onPress={() => {
              navigation.navigate('AddDebt', {id: undefined});
              CrashReporter.logEvent('Navigated to AddDebt');
            }}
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
            CrashReporter.logEvent('Triggered mark as paid', {
              debtId: bill._id,
              name: bill.name,
            });
          }}
        />

        <PaymentSchedule loading={isLoading} />

        <DebtChart
          loading={isLoading}
          filterDates={filterDates}
          setfilterDates={setFilterDates}
          handleCustomFilter={() => {
            setCurrentBottomSheet('calendar');
            CrashReporter.logEvent('Opened custom filter calendar');
          }}
        />

        <BannerAdComponent adUnitId={adUnits.debtManagementBanner} />
      </View>
    </Content>
  );
};

export default DebtManagement;

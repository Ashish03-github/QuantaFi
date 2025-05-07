import {View, ScrollView, StyleProp, ViewStyle} from 'react-native';
import React, { useCallback, useState} from 'react';
import { useFocusEffect, useNavigation} from '@react-navigation/native';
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
import { SCREEN_HEIGHT } from '../theme/layout';
import useDebtStyle from '../components/pages/Debt/useDebtStyle';
import { scale } from '../theme/scale';
import { 
  ActiveDebts, 
  DebtSummary, 
  PaymentSchedule, 
} from '../components/pages/Debt';
import DebtChart from '../components/pages/Debt/DebtChart';
import { IBills } from '../hooks/index.type';
import useGetDebtChartData from '../hooks/useGetDebtChartData';

export interface IfilterState {
  startDate: string;
  endDate: string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder:'asc' | 'desc' | ''
}

export interface LoaderProps{
  loading:boolean,
  skeletonStyle:StyleProp<ViewStyle>,
  children:React.ReactNode,
  card?:number
}

const DebtManagement = () => {


  // Logics Section
  const {styles} = useDebtStyle();
  const {Colors,Fonts} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedTab, setSelectedTab] = useState<'snowballMethod' | 'avalancheMethod'>('snowballMethod');


  // hooks
  // const { isActiveDebtLoading } = useGetActiveDebt()
  const { updatePaymentStatusLoading } = useUpdateDebtPaymentStatus()
  const { isDebtChartDataLoading, getDebtChartData } = useGetDebtChartData()
  const { isPaymentScheduleLoading, getPaymentSchedule } = useGetPaymentSchedule()
  const { isDebtComparisionLoading, getDebtComparision } = useGetDebtComparision()
  const { activeDebt, isActiveDebtLoading, getActiveDebts } = useGetActiveDebt();

  const [selectedBill, setSelectedBill] = useState<IBills | null>(null);
  const { updateDebtPaymentStatus } = useUpdateDebtPaymentStatus(selectedBill?._id);


  // useFocusEffect(()=>{
  //     getDebtComparision(),
  //     getDebtChartData(),
  //     getActiveDebts(),
  //     getPaymentSchedule()
  // })

  React.useEffect(() => {
    if (selectedBill?._id) {
      const updateAndRefresh = async () => {
        const payload = {
          ...selectedBill,
          status: 'Paid',
          type: 'email',
        };
        await updateDebtPaymentStatus(payload);
        setSelectedBill(null);
        await getActiveDebts();
        // await getDebtChartData()
        // await getDebtComparision()
      };

      updateAndRefresh();
    }
  }, [selectedBill]);

  const loadingStatus = React.useMemo(() => {
    setIsLoading (
      isActiveDebtLoading ||
      isPaymentScheduleLoading ||
      isDebtComparisionLoading || 
      updatePaymentStatusLoading || 
      isDebtChartDataLoading
    );
  }, [
      isActiveDebtLoading,
      isPaymentScheduleLoading,
      isDebtComparisionLoading,
      updatePaymentStatusLoading,
      isDebtChartDataLoading
  ]);

  const [filterDates, setfilterDates] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});

  const buttons: ButtonProps[] = [
    {
      label: 'Snowball Method',
      withGradient: false,
      style: [
        styles.button,
        {
          backgroundColor:
            selectedTab === 'snowballMethod'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'snowballMethod'
              ? Colors.primaryColor
              : Colors.grey,
        },
      ],
      textStyle: {
        ...Fonts.sz12,
        color:
          selectedTab === 'snowballMethod' 
            ? Colors.primaryColor 
            : Colors.white,
      },
      onPress: () => handleTabChange('snowballMethod'),
    },
    {
      label: 'Avalanche Method',
      withGradient: false,
      style: [
        styles.button,
        {
          backgroundColor:
            selectedTab === 'avalancheMethod'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'avalancheMethod' ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: {
        ...Fonts.sz12,
        color:
          selectedTab === 'avalancheMethod' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => handleTabChange('avalancheMethod'),
    },
  ];

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | 'selectStartDate' | 'selectEndDate' | ''
  >('');

  const handleTabChange = (tab: 'snowballMethod' | 'avalancheMethod') => {
    setSelectedTab(tab);
    setCurrentBottomSheet('');
  };

  // UI Section 
  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: 500,
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'selectStartDate':
        returnValue.text = 'Select start date ';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          // <SingleDatePicker
          //   minDate={selectedTab === 'Upcoming Bills' ? Date.now() : ''}
          //   maxDate={selectedTab === 'Past Bills' ? Date.now() : ''}
          //   todayBackgroundColor={'black'}
          //   handleSubmit={date => {
          //     setFilterState(prev => ({
          //       ...prev,
          //       startDate: prev.startDate === date ? '' : date,
          //       endDate: prev.endDate,
          //     }));
          //     setCurrentBottomSheet('');
          //   }}
          // />
          <></>
        );
        returnValue.contentHeight = 500;
        break;
      case 'selectEndDate':
        returnValue.text = 'Select end date ';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          // <SingleDatePicker
          //   minDate={
          //     selectedTab === 'Upcoming Bills' ? filterState.startDate : ''
          //   }
          //   maxDate={selectedTab === 'Past Bills' ? Date.now() : ''}
          //   handleSubmit={date => {
          //     setFilterState(prev => ({
          //       ...prev,
          //       endDate: prev.endDate === date ? '' : date,
          //       startDate: prev.startDate,
          //     }));
          //     setCurrentBottomSheet('');
          //   }}
          // />
          <></>
        );
        returnValue.contentHeight = 500;
        break;
      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
  };

  const LoadingOrContent = ({ loading, skeletonStyle, children }:LoaderProps) => {
    return loading ? <CustomizableSkeleton card={1} style={skeletonStyle} /> : children;
  };

  return (
    <Content
      onBackPress={() => navigation.goBack()}
      headerText="Debt Management"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <ScrollView
        nestedScrollEnabled={false}
        showsVerticalScrollIndicator={false}
        style={{height:SCREEN_HEIGHT - scale(230)}}
      >

        <LoadingOrContent 
          loading={isLoading} 
          skeletonStyle={styles.addDebtButtonSkeleton}>
          <Button
            onPress={() => navigation.navigate('AddDebt',{id:undefined})}
            withGradient={ false }
            style={styles.addDebtButton}
            label={'Add a Debt +'}
            textStyle={styles.addDebtText}
          />
        </LoadingOrContent>

        {/* tabs */}
        <LoadingOrContent 
          loading={isLoading}
          skeletonStyle={styles.tabContainerSkeleton}>
            <View style={styles.tabContainer}>
              {buttons.map(button => (
                <Button key={button.label} {...button} />
              ))}
            </View>
        </LoadingOrContent>

        <DebtSummary loading={isLoading} activeTab={selectedTab} />

        <ActiveDebts 
          loading={isLoading} 
          activeDebt={activeDebt} 
          onMarkPaid={(bill) => {
            setSelectedBill(bill)
            getActiveDebts()
          }} 
        />

        <PaymentSchedule loading={isLoading} />

        <DebtChart
          loading={isLoading}
          filterDates={filterDates}
          setfilterDates={setfilterDates}
          handleCustomFilter={() => setCurrentBottomSheet('calendar')}
        />

      </ScrollView>
    </Content>
  );
};
export default DebtManagement;

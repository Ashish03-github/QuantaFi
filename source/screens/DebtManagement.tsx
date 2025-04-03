import {View, ScrollView, StyleProp, ViewStyle} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';

import {Button, Content, CustomizableSkeleton} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {IBills, ISaveBillRes} from '../hooks/index.type';
import {
  useGetActiveDebt,
  useGetDebtSummary,
  useGetPaymentSchedule,
  useTheme, 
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
  // ============================== Logics Section =============================
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors,Fonts} = useTheme();
  const {styles} = useDebtStyle();
  const [selectedTab, setSelectedTab] = useState<
    'Snowball Method' | 'Avalanche Method'
  >('Snowball Method');


  // hooks
  const { isActiveDebtLoading } = useGetActiveDebt()
  const { isDebtSummaryLoading } = useGetDebtSummary()
  const { isPaymentScheduleLoading } = useGetPaymentSchedule()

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
            selectedTab === 'Snowball Method'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'Snowball Method'
              ? Colors.primaryColor
              : Colors.grey,
        },
      ],
      textStyle: {
        ...Fonts.sz12,
        color:
          selectedTab === 'Snowball Method' 
            ? Colors.primaryColor 
            : Colors.white,
      },
      onPress: () => handleTabChange('Snowball Method'),
    },
    {
      label: 'Avalanche Method',
      withGradient: false,
      style: [
        styles.button,
        {
          backgroundColor:
            selectedTab === 'Avalanche Method'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'Avalanche Method' ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: {
        ...Fonts.sz12,
        color:
          selectedTab === 'Avalanche Method' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => handleTabChange('Avalanche Method'),
    },
  ];

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | 'selectStartDate' | 'selectEndDate' | ''
  >('');

  const handleTabChange = (tab: 'Snowball Method' | 'Avalanche Method') => {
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
        showsVerticalScrollIndicator={false}
        style={{height:SCREEN_HEIGHT - scale(190)}}
      >

        <LoadingOrContent loading={ isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading} skeletonStyle={styles.addDebtButtonSkeleton}>
          <Button
            onPress={() => navigation.navigate('AddDebt')}
            withGradient={false}
            style={styles.addDebtButton}
            label={'Add a Debt +'}
            textStyle={styles.addDebtText}
          />
        </LoadingOrContent>

        {/* tabs */}
        <LoadingOrContent loading={ isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading} skeletonStyle={styles.tabContainerSkeleton}>
          <View style={styles.tabContainer}>
            {buttons.map(button => (
              <Button key={button.label} {...button} />
            ))}
          </View>
        </LoadingOrContent>

        {/* Remaining Debt And Interest */}
        <DebtSummary />

        {/* Active Debts List */}
        <ActiveDebts />

        {/* Payment Schedule */}
        <PaymentSchedule />

        <View style={{height:scale(300),marginTop:scale(10)}}>
          <DebtChart
            filterDates={filterDates}
            setfilterDates={setfilterDates}
            handleCustomFilter={() => setCurrentBottomSheet('calendar')}
          />
        </View>

      </ScrollView>
    </Content>
  );
};
export default DebtManagement;

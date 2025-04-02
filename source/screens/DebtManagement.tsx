import {View, Text, FlatList} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';

import {Button, Content, CustomizableSkeleton} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {BillCategories} from '../components/pages/Bills/AddBills';
import SingleDatePicker from '../components/common/SingleDatePicker';
import {IBills, ISaveBillRes} from '../hooks/index.type';
import {
  useTheme, 
  useToast,
  useGetCategory, 
  useGetActiveDebt, 
  useGetDebtSummary,
  useGetPaymentSchedule, 
} from '../hooks';
import useGetPastBills from '../hooks/useGetPastBills';
import useGetUpcomingBills from '../hooks/useGetUpcomingBills';
import { SCREEN_HEIGHT } from '../theme/layout';
import useDebtStyle from '../components/pages/Debt/useDebtStyle';
import { scale } from '../theme/scale';
import { DebtCard, PaymentScheduleItem } from '../components/pages/Debt';

export interface IfilterState {
  startDate: string;
  endDate: string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder:'asc' | 'desc' | ''
}

const DebtManagement = () => {
  // ============================== Logics Section =============================
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors,Fonts} = useTheme();
  const {styles} = useDebtStyle();
  const [selectedTab, setSelectedTab] = useState<
    'Snowball Method' | 'Avalanche Method'
  >('Snowball Method');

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

  const [dropDownCategories, setDropDownCategories] = useState<
    BillCategories[]
  >([]);

  const { isDebtSummaryLoading,summary } = useGetDebtSummary()
  const { activeDebt, isActiveDebtLoading } = useGetActiveDebt()
  const { schedules } = useGetPaymentSchedule()
  const {categories} = useGetCategory();


  React.useEffect(() => {
    let temCategories: BillCategories[] = [];
    if (categories?.categories.length) {
      temCategories = categories?.categories.map(cat => {
        return {
          label: cat,
          value: cat,
        };
      });
    }
    setDropDownCategories(temCategories);
  }, [categories]);

  const handleTabChange = (tab: 'Snowball Method' | 'Avalanche Method') => {
    setSelectedTab(tab);
    setCurrentBottomSheet('');
  };

  const navigateToUpdateBills = (item: IBills) => {
    navigation.navigate('AddBill', {data: item});
  };

  // ============================= UI Section =============================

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
  
  const renderActiveDebts = () => {
    let data = 
      selectedTab === 'Snowball Method' 
        ? summary?.methods.snowball 
        : summary?.methods.avalanche;

    return (
      <View style={{height:scale(310)}}>
        <FlatList
          data={activeDebt}
          showsVerticalScrollIndicator={false}
          renderItem={({item})=><DebtCard item={item} />}
        />
      </View>
    );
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
      <View style={{height: SCREEN_HEIGHT}}>
        <Button
          onPress={() => navigation.navigate('AddBill', {data: undefined})}
          withGradient={false}
          style={styles.addDebtButton}
          label={'Add a Debt +'}
          textStyle={styles.addDebtText}
        />

        {/* tabs */}
        <View style={styles.tabContainer}>
          {' '}
          {buttons.map(button => (
            <Button key={button.label} {...button} />
          ))}
        </View>

        {/* Remaining Debt And Interest */}
        <View style={styles.alltypeOfSortingContainer}>
          <View style={styles.remainingDebtAndInterestContainer}>
            <View style={styles.remainingDebtAndInterestItem}>
              <Text style={styles.remainingDebtText}>Total remaining debt</Text>
              <Text style={styles.remainingAmountText}>{summary?.totalRemainingDebt}</Text>
            </View>
            <View style={styles.remainingDebtAndInterestItem}>
              <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
              <Text style={styles.remainingAmountText}>{summary?.totalRemainingDebt}</Text>
            </View>
          </View>

          <Text style={styles.estimatedTimeText}>
            Estimated time to become debt-free is 
            <Text style={styles.monthAndSavedAmountText}> {summary?.estimatedDebtFreeTime}</Text>
          </Text>

          <Text style={styles.savedInterestText}>
            Total Interest Saved 
            <Text style={styles.monthAndSavedAmountText}> {summary?.methods.avalanche.totalInterestPaid}</Text>
          </Text>
        </View>

        {/* Bills List */}
        { 
          isDebtSummaryLoading || isActiveDebtLoading 
          ? (
              <View style={{height:scale(310)}}>
                <CustomizableSkeleton 
                  card={3} 
                  cardHeight={90} 
                  style={{marginTop:scale(10)}} 
                />
              </View>
            ) 
            : activeDebt?.length !== 0 ? (
              renderActiveDebts()
            ) : (
                <View style={styles.noItemFountContainer}>
                  <Text
                    style={
                      styles.messageText
                    }>Not Found</Text>
                </View>
            )}

        {/* Payment Schedule */}
        <View style={{height:scale(160)}}>
          <Text style={styles.monthlyHeadingText}>Monthly Payment Schedule</Text>

          <FlatList
            data={schedules}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.headingContainer}>
                <View style={styles.monthHeadingContainer}>
                  <Text style={styles.tableHeadingText}>Month</Text>
                </View>
                <View style={styles.principleAndInterestContainer}>
                  <View style={styles.principleContainer}>
                    <Text style={styles.tableHeadingText}>Principal</Text>
                  </View>
                  <View style={styles.principleContainer}>
                    <Text style={styles.tableHeadingText}>Interest</Text>
                  </View>
                </View>
              </View>
            }
            renderItem={({item})=>(<PaymentScheduleItem item={item} />)}
          />

        </View>
      </View>
    </Content>
  );
};
export default DebtManagement;

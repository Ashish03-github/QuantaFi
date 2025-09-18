import {View, Text, FlatList} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {BannerAdComponent, Button, Content} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {BillCategories} from '../components/AddBills';
import SingleDatePicker from '../../../components/common/SingleDatePicker';
import {BillCard, FilterSection, BillScreenSkeleton} from '../components';
import {useBillStyles} from '../styles';
import {IBills} from '../types';
import {useUpdatePaymentStatusNew} from '../hooks';
import {useTheme} from '../../../hooks';
import {useGetCategory} from '../../Budget/hooks';
import useGetPastBills from '../hooks/useGetPastBills';
import useGetUpcomingBills from '../hooks/useGetUpcomingBills';
import {scale, verticalScale} from '../../../theme/scale';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import adUnits from '../../../utils/bannerAdsId';

export interface IfilterState {
  startDate: Date | string;
  endDate: Date | string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '';
}

type BottomSheetType =
  | ''
  | 'selectStartDate'
  | 'selectEndDate'
  | 'addEdit'
  | 'calendar';

const BillScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors} = useTheme();
  const {styles} = useBillStyles();
  const [selectedTab, setSelectedTab] = useState<
    'Upcoming Bills' | 'Past Bills'
  >('Upcoming Bills');

  const buttons: ButtonProps[] = [
    {
      label: 'Upcoming Bills',
      withGradient: false,
      containerStyle: {width: '46%'},
      style: [
        styles.button,
        {
          backgroundColor:
            selectedTab === 'Upcoming Bills'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'Upcoming Bills'
              ? Colors.primaryColor
              : Colors.grey,
        },
      ],
      textStyle: {
        fontSize: scale(12),
        color:
          selectedTab === 'Upcoming Bills' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => handleTabChange('Upcoming Bills'),
    },
    {
      label: 'Past Bills',
      withGradient: false,
      containerStyle: {width: '46%'},
      style: [
        styles.button,
        {
          backgroundColor:
            selectedTab === 'Past Bills'
              ? Colors.backgroundColor2
              : Colors.black,
          borderColor:
            selectedTab === 'Past Bills' ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: {
        fontSize: scale(12),
        color:
          selectedTab === 'Past Bills' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => handleTabChange('Past Bills'),
    },
  ];

  const [currentButtomSheet, setCurrentBottomSheet] =
    React.useState<BottomSheetType>('');
  const [isSortingVisible, setIsSortingVisible] = useState(false);
  const [selectedBill, setSelectedBill] = React.useState<IBills>();
  const [dropDownCategories, setDropDownCategories] = useState<
    BillCategories[]
  >([]);
  const initialFilterState: IfilterState = {
    startDate: '',
    endDate: '',
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  };
  const [filterState, setFilterState] = useState<IfilterState>({
    startDate: new Date(),
    endDate: new Date(),
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  });
  const [selectedStartDate, setSelectedStartDate] = React.useState<
    Date | string
  >('');
  const [selectedEndDate, setSelectedEndDate] = React.useState<Date | string>(
    '',
  );
  const {categories} = useGetCategory();
  const {isPastBillsLoading, pastBills, getPastBills} =
    useGetPastBills(filterState);
  const {isUpcomingBillsLoading, upcomingBills, getUpcomingBills} =
    useGetUpcomingBills(filterState);
  const {updatePaymentStatusLoading, updatePaymentStatus} =
    useUpdatePaymentStatusNew();

  useFocusEffect(
    useCallback(() => {
      setFilterState(initialFilterState);
    }, []),
  );

  React.useEffect(() => {
    let tempCategories: BillCategories[] = [];
    if (categories?.categories.length) {
      tempCategories = categories.categories.map(cat => ({
        label: cat,
        value: cat,
      }));
    }
    setDropDownCategories(tempCategories);
  }, [categories]);

  const handleTabChange = (tab: 'Upcoming Bills' | 'Past Bills') => {
    setSelectedTab(tab);
    setCurrentBottomSheet('');
    setFilterState(initialFilterState);
    CrashReporter.logEvent('Tab Changed', {tab});
  };

  const navigateToUpdateBills = (item: IBills) => {
    navigation.navigate('AddBill', {data: item});
    CrashReporter.logEvent('Edit Bill Opened', {billId: item._id});
  };

  const onSortPress = () => {
    setIsSortingVisible(prev => !prev);
    CrashReporter.logEvent('Sorting Toggled', {visible: !isSortingVisible});
  };

  const onClosePress = () => {
    if (currentButtomSheet === 'selectStartDate' && selectedStartDate) {
      setFilterState(prev => ({...prev, startDate: selectedStartDate}));
      CrashReporter.logEvent('StartDate Selected', {
        startDate: selectedStartDate,
      });
    } else if (currentButtomSheet === 'selectEndDate' && selectedEndDate) {
      setFilterState(prev => ({...prev, endDate: selectedEndDate}));
      CrashReporter.logEvent('EndDate Selected', {endDate: selectedEndDate});
    }
    setCurrentBottomSheet('');
    CrashReporter.logEvent('BottomSheet Closed', {type: currentButtomSheet});
  };

  const handleMarkAsPaid = async (bill: IBills) => {
    if (!bill?._id) {
      return;
    }
    const updatedBill = {...bill, status: 'Paid', type: 'email'};
    try {
      CrashReporter.logEvent('MarkBillAsPaid Attempted', {billId: bill._id});
      await updatePaymentStatus(updatedBill);
      await getUpcomingBills();
      await getPastBills();

      CrashReporter.logEvent('MarkBillAsPaid Success', {billId: bill._id});
    } catch (err) {
      CrashReporter.logEvent('MarkBillAsPaid Failed', {
        reason: 'MarkBillAsPaid Failed',
        billId: bill._id,
      });
    }
  };

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: verticalScale(560),
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'selectStartDate':
        returnValue.text = 'Select start date';
        returnValue.handleClose = onClosePress;
        returnValue.content = (
          <SingleDatePicker
            type="start"
            selectedDate={selectedStartDate}
            setSelectedDate={setSelectedStartDate}
            minDate={selectedTab === 'Upcoming Bills' ? new Date() : undefined}
            maxDate={selectedTab === 'Past Bills' ? new Date() : undefined}
            allowRangeSelection={false}
            allowBackwardRangeSelect={selectedTab === 'Past Bills'}
            handleSubmit={date => {
              setFilterState(prev => ({...prev, startDate: date}));
              setCurrentBottomSheet('');
              CrashReporter.logEvent('StartDate Applied', {startDate: date});
            }}
          />
        );
        break;
      case 'selectEndDate':
        returnValue.text = 'Select end date';
        returnValue.handleClose = onClosePress;
        returnValue.content = (
          <SingleDatePicker
            type="end"
            selectedDate={selectedEndDate}
            setSelectedDate={setSelectedEndDate}
            minDate={
              selectedStartDate ||
              (selectedTab === 'Upcoming Bills' ? new Date() : undefined)
            }
            maxDate={selectedTab === 'Past Bills' ? new Date() : undefined}
            allowRangeSelection={false}
            allowBackwardRangeSelect={false}
            handleSubmit={date => {
              setFilterState(prev => ({...prev, endDate: date}));
              setCurrentBottomSheet('');
              CrashReporter.logEvent('EndDate Applied', {endDate: date});
            }}
          />
        );
        break;
      default:
        break;
    }
    return returnValue;
  };

  const getEmptyMessage = () => {
    if (selectedTab === 'Upcoming Bills') {
      return "No upcoming bills are due soon. You're all caught up!";
    }
    if (selectedTab === 'Past Bills') {
      return "No past bills are available. You're all caught up!";
    }
    return 'No bills found.';
  };

  const renderBillList = () => {
    const data = selectedTab === 'Upcoming Bills' ? upcomingBills : pastBills;
    return (
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => (
          <BillCard
            item={item}
            selectedTab={selectedTab}
            onEditPress={() => navigateToUpdateBills(item)}
            onMarkPaidPress={() => handleMarkAsPaid(item)}
          />
        )}
      />
    );
  };

  return (
    <Content
      onBackPress={() => {
        navigation.goBack();
      }}
      headerText="Bills"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flex: 1}}>
        {/* Add Button */}
        <Button
          label={'Add Bill +'}
          withGradient={false}
          style={styles.addBillButton}
          textStyle={styles.addBillText}
          onPress={() => {
            navigation.navigate('AddBill', {data: undefined});
            CrashReporter.logEvent('AddBill Opened');
          }}
        />

        {/* tab buttons */}
        <View style={styles.tabContainer}>
          {buttons.map(btn => (
            <Button key={btn.label} {...btn} />
          ))}
        </View>

        {/* filter section */}
        <FilterSection
          selectedTab={selectedTab}
          filterState={filterState}
          onSortPress={onSortPress}
          setFilterState={setFilterState}
          isSortingVisible={isSortingVisible}
          dropDownCategories={dropDownCategories}
          setCurrentBottomSheet={setCurrentBottomSheet}
          setIsSortingVisible={() => setIsSortingVisible(false)}
        />

        {/* Bills List */}
        {isUpcomingBillsLoading || isPastBillsLoading ? (
          <BillScreenSkeleton />
        ) : (selectedTab === 'Upcoming Bills' && upcomingBills?.length) ||
          (selectedTab === 'Past Bills' && pastBills?.length) ? (
          renderBillList()
        ) : (
          <View style={styles.noItemFountContainer}>
            <Text style={styles.messageText}>{getEmptyMessage()}</Text>
          </View>
        )}

        {/* Banner */}
        <BannerAdComponent adUnitId={adUnits.billsBanner} />
      </View>
    </Content>
  );
};

export default BillScreen;

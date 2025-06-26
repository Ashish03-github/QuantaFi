import {View, Text, FlatList} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';

import {Button, Content} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {BillCategories} from '../components/pages/Bills/AddBills';
import SingleDatePicker from '../components/common/SingleDatePicker';
import {
  BillCard,
  FilterSection,
  useBillStyles,
  BillScreenSkeleton,
} from '../components/pages/Bills';

import { IBills} from '../hooks/index.type';
import {SCREEN_HEIGHT} from '../theme/layout';
import {
  useGetCategory,
  useTheme,
  useUpdatePaymentStatusNew,
} from '../hooks';
import useGetPastBills from '../hooks/useGetPastBills';
import useGetUpcomingBills from '../hooks/useGetUpcomingBills';
import { scale, verticalScale } from '../theme/scale';
import { isPlatformIos } from '../utils/helper';

export interface IfilterState {
  startDate: Date | string;
  endDate: Date | string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '';
}

type BottomSheetType = '' | 'selectStartDate' | 'selectEndDate' | 'addEdit' | 'calendar';

const BillScreen = () => {
  // ============================== Logics Section =============================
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
        fontSize:scale(12),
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
        fontSize:scale(12),
        color:
          selectedTab === 'Past Bills' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => handleTabChange('Past Bills'),
    },
  ];

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<BottomSheetType>('');

  const [isSortingVisible, setIsSortingVisible] = useState(false);
  const [ selectedBill, setSelectedBill  ] = React.useState<IBills>();
  const [dropDownCategories, setDropDownCategories] = useState<BillCategories[]>([]);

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

  const [selectedStartDate, setSelectedStartDate] = React.useState<Date | string>('');
  const [selectedEndDate, setSelectedEndDate] = React.useState<Date | string>('');

  const { categories } = useGetCategory();
  const { isPastBillsLoading, pastBills, getPastBills } = useGetPastBills(filterState);
  const {isUpcomingBillsLoading, upcomingBills, getUpcomingBills} = useGetUpcomingBills(filterState);
  const { updatePaymentStatusLoading, updatePaymentStatus } = useUpdatePaymentStatusNew(selectedBill?._id);

  useFocusEffect(
    useCallback(() => {
      setFilterState({
        startDate: '',
        endDate: '',
        status: '',
        category: '',
        recurrence: '',
        sortOrder: '',
      });
    }, []),
  );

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
  
  React.useEffect(() => {
    if (selectedBill?._id) {
      let data = {
        ...selectedBill,
        status: 'Paid',
        type: 'email',
      };
      updatePaymentStatus(data);
      getUpcomingBills()
      getPastBills()
    }
  }, [selectedBill]);

  React.useEffect(() => {
    setSelectedStartDate(filterState.startDate);
  }, [filterState.startDate]);

  React.useEffect(() => {
    setSelectedEndDate(filterState.endDate);
  }, [filterState.endDate]);
  
  const handleTabChange = (tab: 'Upcoming Bills' | 'Past Bills') => {
    setSelectedTab(tab);
    setCurrentBottomSheet('');
    setFilterState(initialFilterState);
  };

  const navigateToUpdateBills = (item: IBills) => {   
    navigation.navigate('AddBill', {data: item});
  };


  const onSortPress = () => {
    setIsSortingVisible(prev => !prev);
  };

  const onClosePress = () =>{
    if (currentButtomSheet === 'selectStartDate' && selectedStartDate) {
      setFilterState(prev => ({
        ...prev,
        startDate: selectedStartDate,
      }));
    } else if (currentButtomSheet === 'selectEndDate' && selectedEndDate) {
      setFilterState(prev => ({
        ...prev,
        endDate: selectedEndDate,
      }));
    }
    setCurrentBottomSheet('');
  }

  // ============================= UI Section =============================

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
        returnValue.handleClose = () => onClosePress(),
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
            setFilterState(prev => ({
              ...prev,
              startDate: date,
            }));
            setCurrentBottomSheet('');
          }}
        />
        );
        break;
        case 'selectEndDate':
          returnValue.text = 'Select end date';
          returnValue.handleClose = () => onClosePress();
          returnValue.content = (
            <SingleDatePicker
              type="end"
              selectedDate={selectedEndDate}
              setSelectedDate={setSelectedEndDate}
              // Ensures end date can't be before the selected start date
              minDate={selectedStartDate || (selectedTab === 'Upcoming Bills' ? new Date() : undefined)}
              maxDate={selectedTab === 'Past Bills' ? new Date() : undefined}
              allowRangeSelection={false}
              allowBackwardRangeSelect={false}
              handleSubmit={date => {
                setFilterState(prev => ({
                  ...prev,
                  endDate: date,
                }));
                setCurrentBottomSheet('');
              }}
            />
          );
          break;
      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
  };

  const renderBillList = () => {
    let data = selectedTab === 'Upcoming Bills' ? upcomingBills : pastBills;
    return (
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        // nestedScrollEnabled={false}
        contentContainerStyle={{paddingBottom:scale(60)}}
        renderItem={({item})=>(
          <BillCard 
            item={item}
            selectedTab={selectedTab}
            onEditPress={() => navigateToUpdateBills(item)}
            onMarkPaidPress={() => setSelectedBill(item)}
          />
        )}
      />
  )};

  return (
    <Content
      onBackPress={() => navigation.goBack()}
      headerText="Bills"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flex:1}}>

        <Button
          label={'Add Bill +'}
          withGradient={ false }
          style={styles.addBillButton}
          textStyle={styles.addBillText}
          onPress={() => navigation.navigate('AddBill', {data: undefined})}
        />

        {/* tabs */}
        <View style={styles.tabContainer}>
          {buttons.map(button => (
            <Button key={button.label} {...button} />
          ))}
        </View>

        {/* Sorting And Filters */}
        <FilterSection
          filterState={filterState}
          onSortPress={onSortPress}
          setFilterState={setFilterState}
          isSortingVisible={isSortingVisible}
          dropDownCategories={dropDownCategories}
          setCurrentBottomSheet={setCurrentBottomSheet}
          setIsSortingVisible={() => setIsSortingVisible(false)}
        />

        {/* Bills List */}
        { isUpcomingBillsLoading || isPastBillsLoading ? (
          <BillScreenSkeleton />
        ) : upcomingBills?.length !== 0 || pastBills?.length ? (
          renderBillList()
        ) : (
          <View style={styles.noItemFountContainer}>
            {
              selectedTab === 'Upcoming Bills' ? 
              <Text style={styles.messageText}>No upcoming bills are due soon. You’re all caught up!</Text> :
              selectedTab === "Past Bills" ? 
              <Text>No past bills are due soon. You’re all caught up!</Text>
              :
              <Text>No bills are due soon. You’re all caught up!</Text>
            }
          </View>
        )}
      </View>
    </Content>
  );
};

export default BillScreen;

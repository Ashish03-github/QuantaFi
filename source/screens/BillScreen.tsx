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

import {IBillDetails, IBills, ISaveBillRes} from '../hooks/index.type';
import {SCREEN_HEIGHT} from '../theme/layout';
import {
  useGetCategory,
  useTheme,
  useToast,
  useUpdatePaymentStatusNew,
} from '../hooks';
import useGetPastBills from '../hooks/useGetPastBills';
import useGetUpcomingBills from '../hooks/useGetUpcomingBills';
// import { IBillDetails } from '../hooks/useUpdatePaymentStatus';
import useApi from '../hooks/useApi';
import { scale } from '../theme/scale';
// import useUpdatePaymentStatus, {
//   IBillDetails,
// } from '../hooks/useUpdatePaymentStatus';
// import useApi from '../hooks/useApi';

export interface IfilterState {
  startDate: string;
  endDate: string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '';
}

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

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | 'selectStartDate' | 'selectEndDate' | ''
  >('');

  const [dropDownCategories, setDropDownCategories] = useState<
    BillCategories[]
  >([]);
  const [selectedBill, setSelectedBill] = React.useState<IBills>();

  const initialFilterState: IfilterState = {
    startDate: '',
    endDate: '',
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  };
  const [filterState, setFilterState] = useState<IfilterState>({
    startDate: '',
    endDate: '',
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  });

  const {isUpcomingBillsLoading, upcomingBills} =
    useGetUpcomingBills(filterState);
  const {isPastBillsLoading, pastBills} = useGetPastBills(filterState);
  const {categories} = useGetCategory();
  const {updatePaymentStatusLoading, updatePaymentStatus} =
    useUpdatePaymentStatusNew(selectedBill?._id);
  const [isSortingVisible, setIsSortingVisible] = useState(false);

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

  const handleTabChange = (tab: 'Upcoming Bills' | 'Past Bills') => {
    setSelectedTab(tab);
    setFilterState(initialFilterState);
    setCurrentBottomSheet('');
  };

  const navigateToUpdateBills = (item: IBills) => {
    navigation.navigate('AddBill', {data: item});
  };

  React.useEffect(() => {
    if (selectedBill?._id) {
      let data = {
        ...selectedBill,
        status: 'Paid',
        type: 'email',
      };
      updatePaymentStatus(data);
    }
  }, [selectedBill]);

  const onSortPress = () => {
    setIsSortingVisible(prev => !prev);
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
          <SingleDatePicker
            minDate={selectedTab === 'Upcoming Bills' ? Date.now() : ''}
            maxDate={selectedTab === 'Past Bills' ? Date.now() : ''}
            todayBackgroundColor={'black'}
            handleSubmit={date => {
              setFilterState(prev => ({
                ...prev,
                startDate: prev.startDate === date ? '' : date,
                endDate: prev.endDate,
              }));
              setCurrentBottomSheet('');
            }}
          />
        );
        returnValue.contentHeight = 500;
        break;
      case 'selectEndDate':
        returnValue.text = 'Select end date ';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          <SingleDatePicker
            minDate={
              selectedTab === 'Upcoming Bills' ? filterState.startDate : ''
            }
            maxDate={selectedTab === 'Past Bills' ? Date.now() : ''}
            handleSubmit={date => {
              setFilterState(prev => ({
                ...prev,
                endDate: prev.endDate === date ? '' : date,
                startDate: prev.startDate,
              }));
              setCurrentBottomSheet('');
            }}
          />
        );
        returnValue.contentHeight = 500;
        break;
      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
  };

  const renderBillItem = ({item}: {item: IBills}) => {
    return (
      <BillCard
        item={item}
        onEditPress={() => navigateToUpdateBills(item)}
        onMarkPaidPress={() => setSelectedBill(item)}
      />
    );
  };

  const renderBillList = () => {
    let data = selectedTab === 'Upcoming Bills' ? upcomingBills : pastBills;
    return (
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        renderItem={renderBillItem}
      />
    );
  };

  return (
    <Content
      onBackPress={() => navigation.goBack()}
      headerText="Bills"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{height: SCREEN_HEIGHT - 200}}>
        <Button
          onPress={() => navigation.navigate('AddBill', {data: undefined})}
          withGradient={false}
          style={styles.addBillButton}
          label={'Add Bill +'}
          textStyle={styles.addBillText}
        />

        {/* tabs */}
        <View style={styles.tabContainer}>
          {' '}
          {buttons.map(button => (
            <Button key={button.label} {...button} />
          ))}
        </View>

        {/* Sorting And Filters */}
        <FilterSection
          dropDownCategories={dropDownCategories}
          filterState={filterState}
          setFilterState={setFilterState}
          setCurrentBottomSheet={setCurrentBottomSheet}
          onSortPress={onSortPress}
          isSortingVisible={isSortingVisible}
          setIsSortingVisible={() => setIsSortingVisible(false)}
        />

        {/* Bills List */}
        {isUpcomingBillsLoading || isPastBillsLoading ? (
          <BillScreenSkeleton />
        ) : upcomingBills?.length !== 0 ? (
          renderBillList()
        ) : (
          <View style={styles.noItemFountContainer}>
            <Text
              style={
                styles.messageText
              }>{`No ${selectedTab.toLowerCase()} found`}</Text>
          </View>
        )}
      </View>
    </Content>
  );
};

export default BillScreen;

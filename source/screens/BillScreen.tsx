import { View, Text, ScrollView, TouchableOpacity, useWindowDimensions, Pressable, FlatList } from 'react-native'
import React, { useCallback, useState } from 'react'
import { Button, Calendar, Content, CustomDateRange, Dropdown } from '../components/common'
import { SCREEN_HEIGHT } from '../theme/layout'
import { Colors } from '../theme'
import { useGetCategory, useTheme } from '../hooks'
import useBillStyles from '../components/pages/Bills/useBillStyles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { DrawerNavigation, RootDrawerParamList } from '../navigation'
import { TabView, SceneMap } from "react-native-tab-view"
import { ButtonProps } from '../components/common/Button'
import { scale } from '../theme/scale'
import Sort from '../../assets/icons/Sort'
import DropdownIcon from '../../assets/icons/DropdownIcon'
import Dollar from '../../assets/icons/Dollar'
import Edit from '../../assets/icons/Edit'
import { BillCategory, BillTypeProps } from '../components/pages/Bills/bills.type'
import { formatDate, PastBillsData, paymentStatus, UpcommingBillsData } from '../components/pages/Bills/config'
import BillScreenSkeleton from '../components/pages/Bills/BillScreenSkeleton'
import useGetUpcomingBills from '../hooks/useGetUpcomingBills'
import { IBills } from '../hooks/index.type'
import useGetPastBills from '../hooks/useGetPastBills'
import { BillCategories } from '../components/pages/Bills/AddBills'
import SingleDatePicker from '../components/common/SingleDatePicker'
import useSaveBills from '../hooks/useSaveBills'
import { DrawerScreenProps } from '@react-navigation/drawer'
import useUpdatePaymentStatus from '../hooks/useUpdatePaymentStatus'


type BillScreenRouteProps = DrawerScreenProps<RootDrawerParamList, 'Bills'>;

const BillScreen = () => {

  // ============================== Logics Section =============================
  const navigation = useNavigation<BillScreenRouteProps>()
  const { Colors } = useTheme()
  const { styles } = useBillStyles()
  const [selectedTab,setSelectedTab] = useState<"Upcoming Bills" | "Past Bills">("Upcoming Bills")

  const buttons: ButtonProps[] = [
    {
      label: 'Upcoming Bills',
      withGradient: false,
      containerStyle: { width: "46%" },
      style: [
        styles.button,
        {
          backgroundColor: selectedTab === "Upcoming Bills" ? Colors.backgroundColor2 : Colors.black,
          borderColor: selectedTab === "Upcoming Bills" ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: { color: selectedTab === 'Upcoming Bills' ? Colors.primaryColor : Colors.white },
      onPress: () => handleTabChange('Upcoming Bills'),
    },
    {
      label: 'Past Bills',
      withGradient: false,
      containerStyle: { width: "45%" },
      style: [
        styles.button,
        {
          backgroundColor: selectedTab === "Past Bills" ? Colors.backgroundColor2 : Colors.black,
          borderColor: selectedTab === "Past Bills" ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: { color: selectedTab === 'Past Bills' ? Colors.primaryColor : Colors.white },
      onPress: () => handleTabChange('Past Bills'),
    },
  ];
  
  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
  'addEdit' | 'calendar' | 'selectStartDate' | 'selectEndDate'|''
  >('');

  const [dropDownCategories,setDropDownCategories] = useState<BillCategories[]>([])

  const initialFilterState = {
    startDate: "",
    endDate: "",
    status: "",
    category: "",
    recurrence: ""
  };

  const [filterState, setFilterState] = useState({
    startDate:"",
    endDate:"",
    status:"",
    category:"",
    recurrence:""
  })

  const { 
    isUpcomingBillsLoading,
    upcomingBills
  } = useGetUpcomingBills(filterState)

  const {isPastBillsLoading, pastBills} = useGetPastBills(filterState)
  const {categories} = useGetCategory();
  const { saveBill } = useSaveBills()

  useFocusEffect(
    useCallback(()=>{
      setFilterState({
        startDate:"",
        endDate:"",
        status:'',
        category:"",
        recurrence:''
      })
    },[])
  )
  
  React.useEffect(()=>{
      let temCategories:BillCategories[] = []
      if(categories?.categories.length){
          temCategories = categories?.categories.map(cat => {
            return {
              label:cat,
              value:cat
            }
          })
      }
      setDropDownCategories(temCategories)
  },[categories])

  const handleTabChange = (tab: "Upcoming Bills" | "Past Bills") => {
    setSelectedTab(tab);
    setFilterState(initialFilterState);
    setCurrentBottomSheet("");
  };

  const navigateToUpdateBills = (item:IBills) =>{
    navigation.navigate("AddBill",{ data:item })
  }

  const updatePaymentStatus = async (item:IBills) =>{
    let data = {
      ...item,
      status: "Paid"
    }
    let { updatePaymentStatus } = useUpdatePaymentStatus(item?._id)
    await updatePaymentStatus(data)
  }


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
            minDate={selectedTab === "Upcoming Bills"? Date.now() : '' }
            maxDate={selectedTab === "Past Bills" ? Date.now() :""}
            todayBackgroundColor={"black"}
            handleSubmit={(date) => {
              setFilterState(prev => ({
                ...prev,
                startDate: prev.startDate === date ? "" : date,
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
              minDate={selectedTab==="Upcoming Bills"? filterState.startDate :"" }
              maxDate={selectedTab === "Past Bills" ? Date.now() :""}
              handleSubmit={(date) => {
                setFilterState(prev => ({
                  ...prev,
                  endDate: prev.endDate === date ? "" : date,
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

  const renderSortingAndFilters = () =>{
    return (
      <View style={styles.alltypeOfSortingContainer}>
      <View style={styles.sortAndFilterContainer}>
        <View style={styles.sortContainer}>
          <Text style={styles.sortText}>Short</Text>
          <Sort />
        </View>
        
        <View>
          <Text style={styles.sortText}>Filter By</Text>
        </View>
      </View>
    
      <View style={styles.dueAndPaidContainer}>
        <View style={styles.dueDateDropdownsContainer}>
          <View>
            <Text style={styles.filterItemText}>Due Date</Text>
          </View>
          <View style={{marginHorizontal:scale(5)}}>
            <Dropdown 
                data={[]}
                placeholder={filterState.startDate?filterState.startDate:'mm-dd-yyyy'}
                value=''
                onChange={()=>{}}
                onFocus={()=>setCurrentBottomSheet("selectStartDate")}
                selectedTextStyle={styles.dropdownTextStyle} 
                placeholderTextStyle={styles.dropdownTextStyle}
                renderRightIcon={()=><DropdownIcon/>} 
                style={styles.selectDateDropdownStyle} 
              />
          </View>
          <View>
            <Dropdown 
              data={[]} 
              placeholder={filterState.endDate?filterState.endDate:'mm-dd-yyyy'}
              value={''}
              onChange={()=>{}}
              onFocus={()=>setCurrentBottomSheet('selectEndDate')}
              selectedTextStyle={styles.dropdownTextStyle} 
              placeholderTextStyle={styles.dropdownTextStyle}
              renderRightIcon={()=><DropdownIcon/>} 
              style={styles.selectDateDropdownStyle}
            />
          </View>
        </View>
        <View style={styles.paidAndCategoryContainer}>
          <View style={styles.paidContainer}>
            <Text style={styles.secondDropdownContainerText}>Paid/Unpaid</Text>
            <Dropdown
              data={paymentStatus} 
              placeholder='None' 
              value={filterState.status}
              onChange={item => setFilterState(preVal => ({
                ...preVal,
                status: preVal.status === item.value ? "" : item.value
              }))}
              selectedTextStyle={styles.dropdownTextStyle} 
              placeholderTextStyle={styles.dropdownTextStyle}
              renderRightIcon={()=><DropdownIcon/>} 
              style={styles.paidDropDownStyle} 
            />
          </View>
          <View style={styles.categoryContainer}>
            <Dropdown 
              data={dropDownCategories} 
              placeholder='All' 
              value={filterState.category}
              onChange={item => setFilterState(preVal => ({
                ...preVal,
                category: preVal.category === item.value ? "" : item.value
              }))}
              selectedTextStyle={{fontSize:10}} 
              placeholderTextStyle={{fontSize:10}}
              renderRightIcon={()=>(<DropdownIcon/>)}
              style={styles.paidDropDownStyle}
            
            />
            <Text style={styles.secondDropdownContainerText}>Category</Text>
          </View>
        </View>
      </View>
    </View>
    )
  }

  const renderBillItem = ({item}:{item:IBills}) =>{
    return(
      <View style={styles.billItemContainer}>
        <View style={styles.billHeadingContainer}>
          <Text style={styles.billHeadingText}>{item?.name}{" "} </Text>

          <View style={{ flexDirection: "row" }}>
            {/* {item?.categories.map((item:BillCategory, i:number) => (
              <View key={i} style={styles.billTypeTextContainer} > */}
                <Text style={styles.billTypeText}> {item?.category} </Text>
              {/* </View>
            ))} */}
          </View>
        </View>

        <View style={styles.billDetailsTextContainer}>
          <View style={{flex:0.8}}>
            <Text ellipsizeMode='tail' style={styles.billDetailsText}>{item?.notes}
            </Text>
          </View>
          <View style={{flex:0.2}} />
        </View>

        <View style={styles.billPriceContainer}>
          <View style={styles.priceAndDueDateContainer}>
            <Text style={styles.priceText}>
              {"$"}{item?.amount}{" "}
              <Text style={{fontSize:8,color:Colors.primaryColor}}>{item?.recurrence}</Text>
            </Text>
            <Text style={styles.dateText}>Due date: {formatDate(item?.dueDate)}</Text>
          </View>
          <View style={styles.editAndMarkAsPaidContainer}>

            <Pressable onPress={()=>navigateToUpdateBills(item)} style={styles.editIconButton}>
              <Edit />
            </Pressable>

            <Pressable onPress={()=>updatePaymentStatus(item)} style={[styles.editIconButton,{backgroundColor:Colors.green}]}>
                <Text style={styles.markAsPaidText}>Mark as paid</Text>
            </Pressable>

          </View>
        </View>
      </View>
    )
  } 

  const renderBillList = () =>{
    let data = selectedTab === "Upcoming Bills" ? upcomingBills : pastBills
    return(
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        renderItem={renderBillItem}
      />
    )

  }
  
  const renderSkeletonLoader = () =>{
    return(
      <>{new Array(3).fill(0).map((_,i)=>(<BillScreenSkeleton/>))}</>
    )
  }
  
  return (
    <Content 
      headerText='Bills'
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}
    > 
      <View style={{height: SCREEN_HEIGHT - 200}}>
          <Button
            onPress={()=>navigation.navigate("AddBill",{data:{}})}
            withGradient={false}
            style={styles.addBillButton} 
            label={'Add Bill +'}
            textStyle={styles.addBillText}
          />

          {/* tabs */}
          <View style={styles.tabContainer}> {buttons.map( button => ( <Button key={button.label} {...button} /> ))}</View>

          {/* Sorting And Filters */}
          { renderSortingAndFilters() }

          {/* Bills List */}
          { isUpcomingBillsLoading ? 
            renderSkeletonLoader() : 
            upcomingBills?.length!==0 ?
            renderBillList() :
            <View style={styles.noItemFountContainer}>
              <Text style={styles.messageText}>{`No ${selectedTab.toLocaleLowerCase()} found`}</Text>
            </View>
          }
      </View>
    </Content>
  )
}

export default BillScreen
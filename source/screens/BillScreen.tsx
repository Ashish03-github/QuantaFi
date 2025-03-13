import { View, Text, ScrollView, TouchableOpacity, useWindowDimensions, Pressable, FlatList } from 'react-native'
import React, { useCallback, useState } from 'react'
import { Button, Content, CustomDateRange, Dropdown } from '../components/common'
import { SCREEN_HEIGHT } from '../theme/layout'
import { Colors } from '../theme'
import { useGetCategory, useTheme } from '../hooks'
import useBillStyles from '../components/pages/Bills/useBillStyles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../navigation'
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

const BillScreen = () => {

  // ============================== Logics Section =============================
  const navigation = useNavigation<DrawerNavigation>()
  const { Colors } = useTheme()
  const { styles } = useBillStyles()
  const [selectedTab,setSelectedTab] = useState<"Upcoming Bills" | "Past Bills">("Upcoming Bills")

  const buttons: ButtonProps[] = [
    {
      label: 'Upcoming Bills',
      withGradient: false,
      containerStyle:{ width:"46%" },
      style: [
        styles.button,
        {
          backgroundColor: selectedTab === "Upcoming Bills" ? Colors.backgroundColor2 : Colors.black,
          borderColor: selectedTab === "Upcoming Bills" ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: { color: selectedTab === 'Upcoming Bills' ? Colors.primaryColor : Colors.white },
      onPress: () => setSelectedTab('Upcoming Bills'),
    },
    {
      label: 'Past Bills',
      withGradient: false,
      containerStyle:{ width:"45%" },
      style: [
        styles.button,
        {
          backgroundColor: selectedTab === "Past Bills" ? Colors.backgroundColor2 : Colors.black,
          borderColor: selectedTab === "Past Bills" ? Colors.primaryColor : Colors.grey,
        },
      ],
      textStyle: { color: selectedTab === 'Past Bills' ? Colors.primaryColor : Colors.white },
      onPress: () => setSelectedTab('Past Bills'),
    },
  ];

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
  'addEdit' | 'calendar' | ''
  >('');

  const [dropDownCategories,setDropDownCategories] = useState<BillCategories[]>([])
  const [filterState, setFilterState] = useState({
    startDate:"",
    endDate:"",
    status:"",
    category:""
  })

  const {isUpcomingBillsLoading,upcomingBills} = useGetUpcomingBills()
  const {isPastBillsLoading, pastBills} = useGetPastBills()
  const {categories} = useGetCategory();

  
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



  // ============================= UI Section =============================

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: 500,
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'calendar':
        returnValue.text = 'Select bill due date:';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          <CustomDateRange
            minDate={Date.now()}
            allowRangeSelection={false}
            onDateChange={dates => {
              console.log(dates)
              setCurrentBottomSheet("")
            }}
            handleSubmit={dates => {
              console.log('date ==>',dates)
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
                placeholder='mm-dd-yy' 
                value='' 
                onChange={()=>{}}
                onFocus={()=>setCurrentBottomSheet("calendar")}
                selectedTextStyle={{fontSize:8}} 
                placeholderTextStyle={{fontSize:10}}
                renderRightIcon={()=><DropdownIcon/>} 
                style={{
                  // flexDirection:"row",
                  width:scale(105),
                  height:scale(24),
                  paddingHorizontal:scale(8),
                  paddingVertical:5,
                  alignSelf:"flex-end",
                }} 
              />
          </View>
          <View>
            <Dropdown 
                data={[]} 
                placeholder='mm-dd-yy' 
                value='' 
                onChange={()=>{}}
                onFocus={()=>setCurrentBottomSheet("calendar")}
                selectedTextStyle={{fontSize:8}} 
                placeholderTextStyle={{fontSize:10}}
                renderRightIcon={()=><DropdownIcon/>} 
                style={{
                  // flexDirection:"row",
                  width:scale(105),
                  height:scale(24),
                  paddingHorizontal:scale(8),
                  paddingVertical:5,
                  alignSelf:"flex-end",
                }} 
              />
          </View>
        </View>
        <View style={styles.paidAndCategoryContainer}>
            <View style={styles.paidContainer}>
              <Text style={styles.secondDropdownContainerText}>Paid/Unpaid</Text>
              <Dropdown 
                data={paymentStatus} 
                placeholder='None' 
                value='' 
                onChange={()=>{}}
                selectedTextStyle={{fontSize:10}} 
                placeholderTextStyle={{fontSize:10}}
                renderRightIcon={()=><DropdownIcon/>} 
                style={styles.paidDropDownStyle} 
              />
            </View>
            <View style={styles.categoryContainer}>
              <Dropdown 
                data={dropDownCategories} 
                placeholder='All' 
                value='' 
                onChange={item=>console.log("selected categoriy ===>",item.value)}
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

            <Pressable style={styles.editIconButton}>
              <Edit />
            </Pressable>

            <Pressable style={[styles.editIconButton,{backgroundColor:Colors.green}]}>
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
            onPress={()=>navigation.navigate("AddBill")}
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
          { isUpcomingBillsLoading ? renderSkeletonLoader() : renderBillList()}
      </View>
    </Content>
  )
}

export default BillScreen
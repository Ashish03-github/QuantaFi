import { View, Text, ScrollView, TouchableOpacity, useWindowDimensions, Pressable, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Button, Content, Dropdown } from '../components/common'
import { SCREEN_HEIGHT } from '../theme/layout'
import { Colors } from '../theme'
import { useTheme } from '../hooks'
import useBillStyles from '../components/pages/Bills/useBillStyles'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../navigation'
import { TabView, SceneMap } from "react-native-tab-view"
import { ButtonProps } from '../components/common/Button'
import { scale } from '../theme/scale'
import Sort from '../../assets/icons/Sort'
import DropdownIcon from '../../assets/icons/DropdownIcon'
import Dollar from '../../assets/icons/Dollar'
import Edit from '../../assets/icons/Edit'
import { BillCategory, BillTypeProps } from '../components/pages/Bills/bills.type'
import { PastBillsData, UpcommingBillsData } from '../components/pages/Bills/config'

const BillScreen = () => {

  const navigation = useNavigation<DrawerNavigation>()
  const { Colors } = useTheme()
  const { styles } = useBillStyles()
  const [selectedTab,setSelectedTab] = useState<"Upcoming Bills" | "Past Bills">("Upcoming Bills")
  const [upcomingBills] = useState<BillTypeProps[]>(UpcommingBillsData)
  const [pastBills] = useState<BillTypeProps[]>(PastBillsData)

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

  const renderSortingAndFilters = () =>{
    return (
      <View style={styles.alltypeOfSortingContainer}>
      <View style={styles.sortAndFilterContainer}>
        <View style={styles.sortContainer}>
          <Text style={styles.sortText}>Short </Text>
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
                data={[]} 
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
                data={[]} 
                placeholder='All' 
                value='' 
                onChange={()=>{}}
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

  const renderBillItem = (item:BillTypeProps) =>{
    return(
      <View style={styles.billItemContainer}>

        <View style={styles.billHeadingContainer}>
          <Text style={styles.billHeadingText}>{item?.name}{" "} </Text>

          <View style={{ flexDirection: "row" }}>
            {item?.categories.map((item:BillCategory, i:number) => (
              <View key={i} style={styles.billTypeTextContainer} >
                <Text style={styles.billTypeText}>
                  {item.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.billDetailsTextContainer}>
          <View style={{flex:0.8}}>
            <Text ellipsizeMode='tail' style={styles.billDetailsText}>{item?.details}
            </Text>
          </View>
          <View style={{flex:0.2}} />
        </View>

        <View style={styles.billPriceContainer}>
          <View style={styles.priceAndDueDateContainer}>
            <Text style={styles.priceText}>
              {item?.price}{" "}
              <Text style={{fontSize:8,color:Colors.primaryColor}}>{item?.duration}</Text>
            </Text>
            <Text style={styles.dateText}>Due date: {item?.due_date}</Text>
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

  const renderBillList = () =>(
    selectedTab === "Upcoming Bills" && upcomingBills.map(bill=>renderBillItem(bill))
    || 
    selectedTab === "Past Bills" && pastBills.map(bill=>renderBillItem(bill))
  )

  return (
    <Content headerText='Bills' > 
      <ScrollView style={{height: SCREEN_HEIGHT - 200}} showsVerticalScrollIndicator={false}>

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
        { renderBillList()}


      </ScrollView>
    </Content>
  )
}

export default BillScreen
import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Button, Content, CustomDateRange, Dropdown, InputBox } from '../../common'
import Animated from 'react-native-reanimated'
import { SCREEN_HEIGHT } from '../../../theme/layout'
import { useGetCategory, useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { FontSize } from '../../../theme/variables'
import config, { DaysBeforeDueDate, generateTimeSlots } from './config'
import { ButtonProps } from '../../common/Button'
import Calander from '../../../../assets/icons/Calander'
import Dollar from '../../../../assets/icons/Dollar'
import BillCheck from '../../../../assets/icons/BillCheck'
import Material from '../../../../assets/icons/Material'
import Payment from '../../../../assets/icons/Payment'
import Note from '../../../../assets/icons/Note'
import DropdownComponent from '../../common/Dropdown'
import { scale } from '../../../theme/scale'
import DropdownIcon from '../../../../assets/icons/DropdownIcon'
import { useFocusEffect, useRoute } from '@react-navigation/native'
import { getMonthName } from '../../../utils/datetime'
import { validateForm } from '../../../utils/validations'
import useGetPaymentCategories from '../../../hooks/useGetPaymentCategories'
import useSaveBills from '../../../hooks/useSaveBills'
import SingleDatePicker from '../../common/SingleDatePicker'
import { IBills } from '../../../hooks/index.type'
import { DrawerProps, RootDrawerParamList } from '../../../navigation'
import { DrawerScreenProps } from '@react-navigation/drawer'


export type BillCategories = {
    label:string,
    value:string
}

export type PaymentCategories = {
    label:string,
    value:string
}

type AddBillRouteProps = DrawerScreenProps<RootDrawerParamList, 'AddBill'>;


const AddBills = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(
        ()=>styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout]
    )

    const [billDuration, setBillDuration] = useState
    <'Monthly' | 'Yearly' | 'Quaterly'| 'One-Time' | '' | string >('');
    const [isFormInvalid,setIsFormInvalid] = useState<boolean>(true)

    const date = new Date();
    const [currentMonth, setCurrentMonth] = React.useState<string>(
      getMonthName(date.getMonth()),
    );
    const [currentYear, setCurrentYear] = React.useState<number>(
      date.getFullYear(),
    );
    const [dropDownCategories,setDropDownCategories] = useState<BillCategories[]>([])
    const [dropDownPaymentMethods, setDropDownPaymentMethods] = useState<PaymentCategories[]>([])

    const [state,setState] = useState({
        name:{ value:"",error:"" },
        amount:{ value:"", error:"", numericValue:"" },
        dueDate:{value:"", error:""},
        category:{ value:"", error:''},
        paymentMethod: {value:"",error:""},
        recurrence:{ value:billDuration,error:''},
        notes:{value:"",error:""},
        status: "Unpaid",
        daysBefore: { value:"1", error:"" },
        timeOfDay: { value:"11:00 AM", error:"" },
        type: { value:"email", error:''}
    })

    const {categories} = useGetCategory();
    const { paymentCategories} = useGetPaymentCategories()
    const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | ''
    >('');

    // Edit Bills Details
    const route = useRoute<AddBillRouteProps['route']>();
    const { data:EditBillData } = route.params || {};

    const { saveBill } = useSaveBills(EditBillData,EditBillData._id)

    const buttons:ButtonProps[] = [
        {
            label: 'Monthly',
            withGradient: false,
            style: [
              styles.button,
              {
                borderColor: billDuration === 'Monthly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Monthly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Monthly"? setBillDuration(''): setBillDuration("Monthly"),
        },
        {
            label: 'Quaterly',
            withGradient: false,
            style: [
              styles.button,
              {
                marginLeft: 5,
                borderColor: billDuration === 'Quaterly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Quaterly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Quaterly"? setBillDuration(''): setBillDuration("Quaterly"),
        },
        {
            label: 'Yearly',
            withGradient: false,
            style: [
              styles.button,
              {
                marginLeft: 5,
                borderColor: billDuration === 'Yearly' ? Colors.primaryColor : Colors.backgroundColor2,
              },
            ],
            textStyle: {
              color: billDuration === 'Yearly' ? Colors.primaryColor : Colors.white,
              ...Fonts.sz12
            },
            onPress: () => billDuration==="Yearly"? setBillDuration(''): setBillDuration("Yearly"),
        },,
    ]

    
    // ==================== Logical Functions =====================

    React.useEffect(() => {
        if (EditBillData) {
            setState({
                name: { value: EditBillData.name || "", error: "" },
                amount: { 
                    value: EditBillData.amount ? `${EditBillData.amount}` : "", 
                    numericValue: EditBillData.amount ? `${EditBillData.amount}` : "", 
                    error: "" 
                },
                dueDate: { value: EditBillData.dueDate.split("T")[0] || "", error: "" },
                category: { value: EditBillData.category || "", error: "" },
                paymentMethod: { value: EditBillData.paymentMethod || "", error: "" },
                recurrence: { value: EditBillData.recurrence || "", error: "" },
                notes: { value: EditBillData.notes || "", error: "" },
                status: EditBillData.status || "Unpaid",
                daysBefore: { value: EditBillData.daysBefore || "1", error: "" },
                timeOfDay: { value: EditBillData.timeOfDay || "11:00 AM", error: "" },
                type: { value: EditBillData.type || "email", error: "" }
            });
            setBillDuration(EditBillData.recurrence || '');
        }
    }, [EditBillData]);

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

    React.useEffect(()=>{
        let temCategories:PaymentCategories[] = []
        if(paymentCategories?.paymentMethods.length){
            temCategories = paymentCategories?.paymentMethods.map(cat => {
                return {
                    label:cat,
                    value:cat
                }
            })
            setDropDownPaymentMethods(temCategories)
        }
    },[paymentCategories])

    const submitBill = async () =>{
        let {isValid,newState} = validateForm(state)
        console.log(newState)
        setIsFormInvalid(isValid)
        setState(newState)
        if(isValid){
            let data = {
                name: state.name.value,
                amount: state.amount.numericValue,
                dueDate: state.dueDate.value,
                recurrence: state.recurrence.value,
                category: state.category.value,
                paymentMethod: state.paymentMethod.value,
                notes: state.notes.value,
                status: state.status,
                daysBefore: state.daysBefore.value,
                timeOfDay: state.timeOfDay.value,
                type: state.type.value
            }
            // @ts-ignore
            await saveBill(data)
        }
    }

    // ====================== UI =========================

    const renderDurationSelction = () =>(
        <View style={{paddingHorizontal:16}}>
            <View style={{flexDirection:"row",marginTop:16,justifyContent:"flex-end"}}>
                {buttons.map(button =>(
                    <Button key={button.label} {...button} />
                ))}
            </View>
            <Text style={styles.infoTextStyle}>{config.infoPlaceholder}</Text>
        </View>
    )

    const handleCloseAddEditBottomSheet = () => {
        setCurrentBottomSheet('');
        // setCurrentBudgetItem({category: '', budget: ''});
        // setCustomCategoryName({value: '', error: ''});
    };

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
              <SingleDatePicker
                minDate={Date.now()}
                allowRangeSelection={false}
                handleSubmit={ date => {
                    setState(preVal => ({
                      ...preVal,
                      dueDate:{ value:date, error:''}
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

    const renderNotificationPreferencesSection = () =>(
        <View style={{marginTop:20}}>
            <View>
                <Text style={styles.preferenceText}>{config.preferenceText}</Text>
            </View>
            <View style={{flexDirection:"row",paddingTop:8}}>
                <View style={{flex:0.5}}>
                    <Text style={styles.userNotificationPreferenc}>{config.dayBeforeDate}</Text>
                    <Dropdown
                        value={state.daysBefore.value}
                        placeholder={state.daysBefore.value}
                        onChange={ item => 
                            setState( preVal =>({
                                ...preVal,
                                daysBefore : { value:item.value, error:''}
                            }))
                        }
                        dropdownPosition="top"
                        data={DaysBeforeDueDate}
                        placeholderTextStyle={styles.selectedTextStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        containerStyle={styles.dropDownContainerStyle}
                        style={styles.dropDownStyle}
                    />
                </View>
                <View style={{flex:0.5}}>
                    <Text style={styles.userNotificationPreferenc}>{config.timeForNotification}</Text>
                    <Dropdown
                        dropdownPosition='top'
                        value={state.timeOfDay.value}
                        placeholder={state.timeOfDay.value}
                        onChange={ item => 
                            setState( preVal =>({
                                ...preVal,
                                timeOfDay : { value:item.value, error:''}
                            }))
                        }
                        data={generateTimeSlots()}
                        placeholderTextStyle={styles.selectedTextStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        containerStyle={styles.dropDownContainerStyle}
                        style={styles.dropDownStyle}
                    />
                </View>
            </View>
        </View>
    )

  return (
   <Content
        headerText={EditBillData?._id ? 'Edit Bill' : 'Add Bill'}
        bottomSheetTitle={getBottomSheetDetails().text}
        bottomSheetHeight={getBottomSheetDetails().contentHeight}
        bottomSheetContent={getBottomSheetDetails().content}
        showBottomSheet={currentButtomSheet !== ''}
        onCloseBottomSheet={getBottomSheetDetails().handleClose}
   >
      <ScrollView
        contentContainerStyle={isFormInvalid?{height:SCREEN_HEIGHT}:{height:SCREEN_HEIGHT + scale(200)}}
        showsVerticalScrollIndicator={false}>

            <InputBox
                label='Bill Name'
                value={state.name.value}
                error={state.name.error}
                placeholder={config.billName}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                onChangeText={ value =>{
                    setState(prevVal => ({
                      ...prevVal,
                      name: {value, error: ''},
                }))}}
                icon={<BillCheck/>}
            />

            <InputBox
                label='Amount'
                keyboardType="number-pad"
                showCurrencyIcon={true}
                value={state.amount.value}
                error={state.amount.error}
                placeholder={config.amount}
                style={{...Layout.fullWidth}}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.subContainerStyle}
                onChangeText={ value =>{
                    let numericValue = value.replace(/[^0-9.]/g, "0");
                    let formattedValue = parseFloat(numericValue).toLocaleString('en-US');
                    setState(prevVal => ({
                        ...prevVal,
                        amount: { 
                            value: formattedValue,
                            error: "", 
                            numericValue: numericValue
                        },
                    }));
                }
                }
                icon={<Dollar/>}
            />


            <DropdownComponent
                data={[]}
                value={state.dueDate.value}
                error={state.dueDate.error}
                label='Due Date'
                placeholder={state.dueDate.value?state.dueDate.value:"Select due date"}
                onChange={()=>{}}
                onFocus={()=>setCurrentBottomSheet("calendar")}
                selectedTextStyle={
                    state.dueDate.error ? 
                    { ...styles.placeholderTextStyle,color:Colors.lightRed} : styles.placeholderTextStyle
                }
                dropDownStyle={[styles.dropdownItemContainerStyle]}
                placeholderTextStyle={styles.placeholderTextStyle}
                containerStyle={styles.containerStyle}
                style={styles.subContainerStyle}
                isSpecialDropdown={true}
                renderRightIcon={()=><DropdownIcon width={14} height={14}/>}
                errorTextStyle={styles.errorText}
                renderCustomRightIcon={<Calander />}
            />

            {renderDurationSelction()}

            <DropdownComponent
                data={dropDownCategories}
                value={state.category.value}
                error={state.category.error}
                placeholder='Select Category'
                label='Category'
                onChange={ item =>
                    setState( preVal =>({
                        ...preVal,
                        category: { value:item.value, error:"" }
                }))}
                
                dropDownStyle={styles.dropdownItemContainerStyle}
                selectedTextStyle={styles.placeholderTextStyle}
                placeholderTextStyle={styles.placeholderTextStyle}
                containerStyle={styles.containerStyle}
                style={styles.subContainerStyle}
                isSpecialDropdown={true}
                renderRightIcon={()=><DropdownIcon width={14} height={14}/>}
                renderCustomRightIcon={<Material/>}
                errorTextStyle={styles.errorText}
            />

            <DropdownComponent
                data={dropDownPaymentMethods}
                value={state.paymentMethod.value}
                error={state.paymentMethod.error}
                placeholder='Select Payment Method'
                label='Payment Method'
                selectedTextStyle={styles.placeholderTextStyle}
                dropdownPosition='bottom'
                onChange={item => 
                    setState( preVal =>({
                        ...preVal,
                        paymentMethod:{ value:item.value, error:''}
                    }))
                }
                placeholderTextStyle={styles.placeholderTextStyle}
                containerStyle={styles.containerStyle}
                dropDownStyle={[styles.dropdownItemContainerStyle]}
                style={styles.subContainerStyle}
                isSpecialDropdown={true}
                renderRightIcon={()=><DropdownIcon width={14} height={14}/>}
                renderCustomRightIcon={<Payment/>}
                errorTextStyle={styles.errorText}
            />

            <InputBox
                label='Note'
                multiline={true}
                numberOfLines={3}
                value={state.notes.value}
                error={state.notes.error}
                onChangeText={ value =>
                    setState( preVal =>({
                        ...preVal,
                        notes:{ value, error:''}
                    }))
                }
                placeholder={config.notePlaceholder}
                containerStyle={styles.containerStyle}
                subContainerStyle={styles.noteSubContainerStyle}
                icon={<Note/>}
            />

            <View style={styles.sepratorLineStyle}/>

            {renderNotificationPreferencesSection()}

            <Button 
                label='Save' 
                withGradient={false}
                onPress={submitBill}
                textStyle={styles.saveButtonTextStyle}
                style={styles.saveButtonStyle} 
            />

        </ScrollView>
   </Content>
  )
}


const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout:ThemeLayout
) => StyleSheet.create({
    containerStyle:{
        ...Layout.alignItemSelfCenter,
        marginTop:14,
        borderRadius:scale(20),
    },
    subContainerStyle:{
        backgroundColor:Colors.backgroundColor2,
        height:SCREEN_HEIGHT*0.07,
        width: Layout.screenWidth.width - 60,
        borderRadius:scale(20),
        borderWidth:0,
        ...Layout.alignItemSelfCenter
    },
    noteContainerStyle:{
        ...Layout.alignItemSelfCenter,
        marginTop:12
    },
    noteSubContainerStyle:{
        height:SCREEN_HEIGHT*0.13,
        ...Layout.alignItemsStart,
        backgroundColor:Colors.backgroundColor2,
    },
    durationFontText:{
        ...Fonts.sz10
    },
    durationButtonStyle: {
        marginHorizontal:4,
        paddingVertical:6,
        paddingHorizontal:16,
    },
    placeholderTextStyle:{
        ...Fonts.font500,...Fonts.mediumFontSize,color:Colors.lightGrey
    },
    infoTextStyle:{
        alignSelf:"flex-end",
        color:Colors.white,
        ...Fonts.sz10,
        marginTop:8,
        lineHeight:14
    },
    sepratorLineStyle:{
        marginTop:30,
        borderWidth:0.5,
        borderColor:Colors.backgroundColor2,
    },
    dropDownStyle:{
        paddingVertical:4,
        marginTop:10,
        paddingHorizontal:10
    },
    dropdownItemContainerStyle:{
        width:Layout.screenWidth.width-60,
        marginLeft:scale(-20),
        // height:scale(200)
    },
    userNotificationPreferenc:{
        color:Colors.white,
        ...Fonts.font500,
        ...Fonts.sz10
    },
    dropDownContainerStyle:{
        paddingVertical:0,
        width:90
    },
    selectedTextStyle:{
        fontSize:10
    },
    preferenceText:{
        // {color:"white",fontSize:14},
        color:Colors.white,
        ...Fonts.sz14,
        ...Fonts.font500
    },
    button: {
        paddingVertical: 3,
        paddingHorizontal: 15,
        borderWidth: 1,
    },
    errorText:{
        ...Fonts.font500,
        ...Fonts.defaultFontSize,
        color: Colors.lightRed,
        marginTop: 10,
        marginHorizontal: scale(25),
    },
    saveButtonStyle:{
        backgroundColor:Colors.backgroundColor2,
        height:72,
        borderRadius:100,
        marginTop:30
    },
    saveButtonTextStyle:{
        ...Fonts.sz20,
        ...Fonts.font700
    }
})

export default AddBills
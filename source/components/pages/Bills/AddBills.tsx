import {View, ScrollView, StyleSheet} from 'react-native';
import React, {useCallback, useRef, useState} from 'react';
import {scale, verticalScale} from '../../../theme/scale';
import {IBills} from '../../../hooks/index.type';
import Note from '../../../../assets/icons/Note';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import RecurrenceSection from './RecurrenceSection';
import Dollar from '../../../../assets/icons/Dollar';
import DropdownComponent from '../../common/Dropdown';
import Payment from '../../../../assets/icons/Payment';
import useSaveBills from '../../../hooks/useSaveBills';
import {useGetCategory, useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {validateForm} from '../../../utils/validations';
import {Button, Content, InputBox} from '../../common';
import Calander from '../../../../assets/icons/Calander';
import Material from '../../../../assets/icons/Material';
import BillCheck from '../../../../assets/icons/BillCheck';
import SingleDatePicker from '../../common/SingleDatePicker';
import DropdownIcon from '../../../../assets/icons/DropdownIcon';
import config, {DaysBeforeDueDate, generateTimeSlots} from './config';
import useGetPaymentCategories from '../../../hooks/useGetPaymentCategories';
import NotificationPreferencesSection from './NotificationPreferencesSection';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {formatCurrency} from '../../../utils/formattedText';
import { isPlatformIos } from '../../../utils/helper';

export type BillCategories = {
  label: string;
  value: string;
};

export type PaymentCategories = {
  label: string;
  value: string;
};

type FormField = { value: string; error: string; };
type AmountField = FormField & { numericValue: string };

type FormData = {
  name: FormField,
  amount: AmountField,
  dueDate: FormField,
  category: FormField,
  paymentMethod: FormField,
  recurrence: FormField,
  notes: FormField,
  status: string,
  daysBefore: FormField,
  // timeOfDay: FormField,
  type: FormField,
};

const AddBills = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();
  const styles = React.useMemo(
    () => styleFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const [isFormInvalid, setIsFormInvalid] = useState<boolean>(true);

  const [dropDownCategories, setDropDownCategories] = useState<
    BillCategories[]
  >([]);
  const [dropDownPaymentMethods, setDropDownPaymentMethods] = useState<
    PaymentCategories[]
  >([]);
  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | ''
  >('');
  const [billDuration, setBillDuration] = React.useState<
    'Monthly' | 'Quarterly' | 'Yearly' | 'One-Time' | string
  >('');

  // const initialState = {
  //   name: {value: '', error: ''},
  //   amount: {value: '', error: '', numericValue: ''},
  //   dueDate: {value: '', error: ''},
  //   category: {value: '', error: ''},
  //   paymentMethod: {value: '', error: ''},
  //   recurrence: {value: billDuration, error: ''},
  //   notes: {value: '', error: ''},
  //   status: 'Unpaid',
  //   daysBefore: {value: '1 day', error: ''},
  //   // timeOfDay: {value: '11:00', error: ''},
  //   type: {value: 'email', error: ''},
  // };

  const getInitialState = (): FormData => ({
    name: {value: '', error: ''},
    amount: {value: '', error: '', numericValue: ''},
    dueDate: {value: '', error: ''},
    category: {value: 'Rent', error: ''},
    paymentMethod: {value: '', error: ''},
    recurrence: {value: billDuration, error: ''},
    notes: {value: '', error: ''},
    status: 'Unpaid',
    daysBefore: {value: '1 day', error: ''},
    type: {value: 'email', error: ''},
  });

  const [state, setState] = 
        React.useState<FormData>(getInitialState());
  const [selectedDate, setSelectedDate] = 
        React.useState<Date | string>(new Date().toISOString().split("T")[0]);
  

  const inputRefs = useRef({});
  const {categories} = useGetCategory();
  const {paymentCategories} = useGetPaymentCategories();

  // Edit Bills Details
  const route: RouteProp<{params: {data?: IBills}}, 'params'> = useRoute();
  const { data: EditBillData } = route.params || undefined;

  const { saveBill } = useSaveBills(EditBillData?._id);

  useFocusEffect(
    useCallback(() => {
      setState(getInitialState());
    }, [EditBillData]),
  );

  React.useEffect(() => {
    if (EditBillData) {
      setState({
        name: {value: EditBillData.name || '', error: ''},
        amount: {
          value: EditBillData.amount ? `${EditBillData.amount}` : '',
          numericValue: EditBillData.amount ? `${EditBillData.amount}` : '',
          error: '',
        },
        dueDate: {value: EditBillData.dueDate.split('T')[0] || '', error: ''},
        category: {value: EditBillData.category || '', error: ''},
        paymentMethod: {value: EditBillData.paymentMethod || '', error: ''},
        recurrence: {value: EditBillData.recurrence || '', error: ''},
        notes: {value: EditBillData.notes || '', error: ''},
        status: EditBillData.status || 'Unpaid',
        daysBefore: {value: EditBillData.daysBefore || '1', error: ''},
        // timeOfDay: {value: EditBillData.timeOfDay || '11:00', error: ''},
        type: {value: EditBillData.type || 'email', error: ''},
      });
      setBillDuration(EditBillData.recurrence || '');
    }
  }, [EditBillData]);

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
    let temCategories: PaymentCategories[] = [];
    if (paymentCategories?.paymentMethods.length) {
      temCategories = paymentCategories?.paymentMethods.map(cat => {
        return {
          label: cat,
          value: cat,
        };
      });
      setDropDownPaymentMethods(temCategories);
    }
  }, [paymentCategories]);

  const submitBill = async () => {
    let {isValid, newState} = validateForm(state);
    
    setIsFormInvalid(isValid);
    setState(newState);
    if (isValid) {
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
        // timeOfDay: state.timeOfDay.value,
        type: state.type.value,
      };
      //console.log("Bill state -=>",data);
      
      // // @ts-ignore
      let {response} = await saveBill(data);
      if (response?.success) {
        navigation.navigate('Bills');
      }
    }
  };

  // ====================== UI =========================

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: verticalScale(560),
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'calendar':
        returnValue.text = 'Select bill due date:';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          <SingleDatePicker
            minDate={new Date()}
            selectedDate={selectedDate}
            allowBackwardRangeSelect={false}
            setSelectedDate={date => {
              setSelectedDate(date);
              setState(preVal => ({
                ...preVal,
                dueDate: {value: date, error: ''},
              }));
            }}
            selectedDayColor={Colors.primaryColor}
            allowRangeSelection={false}
            handleSubmit={() => {
              setCurrentBottomSheet('');
            }}
          />
        );
        //returnValue.contentHeight = 500;
        break;
      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
  };

  const formateAmount = (value: string, field: string) => {
    // Allow only digits and one decimal point
    let rawValue = value.replace(/[^0-9.]/g, '');

    // Prevent multiple decimals
    const parts = rawValue.split('.');
    if (parts.length > 2) {
      rawValue = parts[0] + '.' + parts.slice(1).join('');
    }

    setState(prevVal => ({
      ...prevVal,
      [field]: {
        value: rawValue,
        error: '',
        numericValue: rawValue,
      },
    }));
  };

  return (
    <Content
      headerText={EditBillData?._id ? 'Edit Bill' : 'Add Bill'}
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flexGrow:1}}
        // contentContainerStyle={{ flexGrow: 1, paddingBottom:scale(80) }}
        // enableOnAndroid={true}
        // extraScrollHeight={100}
        // keyboardShouldPersistTaps="handled"
        // showsVerticalScrollIndicator={false}
        //contentContainerStyle={{height: SCREEN_HEIGHT + 120}}
        >
        <InputBox
          label="Bill name"
          value={state.name.value}
          error={state.name.error}
          placeholder={config.billName}
          containerStyle={styles.containerStyle}
          subContainerStyle={styles.subContainerStyle}
          onChangeText={value => {
            setState(prevVal => ({
              ...prevVal,
              name: {value, error: ''},
            }));
          }}
          icon={<BillCheck />}
        />

        <InputBox
          label="Amount"
          icon={<Dollar />}
          showCurrencyIcon={true}
          keyboardType="number-pad"
          error={state.amount.error}
          placeholder={config.amount}
          style={{...Layout.fullWidth}}
          containerStyle={styles.containerStyle}
          onChangeText={value => formateAmount(value, 'amount')}
          subContainerStyle={styles.subContainerStyle}
          value={
            state.amount.value === '' || state.amount.value.endsWith('.')
              ? state.amount.value
              : formatCurrency(state.amount.value, false)
          }
        />

        <DropdownComponent
          data={[]}
          label="Due date"
          value={state.dueDate.value}
          error={state.dueDate.error}
          onChange={() => {}}
          isSpecialDropdown={true}
          style={styles.dropdownContainer}
          errorTextStyle={styles.errorText}
          renderCustomRightIcon={<Calander />}
          containerStyle={styles.containerStyle}
          onFocus={() => setCurrentBottomSheet('calendar')}
          placeholderTextStyle={styles.placeholderTextStyle}
          dropDownStyle={[styles.dropdownItemContainerStyle]}
          renderRightIcon={() => <DropdownIcon width={14} height={14} />}
          placeholder={
            state.dueDate.value ? state.dueDate.value : 'Select due date'
          }
          selectedTextStyle={
            state.dueDate.error
              ? {...styles.placeholderTextStyle, color: Colors.lightRed}
              : styles.placeholderTextStyle
          }
        />

        {/* Recurrence Section  */}
        <RecurrenceSection
          billDuration={state.recurrence.value}
          setBillDuration={value =>
            setState(prev => ({
              ...prev,
              recurrence: {value: value, error: ''},
            }))
          }
        />

        <DropdownComponent
          label="Category"
          data={dropDownCategories}
          value={state.category.value}
          error={state.category.error}
          placeholder="Select category"
          onChange={item =>
            setState(preVal => ({
              ...preVal,
              category: {value: item.value, error: ''},
            }))
          }
          dropDownStyle={styles.dropdownItemContainerStyle}
          selectedTextStyle={styles.placeholderTextStyle}
          placeholderTextStyle={styles.placeholderTextStyle}
          containerStyle={styles.containerStyle}
          style={styles.dropdownContainer}
          isSpecialDropdown={true}
          renderRightIcon={() => <DropdownIcon width={14} height={14} />}
          renderCustomRightIcon={<Material />}
          errorTextStyle={styles.errorText}
        />

        <DropdownComponent
          data={dropDownPaymentMethods}
          value={state.paymentMethod.value}
          error={state.paymentMethod.error}
          placeholder="Select payment method"
          label="Payment method"
          selectedTextStyle={styles.placeholderTextStyle}
          dropdownPosition="bottom"
          onChange={item =>
            setState(preVal => ({
              ...preVal,
              paymentMethod: {value: item.value, error: ''},
            }))
          }
          placeholderTextStyle={styles.placeholderTextStyle}
          containerStyle={styles.containerStyle}
          dropDownStyle={[styles.dropdownItemContainerStyle]}
          style={styles.dropdownContainer}
          isSpecialDropdown={true}
          renderRightIcon={() => <DropdownIcon width={14} height={14} />}
          renderCustomRightIcon={<Payment />}
          errorTextStyle={styles.errorText}
        />

        <InputBox
          label="Note"
          multiline={true}
          numberOfLines={3}
          value={state.notes.value}
          error={state.notes.error}
          onChangeText={value =>
            setState(preVal => ({
              ...preVal,
              notes: {value, error: ''},
            }))
          }
          placeholder={config.notePlaceholder}
          containerStyle={styles.noteContainerStyle}
          subContainerStyle={styles.noteSubContainerStyle}
          icon={<Note />}
        />

        <View style={styles.sepratorLineStyle} />

        {/* Notification Preference Section  */}
        <NotificationPreferencesSection
          state={state}
          setState={setState}
          DaysBeforeDueDate={DaysBeforeDueDate}
          generateTimeSlots={generateTimeSlots}
        />

        <Button
          label="Save"
          withGradient={false}
          onPress={submitBill}
          textStyle={styles.saveButtonTextStyle}
          style={styles.saveButtonStyle}
        />
      </View>
    </Content>
  );
};

const styleFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    containerStyle: {
      ...Layout.alignItemSelfCenter,
      marginTop: 14,
      borderRadius: scale(20),
    },
    subContainerStyle: {
      backgroundColor: Colors.backgroundColor2,
      height: SCREEN_HEIGHT * 0.08,
      width: Layout.screenWidth.width - 40,
      borderRadius: scale(20),
      borderWidth: 0,
      ...Layout.alignItemSelfCenter,
    },
    dropdownContainer: {
      backgroundColor: Colors.backgroundColor2,
      height: SCREEN_HEIGHT * 0.08,
      width: Layout.screenWidth.width - 40,
      borderRadius: scale(20),
      borderWidth: 0,
      ...Layout.alignItemSelfCenter,
    },
    noteContainerStyle: {
      marginTop: 12,
      ...Layout.alignItemSelfCenter,
    },
    noteSubContainerStyle: {
      ...Layout.alignItemsStart,
      height: SCREEN_HEIGHT * 0.13,
      width: Layout.screenWidth.width - 40,
      backgroundColor: Colors.backgroundColor2,
    },
    durationFontText: {
      ...Fonts.sz10,
    },
    durationButtonStyle: {
      marginHorizontal: 4,
      paddingVertical: 6,
      paddingHorizontal: 16,
    },
    placeholderTextStyle: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
      //backgroundColor:"red",
      marginTop: isPlatformIos()? scale(8) : scale(5),
      color: Colors.lightGrey,
    },
    infoTextStyle: {
      alignSelf: 'flex-end',
      color: Colors.white,
      ...Fonts.sz10,
      marginTop: 8,
      lineHeight: 14,
    },
    sepratorLineStyle: {
      marginTop: 30,
      borderWidth: 0.5,
      borderColor: Colors.backgroundColor2,
    },
    dropDownStyle: {
      paddingVertical: 4,
      marginTop: 10,
      paddingHorizontal: 10,
    },
    dropdownItemContainerStyle: {
      width: Layout.screenWidth.width - 60,
      marginLeft: scale(-20),
      // height:scale(200)
    },
    userNotificationPreferenc: {
      color: Colors.white,
      ...Fonts.font500,
      ...Fonts.sz10,
    },
    dropDownContainerStyle: {
      paddingVertical: 0,
      width: 90,
    },
    selectedTextStyle: {
      fontSize: 10,
    },
    preferenceText: {
      // {color:"white",fontSize:14},
      color: Colors.white,
      ...Fonts.sz14,
      ...Fonts.font500,
    },
    button: {
      paddingVertical: 3,
      paddingHorizontal: 15,
      borderWidth: 1,
    },
    errorText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.lightRed,
      marginTop: 10,
      marginHorizontal: scale(25),
    },
    saveButtonStyle: {
      backgroundColor: Colors.backgroundColor2,
      //height: 72,
      borderRadius: scale(100),
      marginTop: verticalScale(30),
    },
    saveButtonTextStyle: {
      ...Fonts.sz20,
      ...Fonts.font700,
    },
  });

export default AddBills;

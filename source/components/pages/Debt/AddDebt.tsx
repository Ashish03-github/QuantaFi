import {View, ScrollView, StyleSheet} from 'react-native';
import React, {useCallback, useState} from 'react';
import {
  Button,
  Content,
  InputBox,
} from '../../common';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useGetCategory, useSaveDebt, useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import config, {DaysBeforeDueDate, generateTimeSlots } from '../Bills/config';
import Calander from '../../../../assets/icons/Calander';
import Dollar from '../../../../assets/icons/Dollar';
import BillCheck from '../../../../assets/icons/BillCheck';
import DropdownComponent from '../../common/Dropdown';
import {scale} from '../../../theme/scale';
import DropdownIcon from '../../../../assets/icons/DropdownIcon';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {validateAddDebtForm, validateForm} from '../../../utils/validations';
import useGetPaymentCategories from '../../../hooks/useGetPaymentCategories';
import useSaveBills from '../../../hooks/useSaveBills';
import SingleDatePicker from '../../common/SingleDatePicker';
import {IBills} from '../../../hooks/index.type';
import {
  DrawerNavigation,
} from '../../../navigation';
import NotificationPreferencesSection from '../Bills/NotificationPreferencesSection';
import Material from '../../../../assets/icons/Material';
import Payment from '../../../../assets/icons/Payment';

export type BillCategories = {
  label: string;
  value: string;
};

export type PaymentCategories = {
  label: string;
  value: string;
};

const AddDebt = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => styleFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  // const [isFormInvalid, setIsFormInvalid] = useState<boolean>(true);

  // const [dropDownCategories, setDropDownCategories] = useState<
  //   BillCategories[]
  // >([]);
  // const [dropDownPaymentMethods, setDropDownPaymentMethods] = useState<
  //   PaymentCategories[]
  // >([]);

  const initialState = {
    name: {value: '', error: ''},
    initialAmount: {value: '', error: '', numericValue: ''},
    interestRate: {value: '', error: ''},
    minimumPayment: {value: '', error: '', numericValue: ''},
    dueDate: {value: '', error: ''},
    daysBefore: {value: '1', error: ''},
    timeOfDay: {value: '11:00 AM', error: ''},
    type: {value: 'email', error: ''},
  }

  const [state, setState] = useState(initialState);

  // const {categories} = useGetCategory();
  // const {paymentCategories} = useGetPaymentCategories();
  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | ''
  >('');

  // Edit Bills Details
  // const route = useRoute<AddBillRouteProps['route']>();
  const route: RouteProp<{params: {data?: IBills}}, 'params'> = useRoute();
  const {data: EditBillData} = route.params || {};

  const { saveDebt } = useSaveDebt()


  // useFocusEffect(
  //   useCallback(()=>{
  //     setState(initialState)
  //   },[EditBillData])
  // )

  React.useEffect(() => {
    if (EditBillData) {
      setState({
        name: {value: EditBillData.name || '', error: ''},
        initialAmount: {
          value: EditBillData.amount ? `${EditBillData.amount}` : '',
          numericValue: EditBillData.amount ? `${EditBillData.amount}` : '',
          error: '',
        },
        dueDate: {value: EditBillData.dueDate.split('T')[0] || '', error: ''},
        interestRate: {value: EditBillData.paymentMethod || '', error: ''},
        minimumPayment: {value: EditBillData.recurrence || '', error: '', numericValue:''},
        daysBefore: {value: EditBillData.daysBefore || '1', error: ''},
        timeOfDay: {value: EditBillData.timeOfDay || '11:00 AM', error: ''},
        type: {value: EditBillData.type || 'email', error: ''},
      });
    }
  }, [EditBillData]);

  // React.useEffect(() => {
  //   let temCategories: BillCategories[] = [];
  //   if (categories?.categories.length) {
  //     temCategories = categories?.categories.map(cat => {
  //       return {
  //         label: cat,
  //         value: cat,
  //       };
  //     });
  //   }
  //   setDropDownCategories(temCategories);
  // }, [categories]);

  // React.useEffect(() => {
  //   let temCategories: PaymentCategories[] = [];
  //   if (paymentCategories?.paymentMethods.length) {
  //     temCategories = paymentCategories?.paymentMethods.map(cat => {
  //       return {
  //         label: cat,
  //         value: cat,
  //       };
  //     });
  //     setDropDownPaymentMethods(temCategories);
  //   }
  // }, [paymentCategories]);

  const submitDebtForm = async () => {
    let {isValid, newState} = validateAddDebtForm(state);
    // setIsFormInvalid(isValid);
    setState(newState);
    if (isValid) {
      let data = {
        name: state.name.value,
        initialAmount: state.initialAmount.numericValue,
        dueDate: state.dueDate.value,
        interestRate: state.interestRate.value,
        minimumPayment: state.minimumPayment.value,
        daysBefore: state.daysBefore.value,
        timeOfDay: state.timeOfDay.value,
        type: state.type.value,
      };
      // @ts-ignore
      try {
        await saveDebt(data);
        setState(initialState)
        navigation.navigate("Debt")
      } catch (error) {
        console.log("Add Debt Failed", error)
      }
    }
  };

  // ====================== UI =========================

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
            handleSubmit={date => {
              setState(preVal => ({
                ...preVal,
                dueDate: {value: date, error: ''},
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

  const navigation = useNavigation<DrawerNavigation>();

  return (
    <Content
      headerText={EditBillData?._id ? 'Edit debt' : 'Add a debt'}
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <ScrollView
        style={{height: SCREEN_HEIGHT - scale(120)}}
        showsVerticalScrollIndicator={false}>

        <View style={{height:SCREEN_HEIGHT/1.38}}>
          <InputBox
            label="Debt name"
            value={state.name.value}
            error={state.name.error}
            placeholder={"Enter debt name"}
            labelStyle={styles.inputLabelStyle}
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
            label="Initial debt amount"
            keyboardType="number-pad"
            showCurrencyIcon={true}
            value={state.initialAmount.value}
            error={state.initialAmount.error}
            placeholder={"Enter initial amount"}
            style={{...Layout.fullWidth}}
            labelStyle={styles.inputLabelStyle}
            containerStyle={styles.containerStyle}
            subContainerStyle={styles.subContainerStyle}
            onChangeText={value => {
              let numericValue = value.replace(/[^0-9.]/g, '0');
              let formattedValue =
                parseFloat(numericValue).toLocaleString('en-US');
              setState(prevVal => ({
                ...prevVal,
                initialAmount: {
                  value: formattedValue,
                  error: '',
                  numericValue: numericValue,
                },
              }));
            }}
            icon={<Dollar />}
          />

          <InputBox
            label="Interest rate (APR)"
            keyboardType="number-pad"
            showCurrencyIcon={true}
            value={state.interestRate.value}
            error={state.interestRate.error}
            placeholder={"Enter interest rate"}
            style={{...Layout.fullWidth}}
            labelStyle={styles.inputLabelStyle}
            containerStyle={styles.containerStyle}
            subContainerStyle={styles.subContainerStyle}
            onChangeText={value => {
              let numericValue = value.replace(/[^0-9.]/g, '0');
              let formattedValue =
                parseFloat(numericValue).toLocaleString('en-US');
              setState(prevVal => ({
                ...prevVal,
                interestRate: {
                  value: formattedValue,
                  error: '',
                },
              }));
            }}
            icon={<Material />}
          />

          <InputBox
            label="Minimum monthly payment"
            keyboardType="number-pad"
            showCurrencyIcon={true}
            value={state.minimumPayment.value}
            error={state.minimumPayment.error}
            placeholder={"Enter monthly payment"}
            style={{...Layout.fullWidth}}
            labelStyle={styles.inputLabelStyle}
            containerStyle={styles.containerStyle}
            subContainerStyle={styles.subContainerStyle}
            onChangeText={value => {
              let numericValue = value.replace(/[^0-9.]/g, '0');
              let formattedValue =
                parseFloat(numericValue).toLocaleString('en-US');
              setState(prevVal => ({
                ...prevVal,
                minimumPayment: {
                  value: formattedValue,
                  error: '',
                  numericValue:numericValue
                },
              }));
            }}
            icon={<Payment />}
          />

          <DropdownComponent
            data={[]}
            value={state.dueDate.value}
            error={state.dueDate.error}
            label="Payment due date"
            placeholder={
              state.dueDate.value ? state.dueDate.value : 'Select due date'
            }
            onChange={() => {}}
            onFocus={() => setCurrentBottomSheet('calendar')}
            labelStyle={styles.inputLabelStyle}
            selectedTextStyle={
              state.dueDate.error
                ? {...styles.placeholderTextStyle, color: Colors.lightRed}
                : styles.placeholderTextStyle
            }
            dropDownStyle={[styles.dropdownItemContainerStyle]}
            placeholderTextStyle={styles.placeholderTextStyle}
            containerStyle={styles.containerStyle}
            style={styles.subContainerStyle}
            isSpecialDropdown={true}
            renderRightIcon={() => <DropdownIcon width={14} height={14} />}
            errorTextStyle={styles.errorText}
            renderCustomRightIcon={<Calander />}
          />

          <View style={styles.sepratorLineStyle} />


          <NotificationPreferencesSection
            state={state}
            setState={setState}
            DaysBeforeDueDate={DaysBeforeDueDate}
            generateTimeSlots={generateTimeSlots}
          />

        </View>
        <View style={{flex:0.3}}>
          <Button
            label="Save"
            withGradient={false}
            onPress={submitDebtForm}
            textStyle={styles.saveButtonTextStyle}
            style={styles.saveButtonStyle}
          />
        </View>
      </ScrollView>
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
      height: SCREEN_HEIGHT * 0.07,
      width: Layout.screenWidth.width - 60,
      borderRadius: scale(20),
      borderWidth: 0,
      ...Layout.alignItemSelfCenter,
    },
    inputLabelStyle:{
      ...Fonts.sz12,
      ...Fonts.font500
    },
    noteContainerStyle: {
      ...Layout.alignItemSelfCenter,
      marginTop: 12,
    },
    noteSubContainerStyle: {
      height: SCREEN_HEIGHT * 0.13,
      ...Layout.alignItemsStart,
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
      height: 72,
      borderRadius: 100,
      marginTop: 30,
    },
    saveButtonTextStyle: {
      ...Fonts.sz20,
      ...Fonts.font700,
    },
});

export default AddDebt;

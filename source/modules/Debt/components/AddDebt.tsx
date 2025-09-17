import {View, StyleSheet} from 'react-native';
import React from 'react';
import {
  BannerAdComponent,
  Button,
  Content,
  InputBox,
} from '../../../components/common';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useSaveDebt, useGetDebtDetailsById} from '../hooks';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {DebtFormData} from '../types';
import {
  DaysBeforeDueDate,
  generateTimeSlots,
} from '../../../modules/Bills/components';
import Calander from '../../../../assets/icons/Calander';
import Dollar from '../../../../assets/icons/Dollar';
import BillCheck from '../../../../assets/icons/BillCheck';
import DropdownComponent from '../../../components/common/Dropdown';
import {scale, verticalScale} from '../../../theme/scale';
import DropdownIcon from '../../../../assets/icons/DropdownIcon';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {validateAddDebtForm} from '../../../utils/validations';
import SingleDatePicker from '../../../components/common/SingleDatePicker';
import {DrawerNavigation} from '../../../navigation';
import {NotificationPreferencesSection} from '../../../modules/Bills/components';
import Material from '../../../../assets/icons/Material';
import Payment from '../../../../assets/icons/Payment';
import {formatCurrency} from '../../../utils/formattedText';
import {isPlatformIos} from '../../../utils/helper';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import analyticsService from '../../../utils/analytics';
import adUnits from '../../../utils/bannerAdsId';

type DebtFormState = {
  name: {value: string; error: string};
  initialAmount: {value: string; error: string; numericValue: string | number};
  interestRate: {value: string; error: string};
  minimumPayment: {value: string; error: string; numericValue: string | number};
  dueDate: {value: string; error: string};
  daysBefore: {value: string; error: string};
  type: {value: string; error: string};
};

const AddDebt = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();
  const styles = React.useMemo(
    () => styleFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const initialState: DebtFormState = {
    name: {value: '', error: ''},
    initialAmount: {value: '', error: '', numericValue: ''},
    interestRate: {value: '', error: ''},
    minimumPayment: {value: '', error: '', numericValue: ''},
    dueDate: {value: '', error: ''},
    daysBefore: {value: '1 day', error: ''},
    type: {value: 'email', error: ''},
  };

  const [state, setState] = React.useState<DebtFormState>(initialState);
  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'addEdit' | 'calendar' | ''
  >('');

  const route: RouteProp<{params: {id?: string}}, 'params'> = useRoute();
  const {id} = route.params || {id: '123456'};

  const {saveDebt, setOldDebtDetailsForAnalytics} = useSaveDebt(id);
  const {debt, getDebtById} = useGetDebtDetailsById(id);

  React.useEffect(() => {
    CrashReporter.setScreen(id ? 'Edit Debt' : 'Add Debt');
    const screenName = id ? 'Edit Debt Screen' : 'Add Debt Screen';
    analyticsService.logScreenView(screenName);

    if (id) {
      CrashReporter.logEvent('Fetching debt by ID', {id});
      getDebtById();
    }
  }, [id]);

  React.useEffect(() => {
    if (id && debt) {
      CrashReporter.logEvent('Loaded debt for edit', {id, debt});

      // Set old debt details for analytics tracking
      setOldDebtDetailsForAnalytics({
        initialAmount: debt.initialAmount,
        minimumPayment: debt.minimumPayment,
        dueDate: debt.dueDate,
        interestRate: debt.interestRate,
        daysBefore: debt.daysBefore,
      });

      setState({
        name: {value: debt.name, error: ''},
        initialAmount: {
          value: debt.initialAmount.toString(),
          error: '',
          numericValue: debt.initialAmount,
        },
        interestRate: {value: debt.interestRate.toString(), error: ''},
        minimumPayment: {
          value: debt.minimumPayment.toFixed(1),
          error: '',
          numericValue: debt.minimumPayment,
        },
        dueDate: {value: debt.dueDate, error: ''},
        daysBefore: {value: debt.daysBefore, error: ''},
        type: {value: debt.type || 'email', error: ''},
      });
    } else {
      setState(initialState);
      CrashReporter.logEvent('Reset debt form to initial state');
    }
  }, [debt, id]);

  const formateAmount = (value: string, field: string) => {
    CrashReporter.logEvent('Typing amount', {field, value});
    let rawValue = value.replace(/[^0-9.]/g, '');
    const parts = rawValue.split('.');
    if (parts.length > 2) {
      rawValue = parts[0] + '.' + parts[1];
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

  const submitDebtForm = async () => {
    CrashReporter.logEvent('Submit debt form attempt', {formState: state});
    let {isValid, newState} = validateAddDebtForm(state);
    setState(newState);

    if (isValid) {
      let data = {
        name: state.name.value,
        type: state.type.value,
        dueDate: state.dueDate.value,
        daysBefore: state.daysBefore.value,
        interestRate: state.interestRate.value,
        initialAmount: state.initialAmount.numericValue.toString(),
        minimumPayment: state.minimumPayment.numericValue.toString(),
      };

      try {
        CrashReporter.logEvent('Saving debt', data);
        let {response} = await saveDebt(data);
        if (response?.success) {
          CrashReporter.logEvent('Debt saved successfully', {
            id: response.debts,
          });
          setState(initialState);
          navigation.navigate('Debt');
        } else {
          CrashReporter.reportApiFailure('saveDebt', response, {
            reason: 'Save debt failed',
            data: data,
          });
        }
      } catch (error) {
        CrashReporter.reportApiFailure('saveDebt', error, {
          reason: 'Unhandled exception while saving debt',
          data: state,
        });
      }
    } else {
      CrashReporter.logEvent('Debt form validation failed', newState);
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
      case 'calendar':
        CrashReporter.logEvent('Opened calendar bottom sheet');
        returnValue.text = 'Select bill due date:';
        returnValue.handleClose = () => {
          CrashReporter.logEvent('Closed calendar bottom sheet');
          setCurrentBottomSheet('');
        };
        returnValue.content = (
          <SingleDatePicker
            type="start"
            minDate={new Date()}
            selectedDate={
              state.dueDate.value || new Date().toISOString().split('T')[0]
            }
            allowBackwardRangeSelect={false}
            allowRangeSelection={false}
            setSelectedDate={date => {
              const formattedDate = new Date(date).toISOString().split('T')[0];
              CrashReporter.logEvent('Selected due date', {
                date: formattedDate,
              });
              setState(prev => ({
                ...prev,
                dueDate: {value: formattedDate, error: ''},
              }));
            }}
            handleSubmit={date => {
              setCurrentBottomSheet('');
              CrashReporter.logEvent('Confirmed due date', {date});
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

  return (
    <Content
      showBottomSheet={currentButtomSheet !== ''}
      headerText={id ? 'Edit debt' : 'Add a debt'}
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetContent={getBottomSheetDetails().content}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flex: 1}}>
        <InputBox
          testID="debt-name-input"
          label="Debt name"
          value={state.name.value}
          error={state.name.error}
          style={{...Layout.fullWidth}}
          placeholder={'Enter debt name'}
          labelStyle={styles.inputLabelStyle}
          containerStyle={styles.containerStyle}
          subContainerStyle={styles.inputContainerStyle}
          onChangeText={value => {
            CrashReporter.logEvent('Debt name input', {value});
            setState(prevVal => ({
              ...prevVal,
              name: {value, error: ''},
            }));
          }}
          icon={<BillCheck />}
        />

        <InputBox
          testID="initial-amount-input"
          icon={<Dollar />}
          showCurrencyIcon={true}
          keyboardType="decimal-pad"
          label="Initial debt amount"
          style={{...Layout.fullWidth}}
          error={state.initialAmount.error}
          labelStyle={styles.inputLabelStyle}
          placeholder={'Enter initial amount'}
          containerStyle={styles.containerStyle}
          subContainerStyle={styles.inputContainerStyle}
          onChangeText={value => formateAmount(value, 'initialAmount')}
          value={
            state.initialAmount.value === '' ||
            state.initialAmount.value.endsWith('.')
              ? state.initialAmount.value
              : formatCurrency(state.initialAmount.value, false)
          }
        />

        <InputBox
          testID="interest-rate-input"
          icon={<Material />}
          keyboardType="number-pad"
          label="Interest rate (APR)"
          error={state.interestRate.error}
          value={state.interestRate.value}
          placeholder={'Enter interest rate'}
          labelStyle={styles.inputLabelStyle}
          containerStyle={styles.containerStyle}
          subContainerStyle={styles.inputContainerStyle}
          onChangeText={value => {
            let numericValue = value.replace(/[^\d.]/g, '');
            const parts = numericValue.split('.');
            if (parts.length > 2) {
              numericValue = parts[0] + '.' + parts[1];
            }
            setState(prevVal => ({
              ...prevVal,
              interestRate: {
                value: numericValue,
                error: '',
              },
            }));
          }}
        />

        <InputBox
          testID="minimum-payment-input"
          icon={<Payment />}
          showCurrencyIcon={true}
          style={{...Layout.fill}}
          keyboardType="number-pad"
          label="Minimum monthly payment"
          error={state.minimumPayment.error}
          placeholder="Enter monthly payment"
          labelStyle={styles.inputLabelStyle}
          containerStyle={styles.containerStyle}
          placeholderTextColor={Colors.white}
          subContainerStyle={styles.inputContainerStyle}
          onChangeText={value => formateAmount(value, 'minimumPayment')}
          value={
            state.minimumPayment.value === '' ||
            state.minimumPayment.value.endsWith('.')
              ? state.minimumPayment.value
              : formatCurrency(state.minimumPayment.value, false)
          }
        />

        <DropdownComponent
          data={[]}
          onChange={() => {}}
          label="Payment due date"
          isSpecialDropdown={true}
          value={state.dueDate.value}
          error={state.dueDate.error}
          style={styles.subContainerStyle}
          errorTextStyle={styles.errorText}
          labelStyle={styles.inputLabelStyle}
          renderCustomRightIcon={<Calander />}
          containerStyle={styles.containerStyle}
          onFocus={() => setCurrentBottomSheet('calendar')}
          placeholderTextStyle={styles.placeholderTextStyle}
          dropDownStyle={[styles.dropdownItemContainerStyle]}
          renderRightIcon={() => <DropdownIcon width={14} height={14} />}
          placeholder={
            state.dueDate.value
              ? state.dueDate.value.split('T')[0]
              : 'Select due date'
          }
          selectedTextStyle={
            state.dueDate.error
              ? {...styles.placeholderTextStyle, color: Colors.lightRed}
              : styles.placeholderTextStyle
          }
        />

        <View style={styles.sepratorLineStyle} />

        <NotificationPreferencesSection
          state={state}
          setState={setState}
          DaysBeforeDueDate={DaysBeforeDueDate}
          generateTimeSlots={generateTimeSlots}
        />

        <Button
          testID="submit-debt-button"
          label="Save"
          withGradient={false}
          onPress={submitDebtForm}
          style={styles.saveButtonStyle}
          textStyle={styles.saveButtonTextStyle}
        />
      </View>

      <BannerAdComponent adUnitId={adUnits.addDebtsBanner} />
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
    inputContainerStyle: {
      backgroundColor: Colors.backgroundColor2,
      height: SCREEN_HEIGHT * 0.08,
      width: Layout.screenWidth.width - scale(40),
      borderRadius: scale(20),
      borderWidth: 0,
      ...Layout.alignItemSelfCenter,
    },
    subContainerStyle: {
      backgroundColor: Colors.backgroundColor2,
      height: SCREEN_HEIGHT * 0.08,
      width: Layout.screenWidth.width - scale(40),
      borderRadius: scale(20),
      borderWidth: 0,
      ...Layout.alignItemSelfCenter,
    },
    inputLabelStyle: {
      ...Fonts.sz12,
      ...Fonts.font500,
    },
    placeholderTextStyle: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
      color: Colors.lightGrey,
      marginTop: isPlatformIos() ? scale(8) : scale(5),
    },
    sepratorLineStyle: {
      marginTop: 30,
      borderWidth: 0.5,
      borderColor: Colors.backgroundColor2,
    },
    dropdownItemContainerStyle: {
      width: Layout.screenWidth.width - 60,
      marginLeft: scale(-20),
    },
    errorText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.lightRed,
      marginTop: 10,
      marginHorizontal: scale(25),
    },
    saveButtonStyle: {
      marginTop: scale(30),
      borderRadius: scale(100),
      backgroundColor: Colors.backgroundColor2,
    },
    saveButtonTextStyle: {
      ...Fonts.sz20,
      ...Fonts.font700,
    },
  });

export default AddDebt;

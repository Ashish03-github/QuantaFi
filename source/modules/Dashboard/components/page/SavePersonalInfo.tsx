import {View, ActivityIndicator} from 'react-native';
import React, {useState} from 'react';
import {UserIcon} from '../../../../../assets/icons';
import {useTheme} from '../../../../hooks';
import {useDispatch} from 'react-redux';
import {
  Button,
  InputBox,
  useBottomSheetStyles,
} from '../../../../components/common';
import {getLoggedinUserDetails} from '../../../../redux/reducers/user/index.actions';
import {
  inputPhoneMasking,
  returnOnlyNumber,
  unMasking,
  validateOnlyChacters,
  validatePhone,
} from '../../../../utils/validations';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSaveProfileInfo} from '../../../Profile/hooks';

const SavePersonalInfo = () => {
  const dispatch = useDispatch();
  const [state, setState] = React.useState({
    fname: {value: '', error: ''},
    lname: {value: '', error: ''},
    phone: {value: '', error: ''},
  });

  const {Colors, Layout} = useTheme();
  const {styles} = useBottomSheetStyles();
  const {saveProfileLoading, saveProfileInfo} = useSaveProfileInfo();
  const [loginProvider, setLoginProvider] = useState('');

  React.useEffect(() => {
    getLoggedInProvider();
  }, []);

  const getLoggedInProvider = async () => {
    const provider = await AsyncStorage.getItem('loginProvider');
    // console.log("Provider ==>",provider)
    if (provider) {
      setLoginProvider(provider);
    }
  };

  const handleSaveData = async () => {
    const phone = unMasking(state.phone.value);
    if (!(loginProvider === 'google' || loginProvider === 'apple')) {
      if (!state.fname.value) {
        setState(prevVal => ({
          ...prevVal,
          fname: {
            ...prevVal.fname,
            error: 'Please enter your first name',
          },
        }));
      } else if (!validateOnlyChacters(state.fname.value)) {
        setState(prevVal => ({
          ...prevVal,
          fname: {
            ...prevVal.fname,
            error: 'Please enter valid first name',
          },
        }));
      } else if (!phone) {
        setState(prevVal => ({
          ...prevVal,
          phone: {
            ...prevVal.phone,
            error: 'Please enter your phone number',
          },
        }));
      } else if (!validatePhone(phone)) {
        setState(prevVal => ({
          ...prevVal,
          phone: {
            ...prevVal.phone,
            error: 'Please enter valid phone number',
          },
        }));
      } else {
        const data = await saveProfileInfo({
          firstName: state.fname.value,
          lastName: state.lname.value,
          phoneNumber: phone,
        });
        if (data?.success) {
          dispatch(getLoggedinUserDetails());
        }
      }
    } else {
      const data = await saveProfileInfo({
        firstName: state.fname.value,
        lastName: state.lname.value,
        phoneNumber: phone,
      });
      if (data?.success) {
        dispatch(getLoggedinUserDetails());
      }
    }
  };

  return (
    <View>
      {!(loginProvider === 'google' || loginProvider === 'apple') ? (
        <InputBox
          label="First Name"
          icon={
            <UserIcon
              color={state.fname.error ? Colors.lightRed : Colors.primaryColor}
            />
          }
          placeholder="First Name"
          value={state.fname.value}
          // keyboardType="number-pad"
          error={state.fname.error}
          onChangeText={value =>
            setState(prevVal => ({
              ...prevVal,
              fname: {value: value, error: ''},
            }))
          }
          containerStyle={{marginBottom: 10}}
        />
      ) : null}

      {!(loginProvider === 'google' || loginProvider === 'apple') ? (
        <InputBox
          label="Last Name"
          icon={
            <UserIcon
              color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
            />
          }
          placeholder="Last Name"
          value={state.lname.value}
          // keyboardType="number-pad"
          error={state.lname.error}
          onChangeText={value =>
            setState(prevVal => ({
              ...prevVal,
              lname: {value: value, error: ''},
            }))
          }
          containerStyle={{marginBottom: 10}}
        />
      ) : null}

      <InputBox
        label="Phone Number"
        icon={
          <UserIcon
            color={state.phone.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        placeholder="Phone Number"
        value={state.phone.value}
        textContentType="telephoneNumber"
        autoComplete="tel"
        autoCorrect={false}
        keyboardType="number-pad"
        error={state.phone.error}
        onChangeText={value =>
          setState(prevVal => ({
            ...prevVal,
            phone: {
              value: inputPhoneMasking(returnOnlyNumber(value)),
              error: '',
            },
          }))
        }
        containerStyle={{marginBottom: 10}}
      />

      <View style={[Layout.alignItemSelfCenter, {marginTop: 20}]}>
        <Button
          icon={
            saveProfileLoading ? (
              <ActivityIndicator size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleSaveData}
          disabled={saveProfileLoading}
        />
      </View>
    </View>
  );
};

export default SavePersonalInfo;

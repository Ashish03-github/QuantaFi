import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

import {useTheme} from '../../../../hooks';
import useProfileStyle from './useProfileStyle';
import {Button, InputBox} from '../../../../components/common';
import DropdownComponent from '../../../../components/common/Dropdown';
import {btnOpacity} from '../../../../theme/variables';
import Calander from '../../../../../assets/icons/Calander';
import {DropdownIcon, UserIcon} from '../../../../../assets/icons';
import {BottomSheetType, IProfileState} from '../../types';
import {inputPhoneMasking, returnOnlyNumber} from '../../../../utils/validations';

interface IUpdateUserInfo {
  state: IProfileState;
  setState: React.Dispatch<React.SetStateAction<IProfileState>>;
  initialState: IProfileState;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleSubmitProfileDetails: any;
}
const UpdateUserInfo = ({
  state,
  setState,
  initialState,
  setCurrentBottomSheet,
  handleSubmitProfileDetails,
}: IUpdateUserInfo) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();

  return (
    <View style={{alignItems: 'center'}}>
      <InputBox
        testID="input-first-name"
        label="First name"
        placeholder="Enter first name"
        value={state.fname.value}
        error={state.fname.error}
        onChangeText={text => {
          setState(preVal => ({
            ...preVal,
            fname: {value: text, error: ''},
          }));
        }}
        subContainerStyle={styles.editDetailsInputFieldContainer}
        icon={
          <UserIcon
            color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
      />

      <InputBox
        testID="input-last-name"
        label="Last name"
        placeholder="Enter last name"
        value={state.lname.value}
        error={state.lname.error}
        onChangeText={text => {
          setState(preVal => ({
            ...preVal,
            lname: {value: text, error: ''},
          }));
        }}
        subContainerStyle={styles.editDetailsInputFieldContainer}
        icon={
          <UserIcon
            color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
      />

      {/* <DropdownComponent
        data={[]}
        label="Date of Birth"
        onChange={() => {}}
        value={state.dob.value}
        error={state.dob.error}
        isSpecialDropdown={true}
        style={styles.subContainerStyle}
        errorTextStyle={styles.errorText}
        containerStyle={styles.containerStyle}
        onFocus={() => setCurrentBottomSheet('calendar')}
        dropDownStyle={[styles.dropdownItemContainerStyle]}
        placeholderTextStyle={styles.placeholderTextStyle}
        renderRightIcon={() => <DropdownIcon width={14} height={14} />}
        placeholder={state.dob.value ? state.dob.value : 'Select date of birth'}
        renderCustomRightIcon={
          <Calander
            color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        selectedTextStyle={
          state.dob.error
            ? {...styles.placeholderTextStyle, color: Colors.lightRed}
            : styles.placeholderTextStyle
        }
      /> */}

      <InputBox
        testID="input-phone"
        label="Phone Number"
        placeholder="Enter phone number"
        keyboardType='number-pad'
        textContentType="telephoneNumber"
        autoComplete="tel"
        autoCorrect={false}
        importantForAutofill="yes"
        value={state.phone.value}
        error={state.phone.error}
        onChangeText={text => {
          setState(preVal => ({
            ...preVal,
            phone: {
              value: inputPhoneMasking(returnOnlyNumber(text)),
              error: '',
            },
          }));
        }}
        subContainerStyle={styles.editDetailsInputFieldContainer}
        icon={
          <UserIcon
            color={state.phone.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
      />

      <View style={styles.saveProfileDetailsButtonsContainer}>
        <Button
          testID="btn-save"
          label="Save"
          withGradient={false}
          onPress={handleSubmitProfileDetails}
          textStyle={{color: Colors.backgroundColor}}
          style={styles.saveProfileDetailsButton}
        />

        <TouchableOpacity
          testID="btn-cancel"
          style={{alignSelf: 'center'}}
          activeOpacity={btnOpacity}
          onPress={() => {
            setState(initialState);
            setCurrentBottomSheet('');
          }}>
          <Text style={styles.cancelDeleteText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UpdateUserInfo;

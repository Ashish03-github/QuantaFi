import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';

import {Button} from '../../common';
import {useTheme} from '../../../hooks';
import useProfileStyle from './useProfileStyle';
import {scale} from '../../../theme/scale';
import {btnOpacity} from '../../../theme/variables';
import {logoutUser} from '../../../redux/reducers/login/index.action';
import {resetLoggedInData} from '../../../redux/reducers/user';

interface ILogoutsheet {
  setState: any;
  initialState: any;
  setIsFormValid: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'delete' | 'logout' | 'edit' | 'calendar'>
  >;
}

const Logoutsheet = ({
  setState,
  initialState,
  setIsFormValid,
  setCurrentBottomSheet,
}: ILogoutsheet) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(resetLoggedInData());
    setCurrentBottomSheet('');
  };

  const handleCancel = () => {
    setIsFormValid(true);
    setState(initialState);
    setCurrentBottomSheet('');
  };

  return (
    <View style={styles.saveProfileDetailsButtonsContainer}>
      <Button
        label="Yes, log me out!"
        withGradient={false}
        onPress={handleLogout}
        textStyle={{color: Colors.backgroundColor}}
        style={{
          width: scale(177),
          borderRadius: 100,
          paddingVertical: scale(10),
          paddingHorizontal: scale(10),
          backgroundColor: Colors.primaryColor,
        }}
      />
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={handleCancel}
        activeOpacity={btnOpacity}>
        <Text style={styles.cancelDeleteText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Logoutsheet;

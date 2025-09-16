import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';

import {Button} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import useProfileStyle from './useProfileStyle';
import {scale} from '../../../../theme/scale';
import {btnOpacity} from '../../../../theme/variables';
import {logoutUser} from '../../../../redux/reducers/login/index.action';
import {resetLoggedInData} from '../../../../redux/reducers/user';
import { signOut } from '../../../../utils/helper';

interface ILogoutsheet {
  setState: any;
  initialState: any;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'delete' | 'logout' | 'edit' | 'calendar'>
  >;
}

const Logoutsheet = ({
  setState,
  initialState,
  setCurrentBottomSheet,
}: ILogoutsheet) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await signOut();
    dispatch(logoutUser());
    dispatch(resetLoggedInData());
    setCurrentBottomSheet('');
  };

  const handleCancel = () => {
    setState(initialState);
    setCurrentBottomSheet('');
  };

  return (
    <View style={styles.saveProfileDetailsButtonsContainer}>
      <Button
        testID="logout-button"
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
        testID="cancel-button"
        style={styles.cancelButton}
        onPress={handleCancel}
        activeOpacity={btnOpacity}>
        <Text testID="cancel-text" style={styles.cancelDeleteText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Logoutsheet;

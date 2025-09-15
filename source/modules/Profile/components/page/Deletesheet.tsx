import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useProfileStyle from './useProfileStyle';
import {Button} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import {scale} from '../../../../theme/scale';
import {btnOpacity} from '../../../../theme/variables';

interface IDeletesheet {
  setState: any;
  initialState: any;
  onPress: () => void;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'delete' | 'logout' | 'edit' | 'calendar'>
  >;
}
const Deletesheet = ({
  setState,
  initialState,
  onPress,
  setCurrentBottomSheet,
}: IDeletesheet) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();

  return (
    <View>
      <Text testID="warning-line-1" style={styles.deleteWaringText}>
        You will permanently lose all your data.
      </Text>
      <Text testID="warning-line-2" style={styles.deleteWaringText}>
        After this, there is no turning back.
      </Text>

      <View style={styles.saveProfileDetailsButtonsContainer}>
        <Button
          testID="btn-confirm-delete"
          label="Confirm Deletion"
          withGradient={false}
          onPress={onPress}
          textStyle={{color: Colors.backgroundColor}}
          style={{
            width: scale(177),
            borderRadius: 100,
            paddingVertical: scale(10),
            paddingHorizontal: scale(10),
            backgroundColor: Colors.lightRed,
          }}
        />

        <TouchableOpacity
          testID="btn-cancel-delete"
          style={{alignSelf: 'center'}}
          onPress={() => {
            setState(initialState);
            setCurrentBottomSheet('');
          }}
          activeOpacity={btnOpacity}>
          <Text testID="cancel-text" style={styles.cancelDeleteText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Deletesheet;

import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useProfileStyle} from '../../../modules/Profile/components/page';
import {Button} from '../../common';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {btnOpacity} from '../../../theme/variables';

export type BottomSheetType = 'addEdit' | 'delete' | 'calendar' | '';

interface IDeletesheet {
  text: any;
  // setText: any;
  onPress: () => void;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
}
const DeleteBudget = ({text, onPress, setCurrentBottomSheet}: IDeletesheet) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();

  return (
    <View>
      <Text testID="budget-name" style={styles.deleteWaringText}>
        {text}
      </Text>
      <View style={styles.saveProfileDetailsButtonsContainer}>
        <Button
          testID="delete-btn"
          label="Delete Budget"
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
          testID="cancel-btn"
          style={{alignSelf: 'center'}}
          onPress={() => {
            // setState(initialState);
            setCurrentBottomSheet('');
          }}
          activeOpacity={btnOpacity}>
          <Text style={styles.cancelDeleteText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DeleteBudget;

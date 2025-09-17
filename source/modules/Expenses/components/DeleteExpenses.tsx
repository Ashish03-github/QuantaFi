import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useProfileStyle} from '../../../modules/Profile/components/page';
import {Button} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {btnOpacity} from '../../../theme/variables';

type BottomSheetType = 'Add' | 'Edit' | 'Delete' | '';

interface IDeletesheet {
  text: any;
  // setText: any;
  onPress: () => void;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
}
const DeleteExpenses = ({
  text,
  onPress,
  setCurrentBottomSheet,
}: IDeletesheet) => {
  const {Colors} = useTheme();
  const {styles} = useProfileStyle();

  return (
    <View testID="delete-expense">
      <Text testID="expense-name" style={styles.deleteWaringText}>
        {text}
      </Text>
      <View style={styles.saveProfileDetailsButtonsContainer}>
        <Button
          testID="delete-btn"
          label="Delete Expense"
          withGradient={false}
          onPress={onPress}
          textStyle={{color: Colors.backgroundColor}}
          style={styles.deleteButton}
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

export default DeleteExpenses;

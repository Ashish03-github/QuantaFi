import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {Button} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts} from '../../../theme/theme.type';
import {formatCurrency} from '../../../utils/formattedText';
import {returnOnlyNumber} from '../../../utils/validations';
import {scale, verticalScale} from '../../../theme/scale';
import {CategoryTransaction} from './CategoryTransactionsSheet';
import BudgetAmountField from './micro/BudgetAmountField';

interface EditTransactionSheetProps {
  transaction: CategoryTransaction;
  categoryName?: string;
  currentAmount: string;
  setCurrentAmount: (amount: string) => void;
  onSave: () => void;
  onCancel: () => void;
  disabled?: boolean;
}

const EditTransactionSheet: React.FC<EditTransactionSheetProps> = ({
  transaction,
  categoryName,
  currentAmount,
  setCurrentAmount,
  onSave,
  onCancel,
  disabled,
}) => {
  const {Colors, Fonts} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  const currentAmountNum = Number(currentAmount) || 0;
  const originalAmount = transaction.amount || 0;
  const difference = currentAmountNum - originalAmount;
  const isIncrease = difference > 0;
  const isDecrease = difference < 0;

  // Calculate difference text
  const getDifferenceText = () => {
    if (difference === 0) return null;
    const absDifference = Math.abs(difference);
    if (isIncrease) {
      return `Increase of ${formatCurrency(absDifference)}`;
    } else {
      return `Decrease of ${formatCurrency(absDifference)}`;
    }
  };

  const differenceText = getDifferenceText();
  const displayCategoryName = categoryName || transaction.tag || 'Transaction';

  return (
    <View style={styles.container}>
      <Text style={styles.categoryNameText}>{displayCategoryName}</Text>
      
      <View style={{height: verticalScale(110)}}>
        <BudgetAmountField
          value={currentAmount}
          onChangeText={text =>
            setCurrentAmount(returnOnlyNumber((Number(text) * 1).toString()))
          }
          placeholder="0"
        />

        {differenceText && (
          <Text
            style={[
              styles.differenceText,
              isIncrease ? styles.increaseText : styles.decreaseText,
            ]}>
            {differenceText}
          </Text>
        )}
      </View>

      <View style={styles.buttonRow}>
        <Button
          testID="cancel-button"
          label="Cancel"
          withGradient={false}
          style={styles.cancelButton}
          textStyle={styles.cancelButtonText}
          onPress={onCancel}
        />
        <Button
          testID="save-button"
          label="Save"
          withGradient={false}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
          disabled={disabled}
          onPress={onSave}
        />
      </View>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
  StyleSheet.create({
    container: {
      width: '100%',
      paddingBottom: verticalScale(20),
    },
    categoryNameText: {
      ...Fonts.font600,
      ...Fonts.sz18,
      color: Colors.white,
      marginBottom: verticalScale(10),
      textAlign: 'left',
    },
    differenceText: {
      ...Fonts.font500,
      ...Fonts.sz14,
      marginTop: verticalScale(10),
      marginBottom: verticalScale(10),
      textAlign: 'left',
    },
    increaseText: {
      color: Colors.primaryColor,
    },
    decreaseText: {
      color: Colors.lightRed,
    },
    buttonRow: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: verticalScale(60),
      paddingVertical: scale(10),
    },
    cancelButton: {
      width: scale(120),
      borderRadius: scale(100),
      paddingVertical: scale(10),
      paddingHorizontal: scale(10),
      backgroundColor: Colors.backgroundColor2,
    },
    cancelButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    saveButton: {
      width: scale(120),
      borderRadius: scale(100),
      paddingVertical: scale(10),
      paddingHorizontal: scale(10),
      backgroundColor: Colors.primaryColor,
    },
    saveButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.backgroundColor2,
    },
  });

export default EditTransactionSheet;


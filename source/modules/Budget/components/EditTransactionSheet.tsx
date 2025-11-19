import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {Button, IncDecInputBox} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts} from '../../../theme/theme.type';
import {formatCurrency} from '../../../utils/formattedText';
import {returnOnlyNumber} from '../../../utils/validations';
import {scale, verticalScale} from '../../../theme/scale';
import {CategoryTransaction} from './CategoryTransactionsSheet';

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
      
      <IncDecInputBox
        testID="transaction-amount-input"
        placeholder="0"
        value={currentAmount}
        keyboardType="number-pad"
        onChangeText={data =>
          setCurrentAmount(returnOnlyNumber((Number(data) * 1).toString()))
        }
        onIncrement={() =>
          setCurrentAmount(
            currentAmount
              ? (Number(currentAmount) + 100).toString()
              : '100',
          )
        }
        onDecrement={() =>
          setCurrentAmount(
            Number(currentAmount) >= 100
              ? (Number(currentAmount) - 100).toString()
              : currentAmount,
          )
        }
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

      <View style={styles.buttonRow}>
        <Button
          testID="cancel-button"
          label="Cancel"
          withGradient={false}
          style={[styles.cancelButton, {borderRadius: 100}]}
          textStyle={Fonts.mediumFontSize}
          onPress={onCancel}
        />
        <Button
          testID="save-button"
          label="Save"
          withGradient={false}
          style={[styles.saveButton, {borderRadius: 100}]}
          textStyle={Fonts.mediumFontSize}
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
      ...Fonts.sz20,
      color: Colors.white,
      marginBottom: verticalScale(20),
      textAlign: 'center',
    },
    differenceText: {
      ...Fonts.font500,
      ...Fonts.sz14,
      marginTop: verticalScale(12),
      marginBottom: verticalScale(20),
      textAlign: 'center',
    },
    increaseText: {
      color: Colors.green || '#4ED28B',
    },
    decreaseText: {
      color: Colors.orange || '#FF7B01',
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginTop: verticalScale(20),
    },
    cancelButton: {
      flex: 1,
      marginRight: scale(10),
      backgroundColor: Colors.backgroundColor2 || '#1A2A2F',
    },
    saveButton: {
      flex: 1,
      marginLeft: scale(10),
    },
  });

export default EditTransactionSheet;


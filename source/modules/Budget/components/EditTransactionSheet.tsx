import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {
  Button,
  Dropdown,
  IncDecInputBox,
  InputBox,
} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {formatCurrency} from '../../../utils/formattedText';
import {returnOnlyNumber} from '../../../utils/validations';
import {scale, verticalScale} from '../../../theme/scale';
import {CategoryTransaction} from './CategoryTransactionsSheet';
import {useCategorizeTransaction} from '../hooks';

interface EditTransactionSheetProps {
  transaction: CategoryTransaction;
  budgetId: string;
  currentAmount: string;
  setCurrentAmount: (amount: string) => void;
  currentCategory: string;
  setCurrentCategory: (category: string) => void;
  customCategoryName: {value: string; error: string};
  setCustomCategoryName: React.Dispatch<
    React.SetStateAction<{value: string; error: string}>
  >;
  activeCategories: {label: string; value: string}[];
  onCancel: () => void;
  onSuccess?: () => void;
}

const EditTransactionSheet: React.FC<EditTransactionSheetProps> = ({
  transaction,
  budgetId,
  currentAmount,
  setCurrentAmount,
  currentCategory,
  setCurrentCategory,
  customCategoryName,
  setCustomCategoryName,
  activeCategories,
  onCancel,
  onSuccess,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const {categorizeTransaction, categorizeLoading} = useCategorizeTransaction();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const handleSave = async () => {
    // Validate custom category if needed
    if (currentCategory === 'addNew' && !customCategoryName.value) {
      setCustomCategoryName(prevVal => ({
        ...prevVal,
        error: 'Please enter category name',
      }));
      return;
    }

    // Validate required fields
    if (!currentCategory || currentCategory === '') {
      return;
    }

    if (!budgetId) {
      return;
    }

    // Get the selected category
    const selectedCategory =
      currentCategory === 'addNew' ? customCategoryName.value : currentCategory;

    // Use existing subcategory from transaction, or empty string if not available
    const existingSubcategory = transaction.subcategory || '';

    // Call categorize API endpoint
    const response = await categorizeTransaction(transaction.id, {
      category: selectedCategory,
      subcategory: existingSubcategory,
      budgetId: budgetId,
    });

    if (response?.success) {
      // Call success callback to refresh and close
      onSuccess?.();
    }
  };

  // Check if save button should be disabled
  const isDisabled =
    !currentAmount ||
    Number(currentAmount) <= 0 ||
    !currentCategory ||
    (currentCategory === 'addNew' && !customCategoryName.value) ||
    categorizeLoading;

  // Helper function to round and format amount to whole number
  const roundToWholeNumber = (value: string | number): string => {
    const num = typeof value === 'string' ? Number(value) : value;
    if (isNaN(num)) return '0';
    return Math.round(num).toString();
  };

  // Calculate difference from original amount (rounded)
  const currentAmountNum = Math.round(Number(currentAmount) || 0);
  const originalAmount = Math.round(transaction.amount || 0);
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

  // Round the displayed value to avoid floating-point precision issues
  const displayedAmount = roundToWholeNumber(currentAmount);

  return (
    <View style={styles.container}>
      <IncDecInputBox
        testID="transaction-amount-input"
        placeholder="0"
        value={displayedAmount}
        keyboardType="number-pad"
        onChangeText={text => {
          const rounded = roundToWholeNumber(text);
          setCurrentAmount(returnOnlyNumber(rounded));
        }}
        onIncrement={() => {
          const current = Math.round(Number(currentAmount) || 0);
          const incremented = current + 100;
          setCurrentAmount(incremented.toString());
        }}
        onDecrement={() => {
          const current = Math.round(Number(currentAmount) || 0);
          if (current >= 100) {
            setCurrentAmount((current - 100).toString());
          } else {
            setCurrentAmount(currentAmount);
          }
        }}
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

      <View style={styles.dropdown}>
        <Text style={styles.dropdownLabel}>Category</Text>
        <Dropdown
          data={activeCategories}
          dropdownPosition="top"
          value={currentCategory}
          testID="category-dropdown"
          placeholder="Select Category"
          onChange={item => setCurrentCategory(item.value)}
          containerStyle={{width: Layout.screenWidth.width / 2}}
          dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
        />
      </View>

      {currentCategory === 'addNew' && (
        <InputBox
          testID="new-category-input"
          label="New Category Name"
          placeholder="Category Name"
          value={customCategoryName.value}
          error={customCategoryName.error}
          containerStyle={{alignSelf: 'center', marginTop: verticalScale(10)}}
          onChangeText={value => setCustomCategoryName({value, error: ''})}
          maxLength={20}
        />
      )}

      <View style={styles.buttonRow}>
        <Button
          testID="save-button"
          label={categorizeLoading ? 'Saving...' : 'Save'}
          withGradient={false}
          onPress={handleSave}
          disabled={isDisabled}
          style={styles.cancelButton}
          textStyle={styles.cancelButtonText}
        />
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      width: '100%',
    },
    differenceText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      // marginTop: verticalScale(8),
      marginBottom: verticalScale(10),
      ...Fonts.textCenter,
    },
    increaseText: {
      color: Colors.primaryColor,
    },
    decreaseText: {
      color: Colors.lightRed,
    },
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      // marginBottom: verticalScale(10),
    },
    dropdownLabel: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginRight: 10,
    },
    buttonRow: {
      width: '100%',
      marginTop: verticalScale(16),
    },
    cancelButton: {
      width: '100%',
      borderRadius: scale(100),
      // paddingVertical: scale(10),
      // paddingHorizontal: scale(10),
      backgroundColor: Colors.backgroundColor2,
    },
    cancelButtonText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    saveButton: {
      width: scale(140),
      borderRadius: scale(100),
      paddingVertical: scale(10),
      paddingHorizontal: scale(10),
      backgroundColor: Colors.primaryColor,
    },
    saveButtonText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.black,
    },
  });

export default EditTransactionSheet;

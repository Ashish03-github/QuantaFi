import {View, Text, StyleSheet, GestureResponderEvent} from 'react-native';
import React from 'react';
import {
  Button,
  Dropdown,
  IncDecInputBox,
  InputBox,
} from '../../../components/common';
import {returnOnlyNumber} from '../../../utils/validations';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
export interface AddEditExpenseProps {
  disabled?: boolean;
  currentExpenseItem: {
    _id?: string;
    category: string;
    expense: string;
    merchant?: string;
  };
  setCurrentExpenseItem: React.Dispatch<
    React.SetStateAction<{
      _id?: string;
      category: string;
      expense: string;
      merchant?: string;
    }>
  >;
  activeCategories: {label: string; value: string}[];
  handleSaveExpense?: (event: GestureResponderEvent) => void;
  merchantError?: string;
  //setIsSheetInputInFocus: React.Dispatch<React.SetStateAction<boolean>>
}

const AddEditExpense: React.FC<AddEditExpenseProps> = ({
  disabled,
  currentExpenseItem,
  setCurrentExpenseItem,
  activeCategories,
  handleSaveExpense,
  merchantError,
  //setIsSheetInputInFocus
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View testID="add-edit-expense" style={{width: '100%'}}>
      <IncDecInputBox
        testID="amount-input"
        placeholder="0"
        value={currentExpenseItem.expense}
        keyboardType="number-pad"
        // onFocus={()=> setIsSheetInputInFocus(true) }
        // onBlur={()=> setIsSheetInputInFocus(false) }
        onChangeText={data =>
          setCurrentExpenseItem(prevVal => ({
            ...prevVal,
            expense: returnOnlyNumber((Number(data) * 1).toString()),
          }))
        }
        onIncrement={() =>
          setCurrentExpenseItem(prevVal => ({
            ...prevVal,
            expense: prevVal.expense
              ? (Number(prevVal.expense) + 100).toString()
              : '100',
          }))
        }
        onDecrement={() =>
          setCurrentExpenseItem(prevVal => ({
            ...prevVal,
            expense:
              Number(prevVal.expense) >= 100
                ? (Number(prevVal.expense) - 100).toString()
                : prevVal.expense,
          }))
        }
      />
      <View style={styles.dropdown}>
        {currentExpenseItem._id ? null : (
          <>
            <Text style={styles.dropdownLabel}>Category</Text>
            <Dropdown
              testID="expense-category-dropdown"
              data={activeCategories}
              // dropdownPosition="auto"
              dropdownPosition="top"
              containerStyle={{width: Layout.screenWidth.width / 2}}
              dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
              value={currentExpenseItem.category}
              placeholder="Select Category"
              onChange={item =>
                setCurrentExpenseItem(prevVal => ({
                  ...prevVal,
                  category: item.value,
                }))
              }
              // style={styles.textBox}
              // textStyle={{marginRight: 10, width: 80}}
            />
          </>
        )}
      </View>

      <InputBox
        testID="merchant-input"
        label="Merchant Name"
        placeholder="Enter merchant name"
        value={currentExpenseItem.merchant || ''}
        onChangeText={value =>
          setCurrentExpenseItem(prevVal => ({
            ...prevVal,
            merchant: value || '',
          }))
        }
        containerStyle={{alignSelf: 'center', marginBottom: 20}}
        maxLength={50}
        error={merchantError}
      />

      <Button
        label="Save"
        testID="save-btn"
        withGradient={false}
        style={{borderRadius: 100}}
        textStyle={Fonts.mediumFontSize}
        disabled={disabled}
        onPress={handleSaveExpense}
      />
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginBottom: 20,
    },
    dropdownLabel: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginRight: 10,
    },
  });

export default AddEditExpense;

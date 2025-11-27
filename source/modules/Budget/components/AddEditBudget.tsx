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

interface AddEditBudgetProps {
  disabled?: boolean;
  customCategoryName: {
    value: string;
    error: string;
  };
  setCustomCategoryName: React.Dispatch<
    React.SetStateAction<{
      value: string;
      error: string;
    }>
  >;
  currentBudgetItem: {
    _id?: string;
    category: string;
    budget: string;
    reason?: string;
  };
  setCurrentBudgetItem: React.Dispatch<
    React.SetStateAction<{
      _id?: string;
      category: string;
      budget: string;
    }>
  >;
  activeCategories: {label: string; value: string}[];
  handleSaveBudget?: (event: GestureResponderEvent) => void;
  //setIsSheetInputInFocus: React.Dispatch<React.SetStateAction<boolean>>
}

const AddEditBudget: React.FC<AddEditBudgetProps> = ({
  disabled,
  customCategoryName,
  setCustomCategoryName,
  currentBudgetItem,
  setCurrentBudgetItem,
  activeCategories,
  handleSaveBudget,
  //setIsSheetInputInFocus
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={{width: '100%'}}>
      <IncDecInputBox
        testID="budget-input"
        placeholder="0"
        value={currentBudgetItem.budget}
        // onFocus={()=> setIsSheetInputInFocus(true) }
        // onBlur={()=> setIsSheetInputInFocus(false) }
        keyboardType="number-pad"
        onChangeText={data =>
          setCurrentBudgetItem(prevVal => ({
            ...prevVal,
            budget: returnOnlyNumber((Number(data) * 1).toString()),
          }))
        }
        onIncrement={() =>
          setCurrentBudgetItem(prevVal => ({
            ...prevVal,
            budget: prevVal.budget
              ? (Number(prevVal.budget) + 100).toString()
              : '100',
          }))
        }
        onDecrement={() =>
          setCurrentBudgetItem(prevVal => ({
            ...prevVal,
            budget:
              Number(prevVal.budget) >= 100
                ? (Number(prevVal.budget) - 100).toString()
                : prevVal.budget,
          }))
        }
      />
      <View style={styles.dropdown}>
        {currentBudgetItem._id ? null : (
          <>
            <Text style={styles.dropdownLabel}>Category</Text>
            <Dropdown
              testID="category-dropdown"
              data={activeCategories}
              dropdownPosition="top"
              containerStyle={{width: Layout.screenWidth.width / 2}}
              dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
              value={currentBudgetItem.category}
              placeholder="Select Category"
              onChange={item =>
                setCurrentBudgetItem(prevVal => ({
                  ...prevVal,
                  category: item.value,
                }))
              }
            />
          </>
        )}
      </View>

      {currentBudgetItem.category === 'addNew' && (
        <>
          <InputBox
            testID="new-category-input"
            label="New Category Name"
            placeholder="Category Name"
            value={customCategoryName.value}
            error={customCategoryName.error}
            onChangeText={value => setCustomCategoryName({value, error: ''})}
            containerStyle={{alignSelf: 'center', marginBottom: 20}}
            maxLength={20}
          />
        </>
      )}

      {currentBudgetItem._id && (
        <InputBox
          testID="update-reason-input"
          label="Reason (optional)"
          placeholder="Enter reason for update here ... "
          value={currentBudgetItem.reason}
          // error={reasonForUpdate.error}
          onChangeText={value =>
            setCurrentBudgetItem(prevVal => ({
              ...prevVal,
              reason: value || '',
            }))
          }
          containerStyle={{alignSelf: 'center', marginBottom: 20}}
          maxLength={20}
        />
      )}

      <Button
        label="Save"
        testID="save-button"
        withGradient={false}
        disabled={disabled}
        style={{borderRadius: 100}}
        textStyle={Fonts.mediumFontSize}
        onPress={handleSaveBudget}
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

export default AddEditBudget;

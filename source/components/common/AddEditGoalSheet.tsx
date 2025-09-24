import React from 'react';
import { View, Text } from 'react-native';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency, generateMonths, generateYears } from '../../utils/formattedText';
import DropdownComponent from './Dropdown';
import { scale } from '../../theme/scale';
import { DropdownIcon } from '../../../assets/icons';
import Button from './Button';
import { BillCategories } from '../pages/Bills/AddBills';
import GoalBottomSheetSkeleton from './GoalBottomSheetSkeleton';
import { IActiveGoals } from '../../hooks/index.type';
import { Dropdown, IncDecInputBox } from '.';
import { returnOnlyNumber } from '../../utils/validations';

interface IAddEditGoalSheet {
    state: IActiveGoals;
    setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
    dropDownCategories: BillCategories[];
    isLoading?: boolean;
    onPress: () => void;
}

const AddEditGoalSheet: React.FC<IAddEditGoalSheet> = ({ 
    state, 
    setState, 
    dropDownCategories, 
    isLoading, 
    onPress 
}) => {
    const { styles } = useSavingStyle();
    const Months = React.useMemo(() => generateMonths(), []);
    const Years = React.useMemo(() => generateYears(), []);

    const handleTargetAmountChange = (data: string) => {
        const digitsOnly = data.replace(/\D/g, '');

        setState(prev => ({
            ...prev,
            values: {
                ...prev.values,
                targetAmount: digitsOnly.replace(/^0+/, '') || '0',
            }
        }));
    };

    const handleIncrement = () => {
        const current = Number(returnOnlyNumber(state.values.targetAmount)) || 0;
        const newAmount = current + 100;
        setState(prevVal => ({
            ...prevVal,
            values: {
                ...prevVal.values,
                targetAmount: newAmount.toString(),
            },
        }));
    };

    const handleDecrement = () => {
        const current = Number(returnOnlyNumber(state.values.targetAmount)) || 0;
        const newAmount = Math.max(current - 100, 0);
        setState(prev => ({
            ...prev,
            values: {
                ...prev.values,
                targetAmount: newAmount.toString(),
            },
        }));
    };

    const handleCategoryChange = (item: any) => {
        setState((prev) => ({
            ...prev,
            values: { ...prev.values, category: item.value },
            errors: { ...prev.errors, category: "" },
        }));
    };

    const handleMonthChange = (item: any) => {
        setState(prev => ({
            ...prev,
            values: { ...prev.values, targetMonth: item.label },
            errors: { ...prev.errors, targetMonth: "" },
        }));
    };

    const handleYearChange = (item: any) => {
        setState(prev => ({
            ...prev,
            values: { ...prev.values, targetYear: item.label },
            errors: { ...prev.errors, targetYear: "" },
        }));
    };

    if (isLoading) {
        return <GoalBottomSheetSkeleton type={"Add"} />;
    }

    return (
        <View style={styles.bottomSheetContainer}>
            {/* Amount Section */}
            <IncDecInputBox 
                placeholder="0"
                value={formatCurrency(state.values.targetAmount, false)}
                keyboardType="number-pad"
                onChangeText={handleTargetAmountChange}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
            />
            <Text style={styles.amountErrorText}>{state.errors?.targetAmount}</Text>

            {/* Category Dropdown */}
            <View style={styles.dropdownItemContainer}>
                <Text style={styles.categoryText}>Category</Text>
                <DropdownComponent
                    placeholder="Category"
                    dropdownPosition="top"
                    data={dropDownCategories}
                    error={state.errors.category}
                    value={state.values?.category}
                    style={styles.categoryDropdownContainer}
                    errorTextStyle={styles.dropdownErrorText}
                    selectedTextStyle={styles.dropdownCategoriesText}
                    placeholderTextStyle={styles.dropdownCategoriesText}
                    dropDownStyle={{ width: scale(170), marginLeft: scale(-20) }}
                    renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                    onChange={handleCategoryChange}
                />
            </View>

            {/* Month & Year Dropdown */}
            <View style={styles.dropdownItemContainer}>
                <Text style={styles.categoryText}>
                    You will save {formatCurrency(state.values?.targetAmount) || '0'} by
                </Text>
                <View style={styles.bottomDropdownContainer}>
                    <DropdownComponent
                        data={Months}
                        dropdownPosition="top"
                        placeholder={state.values?.targetMonth || "Month"}
                        error={state.errors?.targetMonth}
                        value={state?.values?.targetMonth || "January"}
                        onChange={handleMonthChange}
                        style={styles.monthDropdwonContainer}
                        errorTextStyle={styles.dropdownErrorText}
                        dropDownStyle={{ width: scale(133), marginLeft: scale(-20) }}
                        selectedTextStyle={styles.dropdownCategoriesText}
                        placeholderTextStyle={styles.dropdownCategoriesText}
                        renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                    />
                    <Dropdown
                        data={Years}
                        dropdownPosition="top"
                        placeholder="Year"
                        error={state.errors.targetYear}
                        value={state.values?.targetYear || ""}
                        onChange={handleYearChange}
                        errorTextStyle={styles.dropdownErrorText}
                        dropDownStyle={{ width: scale(100), marginLeft: scale(-20) }}
                        selectedTextStyle={styles.dropdownCategoriesText}
                        placeholderTextStyle={styles.dropdownCategoriesText}
                        renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                        style={styles.yearDropdownContainer}
                    />
                </View>
            </View>

            {/* Save Button */}
            <Button
                label="Save"
                withGradient={false}
                onPress={onPress}
                textStyle={styles.saveButtonTextStyle}
                style={styles.saveButtonStyle}
            />
        </View>
    );
};

export default React.memo(AddEditGoalSheet);

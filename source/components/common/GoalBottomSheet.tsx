import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { btnOpacity } from '../../theme/variables';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency, generateMonths, generateYears, unformatCurrency } from '../../utils/formattedText';
import DropdownComponent from './Dropdown';
import { scale } from '../../theme/scale';
import { DropdownIcon } from '../../../assets/icons';
import Button from './Button';
import { BillCategories } from '../pages/Bills/AddBills';
import useGoalsStore from '../../zustang/store/goalStore';
import useSaveGoals from '../../hooks/useSaveGoals';
import GoalBottomSheetSkeleton from './GoalBottomSheetSkeleton';
import { useFocusEffect } from '@react-navigation/native';

interface IGoalBottomSheet {
    dropDownCategories: BillCategories[];
    onSave?: (event: GestureResponderEvent) => void | undefined;
}

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({ dropDownCategories }) => {
    const { styles } = useSavingStyle();
    const Months = React.useMemo(() => generateMonths(), []);
    const Years = React.useMemo(() => generateYears(), []);

    const {
        setState,
        setPartialState,
        state,
        editable,
        selectedGoals,
        setPartialSelectedGoals,
        setCurrentBottomSheet,
        setRefreshGoals,
        refreshGoals
    } = useGoalsStore();

    // const [ loading, setLoading] = useState(false)
    const { saveGoals, loading } = useSaveGoals(editable ? selectedGoals.id : undefined);
    const data = editable ? selectedGoals : state;

    const updateGoalField = (key: keyof typeof data, value: any) => {
        if (editable) {
            setPartialSelectedGoals({
                [key]: { ...selectedGoals[key], ...value }
            });
        } else {
            setPartialState({
                [key]: { ...state[key], ...value }
            });
        }
    };

    useFocusEffect(
        useCallback(()=>{
            setPartialState({
                amount: { value: '0', error: '', numericValue: 0 },
                category: { value: '', error: '' },
                month: { value: '', error: '' },
                year: { value: '', error: '' },
            })
        },[])
    )

    const onSaveGoals = async () => {
        // setLoading(true)
        const goalsData = {
            targetAmount: data.amount.numericValue,
            category: data.category.value,
            targetYear: data.year.value,
            targetMonth: data.month.value
        };
        let response  = await saveGoals(goalsData);
        setCurrentBottomSheet('')
        // console.log("response ===>",response)
        if(response?.success ){
            // setLoading(false)
            setCurrentBottomSheet('');
        }else{
            // setLoading(false)
            // setCurrentBottomSheet('');
        }
    };

    return (
        <>
            { !loading ? (
                <View style={styles.bottomSheetContainer}>
                    {/* Amount Section */}
                    <View style={styles.amountContainer}>
                        <TouchableOpacity
                            activeOpacity={btnOpacity}
                            style={styles.increaseAndDecreaseButton}
                            onPress={() => console.log("Decrease")}
                        >
                            <Text style={styles.minusText}>-</Text>
                        </TouchableOpacity>

                        <View style={styles.inputContainer}>
                            <Text style={styles.dollarIconText}>$</Text>
                            <TextInput
                                style={styles.inputStyle}
                                verticalAlign="middle"
                                value={formatCurrency(data.amount.numericValue)}
                                placeholderTextColor={"white"}
                                placeholder="0"
                                keyboardType="numeric"
                                onChangeText={(text) => {
                                    const numericValue = unformatCurrency(text);
                                    updateGoalField('amount', { value: text, numericValue, error: '' });
                                }}
                            />
                        </View>

                        <TouchableOpacity
                            activeOpacity={btnOpacity}
                            style={styles.increaseAndDecreaseButton}
                            onPress={() => console.log("Increase")}
                        >
                            <Text style={styles.plusText}>+</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.amountErrorText}>{data.amount.error}</Text>

                    {/* Category Dropdown */}
                    <View style={styles.dropdownItemContainer}>
                        <Text style={styles.categoryText}>Category</Text>
                        <DropdownComponent
                            data={dropDownCategories}
                            placeholder="Category"
                            error={data.category.error}
                            value={data.category.value}
                            onChange={item => {
                                updateGoalField('category', { value: item.value, error: '' });
                            }}
                            errorTextStyle={styles.dropdownErrorText}
                            selectedTextStyle={styles.dropdownCategoriesText}
                            placeholderTextStyle={styles.dropdownCategoriesText}
                            dropDownStyle={{ width: scale(133), marginLeft: scale(-20) }}
                            renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                            style={styles.categoryDropdownContainer}
                        />
                    </View>

                    {/* Month & Year Dropdown */}
                    <View style={styles.dropdownItemContainer}>
                        <Text style={styles.categoryText}>
                            You will save ${formatCurrency(data.amount.numericValue) || '0'} by
                        </Text>
                        <View style={styles.bottomDropdownContainer}>
                            <DropdownComponent
                                data={Months}
                                dropdownPosition="top"
                                placeholder={data.month.value || "Month"}
                                error={data.month.error}
                                value={data.month.value}
                                onChange={item => {
                                    updateGoalField('month', {
                                        value: item.label,
                                        numericValue: item.value,
                                        year: item.year,
                                        error: ''
                                    });
                                }}
                                errorTextStyle={styles.dropdownErrorText}
                                dropDownStyle={{ width: scale(133), marginLeft: scale(-20) }}
                                selectedTextStyle={styles.dropdownCategoriesText}
                                placeholderTextStyle={styles.dropdownCategoriesText}
                                renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                                style={styles.categoryDropdownContainer}
                            />
                            <DropdownComponent
                                data={Years}
                                dropdownPosition="top"
                                placeholder="Year"
                                error={data.year.error}
                                value={data.year.value}
                                onChange={item => {
                                    updateGoalField('year', { value: item.value, error: '' });
                                }}
                                errorTextStyle={styles.dropdownErrorText}
                                dropDownStyle={{ width: scale(85), marginLeft: scale(-20) }}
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
                        onPress={onSaveGoals}
                        textStyle={styles.saveButtonTextStyle}
                        style={styles.saveButtonStyle}
                    />
                </View>
            ) : (
                <GoalBottomSheetSkeleton />
            )}
        </>
    );
};

export default React.memo(GoalBottomSheet);

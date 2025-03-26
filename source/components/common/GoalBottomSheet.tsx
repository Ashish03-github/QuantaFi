import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { btnOpacity } from '../../theme/variables';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency, generateMonths, generateYears, unformatCurrency } from '../../utils/formattedText';
import DropdownComponent from './Dropdown';
import { scale } from '../../theme/scale';
import { DropdownIcon } from '../../../assets/icons';
import Button from './Button';
import { BillCategories } from '../pages/Bills/AddBills';
import useGoalsStore, { initialGoalState } from '../../zustang/store/goalStore';
import useSaveGoals from '../../hooks/useSaveGoals';
import GoalBottomSheetSkeleton from './GoalBottomSheetSkeleton';
import { useFocusEffect } from '@react-navigation/native';
import useGetSavingGoalsCategories from '../../hooks/useGetSavingGoalsCategories';
import { IGoalStateProps } from '../../screens/Savings';

interface IGoalBottomSheet {
    // dropDownCategories: BillCategories[];
    onSave: () => void;
    // setLoading:(status:boolean) => void;
    state:IGoalStateProps,
    dropDownCategories: BillCategories[];
    // setLoading: (status: boolean) => void;
    setRefreshGoals: React.Dispatch<React.SetStateAction<boolean>>;
    setState:React.Dispatch<React.SetStateAction<IGoalStateProps>>
}

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({ 
    dropDownCategories,
    onSave,
    setState,
    state
}) => {
    const { styles } = useSavingStyle();
    const Months = React.useMemo(() => generateMonths(), []);
    const Years = React.useMemo(() => generateYears(), []);

    const {
        setPartialState,
        editable,
        selectedGoals,
    } = useGoalsStore();

    const { isSavingOrEditingInProgress } = useSaveGoals(editable ? selectedGoals.id : undefined);
    const data = useCallback(()=>editable ? selectedGoals : state,[])


    useFocusEffect(
        useCallback(() => {
            if (!editable) {
                setPartialState({
                    amount: { value: '0', error: '', numericValue: 0 },
                    category: { value: '', error: '' },
                    month: { value: '', error: '' },
                    year: { value: '', error: '' },
                });
            }
        }, [editable])
    );

    // useEffect(() => {
    //     if (!currentBottomSheet) {
    //         setState(initialGoalState);
    //     }
    // }, [currentBottomSheet]);

    // useFocusEffect(
    //     useCallback(() => {
    //             setState({
    //                 amount: { value: '0', error: '', numericValue: 0 },
    //                 category: { value: '', error: '' },
    //                 month: { value: '', error: '' },
    //                 year: { value: '', error: '' },
    //             });
    //     }, [state])
    // )

    return (
        <>
            { !isSavingOrEditingInProgress ? (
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
                                value={formatCurrency(data().amount.numericValue)}
                                placeholderTextColor={"white"}
                                placeholder="0"
                                keyboardType="numeric"
                                onChangeText={(text) => {
                                    const numericValue = unformatCurrency(text);
                                    setState(preVal =>({
                                        ...preVal,
                                        amount:{
                                            value:text,
                                            numericValue:numericValue,
                                            error:''
                                        }
                                    }))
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

                    <Text style={styles.amountErrorText}>{data().amount.error}</Text>

                    {/* Category Dropdown */}
                    <View style={styles.dropdownItemContainer}>
                        <Text style={styles.categoryText}>Category</Text>
                        <DropdownComponent
                            data={dropDownCategories}
                            placeholder="Category"
                            error={data().category.error}
                            value={data().category.value}
                            onChange={item => {
                                setState(preVal =>({
                                    ...preVal,
                                    category:{
                                        value:item.value,
                                        error:''
                                    }
                                }))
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
                            You will save ${formatCurrency(data().amount.numericValue) || '0'} by
                        </Text>
                        <View style={styles.bottomDropdownContainer}>
                            <DropdownComponent
                                data={Months}
                                dropdownPosition="top"
                                placeholder={data().month.value || "Month"}
                                error={data().month.error}
                                value={data().month.value}
                                onChange={item => {
                                    setState(preVal =>({
                                        ...preVal,
                                        month:{
                                            value:item.label,
                                            error:''
                                        }
                                    }))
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
                                error={data().year.error}
                                value={data().year.value}
                                onChange={item => {
                                    setState(preVal =>({
                                        ...preVal,
                                        year:{
                                            value:item.value,
                                            error:''
                                        }
                                    }))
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
                        onPress={onSave}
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

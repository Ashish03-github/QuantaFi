import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, GestureResponderEvent, ScrollView } from 'react-native';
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
import InputBox from './InputBox';
import { IActiveGoals } from '../../hooks/index.type';
import { SCREEN_HEIGHT } from '../../theme/layout';

interface IGoalBottomSheet {
    onSave: () => void;
    type:"Add" | "Edit" | "Delete" | "Edit Goal Details";
    state:IActiveGoals,
    dropDownCategories: BillCategories[];
    setRefreshGoals: React.Dispatch<React.SetStateAction<boolean>>;
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
}

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({ 
    dropDownCategories,
    onSave,
    type="Add",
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

    const { isSavingOrEditingInProgress } = useSaveGoals(editable ? selectedGoals?.values.id : undefined);

    useFocusEffect(
        useCallback(() => {
            if (!editable) {
                setPartialState({
                    id: '',
                    name: '',
                    targetAmount: '0',
                    currentAmount: '0',
                    percentage: '',
                    targetMonth: '',
                    targetYear: '',
                    category: ''
                });
            }
        }, [editable])
    );

    useEffect(() => {
        if (state) {
            setState(state);
        }
    }, [state])

    const editGoalsDetails = () =>{
        return (
            <>
                { !isSavingOrEditingInProgress ? (
                    <ScrollView 
                        showsVerticalScrollIndicator={false} 
                        style={[styles.bottomSheetContainer]}
                        contentContainerStyle={{
                            // minHeight:scale(SCREEN_HEIGHT*0.5)
                        }}
                    >
                        {/* Goal Name */}
                        <InputBox 
                            label='Goal Name'
                            placeholder='Enter goal name'
                            value={state.values.name}
                            error={state.errors.name}
                            onChangeText={text =>(
                               setState(prev =>({
                                    ...prev,
                                    values:{...prev.values, name:text},
                                    errors:{...prev.errors, name:''}
                               }))
                            )}
                            subContainerStyle={styles.editGoalsDetailsSheetInputContainer}
                        />

                        {/* Saved Amount */}
                        <InputBox 
                            label='Saved Amount'
                            value={formatCurrency(state.values.currentAmount)}
                            placeholder='Enter saved amount'
                            error={state.errors.currentAmount}
                            onChangeText={text=>{
                                setState(prev =>({
                                    ...prev,
                                    values:{...prev.values, currentAmount:text},
                                    errors:{...prev.errors, currentAmount:''}
                                }))
                            }}
                            subContainerStyle={styles.editGoalsDetailsSheetInputContainer}
                        />

                        {/* Goal Amount */}
                        <InputBox 
                            label='Goal Amount'
                            placeholder='Enter goal amount'
                            value={formatCurrency(state.values.targetAmount)}
                            error={state.errors.targetAmount}
                            onChangeText={text =>{
                                setState(prev=>({
                                    ...prev,
                                    values:{...prev.values, targetAmount:text},
                                    errors:{...state.errors, targetAmount:''}
                                }))
                            }}
                            subContainerStyle={styles.editGoalsDetailsSheetInputContainer}
                        />

                        {/* Save Button */}
                        <Button
                            label="Save"
                            withGradient={false}
                            onPress={onSave}
                            textStyle={styles.saveButtonTextStyle}
                            style={styles.saveButtonStyle}
                        />
                    </ScrollView>
                ) : (
                    <GoalBottomSheetSkeleton />
                )}
            </>
        )
    }

    const addOrEditGoalsSheet = () =>{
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
                                  value={formatCurrency(state.values?.targetAmount)}
                                  placeholderTextColor={"white"}
                                  placeholder={"0"}
                                  keyboardType="numeric"
                                  onChangeText={(text) => {
                                    const numericValue = unformatCurrency(text);
                                    setState((prev) => ({
                                      ...prev,
                                      values: { ...prev.values, targetAmount: numericValue },
                                      errors: { ...prev.errors, targetAmount: "" },
                                    }));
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
                    <Text style={styles.amountErrorText}>{state.errors?.targetAmount}</Text>

                    {/* Category Dropdown */}
                    <View style={styles.dropdownItemContainer}>
                        <Text style={styles.categoryText}>Category</Text>
                        <DropdownComponent
                            data={dropDownCategories}
                            placeholder="Category"
                            error={state.errors.category}
                            value={state.values?.category}
                            onChange={(item) => {
                              setState((prev) => ({
                                ...prev,
                                values: { ...prev.values, category: item.value },
                                errors: { ...prev.errors, category: "" },
                              }));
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
                            You will save ${formatCurrency(state.values?.targetAmount) || '0'} by
                        </Text>
                        <View style={styles.bottomDropdownContainer}>
                            <DropdownComponent
                                data={Months}
                                dropdownPosition="top"
                                placeholder={state.values?.targetMonth || "Month"}
                                error={state.errors?.targetMonth}
                                value={state?.values?.targetMonth || "January"}
                                onChange={item => {
                                    setState(prev =>({
                                        ...prev,
                                        values: { ...prev.values, targetMonth: item.label },
                                        errors: { ...prev.errors, targetMonth: "" },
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
                                error={state.errors.targetYear}
                                value={state.values?.targetYear || ""}
                                onChange={item => {
                                    setState(prev =>({
                                        ...prev,
                                        values: { ...prev.values, targetYear: item.label },
                                        errors: { ...prev.errors, targetYear: "" },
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
        )
    }


    switch (type) {
        case 'Add':
            return addOrEditGoalsSheet()
        case 'Edit':
            return addOrEditGoalsSheet()
        case 'Delete':
            
            break;
        case 'Edit Goal Details':
            return editGoalsDetails()
            break;
    
        default:
            return addOrEditGoalsSheet()    
        }
        
};

export default React.memo(GoalBottomSheet);

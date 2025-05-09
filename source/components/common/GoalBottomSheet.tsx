import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, GestureResponderEvent, ScrollView } from 'react-native';
import { btnOpacity } from '../../theme/variables';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency, generateMonths, generateYears } from '../../utils/formattedText';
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
import { CustomizableSkeleton, IncDecInputBox } from '.';
import { useTheme } from '../../hooks';
import { SCREEN_WIDTH } from '../../theme/layout';
import CircularProgress from './CircleProgress';
import Dollar from '../../../assets/icons/Dollar';
import { returnOnlyNumber } from '../../utils/validations';

interface IGoalBottomSheet {
    onPress: () => void;
    onDeletePress?: () => void
    onClose?: () => void
    type:"Add" | "Edit" | "Delete" | "Edit Goal Details";
    state:IActiveGoals,
    dropDownCategories: BillCategories[];
    isLoading?: boolean
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
}

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({ 
    dropDownCategories,
    onPress,
    onClose,
    type="Add",
    setState,
    state,
    isLoading
}) => {
    const { styles } = useSavingStyle();
    const { Colors } = useTheme()
    const Months = React.useMemo(() => generateMonths(), []);
    const Years = React.useMemo(() => generateYears(), []);
    const progressValue = parseFloat(state?.values?.percentage.replace('%', '')) / 100 || 0;

    React.useEffect(() => {
        if (state) {
            setState(state);
        }
    }, [state])


    const onDecrementPress = () => {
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
    
    const onIncrementPress = () => {
        const current = Number(returnOnlyNumber(state.values.targetAmount)) || 0; // Ensure it's a number
        const newAmount = current + 100; // Increase by 100
        setState(prevVal => ({
            ...prevVal,
            values: {
                ...prevVal.values,
                targetAmount: newAmount.toString(),
            },
        }));
    };
    

    const deleteGoalSheet = () =>{
        return(
            <>
                <View style={styles.activeGoalsCardContainer}>
                    {
                        isLoading ? (
                            <CustomizableSkeleton 
                                card={1} 
                                cardWidth={scale(SCREEN_WIDTH) - scale(80)} 
                                cardHeight={scale(72)} 
                                style={{marginTop:0,borderRadius:scale(20)}}
                            />
                        ) :(
                            <View style={styles.goalCardContainer}>
                                <View style={styles.circularGraphContainer}>
                                    <CircularProgress
                                        size={50}
                                        duration={700}
                                        bgColor={Colors.grey}
                                        strokeWidth={scale(8)}
                                        progress={progressValue}
                                        color={Colors.primaryColor}
                                    />
                                </View>
                                <View style={styles.goalsDetailsContainer}>
                                    <View style={styles.goalsMessageContainer}>
                                        <Text numberOfLines={1} style={styles.goalsMessageText}>{state.values.name}</Text>
                                    </View>

                                    <View style={styles.priceEditAndDeleteContainer}>
                                        <View style={styles.goalPriceContainer}>
                                            <Text style={styles.regularAmountText}>
                                                {formatCurrency(state.values.currentAmount)}
                                                <Text style={styles.goalsMessageText}>/{formatCurrency(state?.values.targetAmount)}</Text>
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )
                    }
                </View>
                <View style={styles.deleteBottomsheetButtonsContainer}>
                    {
                        isLoading ? (
                            <CustomizableSkeleton 
                                card={1} 
                                cardWidth={scale(140)} 
                                cardHeight={scale(50)}
                                style={{marginTop:0}}
                            />
                        ) : (
                            <>
                                <Button 
                                    label='Yes, delete'
                                    withGradient={false}
                                    onPress={onPress}
                                    textStyle={{color:Colors.backgroundColor}}
                                    style={styles.cancelConfirmationButton}
                                />

                                <TouchableOpacity onPress={onClose} style={{alignSelf:"center"}}  activeOpacity={btnOpacity}>
                                    <Text style={styles.cancelDeleteText}>Cancel</Text>
                                </TouchableOpacity>
                            </>

                        )
                    }
                </View>
            </>
        )
    }

    const editGoalsDetails = () => {
        return (
            <>
                {!isLoading ? (
                    <ScrollView showsVerticalScrollIndicator={false} style={styles.bottomSheetContainer}>
                        <IncDecInputBox
                            placeholder="0"
                            value={formatCurrency(state.values.currentAmount, false)}
                            keyboardType="number-pad"
                            onChangeText={(data) => {
                                console.log("Number ==>", data);
                                let cleaned = data.replace(/\D/g, '');

                                if (cleaned.length > 1) {
                                    cleaned = cleaned.replace(/^0+/, '');
                                }

                                setState(prevVal => ({
                                    ...prevVal,
                                    values: {
                                        ...prevVal.values,
                                        currentAmount: cleaned || '0',
                                    },
                                }));
                            }}
                            onIncrement={() =>
                                setState(prevVal => {
                                    const curr = Number(prevVal.values.currentAmount || 0) + 100;
                                    return {
                                        ...prevVal,
                                        values: {
                                            ...prevVal.values,
                                            currentAmount: curr.toString(),
                                        },
                                    };
                                })
                            }
                            onDecrement={() =>
                                setState(prevVal => {
                                    const curr = Math.max(Number(prevVal.values.currentAmount || 0) - 100, 0);
                                    return {
                                        ...prevVal,
                                        values: {
                                            ...prevVal.values,
                                            currentAmount: curr.toString(),
                                        },
                                    };
                                })
                            }
                        />

                        <Button
                            label="Save"
                            withGradient={false}
                            onPress={onPress}
                            textStyle={styles.saveButtonTextStyle}
                            style={styles.saveButtonStyle}
                        />
                    </ScrollView>
                ) : (<GoalBottomSheetSkeleton type='Edit Goals Details' />)}
            </>
        );
    };
    
    const addOrEditGoalsSheet = () =>{
        return (
            <>
                { !isLoading ? (
                    <View style={styles.bottomSheetContainer}>
                        {/* Amount Section */}
                        <IncDecInputBox 
                            placeholder="0"
                            value={formatCurrency(state.values.targetAmount,false)}
                            keyboardType="number-pad"
                            onChangeText={(data) =>{
                                const digitsOnly = data.replace(/\D/g, '');

                                setState(prev => ({
                                    ...prev,
                                    values: {
                                        ...prev.values,
                                        targetAmount: digitsOnly.replace(/^0+/, '') || '0',
                                    }
                                }));
                            }}
                            onIncrement={onIncrementPress}
                            onDecrement={onDecrementPress}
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
                                onChange={(item) => {
                                    setState((prev) => ({
                                        ...prev,
                                        values: { ...prev.values, category: item.value },
                                        errors: { ...prev.errors, category: "" },
                                    }));
                                }}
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
                                    onChange={item => {
                                        setState(prev =>({
                                            ...prev,
                                            values: { ...prev.values, targetMonth: item.label },
                                            errors: { ...prev.errors, targetMonth: "" },
                                        }))
                                    }}
                                    style={styles.monthDropdwonContainer}
                                    errorTextStyle={styles.dropdownErrorText}
                                    dropDownStyle={{ width: scale(133), marginLeft: scale(-20) }}
                                    selectedTextStyle={styles.dropdownCategoriesText}
                                    placeholderTextStyle={styles.dropdownCategoriesText}
                                    renderRightIcon={() => <DropdownIcon width={12} height={12} />}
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
                ) : (
                    <GoalBottomSheetSkeleton type={"Add"} />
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
            return deleteGoalSheet()
            break;
        case 'Edit Goal Details':
            return editGoalsDetails()
            break;
    
        default:
            return addOrEditGoalsSheet()    
    }
        
};

export default React.memo(GoalBottomSheet);

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { btnOpacity } from '../../theme/variables';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency, generateMonths, generateYears, unformatCurrency } from '../../utils/formattedText';
import DropdownComponent from './Dropdown';
import { scale } from '../../theme/scale';
import { DropdownIcon } from '../../../assets/icons';
import Button from './Button';
import { BillCategories } from '../pages/Bills/AddBills';
import { IGoalStateProps } from '../../screens/Savings';
import useGoalsStore from '../../zustang/store/goalStore';
import useSaveGoals from '../../hooks/useSaveGoals';
import { IActiveGoals } from '../../hooks/index.type';
import { BillScreenSkeleton } from '../pages/Bills';

interface IGoalBottomSheet{
    dropDownCategories:BillCategories[],
    // isLoading?:boolean,
    onSave?:(event: GestureResponderEvent) => void | undefined
}

const GoalBottomSheet:React.FC<IGoalBottomSheet> = ({
    dropDownCategories,
    // isLoading,
    onSave
}) => {

    let { styles } = useSavingStyle()
    const Months = React.useMemo(()=>generateMonths(),[])
    const Years = React.useMemo(()=>generateYears(),[])
    const { setState, state, editable,selectedGoals, setCurrentBottomSheet  } = useGoalsStore()
    const { saveGoals } = useSaveGoals(editable ? selectedGoals.id : undefined);
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // data based on new and existing goals
    const data = editable? selectedGoals : state

    const onSaveGoals = async()=>{
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            setCurrentBottomSheet('')
        },2000);
        // let goalsData = {
        //     targetAmount: selectedGoals.amount.numericValue,
        //     category: selectedGoals.category.value,
        //     targetYear: selectedGoals.year.value,
        //     targetMonth: selectedGoals.month.value
        // };
        // await saveGoals(goalsData);
    }

    return (
        <>
        {
            isLoading ? (
                <View style={styles.bottomSheetContainer}>
                    {/* Amount Section */}
                    <View style={styles.amountContainer}>
                        <BillScreenSkeleton card={1} style={styles.increaseAndDecreaseButton} />

                        {/* <View style={styles.inputContainer}>
                            <Text style={styles.dollarIconText}>$</Text>
                            <TextInput
                                style={styles.inputStyle}
                                verticalAlign="middle"
                                value={formatCurrency(data.amount.numericValue)}
                                placeholderTextColor={"white"}
                                placeholder='0'
                                keyboardType='numeric'
                                onChangeText={(text) => {
                                    const numericValue = unformatCurrency(text);
                                    setState(prev => ({
                                        ...prev,
                                        amount: { ...prev.amount, value: text, numericValue, error: '' }
                                    }))
                                }}
                            />
                        </View> */}

                        <BillScreenSkeleton card={1} style={styles.increaseAndDecreaseButton} />
                    </View>

                    {/* Category Dropdown */}
                    <View style={styles.dropdownItemContainer}>
                        <BillScreenSkeleton
                            card={1}
                            style={{
                                width:scale(133),
                                height:scale(33),
                                borderRadius:scale(1000)
                            }}
                        />
                    </View>

                    {/* Month & Year Dropdown */}
                    <View style={styles.dropdownItemContainer}>

                        <View style={{
                            width:"100%",
                            flexDirection:"row",
                            justifyContent:"center",
                            // alignItems:"center",
                            // backgroundColor:'red'
                        }}>
                            <BillScreenSkeleton
                                card={1}
                                style={{
                                    width:scale(130),
                                    height:scale(33),
                                    borderRadius:scale(1000),
                                    marginLeft:scale(5)
                                }}
                            />
                            <BillScreenSkeleton
                                card={1}
                                style={{
                                    width:scale(80),
                                    height:scale(33),
                                    borderRadius:scale(1000),
                                    marginHorizontal:scale(5)
                                }}
                            />
                        </View>
                    </View>

                    {/* Save Button */}
                    <BillScreenSkeleton
                        card={1}
                        style={styles.saveButtonStyle}
                    />
                </View>

            ) : (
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
                                placeholder='0'
                                keyboardType='numeric'
                                onChangeText={(text) => {
                                    const numericValue = unformatCurrency(text);
                                    setState(prev => ({
                                        ...prev,
                                        amount: { ...prev.amount, value: text, numericValue, error: '' }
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
                                setState(prev => ({
                                    ...prev,
                                    category: { ...prev.category, value: item.value, error: '' }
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
                            You will save ${formatCurrency(data.amount.numericValue) || '0'} by
                        </Text>
                        <View style={styles.bottomDropdownContainer}>
                            <DropdownComponent
                                data={Months}
                                dropdownPosition='top'
                                placeholder={data.month.value || "Month"}
                                error={data.month.error}
                                value={data.month.value}
                                onChange={item => {
                                    setState(prev => ({
                                        ...prev,
                                        month: {
                                            ...prev.month,
                                            value: item.label,
                                            numericValue: item.value,
                                            year: item.year,
                                            error: ''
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
                                dropdownPosition='top'
                                placeholder="Year"
                                error={data.year.error}
                                value={data.year.value}
                                onChange={item => {
                                    setState(prev => ({
                                        ...prev,
                                        year: { ...prev.year, value: item.value, error: '' }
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
                        onPress={onSaveGoals}
                        textStyle={styles.saveButtonTextStyle}
                        style={styles.saveButtonStyle}
                    />
                </View>
            )
        }
        
        </>
        
    );
};

export default React.memo(GoalBottomSheet);

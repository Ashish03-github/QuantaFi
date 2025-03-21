import { TextInput, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Button, Content, Dropdown } from '../components/common'
import useSavingStyle from '../components/pages/Savings/useSavingStyle'
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection'
import { scale } from '../theme/scale'
import { Text } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { useGetCategory, useTheme } from '../hooks'
import { DropdownIcon } from '../../assets/icons'
import { BillCategories } from '../components/pages/Bills/AddBills'
import { formatCurrency, generateMonths, generateYears, unformatCurrency } from '../utils/formattedText'
import { btnOpacity } from '../theme/variables'
import useSaveGoals from '../hooks/useSaveGoals'
import { validateSaveGoalsDetails } from '../utils/validations'
import { useFocusEffect } from '@react-navigation/native'

const Savings = () => {

    // State and Variable Declarations
    let { styles } = useSavingStyle()
    let { Colors } = useTheme()
    const [currentButtomSheet, setCurrentBottomSheet] = React.useState<
    'EditGoals' | 'AddGoals' | ''
    >('');

    const [dropDownCategories, setDropDownCategories] = useState<BillCategories[]>([]);

    const [state, setState] = useState({
        amount: { value: '0', error: '', numericValue: '' },
        category: { value: '', error: '' },
        month: { value: '', error: '' },
        year: { value: '', error: '' },
    });

    const [refreshGoals, setRefreshGoals] = useState(false);

    const Months = React.useMemo(()=>generateMonths(),[])
    const Years = React.useMemo(()=>generateYears(),[])

    // Hooks
    const {categories} = useGetCategory();
    const { saveGoals } = useSaveGoals()


    React.useEffect(() => {
        let temCategories: BillCategories[] = [];
        if (categories?.categories.length) {
            temCategories = categories?.categories.map(cat => ({
                label: cat,
                value: cat,
            }));
        }
        setDropDownCategories(temCategories);
    }, [categories]);

    // Logics
    const onSaveGoalsPress = async () =>{
        let {valid,newState} = validateSaveGoalsDetails(state)
        setState(newState)
        if(valid){
            let data = {
                targetAmount: state.amount.numericValue,
                targetMonth: state.month.value,
                targetYear: state.year.value,
                category: state.category.value
            }
            setRefreshGoals(prev => !prev);
            setCurrentBottomSheet('');
            await saveGoals(data)
        }
    }

    // UI Section
    const getBottomSheetDetails = () =>{
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: scale(450),
            handleClose: () => setCurrentBottomSheet(''),
        }
        switch (currentButtomSheet) {
            case "AddGoals" :
                returnValue.text = "Let’s create your saving goal!"
                returnValue.content = (
                    <View style={styles.bottomSheetContainer} >

                        <View style={styles.amountContainer}>

                            <TouchableOpacity activeOpacity={btnOpacity} style={styles.increaseAndDecreaseButton}>
                                <Text style={styles.minusText}>-</Text>
                            </TouchableOpacity>

                            <View style={styles.inputContainer}>
                                <Text style={styles.dollarIconText}>$</Text>
                                <TextInput 
                                    style={styles.inputStyle}
                                    verticalAlign="middle"
                                    value={formatCurrency(state.amount.numericValue)}
                                    placeholderTextColor={"white"}
                                    placeholder='0' 
                                    keyboardType='numeric'
                                    onChangeText={(text) => {
                                        const numericValue = unformatCurrency(text);
                                        setState(prev => ({
                                            ...prev,
                                            amount: { ...prev.amount, value: text, numericValue,error:'' }
                                        }))
                                    }}
                                />
                            </View>

                            <TouchableOpacity activeOpacity={btnOpacity} style={styles.increaseAndDecreaseButton}>
                                <Text style={styles.plusText}>+</Text>
                            </TouchableOpacity>

                        </View>
                        <Text style={styles.amountErrorText}>{state.amount.error}</Text>

                        <View style={styles.dropdownItemContainer}>
                            <Text style={styles.categoryText}>Category</Text>
                            <Dropdown
                                data={dropDownCategories}
                                placeholder="Category"
                                error={state.category.error}
                                value={state.category.value}
                                onChange={item => {
                                    setState(prev => ({
                                        ...prev,
                                        category: { ...prev.category, value: item.value, error:'' }
                                    }))
                                }}
                                errorTextStyle={styles.dropdownErrorText}
                                selectedTextStyle={styles.dropdownCategoriesText}
                                placeholderTextStyle={styles.dropdownCategoriesText}
                                dropDownStyle={{width:scale(133),marginLeft:scale(-20)}}
                                renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                                style={styles.categoryDropdownContainer}
                            />

                        </View>

                        <View style={styles.dropdownItemContainer}>

                            <Text style={styles.categoryText}>You will save ${formatCurrency(state.amount.numericValue) || '0'} by</Text>

                            <View style={styles.bottomDropdownContainer}>

                                <Dropdown
                                    data={Months}
                                    dropdownPosition='top'
                                    placeholder={state.month.value?state.month.value:"Month"}
                                    error={state.month.error}
                                    value={state.month.value}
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
                                    dropDownStyle={{width:scale(133),marginLeft:scale(-20)}}
                                    selectedTextStyle={styles.dropdownCategoriesText}
                                    placeholderTextStyle={styles.dropdownCategoriesText}
                                    renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                                    style={styles.categoryDropdownContainer}
                                />

                                <Dropdown
                                    data={Years}
                                    dropdownPosition='top'
                                    placeholder="Year"
                                    error={state.year.error}
                                    value={state.year.value}
                                    onChange={item => {
                                        setState(prev => ({
                                            ...prev,
                                            year: { ...prev.year, value: item.value,error:'' }
                                        }))
                                    }}
                                    errorTextStyle={styles.dropdownErrorText}
                                    dropDownStyle={{width:scale(85),marginLeft:scale(-20)}}
                                    selectedTextStyle={styles.dropdownCategoriesText}
                                    placeholderTextStyle={styles.dropdownCategoriesText}
                                    renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                                    style={styles.yearDropdownContainer}
                                />
                            </View>

                        </View>

                        <Button
                            label="Save"
                            withGradient={false}
                            onPress={onSaveGoalsPress}
                            textStyle={styles.saveButtonTextStyle}
                            style={styles.saveButtonStyle}
                        />
                    </View>
                )
                break;

            default:
                break;
        }

        return returnValue
    }

    return (
        <Content
            bottomSheetTitle={getBottomSheetDetails().text}
            bottomSheetHeight={getBottomSheetDetails().contentHeight}
            bottomSheetContent={getBottomSheetDetails().content}
            showBottomSheet={currentButtomSheet !== ''}
            onCloseBottomSheet={getBottomSheetDetails().handleClose}
            headerText="Savings"
        >
            <View style={styles.container}>
                <ActiveGoalSection refreshGoals={refreshGoals} setActiveBottomSheet={setCurrentBottomSheet}  />
                {/* Goals History */}
                <View style={styles.goalHistoryContainer}>
                    
                </View>
            </View>
        </Content>
    )
}

export default Savings

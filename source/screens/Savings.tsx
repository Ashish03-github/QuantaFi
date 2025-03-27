import { View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Button, Content } from '../components/common'
import useSavingStyle from '../components/pages/Savings/useSavingStyle'
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection'
import { scale } from '../theme/scale'
import { Text } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { useTheme } from '../hooks'
import { BillCategories } from '../components/pages/Bills/AddBills'
import { formatCurrency } from '../utils/formattedText'
import { btnOpacity } from '../theme/variables'
import useSaveGoals from '../hooks/useSaveGoals'
import { validateSaveGoalsDetails } from '../utils/validations'
import GoalBottomSheet from '../components/common/GoalBottomSheet'
import useGetSavingGoalsCategories from '../hooks/useGetSavingGoalsCategories'
import useGoalsStore, { initialGoalState } from '../zustang/store/goalStore'
import { 
    GoalsHistory
} from '../components/pages/Savings/index'
import CircularProgress from '../components/common/CircleProgress'
import { BillScreenSkeleton } from '../components/pages/Bills'
import { SCREEN_WIDTH } from '../theme/layout'
import useDeleteGoal from '../hooks/useDeleteGoal'
import { IActiveGoals } from '../hooks/index.type'


const Savings = () => {

    // Styles
    const { styles } = useSavingStyle();
    const { Colors } = useTheme()

    // Hooks
    const { categories } = useGetSavingGoalsCategories();
    const { deleteGoal } = useDeleteGoal()

    // Zustang States and Functions
    const {
        currentBottomSheet,
        setCurrentBottomSheet,
        editable,
        selectedGoals,
        resetSelectedGoals,
    } = useGoalsStore();

    
    const [dropDownCategories, setDropDownCategories] = useState<BillCategories[]>([]);
    const [loading, setLoading] = useState<boolean>(false)
    const [refreshGoals, setRefreshGoals] = useState(false);
    const [state, setState] = useState<IActiveGoals>(initialGoalState)
    
    const { saveGoals } = useSaveGoals(state?.values?.id)

    // useEffect
    useEffect(() => {
        let temCategories: BillCategories[] = [];
        if (categories?.categories.length) {
            temCategories = categories?.categories.map(cat => ({
                label: cat,
                value: cat,
            }));
        }
        setDropDownCategories(temCategories);
    }, [categories]);

    useEffect(() => {
        if (!currentBottomSheet) {
            setState(initialGoalState);
        }
    }, [currentBottomSheet]);



    // Logics
    const onEditGoalPress = async () => {
        let { newState, valid} = validateSaveGoalsDetails(state)
        setState(newState)
        if(valid){
            let goal = {
                values:{
                    id: '',
                    name: '',
                    percentage: '',
                    currentAmount: '',
                    targetAmount: state.values.targetAmount,
                    category: state.values.category,
                    targetMonth: state.values.targetMonth,
                    targetYear: state.values.targetYear,
                },
                errors:{
                    id: '',
                    name: '',
                    targetAmount: '0',
                    currentAmount: '0',
                    percentage: '',
                    targetMonth: '',
                    targetYear: '',
                    category: ''
                }
            }
            await saveGoals(goal)
            triggerRefreshGoals()
            setCurrentBottomSheet('')
        }
    };

    const onDeleteGoalPress = async () => {
        try {
            setLoading(true);
            let { newState, valid} = validateSaveGoalsDetails(state)
            setState(newState)
            let { isDeletingInProgress } = await deleteGoal(selectedGoals?.values.id);
            setLoading(isDeletingInProgress);
            setCurrentBottomSheet('');
            triggerRefreshGoals(); 
        } catch (error) {
            console.error("Failed to delete goal:", error);
        } finally {
            setLoading(false);
        }
    };

    const onSaveGoals = async () =>{
        console.log("Final Sate ===>",state)
        let { newState, valid} = validateSaveGoalsDetails(state)
        setState(newState)
        if(valid){
            let goal = {
                values:{
                    id: '',
                    name: '',
                    percentage: '',
                    currentAmount: '',
                    targetAmount: state.values.targetAmount,
                    category: state.values.category,
                    targetMonth: state.values.targetMonth,
                    targetYear: state.values.targetYear,
                },
                errors:{
                    id: '',
                    name: '',
                    targetAmount: '0',
                    currentAmount: '0',
                    percentage: '',
                    targetMonth: '',
                    targetYear: '',
                    category: ''
                }
            }
            await saveGoals(goal)
            triggerRefreshGoals()
            setCurrentBottomSheet('')
        }
    }

    const triggerRefreshGoals = useCallback(() => {
        setRefreshGoals(prev => !prev);
    }, []);


    // UI
    const bottomSheetDetails = React.useMemo(() => {
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: scale(450),
            handleClose: () => {
                resetSelectedGoals();
                setState(initialGoalState);
                setCurrentBottomSheet('');
            },
        };

        switch (currentBottomSheet) {
            case "AddGoal":
                returnValue.text = "Let’s create your saving goal!";
                returnValue.content = (
                    <GoalBottomSheet 
                        // setLoading={setLoading}
                        type='Add'
                        state={state}
                        setState={setState}
                        setRefreshGoals={setRefreshGoals} 
                        dropDownCategories={dropDownCategories} 
                        onSave={onSaveGoals}
                    />
                );
                break;
            case "EditGoal":
                returnValue.text = "Let’s edit your saving goal!";
                returnValue.content = (
                    <GoalBottomSheet 
                        type='Edit'
                        state={state}
                        setState={setState}
                        setRefreshGoals={setRefreshGoals}  
                        dropDownCategories={dropDownCategories} 
                        onSave={onEditGoalPress}
                    />
                );
                break;
            case "DeleteGoal":
                returnValue.text = "Are you sure to delete this saving goal?";
                returnValue.content = (
                    <>
                        <View style={styles.activeGoalsCardContainer}>
                            {
                                loading ? (
                                    <BillScreenSkeleton 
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
                                                strokeWidth={scale(8)}
                                                progress={0}
                                                duration={700}
                                                color={Colors.primaryColor}
                                                bgColor={Colors.grey}
                                            />
                                        </View>
                                        <View style={styles.goalsDetailsContainer}>
                                            <View style={styles.goalsMessageContainer}>
                                                <Text numberOfLines={1} style={styles.goalsMessageText}>{"Selected Goal Name"}</Text>
                                            </View>

                                            <View style={styles.priceEditAndDeleteContainer}>
                                                <View style={styles.goalPriceContainer}>
                                                    <Text style={styles.regularAmountText}>
                                                        ${formatCurrency(0)}
                                                        <Text style={styles.goalsMessageText}>/${formatCurrency(selectedGoals?.values.currentAmount)}</Text>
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
                                loading ? (
                                    <BillScreenSkeleton 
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
                                            onPress={onDeleteGoalPress}
                                            textStyle={{color:Colors.backgroundColor}}
                                            style={styles.cancelConfirmationButton}
                                        />

                                        <TouchableOpacity style={{alignSelf:"center"}} onPress={()=>setCurrentBottomSheet('')} activeOpacity={btnOpacity}>
                                            <Text style={styles.cancelDeleteText}>Cancel</Text>
                                        </TouchableOpacity>
                                    </>

                                )
                            }
                        </View>
                    </>
                );
                returnValue.contentHeight = scale(260)
                break;
            
            default:
                break;
        }

        return returnValue;
    }, [currentBottomSheet, editable, selectedGoals, state, dropDownCategories,loading,refreshGoals]);
    

    return (
        <Content
            bottomSheetTitle={bottomSheetDetails.text}
            bottomSheetHeight={bottomSheetDetails.contentHeight}
            bottomSheetContent={bottomSheetDetails.content}
            showBottomSheet={currentBottomSheet !== ''}
            onCloseBottomSheet={bottomSheetDetails.handleClose}
            headerText="Savings"
        >
            <View style={styles.container}>
                {/* Active Goals Section */}
                <ActiveGoalSection 
                    refresh={refreshGoals}  
                    isLoading={loading}
                    state={state}
                    setState={setState}
                />

                {/* Goals History */}
                <GoalsHistory />
            </View>
        </Content>
    )
}

export default Savings

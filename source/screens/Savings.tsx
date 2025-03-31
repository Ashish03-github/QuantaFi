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
    
    // hooks
    const { saveGoals } = useSaveGoals(state?.values?._id)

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
        try {
            setLoading(true)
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
            }
        } catch (error) {
            console.log("Failed to edit goal",error)
        } finally{
            setLoading(false)
            setCurrentBottomSheet('')
        }
        
    };

    const onDeleteGoalPress = async () => {
        try {
            setLoading(true);
            let { newState } = validateSaveGoalsDetails(state)
            setState(newState)
            await deleteGoal(selectedGoals?.values._id);
            setCurrentBottomSheet('');
        } catch (error) {
            console.error("Failed to delete goal:", error);
        } finally {
            setLoading(false);
            setCurrentBottomSheet('');
        }
    };

    const onSaveGoals = async () =>{
        let { newState, valid} = validateSaveGoalsDetails(state)
        console.log("New state ==>",newState)
        setState(newState)
        try {
            setLoading(true)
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
            }
        } catch (error) {
            console.log("Failed to save goals",error)
        } finally {
            setLoading(false)
            setCurrentBottomSheet('')
        }
        
    }
    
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
                        type='Add'
                        isLoading={loading}
                        state={state}
                        setState={setState}
                        dropDownCategories={dropDownCategories} 
                        onPress={onSaveGoals}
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
                        dropDownCategories={dropDownCategories}
                        onPress={onEditGoalPress}
                    />
                );
                break;
            case "DeleteGoal":
                returnValue.text = "Are you sure to delete this saving goal?";
                returnValue.content = (
                    <GoalBottomSheet
                        type='Delete'
                        state={state}
                        isLoading={loading}
                        setState={setState}
                        onPress={onDeleteGoalPress}
                        dropDownCategories={[]}
                    />
                );
                returnValue.contentHeight = scale(260)
                break;
            
            default:
                break;
        }

        return returnValue;
    }, [currentBottomSheet, selectedGoals, state, dropDownCategories,loading,refreshGoals]);
    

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
                <GoalsHistory isLoading={loading} />
            </View>
        </Content>
    )
}

export default Savings

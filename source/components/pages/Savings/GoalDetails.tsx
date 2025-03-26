import { View, Text, TouchableOpacity } from 'react-native'
import React, { useCallback, useState } from 'react'
import { Content } from '../../common'
import useSavingStyle from './useSavingStyle'
import { EditIcon } from '../../../../assets/icons'
import { scale } from '../../../theme/scale'
import { btnOpacity } from '../../../theme/variables'
import GoalBottomSheet from '../../common/GoalBottomSheet'
import useGoalsStore, { initialGoalState } from '../../../zustang/store/goalStore'
import { BillCategories } from '../Bills/AddBills'
import { IGoalStateProps } from '../../../screens/Savings'
import useSaveGoals from '../../../hooks/useSaveGoals'
import { validateSaveGoalsDetails } from '../../../utils/validations'
import { useFocusEffect } from '@react-navigation/native'

const GoalDetails = () => {
    const { styles } = useSavingStyle()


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
    const [state, setState] = useState<IGoalStateProps>(initialGoalState)
    
    const { saveGoals } = useSaveGoals(state?.id)

    // useFocusEffect(
    //     useCallback(() => {
    //         setState(initialGoalState)
    //     }, [])
    // )
    
    const triggerRefreshGoals = useCallback(() => {
        setRefreshGoals(prev => !prev);
    }, []);

    const onEditGoalPress = async () => {
        let { newState, valid} = validateSaveGoalsDetails(state)
        // console.log("New State ==>",newState)
        setState(newState)
        if(valid){
            let goal = {
                targetAmount: state.amount.numericValue,
                category: state.category.value,
                targetMonth: state.month.value,
                targetYear: state.year.value,
            }
            await saveGoals(goal)
            triggerRefreshGoals()
            setCurrentBottomSheet('')
        }
    };

    const bottomSheetDetails = React.useMemo(() => {
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: scale(450),
            handleClose: () => {
                resetSelectedGoals()
                setCurrentBottomSheet('')
            },
        };

        switch (currentBottomSheet) {
            case "EditGoal":
                returnValue.text = "Let’s edit your saving goal!";
                returnValue.content = (
                    <GoalBottomSheet 
                        state={state}
                        setState={setState}
                        setRefreshGoals={setRefreshGoals}  
                        dropDownCategories={dropDownCategories} 
                        onSave={onEditGoalPress}
                    />
                );
                break;
            
            default:
                break;
        }

        return returnValue;
    }, [currentBottomSheet]);
    

    return (
        <Content
            bottomSheetTitle={bottomSheetDetails.text}
            bottomSheetHeight={bottomSheetDetails.contentHeight}
            bottomSheetContent={bottomSheetDetails.content}
            showBottomSheet={currentBottomSheet !== ''}
            onCloseBottomSheet={bottomSheetDetails.handleClose}
            headerText='Goal Details'
        >
            <View style={styles.container}>

                <View style={styles.goalNameAndEditButtonContainer}>
                    <View style={styles.goalNameContainer}>
                        <Text numberOfLines={2} style={styles.goalNameText}>Save $5000 for vacation by June</Text>
                    </View>

                    <View style={styles.editButtonContainer}>
                        <TouchableOpacity 
                            activeOpacity={btnOpacity} 
                            style={styles.goalsDetailsEditButton}
                            onPress={()=>{
                                setState(initialGoalState)
                                setCurrentBottomSheet("EditGoal")
                            }}
                        >
                            <EditIcon width={25} height={25} />
                        </TouchableOpacity>
                    </View>

                </View>

                <Text style={styles.remainingText}>Remaining amount to be saved by June</Text>
                <Text style={styles.remainingAmountText}>$ 1,440.0</Text>

                {/* Chart */}
                <View style={{marginTop:scale(15)}}>
                    <View style={styles.goalTextAmountContainer}>
                        <Text style={styles.goalAmountText}>GOAL AMOUNT</Text>
                        <Text style={styles.goalAmount}>$5000</Text>
                    </View>
                </View>

            </View>
        </Content>
    )
}

export default GoalDetails
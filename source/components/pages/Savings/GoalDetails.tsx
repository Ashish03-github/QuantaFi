import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Content, CustomizableSkeleton } from '../../common'
import useSavingStyle from './useSavingStyle'
import { EditIcon } from '../../../../assets/icons'
import { scale, verticalScale } from '../../../theme/scale'
import { btnOpacity } from '../../../theme/variables'
import GoalBottomSheet from '../../common/GoalBottomSheet'
import useGoalsStore, { initialGoalState } from '../../../zustang/store/goalStore'
import { BillCategories } from '../Bills/AddBills'
import { RouteProp, useRoute } from '@react-navigation/native'
import { IActiveGoals } from '../../../hooks/index.type'
import { formatCurrency } from '../../../utils/formattedText'
import { SCREEN_HEIGHT } from '../../../theme/layout'
import useGetGoalById from '../../../hooks/useGetGoalById'
import useGoalProgress from '../../../hooks/useGoalProgress'
import GoalsDetailsChart from './GoalsDetailsChart'
import Icon from 'react-native-vector-icons/AntDesign';

const GoalDetails = () => {
    const { styles } = useSavingStyle()

    const {
        currentBottomSheet,
        setCurrentBottomSheet,
        resetSelectedGoals,
        setEditable
    } = useGoalsStore();

    
    // state
    const route:RouteProp<{params:{id:string}}> = useRoute()
    let { id } = route.params
    const { goal,isGoalLoading,getGoalById } = useGetGoalById(id)
    const [state, setState] = useState<IActiveGoals>(initialGoalState)
    const [dropDownCategories] = useState<BillCategories[]>([]);
    const [refreshGoals, setRefreshGoals] = useState(false);
    const [loading, setLoding] = useState(false)
    
    // Hooks
    const { updateGoalProgress } = useGoalProgress(id)


    // useEffect
    useEffect(()=>{
        getGoalById()
    },[id,loading])


    useEffect(() => {
        if (currentBottomSheet === "EditGoal") {
            setState(prev => ({
                ...prev,
                values: {
                    ...prev.values,
                    currentAmount: "0",
                }
            }));
        }
    }, [currentBottomSheet]);


    // Logics
    const onEditGoalPress = async () => {
        setLoding(true);
        try {
            let payload = { amount: parseFloat(state.values.currentAmount) };
            await updateGoalProgress(payload);
        } catch (error) {
            console.error("Error updating goal progress:", error);
        } finally {
            setLoding(false);
            setCurrentBottomSheet('')
        }
    };

    const bottomSheetDetails = React.useMemo(() => {
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: verticalScale(320),
            handleClose: () => {
                resetSelectedGoals()
                setCurrentBottomSheet('')
            },
        };

        switch (currentBottomSheet) {
            case "EditGoal":
                returnValue.text = "Update your goal amount!";
                returnValue.contentHeight = scale(300)
                returnValue.content = (
                    <GoalBottomSheet 
                        state={state}
                        type="Edit Goal Details"
                        isLoading={loading}
                        setState={setState}
                        dropDownCategories={dropDownCategories} 
                        onPress={onEditGoalPress}
                    />
                );
                break;
            default:
                break;
        }

        return returnValue;
    }, [currentBottomSheet,state,loading]);   
    
    // Skeleton UI
    const renderGoalsDetailsSkeleton = () =>{
        return(
            <>
                <CustomizableSkeleton 
                    card={2} 
                    cardHeight={20}
                    style={{
                        width:scale(200),
                        marginTop:scale(10)
                    }}
                />
                <CustomizableSkeleton 
                    card={1} 
                    cardHeight={70}
                    style={{
                        width:scale(200),
                        marginTop:scale(30)
                    }}
                />
            </> 
        )
    }
    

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
                { !isGoalLoading ? 
                    <>
                    <View style={styles.goalNameAndEditButtonContainer}>
                        <View style={styles.goalNameContainer}>
                            <Text numberOfLines={2} style={styles.goalNameText}>{goal?.name ?? "Not Available"}</Text>
                        </View>
                        <View style={styles.editButtonContainer}>
                            <TouchableOpacity
                                testID='edit-goal-amount'
                                activeOpacity={btnOpacity} 
                                style={styles.goalsDetailsEditButton}
                                onPress={()=>{
                                    setCurrentBottomSheet("EditGoal")
                                }}
                            >
                               <Icon name='plus' size={18} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <Text style={styles.remainingText}>Remaining amount to be saved by {goal?.targetMonth}</Text>
                    <Text style={styles.remainingAmountText}>
                        {formatCurrency(parseFloat(goal.targetAmount ?? 0) - parseFloat(goal.currentAmount ?? 0))}
                    </Text>
                </>
                : renderGoalsDetailsSkeleton()}

                {/* Chart */}
                <GoalsDetailsChart loading={isGoalLoading} goal={goal} />
            </View>
        </Content>
    )
}

export default GoalDetails
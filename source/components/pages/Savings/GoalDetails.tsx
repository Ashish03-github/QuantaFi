import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { Content } from '../../common'
import useSavingStyle from './useSavingStyle'
import { EditIcon } from '../../../../assets/icons'
import { scale } from '../../../theme/scale'
import { btnOpacity } from '../../../theme/variables'
import GoalBottomSheet from '../../common/GoalBottomSheet'
import useGoalsStore, { initialGoalState } from '../../../zustang/store/goalStore'
import { BillCategories } from '../Bills/AddBills'
import useSaveGoals from '../../../hooks/useSaveGoals'
import { validateSaveGoalsDetails } from '../../../utils/validations'
import { RouteProp, useRoute } from '@react-navigation/native'
import { IActiveGoals } from '../../../hooks/index.type'
import { formatCurrency } from '../../../utils/formattedText'
import { SCREEN_HEIGHT } from '../../../theme/layout'



interface IGraphLine {
    count: number,
    height: number
}
// Graph Line 
const GraphLine = ({
    count = 25,
    height
}:IGraphLine) =>{
    const { styles } = useSavingStyle()
    return(
        <>
            {
                new Array(count).fill(0).map((_,i)=>(
                    <View key={i} style={[{height:scale(height)},styles.graphLineStyle]}/>
                ))
            }
        </>
    )
}

const GoalDetails = () => {
    const { styles } = useSavingStyle()

    const {
        currentBottomSheet,
        setCurrentBottomSheet,
        resetSelectedGoals,
        setEditable
    } = useGoalsStore();

    
    // state
    const [dropDownCategories] = useState<BillCategories[]>([]);
    const [refreshGoals, setRefreshGoals] = useState(false);
    const [state, setState] = useState<IActiveGoals>(initialGoalState)
    const route:RouteProp<{params:{data:IActiveGoals}}> = useRoute()
    let { data }:{data:IActiveGoals} = route.params
    
    // Hooks
    const { saveGoals } = useSaveGoals(state?.values.id)


    // useEffect
    useEffect(()=>{
        let selectedGoalData = {
            values:{
                id: data.id,
                name: data.name,
                targetAmount: data.targetAmount,
                currentAmount: data.currentAmount,
                percentage: data.percentage,
                targetMonth: data.targetMonth,
                targetYear: data.targetYear,
                category: data.category
            },
            errors:{
                ...state.errors
            }
        }
        setState(selectedGoalData)
    },[data])

    // Logics
    const hightBasedOnProgress = useCallback(()=>(
        (parseFloat("50%".replace("%",''))/100 || 0)*216
    ),[route])

    const triggerRefreshGoals = useCallback(() => {
        setRefreshGoals(prev => !prev);
    }, []);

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
                    targetAmount: data?.values.targetAmount,
                    category:data?.values.category,
                    targetMonth:data?.values.targetMonth,
                    targetYear:data?.values.targetYear,
                },
                errors:{
                    ...data.errors
                }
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
            contentHeight: scale(SCREEN_HEIGHT*0.53),
            handleClose: () => {
                resetSelectedGoals()
                setCurrentBottomSheet('')
            },
        };

        switch (currentBottomSheet) {
            case "EditGoal":
                returnValue.text = "Let’s edit your saving goal details!";
                returnValue.content = (
                    <GoalBottomSheet 
                        state={state}
                        type="Edit Goal Details"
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
    }, [currentBottomSheet,state]);    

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
                        <Text numberOfLines={2} style={styles.goalNameText}>{state.values?.name}</Text>
                    </View>

                    <View style={styles.editButtonContainer}>
                        <TouchableOpacity 
                            activeOpacity={btnOpacity} 
                            style={styles.goalsDetailsEditButton}
                            onPress={()=>{
                                setCurrentBottomSheet("EditGoal")
                            }}
                        >
                            <EditIcon width={25} height={25} />
                        </TouchableOpacity>
                    </View>

                </View>

                <Text style={styles.remainingText}>Remaining amount to be saved by June</Text>
                <Text style={styles.remainingAmountText}>
                    $ {formatCurrency(parseFloat(data.targetAmount) - parseFloat(data.currentAmount))}
                </Text>

                {/* Chart */}
                <View style={{marginTop:scale(15),height:scale(251)}}>
                    <View style={styles.goalTextAmountContainer}>
                        <Text style={styles.goalAmountText}>GOAL AMOUNT</Text>
                        <Text style={styles.goalAmount}>${formatCurrency(data.targetAmount)}</Text>
                    </View>

                    <View style={styles.graphContainer}>
                        <View style={styles.savedAmountGraphContainer}>
                            <View style={styles.savedTextAndAmountContainer}>
                                <Text style={styles.savedText}>SAVED</Text>
                                <Text style={styles.savedAmountText}>$ {data.currentAmount}</Text>
                            </View>

                            <View style={styles.savedAmountLiningContainer}>                               
                                <GraphLine count={25} height={hightBasedOnProgress()} />
                            </View>
                        </View>


                        <View style={styles.remainingAmountGraphContainer}>
                            <GraphLine count={25} height={216}  />
                        </View>
                    </View>
                </View>
            </View>
        </Content>
    )
}

export default GoalDetails
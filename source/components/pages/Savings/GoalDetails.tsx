import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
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
import { RouteProp, useFocusEffect, useRoute } from '@react-navigation/native'
import { useTheme } from '../../../hooks'
import { IActiveGoals } from '../../../hooks/index.type'
import { formatCurrency } from '../../../utils/formattedText'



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
    const [dropDownCategories, setDropDownCategories] = useState<BillCategories[]>([]);
    const [loading, setLoading] = useState<boolean>(false)
    const [refreshGoals, setRefreshGoals] = useState(false);
    const [state, setState] = useState<IGoalStateProps>(initialGoalState)
    const route:RouteProp<{params:{data:IActiveGoals}}> = useRoute()
    let { data } = route.params
    
    // Hooks
    const { saveGoals } = useSaveGoals(state?.id)

    // Logics
    const hightBasedOnProgress = useCallback(()=>(
        (parseFloat("50%".replace("%",''))/100 || 0)*216
    ),[route])

    const triggerRefreshGoals = useCallback(() => {
        setRefreshGoals(prev => !prev);
    }, []);

    const onEditGoalPress = async () => {
        // setEditable(true)
        // setState(initialGoalState)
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
                        <Text numberOfLines={2} style={styles.goalNameText}>{data.name}</Text>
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
                <Text style={styles.remainingAmountText}>
                    $ {formatCurrency(data.targetAmount - data.currentAmount)}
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
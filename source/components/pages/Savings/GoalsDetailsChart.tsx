import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import useSavingStyle from './useSavingStyle'
import { scale } from '../../../theme/scale'
import { formatCurrency } from '../../../utils/formattedText'
import { IGoalById } from '../../../hooks/useGetGoalById'
import { CustomizableSkeleton } from '../../common'
import { SCREEN_WIDTH } from '../../../theme/layout'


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

interface IGoalsDetailsChart{
    goal:IGoalById,
    loading?:boolean
}

const GoalsDetailsChart:React.FC<IGoalsDetailsChart> = ({
    goal,
    loading

}) => {
    let { styles } = useSavingStyle()

    const hightBasedOnProgress = useCallback(()=>(
        (parseFloat(goal.percentage.replace("%",''))/100 || 0)*216
    ),[goal])

    return (
        <>
         {
            loading ? 
                <CustomizableSkeleton 
                    card={1} 
                    borderRadius={30} 
                    cardWidth={SCREEN_WIDTH-scale(40)}
                    cardHeight={251}
                    style={{marginTop:scale(30)}}
                /> :
            (
                <View style={{marginTop:scale(15),height:scale(251)}}>
                    <View style={styles.goalTextAmountContainer}>
                        <Text testID='goal-amount-label' style={styles.goalAmountText}>GOAL AMOUNT</Text>
                        <Text testID="goal-amount-value" style={styles.goalAmount}>{formatCurrency(goal.targetAmount ?? "0")}</Text>
                    </View>

                    <View style={styles.graphContainer}>
                        <View style={styles.savedAmountGraphContainer}>
                            <View style={styles.savedTextAndAmountContainer}>
                                <Text testID="saved-label" style={styles.savedText}>SAVED</Text>
                                <Text testID="saved-amount" style={styles.savedAmountText}> {formatCurrency(goal.currentAmount ?? "0")}</Text>
                            </View>

                            <View testID="graph-line-container" style={styles.savedAmountLiningContainer}>                               
                                <GraphLine count={25} height={hightBasedOnProgress()} />
                            </View>
                        </View>


                        <View style={styles.remainingAmountGraphContainer}>
                            <GraphLine count={25} height={216}  />
                        </View>
                    </View>
                </View>
            )
         }
        </>
    )
}

export default GoalsDetailsChart
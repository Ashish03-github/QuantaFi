import { View, Text, TouchableOpacity, FlatList, GestureResponderEvent } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'
import { BillScreenSkeleton } from '../Bills'
import { scale } from '../../../theme/scale'
import { SCREEN_WIDTH } from '../../../theme/layout'
import { useFocusEffect } from '@react-navigation/native'
import { IGoalStateProps } from '../../../screens/Savings'
import { useZustGoalStore } from '../../../zustang'
import useGoalsStore from '../../../zustang/store/goalStore'

interface IActiveGoalSection{
}

const ActiveGoalSection: React.FC<IActiveGoalSection> = ({
   // Props 
}) => {
    let { styles } = useSavingStyle()
    let { activeGoals, isActiveGoalsLoading, getActiveGoals } = useGetActiveGoals()
    const { refreshGoals, editable,setCurrentBottomSheet } = useGoalsStore();

    useEffect(() => {
        getActiveGoals();
    }, [refreshGoals]);


    return (
        <View style={styles.activeGoalsContainer}>

            {/* Heading */}
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>
                <TouchableOpacity onPress={()=>setCurrentBottomSheet('AddGoal')} activeOpacity={btnOpacity}>
                    <Text style={styles.addText}>Add Goal</Text>
                </TouchableOpacity>
            </View>


            {/* Active Goals Card Listing  */}
            { 
                !isActiveGoalsLoading ? (
                    <FlatList
                        data={activeGoals}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(_,index)=>index.toString()}
                        renderItem={({item})=>(
                            <GoalsCard 
                                item={item}
                            />
                        )}
                    />
                ) : (
                    <BillScreenSkeleton 
                        card={4}
                        cardWidth={scale(SCREEN_WIDTH)} 
                        cardHeight={scale(72)} 
                    />
                )
            }

        </View>
    )
}

export default ActiveGoalSection

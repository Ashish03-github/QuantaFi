import { View, Text, TouchableOpacity, FlatList, GestureResponderEvent } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useTheme,useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'
import { BillScreenSkeleton } from '../Bills'
import { scale } from '../../../theme/scale'
import { SCREEN_WIDTH } from '../../../theme/layout'
import { useFocusEffect } from '@react-navigation/native'

interface IActiveGoalSection{
    refreshGoals?: boolean,
    setActiveBottomSheet: React.Dispatch<React.SetStateAction<"" | "AddGoals" | "EditGoals">>
}

const ActiveGoalSection: React.FC<IActiveGoalSection> = ({
    refreshGoals,
    setActiveBottomSheet
}) => {
    let { styles } = useSavingStyle()
    let { activeGoals, isActiveGoalsLoading,getActiveGoals } = useGetActiveGoals()

    useEffect(() => {
        getActiveGoals();
    }, [refreshGoals]);


    return (
        <View style={styles.activeGoalsContainer}>

            {/* Heading */}
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>
                <TouchableOpacity onPress={()=>setActiveBottomSheet('AddGoals')} activeOpacity={btnOpacity}>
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
                        renderItem={({item})=><GoalsCard item={item}  />}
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

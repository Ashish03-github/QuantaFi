import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useTheme,useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'

const ActiveGoalSection: React.FC = () => {
    let { styles } = useSavingStyle()
    let { Colors } = useTheme()
    let { activeGoals } = useGetActiveGoals()

    return (
        <View style={styles.activeGoalsContainer}>

            {/* Heading */}
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>
                <TouchableOpacity onPress={() => {}} activeOpacity={btnOpacity}>
                    <Text style={styles.addText}>Add Goal</Text>
                </TouchableOpacity>
            </View>


            {/* Active Goals Card Listing  */}
            <FlatList
                data={activeGoals.reverse()}
                showsVerticalScrollIndicator={false}
                keyExtractor={(_,index)=>index.toString()}
                renderItem={({item})=><GoalsCard item={item}  />}
            />

        </View>
    )
}

export default ActiveGoalSection

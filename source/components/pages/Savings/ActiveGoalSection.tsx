import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import CircularProgress from '../../common/CircleProgress'
import { scale } from '../../../theme/scale'
import { Colors } from '../../../theme'
import { useTheme } from '../../../hooks'
import Delete from '../../../../assets/icons/Delete'
import ActiveGoalsList from './ActiveGoalsList'

interface IActiveGoalSection{

}
const ActiveGoalSection:React.FC<IActiveGoalSection> = ({

}) => {

    let { styles } = useSavingStyle()
    let { Colors } = useTheme()

    // Change progress dynamically for testing
    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setProgress((p) => (p >= 1 ? 0 : p + 0.1));
    //     }, 1500);

    //     return () => clearInterval(interval);
    // }, []);

    return (
        <View style={styles.activeGoalsContainer}>
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>

                <TouchableOpacity onPress={()=>{}} activeOpacity={btnOpacity}>
                    <Text style={styles.addText}>Add Goal</Text>
                </TouchableOpacity>
            </View>

            <ActiveGoalsList />
        </View>
    )
}

export default ActiveGoalSection
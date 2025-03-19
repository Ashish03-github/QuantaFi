import { View } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import useSavingStyle from '../components/pages/Savings/useSavingStyle'
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection'

const Savings = () => {
    let { styles } = useSavingStyle()

    return (
        <Content headerText="Savings">
            <View style={styles.container}>
                <ActiveGoalSection />
                {/* Goals History */}
                <View style={styles.goalHistoryContainer}></View>
            </View>
        </Content>
    )
}

export default Savings

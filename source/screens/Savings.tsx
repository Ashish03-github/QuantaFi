import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import useSavingStyle from '../components/pages/Savings/useSavingStyle'
import { SCREEN_HEIGHT } from '../theme/layout'
import { btnOpacity } from '../theme/variables'
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection'

const Savings = () => {
    let { styles } = useSavingStyle()
  return (
    <Content
        headerText='Savings'
    >
        <ScrollView 
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
            {/*  */}
            <ActiveGoalSection />

            {/* Goals History  */}
            <View style={styles.goalHistoryContainer}>
            </View>

        </ScrollView>
    </Content>
  )
}

export default Savings
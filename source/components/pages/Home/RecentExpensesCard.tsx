import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { Wrench } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'

const RecentExpensesCard = () => {

    const { styles } = useDashboardStyle()
    const { Colors } = useTheme()
    return (
        <View style={styles.recentExpensesItemContainer}>
            <View style={styles.wrenchContainer}>
                <View style={styles.wrenchIconContainer}>
                    <Wrench color={Colors.primaryColor} />
                </View>
            </View>

            <View style={styles.expensesDetailsContainer}>
                <Text style={styles.recentExpencesText}>Monthly Subscriptions</Text>
                <Text style={styles.recentExpense}>Apple Store, Netflix,...</Text>
            </View>

            <View style={styles.recentExpenseAmountContainer}>
                <Text style={styles.recentExpensesAmountText}>- $120</Text>
            </View>
        </View>
    )
}

export default RecentExpensesCard
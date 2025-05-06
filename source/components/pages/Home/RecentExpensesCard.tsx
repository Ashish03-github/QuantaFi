import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { Wrench } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'
import { RecentExpense } from '../../../hooks/index.type'

interface IRecentExpensesCard extends RecentExpense {

}

const RecentExpensesCard = ({data}:{data:IRecentExpensesCard}) => {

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
                <Text style={styles.recentExpencesText}>{data.category}</Text>
                <Text style={styles.recentExpense}>{data.source}</Text>
            </View>

            <View style={styles.recentExpenseAmountContainer}>
                <Text style={styles.recentExpensesAmountText}>- ${data.amount}</Text>
            </View>
        </View>
    )
}

export default RecentExpensesCard
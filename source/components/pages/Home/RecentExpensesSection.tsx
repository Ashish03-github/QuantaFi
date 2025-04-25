import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { scale } from '../../../theme/scale'
import { Wrench } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'
import RecentExpensesCard from './RecentExpensesCard'

const RecentExpensesSection = () => {
    const { styles } = useDashboardStyle()
    const { Colors } = useTheme()
    return (
        <View style={styles.recentExpensesSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Recent Expenses</Text>
                <Text style={styles.sectionHeadingUnderlineText}>View Details</Text>
            </View>

            <View style={{flex:1,marginTop:scale(10)}}>
                <FlatList
                    data={[{id:1},{id:2},{id:3}]}
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={false}
                    renderItem={({item})=><RecentExpensesCard />}  
                />
            </View>
        </View>
    )
}

export default RecentExpensesSection
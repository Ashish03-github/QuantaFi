import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { scale } from '../../../theme/scale'
import { Wrench } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'
import RecentExpensesCard from './RecentExpensesCard'
import useGetRecentExpenses from '../../../hooks/useGetRecentExpenses'
import { CustomizableSkeleton } from '../../common'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'


interface IRecentExpensesSection {
    loading:boolean
}


const RecentExpensesSection:React.FC<IRecentExpensesSection> = ({
    loading
}) => {
    const { Colors } = useTheme()
    const { styles } = useDashboardStyle()
    const navigation = useNavigation<DrawerNavigation>()
    const { recentExpenses } = useGetRecentExpenses()

    return (
        <View style={styles.recentExpensesSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Recent Expenses</Text>
                <Text onPress={()=>navigation.navigate("Expenses")} style={styles.sectionHeadingUnderlineText}>View Details</Text>
            </View>

            {
                !loading ? (
                    <View style={{marginTop:scale(10)}}>
                        <FlatList
                            data={recentExpenses}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={false}
                            renderItem={({item})=><RecentExpensesCard data={item} />}  
                        />
                    </View>
                ) : (
                    <CustomizableSkeleton 
                        card={1} 
                        cardHeight={140} 
                        style={{marginTop:scale(10)}} 
                    />
                )
            }
        </View>
    )
}

export default RecentExpensesSection
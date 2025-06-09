import { View, Text, FlatList } from 'react-native'
import React, { Fragment } from 'react'
import useDashboardStyle from './useDashboardStyle'
import { moderateScale, scale, verticalScale } from '../../../theme/scale'
import { Wrench } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'
import RecentExpensesCard from './RecentExpensesCard'
import useGetRecentExpenses from '../../../hooks/useGetRecentExpenses'
import { CustomizableSkeleton } from '../../common'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'
import { RecentExpense } from '../../../hooks/index.type'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout'
import BillScreenSkeleton from '../../common/CustomizableSkeleton'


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

    const recentExpensesList = (recentExpenses:RecentExpense[]) =>(
        <View style={{marginTop:scale(10)}}>
            { recentExpenses?.map((item,index)=><RecentExpensesCard key={index} data={item} />  )}
        </View>
    )

    const renderNoDataAvailable = () =>(
        <View style={styles.noRecentExpensesContainer}>
          <Text numberOfLines={1} style={styles.noRecentExpenseText}> No recent expenses found.</Text>
        </View>
    )

    const renderSkeletonLoader = () =>(
        <CustomizableSkeleton 
            card={1} 
            style={{ marginHorizontal:moderateScale(16),marginTop:verticalScale(20) }} 
            cardWidth={SCREEN_WIDTH} 
            cardHeight={verticalScale(130)} 
        />
    )

    return (
       <Fragment>
            { loading && renderSkeletonLoader()}

            <View style={styles.recentExpensesSectionContainer}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={styles.sectionHeadingText}>Recent Expenses</Text>
                    <Text
                    onPress={() => navigation.navigate('Expenses')}
                    style={styles.sectionHeadingUnderlineText}
                    >
                    View Details
                    </Text>
                </View>

                {!loading && recentExpenses.length > 0
                    ? recentExpensesList(recentExpenses)
                    : !loading && recentExpenses.length === 0
                    ? renderNoDataAvailable()
                    : null}
            </View>
       </Fragment>
    )
}

export default RecentExpensesSection
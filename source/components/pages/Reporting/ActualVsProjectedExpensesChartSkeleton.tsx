import { View, Text } from 'react-native'
import React from 'react'
import { CustomizableSkeleton } from '../../common'
import useReportingStyle from './useReportingStyle'

const ActualVsProjectedExpensesChartSkeleton = () => {
    const { styles } = useReportingStyle()
  return (
    <View>
        <View style={styles.dropdownAndIndicatorContainer}>
            <CustomizableSkeleton card={1} cardWidth={120} cardHeight={33} />
        </View>

        <CustomizableSkeleton card={1} cardHeight={175} style={{marginTop:10}} />
    </View>
  )
}

export default ActualVsProjectedExpensesChartSkeleton
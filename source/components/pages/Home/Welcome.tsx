import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'

const Welcome = () => {

    const { styles } = useDashboardStyle()
    return (
        <View style={styles.welcomeSection}>
            <View style={styles.nameContainer}>
                <Text style={styles.welcomeText}>Welcome</Text>
                <Text style={styles.nameText}>John Smith</Text>
            </View>
            <View style={styles.trendIndicatiorContainer}>
                <View style={styles.trendIndicatior}>
                    <Text style={styles.trendIndicatorText}>All trends and reports</Text>
                </View>
            </View>
        </View>
    )
}

export default Welcome
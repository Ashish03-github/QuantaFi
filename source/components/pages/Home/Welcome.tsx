import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { useGetProfileInfo } from '../../../hooks'

interface IWelcome {
    loading:boolean
}
const Welcome:React.FC<IWelcome> = ({
    loading
}) => {

    const { styles } = useDashboardStyle()
    const { profileInfo } = useGetProfileInfo()

    return (
        <View style={styles.welcomeSection}>
            <View style={styles.nameContainer}>
                <Text style={styles.welcomeText}>Welcome</Text>
                <Text numberOfLines={1} style={styles.nameText}>{profileInfo?.firstName} {profileInfo?.lastName}</Text>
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
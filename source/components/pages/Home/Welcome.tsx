import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { useGetProfileInfo } from '../../../hooks'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'

interface IWelcome {
    loading:boolean
}
const Welcome:React.FC<IWelcome> = ({
    loading
}) => {

    const { styles } = useDashboardStyle()
    const { profileInfo } = useGetProfileInfo()
    const navigation = useNavigation<DrawerNavigation>();

    return (
        <View style={styles.welcomeSection}>
            <View style={styles.nameContainer}>
                <Text style={styles.welcomeText}>Welcome</Text>
                <Text numberOfLines={1} style={styles.nameText}>{profileInfo?.firstName} {profileInfo?.lastName}</Text>
            </View>
            <View style={styles.trendIndicatiorContainer}>
                <TouchableOpacity onPress={() => navigation.navigate('Reporting')} style={styles.trendIndicatior}>
                    <Text style={styles.trendIndicatorText}>All trends and reports</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Welcome
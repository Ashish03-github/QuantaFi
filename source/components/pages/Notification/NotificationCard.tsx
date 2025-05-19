import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useNotificationStyle from './useNotificationStyle'
import { Notification } from '../../../hooks/index.type'
import { btnOpacity } from '../../../theme/variables'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'

const NotificationCard = ({data}:{data:Notification}) => {

    const { styles } = useNotificationStyle()
    const navigation = useNavigation<DrawerNavigation>()

    const navigateToScreen = (screenName:string) =>{
      switch (screenName) {
        case "bill":
          navigation.navigate("Bills")
          break;
        case "debt":
          navigation.navigate("Debt")
          break;
        case "budget":
          navigation.navigate('Budget')
          break;
        case "savingsGoal":
          navigation.navigate('Savings')
          break;
      
        default:
          return
      }
    }

    return (
      <TouchableOpacity onPress={()=>navigateToScreen(data.type)} activeOpacity={btnOpacity} style={styles.cardContainer}>
        <View style={styles.cardIconContainer}>
          <View style={styles.cardIcon}>
            <Text style={styles.cardIconText}>{data.message[0]}.</Text>
          </View>
        </View>
        <View style={styles.notificationTextContainer}>
          <Text style={styles.notificationText}>{data.message}</Text>
        </View>
      </TouchableOpacity>
    )
}

export default NotificationCard
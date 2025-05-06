import { View, Text } from 'react-native'
import React from 'react'
import useNotificationStyle from './useNotificationStyle'
import { Notification } from '../../../hooks/index.type'

const NotificationCard = ({data}:{data:Notification}) => {

    const { styles } = useNotificationStyle()

    return (
      <View style={styles.cardContainer}>
        <View style={styles.cardIconContainer}>
          <View style={styles.cardIcon}>
            <Text style={styles.cardIconText}>{data.message[0]}.</Text>
          </View>
        </View>
        <View style={styles.notificationTextContainer}>
          <Text style={styles.notificationText}>{data.message}</Text>
        </View>
      </View>
    )
}

export default NotificationCard
import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useNotificationStyle from './useNotificationStyle'
import { useGetNotifications } from '../../../hooks'
import { scale } from '../../../theme/scale'
import NotificationCard from './NotificationCard'
import { NotificationGroup } from '../../../hooks/index.type'

const NotificationList = ({notification}:{notification:NotificationGroup}) => {

    const { styles } = useNotificationStyle()
    const { notifications, isNotificationsLoading, getNotifications } = useGetNotifications()

    return (
        <FlatList
            data={notifications}
            keyExtractor={(_,index)=>index.toString()}
            renderItem={({item})=>{
              return(
                <View style={{marginTop:scale(10)}}>
                  <Text style={styles.cardDateText}>{item.date}</Text>
                  { item.notifications.map(notification =><NotificationCard data={notification}/>) }
                </View>
    
              )
            }}
        />
    )
}

export default NotificationList
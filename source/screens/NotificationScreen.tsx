import { View, Text, SectionList, FlatList } from 'react-native'
import React, { useCallback } from 'react'
import { Content, CustomizableSkeleton } from '../components/common'
import { NotificationCard, SkeletonList, useNotificationStyle } from '../components/pages/Notification'
import { useGetNotifications } from '../hooks'
import { scale } from '../theme/scale'
import { useFocusEffect } from '@react-navigation/native'
import { SCREEN_HEIGHT } from '../theme/layout'

const NotificationScreen = () => {

  const { styles } = useNotificationStyle()
  const { notifications, isNotificationsLoading, getNotifications } = useGetNotifications()


  return (
    <Content
      headerText='Notifications'
    >
      <View style={{height:SCREEN_HEIGHT}}>
        {
          !isNotificationsLoading ? (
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
          ) : (
            <SkeletonList/>
          )
        }
      </View>
    </Content>
  )
}

export default NotificationScreen
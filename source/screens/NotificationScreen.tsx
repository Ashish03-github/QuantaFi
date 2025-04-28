import { View, Text, SectionList, FlatList } from 'react-native'
import React, { useCallback } from 'react'
import { Content, CustomizableSkeleton } from '../components/common'
import { NotificationCard, SkeletonList, useNotificationStyle } from '../components/pages/Notification'
import { useGetNotifications } from '../hooks'
import { scale } from '../theme/scale'
import { useFocusEffect } from '@react-navigation/native'
import NotificationList from '../components/pages/Notification/NotificationList'

const NotificationScreen = () => {

  const { styles } = useNotificationStyle()
  const { notifications, isNotificationsLoading, getNotifications } = useGetNotifications()


  return (
    <Content
      headerText='Notifications'
    >

      {
        !isNotificationsLoading ? (
          <NotificationList notification={notifications} />
        ) : (
          <SkeletonList/>
        )
      }
    </Content>
  )
}

export default NotificationScreen
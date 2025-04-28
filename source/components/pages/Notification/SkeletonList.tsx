import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { CustomizableSkeleton } from '../../common'
import { useGetNotifications } from '../../../hooks'
import useNotificationStyle from './useNotificationStyle'
import { scale } from '../../../theme/scale'

const SkeletonList = () => {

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
                { item.notifications.map(notification =>(
                    <CustomizableSkeleton 
                    borderRadius={20} 
                    card={1} 
                    cardHeight={75} 
                    style={{marginTop:scale(8)}}
                    />
                ))}
                </View>
            )
            }}
        />
    )
}

export default SkeletonList
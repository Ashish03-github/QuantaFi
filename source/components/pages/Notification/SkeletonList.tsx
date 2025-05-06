import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { CustomizableSkeleton } from '../../common'
import { useGetNotifications } from '../../../hooks'
import useNotificationStyle from './useNotificationStyle'
import { scale } from '../../../theme/scale'

const SkeletonList = () => {

    const { styles } = useNotificationStyle()
    let dummydata = [
        {
          "date": "28 April 2025",
          "notifications": [
            {
              "_id": "680f5e8860e0264c7a4da061",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 100% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-04-28T10:55:04.446Z",
              "__v": 0
            },
            {
              "_id": "680f5e8860e0264c7a4da059",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 80% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-04-28T10:55:04.446Z",
              "__v": 0
            },
            {
              "_id": "680f5e8860e0264c7a4da058",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 52% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-04-28T10:55:04.446Z",
              "__v": 0
            },
          ]
        },
        {
          "date": "28 March 2025",
          "notifications": [
            {
              "_id": "680f5e8860e0264c7a4da099",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 52% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-03-28T10:55:04.446Z",
              "__v": 0
            },
            {
              "_id": "680f5e8860e0264c7a4da061",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 100% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-04-28T10:55:04.446Z",
              "__v": 0
            }
          ]
        },
        {
          "date": "28 March 2025",
          "notifications": [
            {
              "_id": "680f5e8860e0264c7a4da099",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 52% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-03-28T10:55:04.446Z",
              "__v": 0
            },
            {
              "_id": "680f5e8860e0264c7a4da061",
              "userId": "67add52807c66cd21824b42c",
              "message": "Milestone Reached\nYou've saved 100% of your goal!",
              "type": "savingsGoal",
              "read": false,
              "createdAt": "2025-04-28T10:55:04.446Z",
              "__v": 0
            }
          ]
        }
    ]

    return (
        <FlatList
            data={dummydata}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_,index)=>index.toString()}
            renderItem={({item,index})=>{
            return(
                <View style={{marginTop:scale(10)}}>
                    <Text style={styles.cardDateText}>{item.date}</Text>
                    {item.notifications.map((notification, i) => (
                      <CustomizableSkeleton key={`${item.date}-${i}`} card={1} cardHeight={75} borderRadius={20} style={{marginTop:scale(8)}} />
                    ))}
                </View>
            )
            }}
        />
    )
}

export default SkeletonList
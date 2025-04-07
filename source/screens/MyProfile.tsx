import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import { SCREEN_HEIGHT } from '../theme/layout'
import { useProfileStyle } from '../components/pages/Profile'

const MyProfile = () => {

    const { styles } =  useProfileStyle()
    
    return (
        <Content
            headerText='Profile & Settings'
        >
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ height:SCREEN_HEIGHT - 200}}
            >

                <View style={styles.userDetailsContainer}>
                    
                </View>

                <View style={styles.profileServicesDetailsContainer}>

                </View>

            </ScrollView>
        </Content>
    )
}

export default MyProfile
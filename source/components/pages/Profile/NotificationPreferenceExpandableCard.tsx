import { View, Text } from 'react-native'
import React from 'react'
import ExpandableCard from '../../common/ExpandableCard'
import { BellIcon } from '../../../../assets/icons'
import useProfileStyle from './useProfileStyle'
import SwitchToggle from 'react-native-switch-toggle'
import { scale } from '../../../theme/scale'
import { useGetProfileInfo, useUpdateNotificationPreference } from '../../../hooks'

interface INotificationPreferenceExpandableCard {
    // notificationPref:string[],
    // setNotificationPref: React.Dispatch<React.SetStateAction<string[]>>,
    // updateNotificationPreferenceFun:() => Promise<void>
}
const NotificationPreferenceExpandableCard = ({
    // notificationPref,
    // setNotificationPref,
    // updateNotificationPreferenceFun
}:INotificationPreferenceExpandableCard) => {

    const { styles } = useProfileStyle()
    const { profileInfo } = useGetProfileInfo()
    const [ notificationPref, setNotificationPref ] = React.useState<string[]>(profileInfo?.notificationMethods)
    const { updateNotificationPreference } = useUpdateNotificationPreference()

    React.useEffect(() => {
        if (profileInfo?.notificationMethods) {
            setNotificationPref(profileInfo.notificationMethods);
        }
    }, [profileInfo]);

    const toggleNotificationType = async (type:"email" | "push") =>{
        if(!Array.isArray(notificationPref)) return

        let updatedPref: string[] = []; 

        if(notificationPref.includes(type)){
            updatedPref = notificationPref.filter(method => method!==type)
        } else {
            updatedPref = [...notificationPref, type]
        }
        setNotificationPref(updatedPref)
        let payload = { "notificationMethods": updatedPref }
        await updateNotificationPreference(payload)

    }

    return (
        <ExpandableCard 
            header={"Notification Preferences"} 
            leftIcon={<BellIcon width={19} height={19}/>}
        >
            <View style={styles.notificationContainer}>
                <View style={styles.notificationItemContainer}>
                    <Text style={styles.notificationPreferenceHeadingText}>Email notifications</Text>
                    <Text style={styles.notificationPreferenceBodyText}>Ut enim ad minima veniam, quis nostrum {"\n"}exercitationem</Text>
                </View>
                <View style={styles.toogleButtonContainer}>
                    <SwitchToggle
                        switchOn={Array.isArray(notificationPref) && notificationPref.includes('email')}
                        onPress={() =>toggleNotificationType("email")}
                        circleColorOff='#002C38'
                        circleColorOn='#002C38'
                        backgroundColorOn='#88E1FA'
                        backgroundColorOff='#6C6C6C'
                        containerStyle={{
                            width: 33,
                            height: 20,
                            borderRadius: 25,
                            padding: Array.isArray(notificationPref) && notificationPref.includes('email') ? 5: 0,
                        }}
                        circleStyle={styles.toggleButtonCircle}
                    />
                </View>
            </View>

            <View style={[ styles.notificationContainer, {marginTop:scale(10)} ]}>
                <View style={styles.notificationItemContainer}>
                    <Text style={styles.notificationPreferenceHeadingText}>Push notifications</Text>
                    <Text style={styles.notificationPreferenceBodyText}>Ut enim ad minima veniam, quis nostrum {"\n"}exercitationem</Text>
                </View>
                <View style={styles.toogleButtonContainer}>
                    <SwitchToggle
                        circleColorOff='#002C38'
                        circleColorOn='#002C38'
                        backgroundColorOn='#88E1FA'
                        backgroundColorOff='#6C6C6C'
                        circleStyle={styles.toggleButtonCircle}
                        onPress={() =>toggleNotificationType('push')}
                        containerStyle={{
                            width: 33,
                            height: 20,
                            borderRadius: 25,
                            padding: Array.isArray(notificationPref) && notificationPref.includes('push') ? 5: 0,
                        }}
                        switchOn={ Array.isArray(notificationPref) && notificationPref.includes('push')}
                    />
                </View>
            </View>
        </ExpandableCard>
    )
}

export default NotificationPreferenceExpandableCard
import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useProfileStyle from './useProfileStyle'
import { UserIcon } from '../../../../assets/icons'
import { useGetProfileInfo } from '../../../hooks'
import { btnOpacity } from '../../../theme/variables'
import UserDetailsCardSkeleton from './UserDetailsCardSkeleton'


interface IUserDetailsCard {
    loading:boolean,
    setCurrentBottomSheet:React.Dispatch<React.SetStateAction<"" | "edit" | "logout" | "delete" | "calendar">>
    setState: React.Dispatch<React.SetStateAction<any>>; 
}
const UserDetailsCard = ({
    loading,
    setState,
    setCurrentBottomSheet
}:IUserDetailsCard) => {

    const { styles } = useProfileStyle()

    // hooks
    const { profileInfo, getProfileInfo, isProfileLoading } = useGetProfileInfo()

    React.useEffect(()=>{
        getProfileInfo()
    },[loading,isProfileLoading])

    return (
        <>
         {!loading || !isProfileLoading  ?(
            <View style={styles.userDetailsContainer}>

                <View style={styles.userIconContainer}>
                    <UserIcon height={44} color='#88E1FA' />
                </View>
 
                <Text style={styles.usernameText}>{`${profileInfo?.firstName} ${profileInfo?.lastName}`}</Text>
                <Text style={styles.emailText}>{profileInfo?.email}</Text>
                <Text style={styles.emailText}>{profileInfo?.phoneNumber}</Text>
 
                <TouchableOpacity
                    style={styles.editButton}
                    activeOpacity={btnOpacity}
                    onPress={() => {
                        if (profileInfo) {
                          setState({
                            fname: { value: profileInfo.firstName || '', error: '' },
                            lname: { value: profileInfo.lastName || '', error: '' },
                            phone: { value: profileInfo.phoneNumber || '', error: '' },
                        });
                        }
                        setCurrentBottomSheet('edit');
                    }}
                >
                    <Text style={styles.editButtonText}>Edit Profile</Text> 
                </TouchableOpacity>
            </View>
         ) : <UserDetailsCardSkeleton />}
        </>
       
    )
}

export default UserDetailsCard
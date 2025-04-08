import React, { useEffect } from 'react'
import { 
    View, 
    Text, 
    ScrollView, 
    TouchableOpacity,
    Switch
} from 'react-native'
import { 
    BellIcon, 
    DropdownIcon, 
    LockIcon, 
    LogoutIcon, 
    UserIcon 
} from '../../assets/icons'
import { 
    Button, 
    Content, 
    CustomDateRange,
    InputBox
} from '../components/common'
import { SCREEN_HEIGHT } from '../theme/layout'
import { useProfileStyle } from '../components/pages/Profile'
import { btnOpacity } from '../theme/variables'
import ExpandableCard from '../components/common/ExpandableCard'
import { scale } from '../theme/scale'
import SwitchToggle from "react-native-switch-toggle"
import { useGetProfileInfo, useTheme } from '../hooks'
import { SavePersonalInfo } from '../components/pages/Home'
import Calander from '../../assets/icons/Calander'
import DropdownComponent from '../components/common/Dropdown'
import SingleDatePicker from '../components/common/SingleDatePicker'
import { validateEditProfileForm } from '../utils/validations'
import useUpdateNotificationPreference from '../hooks/useUpdateNotificationPreference'

const MyProfile = () => {

    const { styles } =  useProfileStyle()
     const {Colors, Layout} = useTheme();

    // hooks
    const { profileInfo } = useGetProfileInfo()
    console.log(profileInfo)
    const { updateNotificationPreference } = useUpdateNotificationPreference()
    
    // state
    const [ notificationPref, setNotificationPref ] = React.useState<string[]>(profileInfo?.notificationMethods || [''])
    const [isFormValid, setIsFormValid] = React.useState(true)

    const initialState = {
        fname: {value: '', error: ''},
        lname: {value: '', error: ''},
        phone: {value: '', error: ''},
        dob:{value:'',error:''}
    }

    const [state, setState] = React.useState({
        fname: {value: '', error: ''},
        lname: {value: '', error: ''},
        phone: {value: '', error: ''},
        dob:{value:'',error:''}
    });

    const [ currentButtomSheet, setCurrentBottomSheet ] = React.useState<
    'edit'| 'logout' | 'delete'| 'calendar' |''>('')


    // 
    useEffect(()=>{
        
    },[profileInfo?.notificationMethods])


    // function
    const handleSubmitProfileDetails = () =>{
        // setCurrentBottomSheet('')
        let { isValid,newState } = validateEditProfileForm(state)
        setIsFormValid(isValid)
        setState(newState)
    }

    const updateNotificationPreferenceFun = async () =>{
        await updateNotificationPreference(notificationPref)
    }

    const bottomSheet = () =>{
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: 500,
            handleClose: () => {},
        }

        switch(currentButtomSheet){
            case "edit" :
                returnValue.text = "Edit your profile details"
                // returnValue.handleClose = () => setCurrentBottomSheet('')
                returnValue.content = (
                    <View style={{alignItems:"center"}}>
                        <InputBox 
                            label='First name'
                            placeholder='Enter first name'
                            value={state.fname.value}
                            error={state.fname.error}
                            onChangeText={text =>{
                                setState(preVal =>({
                                    ...preVal,
                                    fname:{value:text, error:''}
                                }))
                            }}
                            subContainerStyle={styles.editDetailsInputFieldContainer}
                            icon={
                                <UserIcon
                                    color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
                                />
                            }
                        />

                        <InputBox 
                            label='Last name'
                            placeholder='Enter last name'
                            value={state.lname.value}
                            error={state.lname.error}
                            onChangeText={text =>{
                                setState(preVal =>({
                                    ...preVal,
                                    lname:{value:text, error:''}
                                }))
                            }}
                            subContainerStyle={styles.editDetailsInputFieldContainer}
                            icon={
                                <UserIcon
                                    color={state.lname.error ? Colors.lightRed : Colors.primaryColor}
                                />
                            }
                        />

                        <DropdownComponent
                            data={[]}
                            value={state.dob.value}
                            error={state.dob.error}
                            label="Due Date"
                            placeholder={
                                state.dob.value ? state.dob.value : 'Select due date'
                            }
                            onChange={() => {}}
                            onFocus={() => setCurrentBottomSheet('calendar')}
                            selectedTextStyle={
                                state.dob.error
                                ? {...styles.placeholderTextStyle, color: Colors.lightRed}
                                : styles.placeholderTextStyle
                            }
                            dropDownStyle={[styles.dropdownItemContainerStyle]}
                            placeholderTextStyle={styles.placeholderTextStyle}
                            containerStyle={styles.containerStyle}
                            style={styles.subContainerStyle}
                            isSpecialDropdown={true}
                            renderRightIcon={() => <DropdownIcon width={14} height={14} />}
                            errorTextStyle={styles.errorText}
                            renderCustomRightIcon={<Calander color={state.lname.error ? Colors.lightRed : Colors.primaryColor} />}
                        />


                        <View style={styles.saveProfileDetailsButtonsContainer}>
                            <Button 
                                label='Save'
                                withGradient={false}
                                onPress={handleSubmitProfileDetails}
                                textStyle={{color:Colors.backgroundColor}}
                                style={styles.saveProfileDetailsButton}
                            />

                            <TouchableOpacity 
                                style={{alignSelf:"center"}} 
                                onPress={()=>{
                                    setIsFormValid(true)
                                    setState(initialState)
                                    setCurrentBottomSheet('')
                                }}  
                                activeOpacity={btnOpacity}
                            >
                                <Text style={styles.cancelDeleteText}>Cancel</Text>
                            </TouchableOpacity>

                        </View>
                    </View>
                )
                returnValue.contentHeight = isFormValid ? 450 : 550
                break;
            case 'delete' :
                returnValue.text = "Edit your profile details"
                // returnValue.handleClose = () => setCurrentBottomSheet('')
                returnValue.content = (
                    <View>
                        <InputBox label='full name' />
                        <InputBox label='last name' />
                        <InputBox label='date of birth' />
                    </View>
                )
                returnValue.contentHeight = 400
                break;
            case 'logout' :
                returnValue.text = "Edit your profile details"
                // returnValue.handleClose = () => setCurrentBottomSheet('')
                returnValue.content = (
                    <View>

                    </View>
                )
                returnValue.contentHeight = 400
                break;
            case 'calendar':
                returnValue.text = 'Select bill due date:';
                returnValue.handleClose = () => setCurrentBottomSheet('edit');
                returnValue.content = (
                    <SingleDatePicker
                        minDate={Date.now()}
                        allowRangeSelection={false}
                        handleSubmit={date => {
                            setState(preVal => ({
                            ...preVal,
                            dob: {value: date, error: ''},
                            }));
                            setCurrentBottomSheet('edit');
                        }}
                    />
                );
                returnValue.contentHeight = 500;
                break;
            default :
                returnValue.text = 'Default';
                break
        }

        return returnValue
    }

   
    
    return (
        <Content
            headerText='Profile & Settings'
            showBottomSheet={currentButtomSheet !== ''}
            bottomSheetTitle={bottomSheet().text}
            bottomSheetHeight={bottomSheet().contentHeight}
            bottomSheetContent={bottomSheet().content}
            onCloseBottomSheet={bottomSheet().handleClose}
        >
            <View
                style={{ height:SCREEN_HEIGHT - scale(185)}}
            >

                <View style={styles.userDetailsContainer}>
                    <View style={styles.userIconContainer}>
                        <UserIcon height={44} color='#88E1FA' />
                    </View>
                    <Text style={styles.usernameText}>{profileInfo?.firstName}</Text>
                    <Text style={styles.emailText}>{profileInfo?.email}</Text>
                    <Text style={styles.emailText}>{profileInfo?.phoneNumber}</Text>

                    <TouchableOpacity
                        style={styles.editButton}
                        activeOpacity={btnOpacity}
                        onPress={()=>setCurrentBottomSheet('edit')}
                    >
                       <Text style={styles.editButtonText}>Edit Profile</Text> 
                    </TouchableOpacity>
                </View>

                <View style={styles.profileServicesDetailsContainer}>

                    <ExpandableCard header={"Notification Preferences"} leftIcon={<BellIcon width={19} height={19}/>}>

                        <View style={styles.notificationContainer}>
                           <View style={styles.notificationItemContainer}>
                                <Text style={styles.notificationPreferenceHeadingText}>Email notifications</Text>
                                <Text style={styles.notificationPreferenceBodyText}>Ut enim ad minima veniam, quis nostrum {"\n"}exercitationem</Text>
                           </View>
                           <View style={styles.toogleButtonContainer}>
                                <SwitchToggle
                                    switchOn={notificationPref.includes('email')}
                                    onPress={() =>{
                                            setNotificationPref(preVal => {
                                            if (preVal.includes('email')) {
                                                    return preVal.filter(type=> type!== 'email')
                                                } else {
                                                    return [...preVal, 'email']
                                            }
                                            })
                                            updateNotificationPreferenceFun()
                                        }
                                    }
                                    circleColorOff='#002C38'
                                    circleColorOn='#002C38'
                                    backgroundColorOn='#88E1FA'
                                    backgroundColorOff='#6C6C6C'
                                    containerStyle={{
                                        width: 33,
                                        height: 20,
                                        borderRadius: 25,
                                        padding: notificationPref.includes('email') ? 5: 0,
                                    }}
                                    circleStyle={styles.toggleButtonCircle}
                                />
                            </View>
                        </View>

                        <View style={[
                            styles.notificationContainer,
                            {marginTop:scale(10)}
                        ]}>
                           <View style={styles.notificationItemContainer}>
                                <Text style={styles.notificationPreferenceHeadingText}>Push notifications</Text>
                                <Text style={styles.notificationPreferenceBodyText}>Ut enim ad minima veniam, quis nostrum {"\n"}exercitationem</Text>
                           </View>
                           <View style={styles.toogleButtonContainer}>
                                <SwitchToggle
                                    switchOn={notificationPref.includes('push')}
                                    onPress={() =>{
                                            setNotificationPref(preVal =>{
                                            if (preVal.includes('push')) {
                                                return preVal.filter(type=> type!=='push')
                                            }else{
                                                return [...preVal,'push']
                                            }
                                            })
                                            updateNotificationPreferenceFun()
                                        }
                                    }
                                    circleColorOff='#002C38'
                                    circleColorOn='#002C38'
                                    backgroundColorOn='#88E1FA'
                                    backgroundColorOff='#6C6C6C'
                                    containerStyle={{
                                        width: 33,
                                        height: 20,
                                        borderRadius: 25,
                                        padding: notificationPref.includes('push') ? 5: 0,
                                    }}
                                    circleStyle={styles.toggleButtonCircle}
                                />
                            </View>
                        </View>
                    </ExpandableCard>

                    <ExpandableCard
                        header={"Change Password"}
                        leftIcon={<LockIcon color='white' width={19} height={19}/>}
                    >
                            <Text>Amount: $200</Text>
                            <Text>Date: April 5, 2025</Text>
                            <Text>Status: Unpaid</Text>
                    </ExpandableCard>

                    <ExpandableCard
                        header={"Logout"}
                        leftIcon={<LogoutIcon color='white' width={19} height={19}/>}
                    >
                        <Text>Amount: $200</Text>
                        <Text>Date: April 5, 2025</Text>
                        <Text>Status: Unpaid</Text>
                    </ExpandableCard>

                    <ExpandableCard
                        header={"Delete my account"}
                        leftIcon={<UserIcon color='white' height={19}/>}
                        cardColor={"#FFAA9B"}
                    >
                        <View>
                            <Text>Amount: $200</Text>
                            <Text>Date: April 5, 2025</Text>
                            <Text>Status: Unpaid</Text>
                        </View>
                    </ExpandableCard>
                </View>

            </View>
        </Content>
    )
}

export default MyProfile
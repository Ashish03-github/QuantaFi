import React from 'react'
import { View, ScrollView } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { scale } from '../theme/scale'
import { Content } from '../components/common'
import ExpandableCard from '../components/common/ExpandableCard'
import { LogoutIcon, UserIcon} from '../../assets/icons'
import SingleDatePicker from '../components/common/SingleDatePicker'
import { useDeleteMyAccount, useGetProfileInfo, useSaveProfileInfo, useTheme } from '../hooks'
import useUpdateNotificationPreference from '../hooks/useUpdateNotificationPreference'
import { checkAndValidatePassword, validateEditProfileForm } from '../utils/validations'
import { Deletesheet, Logoutsheet, ServiceSectionSkeleton, UpdateUserInfo, useProfileStyle, UserDetailsCard } from '../components/pages/Profile'
import NotificationPreferenceExpandableCard from '../components/pages/Profile/NotificationPreferenceExpandableCard'
import { useDispatch } from 'react-redux'
import ChangePasswordExpandableCard from '../components/pages/Profile/ChangePasswordExpandableCard'
import { logoutUser } from '../redux/reducers/login/index.action';
import { SCREEN_HEIGHT } from '../theme/layout';
import useUpdatePassword from '../hooks/useUpdatePassword';

const MyProfile = () => {

    const {Colors, Layout} = useTheme();
    const { styles } =  useProfileStyle()

    // hooks
    const { updatePassword } = useUpdatePassword()
    const { deleteMyAccount, isDeletingInProgress } = useDeleteMyAccount()
    const { saveProfileInfo, saveProfileLoading } = useSaveProfileInfo()
    const { profileInfo,isProfileLoading, getProfileInfo } = useGetProfileInfo()

    // state
    const dispatch = useDispatch()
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

    const [password, setPassword] = React.useState({
        current_pass: { value:'', error:''},
        new_pass: { value:'', error:''}
    })

    const [ currentButtomSheet, setCurrentBottomSheet ] = React.useState<
    'edit'| 'logout' | 'delete'| 'calendar' |''>('')


    // function

    React.useEffect(()=>{
        getProfileInfo()
    },[saveProfileLoading])
    
    const handleSubmitProfileDetails = async () =>{
        let { isValid,newState } = validateEditProfileForm(state)
        setIsFormValid(isValid)
        setState(newState)
        if(isValid){
            let payload = {
                firstName: state.fname.value,
                lastName:state.lname.value,
                dob:state.dob.value,
            }
            let { response } = await saveProfileInfo(payload)
            if(response?.success){
                setState(initialState)
                setCurrentBottomSheet('')
            }
        }
    }

    const updateUserPassword = async () =>{
        const { isValid, newState} = checkAndValidatePassword(password)
        setPassword(newState)
        if(isValid){
            let payload = {
                currentPassword:password.current_pass.value,
                newPassword:password.new_pass.value
            }
            let { isPasswordChanged } = await updatePassword(payload)
            if(isPasswordChanged) {
                dispatch(logoutUser())
            }
        }
    } 

    const handleDeleteAccountPress = async () =>{
        let { isDeleted } =  await deleteMyAccount()
        if(isDeleted){
            dispatch(logoutUser())
        }
    }

    // UI
    const bottomSheet = () =>{
        let returnValue = {
            text: '',
            content: <></>,
            contentHeight: 500,
            handleClose: () => { setCurrentBottomSheet('')},
        }

        switch(currentButtomSheet){
            case "edit" :
                returnValue.text = "Edit your profile details"
                returnValue.content = (
                    <UpdateUserInfo
                        state={state}
                        setState={setState}
                        initialState={initialState}
                        setIsFormValid={setIsFormValid}
                        setCurrentBottomSheet={setCurrentBottomSheet}
                        handleSubmitProfileDetails={handleSubmitProfileDetails}
                    />
                )
                returnValue.contentHeight = state.fname.error || state.lname.error || state.dob.error ? 550 : 450

                break;
            case 'delete' :
                returnValue.text = "Delete account from QuantaFi?"
                returnValue.content = (
                    <Deletesheet
                        setState={setState}
                        initialState={initialState}
                        onPress={handleDeleteAccountPress}
                        setIsFormValid={setIsFormValid}
                        setCurrentBottomSheet={setCurrentBottomSheet}
                    />
                )
                returnValue.contentHeight = scale(210)
                break;
            case 'logout' :
                returnValue.text = "Log out from QuantaFi?"
                returnValue.content = (
                    <Logoutsheet 
                        setState={setState}
                        initialState={initialState}
                        setIsFormValid={setIsFormValid}
                        setCurrentBottomSheet={setCurrentBottomSheet}
                    />
                )
                returnValue.contentHeight = scale(167)
                break;
            case 'calendar':
                returnValue.text = 'Select date of birth';
                returnValue.handleClose = () => setCurrentBottomSheet('edit');
                returnValue.content = (
                    <SingleDatePicker
                        maxDate={Date.now()}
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
            <ScrollView showsVerticalScrollIndicator={false} style={{height:SCREEN_HEIGHT - 180}} >

                <UserDetailsCard 
                    setCurrentBottomSheet={setCurrentBottomSheet} 
                    loading={ isProfileLoading || saveProfileLoading } 
                />

                {
                   !isProfileLoading ? (
                    <View style={styles.profileServicesDetailsContainer}>
                        <NotificationPreferenceExpandableCard />

                        <ChangePasswordExpandableCard
                            password={password}
                            setPassword={setPassword}
                            onPress={updateUserPassword}
                        />

                        <ExpandableCard
                            header={"Logout"}
                            isExpandable={false}
                            onPress={()=> setCurrentBottomSheet('logout')}
                            leftIcon={<LogoutIcon color='white' width={19} height={19}/>}
                        />

                        <ExpandableCard
                            isExpandable={false}
                            headerColor={Colors.black}
                            cardColor={Colors.lightRed}
                            header={"Delete my account"}
                            onPress={()=> setCurrentBottomSheet('delete')}
                            leftIcon={<UserIcon color={Colors.black} height={19} />}
                        />    
                    </View>
                   ) : <ServiceSectionSkeleton/>
                }
                

            </ScrollView>
        </Content>
    )
}

export default MyProfile
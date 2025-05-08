import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { useTheme } from '../../../hooks'
import useProfileStyle from './useProfileStyle'
import { Button, InputBox } from '../../common'
import DropdownComponent from '../../common/Dropdown'
import { btnOpacity } from '../../../theme/variables'
import Calander from '../../../../assets/icons/Calander'
import { DropdownIcon, UserIcon } from '../../../../assets/icons'

interface IUpdateUserInfo {
    state:any,
    setState:any,
    initialState:any,
    setIsFormValid:any,
    setCurrentBottomSheet:any,
    handleSubmitProfileDetails:any,
}
const UpdateUserInfo = ({
    state,
    setState,
    initialState,
    setIsFormValid,
    setCurrentBottomSheet,
    handleSubmitProfileDetails
}:IUpdateUserInfo) => {

    const { Colors } = useTheme()
    const { styles } = useProfileStyle()

    return (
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

            {/* <DropdownComponent
                data={[]}
                label="Date of Birth"
                onChange={() => {}}
                value={state.dob.value}
                error={state.dob.error}
                isSpecialDropdown={true}
                style={styles.subContainerStyle}
                errorTextStyle={styles.errorText}
                containerStyle={styles.containerStyle}
                onFocus={() => setCurrentBottomSheet('calendar')}
                dropDownStyle={[styles.dropdownItemContainerStyle]}
                placeholderTextStyle={styles.placeholderTextStyle}
                renderRightIcon={ () => <DropdownIcon width={14} height={14} /> }
                placeholder={ state.dob.value ? state.dob.value : 'Select date of birth' }
                renderCustomRightIcon={ <Calander color={state.lname.error ? Colors.lightRed : Colors.primaryColor} /> }
                selectedTextStyle={ state.dob.error ? {...styles.placeholderTextStyle, color: Colors.lightRed} : styles.placeholderTextStyle
                }
            /> */}

                <InputBox
                label='Phone Number'
                placeholder='Enter phone number'
                value={state.phone.value}
                error={state.phone.error}
                onChangeText={text => {
                    setState(preVal => ({
                    ...preVal,
                    phone: { value: text, error: '' },
                    }));
                }}
                subContainerStyle={styles.editDetailsInputFieldContainer}
                icon={
                    <UserIcon
                    color={state.phone.error ? Colors.lightRed : Colors.primaryColor}
                    />
                }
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
                    activeOpacity={btnOpacity}
                    onPress={()=>{
                        setIsFormValid(true)
                        setState(initialState)
                        setCurrentBottomSheet('')
                    }}  
                >
                    <Text style={styles.cancelDeleteText}>Cancel</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default UpdateUserInfo
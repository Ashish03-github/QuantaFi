import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Button } from '../../common'
import { useTheme } from '../../../hooks'
import useProfileStyle from './useProfileStyle'
import { scale } from '../../../theme/scale'
import { btnOpacity } from '../../../theme/variables'
import { useDispatch } from 'react-redux'
import { logoutUser } from '../../../redux/reducers/login/index.action'


interface ILogoutsheet {
    setState:any
    initialState:any
    setIsFormValid:React.Dispatch<React.SetStateAction<boolean>>,
    setCurrentBottomSheet :React.Dispatch<React.SetStateAction<"" | "delete" | "logout" | "edit" | "calendar">>
}
const Logoutsheet = ({
    setState,
    initialState,
    setIsFormValid,
    setCurrentBottomSheet
}:ILogoutsheet) => {

    const { Colors } = useTheme()
    const { styles } = useProfileStyle()

    const dispatch = useDispatch()

    return (
        <View style={styles.saveProfileDetailsButtonsContainer}>
            <Button
                label='Yes, log me out!'
                withGradient={false}
                onPress={()=> {
                    dispatch(logoutUser())
                    setCurrentBottomSheet('')
                }}
                textStyle={{color:Colors.backgroundColor}}
                style={{
                    width:scale(177),
                    borderRadius:100,
                    paddingVertical:scale(10),
                    paddingHorizontal:scale(10),
                    backgroundColor:Colors.primaryColor,
                }}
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
    )
}

export default Logoutsheet
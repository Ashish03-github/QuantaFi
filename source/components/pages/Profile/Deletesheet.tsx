import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useProfileStyle from './useProfileStyle'
import { Button } from '../../common'
import { useTheme } from '../../../hooks'
import { scale } from '../../../theme/scale'
import { btnOpacity } from '../../../theme/variables'


interface IDeletesheet {
    setState:any
    initialState:any
    onPress:()=>void
    setIsFormValid:React.Dispatch<React.SetStateAction<boolean>>,
    setCurrentBottomSheet :React.Dispatch<React.SetStateAction<"" | "delete" | "logout" | "edit" | "calendar">>
}
const Deletesheet = ({
    setState,
    initialState,
    onPress,
    setIsFormValid,
    setCurrentBottomSheet
}:IDeletesheet) => {

    const { Colors } = useTheme()
    const { styles } = useProfileStyle()

    return (
        <View>
            <Text style={styles.deleteWaringText}>You will permanently loose all your data.</Text>
            <Text style={styles.deleteWaringText}>After this, there is no turning back.</Text>
            
            <View style={styles.saveProfileDetailsButtonsContainer}>
                <Button
                    label='Confirm Deletion'
                    withGradient={false}
                    onPress={onPress}
                    textStyle={{color:Colors.backgroundColor}}
                    style={{
                        width:scale(177),
                        borderRadius:100,
                        paddingVertical:scale(10),
                        paddingHorizontal:scale(10),
                        backgroundColor:Colors.lightRed,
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
        </View>
    )
}

export default Deletesheet
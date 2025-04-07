import { View, Text, StyleSheet } from 'react-native'
import React, { useCallback } from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { SCREEN_HEIGHT } from '../../../theme/layout'
import { scale } from '../../../theme/scale'

const useProfileStyle = () => {

    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(
        ()=> styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout]
    )

    return { styles }
}

const styleFn = (
    Colors:ThemeColors, 
    Fonts:ThemeFonts, 
    Layout:ThemeLayout
) => StyleSheet.create({

    // Main Screen
    container:{
        ...Layout.fill
    },
    userDetailsContainer:{
        height:SCREEN_HEIGHT * 0.3,
        ...Layout.colCenter
    },
    profileServicesDetailsContainer:{
        height:SCREEN_HEIGHT * 0.7,
        borderTopWidth:scale(1),
        borderTopColor:Colors.backgroundColor2,
        paddingTop:scale(10)
    }
})

export default useProfileStyle
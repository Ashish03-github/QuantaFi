import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import layout from '../../../theme/layout'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'

const useReportingStyle = () => {
  
    let { Colors, Fonts, Layout} = useTheme()
    const styles = React.useMemo(()=>(
        styleFn(Colors,Fonts,Layout)
    ),[Colors,Fonts,Layout])

    return { styles }
}


const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout:ThemeLayout
) => StyleSheet.create({

    button: {
        paddingVertical: 3,
        paddingHorizontal: 15,
        borderWidth: 1,
    }
})

export default useReportingStyle
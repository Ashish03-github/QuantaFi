import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import layout from '../../../theme/layout'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale } from '../../../theme/scale'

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
    },
    actualVsProjectedChartHeadingText:{
        ...Fonts.font600,
        ...Fonts.sz15,
        color:Colors.white
    },
    dropdownAndIndicatorContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginTop:scale(8)
    },
    legendContainer:{
        flexDirection:"row",
        alignItems:"center"
    },
    legend:{
        width:11,
        height:12,
        borderRadius:5,
        backgroundColor:Colors.backgroundColor2,
        marginHorizontal:scale(5)
    },
    graphIndicatorText:{
        ...Fonts.font600,
        ...Fonts.sz10,
        color:Colors.white
    }
})

export default useReportingStyle
import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import layout, { SCREEN_WIDTH } from '../../../theme/layout'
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
    },
    reportSummaryContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginTop:scale(15)
    },
    summaryItemHeadingContainer:{
        height:30,
        justifyContent:"space-between",
        flexDirection:"row",
        marginTop:10,
        borderBottomWidth:1,
        borderBottomColor:Colors.backgroundColor2
    },
    summaryItemContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        height:scale(40),
        borderBottomWidth:1,
        borderBottomColor:Colors.backgroundColor2
    },
    summaryItemText:{
        ...Fonts.font500,
        ...Fonts.sz13,
        color:Colors.white
    },
    sumaryTableItem:{flex:0.3,justifyContent:"center"},


    barCharContainer:{
        width:SCREEN_WIDTH - scale(40), 
        height:175,
        marginTop:scale(5) 
    }
    

})

export default useReportingStyle
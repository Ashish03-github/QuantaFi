
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { useTheme } from '../../../hooks'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout'
import { scale } from '../../../theme/scale'

const useSavingStyle = () => {
    let {Colors, Fonts, Layout} = useTheme()
    const styles = React.useMemo(
        () => styleFn(Colors,Fonts,Layout),
        [Colors, Fonts, Layout]
    )
    
    return { styles }
}

export default useSavingStyle

const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout:ThemeLayout
) => StyleSheet.create({
    container:{
        height: SCREEN_HEIGHT - scale(185),
    },
    activeGoalsContainer:{
        ...Layout.fullWidth,
        height:scale(404),
        borderRadius:scale(20),
        backgroundColor:Colors.black,
        paddingVertical:scale(16),
        paddingHorizontal:scale(20)
    },
    activeAndAddGoalsContainer:{
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter
    },
    activeText:{
        ...Fonts.sz13,
        ...Fonts.font600,
        color:Colors.white,
    },
    addText:{
        ...Fonts.sz11,
        ...Fonts.font600,
        color:Colors.primaryColor,
        textDecorationLine:"underline"
    },
    activeGoalsCardContainer:{
        marginTop:scale(14)
    },
    goalCardContainer:{
        ...Layout.row,
        ...Layout.fullWidth,
        height:scale(72),
        borderRadius:scale(20),
        backgroundColor:Colors.backgroundColor
    },
    circularGraphContainer:{
        flex:0.22,
        ...Layout.colCenter
    },
    goalsDetailsContainer:{
        flex:0.78
    },
    goalsMessageContainer:{
        flex:0.4,
        ...Layout.justifyContentEnd
    },
    priceEditAndDeleteContainer:{
        flex:0.6,
        flexDirection:"row"
    },
    goalsMessageText:{
        ...Fonts.smallFontSize,
        ...Fonts.font500,
        color:Colors.textGrey
    },
    regularAmountText:{
        ...Fonts.sz20,
        ...Fonts.font600,
        color:Colors.white,
    },
    goalPriceContainer:{
        flex:0.55
    },
    editAndDeleteContainer:{
        flex:0.45,
        ...Layout.colCenter,
        ...Layout.row,
    },
    editButton:{
        width:scale(30),
        height:scale(18),
        ...Layout.colCenter,
        backgroundColor:Colors.primaryColor,
        borderRadius:scale(20),
        marginHorizontal:scale(3)
    },
    deleteButton:{
        width:scale(30),
        height:scale(18),
        ...Layout.colCenter,
        backgroundColor:Colors.lightRed,
        borderRadius:scale(20),
        marginHorizontal:scale(3)
    },
    goalHistoryContainer:{

    }
})
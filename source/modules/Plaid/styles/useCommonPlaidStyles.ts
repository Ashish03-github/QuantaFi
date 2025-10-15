import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useCommonPlaidStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    headingText: {
        ...Fonts.sz30,
        ...Fonts.font600,
        color: Colors.white,
    },
    subTextStyles: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.textGrey,
    },
    connectedAccountsText: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        marginTop: scale(16)
    },
    linkBankAccountText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        ...Fonts.textCenter,
        color: Colors.textGrey,
        marginVertical: scale(30),
    },
    sectionTitle: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(12),
    },
    modernSectionTitle: {
        ...Fonts.sz18,
        ...Fonts.font600,
        color: Colors.white,
        letterSpacing: 0.5,
    },
    divider: {
        height: scale(1),
        backgroundColor: Colors.backgroundColor,
        marginVertical: verticalScale(12),
    },
    dividerThick: {
        height: scale(2),
        backgroundColor: Colors.backgroundColor,
        marginVertical: verticalScale(16),
    },
    saveButtonStyle: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(100),
        marginTop: verticalScale(20),
    },
    saveButtonTextStyle: {
        ...Fonts.sz18,
        ...Fonts.font600,
    },
})

export default useCommonPlaidStyles


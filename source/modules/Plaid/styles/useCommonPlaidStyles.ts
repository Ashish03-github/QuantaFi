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
    securityBadgeContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'rgba(78, 210, 139, 0.1)',
        borderRadius: scale(20),
        padding: scale(12),
        marginTop: verticalScale(20),
    },
    subTextStyles: {
        ...Fonts.sz11,
        ...Fonts.font400,
        color: Colors.green,
        marginLeft: scale(8),
        textAlign: 'center',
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


import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useBankAccountsStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    headingText: {
        ...Fonts.sz30,
        ...Fonts.font600,
        color: Colors.white,
        // marginVertical: verticalScale(20)
    },
    subTextStyles: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.textGrey,
    },
    connectedAccountsText: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        marginTop: scale(24)
    },
    bankContainer: {
        width: '100%',
        ...Layout.row,
        height: scale(70),
        borderRadius: scale(20),
        backgroundColor: Colors.backgroundColor2,
        marginTop: scale(15),
    },
    bankNameText: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
    },
    bankTypeText: {
        ...Fonts.sz12,
        ...Fonts.font600,
        color: Colors.textGrey,
    },
    bankIconContainer: {
        flex: 0.2,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        // backgroundColor: 'red'
    },
    bankIcon: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(50),
        backgroundColor: Colors.backgroundColor,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter
    },
    bankDetailsContainer: {
        flex: 0.4,
        ...Layout.justifyContentCenter,
    },
    AccountAndAmountContainer: {
        flex: 0.4,
        // backgroundColor: 'red',
    },
    accountNumberContainer: {
        flex: 0.5,
        // backgroundColor: "red",
        ...Layout.justifyContentEnd,
        // ...Layout.alignItemsCenter,
        ...Layout.alignItemsEnd,
    },
    accountNumberText: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.white,
        textAlign: 'right',
        marginRight: scale(20)
    },
    amountContainer: {
        flex: 0.5,
        ...Layout.justifyContentStart,
        ...Layout.alignItemsEnd,
    },
    amountText: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        textAlign: 'right',
        marginRight: scale(20)
    },
    bankinAccountsContainer: {
        flex: 0.95,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter
    },
    backgroundBankAccount: {
        width: scale(130),
        height: scale(130),
        borderRadius: scale(130),
        backgroundColor: Colors.backgroundColor2,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter
    },
    linkBankAccountText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        ...Fonts.textCenter,
        color: Colors.textGrey,
        marginVertical: scale(30),
    },
    linkButtonContainer: {
        flex: 0.04,
        ...Layout.justifyContentEnd,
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
export default useBankAccountsStyles

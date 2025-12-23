import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout'

const useBankAccountCardStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    bankContainer: {
        width: '100%',
        ...Layout.row,
        height: scale(75),
        borderRadius: scale(20),
        borderWidth: 1,
        borderColor: Colors.backgroundColor2,
        backgroundColor: Colors.backgroundColor,
        marginTop: scale(15),
    },
    bankNameText: {
        ...Fonts.sz14,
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
        flex: 0.5,
        ...Layout.justifyContentCenter,
        //backgroundColor:"red"
    },
    AccountAndAmountContainer: {
        flex: 0.3,
    },
    accountNumberContainer: {
        flex: 0.5,
        ...Layout.justifyContentEnd,
        ...Layout.alignItemsEnd,
    },
    accountNumberText: {
        ...Fonts.sz8,
        ...Fonts.font400,
        color: Colors.white,
        textAlign: 'right',
    },
    amountContainer: {
        flex: 0.5,
        ...Layout.justifyContentStart,
        ...Layout.alignItemsEnd,
    },
    amountText: {
        ...Fonts.sz10,
        ...Fonts.font600,
        color: Colors.white,
        textAlign: 'right',
    },
    balanceText: {
        ...Fonts.sz12,
        ...Fonts.font600,
        marginTop: verticalScale(2),
    },
    reconnectButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        borderRadius: scale(20),
    },
    reconnectButtonText: {
        ...Fonts.sz8,
        ...Fonts.font600,
        color: Colors.white,
        marginLeft: scale(6),
    },
    syncIconButton: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        backgroundColor: 'rgba(136, 225, 250, 0.1)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginLeft: scale(8),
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
        borderWidth: 1,
        borderColor: Colors.primaryColor,
        backgroundColor: Colors.backgroundColor,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter
    },
    linkButtonContainer: {
        flex: 0.04,
        ...Layout.justifyContentEnd,
    },
    colorCodedCard: {
        borderLeftWidth: scale(4),
        borderRadius: scale(16),
        padding: scale(16),
        backgroundColor: Colors.backgroundColor2,
    },
})

export default useBankAccountCardStyles


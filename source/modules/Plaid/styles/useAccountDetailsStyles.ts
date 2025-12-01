import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout'

const useAccountDetailsStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}


const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    accountDetailsContainer: {
        flex: 1,
    },
    accountsListContainer: {
        backgroundColor: "black",
        borderRadius: scale(20),
        // marginHorizontal: scale(10),
        // paddingHorizontal: scale(12),
        height: SCREEN_HEIGHT * 0.45,
    },
    accountsHeaderContainer: {
        flexDirection: 'row',
    },
    accountsHeaderTextContainer: {
    },
    accountDetailsFlexRow: {
        flexDirection: 'row',
    },
    institutionContainer: {
        //width:SCREEN_WIDTH,
        height: scale(70),
        paddingHorizontal: scale(16),
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        //backgroundColor:'red'
    },
    institutionDetailsContainer: {
        flex: 1,
        ...Layout.row,
        marginLeft: scale(-14),
    },
    institutionSyncButton: {
        borderRadius: scale(8),
        overflow: 'hidden',
        marginLeft: scale(12),
    },
    institutionSyncGradient: {
        width: scale(36),
        height: scale(36),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    institutionNameContainer: {
        flex: 0.8,
        ...Layout.row,
        // ...Layout.justifyContentCenter
    },
    institutionNameText: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        // marginBottom: scale(-10),
    },
    institutionConnectionStatusText: {
        ...Fonts.sz10,
        ...Fonts.font600,
        color: Colors.white,
        // marginTop: scale(8)
    },
    lastSyncText: {
        ...Fonts.sz10,
        ...Fonts.font400,
        color: Colors.white,
        marginTop: scale(5)
    },
    institutionStatusContainer: {
        flex: 0.7,
        // flexDirection: 'row',
        //justifyContent: 'space-between',
        ...Layout.justifyContentCenter,
        // alignItems: 'center',
        // backgroundColor: "yellow"
    },
    institutionNameFlex: {
        maxWidth: '78%',
        marginRight: scale(10),
    },
    institutionStatusFlex: {
        flexShrink: 0,
    },
    accountDetailsActiveGreen: {
        marginTop: scale(5),
        color: Colors.green,
    },
    accountDetailsActiveRed: {
        color: Colors.lightRed,
    },
    accountDetailsBankDetailsFlex: {
        flex: 0.6,
    },
    accountDetailsAccountAmountFlex: {
        flex: 0.25,
    },
    accountContainer: {
        borderRadius: 20,
        padding: scale(16),
        height: scale(150),
        marginTop: scale(10),
        marginRight: scale(10),
        width: SCREEN_WIDTH * 0.33,
        backgroundColor: Colors.backgroundColor,
    },
    accountNameText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        color: Colors.white
    },
    subtypeText: {
        ...Fonts.sz14,
        ...Fonts.font500Italic,
        color: Colors.lighterGrey
    },
    maskAccountNumberText: {
        ...Fonts.sz15,
        ...Fonts.font500Italic,
        color: Colors.lightGrey
    },
    visibilityToggleButton: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        // backgroundColor: 'rgba(136, 225, 250, 0.1)',
        backgroundColor: 'red',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(8),
    },
    availableBalanceText: {
        ...Fonts.sz11,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginTop: verticalScale(2),
    },
    syncSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(20),
    },
    quickActionsSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(24),
    },
    actionButtonsContainer: {
        gap: scale(12),
    },
    actionButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        borderWidth: scale(1.5),
        marginBottom: verticalScale(10),
    },
    actionIconContainer: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(24),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
    },
    actionTextContainer: {
        flex: 1,
    },
    actionTitle: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(4),
    },
    actionSubtitle: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
    },
    accountsSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(24),
    },
    transactionsSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(24),
        marginBottom: verticalScale(20),
    },
    accountsListSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(20),
    },
    simpleHeader: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        marginBottom: verticalScale(12),
    },
    recentTransactionHeaderContainer: {
        ...Layout.row,
        ...Layout.center,
        ...Layout.justifyContentBetween,
        marginBottom: verticalScale(16),
    },
    simpleHeaderTitle: {
        ...Fonts.sz12,
        ...Fonts.font600,
        color: Colors.white,
    },
    simpleCountBadge: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(12),
        backgroundColor: 'rgba(136, 225, 250, 0.2)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    simpleCountText: {
        ...Fonts.sz12,
        ...Fonts.font600,
        color: Colors.primaryColor,
    },
    accountCardWrapper: {
        marginBottom: verticalScale(12),
    },
    accountCardMain: {
        backgroundColor: Colors.backgroundColor,
        borderRadius: scale(16),
        overflow: 'hidden',
        borderWidth: scale(1.5),
        borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    accountCardTop: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        padding: scale(14),
        paddingBottom: scale(10),
    },
    accountCardLeft: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        flex: 1,
    },
    accountIconCircle: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(24),
        backgroundColor: 'rgba(136, 225, 250, 0.15)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(14),
        borderWidth: scale(2),
        borderColor: Colors.primaryColor,
    },
    accountCardDetails: {
        flex: 1,
    },
    accountCardName: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(3),
    },
    accountCardType: {
        ...Fonts.sz13,
        ...Fonts.font400,
        color: Colors.textGrey,
    },
    accountBalanceRow: {
        ...Layout.row,
        backgroundColor: 'rgba(0, 88, 113, 0.4)',
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(16),
        borderTopWidth: scale(1),
        borderTopColor: 'rgba(136, 225, 250, 0.2)',
    },
    balanceItem: {
        flex: 1,
        ...Layout.alignItemsCenter,
    },
    balanceDivider: {
        width: scale(2),
        backgroundColor: 'rgba(136, 225, 250, 0.3)',
        marginHorizontal: scale(10),
        borderRadius: scale(1),
    },
    balanceItemLabel: {
        ...Fonts.sz10,
        ...Fonts.font600,
        color: Colors.primaryColor,
        letterSpacing: 0.8,
        marginBottom: verticalScale(5),
    },
    balanceItemValue: {
        ...Fonts.sz17,
        ...Fonts.font700,
        color: Colors.white,
    },
    emptyAccountsState: {
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        paddingVertical: verticalScale(40),
    },
    emptyStateText: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginTop: verticalScale(12),
    },
    disconnectButtonContainer: {
        marginTop: verticalScale(24),
        marginBottom: verticalScale(16),
        paddingHorizontal: scale(16),
    },
    disconnectButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'rgba(255, 87, 87, 0.1)',
        borderRadius: scale(30),
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(16),
        borderWidth: scale(1.5),
        borderColor: 'rgba(255, 87, 87, 0.3)',
        gap: scale(8),
    },
    disconnectButtonDisabled: {
        opacity: 0.5,
        backgroundColor: 'rgba(255, 87, 87, 0.05)',
    },
    disconnectButtonText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.lightRed,
        letterSpacing: 0.3,
    },
})

export default useAccountDetailsStyles


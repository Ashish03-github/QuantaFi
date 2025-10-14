import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'
import layout, { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout'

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
        ...Fonts.font500,
        color: Colors.white,
        marginTop: scale(16)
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
        ...Fonts.sz16,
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
    institutionContainer: {
        marginTop: scale(20),
        // marginLeft: scale(-10),
        // backgroundColor: 'red',
        // marginBottom: scale(0),
        // paddingVertical: scale(16),
        ...Layout.justifyContentCenter,
        // backgroundColor: Colors.black,
        // borderRadius: scale(16),
    },
    institutionDetailsContainer: {
        ...Layout.row,
    },
    institutionNameContainer: {
        flex: 0.8,
        // ...Layout.row,
        ...Layout.justifyContentCenter
    },
    institutionNameText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        color: Colors.white
    },
    institutionConnectionStatusText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },
    lastSyncText: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.white,
    },
    linkBankAccountText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        ...Fonts.textCenter,
        color: Colors.textGrey,
        marginVertical: scale(30),
    },
    accountContainer: {
        borderRadius: 20,
        padding: scale(16),
        height: scale(150),
        marginTop: scale(10),
        marginRight: scale(10),
        width: SCREEN_WIDTH * 0.33,
        backgroundColor: Colors.backgroundColor2,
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
    linkButtonContainer: {
        flex: 0.04,
        ...Layout.justifyContentEnd,
    },
    transactionName: {
        ...Fonts.sz15,
        ...Fonts.font400,
        color: Colors.white
    },
    transactionCategory: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.lightGrey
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
    // Account Details Screen Styles
    accountDetailsContainer: {
        flex: 1,
    },
    accountsListContainer: {
        backgroundColor: "black",
        borderRadius: scale(20),
        marginHorizontal: scale(10),
        paddingHorizontal: scale(12),
        // marginTop: scale(14),
        height: SCREEN_HEIGHT * 0.45,
    },
    accountsHeaderContainer: {
        flexDirection: 'row',
    },
    accountsHeaderTextContainer: {
        // marginLeft: scale(16),
    },
    accountDetailsFlexRow: {
        flexDirection: 'row',
    },
    institutionStatusContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // backgroundColor: 'red'
    },
    institutionNameFlex: {
        maxWidth: '78%',
        marginRight: scale(10),
    },
    institutionStatusFlex: {
        flexShrink: 0,
        // minWidth: scale(80),
    },
    accountDetailsActiveGreen: {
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
    transactionsHeaderContainer: {
        paddingHorizontal: scale(14),
        ...Layout.row,
        ...Layout.justifyContentBetween
    },
    transactionsViewAllText: {
        color: Colors.primaryColor,
        textDecorationLine: 'underline',
        ...Fonts.sz12,
    },
    transactionItemContainer: {
        borderBottomWidth: 1,
        ...Layout.row,
        height: scale(50),
        marginTop: scale(10),
        borderRadius: scale(14),
        paddingHorizontal: scale(14),
        borderColor: Colors.backgroundColor2,
    },
    transactionLeftSection: {
        flex: 0.7,
        ...Layout.justifyContentCenter
    },
    transactionRightSection: {
        flex: 0.3,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsEnd
    },
    // Success & Error Screen Styles
    statusScreenContainer: {
        flex: 1,
        paddingVertical: scale(20),
    },
    statusIconContainer: {
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        marginTop: verticalScale(30),
        marginBottom: verticalScale(20),
    },
    statusIconBackground: {
        width: scale(150),
        height: scale(150),
        borderRadius: scale(100),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    statusContentContainer: {
        marginTop: verticalScale(20),
        paddingHorizontal: scale(10),
    },
    statusTitleText: {
        ...Fonts.sz28,
        ...Fonts.font600,
        color: Colors.white,
        textAlign: 'center',
        marginBottom: verticalScale(16),
    },
    statusMessageText: {
        ...Fonts.sz16,
        ...Fonts.font400,
        color: Colors.textGrey,
        textAlign: 'center',
        lineHeight: scale(24),
        marginBottom: verticalScale(24),
    },
    statusDetailsBox: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        marginBottom: verticalScale(20),
    },
    statusDetailRow: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        marginBottom: scale(12),
    },
    statusDetailLabel: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.lightGrey,
        marginLeft: scale(10),
        flex: 0.4,
    },
    statusDetailValue: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
        flex: 0.6,
    },
    statusInfoText: {
        ...Fonts.sz14,
        ...Fonts.font400,
        ...Fonts.textCenter,
        color: Colors.lighterGrey,
        lineHeight: scale(20),
        marginTop: verticalScale(10),
    },
    statusButtonsContainer: {
        marginTop: verticalScale(30),
        paddingBottom: verticalScale(20),
    },
    statusPrimaryButton: {
        borderRadius: scale(100),
        marginBottom: verticalScale(12),
    },
    statusSecondaryButton: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(100),
        marginBottom: verticalScale(12),
    },
    statusButtonTextStyle: {
        ...Fonts.sz18,
        ...Fonts.font600,
    },
    statusSecondaryButtonTextStyle: {
        ...Fonts.sz16,
        ...Fonts.font500,
        color: Colors.white,
    },
    // Error Screen Specific Styles
    errorSuggestionsContainer: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        marginTop: verticalScale(16),
    },
    errorSuggestionsTitle: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(12),
    },
    errorSuggestionItem: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        marginBottom: scale(8),
    },
    errorSuggestionText: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginLeft: scale(8),
        flex: 1,
        lineHeight: scale(20),
    },
    errorHelpContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        marginTop: verticalScale(20),
        paddingHorizontal: scale(20),
    },
    errorHelpText: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginLeft: scale(8),
        textAlign: 'center',
        flex: 1,
    },
    errorSecondaryButtonsRow: {
        ...Layout.row,
        ...Layout.justifyContentBetween,
        gap: scale(10),
    },
    errorHalfButton: {
        flex: 1,
    },
    // Imported Data Display Styles (Success Screen)
    importedDataContainer: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        marginTop: verticalScale(16),
    },
    importedDataTitle: {
        ...Fonts.sz18,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(12),
    },
    importedAccountItem: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: Colors.backgroundColor,
        borderRadius: scale(12),
        padding: scale(12),
        marginBottom: scale(10),
    },
    importedAccountIcon: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: Colors.backgroundColor2,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
    },
    importedAccountDetails: {
        flex: 1,
    },
    importedAccountName: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: scale(2),
    },
    importedAccountType: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.lightGrey,
    },
    importedAccountBalance: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.green,
    },
    importedTransactionItem: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor,
        paddingVertical: scale(12),
    },
    importedTransactionLeft: {
        flex: 1,
        marginRight: scale(12),
    },
    importedTransactionName: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.white,
        marginBottom: scale(2),
    },
    importedTransactionDate: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
    },
    importedTransactionAmount: {
        ...Fonts.sz15,
        ...Fonts.font600,
    },
    moreItemsText: {
        ...Fonts.sz13,
        ...Fonts.font500,
        ...Fonts.textCenter,
        color: Colors.primaryColor,
        marginTop: scale(8),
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
    securityBadgeText: {
        ...Fonts.sz11,
        ...Fonts.font400,
        color: Colors.green,
        marginLeft: scale(8),
        textAlign: 'center',
    },
    // Enhanced Error Details Styles
    errorDetailsBox: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        marginTop: verticalScale(16),
    },
    errorDetailItem: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        marginBottom: scale(14),
        paddingBottom: scale(14),
        borderBottomWidth: 1,
        borderBottomColor: Colors.backgroundColor,
    },
    errorDetailTextContainer: {
        flex: 1,
        marginLeft: scale(12),
    },
    errorDetailLabel: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginBottom: scale(4),
    },
    errorDetailValue: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },
    technicalDetailsContainer: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        marginTop: verticalScale(16),
        overflow: 'hidden',
    },
    technicalDetailsHeader: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        padding: scale(16),
    },
    technicalDetailsHeaderText: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.textGrey,
        marginLeft: scale(8),
        flex: 1,
    },
    technicalDetailsContent: {
        padding: scale(16),
        paddingTop: 0,
        backgroundColor: Colors.backgroundColor,
    },
    technicalDetailsText: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.lightGrey,
        lineHeight: scale(18),
        fontFamily: 'monospace',
    },
    suggestionsTitleContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        marginBottom: verticalScale(12),
    },
    suggestionNumber: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(12),
        backgroundColor: Colors.primaryColor,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(10),
    },
    suggestionNumberText: {
        ...Fonts.sz12,
        ...Fonts.font600,
        color: Colors.backgroundColor,
    },
})
export default useBankAccountsStyles

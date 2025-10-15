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
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.white,
        marginTop: scale(16)
    },
    bankContainer: {
        width: '100%',
        ...Layout.row,
        height: scale(70),
        borderRadius: scale(20),
        borderWidth: 1,
        borderColor: Colors.backgroundColor2,
        backgroundColor: Colors.backgroundColor,
        marginTop: scale(15),
        // paddingRight: scale(10)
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
        flex: 0.5,
        ...Layout.justifyContentCenter,
    },
    AccountAndAmountContainer: {
        flex: 0.3,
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
        // marginRight: scale(20)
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
        // marginRight: scale(20)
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
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
    },
    institutionDetailsContainer: {
        flex: 1,
        ...Layout.row,
        marginLeft: scale(-14)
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
        // ...Layout.row,
        ...Layout.justifyContentCenter
    },
    institutionNameText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: scale(-5),
    },
    institutionConnectionStatusText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
        marginTop: scale(8)
    },
    lastSyncText: {
        ...Fonts.sz10,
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
    // ============================================
    // NEW STYLES FOR ENHANCED FEATURES
    // ============================================

    // BankAccountCard Enhanced Styles
    balanceText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        marginTop: verticalScale(2),
    },
    reconnectButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        // paddingVertical: verticalScale(8),
        // paddingHorizontal: scale(12),
        borderRadius: scale(20),
    },
    reconnectButtonText: {
        ...Fonts.sz13,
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

    // AccountItem Enhanced Styles
    visibilityToggleButton: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        backgroundColor: 'rgba(136, 225, 250, 0.1)',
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

    // ConnectionStatus Enhanced Styles
    statusTextContainer: {
        flex: 1,
        marginLeft: scale(10),
    },
    durationText: {
        ...Fonts.sz11,
        ...Fonts.font400,
        color: Colors.lightGrey,
        marginTop: verticalScale(2),
    },

    // Progress Bars & Indicators
    progressBarContainer: {
        height: scale(8),
        backgroundColor: Colors.backgroundColor,
        borderRadius: scale(4),
        overflow: 'hidden',
        marginVertical: verticalScale(12),
    },
    progressBarFill: {
        height: '100%',
        borderRadius: scale(4),
    },
    progressText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.primaryColor,
        textAlign: 'right',
        marginTop: verticalScale(6),
    },
    progressCircle: {
        width: scale(100),
        height: scale(100),
        borderRadius: scale(50),
        borderWidth: scale(8),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    progressPercentageText: {
        ...Fonts.sz24,
        ...Fonts.font700,
        color: Colors.white,
    },

    // Banner Styles
    bannerContainer: {
        backgroundColor: Colors.darkOrange,
        borderRadius: scale(16),
        padding: scale(16),
        marginHorizontal: scale(16),
        marginVertical: verticalScale(12),
        ...Layout.row,
        ...Layout.alignItemsCenter,
    },
    bannerIcon: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
    },
    bannerContent: {
        flex: 1,
    },
    bannerTitle: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(4),
    },
    bannerMessage: {
        ...Fonts.sz13,
        ...Fonts.font400,
        color: Colors.white,
        opacity: 0.9,
    },
    bannerButton: {
        backgroundColor: Colors.white,
        paddingVertical: verticalScale(6),
        paddingHorizontal: scale(12),
        borderRadius: scale(16),
        marginTop: verticalScale(8),
    },
    bannerButtonText: {
        ...Fonts.sz13,
        ...Fonts.font600,
        color: Colors.darkOrange,
    },

    // Toggle Styles
    toggleContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(16),
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(12),
        marginBottom: verticalScale(10),
    },
    toggleLabel: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.white,
        flex: 1,
    },
    toggleSwitch: {
        marginLeft: scale(12),
    },

    // Badge Styles
    badge: {
        paddingVertical: verticalScale(4),
        paddingHorizontal: scale(10),
        borderRadius: scale(12),
        alignSelf: 'flex-start',
    },
    badgeText: {
        ...Fonts.sz11,
        ...Fonts.font600,
        color: Colors.white,
    },
    successBadge: {
        backgroundColor: Colors.green,
    },
    errorBadge: {
        backgroundColor: Colors.lightRed,
    },
    warningBadge: {
        backgroundColor: Colors.orange,
    },
    infoBadge: {
        backgroundColor: Colors.primaryColor,
    },

    // Status Dot Styles
    statusDotLarge: {
        width: scale(12),
        height: scale(12),
        borderRadius: scale(6),
    },
    statusDotMedium: {
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
    },
    statusDotSmall: {
        width: scale(6),
        height: scale(6),
        borderRadius: scale(3),
    },

    // Card with Border Color
    colorCodedCard: {
        borderLeftWidth: scale(4),
        borderRadius: scale(16),
        padding: scale(16),
        backgroundColor: Colors.backgroundColor2,
    },

    // Divider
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

    // Empty State
    emptyStateContainer: {
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        paddingVertical: verticalScale(60),
    },
    emptyStateIcon: {
        marginBottom: verticalScale(16),
    },
    emptyStateTitle: {
        ...Fonts.sz18,
        ...Fonts.font600,
        color: Colors.white,
        textAlign: 'center',
        marginBottom: verticalScale(8),
    },
    emptyStateMessage: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.textGrey,
        textAlign: 'center',
        lineHeight: scale(20),
    },

    // Account Details Screen Enhanced Styles
    syncSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(20),
    },
    sectionTitle: {
        ...Fonts.sz16,
        ...Fonts.font600,
        color: Colors.white,
        marginBottom: verticalScale(12),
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

    // ============================================
    // MODERN UI STYLES - Enhanced Design
    // ============================================

    // Modern Card Container
    modernCard: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(16),
        borderRadius: scale(20),
        // backgroundColor: Colors.backgroundColor2,
        overflow: 'hidden',
    },

    gradientCard: {
        padding: scale(16),
        borderRadius: scale(20),
        paddingVertical: scale(14)
    },

    modernCardHeader: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        paddingHorizontal: scale(20),
        paddingTop: scale(20),
        paddingBottom: scale(12),
    },

    modernCardContent: {
        // paddingHorizontal: scale(20),
        paddingBottom: scale(20),
    },

    sectionTitleContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
    },

    modernSectionTitle: {
        ...Fonts.sz18,
        ...Fonts.font600,
        color: Colors.white,
        letterSpacing: 0.5,
    },

    iconBadge: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: 'rgba(136, 225, 250, 0.15)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
    },

    countBadge: {
        paddingHorizontal: scale(12),
        paddingVertical: scale(6),
        borderRadius: scale(16),
        backgroundColor: 'rgba(136, 225, 250, 0.2)',
    },

    countBadgeText: {
        ...Fonts.sz14,
        ...Fonts.font700,
        color: Colors.primaryColor,
    },

    // Modern Quick Actions Grid
    quickActionsModern: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(24),
    },

    actionGrid: {
        ...Layout.row,
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: verticalScale(16),
        gap: scale(12),
    },

    modernActionCard: {
        width: '48%',
        borderRadius: scale(20),
        overflow: 'hidden',
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: scale(4),
        },
        shadowOpacity: 0.2,
        shadowRadius: scale(8),
        elevation: 6,
    },

    actionCardGradient: {
        padding: scale(20),
        minHeight: scale(160),
        ...Layout.justifyContentBetween,
    },

    modernActionIcon: {
        width: scale(56),
        height: scale(56),
        borderRadius: scale(28),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        shadowColor: Colors.black,
        shadowOffset: {
            width: 0,
            height: scale(2),
        },
        shadowOpacity: 0.3,
        shadowRadius: scale(4),
        elevation: 4,
    },

    modernActionTitle: {
        ...Fonts.sz18,
        ...Fonts.font700,
        color: Colors.white,
        marginTop: verticalScale(12),
        letterSpacing: 0.5,
    },

    modernActionSubtitle: {
        ...Fonts.sz13,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginTop: verticalScale(4),
        lineHeight: scale(18),
    },

    actionBadge: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        alignSelf: 'flex-end',
        marginTop: verticalScale(8),
    },

    fullWidthCard: {
        width: '100%',
    },

    reconnectTextContainer: {
        flex: 1,
        marginLeft: scale(16),
        ...Layout.justifyContentCenter,
    },

    disabledCard: {
        opacity: 0.5,
    },

    lastCard: {
        marginBottom: verticalScale(24),
        marginTop: scale(10),
        borderRadius: 0,
    },

    // ============================================
    // COMPACT & CLEAN UI STYLES
    // ============================================

    // Compact Reconnect Banner
    compactReconnectBanner: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(12),
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(12),
        borderLeftWidth: scale(3),
        borderLeftColor: Colors.lightRed,
        padding: scale(12),
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
    },
    reconnectBannerContent: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        flex: 1,
    },
    reconnectIconContainer: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        backgroundColor: 'rgba(255, 170, 155, 0.15)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(10),
    },
    reconnectTextContent: {
        flex: 1,
        marginRight: scale(10),
    },
    reconnectBannerTitle: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },
    reconnectBannerMessage: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
        marginTop: verticalScale(2),
    },
    reconnectBannerButton: {
        backgroundColor: Colors.lightRed,
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(6),
        borderRadius: scale(8),
    },
    reconnectBannerButtonText: {
        ...Fonts.sz13,
        ...Fonts.font600,
        color: Colors.white,
    },
    reconnectDismissButton: {
        padding: scale(4),
        marginLeft: scale(8),
    },

    // Compact Controls Card (Sync + Actions)
    compactControlsCard: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(16),
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(12),
        padding: scale(16),
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
    },
    compactSyncSection: {
        flex: 1,
    },
    compactSectionLabel: {
        ...Fonts.sz11,
        ...Fonts.font500,
        color: Colors.textGrey,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: verticalScale(4),
    },
    compactSyncTime: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },
    compactActionsRow: {
        ...Layout.row,
        gap: scale(8),
    },
    compactActionButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(8),
        borderRadius: scale(10),
        backgroundColor: Colors.backgroundColor,
        borderWidth: scale(1),
        borderColor: 'transparent',
    },
    syncButton: {
        borderColor: 'rgba(78, 210, 139, 0.3)',
    },
    importButton: {
        borderColor: 'rgba(136, 225, 250, 0.3)',
    },
    compactActionText: {
        ...Fonts.sz13,
        ...Fonts.font600,
        marginLeft: scale(6),
    },

    // Clean Accounts List Section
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
    simpleHeaderTitle: {
        ...Fonts.sz16,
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

    // Classic Account Card - Simple & Modern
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

    // Balance Row at Bottom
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

    // Empty State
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

    // ============================================
    // IMPROVED CONTROLS & BALANCES
    // ============================================

    // Controls Section (Sync + Import)
    controlsSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(16),
        gap: scale(10),
    },

    // Sync Status Wrapper
    syncStatusWrapper: {
        marginTop: verticalScale(8),
    },

    // Sync Status Card
    syncStatusCard: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        borderLeftWidth: scale(3),
        borderLeftColor: Colors.darkGreen,
    },
    syncHeader: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        flex: 1,
    },
    syncIconBadge: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: 'rgba(78, 210, 139, 0.2)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
        borderWidth: scale(1.5),
        borderColor: Colors.green,
    },
    syncInfo: {
        flex: 1,
    },
    syncLabel: {
        ...Fonts.sz11,
        ...Fonts.font600,
        color: Colors.green,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: verticalScale(3),
    },
    syncTime: {
        ...Fonts.sz12,
        ...Fonts.font600,
        color: Colors.white,
    },
    syncNowButton: {
        borderRadius: scale(8),
        overflow: 'hidden',
    },
    syncButtonGradient: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(8),
        gap: scale(6),
    },
    syncButtonText: {
        ...Fonts.sz13,
        ...Fonts.font600,
        color: Colors.white,
    },

    // Import Transactions Card
    importTransactionsCard: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        borderLeftWidth: scale(3),
        borderLeftColor: Colors.orange,
    },
    importCardContent: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
    },
    importIconBadge: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: 'rgba(255, 123, 1, 0.2)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(12),
        borderWidth: scale(1.5),
        borderColor: Colors.orange,
    },
    importInfo: {
        flex: 1,
    },
    importLabel: {
        ...Fonts.sz15,
        ...Fonts.font700,
        color: Colors.white,
        marginBottom: verticalScale(3),
    },
    importSubtext: {
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.orange,
    },


    // ============================================
    // MONTH SELECTION BOTTOM SHEET
    // ============================================

    monthSelectionOverlay: {
        ...StyleSheet.absoluteFillObject,
        ...Layout.justifyContentEnd,
    },
    monthSelectionBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    monthSelectionSheet: {
        backgroundColor: Colors.backgroundColor,
        borderTopLeftRadius: scale(24),
        borderTopRightRadius: scale(24),
        paddingHorizontal: scale(20),
        paddingBottom: verticalScale(30),
        paddingTop: verticalScale(12),
    },
    monthSheetHandle: {
        width: scale(40),
        height: scale(4),
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(2),
        alignSelf: 'center',
        marginBottom: verticalScale(20),
    },
    monthSheetTitle: {
        ...Fonts.sz20,
        ...Fonts.font700,
        color: Colors.white,
        textAlign: 'center',
        marginBottom: verticalScale(8),
    },
    monthSheetSubtitle: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.textGrey,
        textAlign: 'center',
        marginBottom: verticalScale(24),
        lineHeight: scale(20),
    },
    monthOptionCard: {
        marginBottom: verticalScale(12),
        borderRadius: scale(20),
        overflow: 'hidden',
    },
    monthOptionGradient: {
        padding: scale(20),
    },
    monthOptionContent: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
    },
    monthOptionLeft: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        flex: 1,
    },
    monthOptionIcon: {
        width: scale(60),
        height: scale(60),
        borderRadius: scale(30),
        backgroundColor: 'rgba(136, 225, 250, 0.2)',
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
        marginRight: scale(16),
        borderWidth: scale(2),
        borderColor: Colors.primaryColor,
    },
    monthOptionTitle: {
        ...Fonts.sz18,
        ...Fonts.font700,
        color: Colors.white,
        marginBottom: verticalScale(4),
    },
    monthOptionSubtext: {
        ...Fonts.sz13,
        ...Fonts.font400,
        color: Colors.textGrey,
    },
    monthCancelButton: {
        marginTop: verticalScale(8),
        paddingVertical: verticalScale(14),
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(12),
        ...Layout.alignItemsCenter,
    },
    monthCancelText: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors.textGrey,
    },

    // ====================================
    // Minimalistic Transaction Styles
    // ====================================
    enhancedTransactionItem: {
        ...Layout.row,
        backgroundColor: 'transparent',
        paddingVertical: verticalScale(14),
        paddingHorizontal: 0,
        marginBottom: 0,
        ...Layout.alignItemsCenter,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(136, 225, 250, 0.06)',
    },
    lastTransactionItem: {
        borderBottomWidth: 0,
    },
    duplicateTransactionItem: {
        backgroundColor: 'rgba(255, 123, 1, 0.02)',
    },
    transactionIconContainer: {
        marginRight: scale(12),
    },
    transactionIconCircle: {
        width: scale(38),
        height: scale(38),
        borderRadius: scale(19),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    enhancedTransactionDetails: {
        flex: 1,
    },
    transactionTopRow: {
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
        marginBottom: 0,
    },
    transactionNameContainer: {
        flex: 1,
        marginRight: scale(12),
    },
    enhancedMerchantName: {
        ...Fonts.sz14,
        ...Fonts.font500,
        color: Colors.white,
        marginBottom: 0,
    },
    transactionBadgesRow: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        gap: scale(4),
        marginTop: verticalScale(3),
    },
    pendingBadge: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: 'transparent',
        borderRadius: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
        gap: scale(3),
        borderWidth: 0,
    },
    pendingBadgeText: {
        ...Fonts.sz9,
        ...Fonts.font500,
        color: Colors.orange,
        textTransform: 'none',
    },
    duplicateBadge: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: 'transparent',
        borderRadius: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
        gap: scale(3),
        borderWidth: 0,
    },
    duplicateBadgeText: {
        ...Fonts.sz9,
        ...Fonts.font500,
        color: Colors.orange,
    },
    enhancedTransactionAmount: {
        ...Fonts.sz15,
        ...Fonts.font600,
        letterSpacing: 0,
    },
    transactionBottomRow: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        gap: scale(8),
        marginTop: verticalScale(4),
    },
    transactionMetaInfo: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        gap: scale(4),
        flexShrink: 1,
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 0,
        borderRadius: 0,
    },
    transactionMetaText: {
        ...Fonts.sz11,
        ...Fonts.font400,
        color: Colors.textGrey,
        textTransform: 'none',
    },
    transactionMetaDivider: {
        width: 3,
        height: 3,
        borderRadius: scale(1.5),
        backgroundColor: Colors.textGrey,
        marginHorizontal: scale(4),
    },

    // Transaction Groups - Minimalistic
    transactionGroup: {
        marginBottom: 0,
    },
    transactionDateHeader: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentBetween,
        paddingHorizontal: 0,
        paddingVertical: verticalScale(10),
        marginBottom: verticalScale(8),
        backgroundColor: 'transparent',
        borderRadius: 0,
        borderLeftWidth: 0,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(136, 225, 250, 0.08)',
    },
    transactionDateText: {
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.textGrey,
        letterSpacing: 0,
        textTransform: 'capitalize',
    },
    transactionDateBadge: {
        backgroundColor: 'transparent',
        borderRadius: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
        minWidth: 0,
        ...Layout.alignItemsCenter,
        shadowColor: 'transparent',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    transactionDateBadgeText: {
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.textGrey,
        letterSpacing: 0,
    },

    // Empty and Loading States - Modern Design
    emptyTransactionsState: {
        paddingVertical: verticalScale(60),
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'rgba(136, 225, 250, 0.03)',
        borderRadius: scale(20),
        marginVertical: verticalScale(10),
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    emptyTransactionsTitle: {
        ...Fonts.sz20,
        ...Fonts.font700,
        color: Colors.white,
        marginTop: verticalScale(20),
        marginBottom: verticalScale(10),
        letterSpacing: 0.5,
    },
    emptyTransactionsMessage: {
        ...Fonts.sz14,
        ...Fonts.font400,
        color: Colors.textGrey,
        textAlign: 'center',
        paddingHorizontal: scale(50),
        lineHeight: scale(22),
        letterSpacing: 0.2,
    },
    transactionsLoadingContainer: {
        paddingVertical: verticalScale(60),
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'rgba(136, 225, 250, 0.03)',
        borderRadius: scale(20),
        marginVertical: verticalScale(10),
    },
    loadingText: {
        ...Fonts.sz15,
        ...Fonts.font500,
        color: Colors.primaryColor,
        marginTop: verticalScale(16),
        letterSpacing: 0.3,
    },
    retryButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: Colors.primaryColor,
        paddingHorizontal: scale(24),
        paddingVertical: verticalScale(12),
        borderRadius: scale(12),
        marginTop: verticalScale(20),
        gap: scale(8),
        shadowColor: Colors.primaryColor,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    retryButtonText: {
        ...Fonts.sz15,
        ...Fonts.font700,
        color: Colors.backgroundColor,
        letterSpacing: 0.5,
    },

    // Duplicate Alert Banner - Minimalistic
    duplicateAlertBanner: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        backgroundColor: 'transparent',
        borderRadius: 0,
        padding: 0,
        paddingVertical: verticalScale(10),
        marginBottom: verticalScale(12),
        gap: scale(8),
        borderWidth: 0,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 123, 1, 0.15)',
        shadowColor: 'transparent',
        shadowOpacity: 0,
        elevation: 0,
    },
    duplicateAlertText: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.orange,
        flex: 1,
    },
    duplicateAlertAction: {
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.orange,
        textDecorationLine: 'none',
    },

    // View All Button - Minimalistic
    viewAllTransactionsButton: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'transparent',
        borderRadius: 0,
        paddingVertical: verticalScale(14),
        marginTop: verticalScale(12),
        marginBottom: 0,
        gap: scale(6),
        borderWidth: 0,
        borderTopWidth: 1,
        borderTopColor: 'rgba(136, 225, 250, 0.08)',
        shadowColor: 'transparent',
        shadowOpacity: 0,
        elevation: 0,
    },
    viewAllTransactionsText: {
        ...Fonts.sz13,
        ...Fonts.font500,
        color: Colors.primaryColor,
        letterSpacing: 0,
        textTransform: 'none',
    },
})
export default useBankAccountsStyles

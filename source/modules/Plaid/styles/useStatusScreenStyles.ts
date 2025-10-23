import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useStatusScreenStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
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
        ...Fonts.sz22,
        ...Fonts.font600,
        color: Colors.white,
        textAlign: 'center',
        marginBottom: verticalScale(16),
    },
    statusMessageText: {
        ...Fonts.sz12,
        ...Fonts.font400,
        color: Colors.textGrey,
        textAlign: 'center',
        // lineHeight: scale(24),
        marginBottom: verticalScale(24),
    },
    statusDetailsBox: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(16),
        padding: scale(16),
        paddingBottom: 0
        // marginBottom: verticalScale(14),
    },
    statusDetailRow: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
        marginBottom: scale(12),
    },
    statusDetailLabel: {
        ...Fonts.sz10,
        ...Fonts.font500,
        color: Colors.lightGrey,
        marginLeft: scale(10),
        flex: 0.4,
    },
    statusDetailValue: {
        ...Fonts.sz12,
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
        width:"100%",
        height:scale(50),
        borderRadius: scale(100),
        marginBottom: verticalScale(12),
    },
    statusSecondaryButton: {
        backgroundColor: Colors.backgroundColor2,
        borderRadius: scale(100),
        marginBottom: verticalScale(12),
    },
    statusButtonTextStyle: {
        ...Fonts.sz14,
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
        width: "100%",
        ...Layout.alignItemsCenter,
        ...Layout.justifyContentCenter,
        backgroundColor: 'rgba(78, 210, 139, 0.1)',
        borderRadius: scale(50),
        // paddingHorizontal: scale(5),
        paddingVertical: scale(14),
        marginTop: verticalScale(20),
    },
    securityBadgeText: {
        ...Fonts.sz10,
        ...Fonts.font400,
        color: Colors.green,
        // marginLeft: scale(8),
        // textAlign: 'center',
    },
})

export default useStatusScreenStyles


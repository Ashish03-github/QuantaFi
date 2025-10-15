import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useTransactionStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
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

export default useTransactionStyles


import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useModernUIStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    modernCard: {
        marginHorizontal: scale(16),
        //marginTop: verticalScale(16),
        borderRadius: scale(20),
        overflow: 'hidden',
    },
    gradientCard: {
        //padding: scale(16),
        borderRadius: scale(20),
        //paddingVertical: scale(14)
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
        paddingBottom: scale(20),
    },
    sectionTitleContainer: {
        ...Layout.row,
        ...Layout.alignItemsCenter,
    },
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
    disabledCard: {
        opacity: 0.5,
    },
    lastCard: {
        // marginBottom: verticalScale(24),
        marginTop: scale(10),
        borderRadius: 0,
    },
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
})

export default useModernUIStyles



import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useControlsStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
    controlsSection: {
        marginHorizontal: scale(16),
        marginTop: verticalScale(16),
        gap: scale(10),
    },
    syncStatusWrapper: {
        marginTop: verticalScale(8),
    },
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
})

export default useControlsStyles



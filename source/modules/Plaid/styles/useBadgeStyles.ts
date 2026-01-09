import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useBadgeStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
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
})

export default useBadgeStyles


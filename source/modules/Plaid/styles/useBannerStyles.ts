import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useBannerStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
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
    reconnectTextContainer: {
        flex: 1,
        marginLeft: scale(16),
        ...Layout.justifyContentCenter,
    },
})

export default useBannerStyles



import { StyleSheet } from 'react-native'
import React from 'react'
import { useTheme } from '../../../hooks'
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type'
import { scale, verticalScale } from '../../../theme/scale'

const useBottomSheetStyles = () => {
    const { Colors, Fonts, Layout } = useTheme()
    const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout])
    return { styles }
}

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) => StyleSheet.create({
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
})

export default useBottomSheetStyles



/**
 * @deprecated This file has been split into smaller, more maintainable style files.
 * Please import the specific style hook you need from the individual files:
 * - useCommonPlaidStyles
 * - useBankAccountCardStyles
 * - useAccountDetailsStyles
 * - useTransactionStyles
 * - useStatusScreenStyles
 * - useBadgeStyles
 * - useBannerStyles
 * - useControlsStyles
 * - useModernUIStyles
 * - useBottomSheetStyles
 * 
 * This file is kept for backward compatibility and will merge all styles.
 */
import React from 'react'
import useCommonPlaidStyles from './useCommonPlaidStyles'
import useBankAccountCardStyles from './useBankAccountCardStyles'
import useAccountDetailsStyles from './useAccountDetailsStyles'
import useTransactionStyles from './useTransactionStyles'
import useStatusScreenStyles from './useStatusScreenStyles'
import useBadgeStyles from './useBadgeStyles'
import useBannerStyles from './useBannerStyles'
import useControlsStyles from './useControlsStyles'
import useModernUIStyles from './useModernUIStyles'
import useBottomSheetStyles from './useBottomSheetStyles'

const useBankAccountsStyles = () => {
    const commonStyles = useCommonPlaidStyles()
    const bankAccountCardStyles = useBankAccountCardStyles()
    const accountDetailsStyles = useAccountDetailsStyles()
    const transactionStyles = useTransactionStyles()
    const statusScreenStyles = useStatusScreenStyles()
    const badgeStyles = useBadgeStyles()
    const bannerStyles = useBannerStyles()
    const controlsStyles = useControlsStyles()
    const modernUIStyles = useModernUIStyles()
    const bottomSheetStyles = useBottomSheetStyles()

    const styles = React.useMemo(() => ({
        ...commonStyles.styles,
        ...bankAccountCardStyles.styles,
        ...accountDetailsStyles.styles,
        ...transactionStyles.styles,
        ...statusScreenStyles.styles,
        ...badgeStyles.styles,
        ...bannerStyles.styles,
        ...controlsStyles.styles,
        ...modernUIStyles.styles,
        ...bottomSheetStyles.styles,
    }), [
        commonStyles,
        bankAccountCardStyles,
        accountDetailsStyles,
        transactionStyles,
        statusScreenStyles,
        badgeStyles,
        bannerStyles,
        controlsStyles,
        modernUIStyles,
        bottomSheetStyles,
    ])

    return { styles }
}

export default useBankAccountsStyles

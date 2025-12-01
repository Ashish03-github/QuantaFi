import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import {
  InstitutionAccount,
  AccountBalance,
  InstitutionAccountWithBalance,
} from '../../types';
import usePinAccount from '../../hooks/usePinAccount';

interface AccountCardProps {
  account: InstitutionAccountWithBalance;
  balance?: AccountBalance;
  isLoading?: boolean;
  itemId?: string;
  showPinIcon?: boolean;
  onPinStatusChange?: (accountId: string, pinAccount: boolean) => void;
}

const AccountCard: React.FC<AccountCardProps> = ({
  account,
  balance,
  isLoading,
  itemId,
  showPinIcon = true,
  onPinStatusChange,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  // Pin account hook
  const {pinAccount, isPinning, pinnedAccounts} = usePinAccount();
  const isPinned = pinnedAccounts.has(account.accountId);
  
  // Use account.pinAccount as source of truth (true = pinned, false = unpinned)
  // Fallback to hook state if prop is not set
  const isCurrentlyPinned = account.pinAccount !== undefined ? account.pinAccount : isPinned;

  const getAccountIcon = (type: string, subtype: string) => {
    if (type === 'credit') return 'credit-card';
    if (type === 'depository' && subtype === 'checking') return 'checkbook';
    if (type === 'depository' && subtype === 'savings') return 'piggy-bank';
    return 'bank';
  };

  const handlePinAccount = async () => {
    if (itemId && account.accountId) {
      // Pass the current pin state from account.pinAccount to ensure correct toggle
      const result = await pinAccount(itemId, account.accountId, isCurrentlyPinned);
      
      // Update the account's pin status immediately if successful
      if (result.success) {
        const newPinStatus = !isCurrentlyPinned;
        onPinStatusChange?.(account.accountId, newPinStatus);
      }
    }
  };

  return (
    <View style={styles.accountCardWrapper}>
      <View style={styles.accountCardMain}>
        <View style={styles.accountCardTop}>
          <View style={styles.accountCardLeft}>
            <View style={styles.accountIconCircle}>
              <MaterialCommunityIcons
                name={getAccountIcon(account.type, account.subtype)}
                size={16}
                color={Colors.primaryColor}
              />
            </View>
            <View style={styles.accountCardDetails}>
              <View style={styles.accountDetails}>
                <Text style={styles.accountCardName}>{account.name}</Text>
                <Text style={styles.accountCardType}>
                  {account.subtype} •••• {account.mask}
                </Text>
              </View>
              {showPinIcon && (
                <TouchableOpacity
                  style={styles.pinIconContainer}
                  onPress={handlePinAccount}
                  activeOpacity={0.7}
                  disabled={isPinning || !itemId}>
                  <MaterialCommunityIcons
                    size={scale(14)}
                    name={isCurrentlyPinned ? 'pin' : 'pin-outline'}
                    color={
                      isCurrentlyPinned ? Colors.primaryColor : Colors.textGrey
                    }
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Balance Row */}
        <View style={styles.accountBalanceRow}>
          <View style={styles.balanceItem}>
            <Text style={styles.balanceItemLabel}>AVAILABLE</Text>
            <Text style={[styles.balanceItemValue, {color: Colors.green}]}>
              {isLoading
                ? '---'
                : `$${(account?.balances?.available || 0).toFixed(2)}`}
            </Text>
          </View>
          <View style={styles.balanceDivider} />
          <View style={styles.balanceItem}>
            <Text style={styles.balanceItemLabel}>CURRENT</Text>
            <Text style={styles.balanceItemValue}>
              {isLoading
                ? '---'
                : `$${(account?.balances?.current || 0).toFixed(2)}`}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    accountCardWrapper: {
      marginBottom: verticalScale(12),
    },
    accountCardMain: {
      backgroundColor: Colors.backgroundColorLight,
      borderRadius: scale(16),
      overflow: 'hidden',
      borderWidth: scale(1.5),
      borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    accountCardTop: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      paddingVertical: scale(10),
      paddingHorizontal: scale(14),
      paddingBottom: scale(10),
    },
    accountCardLeft: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    accountIconCircle: {
      width: scale(40),
      height: scale(40),
      borderWidth: scale(2),
      marginRight: scale(14),
      borderRadius: scale(24),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      borderColor: Colors.primaryColor,
      backgroundColor: 'rgba(136, 225, 250, 0.15)',
    },
    accountCardDetails: {
      flex: 1,
      ...Layout.row,
      // ...Layout.justifyContentBetween,
      // backgroundColor: 'pink',
    },
    accountCardName: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    accountDetails: {
      flex: 0.8,
      ...Layout.justifyContentCenter,
    },
    pinIconContainer: {
      flex: 0.2,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsEnd,
    },
    accountCardType: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.textGrey,
    },
    accountBalanceRow: {
      ...Layout.row,
      backgroundColor: 'rgba(0, 88, 113, 0.4)',
      paddingVertical: verticalScale(4),
      paddingHorizontal: scale(14),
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
      ...Fonts.sz8,
      ...Fonts.font600,
      color: Colors.primaryColor,
      letterSpacing: 0.8,
      marginBottom: verticalScale(5),
    },
    balanceItemValue: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default AccountCard;

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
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

interface AccountCardProps {
  account: InstitutionAccountWithBalance;
  balance?: AccountBalance;
  isLoading?: boolean;
}

const AccountCard: React.FC<AccountCardProps> = ({
  account,
  balance,
  isLoading,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const getAccountIcon = (type: string, subtype: string) => {
    if (type === 'credit') return 'credit-card';
    if (type === 'depository' && subtype === 'checking') return 'checkbook';
    if (type === 'depository' && subtype === 'savings') return 'piggy-bank';
    return 'bank';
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
              <Text style={styles.accountCardName}>{account.name}</Text>
              <Text style={styles.accountCardType}>
                {account.subtype} ••••{account.mask}
              </Text>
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
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
      // marginBottom: verticalScale(3),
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

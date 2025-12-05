/**
 * Enhanced AccountItem Component
 * Features: Visibility toggle, balance display, color coding by account type
 */

import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import Bank from '../../assets/Bank';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  getAccountColor,
  getAccountIcon,
  formatAccountBalance,
} from '../../utils/accountColorCoding';
import useAccountBalances from '../../hooks/useAccountBalances';
import useAccountPreferences from '../../hooks/useAccountPreferences';

interface Account {
  accountId: string;
  name: string;
  type: string;
  subtype: string;
  mask: string;
  isActive?: boolean;
  _id?: string;
}

interface AccountItemProps {
  item: Account;
  onPress?: () => void;
  showVisibilityToggle?: boolean;
}

const AccountItem: React.FC<AccountItemProps> = ({
  item,
  onPress,
  showVisibilityToggle = false,
}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  // Hooks
  const {getBalanceForAccount} = useAccountBalances();
  const {isAccountVisible, toggleAccountVisibility} = useAccountPreferences();

  // Get account color based on type
  const accountColor = getAccountColor(item.type, item.subtype);
  const accountIconName = getAccountIcon(item.type, item.subtype);

  // Get balance
  const balance = getBalanceForAccount(item.accountId);
  const currentBalance = balance?.current || 0;
  const availableBalance = balance?.available;

  // Format balance based on account type
  const {formattedBalance, isNegative} = formatAccountBalance(
    currentBalance,
    item.type,
    item.subtype,
  );

  const visible = isAccountVisible(item.accountId);

  const handleVisibilityToggle = (e: any) => {
    e.stopPropagation();
    toggleAccountVisibility(item.accountId);
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View
        style={[
          styles.bankContainer,
          {
            borderLeftWidth: scale(4),
            borderLeftColor: accountColor.borderColor,
            backgroundColor: visible
              ? Colors.backgroundColor2
              : 'rgba(0, 44, 56, 0.3)',
            opacity: visible ? 1 : 0.6,
          },
        ]}>
        {/* Icon Container with Color Coding */}
        <View style={styles.bankIconContainer}>
          <View
            style={[
              styles.bankIcon,
              {backgroundColor: accountColor.backgroundColor},
            ]}>
            <Icon
              name={accountIconName}
              size={25}
              color={accountColor.iconColor}
            />
          </View>
        </View>

        {/* Account Details */}
        <View
          style={[
            styles.bankDetailsContainer,
            styles.accountDetailsBankDetailsFlex,
          ]}>
          <Text numberOfLines={1} style={styles.bankNameText}>
            {item.name}
          </Text>
          <View style={styles.accountDetailsFlexRow}>
            <Text style={styles.transactionCategory}>{item.subtype} </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.bankTypeText,
                item.isActive
                  ? styles.accountDetailsActiveGreen
                  : styles.accountDetailsActiveRed,
              ]}>
              {' '}
              {'\u25CF'} {item.isActive ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>

        {/* Balance & Actions */}
        <View
          style={[
            styles.AccountAndAmountContainer,
            styles.accountDetailsAccountAmountFlex,
          ]}>
          {/* Visibility Toggle */}
          {showVisibilityToggle && (
            <TouchableOpacity
              style={styles.visibilityToggleButton}
              onPress={handleVisibilityToggle}
              activeOpacity={0.7}>
              <Icon
                name={visible ? 'eye' : 'eye-off'}
                size={20}
                color={visible ? Colors.primaryColor : Colors.textGrey}
              />
            </TouchableOpacity>
          )}

          <View style={{flex: 1, alignItems: 'flex-end'}}>
            {/* Account Number */}
            <View style={styles.accountNumberContainer}>
              <Text style={styles.accountNumberText}>xxxx {item.mask}</Text>
            </View>

            {/* Current Balance */}
            <View style={styles.amountContainer}>
              <Text
                numberOfLines={1}
                style={[
                  styles.amountText,
                  {
                    color: isNegative
                      ? Colors.lightRed
                      : accountColor.iconColor,
                  },
                ]}>
                {formattedBalance}
              </Text>
            </View>

            {/* Available Balance (if different from current) */}
            {availableBalance !== undefined &&
              availableBalance !== currentBalance && (
                <Text
                  style={[
                    styles.availableBalanceText,
                    {color: Colors.textGrey, fontSize: scale(11)},
                  ]}>
                  Available: $
                  {Math.abs(availableBalance).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Text>
              )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AccountItem;

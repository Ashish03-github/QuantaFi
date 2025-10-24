import React, {useEffect, useMemo} from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import DropdownComponent from '../../../../components/common/Dropdown';
import {InstitutionAccountWithBalance} from '../../types';

interface TransactionAccountFilterProps {
  itemId?: string;
  accounts: InstitutionAccountWithBalance[];
  selectedAccountId: string | null;
  onAccountChange: (accountId: string | null) => void;
  isLoadingAccounts?: boolean;
}

const TransactionAccountFilter: React.FC<TransactionAccountFilterProps> = ({
  itemId,
  accounts,
  selectedAccountId,
  onAccountChange,
  isLoadingAccounts,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  // Transform accounts into dropdown options
  const accountOptions = useMemo(() => {
    const allOption = {
      label: 'All Accounts',
      value: 'all',
    };

    const accountsList = accounts.map(account => {
      // Truncate long account names to prevent overflow
      const truncatedName =
        account.name.length > 20
          ? `${account.name.substring(0, 14)}`
          : account.name;
      return {
        label: `${truncatedName}`,
        value: account.accountId,
      };
    });

    return [allOption, ...accountsList];
  }, [accounts]);

  // Handle dropdown change
  const handleDropdownChange = (item: {label: string; value: string}) => {
    if (item.value === 'all') {
      onAccountChange(null);
    } else {
      onAccountChange(item.value);
    }
  };

  // Get current value for dropdown
  const currentValue = selectedAccountId || 'all';

  if (isLoadingAccounts) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={Colors.primaryColor} />
        <Text style={styles.loadingText}>Loading accounts...</Text>
      </View>
    );
  }

  if (!accounts || accounts.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* <Text style={styles.label}>Filter by Account</Text> */}
      <DropdownComponent
        value={currentValue}
        data={accountOptions}
        style={styles.dropdown}
        placeholder="Select account"
        onChange={handleDropdownChange}
        dropDownStyle={styles.dropdownMenu}
        selectedTextStyle={styles.selectedText}
        containerStyle={styles.dropdownContainer}
        placeholderTextStyle={styles.placeholderText}
      />
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {},
    label: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.white,
      textAlign: 'right',
      marginBottom: verticalScale(8),
    },
    dropdownContainer: {
      width: scale(150),
    },
    dropdown: {
      backgroundColor: Colors.backgroundColor2,
      borderColor: Colors.backgroundColor2,
      borderWidth: 1,
      borderRadius: scale(6),
      paddingHorizontal: scale(12),
      paddingVertical: verticalScale(8),
    },
    dropdownMenu: {
      width: scale(130),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(6),
      borderWidth: 0,
    },
    placeholderText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.lightGrey,
    },
    selectedText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    loadingContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      gap: scale(8),
      paddingVertical: verticalScale(8),
      paddingHorizontal: scale(12),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(6),
    },
    loadingText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.lightGrey,
    },
  });

export default TransactionAccountFilter;

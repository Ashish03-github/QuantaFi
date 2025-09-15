import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {useTheme} from '../../../hooks';
import {
  BankAccount,
  PlaidLinkButtonProps,
  BankAccountCardProps,
} from '../types';

export const PlaidLinkButton: React.FC<PlaidLinkButtonProps> = ({
  onPress,
  disabled = false,
  loading = false,
  title = 'Connect Bank Account',
  style,
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = StyleSheet.create({
    button: {
      backgroundColor: disabled ? Colors.grey : Colors.primaryColor,
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      minHeight: 50,
      ...style,
    },
    buttonText: {
      color: Colors.white,
      ...Fonts.sz14,
      fontWeight: '600',
      marginLeft: loading ? 10 : 0,
    },
    loadingIndicator: {
      marginRight: 10,
    },
  });

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}>
      {loading && (
        <ActivityIndicator
          size="small"
          color={Colors.white}
          style={styles.loadingIndicator}
        />
      )}
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export const BankAccountCard: React.FC<BankAccountCardProps> = ({
  account,
  onPress,
  onDelete,
  showActions = true,
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = StyleSheet.create({
    card: {
      backgroundColor: Colors.white,
      borderRadius: 12,
      padding: 16,
      marginVertical: 8,
      marginHorizontal: 16,
      shadowColor: Colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    accountName: {
      ...Fonts.sz14,
      fontWeight: '600',
      color: Colors.white,
      flex: 1,
    },
    accountType: {
      ...Fonts.sz12,
      color: Colors.grey,
      textTransform: 'capitalize',
    },
    institutionName: {
      ...Fonts.sz10,
      color: Colors.grey,
      marginBottom: 4,
    },
    accountMask: {
      ...Fonts.sz10,
      color: Colors.white,
      fontWeight: '500',
    },
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 6,
    },
    statusText: {
      ...Fonts.sz10,
      color: Colors.grey,
    },
    actionsContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: 12,
    },
    actionButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
      marginLeft: 8,
    },
    editButton: {
      backgroundColor: Colors.primaryColor,
    },
    deleteButton: {
      backgroundColor: Colors.red,
    },
    actionButtonText: {
      ...Fonts.sz10,
      color: Colors.white,
      fontWeight: '500',
    },
  });

  const handleDelete = () => {
    Alert.alert(
      'Delete Account',
      `Are you sure you want to delete ${account.name}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Delete', style: 'destructive', onPress: onDelete},
      ],
    );
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.accountName}>{account.name}</Text>
        <Text style={styles.accountType}>{account.subtype}</Text>
      </View>

      <Text style={styles.institutionName}>{account.institutionName}</Text>
      <Text style={styles.accountMask}>****{account.mask}</Text>

      <View style={styles.statusContainer}>
        <View
          style={[
            styles.statusDot,
            {backgroundColor: account.isActive ? Colors.green : Colors.red},
          ]}
        />
        <Text style={styles.statusText}>
          {account.isActive ? 'Active' : 'Inactive'}
        </Text>
      </View>

      {showActions && (
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={onPress}>
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}>
            <Text style={styles.actionButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

export const BankAccountList: React.FC<{
  accounts: BankAccount[];
  onAccountPress?: (account: BankAccount) => void;
  onAccountDelete?: (accountId: string) => void;
  loading?: boolean;
  emptyMessage?: string;
}> = ({
  accounts,
  onAccountPress,
  onAccountDelete,
  loading = false,
  emptyMessage = 'No bank accounts connected',
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    },
    emptyText: {
      ...Fonts.sz14,
      color: Colors.grey,
      textAlign: 'center',
      marginTop: 16,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    },
  });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={styles.emptyText}>Loading accounts...</Text>
      </View>
    );
  }

  if (accounts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {accounts.map(account => (
        <BankAccountCard
          key={account.id}
          account={account}
          onPress={() => onAccountPress?.(account)}
          onDelete={() => onAccountDelete?.(account.id)}
        />
      ))}
    </View>
  );
};

export { default as PlaidLinkComponent } from './PlaidLinkComponent';

export const ConnectionStatus: React.FC<{
  isConnected: boolean;
  lastSyncTime?: string;
  onRefresh?: () => void;
}> = ({isConnected, lastSyncTime, onRefresh}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: Colors.white,
      borderBottomWidth: 1,
      borderBottomColor: Colors.grey,
    },
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 8,
    },
    statusText: {
      ...Fonts.sz12,
      color: Colors.white,
      fontWeight: '500',
    },
    syncText: {
      ...Fonts.sz12,
      color: Colors.grey,
    },
    refreshButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: Colors.primaryColor,
    },
    refreshButtonText: {
      ...Fonts.sz12,
      color: Colors.white,
      fontWeight: '500',
    },
  });

  const formatLastSync = (dateString?: string) => {
    if (!dateString) return 'Never synced';

    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusContainer}>
        <View
          style={[
            styles.statusDot,
            {backgroundColor: isConnected ? Colors.green : Colors.red},
          ]}
        />
        <View>
          <Text style={styles.statusText}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </Text>
          <Text style={styles.syncText}>
            Last sync: {formatLastSync(lastSyncTime)}
          </Text>
        </View>
      </View>

      {onRefresh && (
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshButtonText}>Refresh</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Export all components
export default {
  PlaidLinkButton,
  BankAccountCard,
  BankAccountList,
  ConnectionStatus,
};

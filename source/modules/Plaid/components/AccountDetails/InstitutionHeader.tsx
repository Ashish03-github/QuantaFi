import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {InstitutionConnection} from '../../types';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import Bank from '../../assets/Bank';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '../../../../hooks';
import {scale} from '../../../../theme/scale';
import SyncStatusIndicator from '../SyncStatusIndicator';
import {useManualSync} from '../../hooks';
import {formatDate} from '../../../Bills/components';

interface InstitutionHeaderProps {
  data?: InstitutionConnection;
}

const getRelativeTime = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return 'Just now';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes} ${
        diffInMinutes === 1 ? 'minute' : 'minutes'
      } ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) {
      return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`;
    }

    return formatDate(dateString); // Fall back to formatted date for very old dates
  } catch (error) {
    return 'Unknown';
  }
};

const InstitutionHeader: React.FC<InstitutionHeaderProps> = ({data}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const isActive = data?.status === 'active' || data?.status === 'connected';
  const [showSyncIndicator, setShowSyncIndicator] = useState(false);

  // Hooks - same as BankAccountCard
  const {syncAccount, isSyncing, syncStatus, syncDuration} = useManualSync();

  const handleSync = async (e: any) => {
    e?.stopPropagation?.();
    if (!data?.itemId) return;
    setShowSyncIndicator(true);
    await syncAccount(data.itemId);
    setTimeout(() => setShowSyncIndicator(false), 3000);
  };

  return (
    <View style={styles.institutionContainer}>
      <View style={styles.institutionDetailsContainer}>
        <View style={styles.bankIconContainer}>
          <View style={styles.bankIcon}>
            <Bank
              size={25}
              iconName={isActive ? 'bank-check' : 'bank-remove'}
              color={isActive ? Colors.green : Colors.lightRed}
            />
          </View>
        </View>
        <View style={styles.institutionNameContainer}>
          <View style={styles.institutionStatusContainer}>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[styles.institutionNameText, styles.institutionNameFlex]}>
              {data?.institutionName}
            </Text>

            {showSyncIndicator || isSyncing ? (
              <SyncStatusIndicator
                status={syncStatus}
                lastSyncTime={data?.lastSyncAt}
                syncDuration={syncDuration}
                size="small"
              />
            ) : (
              <TouchableOpacity
                style={[styles.syncIconButton]}
                onPress={handleSync}
                disabled={!isActive}
                activeOpacity={0.7}>
                <Icon name="refresh-cw" size={16} color={Colors.primaryColor} />
              </TouchableOpacity>
            )}
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              // backgroundColor: 'red',
            }}>
            {/* Last Sync Time */}
            <Text style={styles.lastSyncText}>
              Last Synced:{' '}
              {data?.lastSyncAt && getRelativeTime(data?.lastSyncAt)}
            </Text>

            <Text
              style={[
                styles.institutionConnectionStatusText,
                styles.institutionStatusFlex,
                isActive
                  ? styles.accountDetailsActiveGreen
                  : styles.accountDetailsActiveRed,
              ]}>
              {'\u25CF'} {data?.status}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default InstitutionHeader;

import {View, Text} from 'react-native';
import React from 'react';
import {InstitutionConnection} from '../../types';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import Bank from '../../assets/Bank';
import {useTheme} from '../../../../hooks';

interface InstitutionHeaderProps {
  data?: InstitutionConnection;
}

const InstitutionHeader: React.FC<InstitutionHeaderProps> = ({data}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  const isActive = data?.status === 'active';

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
          <Text style={styles.lastSyncText}>
            Last Synced:{' '}
            {data?.lastSyncAt
              ? new Date(data.lastSyncAt).toLocaleDateString()
              : 'N/A'}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default InstitutionHeader;


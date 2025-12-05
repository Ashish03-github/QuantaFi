import {View, Text, ActivityIndicator} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import {Button} from '../../../components/common';
import usePlaidLinkController from '../controllers/usePlaidLinkController';
import {useTheme} from '../../../hooks';

interface ConnectBankProps {
  onLinkAccount?: () => void | Promise<void>;
  isLoading?: boolean;
}

const ConnectBank: React.FC<ConnectBankProps> = ({
  onLinkAccount,
  isLoading: isLoadingProp,
}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  // Always call hook (React rules), but use parent's props if provided
  const plaidLinkController = usePlaidLinkController();
  const linkBankAccount = onLinkAccount || plaidLinkController.linkBankAccount;
  const isLoading =
    isLoadingProp !== undefined
      ? isLoadingProp
      : plaidLinkController.isLoading;

  return (
    <View style={{flex: 1}}>
      <View style={styles.bankinAccountsContainer}>
        <View style={styles.backgroundBankAccount}>
          <Bank iconName="bank-plus" size={55} color={Colors.primaryColor} />
        </View>
        <Text style={styles.linkBankAccountText}>
          Link Your Bank {'\n'} Securely Via Plaid
        </Text>
        <View style={styles.securityBadgeContainer}>
          <Text style={[styles.subTextStyles]}>
            Connect to 10,000+ financial institutions{'\n'}
            Bank-grade security with AES-256 encryption
          </Text>
        </View>
      </View>
      <View style={styles.linkButtonContainer}>
        <Button
          label={isLoading ? 'Connecting...' : 'Link Bank Account'}
          withGradient={true}
          onPress={linkBankAccount}
          textStyle={styles.statusButtonTextStyle}
          style={styles.statusPrimaryButton}
        />
      </View>
    </View>
  );
};

export default ConnectBank;

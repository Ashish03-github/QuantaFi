import {View, Text} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import {Button} from '../../../components/common';

const ConnectBank = () => {
  const {styles} = useBankAccountsStyles();
  return (
    <View style={{flex: 1}}>
      <View style={styles.bankinAccountsContainer}>
        <View style={styles.backgroundBankAccount}>
          <Bank iconName="bank-plus" size={55} />
        </View>
        <Text style={styles.linkBankAccountText}>
          Link Your Bank {'\n'} Securely Via Plaid.
        </Text>
      </View>
      <View style={styles.linkButtonContainer}>
        <Button
          label="Link Bank Account"
          withGradient={false}
          onPress={() => {}}
          textStyle={styles.saveButtonTextStyle}
          style={styles.saveButtonStyle}
        />
      </View>
    </View>
  );
};

export default ConnectBank;

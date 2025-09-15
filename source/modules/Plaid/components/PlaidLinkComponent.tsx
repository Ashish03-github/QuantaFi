import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {
  create,
  open,
  LinkLogLevel,
  LinkIOSPresentationStyle,
} from 'react-native-plaid-link-sdk';
import {useTheme} from '../../../hooks';
import {usePlaidLink} from '../hooks';

interface PlaidLinkComponentProps {
  onSuccess?: (publicToken: string, metadata: any) => void;
  onExit?: (error: any, metadata: any) => void;
  onEvent?: (event: any) => void;
  children?: React.ReactNode;
  disabled?: boolean;
  style?: any;
}

export const PlaidLinkComponent: React.FC<PlaidLinkComponentProps> = ({
  onSuccess,
  onExit,
  onEvent,
  children,
  disabled = false,
  style,
}) => {
  const {Colors, Fonts} = useTheme();
  const {ready, error, linkToken, handleSuccess, handleExit, handleEvent} =
    usePlaidLink({
      onSuccess,
      onExit,
      onEvent,
    });

  const styles = StyleSheet.create({
    container: {
      ...style,
    },
    button: {
      backgroundColor: disabled ? Colors.grey : Colors.primaryColor,
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      opacity: disabled ? 0.6 : 1,
    },
    buttonText: {
      ...Fonts.sz14,
      color: Colors.white,
      fontWeight: '600',
    },
    errorText: {
      ...Fonts.sz12,
      color: Colors.red,
      textAlign: 'center',
      marginBottom: 10,
    },
  });

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error.errorMessage}</Text>
        <TouchableOpacity style={styles.button} disabled>
          <Text style={styles.buttonText}>Connect Bank Account</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!ready || !linkToken) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.button} disabled>
          <ActivityIndicator
            size="small"
            color={Colors.white}
            style={{marginRight: 10}}
          />
          <Text style={styles.buttonText}>Loading...</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handlePress = async () => {
    try {
      // Create Plaid Link configuration
      const tokenConfiguration = {
        token: linkToken,
        logLevel: LinkLogLevel.ERROR,
        noLoadingState: false,
      };

      // Create Plaid Link open props
      const openProps = {
        onSuccess: handleSuccess,
        onExit: handleExit,
        iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
        logLevel: LinkLogLevel.ERROR,
      };

      // Initialize and open Plaid Link using the modern pattern
      create(tokenConfiguration);
      open(openProps);
    } catch (error) {
      console.error('Error opening Plaid Link:', error);
      if (onExit) {
        onExit(error, null);
      }
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        disabled={disabled}
        onPress={handlePress}>
        {children || (
          <Text style={styles.buttonText}>Connect Bank Account</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PlaidLinkComponent;

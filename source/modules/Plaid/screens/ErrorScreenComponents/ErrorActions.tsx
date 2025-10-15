import React from 'react';
import {View, StyleSheet, ActivityIndicator} from 'react-native';
import {Button} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ErrorActionsProps {
  isReconnectionError: boolean;
  onTryAgain: () => void;
  onReconnect: () => void;
  onGoBack: () => void;
  onContactSupport: () => void;
  isReconnecting: boolean;
}

const ErrorActions: React.FC<ErrorActionsProps> = ({
  isReconnectionError,
  onTryAgain,
  onReconnect,
  onGoBack,
  onContactSupport,
  isReconnecting,
}) => {
  const {Colors, Fonts} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  return (
    <View style={styles.statusButtonsContainer}>
      {/* {isReconnectionError ? (
        <>
          <Button
            text={isReconnecting ? 'Reconnecting...' : 'Reconnect Account'}
            buttonStyles={styles.statusPrimaryButton}
            textStyles={styles.statusButtonTextStyle}
            onPress={onReconnect}
            disabled={isReconnecting}
            leftIcon={
              isReconnecting ? (
                <ActivityIndicator size="small" color={Colors.white} />
              ) : undefined
            }
          />
          <Button
            text="Go Back"
            buttonStyles={styles.statusSecondaryButton}
            textStyles={styles.statusSecondaryButtonTextStyle}
            onPress={onGoBack}
          />
        </>
      ) : (
        <>
          <Button
            label="Try Again"
            buttonStyles={styles.statusPrimaryButton}
            textStyles={styles.statusButtonTextStyle}
            onPress={onTryAgain}
          />
          <View style={styles.errorSecondaryButtonsRow}>
            <View style={styles.errorHalfButton}>
              <Button
                text="Go Back"
                buttonStyles={styles.statusSecondaryButton}
                textStyles={styles.statusSecondaryButtonTextStyle}
                onPress={onGoBack}
              />
            </View>
            <View style={styles.errorHalfButton}>
              <Button
                text="Support"
                buttonStyles={styles.statusSecondaryButton}
                textStyles={styles.statusSecondaryButtonTextStyle}
                onPress={onContactSupport}
              />
            </View>
          </View>
        </>
      )} */}
    </View>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
  StyleSheet.create({
    statusButtonsContainer: {
      marginTop: verticalScale(30),
      paddingBottom: verticalScale(20),
    },
    statusPrimaryButton: {
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    statusSecondaryButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    statusButtonTextStyle: {
      ...Fonts.sz18,
      ...Fonts.font600,
    },
    statusSecondaryButtonTextStyle: {
      ...Fonts.sz16,
      ...Fonts.font500,
      color: Colors.white,
    },
    errorSecondaryButtonsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: scale(10),
    },
    errorHalfButton: {
      flex: 1,
    },
  });

export default ErrorActions;


import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Button} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {btnOpacity} from '../../../theme/variables';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

interface DisconnectConfirmationSheetProps {
  institutionName?: string;
  isDisconnectionInProgress: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const DisconnectConfirmationSheet: React.FC<
  DisconnectConfirmationSheetProps
> = ({institutionName, isDisconnectionInProgress, onConfirm, onCancel}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = createStyles(Colors, Fonts, Layout);

  return (
    <View style={styles.disconnectConfirmationContainer}>
      <View style={styles.disconnectConfirmationContent}>
        <Text style={styles.disconnectConfirmationMessage}>
          Are you sure you want to disconnect {institutionName} ?. This will
          remove all linked accounts and stop syncing transactions.
        </Text>
      </View>

      <View style={styles.disconnectConfirmationButtonsContainer}>
        <Button
          testID="btn-confirm-disconnect"
          label={isDisconnectionInProgress ? 'Removing...' : 'Remove'}
          withGradient={false}
          onPress={onConfirm}
          disabled={isDisconnectionInProgress}
          textStyle={{color: Colors.backgroundColor}}
          style={styles.disconnectConfirmationButton}
        />

        <TouchableOpacity
          onPress={onCancel}
          testID="btn-cancel-disconnect"
          disabled={isDisconnectionInProgress}
          style={styles.disconnectCancelButton}
          activeOpacity={btnOpacity}>
          <Text style={styles.disconnectCancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const createStyles = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    disconnectConfirmationContainer: {
      // paddingVertical: verticalScale(20),
    },
    disconnectConfirmationContent: {
      marginBottom: verticalScale(20),
    },
    disconnectConfirmationTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      // textAlign: 'center',
      // marginBottom: verticalScale(12),
    },
    disconnectConfirmationMessage: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      // lineHeight: scale(14),
    },
    disconnectConfirmationButtonsContainer: {
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      ...Layout.row,
      paddingRight: scale(10),
    },
    disconnectConfirmationButton: {
      width: scale(140),
      borderRadius: scale(100),
      paddingVertical: verticalScale(12),
      // paddingHorizontal: scale(0),
      backgroundColor: Colors.lightRed,
      marginBottom: verticalScale(12),
    },
    disconnectConfirmationButtonDisabled: {
      backgroundColor: Colors.lightRed,
      opacity: 0.6,
    },
    disconnectCancelButton: {
      alignSelf: 'center',
      paddingVertical: verticalScale(8),
      // backgroundColor: 'red',
    },
    disconnectCancelText: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.textGrey,
    },
  });

export default DisconnectConfirmationSheet;

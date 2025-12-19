import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Button} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

interface ErrorActionsProps {
  onGoBack: () => void;
}

const ErrorActions: React.FC<ErrorActionsProps> = ({onGoBack}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.statusButtonsContainer}>
      <Button
        label="Go Back"
        onPress={onGoBack}
        style={styles.statusPrimaryButton}
        textStyle={styles.statusButtonTextStyle}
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
    statusButtonsContainer: {
      flex: 1,
      marginTop: verticalScale(30),
    },
    statusPrimaryButton: {
      borderRadius: scale(100),
    },
    statusSecondaryButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    statusButtonTextStyle: {
      ...Fonts.sz16,
      ...Fonts.font600,
    },
    statusSecondaryButtonTextStyle: {
      ...Fonts.sz16,
      ...Fonts.font500,
      color: Colors.white,
    },
    errorSecondaryButtonsRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      gap: scale(10),
    },
    errorHalfButton: {
      flex: 1,
    },
  });

export default ErrorActions;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

interface PlaidAccountsHeaderProps {
  headerText: string;
  accountCount: number;
  compact: boolean;
  isLinking: boolean;
  onAddBank: () => void;
}

const PlaidAccountsHeader: React.FC<PlaidAccountsHeaderProps> = ({
  headerText,
  accountCount,
  compact,
  isLinking,
  onAddBank,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerLeft}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.headingText}>My Banks</Text>
          <TouchableOpacity
            style={styles.addBankButton}
            onPress={onAddBank}
            disabled={isLinking}
            activeOpacity={0.7}>
            {isLinking ? (
              <ActivityIndicator size="small" color={Colors.primaryColor} />
            ) : (
              <>
                <MaterialCommunityIcons
                  name="plus-circle"
                  size={16}
                  color={Colors.primaryColor}
                />
                <Text style={styles.addBankButtonText}>Add Bank</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
        <Text style={styles.subTextStyles}>
          Manage and sync your bank account securely.
        </Text>
        {/* <Text style={styles.subTextStyles}>
          {accountCount} {accountCount === 1 ? 'bank' : 'banks'} connected
        </Text> */}
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    headerContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginBottom: verticalScale(16),
    },
    headerLeft: {
      flex: 1,
    },
    headingText: {
      ...Fonts.sz24,
      ...Fonts.font600,
      color: Colors.white,
    },
    subTextStyles: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.textGrey,
    },
    addBankButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.backgroundColor2,
      paddingHorizontal: scale(16),
      // paddingVertical: verticalScale(10),
      // width: scale(120),
      height: scale(34),
      borderRadius: scale(30),
      ...Layout.justifyContentCenter,
      gap: scale(8),
      borderWidth: scale(1),
      borderColor: Colors.primaryColor,
    },
    addBankButtonText: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
  });

export default PlaidAccountsHeader;

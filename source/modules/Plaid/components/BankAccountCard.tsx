import {View, Text, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {BankAccountCardProps} from '../types';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

const BankAccountCard: React.FC<BankAccountCardProps> = ({
  account,
  onPress,
  onDelete,
  showActions = true,
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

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

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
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
export default BankAccountCard;

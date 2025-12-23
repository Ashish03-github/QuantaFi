/**
 * DuplicateConfirmationBottomSheet Component
 * User confirmation UI for duplicate transaction merging
 * Side-by-side comparison with similarity score
 */

import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import BottomSheet from '../../../components/common/BottomSheet';
import {Button} from '../../../components/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {DuplicateConfirmationBottomSheetProps} from '../types';

const DuplicateConfirmationBottomSheet: React.FC<
  DuplicateConfirmationBottomSheetProps
> = ({visible, duplicate, transaction1, transaction2, onKeepBoth, onMerge, onDismiss, onClose}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const formatCurrency = (amount: number) => {
    return `$${Math.abs(amount).toFixed(2)}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getSimilarityColor = (score: number) => {
    if (score >= 90) return Colors.green;
    if (score >= 70) return Colors.primaryColor;
    if (score >= 50) return Colors.orange;
    return Colors.lightRed;
  };

  const getSimilarityLabel = (matchType: string) => {
    switch (matchType) {
      case 'exact':
        return 'Exact Match';
      case 'high':
        return 'High Confidence';
      case 'medium':
        return 'Medium Confidence';
      case 'low':
        return 'Low Confidence';
      default:
        return 'Match';
    }
  };

  return (
    <BottomSheet
      open={visible}
      title="Duplicate Transaction"
      height={600}
      onClose={onClose}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        {/* Similarity Score */}
        <View style={styles.similarityContainer}>
          <View style={styles.similarityBadge}>
            <Text style={[styles.similarityScore, {color: getSimilarityColor(duplicate.similarityScore)}]}>
              {Math.round(duplicate.similarityScore)}%
            </Text>
            <Text style={styles.similarityLabel}>
              {getSimilarityLabel(duplicate.matchType)}
            </Text>
          </View>
        </View>

        {/* Match Reasons */}
        <View style={styles.reasonsContainer}>
          <Text style={styles.reasonsTitle}>Match Reasons:</Text>
          {duplicate.matchReasons.map((reason, index) => (
            <View key={index} style={styles.reasonItem}>
              <Icon name="check-circle" size={16} color={Colors.green} />
              <Text style={styles.reasonText}>{reason}</Text>
            </View>
          ))}
        </View>

        {/* Transaction Comparison */}
        <View style={styles.comparisonContainer}>
          {/* Transaction 1 */}
          <View style={[styles.transactionCard, styles.transaction1]}>
            <Text style={styles.transactionTitle}>Transaction 1</Text>
            
            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Merchant</Text>
              <Text style={styles.detailValue} numberOfLines={2}>
                {transaction1.name}
              </Text>
            </View>

            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Amount</Text>
              <Text style={[styles.detailValue, {color: transaction1.amount < 0 ? Colors.green : Colors.lightRed}]}>
                {transaction1.amount < 0 ? '+' : '-'}
                {formatCurrency(transaction1.amount)}
              </Text>
            </View>

            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(transaction1.date)}</Text>
            </View>

            {transaction1.pending && (
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>Pending</Text>
              </View>
            )}
          </View>

          {/* VS Divider */}
          <View style={styles.vsDivider}>
            <Text style={styles.vsText}>VS</Text>
          </View>

          {/* Transaction 2 */}
          <View style={[styles.transactionCard, styles.transaction2]}>
            <Text style={styles.transactionTitle}>Transaction 2</Text>
            
            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Merchant</Text>
              <Text style={styles.detailValue} numberOfLines={2}>
                {transaction2.name}
              </Text>
            </View>

            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Amount</Text>
              <Text style={[styles.detailValue, {color: transaction2.amount < 0 ? Colors.green : Colors.lightRed}]}>
                {transaction2.amount < 0 ? '+' : '-'}
                {formatCurrency(transaction2.amount)}
              </Text>
            </View>

            <View style={styles.transactionDetail}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(transaction2.date)}</Text>
            </View>

            {transaction2.pending && (
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>Pending</Text>
              </View>
            )}
          </View>
        </View>

        {/* Information */}
        <View style={styles.infoContainer}>
          <Icon name="information" size={16} color={Colors.primaryColor} />
          <Text style={styles.infoText}>
            Merging will keep the most recent transaction and remove the duplicate.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Button
            label="Merge Duplicates"
            withGradient={true}
            onPress={() => onMerge(transaction1.transactionId)}
            style={styles.mergeButton}
            icon={<Icon name="merge" size={20} color={Colors.white} />}
          />

          <View style={styles.secondaryButtonsRow}>
            <Button
              label="Keep Both"
              withGradient={false}
              onPress={onKeepBoth}
              style={styles.keepBothButton}
              containerStyle={{flex: 1, marginRight: scale(8)}}
            />

            <Button
              label="Dismiss"
              withGradient={false}
              onPress={onDismiss}
              style={styles.dismissButton}
              containerStyle={{flex: 1, marginLeft: scale(8)}}
            />
          </View>
        </View>
      </ScrollView>
    </BottomSheet>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(20),
    },
    similarityContainer: {
      ...Layout.alignItemsCenter,
      marginVertical: verticalScale(16),
    },
    similarityBadge: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(50),
      paddingVertical: verticalScale(12),
      paddingHorizontal: scale(24),
      ...Layout.alignItemsCenter,
    },
    similarityScore: {
      ...Fonts.sz32,
      ...Fonts.font700,
    },
    similarityLabel: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.textGrey,
      marginTop: verticalScale(4),
    },
    reasonsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      padding: scale(16),
      marginBottom: verticalScale(16),
    },
    reasonsTitle: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(12),
    },
    reasonItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(8),
    },
    reasonText: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(8),
      flex: 1,
    },
    comparisonContainer: {
      marginBottom: verticalScale(16),
    },
    transactionCard: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      padding: scale(16),
      marginBottom: verticalScale(12),
    },
    transaction1: {
      borderLeftWidth: scale(3),
      borderLeftColor: Colors.primaryColor,
    },
    transaction2: {
      borderLeftWidth: scale(3),
      borderLeftColor: Colors.orange,
    },
    transactionTitle: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.textGrey,
      marginBottom: verticalScale(12),
      textTransform: 'uppercase',
    },
    transactionDetail: {
      marginBottom: verticalScale(10),
    },
    detailLabel: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.lightGrey,
      marginBottom: verticalScale(4),
    },
    detailValue: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.white,
    },
    pendingBadge: {
      backgroundColor: Colors.orange,
      paddingVertical: verticalScale(4),
      paddingHorizontal: scale(12),
      borderRadius: scale(12),
      alignSelf: 'flex-start',
      marginTop: verticalScale(8),
    },
    pendingText: {
      ...Fonts.sz11,
      ...Fonts.font600,
      color: Colors.white,
    },
    vsDivider: {
      ...Layout.alignItemsCenter,
      marginVertical: verticalScale(8),
    },
    vsText: {
      ...Fonts.sz16,
      ...Fonts.font700,
      color: Colors.textGrey,
      backgroundColor: Colors.backgroundColor,
      paddingVertical: verticalScale(6),
      paddingHorizontal: scale(16),
      borderRadius: scale(20),
    },
    infoContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      padding: scale(12),
      borderRadius: scale(8),
      marginBottom: verticalScale(20),
    },
    infoText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.primaryColor,
      marginLeft: scale(8),
      flex: 1,
      lineHeight: scale(16),
    },
    buttonsContainer: {
      marginTop: verticalScale(8),
    },
    mergeButton: {
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    secondaryButtonsRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
    },
    keepBothButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
    dismissButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
  });

export default DuplicateConfirmationBottomSheet;


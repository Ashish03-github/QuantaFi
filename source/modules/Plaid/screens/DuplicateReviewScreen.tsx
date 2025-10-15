/**
 * DuplicateReviewScreen
 * Review and manage duplicate transactions
 * Filter by confidence, bulk actions, individual comparisons
 */

import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList} from 'react-native';
import {Content, Button} from '../../../components/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import useDuplicateDetection from '../hooks/useDuplicateDetection';
import useGetBankTransactions from '../hooks/useGetBankTransactions';
import DuplicateConfirmationBottomSheet from '../components/DuplicateConfirmationBottomSheet';
import {DuplicateMatch} from '../utils/duplicateDetection';

const DuplicateReviewScreen: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const navigation = useNavigation<DrawerNavigation>();
  const {transactions} = useGetBankTransactions();
  const {
    detectedDuplicates,
    detectInTransactions,
    mergeDuplicates,
    dismissDuplicate,
    getHighConfidenceDuplicates,
    getMediumConfidenceDuplicates,
    getLowConfidenceDuplicates,
  } = useDuplicateDetection();

  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [selectedDuplicate, setSelectedDuplicate] = useState<DuplicateMatch | null>(null);
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  // Detect duplicates on mount
  useEffect(() => {
    if (transactions.length > 0) {
      detectInTransactions(transactions);
    }
  }, [transactions, detectInTransactions]);

  const getFilteredDuplicates = () => {
    switch (filter) {
      case 'high':
        return getHighConfidenceDuplicates();
      case 'medium':
        return getMediumConfidenceDuplicates();
      case 'low':
        return getLowConfidenceDuplicates();
      default:
        return detectedDuplicates;
    }
  };

  const filteredDuplicates = getFilteredDuplicates();

  const handleDuplicatePress = (duplicate: DuplicateMatch) => {
    setSelectedDuplicate(duplicate);
    setShowBottomSheet(true);
  };

  const handleMerge = async (primaryId: string) => {
    if (!selectedDuplicate) return;
    
    const duplicateId =
      selectedDuplicate.transaction1.transactionId === primaryId
        ? selectedDuplicate.transaction2.transactionId
        : selectedDuplicate.transaction1.transactionId;

    await mergeDuplicates(primaryId, [duplicateId]);
    setShowBottomSheet(false);
    setSelectedDuplicate(null);
  };

  const handleKeepBoth = () => {
    if (!selectedDuplicate) return;
    dismissDuplicate(
      selectedDuplicate.transaction1.transactionId,
      selectedDuplicate.transaction2.transactionId,
    );
    setShowBottomSheet(false);
    setSelectedDuplicate(null);
  };

  const handleDismiss = () => {
    if (!selectedDuplicate) return;
    dismissDuplicate(
      selectedDuplicate.transaction1.transactionId,
      selectedDuplicate.transaction2.transactionId,
    );
    setShowBottomSheet(false);
    setSelectedDuplicate(null);
  };

  const formatCurrency = (amount: number) => {
    return `$${Math.abs(amount).toFixed(2)}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getSimilarityColor = (score: number) => {
    if (score >= 90) return Colors.green;
    if (score >= 70) return Colors.primaryColor;
    if (score >= 50) return Colors.orange;
    return Colors.lightRed;
  };

  const renderDuplicateItem = ({item}: {item: DuplicateMatch}) => (
    <TouchableOpacity
      style={styles.duplicateCard}
      onPress={() => handleDuplicatePress(item)}
      activeOpacity={0.7}>
      {/* Similarity Badge */}
      <View style={[styles.similarityBadge, {borderColor: getSimilarityColor(item.similarityScore)}]}>
        <Text style={[styles.similarityText, {color: getSimilarityColor(item.similarityScore)}]}>
          {Math.round(item.similarityScore)}%
        </Text>
      </View>

      {/* Transaction Comparison */}
      <View style={styles.comparisonRow}>
        <View style={styles.transactionColumn}>
          <Text style={styles.merchantName} numberOfLines={1}>
            {item.transaction1.name}
          </Text>
          <Text style={styles.dateText}>{formatDate(item.transaction1.date)}</Text>
          <Text style={[styles.amountText, {color: item.transaction1.amount < 0 ? Colors.green : Colors.lightRed}]}>
            {formatCurrency(item.transaction1.amount)}
          </Text>
        </View>

        <Icon name="approximately-equal" size={24} color={Colors.textGrey} />

        <View style={styles.transactionColumn}>
          <Text style={styles.merchantName} numberOfLines={1}>
            {item.transaction2.name}
          </Text>
          <Text style={styles.dateText}>{formatDate(item.transaction2.date)}</Text>
          <Text style={[styles.amountText, {color: item.transaction2.amount < 0 ? Colors.green : Colors.lightRed}]}>
            {formatCurrency(item.transaction2.amount)}
          </Text>
        </View>
      </View>

      {/* Match Type Badge */}
      <View style={[styles.matchTypeBadge, {backgroundColor: getSimilarityColor(item.similarityScore) + '20'}]}>
        <Text style={[styles.matchTypeText, {color: getSimilarityColor(item.similarityScore)}]}>
          {item.matchType.toUpperCase()} MATCH
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <Content headerText="Duplicate Review" noBottom={true}>
      <View style={styles.container}>
        {/* Statistics Header */}
        <View style={styles.statsHeader}>
          <View style={styles.statsHeaderItem}>
            <Text style={styles.statsHeaderValue}>{detectedDuplicates.length}</Text>
            <Text style={styles.statsHeaderLabel}>Total Duplicates</Text>
          </View>
          <View style={styles.statsHeaderItem}>
            <Text style={[styles.statsHeaderValue, {color: Colors.green}]}>
              {getHighConfidenceDuplicates().length}
            </Text>
            <Text style={styles.statsHeaderLabel}>High Confidence</Text>
          </View>
          <View style={styles.statsHeaderItem}>
            <Text style={[styles.statsHeaderValue, {color: Colors.primaryColor}]}>
              {getMediumConfidenceDuplicates().length}
            </Text>
            <Text style={styles.statsHeaderLabel}>Medium</Text>
          </View>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
            onPress={() => setFilter('all')}
            activeOpacity={0.7}>
            <Text style={[styles.filterTabText, filter === 'all' && styles.filterTabTextActive]}>
              All ({detectedDuplicates.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterTab, filter === 'high' && styles.filterTabActive]}
            onPress={() => setFilter('high')}
            activeOpacity={0.7}>
            <Text style={[styles.filterTabText, filter === 'high' && styles.filterTabTextActive]}>
              High ({getHighConfidenceDuplicates().length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterTab, filter === 'medium' && styles.filterTabActive]}
            onPress={() => setFilter('medium')}
            activeOpacity={0.7}>
            <Text style={[styles.filterTabText, filter === 'medium' && styles.filterTabTextActive]}>
              Medium ({getMediumConfidenceDuplicates().length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterTab, filter === 'low' && styles.filterTabActive]}
            onPress={() => setFilter('low')}
            activeOpacity={0.7}>
            <Text style={[styles.filterTabText, filter === 'low' && styles.filterTabTextActive]}>
              Low ({getLowConfidenceDuplicates().length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Duplicate List */}
        {filteredDuplicates.length > 0 ? (
          <FlatList
            data={filteredDuplicates}
            renderItem={renderDuplicateItem}
            keyExtractor={(item, index) =>
              `${item.transaction1.transactionId}-${item.transaction2.transactionId}-${index}`
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyState}>
            <Icon name="check-circle" size={64} color={Colors.green} />
            <Text style={styles.emptyStateTitle}>No Duplicates Found</Text>
            <Text style={styles.emptyStateMessage}>
              {filter === 'all'
                ? 'All transactions are unique!'
                : `No ${filter} confidence duplicates found`}
            </Text>
          </View>
        )}

        {/* Bottom Sheet for Duplicate Confirmation */}
        {selectedDuplicate && (
          <DuplicateConfirmationBottomSheet
            visible={showBottomSheet}
            duplicate={{
              transaction1Id: selectedDuplicate.transaction1.transactionId,
              transaction2Id: selectedDuplicate.transaction2.transactionId,
              similarityScore: selectedDuplicate.similarityScore,
              matchType: selectedDuplicate.matchType,
              matchReasons: selectedDuplicate.matchReasons,
              status: 'pending',
            }}
            transaction1={selectedDuplicate.transaction1}
            transaction2={selectedDuplicate.transaction2}
            onKeepBoth={handleKeepBoth}
            onMerge={handleMerge}
            onDismiss={handleDismiss}
            onClose={() => setShowBottomSheet(false)}
          />
        )}
      </View>
    </Content>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    statsHeader: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginHorizontal: scale(16),
      marginTop: verticalScale(16),
      marginBottom: verticalScale(16),
    },
    statsHeaderItem: {
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    statsHeaderValue: {
      ...Fonts.sz24,
      ...Fonts.font700,
      color: Colors.white,
    },
    statsHeaderLabel: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(4),
    },
    filterContainer: {
      ...Layout.row,
      paddingHorizontal: scale(16),
      marginBottom: verticalScale(16),
      gap: scale(8),
    },
    filterTab: {
      flex: 1,
      paddingVertical: verticalScale(10),
      paddingHorizontal: scale(12),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      ...Layout.alignItemsCenter,
    },
    filterTabActive: {
      backgroundColor: Colors.primaryColor,
    },
    filterTabText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.textGrey,
    },
    filterTabTextActive: {
      color: Colors.backgroundColor,
      ...Fonts.font600,
    },
    listContent: {
      paddingHorizontal: scale(16),
      paddingBottom: verticalScale(20),
    },
    duplicateCard: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(12),
    },
    similarityBadge: {
      position: 'absolute',
      top: scale(12),
      right: scale(12),
      width: scale(52),
      height: scale(52),
      borderRadius: scale(26),
      borderWidth: scale(3),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.backgroundColor,
    },
    similarityText: {
      ...Fonts.sz14,
      ...Fonts.font700,
    },
    comparisonRow: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginTop: verticalScale(8),
    },
    transactionColumn: {
      flex: 1,
    },
    merchantName: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    dateText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginBottom: verticalScale(2),
    },
    amountText: {
      ...Fonts.sz15,
      ...Fonts.font600,
    },
    matchTypeBadge: {
      alignSelf: 'flex-start',
      paddingVertical: verticalScale(4),
      paddingHorizontal: scale(10),
      borderRadius: scale(12),
      marginTop: verticalScale(12),
    },
    matchTypeText: {
      ...Fonts.sz10,
      ...Fonts.font700,
    },
    emptyState: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      flex: 1,
      paddingVertical: verticalScale(80),
    },
    emptyStateTitle: {
      ...Fonts.sz20,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(16),
      textAlign: 'center',
    },
    emptyStateMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(8),
      textAlign: 'center',
      paddingHorizontal: scale(40),
    },
  });

export default DuplicateReviewScreen;


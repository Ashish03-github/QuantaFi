/**
 * DuplicateReviewScreen (Refactored)
 * Review and manage duplicate transactions
 * Filter by confidence, bulk actions, individual comparisons
 */

import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet} from 'react-native';
import {Content} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import useDuplicateDetection from '../hooks/useDuplicateDetection';
import useGetBankTransactions from '../hooks/useGetBankTransactions';
import DuplicateConfirmationBottomSheet from '../components/DuplicateConfirmationBottomSheet';
import {DuplicateMatch} from '../utils/duplicateDetection';
import {
  DuplicateStatistics,
  DuplicateFilterTabs,
  DuplicateCard,
  DuplicateEmptyState,
  FilterType,
} from './DuplicateReviewComponents';

const DuplicateReviewScreen: React.FC = () => {
  const {Colors} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);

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

  const [filter, setFilter] = useState<FilterType>('all');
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

  return (
    <Content headerText="Duplicate Review" noBottom={true}>
      <View style={styles.container}>
        <DuplicateStatistics
          totalDuplicates={detectedDuplicates.length}
          highConfidence={getHighConfidenceDuplicates().length}
          mediumConfidence={getMediumConfidenceDuplicates().length}
        />

        <DuplicateFilterTabs
          selectedFilter={filter}
          onFilterChange={setFilter}
          counts={{
            all: detectedDuplicates.length,
            high: getHighConfidenceDuplicates().length,
            medium: getMediumConfidenceDuplicates().length,
            low: getLowConfidenceDuplicates().length,
          }}
        />

        {filteredDuplicates.length > 0 ? (
          <FlatList
            data={filteredDuplicates}
            renderItem={({item}) => (
              <DuplicateCard duplicate={item} onPress={handleDuplicatePress} />
            )}
            keyExtractor={(item, index) =>
              `${item.transaction1.transactionId}-${item.transaction2.transactionId}-${index}`
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <DuplicateEmptyState filter={filter} />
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

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    listContent: {
      paddingBottom: verticalScale(20),
    },
  });

export default DuplicateReviewScreen;

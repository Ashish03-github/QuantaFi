import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {Content} from '../../../components/common';
import {useRoute, RouteProp} from '@react-navigation/native';
import {AllTransactionsContent} from '../components';
import {scale, verticalScale} from '../../../theme/scale';
import DuplicateTransactionsBottomSheet from '../components/DuplicateTransactionsBottomSheet';

type AllTransactionsScreenRouteParams = {
  itemId?: string;
  accountId?: string;
  institutionName?: string;
  useMockData?: boolean;
  isImporting?: boolean;
  importProgress?: {
    current: number;
    total: number;
  };
};

type AllTransactionsScreenRouteProp = RouteProp<
  {params: AllTransactionsScreenRouteParams},
  'params'
>;

const AllTransactionsScreen: React.FC = () => {
  const route = useRoute<AllTransactionsScreenRouteProp>();
  const {
    itemId,
    accountId,
    institutionName,
    useMockData = false,
    isImporting = false,
    importProgress,
  } = route.params || {};

  const [showDuplicateBottomSheet, setShowDuplicateBottomSheet] =
    useState(false);

  const handleImport = (months: number) => {
    console.log('Import transactions for months:', months);
    // This will be handled by the parent or through navigation params
    // For now, just log it
  };

  const handleReviewDuplicates = () => {
    setShowDuplicateBottomSheet(true);
  };

  const handleCloseDuplicateBottomSheet = () => {
    setShowDuplicateBottomSheet(false);
  };

  return (
    <>
      <Content
        containerPadding={1}
        headerText={
          institutionName
            ? `${institutionName} Transactions`
            : 'All Transactions'
        }>
        <View style={styles.contentWrapper}>
          <AllTransactionsContent
            itemId={itemId}
            accountId={accountId}
            useMockData={useMockData}
            // isImporting={isImporting}
            isImporting={true}
            // importProgress={importProgress}
            importProgress={{
              current: 50,
              total: 400,
            }}
            onImport={handleImport}
            onReviewDuplicates={handleReviewDuplicates}
          />
        </View>
      </Content>

      {/* Duplicate Transactions Bottom Sheet - Rendered outside Content */}
      <DuplicateTransactionsBottomSheet
        visible={showDuplicateBottomSheet}
        onClose={handleCloseDuplicateBottomSheet}
        onRefresh={() => {
          // Refresh can be handled here if needed
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: scale(12),
    paddingTop: verticalScale(8),
  },
});

export default AllTransactionsScreen;

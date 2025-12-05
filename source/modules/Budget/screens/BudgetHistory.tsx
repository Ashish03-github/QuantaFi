import React, {useState} from 'react';
import {View} from 'react-native';
import {Content} from '../../../components/common';
import useBudgetHistory from '../hooks/useBudgetHistory';
import {HistoryItemList} from '../components/history';
import {useRoute} from '@react-navigation/native';
import {exportCSV} from '../utils/csvFileExportHelper';
import useToast from '../../../hooks/useToast';

const BudgetHistoryScreen = () => {
  const route = useRoute();
  const routeParams = route.params as {budgetId?: string} | undefined;
  const budgetId = routeParams?.budgetId;

  const {getBudgetHistoryLoading, budgetHistory} = useBudgetHistory({
    budgetId,
  });
  const [exportLoading, setExportLoading] = useState(false);
  const {showToast} = useToast();

  const handleExportCSV = async () => {
    if (!budgetHistory || budgetHistory.length === 0) {
      showToast('warning', 'No budget history available to export');
      return;
    }

    try {
      setExportLoading(true);
      await exportCSV(budgetHistory);
    } catch (error: any) {
      console.error('Export error:', error);
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <Content
      headerText="Budget Edit History"
      bottomButtonLabel="Export History (CSV)"
      bottomButtonLoading={exportLoading}
      bottomButtonOnPress={handleExportCSV}>
      <View style={{flex: 1}}>
        <HistoryItemList
          budgetHistory={budgetHistory}
          loading={getBudgetHistoryLoading}
        />
      </View>
    </Content>
  );
};

export default BudgetHistoryScreen;

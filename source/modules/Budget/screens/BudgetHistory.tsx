import React from 'react';
import {View} from 'react-native';
import {Content} from '../../../components/common';
import useBudgetHistory from '../hooks/useBudgetHistory';
import {HistoryItemList} from '../components/history';
import {useRoute} from '@react-navigation/native';

const BudgetHistoryScreen = () => {
  const route = useRoute();
  // Get budgetId from route params passed from parent component
  const routeParams = route.params as {budgetId?: string} | undefined;
  const budgetId = routeParams?.budgetId;

  const {getBudgetHistoryLoading, budgetHistory} = useBudgetHistory({
    budgetId,
  });

  return (
    <Content
      headerText="Budget Edit History"
      bottomButtonLabel="Export History (CSV)"
      bottomButtonLoading={false}>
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

import React from 'react';
import {View} from 'react-native';
import {Content} from '../../../components/common';
import useBudgetHistory from '../hooks/useBudgetHistory';
import {HistoryItemList} from '../components/history';

const BudgetHistoryScreen = () => {
  const {getBudgetHistoryLoading, budgetHistory} = useBudgetHistory();

  return (
    <Content
      headerText="Budget Edit History"
      bottomButtonLabel="Export History (CSV)"
      bottomButtonOnPress={() => {}}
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

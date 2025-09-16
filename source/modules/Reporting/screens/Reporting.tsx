import {ScrollView, View} from 'react-native';
import React from 'react';
import {Content} from '../../../components/common';
import {
  ActualVsProjectedExpenses,
  BudgetTrendChart,
  SummaryReport,
} from '../components';

const Reporting = () => {
  return (
    <Content headerText="Reporting">
      <View style={{flex: 1}}>
        <BudgetTrendChart />

        <ActualVsProjectedExpenses />

        <SummaryReport />
      </View>
    </Content>
  );
};

export default Reporting;

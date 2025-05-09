import {ScrollView} from 'react-native';
import React from 'react';
import {Content} from '../components/common';
import {
  ActualVsProjectedExpenses,
  BudgetTrendChart,
  SummaryReport,
} from '../components/pages/Reporting';
import {SCREEN_HEIGHT} from '../theme/layout';

const Reporting = () => {
  return (
    <Content headerText="Reporting">
      <ScrollView
        showsVerticalScrollIndicator={false}
        // style={{ height: SCREEN_HEIGHT - scale(230) }}
        style={{height: SCREEN_HEIGHT - 200}}>
        <BudgetTrendChart />

        <ActualVsProjectedExpenses />

        <SummaryReport />
      </ScrollView>
    </Content>
  );
};

export default Reporting;

import {ScrollView, View} from 'react-native';
import React from 'react';
import {BannerAdComponent, Content} from '../components/common';
import {
  ActualVsProjectedExpenses,
  BudgetTrendChart,
  SummaryReport,
} from '../components/pages/Reporting';
const Reporting = () => {
  return (
    <Content headerText="Reporting">
      <View style={{flex: 1}}>
        <BudgetTrendChart />

        <BannerAdComponent />

        <ActualVsProjectedExpenses />

        <SummaryReport />
      </View>
    </Content>
  );
};

export default Reporting;

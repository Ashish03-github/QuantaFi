import {ScrollView, View} from 'react-native';
import React from 'react';
import {Content} from '../components/common';
import {
  ActualVsProjectedExpenses,
  BudgetTrendChart,
  SummaryReport,
} from '../components/pages/Reporting';
import {SCREEN_HEIGHT} from '../theme/layout';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const Reporting = () => {
  return (
    <Content headerText="Reporting">
      <View style={{flex:1}}>
          
        <BudgetTrendChart />

        <ActualVsProjectedExpenses />

        <SummaryReport />
      </View>
    </Content>
  );
};

export default Reporting;

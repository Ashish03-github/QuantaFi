import {ScrollView} from 'react-native';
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
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={{height: SCREEN_HEIGHT - 200}}>
          
        <BudgetTrendChart />

        <ActualVsProjectedExpenses />

        <SummaryReport />
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default Reporting;

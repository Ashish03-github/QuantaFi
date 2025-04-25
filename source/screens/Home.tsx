import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {Button, Content} from '../components/common';
import { DebtStatusSection, MonthlyBudgetAndExpensesList, RecentExpensesSection, UpcomingBillSection, useDashboardStyle, Welcome } from '../components/pages/Home';
import BudgetSection from '../components/pages/Home/BudgetSection';

const HomeScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const { styles } = useDashboardStyle()

  return (
    <Content containerPadding={1} >
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>

        <Welcome />

        <MonthlyBudgetAndExpensesList />

        <BudgetSection />

        <DebtStatusSection />

        <UpcomingBillSection />

        <RecentExpensesSection />

        <Button label='Reporting' style={{marginTop:20, marginHorizontal:20}} onPress={()=>navigation.navigate('Reporting')} />
        
      </ScrollView>
    </Content>
  );
};

export default HomeScreen;

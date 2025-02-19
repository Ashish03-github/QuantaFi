import React, {useCallback} from 'react';
import {Content} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {useGetCategory, useGetOrSaveBudget, useTheme} from '../hooks';
import {
  BudgetChart,
  BudgetData,
  BudgetTable,
  useBudgetStyles,
} from '../components/pages/BudgetTracking';
import {ScrollView} from 'react-native';
import {SCREEN_HEIGHT} from '../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import {ISaveBudgetReq} from '../hooks/index.type';

const BudgetTrackingScreen = () => {
  const [currentBudget, setCurrentBudget] = React.useState<
    'Monthly' | 'Yearly'
  >('Monthly');
  const [budgetItems, setBudgetItems] = React.useState<
    {name: string; amount: string}[]
  >([
    {name: 'Food', amount: '5000'},
    {name: 'Rent', amount: '15000'},
    {name: 'Utilities', amount: '3500'},
    {name: 'Entertainment', amount: '2300'},
  ]);

  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getCategoriesLoading, getCategories} = useGetCategory();
  const {getOrSaveBudgetLoading, getOrSaveBudget} = useGetOrSaveBudget({
    noToast: true,
  });

  useFocusEffect(
    useCallback(() => {
      const formData: ISaveBudgetReq = {
        period: currentBudget,
        month: 'February',
        year: 2025,
      };
      getOrSaveBudget(formData);
    }, []),
  );

  const buttons: ButtonProps[] = [
    {
      label: 'Monthly',
      withGradient: false,
      style: [
        styles.button,
        {
          borderColor:
            currentBudget === 'Monthly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Monthly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => setCurrentBudget('Monthly'),
    },
    {
      label: 'Yearly',
      withGradient: false,
      style: [
        styles.button,
        {
          marginLeft: 5,
          borderColor:
            currentBudget === 'Yearly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Yearly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => setCurrentBudget('Yearly'),
    },
  ];

  return (
    <Content headerText="Budget Tracking">
      <ScrollView
        style={{height: SCREEN_HEIGHT - 200}}
        showsVerticalScrollIndicator={false}>
        <BudgetData buttons={buttons} budgetItems={budgetItems} />
        <BudgetChart />
        <BudgetTable />
      </ScrollView>
    </Content>
  );
};

export default BudgetTrackingScreen;

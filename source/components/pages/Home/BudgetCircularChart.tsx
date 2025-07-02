import {View, Text} from 'react-native';
import React from 'react';
import {CircularProgressBase} from 'react-native-circular-progress-indicator';
import {useTheme} from '../../../hooks';
import {Home} from '../../../../assets/icons';
import {CategoryExpenditure} from '../../../hooks/index.type';
import { scale } from '../../../theme/scale';

const calculateProgress = (spent: number, budgeted: number) => {
  if (!budgeted || budgeted <= 0) return 0;
  const rawProgress = (spent / budgeted) * 100;
  return Math.min(Math.max(rawProgress, 0), 100);
};

const BudgetCircularChart = ({data}: {data: CategoryExpenditure[]}) => {
  //console.log(data);

  const {Colors} = useTheme();

  const getBgColor = (data: CategoryExpenditure, index: number) => {
    const colors = [
      Colors.darkGreen,
      Colors.darkOrange,
      Colors.backgroundColor2,
    ];
    return colors[index];
  };

  const renderCircle = (
    dataItem: CategoryExpenditure,
    index: number,
    radius: number,
    children?: React.ReactNode,
  ) => {
    const progress = calculateProgress(
      dataItem?.totalSpent,
      dataItem?.budgeted,
    );
    const hasValidBudget = dataItem?.budgeted && dataItem?.budgeted > 0;

    return (
      <CircularProgressBase
        value={progress ? progress : 0.1}
        radius={radius}
        activeStrokeWidth={hasValidBudget ? 25 : 10}
        inActiveStrokeWidth={25}
        inActiveStrokeOpacity={0.2}
        inActiveStrokeColor={Colors.backgroundColor2}
        activeStrokeColor={
          hasValidBudget ? getBgColor(dataItem, index) : 'transparent'
        }>
        {children}
      </CircularProgressBase>
    );
  };

  return renderCircle(
    data[0],
    0,
    scale(70),
    renderCircle(data[1], 1, scale(45), renderCircle(data[2], 2, scale(20))),
  );
};

export default BudgetCircularChart;

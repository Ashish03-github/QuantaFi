import { View, Text } from 'react-native'
import React from 'react'
import { CircularProgressBase } from 'react-native-circular-progress-indicator';
import { useTheme } from '../../../hooks';
import { Home } from '../../../../assets/icons';
import { CategoryExpenditure } from '../../../hooks/index.type';


const calculateProgress = (spent: number, budgeted: number) => {
    // console.log(spent, budgeted);
    
    if (!budgeted || budgeted === 0) return 0;
    return Math.min((spent / budgeted) * 100, 100);
};

const props = {
    activeStrokeWidth: 25,
    inActiveStrokeWidth: 25,
    inActiveStrokeOpacity: 0.2
};

const BudgetCircularChart = ({data}:{data:CategoryExpenditure[]}) => {

    const { Colors } = useTheme()
    const getBgColor = (data:CategoryExpenditure, index:number) => {
        const colors = ['#006D32', '#B84B38', '#002C38']
        let color = colors[0]
        if (data?.totalSpent > data?.budgeted) {
          color = colors[1]
        } else if (data?.totalSpent <= data?.budgeted) {
          color = colors[0]
        }
        return color
    };

    const renderCircle = (
        dataItem: CategoryExpenditure,
        index: number,
        radius: number,
        children?: React.ReactNode
      ) => {
        const progress = calculateProgress(dataItem?.totalSpent, dataItem?.budgeted);
        const hasValidBudget = dataItem?.budgeted && dataItem?.budgeted > 0;
      
        return (
          <CircularProgressBase
            value={ progress ?  progress : 0.1}
            radius={radius}
            activeStrokeWidth={hasValidBudget ? 25 : 10}
            inActiveStrokeWidth={25}
            inActiveStrokeOpacity={0.2}
            inActiveStrokeColor={Colors.backgroundColor2}
            activeStrokeColor={hasValidBudget ? getBgColor(dataItem, index) : 'transparent'}
          >
            {children}
          </CircularProgressBase>
        );
    };
      

    return (
        renderCircle(data[0], 0, 70,
        renderCircle(data[1], 1, 45,
        renderCircle(data[2], 2, 20)))
    )
}

export default BudgetCircularChart
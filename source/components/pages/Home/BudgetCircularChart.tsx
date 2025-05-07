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

    return (
        <CircularProgressBase
            {...props}
            value={calculateProgress(data[0]?.totalSpent, data[0]?.budgeted)}
            radius={70}
            activeStrokeColor={getBgColor(data[0],0)}
            inActiveStrokeColor={Colors.backgroundColor2}
        >
            <CircularProgressBase
                {...props}
                value={calculateProgress(data[1]?.totalSpent, data[1]?.budgeted)}
                radius={45}
                activeStrokeColor={getBgColor(data[1],1)}
                inActiveStrokeColor={Colors.backgroundColor2}
            >
                <CircularProgressBase
                {...props}
                value={calculateProgress(data[2]?.totalSpent, data[2]?.budgeted)}
                radius={20}
                activeStrokeColor={getBgColor(data[2],2)}
                inActiveStrokeColor={Colors.backgroundColor2}
                />
            </CircularProgressBase>
        </CircularProgressBase>
    )
}

export default BudgetCircularChart
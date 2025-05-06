import { View, Text } from 'react-native'
import React from 'react'
import { CircularProgressBase } from 'react-native-circular-progress-indicator';
import { useTheme } from '../../../hooks';
import { Home } from '../../../../assets/icons';
import { CategoryExpenditure } from '../../../hooks/index.type';


const calculateProgress = (spent: number, budgeted: number) => {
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
    return (
        <CircularProgressBase
            {...props}
            value={calculateProgress(data[0]?.totalSpent, data[0]?.budgeted)}
            radius={70}
            activeStrokeColor={Colors.darkOrange}
            inActiveStrokeColor={Colors.backgroundColor2}
        >
            <CircularProgressBase
                {...props}
                value={calculateProgress(data[1]?.totalSpent, data[1]?.budgeted)}
                radius={45}
                activeStrokeColor={Colors.darkGreen}
                inActiveStrokeColor={Colors.backgroundColor2}
            >
                <CircularProgressBase
                {...props}
                value={calculateProgress(data[2]?.totalSpent, data[2]?.budgeted)}
                radius={20}
                activeStrokeColor={Colors.darkGreen}
                inActiveStrokeColor={Colors.backgroundColor2}
                />
            </CircularProgressBase>
        </CircularProgressBase>
    )
}

export default BudgetCircularChart
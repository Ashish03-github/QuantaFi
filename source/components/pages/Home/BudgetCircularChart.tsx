import { View, Text } from 'react-native'
import React from 'react'
import { CircularProgressBase } from 'react-native-circular-progress-indicator';
import { useTheme } from '../../../hooks';
import { Home } from '../../../../assets/icons';


const props = {
    activeStrokeWidth: 25,
    inActiveStrokeWidth: 25,
    inActiveStrokeOpacity: 0.2
};

const BudgetCircularChart = () => {

    const { Colors } = useTheme()
    return (
        <CircularProgressBase
            {...props}
            value={70}
            radius={70}
            activeStrokeColor={Colors.darkOrange}
            inActiveStrokeColor={Colors.backgroundColor2}
        >
            <CircularProgressBase
                {...props}
                value={60}
                radius={45}
                activeStrokeColor={Colors.darkGreen}
                inActiveStrokeColor={Colors.backgroundColor2}
            >
                <CircularProgressBase
                    {...props}
                    value={40}
                    radius={20}
                    activeStrokeColor={Colors.darkGreen}
                    inActiveStrokeColor={Colors.backgroundColor2}
                />
            </CircularProgressBase>
        </CircularProgressBase>
    )
}

export default BudgetCircularChart
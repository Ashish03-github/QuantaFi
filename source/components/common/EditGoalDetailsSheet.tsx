import React from 'react';
import { ScrollView } from 'react-native';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency } from '../../utils/formattedText';
import Button from './Button';
import { IncDecInputBox } from '.';
import GoalBottomSheetSkeleton from './GoalBottomSheetSkeleton';
import { IActiveGoals } from '../../hooks/index.type';

interface IEditGoalDetailsSheet {
    state: IActiveGoals;
    setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
    isLoading?: boolean;
    onPress: () => void;
}

const EditGoalDetailsSheet: React.FC<IEditGoalDetailsSheet> = ({ 
    state, 
    setState, 
    isLoading, 
    onPress 
}) => {
    const { styles } = useSavingStyle();

    const handleCurrentAmountChange = (data: string) => {
        let cleaned = data.replace(/\D/g, '');

        if (cleaned.length > 1) {
            cleaned = cleaned.replace(/^0+/, '');
        }

        setState(prevVal => ({
            ...prevVal,
            values: {
                ...prevVal.values,
                currentAmount: cleaned || '0',
            },
        }));
    };

    const handleIncrement = () => {
        setState(prevVal => {
            const curr = Number(prevVal.values.currentAmount || 0) + 100;
            return {
                ...prevVal,
                values: {
                    ...prevVal.values,
                    currentAmount: curr.toString(),
                },
            };
        });
    };

    const handleDecrement = () => {
        setState(prevVal => {
            const curr = Math.max(Number(prevVal.values.currentAmount || 0) - 100, 0);
            return {
                ...prevVal,
                values: {
                    ...prevVal.values,
                    currentAmount: curr.toString(),
                },
            };
        });
    };

    if (isLoading) {
        return <GoalBottomSheetSkeleton type='Edit Goals Details' />;
    }

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.bottomSheetContainer}>
            <IncDecInputBox
                placeholder="0"
                value={formatCurrency(state.values.currentAmount, false)}
                keyboardType="number-pad"
                onChangeText={handleCurrentAmountChange}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
            />

            <Button
                label="Save"
                withGradient={false}
                onPress={onPress}
                textStyle={styles.saveButtonTextStyle}
                style={styles.saveButtonStyle}
            />
        </ScrollView>
    );
};

export default React.memo(EditGoalDetailsSheet);

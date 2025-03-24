import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import CircularProgress from '../../common/CircleProgress'
import { scale } from '../../../theme/scale'
import { useTheme } from '../../../hooks'
import Delete from '../../../../assets/icons/Delete'
import Edit from '../../../../assets/icons/Edit'
import { IActiveGoals } from '../../../hooks/index.type'
import { formatCurrency } from '../../../utils/formattedText'
import { btnOpacity } from '../../../theme/variables'
import { IGoalStateProps } from '../../../screens/Savings'
import { useZustGoalStore } from '../../../zustang'
import useGoalsStore from '../../../zustang/store/goalStore'
import useDeleteGoal from '../../../hooks/useDeleteGoal'

interface IActiveGoalCardProps {
    item: IActiveGoals;
    isDeletable?: boolean;
    // setEditable:React.Dispatch<React.SetStateAction<boolean>>;
    // setActiveBottomSheet: React.Dispatch<React.SetStateAction<"" | "AddGoals" | "EditGoals">>
    // setSelectedGoals:React.Dispatch<React.SetStateAction<IGoalStateProps>>
}

const GoalsCard: React.FC<IActiveGoalCardProps> = ({ 
    item,
    isDeletable
}) => {
    const { styles } = useSavingStyle()
    const { Colors } = useTheme()   

    // hooks
    const { deleteGoal, isDeletingInProgress } = useDeleteGoal()
    // const progressValue = parseFloat(item.percentage.replace('%', '')) / 100 || 0;
    const progressValue =  0;
    const { 
        setEditable,
        setDeletable,
        setCurrentBottomSheet, 
        setSelectedGoals, 
        setRefreshGoals
    } = useGoalsStore();

    const onEditGoalPress = () => {
        let currentGoal = {
            amount: { value: formatCurrency(item.targetAmount), error: '', numericValue: item.targetAmount },
            category: { value: item?.category || "Entertainment", error: '' },
            month: { value: item?.targetMonth || "January", error: '' },
            year: { value: item?.targetYear || "2030", error: '' },
            id:item.id
        }
        setSelectedGoals(currentGoal);
        setEditable(true);
        setCurrentBottomSheet('EditGoal');
    };

    const onDeleteGoalPress = async () => {
        setCurrentBottomSheet('DeleteGoal')
        let currentGoal = {
            amount: { value: formatCurrency(item.targetAmount), error: '', numericValue: item.targetAmount },
            category: { value: item?.category || "Entertainment", error: '' },
            month: { value: item?.targetMonth || "January", error: '' },
            year: { value: item?.targetYear || "2030", error: '' },
            id:item.id
        }
        setSelectedGoals(currentGoal);
    };
    
    
    return (
        <View style={styles.activeGoalsCardContainer}>
            <View style={styles.goalCardContainer}>
                <View style={styles.circularGraphContainer}>
                    <CircularProgress
                        size={50}
                        strokeWidth={scale(8)}
                        progress={progressValue}
                        duration={700}
                        color={Colors.primaryColor}
                        bgColor={Colors.grey}
                    />
                </View>
                <View style={styles.goalsDetailsContainer}>
                    <View style={styles.goalsMessageContainer}>
                        <Text numberOfLines={1} style={styles.goalsMessageText}>{item.name}</Text>
                    </View>

                    <View style={styles.priceEditAndDeleteContainer}>
                        <View style={styles.goalPriceContainer}>
                            <Text style={styles.regularAmountText}>
                                ${formatCurrency(item.currentAmount)}
                                <Text style={styles.goalsMessageText}>/${formatCurrency(item.targetAmount)}</Text>
                            </Text>
                        </View>
                        <View style={styles.editAndDeleteContainer}>
                            <TouchableOpacity 
                                onPress={onEditGoalPress} 
                                activeOpacity={btnOpacity} 
                                style={styles.editButton}
                            >
                                <Edit />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={onDeleteGoalPress}
                                activeOpacity={btnOpacity} 
                                style={styles.deleteButton}
                            >
                                <Delete />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default GoalsCard

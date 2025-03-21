import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useSavingStyle from './useSavingStyle'
import CircularProgress from '../../common/CircleProgress'
import { scale } from '../../../theme/scale'
import { useTheme } from '../../../hooks'
import Delete from '../../../../assets/icons/Delete'
import Edit from '../../../../assets/icons/Edit'
import { IActiveGoals } from '../../../hooks/index.type'
import { formatCurrency } from '../../../utils/formattedText'

interface IActiveGoalCardProps {
    item: IActiveGoals;
}

const GoalsCard: React.FC<IActiveGoalCardProps> = ({ item }) => {
    const { styles } = useSavingStyle()
    const { Colors } = useTheme()

    const progressValue = parseFloat(item.percentage.replace('%', '')) / 100;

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
                        <Text style={styles.goalsMessageText}>{item.name}</Text>
                    </View>
                    <View style={styles.priceEditAndDeleteContainer}>
                        <View style={styles.goalPriceContainer}>
                            <Text style={styles.regularAmountText}>
                                ${formatCurrency(item.currentAmount)}
                                <Text style={styles.goalsMessageText}>/${formatCurrency(item.targetAmount)}</Text>
                            </Text>
                        </View>
                        <View style={styles.editAndDeleteContainer}>
                            <TouchableOpacity style={styles.editButton}>
                                <Edit />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.deleteButton}>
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

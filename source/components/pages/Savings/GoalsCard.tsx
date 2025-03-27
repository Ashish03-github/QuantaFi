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
import { btnOpacity } from '../../../theme/variables'
import useGoalsStore from '../../../zustang/store/goalStore'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'

interface IActiveGoalCardProps {
    item: IActiveGoals['values'];
    isDeletable?: boolean;
    state:IActiveGoals,
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
    // setEditable:React.Dispatch<React.SetStateAction<boolean>>;
    // setActiveBottomSheet: React.Dispatch<React.SetStateAction<"" | "AddGoals" | "EditGoals">>
    // setSelectedGoals:React.Dispatch<React.SetStateAction<IGoalStateProps>>
}

const GoalsCard: React.FC<IActiveGoalCardProps> = ({ 
    item,
    isDeletable,
    state,
    setState
}) => {

    const navigation =  useNavigation<DrawerNavigation>()
    const { styles } = useSavingStyle()
    const { Colors } = useTheme()   

    // const progressValue = parseFloat(item.percentage.replace('%', '')) / 100 || 0;
    const progressValue =  0;
    const { 
        setCurrentBottomSheet, 
        setSelectedGoals, 
    } = useGoalsStore();

    const onEditGoalPress = () => {
        setState({
            values:{
                id: item?.id,
                name: item?.name,
                targetAmount: formatCurrency(item.targetAmount),
                currentAmount: item?.currentAmount,
                percentage: item?.percentage || "0.00%",
                targetMonth: item?.targetMonth || "January",
                targetYear: item?.targetYear || "2030",
                category: item?.category || "Entertainment"
            },
            errors:{
                ...state.errors
            }
        })
        setCurrentBottomSheet('EditGoal');
    };

    const onDeleteGoalPress = async () => {
        setCurrentBottomSheet('DeleteGoal')
        let currentGoal = {
            values:{
                id: item?.id,
                name: item?.name,
                targetAmount: formatCurrency(item.targetAmount),
                currentAmount: '0',
                percentage: item?.percentage || "0.00%",
                targetMonth: item?.targetMonth || "January",
                targetYear: item?.targetYear || "2030",
                category: item?.category || "Entertainment"
            },
            errors:{
                ...state.errors
            }
        }
        setSelectedGoals(currentGoal);
    };

    const onCardPress = () =>{
        navigation.navigate("GoalDetails",{data:item})
    }
    
    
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
                    <TouchableOpacity activeOpacity={btnOpacity} onPress={onCardPress} style={styles.goalsMessageContainer}>
                        <Text numberOfLines={1} style={styles.goalsMessageText}>{item?.name}</Text>
                    </TouchableOpacity>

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

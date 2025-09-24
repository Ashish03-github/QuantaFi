import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useSavingStyle from './useSavingStyle'
import CircularProgress from '../../common/CircularProgress'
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
import { current } from '@reduxjs/toolkit'

interface IActiveGoalCardProps {
    testID?:string;
    index?:number;
    item: IActiveGoals['values'];
    isDeletable?: boolean;
    state:IActiveGoals,
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
}

const GoalsCard: React.FC<IActiveGoalCardProps> = ({ 
    item,
    isDeletable,
    state,
    setState,
    testID,
    index
}) => {

    const navigation =  useNavigation<DrawerNavigation>()
    const { styles } = useSavingStyle()
    const { Colors } = useTheme()   

    const progressValue = parseFloat(item?.percentage.replace('%', '')) / 100 || 0;
    const { 
        setCurrentBottomSheet, 
        setSelectedGoals, 
    } = useGoalsStore();

    const onEditGoalPress = () => {
        setCurrentBottomSheet('EditGoal');
        setState({
            values:{
                _id: item?._id,
                name: item?.name,
                targetAmount: formatCurrency(item?.targetAmount),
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
    };

    const onDeleteGoalPress = async () => {
        setCurrentBottomSheet('DeleteGoal')
        let currentGoal = {
            values:{
                _id: item?._id,
                name: item?.name,
                targetAmount: formatCurrency(item?.targetAmount),
                currentAmount: item?.currentAmount,
                percentage: item?.percentage || "0.00%",
                targetMonth: item?.targetMonth || "January",
                targetYear: item?.targetYear || "2030",
                category: item?.category || "Entertainment"
            },
            errors:{
                ...state.errors
            }
        }
        setState(currentGoal)
        setSelectedGoals(currentGoal);
    };

    const onCardPress = () =>{
        navigation.navigate("GoalDetails",{id:item._id})
    }
    
    
    return (
        <View style={styles.activeGoalsCardContainer}>
            <TouchableOpacity testID={testID} activeOpacity={btnOpacity} onPress={onCardPress} style={styles.goalCardContainer}>
                <View style={styles.circularGraphContainer}>
                    <CircularProgress
                        testID={`goal-progress-indicator-${index}`}
                        size={scale(50)}
                        strokeWidth={scale(8)}
                        progress={progressValue}
                        duration={700}
                        color={Colors.primaryColor}
                        bgColor={Colors.grey}
                    />
                </View>
                <View style={styles.goalsDetailsContainer}>
                    <View style={styles.goalsMessageContainer}>
                        <Text testID={`goal-name-${index}`} numberOfLines={1} style={styles.goalsMessageText}>{item?.name || "Name not found"}</Text>
                    </View>

                    <View style={styles.priceEditAndDeleteContainer}>
                        <View style={styles.goalPriceContainer}>
                            <Text style={styles.regularAmountText}>
                                {formatCurrency(item?.currentAmount || 0)}
                                <Text style={styles.goalsMessageText}>/{formatCurrency(item?.targetAmount || 0)}</Text>
                            </Text>
                        </View>
                        <View style={styles.editAndDeleteContainer}>
                            <TouchableOpacity 
                                testID='edit-goal-btn'
                                onPress={onEditGoalPress} 
                                activeOpacity={btnOpacity} 
                                style={styles.editButton}
                            >
                                <Edit width={16} height={16} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                testID='delete-goal-btn'
                                onPress={onDeleteGoalPress}
                                activeOpacity={btnOpacity} 
                                style={styles.deleteButton}
                            >
                                <Delete width={16} height={16} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default GoalsCard

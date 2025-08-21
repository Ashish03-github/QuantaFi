import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { btnOpacity } from '../../theme/variables';
import useSavingStyle from '../pages/Savings/useSavingStyle';
import { formatCurrency } from '../../utils/formattedText';
import { scale } from '../../theme/scale';
import Button from './Button';
import { CustomizableSkeleton } from '.';
import { useTheme } from '../../hooks';
import { SCREEN_WIDTH } from '../../theme/layout';
import CircularProgress from './CircularProgress';
import { IActiveGoals } from '../../hooks/index.type';

interface IDeleteGoalSheet {
    state: IActiveGoals;
    isLoading?: boolean;
    onPress: () => void;
    onClose?: () => void;
}

const DeleteGoalSheet: React.FC<IDeleteGoalSheet> = ({ 
    state, 
    isLoading, 
    onPress, 
    onClose 
}) => {
    const { styles } = useSavingStyle();
    const { Colors } = useTheme();
    const progressValue = parseFloat(state?.values?.percentage.replace('%', '')) / 100 || 0;

    return (
        <>
            <View style={styles.activeGoalsCardContainer}>
                {isLoading ? (
                    <CustomizableSkeleton 
                        card={1} 
                        cardWidth={SCREEN_WIDTH - scale(80)} 
                        cardHeight={scale(72)} 
                        style={{marginTop:0,borderRadius:scale(20)}}
                    />
                ) : (
                    <View style={styles.goalCardContainer}>
                        <View style={styles.circularGraphContainer}>
                            <CircularProgress
                                size={50}
                                duration={700}
                                bgColor={Colors.grey}
                                strokeWidth={scale(8)}
                                progress={progressValue}
                                color={Colors.primaryColor}
                            />
                        </View>
                        <View style={styles.goalsDetailsContainer}>
                            <View style={styles.goalsMessageContainer}>
                                <Text numberOfLines={1} style={styles.goalsMessageText}>
                                    {state.values.name}
                                </Text>
                            </View>

                            <View style={styles.priceEditAndDeleteContainer}>
                                <View style={styles.goalPriceContainer}>
                                    <Text style={styles.regularAmountText}>
                                        {formatCurrency(state.values.currentAmount)}
                                        <Text style={styles.goalsMessageText}>
                                            /{formatCurrency(state?.values.targetAmount)}
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                )}
            </View>
            <View style={styles.deleteBottomsheetButtonsContainer}>
                {isLoading ? (
                    <CustomizableSkeleton 
                        card={1} 
                        cardWidth={scale(140)} 
                        cardHeight={scale(50)}
                        style={{marginTop:0}}
                    />
                ) : (
                    <>
                        <Button 
                            label='Yes, delete'
                            withGradient={false}
                            onPress={onPress}
                            textStyle={{color:Colors.backgroundColor}}
                            style={styles.cancelConfirmationButton}
                        />

                        <TouchableOpacity 
                            onPress={onClose} 
                            style={{alignSelf:"center"}}  
                            activeOpacity={btnOpacity}
                        >
                            <Text style={styles.cancelDeleteText}>Cancel</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </>
    );
};

export default React.memo(DeleteGoalSheet);

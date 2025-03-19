import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import useSavingStyle from './useSavingStyle'
import { useTheme } from '../../../hooks'
import CircularProgress from '../../common/CircleProgress'
import { scale } from '../../../theme/scale'
import Delete from '../../../../assets/icons/Delete'
import Edit from '../../../../assets/icons/Edit'

const ActiveGoalsList = () => {
    let { styles } = useSavingStyle()
    let { Colors } = useTheme()

    const [progress, setProgress] = useState(0.3);

    const renderGoalsCardItem = ({item}:{item:any}) =>(
        <View style={styles.activeGoalsCardContainer}>
            <View style={styles.goalCardContainer}>
                <View style={styles.circularGraphContainer}>
                    <CircularProgress
                        size={50} 
                        strokeWidth={scale(8)} 
                        progress={progress} 
                        duration={700}
                        color={Colors.primaryColor}
                        bgColor={Colors.grey}
                    />
                </View>
                <View style={styles.goalsDetailsContainer}>
                    <View style={styles.goalsMessageContainer}>
                        <Text style={styles.goalsMessageText}>Save $500 for vacation by June</Text>
                    </View>
                    <View style={styles.priceEditAndDeleteContainer}>
                        <View style={styles.goalPriceContainer}>
                            <Text style={styles.regularAmountText}>
                                $150
                                <Text style={styles.goalsMessageText}>/$500</Text>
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

    return (
        <FlatList
            data={[{id:1},{id:2},{id:3},{id:4}]}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_,index)=>index.toString()}
            renderItem={renderGoalsCardItem}
        />
    )
}

export default ActiveGoalsList
import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import useSavingStyle from './useSavingStyle'
import { Dropdown } from '../../common'
import { filterHistoryDropdown } from './constants'
import { scale } from '../../../theme/scale'
import { DropdownIcon } from '../../../../assets/icons'
import {GoalsHistorySkeleton} from './index'
import useGetGoalsHistory, { IGoalsData } from '../../../hooks/useGetGoalsHistory'
import { formatCurrency } from '../../../utils/formattedText'

interface IGoalsHistory{
    isLoading: boolean
}
const GoalsHistory:React.FC<IGoalsHistory> = ({
    isLoading
}) => {
    const { styles } = useSavingStyle()
    const [ status, setStatus] = useState(filterHistoryDropdown[1].value)
    const { goalsHistory, isGoalsHistoryLoading, getGoalsHistory } = useGetGoalsHistory(status)

    React.useEffect(()=>{
        getGoalsHistory()
    },[status,isLoading])

    const noGoalsHistory = () =>(
        <View style={styles.noGoalsHistoryContainer}>
            {
                status === "in-progress" ? 
                <Text style={styles.noGoalsHistoryText}>No goal is in progress.</Text> 
                : <Text style={styles.noGoalsHistoryText}>No goal completed yet.</Text> 
            }
        </View>
    )

    const renderHistory = () =>{
        return (
            <FlatList
                data={goalsHistory}
                showsVerticalScrollIndicator={false}
                renderItem={({item})=>(
                    <View style={styles.historyItemContainer}>
                        <View style={{flex:0.7,justifyContent:"center"}}>
                            <Text numberOfLines={1} style={styles.itemHistoryMessageText}>{item?.name}</Text>
                        </View>
                        <View style={{flex:0.3,justifyContent:"center",alignItems:"flex-end"}}>
                            <Text style={styles.itemHistoryAmountText}>
                                {formatCurrency(item?.currentAmount)}
                                <Text style={styles.goalsMessageText}>/{formatCurrency(item?.targetAmount)}</Text>
                            </Text>
                        </View>
                    </View>
                )}
            />
        )
    }

    return (
        <>
        {
            !isGoalsHistoryLoading ? 
                <View style={styles.goalHistoryContainer}>
                    <View style={styles.history_dropdownContainer}>
                        <Text style={styles.historyText}>History</Text>
                        <Dropdown
                            data={filterHistoryDropdown}
                            placeholder={filterHistoryDropdown[1].label}
                            value={status}
                            onChange={item => {
                                setStatus(item.value)
                            }}
                            errorTextStyle={styles.dropdownErrorText}
                            selectedTextStyle={styles.dropdownCategoriesText}
                            placeholderTextStyle={styles.dropdownCategoriesText}
                            dropDownStyle={{ width: scale(133), marginLeft: scale(-20) }}
                            renderRightIcon={() => <DropdownIcon width={12} height={12} />}
                            style={styles.historyDropdownContainer}
                        />
                    </View>

                    <View style={styles.goal_amountContainer}>
                        <Text style={styles.historyText}>Goal</Text>
                        <Text style={styles.historyText}>Amount</Text>
                    </View>

                    { !isGoalsHistoryLoading && goalsHistory.length === 0 ? 
                       noGoalsHistory() : renderHistory()}
                </View>
            : (<GoalsHistorySkeleton/>)
        }
        </>
    )
}

export default GoalsHistory
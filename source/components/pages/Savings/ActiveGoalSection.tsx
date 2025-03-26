import { View, Text, TouchableOpacity, FlatList, GestureResponderEvent } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'
import { BillScreenSkeleton } from '../Bills'
import { scale } from '../../../theme/scale'
import { SCREEN_WIDTH } from '../../../theme/layout'
import useGoalsStore from '../../../zustang/store/goalStore'
import { CustomizableSkeleton } from '../../common'
import { IGoalStateProps } from '../../../screens/Savings'

interface IActiveGoalSection{
    isLoading?:boolean,
    refresh?:boolean,
    state:IGoalStateProps,
    setState:React.Dispatch<React.SetStateAction<IGoalStateProps>>
}

const ActiveGoalSection: React.FC<IActiveGoalSection> = ({
   // Props 
   isLoading,
   refresh,
   state,
   setState
}) => {
    let { styles } = useSavingStyle()
    let { activeGoals, isActiveGoalsLoading, getActiveGoals } = useGetActiveGoals()
    const { refreshGoals, editable,setCurrentBottomSheet } = useGoalsStore();

    useEffect(() => {
        getActiveGoals();
    }, [refresh,isLoading]);


    return (
        <View style={styles.activeGoalsContainer}>

            {/* Heading */}
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>
                <TouchableOpacity onPress={()=>setCurrentBottomSheet('AddGoal')} activeOpacity={btnOpacity}>
                    <Text style={styles.addText}>Add Goal</Text>
                </TouchableOpacity>
            </View>


            {/* Active Goals Card Listing  */}
            { 
                refreshGoals || !isActiveGoalsLoading ? (
                    <FlatList
                        data={activeGoals}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(_,index)=>index.toString()}
                        renderItem={({item})=>(<GoalsCard state={state} setState={setState} item={item} />)}
                    />
                ) : (<CustomizableSkeleton 
                        card={4} 
                        cardWidth={SCREEN_WIDTH} 
                        borderRadius={20} 
                        cardHeight={72} 
                        style={{marginTop:scale(14)}}
                        />
                )
            }

        </View>
    )
}

export default ActiveGoalSection

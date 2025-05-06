import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'
import { scale } from '../../../theme/scale'
import { SCREEN_WIDTH } from '../../../theme/layout'
import useGoalsStore from '../../../zustang/store/goalStore'
import { CustomizableSkeleton } from '../../common'
import { IActiveGoals } from '../../../hooks/index.type'

interface IActiveGoalSection{
    isLoading?:boolean,
    refresh?:boolean,
    state:IActiveGoals,
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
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

    // Fetching Active Goals
    React.useEffect(() => {
        getActiveGoals();
    }, [refresh,isLoading]);


    const renderNoActiveGoals = () =>(
        <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
           <Text style={styles.noGoalsHistoryText}>No Active Goals Found.</Text>
        </View>
    )

    const renderSkeletonLoader = () =>(
        <CustomizableSkeleton 
            card={4} 
            cardWidth={SCREEN_WIDTH} 
            borderRadius={20} 
            cardHeight={72} 
            style={{marginTop:scale(14)}}
        />

    )

    const renderActiveGoalsList = () =>(
        <FlatList
            data={activeGoals}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_,index)=>index.toString()}
            renderItem={({item}:{item:IActiveGoals})=>(<GoalsCard state={state} setState={setState} item={item} />)}
        />
    )

    return (
        <View style={[
            styles.activeGoalsContainer,
            ( refreshGoals || !isActiveGoalsLoading && activeGoals.length) === 0 && { height:scale(400)} 
        ]}>
            {/* Heading */}
            <View style={styles.activeAndAddGoalsContainer}>
                <Text style={styles.activeText}>Active Goals</Text>
                <TouchableOpacity onPress={()=>setCurrentBottomSheet('AddGoal')} activeOpacity={btnOpacity}>
                    <Text style={styles.addText}>Add Goal</Text>
                </TouchableOpacity>
            </View>

            {/* Active Goals Card Listing  */}
            { 
                ( refreshGoals || !isActiveGoalsLoading ) && activeGoals.length > 0 ? 
                    renderActiveGoalsList() : 
                       refreshGoals || !isActiveGoalsLoading && activeGoals.length === 0 ? 
                           renderNoActiveGoals() : renderSkeletonLoader()
            }

        </View>
    )
}

export default ActiveGoalSection

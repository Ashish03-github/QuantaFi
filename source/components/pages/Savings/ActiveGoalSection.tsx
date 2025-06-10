import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import useSavingStyle from './useSavingStyle'
import { btnOpacity } from '../../../theme/variables'
import { useGetActiveGoals } from '../../../hooks'
import GoalsCard from './GoalsCard'
import { scale } from '../../../theme/scale'
import useGoalsStore from '../../../zustang/store/goalStore'
import { CustomizableSkeleton } from '../../common'
import { IActiveGoals } from '../../../hooks/index.type'

interface IActiveGoalSection {
  isLoading?: boolean,
  refresh?: boolean,
  state: IActiveGoals,
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>
}

const ActiveGoalSection: React.FC<IActiveGoalSection> = ({
  isLoading,
  refresh,
  state,
  setState
}) => {
  const { styles } = useSavingStyle()
  const { activeGoals, isActiveGoalsLoading, getActiveGoals } = useGetActiveGoals()
  const { refreshGoals, setCurrentBottomSheet } = useGoalsStore()

  useEffect(() => {
    getActiveGoals()
  }, [refresh, isLoading])

  const renderNoActiveGoals = () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={styles.noGoalsHistoryText}>No active goals found.</Text>
    </View>
  )

  const renderSkeletonLoader = () => (
    <CustomizableSkeleton
      card={4}
      cardWidth="100%"
      borderRadius={20}
      cardHeight={72}
      style={{ marginTop: scale(14) }}
    />
  )

  const renderActiveGoalsList = () => (
    <View>
      {activeGoals.map((item, index) => (
        <GoalsCard key={index} state={state} setState={setState} item={item} />
      ))}
    </View>
  )

  const showGoals = !isActiveGoalsLoading && activeGoals.length > 0
  const noGoals = !isActiveGoalsLoading && activeGoals.length === 0

  return (
    <View style={[
      styles.activeGoalsContainer,
      (refreshGoals || noGoals) && { height: scale(400) }
    ]}>
      {/* Heading */}
      <View style={styles.activeAndAddGoalsContainer}>
        <Text style={styles.activeText}>Active Goals</Text>
        <TouchableOpacity
          onPress={() => setCurrentBottomSheet('AddGoal')}
          activeOpacity={btnOpacity}
        >
          <Text style={styles.addText}>Add Goal</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {
        showGoals ? renderActiveGoalsList()
          : noGoals || refreshGoals ? renderNoActiveGoals()
          : renderSkeletonLoader()
      }
    </View>
  )
}

export default ActiveGoalSection

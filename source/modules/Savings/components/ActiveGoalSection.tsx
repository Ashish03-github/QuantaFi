import {View, Text, TouchableOpacity} from 'react-native';
import React, {useEffect} from 'react';
import useSavingStyle from '../styles/useSavingStyle';
import {IActiveGoals} from '../types';
import {useGetActiveGoals} from '../hooks';
import useGoalsStore from '../../../zustang/store/goalStore';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import {CustomizableSkeleton} from '../../../components/common';
import {scale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import GoalsCard from './GoalsCard';
import {btnOpacity} from '../../../theme/variables';

export interface IActiveGoalSection {
  testID?: string;
  isLoading?: boolean;
  refresh?: boolean;
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
}

const ActiveGoalSection: React.FC<IActiveGoalSection> = ({
  testID,
  isLoading,
  refresh,
  state,
  setState,
}) => {
  const {styles} = useSavingStyle();
  const {activeGoals, isActiveGoalsLoading, getActiveGoals} =
    useGetActiveGoals();
  const {refreshGoals, setCurrentBottomSheet} = useGoalsStore();

  useEffect(() => {
    try {
      getActiveGoals();
      CrashReporter.logEvent('Fetch Active Goals - Start');
    } catch (error) {
      CrashReporter.logEvent('Fetch Active Goals - Failure', {error});
    }
  }, [refresh, isLoading]);

  const renderNoActiveGoals = () => {
    CrashReporter.logEvent('No Active Goals Found');
    return (
      <View
        testID="no-goal-section"
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text style={styles.noGoalsHistoryText}>
          We couldn’t find any active goals.
        </Text>
      </View>
    );
  };

  const renderSkeletonLoader = () => (
    <CustomizableSkeleton
      card={4}
      cardWidth={SCREEN_WIDTH - scale(40)}
      borderRadius={20}
      cardHeight={72}
      testID="goal-card-skeleton"
      style={{marginTop: scale(14)}}
    />
  );

  const renderActiveGoalsList = () => (
    <View testID="active-goal-list-section">
      {activeGoals.map((item, index) => (
        <GoalsCard
          item={item.values}
          key={index}
          index={index}
          state={state}
          testID={`goal-card-${index}`}
          setState={setState}
        />
      ))}
    </View>
  );

  const showGoals = !isActiveGoalsLoading && activeGoals.length > 0;
  const noGoals = !isActiveGoalsLoading && activeGoals.length === 0;

  return (
    <View
      testID="active-goal-section"
      style={[
        styles.activeGoalsContainer,
        // (refreshGoals || noGoals) && {height: scale(400)},
        {height: scale(400)},
      ]}>
      {/* Heading */}
      <View style={styles.activeAndAddGoalsContainer}>
        <Text testID="section-heading" style={styles.activeText}>
          Active Goals
        </Text>
        <TouchableOpacity
          testID="add-goal-btn"
          onPress={() => {
            setCurrentBottomSheet('AddGoal');
            CrashReporter.logEvent('Add Goal Button Pressed');
          }}
          activeOpacity={btnOpacity}>
          <Text style={styles.addText}>Add Goal</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {showGoals
        ? renderActiveGoalsList()
        : noGoals || refreshGoals
        ? renderNoActiveGoals()
        : renderSkeletonLoader()}
    </View>
  );
};

export default ActiveGoalSection;

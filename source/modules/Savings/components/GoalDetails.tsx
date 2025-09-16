import {View, Text, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import useSavingStyle from './useSavingStyle';
import useGoalsStore, {
  initialGoalState,
} from '../../../zustang/store/goalStore';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useGetGoalById, useGoalProgress} from '../hooks';
import {IActiveGoals} from '../types';
import {BillCategories} from '../../../components/pages/Bills/AddBills';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import {scale, verticalScale} from '../../../theme/scale';
import GoalBottomSheet from '../../../components/common/GoalBottomSheet';
import {
  BannerAdComponent,
  Content,
  CustomizableSkeleton,
} from '../../../components/common';
import {btnOpacity} from '../../../theme/variables';
import Icon from 'react-native-vector-icons/AntDesign';
import {formatCurrency} from '../../../utils/formattedText';
import adUnits from '../../../utils/bannerAdsId';
import GoalsDetailsChart from './GoalsDetailsChart';

const GoalDetails = () => {
  const {styles} = useSavingStyle();
  const {currentBottomSheet, setCurrentBottomSheet, resetSelectedGoals} =
    useGoalsStore();

  const route: RouteProp<{params: {id: string}}> = useRoute();
  const {id} = route.params;

  const {goal, isGoalLoading, getGoalById} = useGetGoalById(id);
  const [state, setState] = useState<IActiveGoals>(initialGoalState);
  const [dropDownCategories] = useState<BillCategories[]>([]);
  const [loading, setLoading] = useState(false);

  const {updateGoalProgress} = useGoalProgress(id);

  useEffect(() => {
    CrashReporter.logEvent('GoalDetails Screen Opened', {goalId: id});
  }, [id]);

  useEffect(() => {
    const fetchGoal = async () => {
      try {
        await getGoalById();
        CrashReporter.logEvent('Goal Fetch Success', {goalId: id});
      } catch (error) {
        CrashReporter.logEvent('Goal Fetch', {
          reason: 'Failed to fetch goal by ID',
          screen: 'GoalDetails',
        });
      }
    };
    fetchGoal();
  }, [id, loading]);

  useEffect(() => {
    if (currentBottomSheet === 'EditGoal') {
      setState(prev => ({
        ...prev,
        values: {...prev.values, currentAmount: '0'},
      }));
      CrashReporter.logEvent('Bottom Sheet Opened', {type: 'EditGoal'});
    }
  }, [currentBottomSheet]);

  const onEditGoalPress = async () => {
    setLoading(true);
    CrashReporter.logEvent('Edit Goal Pressed', {
      goalId: id,
      amount: state.values.currentAmount,
    });
    try {
      const payload = {amount: parseFloat(state.values.currentAmount)};
      await updateGoalProgress(payload);
      CrashReporter.logEvent('Edit Goal Success', {
        goalId: id,
        amount: payload.amount,
      });
    } catch (error) {
      CrashReporter.logEvent('Update goal', {
        reason: 'Failed to update goal progress',
        screen: 'GoalDetails',
      });
    } finally {
      setLoading(false);
      setCurrentBottomSheet('');
    }
  };

  const bottomSheetDetails = React.useMemo(() => {
    let returnValue = {
      text: '',
      content: <></>,
      contentHeight: verticalScale(320),
      handleClose: () => {
        resetSelectedGoals();
        setCurrentBottomSheet('');
        CrashReporter.logEvent('Bottom Sheet Closed', {screen: 'GoalDetails'});
      },
    };

    switch (currentBottomSheet) {
      case 'EditGoal':
        returnValue.text = 'Update your goal amount!';
        returnValue.contentHeight = scale(300);
        returnValue.content = (
          <GoalBottomSheet
            state={state}
            isLoading={loading}
            setState={setState}
            type="Edit Goal Details"
            onPress={onEditGoalPress}
            dropDownCategories={dropDownCategories}
          />
        );
        break;
      default:
        break;
    }

    return returnValue;
  }, [currentBottomSheet, state, loading]);

  const renderGoalsDetailsSkeleton = () => (
    <>
      <CustomizableSkeleton
        card={2}
        cardHeight={20}
        style={{width: scale(200), marginTop: scale(10)}}
      />
      <CustomizableSkeleton
        card={1}
        cardHeight={70}
        style={{width: scale(200), marginTop: scale(30)}}
      />
    </>
  );

  return (
    <Content
      headerText="Goal Details"
      bottomSheetTitle={bottomSheetDetails.text}
      bottomSheetHeight={bottomSheetDetails.contentHeight}
      bottomSheetContent={bottomSheetDetails.content}
      showBottomSheet={currentBottomSheet !== ''}
      onCloseBottomSheet={bottomSheetDetails.handleClose}>
      <View style={styles.container}>
        {!isGoalLoading ? (
          <>
            <View style={styles.goalNameAndEditButtonContainer}>
              <View style={styles.goalNameContainer}>
                <Text numberOfLines={2} style={styles.goalNameText}>
                  {goal?.name ?? 'Not Available'}
                </Text>
              </View>
              <View style={styles.editButtonContainer}>
                <TouchableOpacity
                  testID="edit-goal-amount"
                  activeOpacity={btnOpacity}
                  style={styles.goalsDetailsEditButton}
                  onPress={() => setCurrentBottomSheet('EditGoal')}>
                  <Icon name="plus" size={18} />
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.remainingText}>
              Remaining amount to be saved by {goal?.targetMonth}
            </Text>
            <Text style={styles.remainingAmountText}>
              {formatCurrency(
                parseFloat(goal?.targetAmount ?? 0) -
                  parseFloat(goal?.currentAmount ?? 0),
              )}
            </Text>
          </>
        ) : (
          renderGoalsDetailsSkeleton()
        )}

        {/* Chart */}
        <GoalsDetailsChart loading={isGoalLoading} goal={goal} />
      </View>

      <BannerAdComponent adUnitId={adUnits.goalsDetailsBanner} />
    </Content>
  );
};

export default GoalDetails;

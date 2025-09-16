import React from 'react';
import {View} from 'react-native';
import {BannerAdComponent, Content} from '../../../components/common';
import ActiveGoalSection from '../components/ActiveGoalSection';
import GoalsHistory from '../components/GoalsHistory';
import useSavingStyle from '../components/useSavingStyle';
import useGetSavingGoalsCategories from '../hooks/useGetSavingGoalsCategories';
import {
  useGoalHandlerFunctions,
  GoalBottomSheetManager,
} from '../components';
import useGoalsStore from '../../../zustang/store/goalStore';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import adUnits from '../../../utils/bannerAdsId';
import { SavingsCategories } from '../types';

const Savings = () => {
  const {styles} = useSavingStyle();
  const {categories} = useGetSavingGoalsCategories();
  const {resetSelectedGoals, currentBottomSheet} = useGoalsStore();

  const {
    state,
    setState,
    loading,
    handleSave,
    handleEdit,
    handleDelete,
    // handleAddNewGoal
  } = useGoalHandlerFunctions();

  const [dropDownCategories, setDropDownCategories] = React.useState<
    SavingsCategories[]
  >([]);

  React.useEffect(() => {
    if (categories?.categories?.length) {
      setDropDownCategories(
        categories.categories.map(cat => ({
          label: cat,
          value: cat,
        })),
      );

      CrashReporter.logEvent('Savings Categories Loaded', {
        categories: categories.categories,
        count: categories.categories.length,
      });
    }
  }, [categories]);

  React.useEffect(() => {
    if (!currentBottomSheet) {
      resetSelectedGoals();

      CrashReporter.logEvent('Bottom Sheet Closed - Reset Selected Goals', {
        timestamp: new Date().toISOString(),
      });
    }
  }, [currentBottomSheet]);

  const bottomSheet = GoalBottomSheetManager({
    state,
    loading,
    setState,
    dropDownCategories,
    onSaveGoals: handleSave,
    onEditGoalPress: handleEdit,
    onDeleteGoalPress: handleDelete,
  });

  return (
    <Content
      testID="saving-screen"
      headerText="Savings"
      showBottomSheet={bottomSheet.show}
      bottomSheetTitle={bottomSheet.title}
      bottomSheetHeight={bottomSheet.height}
      bottomSheetContent={bottomSheet.content}
      onCloseBottomSheet={bottomSheet.handleClose}>
      <View style={styles.container}>
        <ActiveGoalSection
          state={state}
          setState={setState}
          isLoading={loading}
        />

        <GoalsHistory isLoading={loading} />

        <BannerAdComponent adUnitId={adUnits.savingsBanner} />
      </View>
    </Content>
  );
};

export default Savings;

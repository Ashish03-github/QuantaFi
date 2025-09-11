import React, {useEffect, useMemo, useState} from 'react';
import {ScrollView, View} from 'react-native';
import {BannerAdComponent, Content} from '../components/common';
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection';
import GoalsHistory from '../components/pages/Savings/GoalsHistory';
import useSavingStyle from '../components/pages/Savings/useSavingStyle';
import useGetSavingGoalsCategories from '../hooks/useGetSavingGoalsCategories';
import {
  goalHandlerFunctions,
  GoalBottomSheetManager,
} from '../components/pages/Savings';
import useGoalsStore from '../zustang/store/goalStore';
import CrashReporter from '../utils/Crashlytics/CrashReporter';
import adUnits from '../utils/bannerAdsId';

export type SavingsCategories = {
  label: string;
  value: string;
};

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
  } = goalHandlerFunctions();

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

        <BannerAdComponent adUnitId={adUnits.savingsBanner} />

        <GoalsHistory isLoading={loading} />
      </View>
    </Content>
  );
};

export default Savings;

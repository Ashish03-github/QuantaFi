import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Content } from '../components/common';
import ActiveGoalSection from '../components/pages/Savings/ActiveGoalSection';
import GoalsHistory from '../components/pages/Savings/GoalsHistory';
import useSavingStyle from '../components/pages/Savings/useSavingStyle';
import useGetSavingGoalsCategories from '../hooks/useGetSavingGoalsCategories';
import { goalHandlerFunctions, GoalBottomSheetManager } from '../components/pages/Savings';
import useGoalsStore from '../zustang/store/goalStore';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';


export type SavingsCategories = {
    label: string;
    value: string;
};

const Savings = () => {
  const { styles } = useSavingStyle();
  const { categories } = useGetSavingGoalsCategories();
  const { resetSelectedGoals, currentBottomSheet } = useGoalsStore();

  const {
    state,
    setState,
    loading,
    handleSave,
    handleEdit,
    handleDelete,
    // handleAddNewGoal
  } = goalHandlerFunctions();

  const [dropDownCategories, setDropDownCategories] = React.useState<SavingsCategories[]>([]);

  React.useEffect(() => {
    if (categories?.categories?.length) {
      setDropDownCategories(
        categories.categories.map((cat) => ({
          label: cat,
          value: cat,
        }))
      );
    }
  }, [categories]);

  React.useEffect(() => {
    if (!currentBottomSheet) {
      resetSelectedGoals();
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
      headerText="Savings"
      showBottomSheet={bottomSheet.show}
      bottomSheetTitle={bottomSheet.title}
      bottomSheetHeight={bottomSheet.height}
      bottomSheetContent={bottomSheet.content}
      onCloseBottomSheet={bottomSheet.handleClose}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.container}
      >

        <ActiveGoalSection state={state} setState={setState} isLoading={loading} />

        <GoalsHistory isLoading={loading} />
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default Savings;

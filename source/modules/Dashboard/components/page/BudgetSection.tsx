import React, {useEffect, useMemo, useState} from 'react';
import {View, Text} from 'react-native';

import {Dropdown} from '../../../../components/common';
import {scale} from '../../../../theme/scale';
import {useGetBudgetSummary, useTheme} from '../../../../hooks';
import {DropdownIcon} from '../../../../../assets/icons';

import BudgetCircularChart from './BudgetCircularChart';
import useDashboardStyle from './useDashboardStyle';
import BudgetSectionSkeleton from './BudgetSectionSkeleton';
import BudgetCategoryItem from './BudgetCategoryItem';
import {useBudgetSectionController} from '../../controllers';
import CrashReporter from '../../../../utils/Crashlytics/CrashReporter';

interface IBudgetSection {
  loading: boolean;
}

const BudgetSection: React.FC<IBudgetSection> = ({loading}) => {
  const {styles} = useDashboardStyle();
  const {
    isBudgetSummaryLoading,
    budgetSummary,
    months,
    selectedMonth,
    setSelectedMonth,
    currentMonth,
  } = useBudgetSectionController();

  const renderHeadingWithDropdown = () => (
    <View style={styles.budgetSectionHeadingAndDropdownContainer}>
      <Text style={styles.sectionHeadingText}>Budget</Text>
      <Dropdown
        testID=""
        data={months}
        isSpecialDropdown
        value={selectedMonth}
        placeholder={currentMonth}
        dropdownPosition="bottom"
        style={styles.dropdownStyle}
        selectedTextStyle={{fontSize: 12}}
        dropDownStyle={{width: scale(110)}}
        placeholderTextStyle={{fontSize: 12}}
        renderRightIcon={() => <DropdownIcon />}
        containerStyle={styles.dropdownContainerStyle}
        onChange={item => {
          CrashReporter.logEvent('Budget Section Component', {
            reason: 'Failed in onChange of month dropdown.',
          });
          setSelectedMonth(item.value);
        }}
      />
    </View>
  );

  const renderGraphSection = () => (
    <>
      {!budgetSummary.length && !isBudgetSummaryLoading ? (
        <View
          style={{
            height: scale(150),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={styles.noRecentExpenseText}>
            No data available for this month.
          </Text>
        </View>
      ) : (
        <View style={styles.budgetGraphSectionContainer}>
          <View
            style={{
              flex: 0.5,
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}>
            <BudgetCircularChart data={budgetSummary} />
          </View>
          <View style={styles.graphItemsContainer}>
            {budgetSummary.slice(0, 3).map((item, index) => (
              <BudgetCategoryItem key={index} item={item} index={index} />
            ))}
          </View>
        </View>
      )}
    </>
  );

  return (
    <View style={styles.budgetSectionContainer}>
      {loading && isBudgetSummaryLoading ? (
        <BudgetSectionSkeleton testID="mockSkeleton" />
      ) : (
        <>
          {renderHeadingWithDropdown()}
          {renderGraphSection()}
        </>
      )}
    </View>
  );
};

export default BudgetSection;

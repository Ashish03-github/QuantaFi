import React, {useMemo, useState} from 'react';
import {View, Text} from 'react-native';
import BudgetCircularChart from './BudgetCircularChart';
import {scale} from '../../../theme/scale';
import useDashboardStyle from './useDashboardStyle';
import {Dropdown} from '../../common';
import {DropdownIcon} from '../../../../assets/icons';
import {useGetBudgetSummary, useTheme} from '../../../hooks';
import BudgetSectionSkeleton from './BudgetSectionSkeleton';
import BudgetCategoryItem from './BudgetCategoryItem';

interface IBudgetSection {
  loading: boolean;
}

const BudgetSection: React.FC<IBudgetSection> = ({loading}) => {
  const currentMonth = new Date().toLocaleString('default', {month: 'long'});
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth);

  const {Colors} = useTheme();
  const {styles} = useDashboardStyle();
  const {budgetSummary} = useGetBudgetSummary(selectedMonth);

  const months = useMemo(() => {
    return Array.from({length: 12}, (_, i) => {
      const month = new Date(0, i).toLocaleString('default', {month: 'long'});
      return {label: month, value: month};
    });
  }, []);

  const renderHeadingWithDropdown = () => (
    <View style={styles.budgetSectionHeadingAndDropdownContainer}>
      <Text style={styles.sectionHeadingText}>Budget</Text>
      <Dropdown
        data={months}
        isSpecialDropdown
        value={selectedMonth}
        placeholder={currentMonth}
        dropdownPosition="bottom"
        style={styles.dropdownStyle}
        selectedTextStyle={{fontSize: 12}}
        dropDownStyle={{width: scale(100)}}
        placeholderTextStyle={{fontSize: 12}}
        renderRightIcon={() => <DropdownIcon />}
        containerStyle={styles.dropdownContainerStyle}
        onChange={item => setSelectedMonth(item.value)}
      />
    </View>
  );

  const renderGraphSection = () => (
    <View style={styles.budgetGraphSectionContainer}>
      <View style={{flex: 0.5}}>
        <BudgetCircularChart data={budgetSummary} />
      </View>
      <View style={styles.graphItemsContainer}>
        {budgetSummary.slice(0, 3).map((item, index) => (
          <BudgetCategoryItem key={index} item={item} index={index} />
        ))}
      </View>
    </View>
  );

  if (!budgetSummary.length) return null;

  return (
    <View style={styles.budgetSectionContainer}>
      {loading ? (
        <BudgetSectionSkeleton />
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

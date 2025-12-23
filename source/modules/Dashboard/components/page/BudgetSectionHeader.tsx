import React from 'react';
import {View, Text} from 'react-native';
import {Dropdown} from '../../../../components/common';
import {scale} from '../../../../theme/scale';
import {DropdownIcon} from '../../../../../assets/icons';
import useDashboardStyle from '../../styles/useDashboardStyle';
import CrashReporter from '../../../../utils/crashlytics/CrashReporter';

interface IBudgetSectionHeader {
  months: Array<{label: string; value: string}>;
  selectedMonth: string;
  currentMonth: string;
  onMonthChange: (value: string) => void;
}

const BudgetSectionHeader: React.FC<IBudgetSectionHeader> = ({
  months,
  selectedMonth,
  currentMonth,
  onMonthChange,
}) => {
  const {styles} = useDashboardStyle();

  return (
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
        dropDownStyle={{width: scale(100)}}
        placeholderTextStyle={{fontSize: 12}}
        renderRightIcon={() => <DropdownIcon />}
        containerStyle={styles.dropdownContainerStyle}
        onChange={item => {
          CrashReporter.logEvent('Budget Section Component', {
            reason: 'Failed in onChange of month dropdown.',
          });
          onMonthChange(item.value);
        }}
      />
    </View>
  );
};

export default BudgetSectionHeader;

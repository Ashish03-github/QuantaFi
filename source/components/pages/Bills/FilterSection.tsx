import {View, Text} from 'react-native';
import React from 'react';
import useBillStyles from './useBillStyles';
import {useTheme} from '../../../hooks';
import {DropdownIcon, SortIcon} from '../../../../assets/icons';
import {Dropdown} from '../../common';
import {paymentStatus} from './config';
import {scale} from '../../../theme/scale';
import {IfilterState} from '../../../screens/BillScreen';
import {BillCategories} from './AddBills';

interface FilterSectionProps {
  dropDownCategories: BillCategories[];
  filterState: IfilterState;
  setFilterState: (value: React.SetStateAction<IfilterState>) => void;
  setCurrentBottomSheet: (
    value: React.SetStateAction<
      '' | 'selectStartDate' | 'selectEndDate' | 'addEdit' | 'calendar'
    >,
  ) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  filterState,
  setFilterState,
  dropDownCategories,
  setCurrentBottomSheet,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBillStyles();

  return (
    <View style={styles.alltypeOfSortingContainer}>
      <View style={styles.sortAndFilterContainer}>
        <View style={styles.sortContainer}>
          <Text style={styles.sortText}>Sort</Text>
          <SortIcon color={Colors.mediumGrey} />
        </View>

        <View>
          <Text style={styles.sortText}>Filter By</Text>
        </View>
      </View>

      <View style={styles.dueAndPaidContainer}>
        <View style={styles.dueDateDropdownsContainer}>
          <View>
            <Text style={styles.filterItemText}>Due Date</Text>
          </View>
          <View style={{marginHorizontal: scale(5)}}>
            <Dropdown
              data={[]}
              placeholder={
                filterState.startDate ? filterState.startDate : 'mm-dd-yyyy'
              }
              value=""
              onChange={() => {}}
              onFocus={() => setCurrentBottomSheet('selectStartDate')}
              selectedTextStyle={styles.dropdownTextStyle}
              placeholderTextStyle={styles.dropdownTextStyle}
              renderRightIcon={() => <DropdownIcon />}
              style={styles.selectDateDropdownStyle}
            />
          </View>
          <View>
            <Dropdown
              data={[]}
              placeholder={
                filterState.endDate ? filterState.endDate : 'mm-dd-yyyy'
              }
              value={''}
              onChange={() => {}}
              onFocus={() => setCurrentBottomSheet('selectEndDate')}
              selectedTextStyle={styles.dropdownTextStyle}
              placeholderTextStyle={styles.dropdownTextStyle}
              renderRightIcon={() => <DropdownIcon />}
              style={styles.selectDateDropdownStyle}
            />
          </View>
        </View>
        <View style={styles.paidAndCategoryContainer}>
          <View style={styles.paidContainer}>
            <Text style={styles.secondDropdownContainerText}>Paid/Unpaid</Text>
            <Dropdown
              data={paymentStatus}
              placeholder="None"
              value={filterState.status}
              onChange={item =>
                setFilterState(preVal => ({
                  ...preVal,
                  status: preVal.status === item.value ? '' : item.value,
                }))
              }
              selectedTextStyle={styles.dropdownTextStyle}
              placeholderTextStyle={styles.dropdownTextStyle}
              renderRightIcon={() => <DropdownIcon />}
              style={styles.paidDropDownStyle}
            />
          </View>
          <View style={styles.categoryContainer}>
            <Dropdown
              data={dropDownCategories}
              placeholder="All"
              value={filterState.category}
              onChange={item =>
                setFilterState(preVal => ({
                  ...preVal,
                  category: preVal.category === item.value ? '' : item.value,
                }))
              }
              selectedTextStyle={{fontSize: 10}}
              placeholderTextStyle={{fontSize: 10}}
              renderRightIcon={() => <DropdownIcon />}
              style={styles.paidDropDownStyle}
            />
            <Text style={styles.secondDropdownContainerText}>Category</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FilterSection;

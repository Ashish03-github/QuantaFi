import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import { useBillStyles } from '../styles';
import {useTheme} from '../../../hooks';
import {DropdownIcon, SortIcon} from '../../../../assets/icons';
import {Dropdown} from '../../../components/common';
import {paymentStatus} from './config';
import {scale} from '../../../theme/scale';
import {IBillsControllerFilterState} from '../controllers/useBillsController';
import {BillCategories} from '../controllers/useAddBillsController';
import {btnOpacity} from '../../../theme/variables';

type BottomSheetType =
  | ''
  | 'selectStartDate'
  | 'selectEndDate'
  | 'addEdit'
  | 'calendar';
interface FilterSectionProps {
  dropDownCategories: BillCategories[];
  filterState: IBillsControllerFilterState;
  setFilterState: React.Dispatch<React.SetStateAction<IBillsControllerFilterState>>;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  onSortPress: () => void;
  isSortingVisible: boolean;
  setIsSortingVisible: () => void;
  selectedTab: 'Upcoming Bills' | 'Past Bills';
}

const FilterSection: React.FC<FilterSectionProps> = ({
  filterState,
  setFilterState,
  dropDownCategories,
  setCurrentBottomSheet,
  onSortPress,
  isSortingVisible,
  setIsSortingVisible,
  selectedTab,
}) => {
  const [filterText, setFilterText] = React.useState('Filter By');
  const {Colors} = useTheme();
  const {styles} = useBillStyles();

  const initialFilterState: IBillsControllerFilterState = {
    startDate: '',
    endDate: '',
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  };

  React.useEffect(() => {
    let hasFilter = false;
    Object.keys(filterState).forEach(key => {
      if (filterState[key as keyof IBillsControllerFilterState]) {
        hasFilter = true;
      }
    });
    if (hasFilter) {
      setFilterText('Clear Filter');
    } else {
      setFilterText('Filter By');
    }
  }, [filterState]);

  const renderSortDropdown = () => (
    <View style={styles.sortingDropdwonContainer}>
      <View>
        {/* ASCENDING OPTION */}
        <TouchableOpacity
          activeOpacity={0.4}
          onPress={() => {
            setFilterState((prev: IBillsControllerFilterState) => ({
              ...prev,
              sortOrder: prev.sortOrder === 'asc' ? '' : 'asc',
            }));
            setIsSortingVisible();
          }}
          style={[
            {
              padding: scale(15),
              borderTopLeftRadius: scale(12),
              borderTopRightRadius: scale(12),
            },
            {
              backgroundColor:
                filterState.sortOrder === 'asc'
                  ? Colors.backgroundColor
                  : Colors.backgroundColor2,
            },
          ]}>
          <Text
            style={[
              styles.sortOptionText,
              {
                color:
                  filterState.sortOrder === 'asc'
                    ? Colors.white
                    : Colors.mediumGrey,
              },
            ]}>
            Ascending
          </Text>
        </TouchableOpacity>

        {/* DESCENDING OPTION */}
        <TouchableOpacity
          activeOpacity={0.4}
          onPress={() => {
            setFilterState((prev: IBillsControllerFilterState) => ({
              ...prev,
              sortOrder: prev.sortOrder === 'desc' ? '' : 'desc',
            }));
            setIsSortingVisible();
          }}
          style={[
            {
              padding: scale(15),
              borderBottomLeftRadius: scale(12),
              borderBottomRightRadius: scale(12),
            },
            {
              backgroundColor:
                filterState.sortOrder === 'desc'
                  ? Colors.backgroundColor
                  : Colors.backgroundColor2,
            },
          ]}>
          <Text
            style={[
              styles.sortOptionText,
              {
                color:
                  filterState.sortOrder === 'desc'
                    ? Colors.white
                    : Colors.mediumGrey,
              },
            ]}>
            Descending
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.alltypeOfSortingContainer}>
      <View style={styles.sortAndFilterContainer}>
        <TouchableOpacity
          activeOpacity={btnOpacity}
          onPress={onSortPress}
          style={styles.sortContainer}>
          <Text style={styles.sortText}>Sort</Text>
          <SortIcon color={Colors.mediumGrey} />
        </TouchableOpacity>

        {isSortingVisible && renderSortDropdown()}

        <TouchableOpacity
          activeOpacity={btnOpacity}
          onPress={() => setFilterState(initialFilterState)}>
          <Text style={styles.sortText}>{filterText}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dueAndPaidContainer}>
        <View style={styles.dueDateDropdownsContainer}>
          <View>
            <Text style={styles.filterItemText}>Due Date</Text>
          </View>
          <View style={{marginHorizontal: scale(5)}}>
            <Dropdown
              data={[]}
              value=""
              placeholder={
                filterState.startDate
                  ? filterState.startDate.toString()
                  : 'yyyy-mm-dd'
              }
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
              value={''}
              onChange={() => {}}
              style={styles.selectDateDropdownStyle}
              renderRightIcon={() => <DropdownIcon />}
              selectedTextStyle={styles.dropdownTextStyle}
              placeholderTextStyle={styles.dropdownTextStyle}
              onFocus={() => setCurrentBottomSheet('selectEndDate')}
              placeholder={
                filterState.endDate
                  ? filterState.endDate.toString()
                  : 'yyyy-mm-dd'
              }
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
                setFilterState((preVal: IBillsControllerFilterState) => ({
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
              placeholder="All"
              dropdownPosition="bottom"
              data={dropDownCategories}
              value={filterState.category}
              onChange={item =>
                setFilterState((preVal: IBillsControllerFilterState) => ({
                  ...preVal,
                  category: preVal.category === item.value ? '' : item.value,
                }))
              }
              selectedTextStyle={{fontSize: 10}}
              placeholderTextStyle={{fontSize: 10}}
              renderRightIcon={() => <DropdownIcon />}
              dropDownStyle={styles.dropdownStyle}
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

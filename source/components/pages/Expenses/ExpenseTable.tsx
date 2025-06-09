import {View, Text} from 'react-native';
import React, {Fragment} from 'react';
import {useTheme} from '../../../hooks';
import {useBudgetStyles} from '../BudgetTracking';
import {
  CustomizableSkeleton,
  Dropdown,
  DropdownSkeleton,
  SimpleButton,
  Table,
} from '../../common';
import {moderateScale, scale} from '../../../theme/scale';

interface BudgetTableProps {
  expenseCategories: string[];
  getSummaryTableLoading?: boolean;
  summaryTableDataFormatted: (string | number)[][];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedRange: string;
  setSelectedRange: (value: string) => void;
}
const ExpenseTable: React.FC<BudgetTableProps> = ({
  expenseCategories,
  getSummaryTableLoading,
  summaryTableDataFormatted,
  selectedCategory,
  setSelectedCategory,
  selectedRange,
  setSelectedRange,
}) => {
  const {Colors, Layout, Fonts} = useTheme();
  const {styles} = useBudgetStyles();

  const formattedCategories = React.useMemo(() => {
    let tempCategories = expenseCategories.map(cat => ({
      label: cat,
      value: cat,
    }));

    return expenseCategories.length > 0
      ? [{label: 'All', value: 'all'}, ...tempCategories]
      : [];
  }, [expenseCategories]);

  const activeCategories = [
    {label: 'Last 30 days', value: '30days'},
    {label: 'Last 6 months', value: '6months'},
    {label: 'Last 1 year', value: '1year'},
  ];
  //console.log("Formatted categories =>",formattedCategories)

  return (
    <View>
      {formattedCategories.length > 0 ? (
        <Fragment>
          <View
            style={[
              Layout.row,
              Layout.scrollSpaceBetween,
              Layout.alignItemsCenter,
            ]}>
            <Text style={styles.heading}>Expense history</Text>
            {getSummaryTableLoading ? (
              <>
                <CustomizableSkeleton card={1} cardWidth={60} cardHeight={25} />
                <CustomizableSkeleton
                  card={1}
                  cardWidth={120}
                  cardHeight={25}
                />
              </>
            ) : (
              <>
                <Dropdown
                  data={formattedCategories}
                  value={selectedCategory}
                  placeholder={selectedCategory}
                  dropdownPosition="top"
                  selectedTextStyle={{...Fonts.sz11, overflow: 'hidden'}}
                  placeholderTextStyle={{...Fonts.sz11, overflow: 'hidden'}}
                  onChange={item => setSelectedCategory(item.value)}
                  dropDownStyle={{width: scale(120)}}
                  containerStyle={{width: scale(110)}}
                  style={{
                    paddingVertical: moderateScale(4),
                    paddingHorizontal: moderateScale(10),
                  }}
                />

                <Dropdown
                  data={activeCategories}
                  dropdownPosition="top"
                  value={selectedRange}
                  placeholder="Select Category"
                  onChange={item => setSelectedRange(item.value)}
                  containerStyle={{width: scale(130)}}
                  dropDownStyle={{width: scale(130)}}
                  selectedTextStyle={{...Fonts.sz11}}
                  placeholderTextStyle={{...Fonts.sz11}}
                  style={{
                    paddingVertical: moderateScale(4),
                    paddingHorizontal: moderateScale(10),
                  }}
                />
              </>
            )}
          </View>

          <Table
            loading={getSummaryTableLoading}
            tableHead={['Date', 'Category', 'Amount']}
            tableBody={summaryTableDataFormatted}
            containerStyle={styles.tavleContainer}
          />
        </Fragment>
      ) : null}
    </View>
  );
};

export default ExpenseTable;

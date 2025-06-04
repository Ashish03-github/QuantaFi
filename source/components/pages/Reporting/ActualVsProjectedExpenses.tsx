import {View, Text, processColor} from 'react-native';
import React, {useCallback} from 'react';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {
  useGetActualVsProjectedChartData,
  useGetCategory,
  useGetExpensesAgainstBudget,
  useGetExpensesCategories,
  useTheme,
} from '../../../hooks';
import {fontScale, scale} from '../../../theme/scale';
import {DropdownIcon} from '../../../../assets/icons';
import useReportingStyle from './useReportingStyle';
import ActualVsProjectedExpensesChart from './ActualVsProjectedExpensesChart';
import ActualVsProjectedExpensesChartSkeleton from './ActualVsProjectedExpensesChartSkeleton';

interface IDropdownData {
  label: string;
  value: string;
}

const ActualVsProjectedExpenses = () => {
  const [categories, setCategories] = React.useState<IDropdownData[]>([]);
  const [currentCategory, setCurrentCategory] = React.useState<string>('');

  const {Colors, Fonts} = useTheme();
  const {styles} = useReportingStyle();
  const { expenseCategories } = useGetExpensesCategories({});
  const {
    actualVsProjectedExpenseChartLoading,
    xAxisData,
    actualVsProjectedExpenseChartData,
  } = useGetActualVsProjectedChartData(currentCategory);

  React.useEffect(() => {
    let dropdwonData: IDropdownData[] = [];
    expenseCategories.forEach(category =>
      dropdwonData.push({label: category, value: category}),
    );
    dropdwonData.push({label: 'All category', value: ''});
    setCategories(dropdwonData);
  }, [expenseCategories]);

  return (
    <View>
      {actualVsProjectedExpenseChartLoading ? (
        <ActualVsProjectedExpensesChartSkeleton />
      ) : (
        <>
          <View>
            <Text style={styles.actualVsProjectedChartHeadingText}>
              Actual vs projected expenses
            </Text>
            <View style={styles.dropdownAndIndicatorContainer}>
              <Dropdown
                data={categories}
                dropdownPosition="top"
                value={currentCategory}
                placeholder="All category"
                selectedTextStyle={{fontSize: fontScale(12),...Fonts.font500 }}
                placeholderTextStyle={{fontSize: fontScale(12),...Fonts.font500 }}
                onChange={item => setCurrentCategory(item.value)}
                isSpecialDropdown={true}
                dropDownStyle={{width: scale(130)}}
                containerStyle={{width: scale(130)}}
                style={{
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  paddingRight: 0,
                }}
                renderRightIcon={() => <DropdownIcon />}
              />
              <View>
                <View style={styles.legendContainer}>
                  <View
                    style={[
                      styles.legend,
                      {backgroundColor: Colors.backgroundColor2},
                    ]}
                  />
                  <Text style={styles.graphIndicatorText}>Actual</Text>
                </View>
                <View style={styles.legendContainer}>
                  <View
                    style={[
                      styles.legend,
                      {backgroundColor: Colors.primaryColor},
                    ]}
                  />
                  <Text style={styles.graphIndicatorText}>Projected</Text>
                </View>
              </View>
            </View>
          </View>

          <ActualVsProjectedExpensesChart
            xAxisData={xAxisData}
            actualVsProjectedExpenseChartData={ actualVsProjectedExpenseChartData }
          />
        </>
      )}
    </View>
  );
};

export default ActualVsProjectedExpenses;

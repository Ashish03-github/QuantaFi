import {View, Text} from 'react-native';
import React from 'react';
import {Dropdown} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {useGetActualVsProjectedChartData} from '../hooks';
import {fontScale, scale} from '../../../theme/scale';
import {DropdownIcon} from '../../../../assets/icons';
import useReportingStyle from '../styles/useReportingStyle';
import ActualVsProjectedExpensesChart from './ActualVsProjectedExpensesChart';
import ActualVsProjectedExpensesChartSkeleton from './ActualVsProjectedExpensesChartSkeleton';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import {IDropdownData} from '../types';
import { useGetExpensesCategories } from '../../Expenses/hooks';

const ActualVsProjectedExpenses = () => {
  const [categories, setCategories] = React.useState<IDropdownData[]>([]);
  const [currentCategory, setCurrentCategory] = React.useState<string>('');

  const {Colors, Fonts} = useTheme();
  const {styles} = useReportingStyle();
  const {expenseCategories} = useGetExpensesCategories({});
  const {
    actualVsProjectedExpenseChartLoading,
    xAxisData,
    actualVsProjectedExpenseChartData,
  } = useGetActualVsProjectedChartData(currentCategory);

  React.useEffect(() => {
    CrashReporter.setScreen('ActualVsProjectedExpenses');
    CrashReporter.logEvent('Opened ActualVsProjectedExpenses screen');
  }, []);

  React.useEffect(() => {
    try {
      let dropdwonData: IDropdownData[] = [];
      expenseCategories.forEach(category =>
        dropdwonData.push({label: category, value: category}),
      );
      dropdwonData.push({label: 'All category', value: ''});
      setCategories(dropdwonData);

      CrashReporter.logEvent('Loaded categories for dropdown', {
        count: dropdwonData.length,
      });
    } catch (error) {
      CrashReporter.reportScreenError('ActualVsProjectedExpenses', error, {
        reason: 'Failed to build category dropdown',
      });
    }
  }, [expenseCategories]);

  return (
    <View>
      {actualVsProjectedExpenseChartLoading ? (
        <ActualVsProjectedExpensesChartSkeleton testID="skeleton-loader" />
      ) : (
        <>
          <View testID="actual-vs-project-chart-section">
            <Text
              testID="section-heading"
              style={styles.actualVsProjectedChartHeadingText}>
              Actual vs projected expenses
            </Text>
            <View style={styles.dropdownAndIndicatorContainer}>
              <Dropdown
                testID="category-dropdwon"
                data={categories}
                dropdownPosition="top"
                value={currentCategory}
                placeholder="All category"
                selectedTextStyle={{fontSize: fontScale(12), ...Fonts.font500}}
                placeholderTextStyle={{
                  fontSize: fontScale(12),
                  ...Fonts.font500,
                }}
                onChange={item => {
                  setCurrentCategory(item.value);
                  CrashReporter.logEvent('Changed category filter', {
                    category: item.value || 'All',
                  });
                }}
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
                <View testID="actual-legent" style={styles.legendContainer}>
                  <View
                    style={[
                      styles.legend,
                      {backgroundColor: Colors.backgroundColor2},
                    ]}
                  />
                  <Text style={styles.graphIndicatorText}>Actual</Text>
                </View>
                <View testID="projected-legent" style={styles.legendContainer}>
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
            testID="actual-vs-projected-chart-graph"
            xAxisData={xAxisData}
            actualVsProjectedExpenseChartData={
              actualVsProjectedExpenseChartData
            }
          />
        </>
      )}
    </View>
  );
};

export default ActualVsProjectedExpenses;

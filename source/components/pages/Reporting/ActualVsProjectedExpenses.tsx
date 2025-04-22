import {View, Text, processColor} from 'react-native';
import React, {useCallback} from 'react';
import { useBudgetStyles } from '../BudgetTracking';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {useGetActualVsProjectedChartData, useGetExpensesAgainstBudget, useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
import { scale } from '../../../theme/scale';
import { DropdownIcon } from '../../../../assets/icons';
import useReportingStyle from './useReportingStyle';
import ActualVsProjectedExpensesChart from './ActualVsProjectedExpensesChart';
import ActualVsProjectedExpensesChartSkeleton from './ActualVsProjectedExpensesChartSkeleton';


const ActualVsProjectedExpenses = () => {

    const { Layout,Colors } = useTheme()
    const {styles} = useReportingStyle()
    const [currentChartData, setCurrentChartData] = React.useState<string>('All category');
    const { actualVsProjectedExpenseChartLoading } = useGetActualVsProjectedChartData()
    

    const activeCategories = [
      {label: 'Last 30 days', value: '30days'},
      {label: 'Last 6 months', value: '6months'},
      {label: 'Last 1 year', value: '1year'},
      {label: 'Custom Date', value: 'custom'},
    ];
    
    return(
      <View style={{marginTop:20}}>
        {
          !actualVsProjectedExpenseChartLoading ? (
            <>
              <View>
                <Text style={styles.actualVsProjectedChartHeadingText}>Actual vs projected expenses</Text>
                <View style={styles.dropdownAndIndicatorContainer}>
                  <Dropdown
                    data={activeCategories}
                    dropdownPosition="top"
                    value={currentChartData}
                    placeholder="All category"
                    selectedTextStyle={{fontSize:12}}
                    placeholderTextStyle={{fontSize:12}}
                    onChange={item => setCurrentChartData(item.value)}
                    isSpecialDropdown={true}
                    dropDownStyle={{width:scale(130)}}
                    containerStyle={{width:scale(130)}}
                    style={{paddingVertical: 5,paddingHorizontal:10,paddingRight:0}}
                    renderRightIcon={() => <DropdownIcon />}
                  />
                  <View>
                    <View style={styles.legendContainer}>
                      <View style={[styles.legend,{backgroundColor:Colors.backgroundColor2}]} />
                      <Text style={styles.graphIndicatorText}>Active</Text>
                    </View>
                    <View style={styles.legendContainer}>
                      <View style={[styles.legend,{backgroundColor:Colors.primaryColor}]} />
                      <Text style={styles.graphIndicatorText}>Projected</Text>
                    </View>
                  </View>
                </View>
              </View>

              <ActualVsProjectedExpensesChart />
            </>
          ) : (
            <ActualVsProjectedExpensesChartSkeleton/>
          )
        }
      </View>
    )
};

export default ActualVsProjectedExpenses;
import {View, Text, processColor} from 'react-native';
import React, {useCallback} from 'react';
import { useBudgetStyles } from '../BudgetTracking';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {useGetBudgetTrends, useGetExpensesAgainstBudget, useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
import { scale } from '../../../theme/scale';
import useGetDebtChartData from '../../../hooks/useGetDebtChartData';
import Button, { ButtonProps } from '../../common/Button';
import useReportingStyle from './useReportingStyle';

interface BudgetChartProps {
  filterDates: {
    startDate: string;
    endDate: string;
  };
  setfilterDates: React.Dispatch<
    React.SetStateAction<{
      startDate: string;
      endDate: string;
    }>
  >;
  handleCustomFilter: () => void;
}

const BudgetTrendChart: React.FC = () => {
    
    // state
    const [currentChartData, setCurrentChartData] = React.useState<string>('6months');
    const [chartDatasets, setChartDatasets] = React.useState<LineDataset[]>([]);
    const [currentExpenses, setCurrentExpenses] = React.useState< 'Monthly' | 'Yearly'>('Monthly');

    // hooks
    const {Colors, Layout} = useTheme();
    const {styles} = useBudgetStyles();
    const { styles:reportingStyle } = useReportingStyle()
    const { expenseChartData,isExpenseChartLoading,getExpenseChartData } = useGetBudgetTrends(currentExpenses.toLowerCase())

    // 
    const buttons: ButtonProps[] = [
        {
        label: 'Monthly',
        withGradient: false,
        style: [
            styles.button,
            {
            borderColor:
            currentExpenses === 'Monthly'
                ? Colors.primaryColor
                : Colors.backgroundColor2,
            },
        ],
        textStyle: {
            color: currentExpenses === 'Monthly' ? Colors.primaryColor : Colors.white,
        },
        onPress: () => setCurrentExpenses('Monthly'),
        },
        {
        label: 'Yearly',
        withGradient: false,
        style: [
            styles.button,
            {
            marginLeft: 5,
            borderColor:
            currentExpenses === 'Yearly'
                ? Colors.primaryColor
                : Colors.backgroundColor2,
            },
        ],
        textStyle: {
            color: currentExpenses === 'Yearly' ? Colors.primaryColor : Colors.white,
        },
        onPress: () => setCurrentExpenses('Yearly'),
        },
    ];

    React.useEffect(()=>{
        getExpenseChartData()
    },[currentExpenses])

    // const activeCategories = [
    //     {label: 'Last 30 days', value: '30days'},
    //     {label: 'Last 6 months', value: '6months'},
    //     {label: 'Last 1 year', value: '1year'},
    //     {label: 'Custom Date', value: 'custom'},
    // ];

    const petrel = 'rgb(59, 145, 153)';
    const staticConfig: LineDatasetConfig = {
        // mode: 'LINEAR',
        mode: 'CUBIC_BEZIER',
        drawValues: false,
        lineWidth: 2,
        drawCircles: true,
        circleColor: processColor(petrel),
        drawCircleHole: false,
        circleRadius: 5,
        highlightColor: processColor('transparent'),
        color: processColor(petrel),
        valueTextSize: 15,
    };

    React.useEffect(() => {
        if (expenseChartData) {
        const datasets: LineDataset[] = [];
        expenseChartData.datasets.forEach(dataset => {
            const data = {
            ...dataset,
            config: {
                ...staticConfig,
                color: processColor(dataset.config.borderColor),
                circleColor: processColor(dataset.config.backgroundColor),
            },
            };
            datasets.push(data);
        });
        setChartDatasets(datasets);
        }
    }, [expenseChartData]);

    // const datasets: LineDataset[] = [
    //     {
    //     values: [{y: 10, marker: 'afsd'}, {y: 15}, {y: 10}, {y: 25}],
    //     label: '',
    //     config: {
    //         ...staticConfig,
    //         color: processColor(Colors.primaryColor),
    //         circleColor: processColor(Colors.primaryColor),
    //     },
    //     },
    //     {
    //     values: [{y: 15}, {y: 25}, {y: 5}, {y: 35}],
    //     label: '',
    //     config: {
    //         ...staticConfig,
    //         color: processColor(Colors.green),
    //         circleColor: processColor(Colors.green),
    //     },
    //     },
    // ];

    const axisData = ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 25'];

    // useFocusEffect(
    //     useCallback(() => {
    //     const today = new Date(Date.now());
    //     let fromDate = new Date();
    //     fromDate.setHours(0, 0, 0, 0);

    //     let toDate = new Date();
    //     toDate.setHours(0, 0, 0, 0);

    //     if (currentChartData) {
    //         switch (currentChartData) {
    //         case '6months':
    //             fromDate.setDate(today.getDate() - 180);
    //             toDate.setDate(today.getDate());
    //             setfilterDates({
    //             startDate: fromDate.toISOString().split('T')[0],
    //             endDate: toDate.toISOString().split('T')[0],
    //             });
    //             break;
    //         case '1year':
    //             fromDate.setDate(today.getDate() - 365);
    //             toDate.setDate(today.getDate());
    //             setfilterDates({
    //             startDate: fromDate.toISOString().split('T')[0],
    //             endDate: toDate.toISOString().split('T')[0],
    //             });
    //             break;
    //         case '30days':
    //             fromDate.setDate(today.getDate() - 30);
    //             toDate.setDate(today.getDate());
    //             setfilterDates({
    //             startDate: fromDate.toISOString().split('T')[0],
    //             endDate: toDate.toISOString().split('T')[0],
    //             });
    //             break;
    //         case 'custom':
    //             // setfilterDates({
    //             //   startDate: '',
    //             //   endDate: '',
    //             // });
    //             handleCustomFilter();
    //             break;
    //         default:
    //             break;
    //         }
    //     }
    //     }, [currentChartData]),
    // );

  return (
    <View style={styles.chartContainer}>

        <View style={styles.dropdown}>
            <View>
                <Text style={reportingStyle.actualVsProjectedChartHeadingText}>Budget trends</Text>
            </View>

            <View style={{alignItems:"flex-end",flexDirection:"row"}}>
                {isExpenseChartLoading ? (
                        <DropdownSkeleton /> 
                    )
                    : 
                    <>
                        { buttons.map(button=>
                            <Button label={button.label} {...button} />
                        )}
                    </>
                }
            </View>
        </View>

        {isExpenseChartLoading ? (
            <BudgetChartSkeleton />
        ) : chartDatasets.length ? (
            <Chart
                datasets={chartDatasets}
                xAxisData={expenseChartData?.xAxisData}
                style={{height: SCREEN_HEIGHT / 4}}
                drawGridLines = {false} 
                drawAxisLine =  {true}
                drawLabels= { true}
            />
        ) : null}
    </View>
  );
};

export default BudgetTrendChart;

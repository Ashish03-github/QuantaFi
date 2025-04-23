import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useReportingStyle from './useReportingStyle'
import { scale } from '../../../theme/scale'
import { CustomizableSkeleton, Dropdown } from '../../common'
import { useGetActualVsProjectedChartData, useTheme, useGetReportingSumaryTableData } from '../../../hooks'
import { DropdownIcon } from '../../../../assets/icons'
import dayjs from 'dayjs';
import { MonthlySummary } from '../../../hooks/index.type'
import SummaryReportSkeleton from './SummaryReportSkeleton'

const SummaryReport = () => {

    const {styles} = useReportingStyle()
    const [currentChartData, setCurrentChartData] = React.useState<string>('All category');
    const [currentSumaryDuration, setcurrentSumaryDuration] = React.useState<string>('6months');
    const [dateRange, setDateRange] = React.useState({ start: new Date().toISOString().split("T")[0], end: '' });

    const { sumaryData, isSumaryLoading, getSumaryTableData } = 
    useGetReportingSumaryTableData(dateRange.start, dateRange.end);
    
    const activeCategories = [
      {label: 'Last 30 days', value: '30days'},
      {label: 'Last 6 months', value: '6months'},
      {label: 'Last 1 year', value: '1year'},
      {label: 'Custom Date', value: 'custom'},
    ];

    React.useEffect(() => {
        const now = dayjs();
        const start = getStartDate(currentSumaryDuration);
        const end = now;
      
        if (start) {
          setDateRange({ start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD') });
        }
    }, [currentSumaryDuration]);

    React.useEffect(()=>{
        getSumaryTableData()
    },[currentSumaryDuration])

    const getStartDate = (range:string) => {
        const now = dayjs();
        switch (range) {
          case '30days':
            return now.subtract(30, 'day');
          case '6months':
            return now.subtract(6, 'month');
          case '1year':
            return now.subtract(1, 'year');
          default:
            return null;
        }
    };
    
    const ListHeader = () =>{
        return(
            <View style={styles.summaryItemHeadingContainer}>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Month</Text>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Savings</Text>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Remaining budget</Text>
            </View>
        )
    }

    const ListBody = ({item}:any)=>{
        return (
            <View style={styles.summaryItemContainer}>
                <View style={styles.sumaryTableItem}>
                    <Text style={styles.summaryItemText}>{item.month}</Text>
                </View>
                <View style={styles.sumaryTableItem}>
                    <Text style={styles.summaryItemText}>{item.savings}</Text>
                </View>
                <View style={{flex:0.4,justifyContent:"center",alignItems:"flex-end"}}>
                    <Text style={styles.summaryItemText}>{item.remainingBudget}</Text>
                </View>
            </View>
        )
    }

    return (
        <View style={{marginTop:20}}>
            {
                !isSumaryLoading ? (
                    <View>
                        <View style={styles.reportSummaryContainer}>
                            <Text style={styles.actualVsProjectedChartHeadingText}>Summary table</Text>
                            <Dropdown
                                data={activeCategories}
                                dropdownPosition="top"
                                value={currentChartData}
                                placeholder="Last 6 Months"
                                selectedTextStyle={{fontSize:12}}
                                placeholderTextStyle={{fontSize:12}}
                                onChange={item => {
                                    setCurrentChartData(item.value)
                                    setcurrentSumaryDuration(item.value);
                                }}
                                isSpecialDropdown={true}
                                dropDownStyle={{width:scale(130)}}
                                containerStyle={{width:scale(130)}}
                                style={{paddingVertical: 5,paddingHorizontal:10,paddingRight:0}}
                                renderRightIcon={() => <DropdownIcon />}
                            />
                        </View>

                        <View>
                            <FlatList
                                data={sumaryData}
                                nestedScrollEnabled={true}
                                renderItem={({item}:{item:MonthlySummary})=><ListBody item={item}/>}
                                ListHeaderComponent={<ListHeader/>}
                            />
                        </View>
                    </View>
                ) : (
                    <SummaryReportSkeleton />
                )
            }
        </View>
    )
}

export default SummaryReport
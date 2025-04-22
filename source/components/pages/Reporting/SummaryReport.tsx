import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useReportingStyle from './useReportingStyle'
import { scale } from '../../../theme/scale'
import { Dropdown } from '../../common'
import { useGetActualVsProjectedChartData, useTheme } from '../../../hooks'
import { DropdownIcon } from '../../../../assets/icons'

const SummaryReport = () => {

    const {styles} = useReportingStyle()
    const { Colors } = useTheme()
    const [currentChartData, setCurrentChartData] = React.useState<string>('All category');
    const { actualVsProjectedExpenseChartLoading } = useGetActualVsProjectedChartData()
    

    const activeCategories = [
      {label: 'Last 30 days', value: '30days'},
      {label: 'Last 6 months', value: '6months'},
      {label: 'Last 1 year', value: '1year'},
      {label: 'Custom Date', value: 'custom'},
    ];

    const ListHeader = () =>{
        return(
            <View style={styles.summaryItemHeadingContainer}>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Month</Text>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Savings</Text>
                <Text style={[styles.actualVsProjectedChartHeadingText,{color:"gray",fontSize:14}]}>Remaining budget</Text>
            </View>
        )
    }

    const ListBody = () =>{

    }

    return (
        <View style={{marginTop:20}}>
            <View style={styles.reportSummaryContainer}>
                <Text style={styles.actualVsProjectedChartHeadingText}>Summary table</Text>
                <Dropdown
                    data={activeCategories}
                    dropdownPosition="top"
                    value={currentChartData}
                    placeholder="Last 6 Months"
                    selectedTextStyle={{fontSize:12}}
                    placeholderTextStyle={{fontSize:12}}
                    onChange={item => setCurrentChartData(item.value)}
                    isSpecialDropdown={true}
                    dropDownStyle={{width:scale(130)}}
                    containerStyle={{width:scale(130)}}
                    style={{paddingVertical: 5,paddingHorizontal:10,paddingRight:0}}
                    renderRightIcon={() => <DropdownIcon />}
                />
            </View>

            <View>
                <FlatList
                    data={[{id:1},{id:2}]}
                    nestedScrollEnabled={true}
                    renderItem={({item})=>
                        <View style={styles.summaryItemContainer}>
                          <View style={{flex:0.3,justifyContent:"center"}}>
                            <Text style={styles.summaryItemText}>Jan 25</Text>
                          </View>
                          <View style={{flex:0.3,justifyContent:"center"}}>
                            <Text style={styles.summaryItemText}>$ 120</Text>
                          </View>
                          <View style={{flex:0.4,justifyContent:"center",alignItems:"flex-end"}}>
                            <Text style={styles.summaryItemText}>$ 440</Text>
                          </View>
                        </View>
                    }
                    ListHeaderComponent={<ListHeader/>}
                />
            </View>
        </View>
    )
}

export default SummaryReport
import { View, Text, processColor } from 'react-native'
import React, { useCallback, useState } from 'react'
import useApi from './useApi'
import { BudgetDataset, BudgetTrendResponse, CategoryExpenseResponse } from './index.type'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'


const processChartData = (apiResponse:CategoryExpenseResponse) => {
    const { xAxisData, datasets } = apiResponse.chartConfig;
    const processedData = {
      dataSets: datasets.map((dataset) => {
        return {
          values: dataset.values.map((value) => ({
            y: value.y,
          })),
          label: dataset.label,
          config: {
            color: processColor(dataset.config.color),
            circleColor: dataset.config.circleColor,
            drawValues: false,
          },
        };
      }),
      config: {
        barWidth: 0.3,
        barCornerRadius: 50,
        group: {
          fromX: 0,
          groupSpace: 0.25,
          barSpace: 0.08,
        },
      },
    };
  
    return {
      xAxisData,  // You can use the xAxisData directly
      dataset: processedData,
    };
  };

const useGetActualVsProjectedChartData = (category:string = '') => {

    const [actualVsProjectedExpenseChartData, setActualVsProjectedExpenseChartData] = React.useState<CategoryExpenseResponse>()
    const [xAxisData,setxAxisData] = useState<string[]>([])
    const { loading:actualVsProjectedExpenseChartLoading, makeApiCall } = useApi({
        url:`/auth/trends/actual-vs-projected?months=6&categories=${category}`,
        method:"GET"
    })

    const {showToast} = useToast();

    const getActualVsProjectedExpenseChartData = async () =>{
        let { response, error } = await makeApiCall<undefined, CategoryExpenseResponse>()
        
        if(response?.success) {
            setxAxisData(response.chartConfig.xAxisData) 
            const formattedData = processChartData(response);
            // console.log("Formated ==>",formattedData);
            setActualVsProjectedExpenseChartData(response)
        }

        if (!response?.success && response?.message) {
            showToast('error', response.message);
            setxAxisData([])
            setActualVsProjectedExpenseChartData(undefined);
        }

        if (error) {
            showToast('error', error.message);
            setxAxisData([])
            setActualVsProjectedExpenseChartData(undefined);
        }
    }

    useFocusEffect(
        useCallback(()=>{
            getActualVsProjectedExpenseChartData()
        },[])
    )
  
    return {
        xAxisData,
        actualVsProjectedExpenseChartData,
        getActualVsProjectedExpenseChartData,
        actualVsProjectedExpenseChartLoading,
    }
}

export default useGetActualVsProjectedChartData
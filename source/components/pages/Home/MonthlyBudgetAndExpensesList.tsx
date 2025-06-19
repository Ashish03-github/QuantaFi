import { View, FlatList, RefreshControl, Text } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import MonthlyCard from './MonthlyCard'
import { scale } from '../../../theme/scale'
import { useGetBudgetVsExpenses } from '../../../hooks'
import { MonthlyBudgetData } from '../../../hooks/index.type'
import { CustomizableSkeleton } from '../../common'
import { getPastYearMonthRange } from '../../../utils/helper'


interface IMonthlyBudgetAndExpensesList {
  loading:boolean
}
interface CardData extends MonthlyBudgetData {
  color: string
}

const MonthlyBudgetAndExpensesList:React.FC<IMonthlyBudgetAndExpensesList> = ({
  loading
}) => {
  const [refreshing, setRefreshing] = React.useState(false)
  const [listData, setListData] = React.useState<CardData[]>([])

  const {
    getBudgetVsExpenses,
    budgetVsExpensesData,
  } = useGetBudgetVsExpenses()

  const generateColoredList = useCallback((data: MonthlyBudgetData[]) => {
    const colors = ['#006D32', '#B84B38', '#002C38']
  
    return data.map((item) => {
      let color = colors[0]
  
      if (item.totalExpenses > item.totalBudget) {
        color = colors[1]
      } else if (item.totalExpenses === item.totalBudget) {
        color = colors[2]
      }
  
      return {
        ...item,
        color,
      }
    })
  }, [])
  

  const refreshData = useCallback(async () => {
    setRefreshing(true)
    await getBudgetVsExpenses()
    setRefreshing(false)
  }, [getBudgetVsExpenses])

  React.useEffect(() => {
    refreshData()
  }, [])

  React.useEffect(() => {
    if (budgetVsExpensesData?.length > 0) {
      const coloredData = generateColoredList(budgetVsExpensesData)
      setListData(coloredData)
    }
  }, [budgetVsExpensesData, generateColoredList])

  return (
    <View testID='monthly-budget-and-expeses-list' style={{ marginTop: scale(10) }}>
      {!loading && listData.length > 0 ? (
        <FlatList
          horizontal
          data={listData.reverse()}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => <MonthlyCard cardData={item} />}
          showsHorizontalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshData} />}
        />
      ) : !loading && Array.isArray(listData) && listData.length <= 0 ? (
        <FlatList
          horizontal
          data={ getPastYearMonthRange() }
          showsHorizontalScrollIndicator = { false }
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item, index }) => <MonthlyCard key={index} cardData={item} />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshData} />}
        />
      ) : (
        <View style={{ flexDirection: 'row' }}>
          <CustomizableSkeleton testID="loading-skeleton" style={{ marginLeft: 8 }} cardWidth={151} cardHeight={85} />
        </View>
      )}
    </View>
  )
}

export default MonthlyBudgetAndExpensesList

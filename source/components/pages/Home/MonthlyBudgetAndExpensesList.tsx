import { View, FlatList, RefreshControl } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import MonthlyCard from './MonthlyCard'
import { scale } from '../../../theme/scale'
import { useGetBudgetVsExpenses } from '../../../hooks'
import { MonthlyBudgetData } from '../../../hooks/index.type'
import { CustomizableSkeleton } from '../../common'


interface IMonthlyBudgetAndExpensesList {
  loading:boolean
}
interface CardData extends MonthlyBudgetData {
  color: string
}

const MonthlyBudgetAndExpensesList:React.FC<IMonthlyBudgetAndExpensesList> = ({
  loading
}) => {
  const [listData, setListData] = useState<CardData[]>([])
  const [refreshing, setRefreshing] = useState(false)

  const {
    getBudgetVsExpenses,
    budgetVsExpensesData,
  } = useGetBudgetVsExpenses()

  const generateColoredList = useCallback((data: MonthlyBudgetData[]) => {
    const colors = ['#006D32', '#B84B38', '#002C38']
    return data.map((item, index) => ({
      ...item,
      color: colors[index % colors.length],
    }))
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
    <View style={{ marginTop: scale(10) }}>
      {!loading ? (
        <FlatList
          horizontal
          data={listData}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => <MonthlyCard cardData={item} />}
          showsHorizontalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshData} />}
        />
      ) : (
        <View style={{ flexDirection: 'row' }}>
          <CustomizableSkeleton style={{ marginLeft: 8 }} cardWidth={151} cardHeight={85} />
        </View>
      )}
    </View>
  )
}

export default MonthlyBudgetAndExpensesList

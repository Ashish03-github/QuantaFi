import { View, Text } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import { ActualVsProjectedExpenses, BudgetTrendChart, useReportingStyle } from '../components/pages/Reporting'

const Reporting = () => {
  
  return (
    <Content headerText='Reporting'>

      <BudgetTrendChart />

      <ActualVsProjectedExpenses/>

    </Content>
  )
}

export default Reporting
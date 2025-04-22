import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import { ActualVsProjectedExpenses, BudgetTrendChart, SummaryReport, useReportingStyle } from '../components/pages/Reporting'
import { SCREEN_HEIGHT } from '../theme/layout'
import { scale } from '../theme/scale'

const Reporting = () => {
  
  return (
    <Content headerText='Reporting'>
      <ScrollView showsVerticalScrollIndicator={false} style={{ height:SCREEN_HEIGHT - scale(185) }} >

        <BudgetTrendChart />

        <ActualVsProjectedExpenses/>

        <SummaryReport />
      </ScrollView>

    </Content>
  )
}

export default Reporting
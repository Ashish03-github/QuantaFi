import { View, Text } from 'react-native'
import React from 'react'
import { Content } from '../components/common'
import { BudgetTrendChart, useReportingStyle } from '../components/pages/Reporting'
import { ButtonProps } from '../components/common/Button'
import { useTheme } from '../hooks'

const Reporting = () => {
  
  return (
    <Content headerText='Reporting'>

      <BudgetTrendChart />

    </Content>
  )
}

export default Reporting
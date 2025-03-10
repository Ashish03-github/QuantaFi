import { View, Text } from 'react-native'
import React from 'react'
import Svg, { Path } from 'react-native-svg'
import { IconProps } from './Bills'

const Sort = ({width=18,height=18,color="#D9D9D9"}:IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 18 18" fill="none">
        <Path 
            d="M2.25 13.5V12H6.75V13.5H2.25ZM2.25 9.75V8.25H11.25V9.75H2.25ZM2.25 6V4.5H15.75V6H2.25Z" 
            fill={color}
        />
    </Svg>

  )
}

export default Sort
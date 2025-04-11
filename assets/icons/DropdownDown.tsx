import { View, Text } from 'react-native'
import React from 'react'
import Svg, { Path } from 'react-native-svg'

interface IconProps {
    width?:number,
    height?:number,
    color?:string
}
const DropdownDown = ({
    width = 18,
    height = 18,
    color = "#FFFFFF"
}:IconProps) => {
  return (
    <Svg width={width} height={width} viewBox="0 0 18 18" fill="none">
        <Path 
            stroke={color} 
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round"
            d="M13.5 7.125L9 11.625L4.5 7.125" 
        />
    </Svg>

  )
}

export default DropdownDown
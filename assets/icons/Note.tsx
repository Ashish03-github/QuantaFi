import { View, Text } from 'react-native'
import React from 'react'
import Svg, { Path } from 'react-native-svg'

const Note = () => {
  return (
    <Svg style={{marginTop:25}} width="30" height="30" viewBox="0 0 30 30" fill="none">
        <Path 
            d="M20.625 5H10C8.67392 5 7.40215 5.52678 6.46447 6.46447C5.52678 7.40215 5 8.67392 5 10V20.625C5 21.9511 5.52678 23.2229 6.46447 24.1605C7.40215 25.0982 8.67392 25.625 10 25.625H18.5538C19.2105 25.625 19.8609 25.4957 20.4676 25.2443C21.0744 24.9929 21.6257 24.6245 22.09 24.16L24.16 22.09C24.6245 21.6257 24.9929 21.0744 25.2443 20.4676C25.4957 19.8609 25.625 19.2105 25.625 18.5538V10C25.625 8.67392 25.0982 7.40215 24.1605 6.46447C23.2229 5.52678 21.9511 5 20.625 5Z" 
            stroke="#88E1FA" 
            stroke-width="1.5" 
            stroke-linecap="round" 
            stroke-linejoin="round"
        />
        <Path 
            d="M25.625 17.5H21.25C20.2554 17.5 19.3016 17.8951 18.5983 18.5983C17.8951 19.3016 17.5 20.2554 17.5 21.25V25.625M10 10H19.375M10 15H16.25" 
            stroke="#88E1FA" 
            stroke-width="1.5" 
            stroke-linecap="round" 
            stroke-linejoin="round"
        />
    </Svg>

  )
}

export default Note
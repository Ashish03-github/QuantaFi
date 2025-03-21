import { View, Text } from 'react-native'
import React from 'react'
import BottomSheet from './BottomSheet'

const AddGoalsBottomSheet = () => {
  return (
    <BottomSheet title='Testing' open={true} onClose={()=>{}}>
        <Text>Testing</Text>
    </BottomSheet>
  )
}

export default AddGoalsBottomSheet
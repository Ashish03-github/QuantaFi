import { View, Text } from 'react-native'
import React from 'react'
import useSavingStyle from './useSavingStyle'
import { scale } from '../../../theme/scale'
import { CustomizableSkeleton } from '../../common'
import { SCREEN_WIDTH } from '../../../theme/layout'

const GoalsHistorySkeleton:React.FC = () => {
    const { styles } = useSavingStyle()
    return (
        <View testID='skeleton-loader'>
            <View style={[styles.history_dropdownContainer,{alignSelf:"flex-end"}]}>
                <CustomizableSkeleton card={1} style={{width:scale(117),height:scale(33)}} />
            </View>
            
            <CustomizableSkeleton 
                card={1} 
                cardWidth={SCREEN_WIDTH} 
                style={{marginTop:scale(14)}}
                cardHeight={scale(150)}
            />
        </View>
    )
}

export default GoalsHistorySkeleton
import { View, Text } from 'react-native'
import React from 'react'
import { BillScreenSkeleton } from '../pages/Bills'
import useSavingStyle from '../pages/Savings/useSavingStyle'
import { CustomizableSkeleton } from '.'
import { SCREEN_WIDTH } from '../../theme/layout'
import { scale } from '../../theme/scale'

interface IGoalBottomSheetSkeleton{
    type?:"Edit Goals Details" | "Edit" | "Add" | ''
}

const GoalBottomSheetSkeleton:React.FC<IGoalBottomSheetSkeleton> = ({
    type
}) => {
    const { styles } = useSavingStyle()
    return (
        <View style={styles.bottomSheetContainer}>
            {/* Amount Section */}
            <View style={styles.amountContainer}>
                <CustomizableSkeleton card={1} style={styles.increaseAndDecreaseButton} />
                <CustomizableSkeleton card={1} style={styles.increaseAndDecreaseButton} />
            </View>

            
            {/* Category Dropdown */}
            { 
                type !== "Edit Goals Details" && (
                    <>
                        <View style={styles.dropdownItemContainer}>
                            <CustomizableSkeleton card={1} style={styles.categoryDropdownSkeletonContainer} />
                        </View>

                        {/* Month & Year Dropdown */}
                        <View style={styles.dropdownItemContainer}>
                            <View style={styles.monthYearDropdownContainer}>
                                <CustomizableSkeleton card={1} style={styles.monthDropdwonSkeleton} />
                                <CustomizableSkeleton card={1} style={styles.yearDropdownSkeleton} />
                            </View>
                        </View>
                    </>
                )
            }

            {/* Save Button */}
            <CustomizableSkeleton card={1} cardWidth={SCREEN_WIDTH - scale(40)} cardHeight={60} style={styles.saveButtonStyle} />
        </View>
    )
}

export default GoalBottomSheetSkeleton
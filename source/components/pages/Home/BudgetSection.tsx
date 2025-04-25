import { View, Text } from 'react-native'
import React from 'react'
import BudgetCircularChart from './BudgetCircularChart'
import { scale } from '../../../theme/scale'
import useDashboardStyle from './useDashboardStyle'
import { CustomizableSkeleton, Dropdown } from '../../common'
import { DropdownIcon, Wrench } from '../../../../assets/icons'
import { Spoon, Home,  } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'
import BudgetSectionSkeleton from './BudgetSectionSkeleton'

const BudgetSection = () => {

    const { Colors } = useTheme()
    const { styles } = useDashboardStyle()

    let months = [
        { label: "January", value: "January" },
        { label: "February", value: "February" },
        { label: "March", value: "March" },
        { label: "April", value: "April" },
        { label: "May", value: "May" },
        { label: "June", value: "June" },
        { label: "July", value: "July" },
        { label: "August", value: "August" },
        { label: "September", value: "September" },
        { label: "October", value: "October" },
        { label: "November", value: "November" },
        { label: "December", value: "December" }
    ];

    const [dropdownMonths, setDropdownMonths] = 
    React.useState<string>('')
    
    const [currentCategory, setCurrentCategory] = 
    React.useState<string>('Transportation');

    return (
        <View style={styles.budgetSectionContainer}>

            {
                true ? (
                    <>
                        <View style={styles.budgetSectionHeadingAndDropdownContainer}>
                            <Text style={styles.sectionHeadingText}>Budget</Text>

                            <Dropdown
                                data={months}
                                placeholder="January"
                                dropdownPosition="bottom"
                                value={dropdownMonths}
                                isSpecialDropdown={true}
                                style={styles.dropdownStyle}
                                selectedTextStyle={{fontSize:12}}
                                dropDownStyle={{width:scale(100)}}
                                placeholderTextStyle={{fontSize:12}}
                                renderRightIcon={() => <DropdownIcon />}
                                containerStyle={styles.dropdownContainerStyle}
                                onChange={item => setDropdownMonths(item.value)}
                            />
                        </View>

                        <View style={styles.budgetGraphSectionContainer}>
                            <View style={{flex:0.5}}>
                                <BudgetCircularChart />
                            </View>
                            <View style={styles.graphItemsContainer}>
                                <View>
                                    <Text style={styles.graphItemHeading}>Food</Text>
                                    <Text style={styles.graphItemAmount}>$130</Text>
                                    <View style={[styles.iconContainer,{backgroundColor:Colors.darkOrange}]}>
                                        <Spoon />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.graphItemHeading}>Rent</Text>
                                    <Text style={styles.graphItemAmount}>$550</Text>
                                    <View style={[styles.iconContainer,{backgroundColor:Colors.darkGreen}]}>
                                        <Home />
                                    </View>
                                </View>
                                <View>
                                <Text style={styles.graphItemHeading}>Utilities</Text>
                                    <Text style={styles.graphItemAmount}>$112</Text>
                                    <View style={[styles.iconContainer,{backgroundColor:Colors.darkGreen}]}>
                                        <Wrench />
                                    </View>
                                </View>
                            </View>
                        </View>
                    
                    </>
                ) : (<BudgetSectionSkeleton />)
            }
        </View>
    )
}

export default BudgetSection
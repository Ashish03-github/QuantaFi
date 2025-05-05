import { View, Text } from 'react-native'
import React from 'react'
import BudgetCircularChart from './BudgetCircularChart'
import { scale } from '../../../theme/scale'
import useDashboardStyle from './useDashboardStyle'
import { CustomizableSkeleton, Dropdown } from '../../common'
import { DropdownIcon, Wrench } from '../../../../assets/icons'
import { Spoon, Home,  } from '../../../../assets/icons'
import { useGetBudgetSummary, useTheme } from '../../../hooks'
import BudgetSectionSkeleton from './BudgetSectionSkeleton'

interface IBudgetSection {
    loading:boolean
}

const BudgetSection:React.FC<IBudgetSection> = ({
    loading
}) => {
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });
    const [dropdownMonths, setDropdownMonths] = React.useState<string>(currentMonth);

    const { Colors } = useTheme();
    const { styles } = useDashboardStyle();
    const { budgetSummary } = useGetBudgetSummary(dropdownMonths);
    console.log("Summary =>",budgetSummary)

    const months = [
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

    return (
        <View style={styles.budgetSectionContainer}>
            {
                !loading ? (
                    <>
                        <View style={styles.budgetSectionHeadingAndDropdownContainer}>
                            <Text style={styles.sectionHeadingText}>Budget</Text>
                            <Dropdown
                                data={months}
                                value={dropdownMonths}
                                placeholder={currentMonth}
                                dropdownPosition="bottom"
                                isSpecialDropdown={true}
                                style={styles.dropdownStyle}
                                selectedTextStyle={{ fontSize: 12 }}
                                dropDownStyle={{ width: scale(100) }}
                                placeholderTextStyle={{ fontSize: 12 }}
                                renderRightIcon={() => <DropdownIcon />}
                                containerStyle={styles.dropdownContainerStyle}
                                onChange={item => setDropdownMonths(item.value)}
                            />
                        </View>

                        <View style={styles.budgetGraphSectionContainer}>
                            <View style={{ flex: 0.5 }}>
                                <BudgetCircularChart data={budgetSummary} />
                            </View>
                            <View style={styles.graphItemsContainer}>
                                {budgetSummary.slice(0,3).map((item,i) => (
                                    <View style={{width:scale(55),marginRight:scale(10)}} key={i}>
                                        <Text ellipsizeMode='tail' numberOfLines={1} style={styles.graphItemHeading}>{item?.category}</Text>
                                        <Text style={styles.graphItemAmount}>${item?.totalSpent}</Text>
                                        <View style={[
                                            styles.iconContainer,
                                            { backgroundColor: [Colors.darkOrange, Colors.darkGreen, Colors.darkGreen][i] }
                                        ]}>
                                            {[<Spoon />, <Home />, <Wrench />][i]}
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </>
                ) : (<BudgetSectionSkeleton /> )
            }
        </View>
    )
}

export default BudgetSection
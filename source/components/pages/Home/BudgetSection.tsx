import {View, Text} from 'react-native';
import React from 'react';
import BudgetCircularChart from './BudgetCircularChart';
import {scale} from '../../../theme/scale';
import useDashboardStyle from './useDashboardStyle';
import {CustomizableSkeleton, Dropdown} from '../../common';
import {DropdownIcon, Wrench} from '../../../../assets/icons';
import {Spoon, Home} from '../../../../assets/icons';
import {useGetBudgetSummary, useTheme} from '../../../hooks';
import BudgetSectionSkeleton from './BudgetSectionSkeleton';

interface IBudgetSection {
  loading: boolean;
}

const BudgetSection: React.FC<IBudgetSection> = ({loading}) => {
  const currentMonth = new Date().toLocaleString('default', {month: 'long'});
  const [dropdownMonths, setDropdownMonths] =
    React.useState<string>(currentMonth);

  const {Colors} = useTheme();
  const {styles} = useDashboardStyle();
  const {budgetSummary} = useGetBudgetSummary(dropdownMonths);

  const months = [
    {label: 'January', value: 'January'},
    {label: 'February', value: 'February'},
    {label: 'March', value: 'March'},
    {label: 'April', value: 'April'},
    {label: 'May', value: 'May'},
    {label: 'June', value: 'June'},
    {label: 'July', value: 'July'},
    {label: 'August', value: 'August'},
    {label: 'September', value: 'September'},
    {label: 'October', value: 'October'},
    {label: 'November', value: 'November'},
    {label: 'December', value: 'December'},
  ];

<<<<<<< HEAD
  return (
    <View style={styles.budgetSectionContainer}>
      {!loading ? (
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
              selectedTextStyle={{fontSize: 12}}
              dropDownStyle={{width: scale(100)}}
              placeholderTextStyle={{fontSize: 12}}
              renderRightIcon={() => <DropdownIcon />}
              containerStyle={styles.dropdownContainerStyle}
              onChange={item => setDropdownMonths(item.value)}
            />
          </View>
=======
                        <View style={styles.budgetGraphSectionContainer}>
                            <View style={{ flex: 0.5 }}>
                                <BudgetCircularChart data={budgetSummary} />
                            </View>
                            <View style={styles.graphItemsContainer}>
<<<<<<< HEAD
                                {budgetSummary.slice(0, 3).map((item, i) => {
                                    const category = item?.category;
>>>>>>> f5a6556 (saving fixes)

          <View style={styles.budgetGraphSectionContainer}>
            <View style={{flex: 0.5}}>
              <BudgetCircularChart data={budgetSummary} />
            </View>
            <View style={styles.graphItemsContainer}>
              {budgetSummary.slice(0, 3).map((item, i) => {
                const category = item?.category;

                const renderIcon = () => {
                  switch (category) {
                    case 'Rent':
                      return <Home width={20} height={20} color="white" />;
                    case 'Groceries':
                      return <Spoon width={20} height={20} color="white" />;
                    case 'Utilities':
                      return <Wrench width={20} height={20} color="white" />;

<<<<<<< HEAD
                    // case 'Entertainment':
                    //     return <MusicNote width={20} height={20} color="white" />; // If you have this
                    // case 'Transportation':
                    //     return <Car width={20} height={20} color="white" />; // If you have this
                    // default:
                    //     return <CustomIcon width={20} height={20} color="white" />; // fallback for custom categories
                  }
                };
=======
                                        return (
                                            <View style={{ width: scale(55), marginRight: scale(10) }} key={i}>
                                            <Text ellipsizeMode="tail" numberOfLines={1} style={styles.graphItemHeading}>
                                                {category}
                                            </Text>
                                            <Text ellipsizeMode="tail" numberOfLines={1} style={styles.graphItemAmount}>
                                                ${item?.budgeted}
                                            </Text>
                                            <View style={[styles.iconContainer, { backgroundColor: getBgColor() }]}>
                                                {renderIcon()}
                                            </View>
                                            </View>
                                        );
                                })}
=======
                                {budgetSummary.slice(0,3).map((item,i) => (
                                    <View style={{width:scale(55),marginRight:scale(10)}} key={i}>
                                        <Text ellipsizeMode='tail' numberOfLines={1} style={styles.graphItemHeading}>{item?.category}</Text>
                                        <Text ellipsizeMode='tail' numberOfLines={1} style={styles.graphItemAmount}>${item?.budgeted}</Text>
                                        <View style={[
                                            styles.iconContainer,
                                            { backgroundColor: [Colors.darkOrange, Colors.darkGreen, Colors.darkGreen][i] }
                                        ]}>
                                            {[<Spoon />, <Home />, <Wrench />][i]}
                                        </View>
                                    </View>
                                ))}
>>>>>>> 6f3e879 (saving fixes)
                            </View>
                        </View>
                    </>
                ) :(<BudgetSectionSkeleton /> )
            }
        </View> 
    )
}
>>>>>>> f5a6556 (saving fixes)

                const getBgColor = () => {
                  switch (category) {
                    case 'Rent':
                      return Colors.darkGreen;
                    case 'Groceries':
                      return Colors.darkOrange;
                    case 'Utilities':
                      return Colors.darkGreen;
                    case 'Entertainment':
                      return Colors.purple;
                    case 'Transportation':
                      return Colors.blue;
                    default:
                      return Colors.gray;
                  }
                };

                return (
                  <View
                    style={{width: scale(55), marginRight: scale(10)}}
                    key={i}>
                    <Text
                      ellipsizeMode="tail"
                      numberOfLines={1}
                      style={styles.graphItemHeading}>
                      {category}
                    </Text>
                    <Text
                      ellipsizeMode="tail"
                      numberOfLines={1}
                      style={styles.graphItemAmount}>
                      ${item?.budgeted}
                    </Text>
                    <View
                      style={[
                        styles.iconContainer,
                        {backgroundColor: getBgColor()},
                      ]}>
                      {renderIcon()}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </>
      ) : (
        <BudgetSectionSkeleton />
      )}
    </View>
  );
};

export default BudgetSection;

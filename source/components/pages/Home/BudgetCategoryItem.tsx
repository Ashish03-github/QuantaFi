import React from 'react';
import { View, Text } from 'react-native';
import useDashboardStyle from './useDashboardStyle';
import { scale } from '../../../theme/scale';
import { Car, CustomIcon, Home, Music, Spoon, Wrench } from '../../../../assets/icons';
import { CategoryExpenditure } from '../../../hooks/index.type';

const BudgetCategoryItem = ({ item }:{item:CategoryExpenditure}) => {
  const category = item?.category;
  const { styles } = useDashboardStyle()

  const renderIcon = () => {
    switch (category) {
      case 'Rent':
        return <Home width={20} height={20} color="white" />;
      case 'Groceries':
        return <Spoon width={20} height={20} color="white" />;
      case 'Utilities':
        return <Wrench width={20} height={20} color="white" />;
      case 'Entertainment':
        return <Music width={20} height={20} color="white" />;
      case 'Transportation':
        return <Car width={20} height={20} color="white" />;
      default:
        return <CustomIcon width={20} height={20} color="white" />;
    }
  };

  const getBgColor = () => {
    if (item.totalSpent > item.budgeted) return '#B84B38';
    return '#006D32';
  };

  return (
    <View style={{ width: scale(55), marginRight: scale(10) }}>
      <Text
        ellipsizeMode="tail"
        numberOfLines={1}
        style={styles.graphItemHeading}
      >
        {category}
      </Text>
      <Text
        ellipsizeMode="tail"
        numberOfLines={1}
        style={styles.graphItemAmount}
      >
        ${item?.budgeted}
      </Text>
      <View style={[styles.iconContainer, { backgroundColor: getBgColor() }]}>
        {renderIcon()}
      </View>
    </View>
  );
};

export default BudgetCategoryItem;

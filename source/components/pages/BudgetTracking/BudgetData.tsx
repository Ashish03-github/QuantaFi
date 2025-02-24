import {
  View,
  Text,
  TouchableOpacity,
  GestureResponderEvent,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {Button, SimpleButton} from '../../common';
import {ButtonProps} from '../../common/Button';
import {ICategory, ISaveBudgetRes} from '../../../hooks/index.type';
import Animated, {SlideInRight, SlideOutLeft} from 'react-native-reanimated';
import Loader from './Loader';

interface BudgetDataProps {
  loading?: boolean;
  headingText: string;
  budgetData?: ISaveBudgetRes;
  buttons: ButtonProps[];
  handleEdit: (item: ICategory) => void;
  onAddMore?: (event: GestureResponderEvent) => void;
  handlePrevious?: (event: GestureResponderEvent) => void;
  handleNext?: (event: GestureResponderEvent) => void;
}

const BudgetData: React.FC<BudgetDataProps> = ({
  loading,
  headingText,
  buttons,
  budgetData,
  onAddMore,
  handlePrevious,
  handleNext,
  handleEdit,
}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  let totalBudget = 0;
  budgetData?.budget.categories.forEach(
    cat => (totalBudget += cat.budgetedAmount),
  );

  return (
    <View style={styles.budgetItemBox}>
      <View style={Layout.row}>
        {buttons.map(button => (
          <Button key={button.label} {...button} />
        ))}
      </View>
      <Text style={[styles.budgetHeaderText]}>{headingText}</Text>

      {budgetData?.budget.categories.length ? (
        <View style={styles.budgetItems}>
          <View style={Layout.rowHCenter}>
            <TouchableOpacity
              style={{paddingRight: 10}}
              onPress={handlePrevious}>
              <Icon name="chevron-left" color={Colors.white} size={25} />
            </TouchableOpacity>

            {loading ? (
              <Loader />
            ) : (
              <Animated.View
                style={Layout.fill}
                entering={SlideInRight.duration(500)}
                exiting={SlideOutLeft.duration(500)}>
                {budgetData?.budget.categories.length
                  ? budgetData?.budget.categories.map((item, ind) => (
                      <View key={item._id} style={styles.budgetItem}>
                        <Text style={styles.budgetItemText}>{item.name}</Text>
                        <View style={styles.budgetItemLine}></View>
                        <TouchableOpacity
                          style={[Layout.rowHCenter]}
                          activeOpacity={0.8}
                          onPress={() => handleEdit(item)}>
                          <Text style={styles.budgetItemText}>
                            ${item.budgetedAmount}
                          </Text>
                          <Icon
                            name="pencil-outline"
                            color={Colors.white}
                            size={13}
                            style={{marginLeft: 5}}
                          />
                        </TouchableOpacity>
                      </View>
                    ))
                  : null}
              </Animated.View>
            )}

            <TouchableOpacity style={{paddingLeft: 10}} onPress={handleNext}>
              <Icon name="chevron-right" color={Colors.white} size={25} />
            </TouchableOpacity>
          </View>
          {budgetData?.budget.categories.length ? (
            <View style={{marginHorizontal: 35}}>
              <SimpleButton
                label="Add More +"
                style={[Layout.selfEnd, {marginVertical: 15}]}
                labelStyle={{
                  color: Colors.primaryColor,
                }}
                disabled={false}
                onPress={onAddMore}
              />
              <View style={[styles.budgetItem, {marginBottom: 0}]}>
                <Text style={styles.budgetItemText}>Total Budget</Text>
                <View style={styles.budgetItemLine}></View>
                <Text style={styles.budgetItemText}>${totalBudget}</Text>
              </View>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
};

export default BudgetData;

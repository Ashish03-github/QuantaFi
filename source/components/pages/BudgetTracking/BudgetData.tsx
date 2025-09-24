import {
  View,
  Text,
  TouchableOpacity,
  GestureResponderEvent,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDeleteExpenses, useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {Button, SimpleButton} from '../../common';
import {ButtonProps} from '../../common/Button';
import {ICategory, ISaveBudgetRes} from '../../../hooks/index.type';
import Animated, {SlideInRight, SlideOutLeft} from 'react-native-reanimated';
import Loader from './Loader';
import { btnOpacity } from '../../../theme/variables';
import { formatCurrency } from '../../../utils/formattedText';


interface IDeleteBudget {
  budgetId:string,
  categoryId:string,
  text:string
}

interface BudgetDataProps {
  loading?: boolean;
  showAddBtn?: boolean;
  headingText: string;
  budgetData?: ISaveBudgetRes;
  buttons: ButtonProps[];
  handleEdit: (item: ICategory) => void;
  onAddMore?: (event: GestureResponderEvent) => void;
  handlePrevious?: (event: GestureResponderEvent) => void;
  handleNext?: (event: GestureResponderEvent) => void;
  handleDelete: ({ budgetId, categoryId, text }: IDeleteBudget) => void
}

const BudgetData: React.FC<BudgetDataProps> = ({
  loading,
  headingText,
  buttons,
  budgetData,
  onAddMore,
  handlePrevious,
  showAddBtn = true,
  handleNext,
  handleEdit,
  handleDelete
}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  let totalBudget = 0;
  budgetData?.budget.categories.forEach(
    cat => (totalBudget += cat.budgetedAmount),
  );

  return (
    <View testID='budget-data-section' style={styles.budgetItemBox}>
      <View style={Layout.row}>
        {buttons.map(button => (
          <Button testID={button.label} key={button.label} {...button} />
        ))}
      </View>
      <Text testID='heading-text' style={[styles.budgetHeaderText]}>{headingText}</Text>

      <View style={styles.budgetItems}>
        <View style={Layout.rowHCenter}>
          <TouchableOpacity testID='pre-btn' style={{paddingRight: 10}} onPress={handlePrevious}>
            <Icon name="chevron-left" color={Colors.white} size={25} />
          </TouchableOpacity>

          {loading ? (
            <Loader testID='loader' />
          ) : (
            <Animated.View
              testID={'budget-details-section'}
              style={Layout.fill}
              entering={SlideInRight.duration(500)}
              exiting={SlideOutLeft.duration(500)}>
              {budgetData?.budget.categories.length ? (
                budgetData?.budget.categories.map((item, ind) => (
                  <View key={item._id || ind} style={styles.budgetItem}>
                    <Text style={styles.budgetItemText}>{item.name}</Text>
                    <View style={styles.budgetItemLine}></View>
                    <TouchableOpacity
                      testID='edit-budget-btn'
                      style={[Layout.rowHCenter]}
                      activeOpacity={0.8}
                      onPress={() => showAddBtn && handleEdit(item)}>
                      <Text style={styles.budgetItemText}>
                        ${item.budgetedAmount}
                      </Text>
                      {showAddBtn ? (
                        <Icon
                          name="pencil-outline"
                          color={Colors.white}
                          size={16}
                          style={{marginLeft: 5}}
                        />
                      ) : null}
                    </TouchableOpacity>
                    
                    { showAddBtn ? (
                        <TouchableOpacity 
                          testID='delete-budget-btn'
                          activeOpacity={btnOpacity}
                          onPress={()=>{
                            handleDelete({
                              budgetId:budgetData.budget._id,
                              categoryId:item._id || '',
                              text:`Budget of ${formatCurrency(item.budgetedAmount)} in category ${item.name} will be deleted.`
                            })
                          }} 
                        >
                          <Icon
                            name="delete-outline"
                            color={Colors.lightRed}
                            size={16}
                            style={{marginLeft: 5}}
                          />
                        </TouchableOpacity>
                      ) : null
                    }
                  </View>
                ))
              ) : (
                <Text testID='empty-budget-section-text' style={styles.nodata}>
                  Add some budget to show here...
                </Text>
              )}
            </Animated.View>
          )}

          <TouchableOpacity testID='next-btn' style={{paddingLeft: 10}} onPress={handleNext}>
            <Icon name="chevron-right" color={Colors.white} size={25} />
          </TouchableOpacity>
        </View>

        <View style={{marginHorizontal: 35}}>
          {showAddBtn ? (
            <SimpleButton
              testID='add-more-btn'
              label="Add More +"
              style={[Layout.selfEnd, {marginVertical: 15}]}
              labelStyle={{
                color: Colors.primaryColor,
              }}
              disabled={false}
              onPress={onAddMore}
            />
          ) : null}
          {budgetData?.budget.categories.length ? (
            <View style={[styles.budgetItem, {marginBottom: 0}]}>
              <Text style={styles.budgetItemText}>Total Budget</Text>
              <View style={styles.budgetItemLine}></View>
              <Text testID='budget-amount' style={styles.budgetItemText}>${totalBudget}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default BudgetData;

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
import {useBudgetStyles} from '../../../components/pages/BudgetTracking';
import {Button, SimpleButton} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {IExpense, IGetExpensesRes} from '../../../hooks/index.type';
import Animated, {SlideInRight, SlideOutLeft} from 'react-native-reanimated';
import Loader from '../../../components/pages/BudgetTracking/Loader';
import {btnOpacity} from '../../../theme/variables';
import {formatCurrency} from '../../../utils/formattedText';

interface ExpensesDataProps {
  loading?: boolean;
  showAddBtn?: boolean;
  headingText: string;
  expensesData?: IGetExpensesRes;
  buttons: ButtonProps[];
  handleEdit: (item: IExpense) => void;
  onAddMore?: (event: GestureResponderEvent) => void;
  handlePrevious?: (event: GestureResponderEvent) => void;
  handleNext?: (event: GestureResponderEvent) => void;
  handleDelete: (expenseId: string, text: string) => void;
}

const ExpensesData: React.FC<ExpensesDataProps> = ({
  loading,
  showAddBtn = true,
  headingText,
  buttons,
  expensesData,
  onAddMore,
  handlePrevious,
  handleNext,
  handleEdit,
  handleDelete,
}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  let totalBudget = 0;
  expensesData?.expenses.forEach(cat => (totalBudget += cat.amount));

  return (
    <View testID="expenses-data" style={styles.budgetItemBox}>
      <View testID="expenses-buttons-row" style={Layout.row}>
        {buttons.map(button => (
          <Button
            testID={`button-${button.label}`}
            key={button.label}
            {...button}
          />
        ))}
      </View>
      <Text testID="expenses-heading" style={[styles.budgetHeaderText]}>
        {headingText}
      </Text>

      <View testID="expenses-items-wrapper" style={styles.budgetItems}>
        <View testID="navigation-row" style={Layout.rowHCenter}>
          <TouchableOpacity
            testID="previous-button"
            style={{paddingRight: 10}}
            onPress={handlePrevious}>
            <Icon name="chevron-left" color={Colors.white} size={25} />
          </TouchableOpacity>

          {loading ? (
            <Loader testID="loader" />
          ) : (
            <Animated.View
              testID="expenses-animated-container"
              style={Layout.fill}
              entering={SlideInRight.duration(500)}
              exiting={SlideOutLeft.duration(500)}>
              {expensesData?.expenses.length ? (
                expensesData?.expenses.map((item, ind) => (
                  <View
                    testID={`expense-item-${item._id}`}
                    key={item._id}
                    style={styles.budgetItem}>
                    <Text
                      testID={`expense-category-${item._id}`}
                      style={styles.budgetItemText}>
                      {item.category}
                    </Text>
                    <View style={styles.budgetItemLine} />
                    <TouchableOpacity
                      testID={`edit-button-${item._id}`}
                      style={[Layout.rowHCenter]}
                      activeOpacity={0.8}
                      onPress={() => showAddBtn && handleEdit(item)}>
                      <Text style={styles.budgetItemText}>${item.amount}</Text>
                      {showAddBtn ? (
                        <Icon
                          name="pencil-outline"
                          color={Colors.white}
                          size={16}
                          style={{marginLeft: 5}}
                        />
                      ) : null}
                    </TouchableOpacity>
                    {showAddBtn ? (
                      <TouchableOpacity
                        testID={`delete-button-${item._id}`}
                        activeOpacity={btnOpacity}
                        onPress={() =>
                          handleDelete(
                            item._id,
                            `Expense of ${formatCurrency(
                              item.amount,
                            )} in category ${item.category} will be deleted.`,
                          )
                        }>
                        <Icon
                          name="delete-outline"
                          color={Colors.lightRed}
                          size={16}
                          style={{marginLeft: 5}}
                        />
                      </TouchableOpacity>
                    ) : null}
                  </View>
                ))
              ) : (
                <Text testID="no-data-text" style={styles.nodata}>
                  Add some expense to show here...
                </Text>
              )}
            </Animated.View>
          )}

          <TouchableOpacity
            testID="next-button"
            style={{paddingLeft: 10}}
            onPress={handleNext}>
            <Icon name="chevron-right" color={Colors.white} size={25} />
          </TouchableOpacity>
        </View>

        <View testID="footer-section" style={{marginHorizontal: 35}}>
          {showAddBtn ? (
            <SimpleButton
              label="Add More +"
              testID="add-more-button"
              style={[Layout.selfEnd, {marginVertical: 15}]}
              labelStyle={{
                color: Colors.primaryColor,
              }}
              disabled={false}
              onPress={onAddMore}
            />
          ) : null}
          {expensesData?.expenses.length ? (
            <View
              testID="total-expense-row"
              style={[styles.budgetItem, {marginBottom: 0}]}>
              <Text style={styles.budgetItemText}>Total Expenses</Text>
              <View style={styles.budgetItemLine} />
              <Text style={styles.budgetItemText}>${totalBudget}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default ExpensesData;

import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {Button, SimpleButton} from '../../common';
import {ButtonProps} from '../../common/Button';

interface BudgetDataProps {
  buttons: ButtonProps[];
  budgetItems: {
    name: string;
    amount: string;
  }[];
}

const BudgetData: React.FC<BudgetDataProps> = ({buttons, budgetItems}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  return (
    <View style={styles.budgetItemBox}>
      <View style={Layout.row}>
        {buttons.map(button => (
          <Button key={button.label} {...button} />
        ))}
      </View>

      {budgetItems.length ? (
        <View style={styles.budgetItems}>
          <View style={Layout.rowHCenter}>
            <TouchableOpacity style={{paddingRight: 10}}>
              <Icon name="chevron-left" color={Colors.white} size={25} />
            </TouchableOpacity>

            <View style={Layout.fill}>
              {budgetItems.map((item, index) => (
                <View key={item.name + index} style={styles.budgetItem}>
                  <Text style={styles.budgetItemText}>{item.name}</Text>
                  <View style={styles.budgetItemLine}></View>
                  <Text style={styles.budgetItemText}>${item.amount}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={{paddingLeft: 10}}>
              <Icon name="chevron-right" color={Colors.white} size={25} />
            </TouchableOpacity>
          </View>
          <View style={{marginHorizontal: 35}}>
            <SimpleButton
              label="Add More +"
              style={[Layout.selfEnd, {marginVertical: 15}]}
              labelStyle={{
                color: Colors.primaryColor,
              }}
              disabled={false}
              onPress={() => {}}
            />
            <View style={[styles.budgetItem, {marginBottom: 0}]}>
              <Text style={styles.budgetItemText}>Total Budget</Text>
              <View style={styles.budgetItemLine}></View>
              <Text style={styles.budgetItemText}>$25800</Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default BudgetData;

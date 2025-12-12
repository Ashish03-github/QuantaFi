import {View, Text} from 'react-native';
import React, {Fragment} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {SimpleButton, Table} from '../../../components/common';
import {DrawerNavigation} from '../../../navigation';
import {fontScale} from '../../../theme/scale';
import {ISaveBudgetRes} from '../types';

interface BudgetTableProps {
  budgetData?: ISaveBudgetRes;
  getSummaryTableLoading?: boolean;
  summaryTableDataFormatted: (string | number)[][];
}

const BudgetTable: React.FC<BudgetTableProps> = ({
  budgetData,
  getSummaryTableLoading,
  summaryTableDataFormatted,
}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();
  const navigation = useNavigation<DrawerNavigation>();

  const handleNavigateToHistory = () => {
    navigation.navigate('BudgetHistory', {budgetId: budgetData?.budget._id});
  };

  console.log(budgetData?.budget?.categories.length);

  // Hide table completely when there's no data
  if (!budgetData || budgetData?.budget?.categories.length === 0) {
    return null;
  }

  return (
    <Fragment>
      <View>
        <View style={[Layout.row, Layout.scrollSpaceBetween]}>
          <Text testID="section-heading" style={styles.heading}>
            Summary Table
          </Text>
          <SimpleButton
            label="Budget Edit History"
            labelStyle={{color: Colors.primaryColor, fontSize: fontScale(10)}}
            onPress={handleNavigateToHistory}
          />
        </View>

        <Table
          testID="budget-table"
          noDataText="We couldn't find a budget for that period"
          loading={getSummaryTableLoading}
          tableHead={['Month', 'Savings']}
          tableBody={summaryTableDataFormatted}
          containerStyle={styles.tavleContainer}
        />
      </View>
    </Fragment>
  );
};

export default BudgetTable;

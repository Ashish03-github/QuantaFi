import {View, Text} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {SimpleButton, Table} from '../../common';

interface BudgetTableProps {
  getSummaryTableLoading?: boolean;
  summaryTableDataFormatted: (string | number)[][];
}

const BudgetTable: React.FC<BudgetTableProps> = ({
  getSummaryTableLoading,
  summaryTableDataFormatted,
}) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  return (
    <View>
      <View style={[Layout.row, Layout.scrollSpaceBetween]}>
        <Text style={styles.heading}>Summary Table</Text>
        <SimpleButton
          label="Generate Report"
          labelStyle={{color: Colors.primaryColor}}
        />
      </View>

      <Table
        loading={getSummaryTableLoading}
        tableHead={['Month', 'Savings']}
        tableBody={summaryTableDataFormatted}
        containerStyle={styles.tavleContainer}></Table>
    </View>
  );
};

export default BudgetTable;

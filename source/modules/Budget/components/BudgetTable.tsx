import {View, Text} from 'react-native';
import React, { Fragment } from 'react';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {SimpleButton, Table} from '../../../components/common';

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
    <Fragment>
      {
        summaryTableDataFormatted.length > 0 ?
          <View>
            <View style={[Layout.row, Layout.scrollSpaceBetween]}>
              <Text testID="section-heading" style={styles.heading}>Summary Table</Text>
              {/* <SimpleButton
                label="Generate Report"
                labelStyle={{color: Colors.primaryColor}}
              /> */}
            </View>

            <Table
              testID="budget-table"
              noDataText="We couldn't find a budget for that period"
              loading={getSummaryTableLoading}
              tableHead={['Month', 'Savings']}
              tableBody={summaryTableDataFormatted}
              containerStyle={styles.tavleContainer} />
          </View>
        : null }
    </Fragment>
  );
};

export default BudgetTable;

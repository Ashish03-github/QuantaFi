import {View, Text, ScrollView} from 'react-native';
import React from 'react';
// import {Table, TableWrapper, Row, Rows} from 'react-native-reanimated-table';
import {useBudgetSummaryTable, useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {SCREEN_WIDTH} from '../../../theme/layout';
import {ITableData} from '../../../hooks/index.type';
import {SimpleButton, Table} from '../../common';

const BudgetTable = () => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();
  const {getSummaryTableLoading, summaryTableDataFormatted} =
    useBudgetSummaryTable();

  const tableData: ITableData = {
    loading: false,
    tableHead: ['Month', 'Savings'],
    widthArr: [70, SCREEN_WIDTH - 50 - 70],
    tableData: summaryTableDataFormatted,
    // tableData: [
    //   ['Feb 25', '$ 120'],
    //   ['Jan 25', '$ 360'],
    //   ['Dec 24', '$ 243'],
    //   ['Nov 24', '$ 486'],
    // ],
  };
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

      {/* <Table style={styles.tavleContainer}>
        <Row
          data={tableData.tableHead}
          widthArr={tableData.widthArr}
          style={styles.rowBox}
          textStyle={styles.headerText}
        />
      </Table>

      <ScrollView>
        <Table>
          {tableData.tableData.map((rowData, index) => (
            <Row
              key={index}
              data={rowData}
              widthArr={tableData.widthArr}
              style={styles.rowBox}
              textStyle={styles.text}
            />
          ))}
        </Table>
      </ScrollView> */}
    </View>
  );
};

export default BudgetTable;

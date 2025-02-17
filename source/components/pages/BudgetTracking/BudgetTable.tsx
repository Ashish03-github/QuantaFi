import {View, Text, ScrollView} from 'react-native';
import React from 'react';
import {Table, TableWrapper, Row, Rows} from 'react-native-reanimated-table';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import {SCREEN_WIDTH} from '../../../theme/layout';

interface ITableData {
  loading: boolean;
  tableHead: string[];
  widthArr: number[];
  tableData: (string | number)[][];
}

const BudgetTable = () => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const tableData: ITableData = {
    loading: false,
    tableHead: ['Month', 'Savings'],
    widthArr: [60, SCREEN_WIDTH - 50 - 60],
    tableData: [
      ['Feb 25', '$ 120'],
      ['Jan 25', '$ 360'],
      ['Dec 24', '$ 243'],
      ['Nov 24', '$ 486'],
    ],
  };
  return (
    <View>
      <Table style={styles.tavleContainer}>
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
      </ScrollView>
    </View>
  );
};

export default BudgetTable;

import {View, Text, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import TableSkeleton from './TableSkeleton';

interface TableProps {
  testID?:string;
  loading?: boolean;
  noDataText?: string;
  tableHead: string[];
  tableBody: (string | number)[][];
  containerStyle?: StyleProp<ViewStyle>;
}

const Table: React.FC<TableProps> = ({
  testID,
  loading,
  tableBody,
  tableHead,
  noDataText,
  containerStyle,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View testID={testID} style={[styles.container, containerStyle]}>
      <View style={styles.tableHead}>
        {tableHead.map((head, ind) => (
          <View
            key={head + ind}
            testID={`table-head-cell-${ind}`}
            style={[
              styles.tableCell,
              ind === tableHead.length - 1 && styles.lastCell,
            ]}>
            <Text
              style={[
                styles.tableHeading,
                ind === tableHead.length - 1 && styles.lastText,
              ]}>
              {head}
            </Text>
          </View>
        ))}
      </View>

      {loading ? (
        <TableSkeleton testID="table-skeleton" items={5} rows={tableHead.length} />
      ) : tableBody.length ? (
        tableBody.map((body, index) => (
          <View key={index} testID={`table-row-${index}`} style={styles.tableBody}>
            {body.map((item, ind) => (
              <View
                testID={`table-cell-${index}-${ind}`}
                key={item.toString() + ind + index}
                style={[
                  styles.tableCell,
                  ind === body.length - 1 && styles.lastCell,
                ]}>
                <Text
                  testID={`table-body-text-${index}-${ind}`}
                  style={[
                    styles.tableBodyText,
                    ind === body.length - 1 && styles.lastText,
                  ]}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
        ))
      ) : (
        <View testID="no-data-container" style={styles.no_data_container}>
          <Text style={styles.nodataText}>
            {noDataText ? noDataText : 'No data found'}
          </Text>
        </View>
      )}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {},
    tableHead: {
      ...Layout.row,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    tableBody: {
      ...Layout.row,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    tableCell: {
      ...Layout.fill,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsStart,
    },
    lastCell: {
      ...Layout.alignItemsEnd,
    },
    tableHeading: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      color: Colors.lightGrey,
      ...Fonts.textCenter,
    },
    tableBodyText: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.white,
      ...Fonts.textCenter,
    },
    lastText: {
      textAlign: 'right',
    },
    no_data_container: {
      ...Layout.fullWidth,
      ...Layout.center,
      height: 50,
    },
    nodataText: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      color: Colors.lightGrey,
    },
  });

export default Table;

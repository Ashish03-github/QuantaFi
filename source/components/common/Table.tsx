import {View, Text, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import TableSkeleton from './TableSkeleton';

interface TableProps {
  loading?: boolean;
  noDataText?: string;
  tableHead: string[];
  tableBody: (string | number)[][];
  containerStyle?: StyleProp<ViewStyle>;
}

const Table: React.FC<TableProps> = ({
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
    <View style={[styles.container, containerStyle]}>
      <View style={styles.tableHead}>
        {tableHead.length
          ? tableHead.map((head, ind) => (
              <Text key={head + ind} style={styles.tableHeading}>
                {head}
              </Text>
            ))
          : null}
      </View>

      {loading ? (
        <TableSkeleton items={5} rows={tableHead.length} />
      ) : tableBody.length ? (
        tableBody.map((body, index) => (
          <View key={index} style={styles.tableBody}>
            {body.map((item, ind) => (
              <Text
                key={item.toString() + ind + index}
                style={styles.tableBodyText}>
                {item}
              </Text>
            ))}
          </View>
        ))
      ) : (
        <View style={styles.no_data_container}>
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
      ...Layout.scrollSpaceBetween,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    tableHeading: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      color: Colors.lightGrey,
    },
    tableBody: {
      ...Layout.row,
      ...Layout.scrollSpaceBetween,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    tableBodyText: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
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

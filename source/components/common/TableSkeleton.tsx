import {View, Text, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

interface TableSkeletonProps {
  testID?:string
  items?: number;
  rows?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({items = 5, rows = 2, testID}) => {
  const [totalItems, setTotalItems] = React.useState<number[]>([]);
  const [totalRows, setTotalRows] = React.useState<number[]>([]);

  React.useEffect(() => {
    const itemsTemp: number[] = [];
    for (let i = 0; i < items; i++) itemsTemp.push(i);
    setTotalItems(itemsTemp);

    const rowsTemp: number[] = [];
    for (let i = 0; i < rows; i++) rowsTemp.push(i);
    setTotalRows(rowsTemp);
  }, [items]);

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View testID='table-skeleton'>
      {totalItems.map((item, ind) => (
        <View key={item.toString() + ind} style={styles.tableBody}>
          {totalRows.map((_, ind) => (
            <View key={ind} style={{borderRadius: 100, overflow: 'hidden'}}>
              <SkeletonPlaceholder
                speed={3000}
                backgroundColor={Colors.skeletonBackground}
                highlightColor={Colors.skeletonHighlight}>
                <View style={styles.tableBodyText}></View>
              </SkeletonPlaceholder>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    tableBody: {
      ...Layout.row,
      ...Layout.scrollSpaceBetween,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    tableBodyText: {
      height: Fonts.defaultFontSize.fontSize + 5,
      width: 50,
    },
  });

export default TableSkeleton;

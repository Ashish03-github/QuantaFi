import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import {formatCurrency} from '../../../utils/formattedText';
import EditIcon from '../../../../assets/icons/Edit';
import {format} from 'date-fns';

export interface CategoryTransaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  tag: string;
}

export interface CategoryTransactionsDetails {
  category: string;
  budgeted: number;
  totalSpent: number;
  transactions: CategoryTransaction[];
}

interface CategoryTransactionsSheetProps {
  categoryName?: string;
  budgeted?: number;
  totalSpent?: number;
  transactions: CategoryTransaction[];
  onEditTransaction?: (transaction: CategoryTransaction) => void;
}

const CategoryTransactionsSheet: React.FC<CategoryTransactionsSheetProps> = ({
  categoryName,
  budgeted = 0,
  totalSpent = 0,
  transactions,
  onEditTransaction,
}) => {
  const {Colors, Fonts} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  const remaining = Math.max(budgeted - totalSpent, 0);
  const title = categoryName || 'Transactions';

  const renderTransaction = ({item}: {item: CategoryTransaction}) => {
    const formattedDate = format(new Date(item.date), 'MMM dd, yyyy');

    return (
      <View style={styles.transactionRow}>
        <View style={styles.transactionMeta}>
          <Text style={styles.merchantText}>{item.merchant}</Text>
          <Text style={styles.dateText}>{formattedDate}</Text>
          <View style={styles.tagChip}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.amountText}>{formatCurrency(item.amount)}</Text>
          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.7}
            onPress={() => onEditTransaction?.(item)}>
            <EditIcon width={14} height={14} color={Colors.primaryColor} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.sheetContent}>
      <Text style={styles.categoryTitle}>{title}</Text>
      <View style={styles.summaryContainer}>
        {/* <Text style={styles.selectedCategory}>Spent</Text> */}
        <View style={styles.summaryHeadingRow}>
          <Text style={styles.summaryHeadingLabel}>Spent</Text>
          <Text style={styles.summaryHeadingValue}>
            {formatCurrency(totalSpent)}
          </Text>
        </View>
        <Text style={styles.summaryMetaText}>
          Budget {formatCurrency(budgeted)} | Left {formatCurrency(remaining)}
        </Text>
      </View>
      <FlatList
        data={transactions}
        keyExtractor={item => item.id}
        renderItem={renderTransaction}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          transactions.length ? undefined : styles.emptyContainer
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No transactions found for this category.
          </Text>
        }
      />
    </View>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
  StyleSheet.create({
    sheetContent: {
      flex: 1,
      paddingBottom: verticalScale(20),
    },
    categoryTitle: {
      ...Fonts.font600,
      ...Fonts.sz20,
      color: Colors.white,
      // marginBottom: verticalScale(8),
    },
    summaryContainer: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      marginBottom: verticalScale(20),
      paddingHorizontal: scale(4),
    },
    summaryHeadingRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
    },
    selectedCategory: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz20,
      marginRight: scale(8),
    },
    summaryHeadingLabel: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz30,
      marginRight: scale(8),
    },
    summaryHeadingValue: {
      ...Fonts.font500,
      ...Fonts.sz36,
      color: Colors.white,
    },
    summaryMetaText: {
      ...Fonts.font500,
      color: Colors.lightGrey,
      ...Fonts.sz16,
      // marginTop: verticalScale(6),
    },
    transactionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: verticalScale(12),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: Colors.backgroundColor2,
    },
    transactionMeta: {
      flex: 1,
      paddingRight: scale(12),
    },
    merchantText: {
      ...Fonts.font500,
      color: Colors.white,
      fontSize: scale(13),
    },
    dateText: {
      ...Fonts.sz10,
      ...Fonts.font400,
      color: Colors.lightGrey,
      marginTop: verticalScale(2),
    },
    tagChip: {
      marginTop: verticalScale(6),
      alignSelf: 'flex-start',
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      paddingHorizontal: scale(20),
      paddingVertical: verticalScale(4),
    },
    tagText: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz10,
      letterSpacing: 0.2,
    },
    transactionRight: {
      alignItems: 'flex-end',
    },
    amountText: {
      ...Fonts.font600,
      color: Colors.white,
      fontSize: scale(13),
      marginBottom: verticalScale(4),
    },
    editButton: {
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
      backgroundColor: Colors.backgroundColor,
      borderRadius: scale(20),
    },
    emptyContainer: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyText: {
      ...Fonts.font500,
      color: Colors.lightGrey,
      textAlign: 'center',
    },
  });

export default CategoryTransactionsSheet;
// import React, {useMemo, useCallback} from 'react';
// import {
//   ActivityIndicator,
//   FlatList,
//   RefreshControl,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import moment from 'moment';
// import {useTheme} from '../../../hooks';
// import {ThemeColors, ThemeFonts} from '../../../theme/theme.type';
// import {scale, verticalScale} from '../../../theme/scale';
// import {formatCurrency} from '../../../utils/formattedText';
// import {HExpense} from '../../Expenses/types';
// import EditIcon from '../../../assets/icons/Edit';

// interface CategoryTransactionsSheetProps {
//   categoryName: string;
//   budgetedAmount: number;
//   projectedSpent: number;
//   transactions: HExpense[];
//   loading?: boolean;
//   dateRangeLabel?: string;
//   onEditTransaction?: (transaction: HExpense) => void;
//   onRefresh?: () => void;
// }

// const CategoryTransactionsSheet: React.FC<CategoryTransactionsSheetProps> = ({
//   categoryName,
//   budgetedAmount,
//   projectedSpent,
//   transactions,
//   loading,
//   dateRangeLabel,
//   onEditTransaction,
//   onRefresh,
// }) => {
//   const {Colors, Fonts} = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts),
//     [Colors, Fonts],
//   );

//   const computedSpent = useMemo(() => {
//     if (!transactions?.length) {
//       return projectedSpent || 0;
//     }
//     return transactions.reduce((sum, expense) => sum + (expense.amount || 0), 0);
//   }, [projectedSpent, transactions]);

//   const remaining = useMemo(() => {
//     return (budgetedAmount || 0) - computedSpent;
//   }, [budgetedAmount, computedSpent]);

//   const handleEditPress = useCallback(
//     (transaction: HExpense) => {
//       onEditTransaction?.(transaction);
//     },
//     [onEditTransaction],
//   );

//   const renderTransactionItem = useCallback(
//     ({item}: {item: HExpense}) => (
//       <View style={styles.transactionRow}>
//         <View style={styles.transactionLeft}>
//           <Text style={styles.merchantText} numberOfLines={1}>
//             {item.source || item.category}
//           </Text>
//           <Text style={styles.dateText}>
//             {moment(item.date).format('MMM D, YYYY')}
//           </Text>
//           <View style={styles.tagPill}>
//             <Text style={styles.tagText}>{item.category}</Text>
//           </View>
//         </View>

//         <View style={styles.transactionRight}>
//           <Text style={styles.amountText}>
//             {formatCurrency(item.amount || 0)}
//           </Text>
//           <TouchableOpacity
//             accessibilityRole="button"
//             style={styles.editButton}
//             onPress={() => handleEditPress(item)}>
//             <EditIcon width={16} height={16} color={Colors.primaryColor} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     ),
//     [Colors.primaryColor, handleEditPress, styles],
//   );

//   const keyExtractor = useCallback(
//     (item: HExpense) => item._id || `${item.category}-${item.date}`,
//     [],
//   );

//   const isRefreshing = loading && transactions.length > 0;

//   return (
//     <View style={styles.container}>
//       <View style={styles.summaryCard}>
//         <Text style={styles.categoryTitle}>{categoryName}</Text>
//         <Text style={styles.spentLabel}>Spent</Text>
//         <Text style={styles.spentValue}>
//           {formatCurrency(computedSpent || 0)}
//         </Text>
//         <Text style={styles.budgetMeta}>
//           Budget {formatCurrency(budgetedAmount || 0)} | Left{' '}
//           {formatCurrency(Math.abs(remaining || 0))}
//           {remaining < 0 ? ' over' : ''}
//         </Text>
//         {dateRangeLabel ? (
//           <View style={styles.rangePill}>
//             <Text style={styles.rangeText}>{dateRangeLabel}</Text>
//           </View>
//         ) : null}
//       </View>

//       {loading && !transactions.length ? (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator color={Colors.primaryColor} />
//           <Text style={styles.loaderText}>Fetching transactions…</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={transactions}
//           keyExtractor={keyExtractor}
//           style={styles.list}
//           contentContainerStyle={
//             transactions.length === 0 ? styles.emptyContent : undefined
//           }
//           renderItem={renderTransactionItem}
//           showsVerticalScrollIndicator={false}
//           initialNumToRender={8}
//           maxToRenderPerBatch={10}
//           windowSize={10}
//           updateCellsBatchingPeriod={60}
//           refreshControl={
//             onRefresh ? (
//               <RefreshControl
//                 refreshing={isRefreshing}
//                 onRefresh={onRefresh}
//                 tintColor={Colors.primaryColor}
//               />
//             ) : undefined
//           }
//           ListEmptyComponent={
//             <View style={styles.emptyState}>
//               <Text style={styles.emptyTitle}>No transactions yet</Text>
//               <Text style={styles.emptySubtitle}>
//                 Transactions for this category will show up here.
//               </Text>
//             </View>
//           }
//           ListFooterComponent={<View style={{height: verticalScale(40)}} />}
//         />
//       )}
//     </View>
//   );
// };

// const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//     },
//     summaryCard: {
//       backgroundColor: Colors.backgroundColor2,
//       borderRadius: scale(24),
//       paddingHorizontal: scale(20),
//       paddingVertical: verticalScale(20),
//       marginBottom: verticalScale(20),
//     },
//     categoryTitle: {
//       ...Fonts.font500,
//       ...Fonts.mediumFontSize,
//       color: Colors.white,
//       marginBottom: verticalScale(4),
//     },
//     spentLabel: {
//       ...Fonts.font400,
//       fontSize: scale(12),
//       color: Colors.lightGrey,
//     },
//     spentValue: {
//       ...Fonts.font700,
//       fontSize: scale(32),
//       color: Colors.white,
//       marginBottom: verticalScale(6),
//     },
//     budgetMeta: {
//       ...Fonts.font400,
//       color: Colors.lightGrey,
//       fontSize: scale(12),
//     },
//     rangePill: {
//       marginTop: verticalScale(10),
//       alignSelf: 'flex-start',
//       paddingHorizontal: scale(12),
//       paddingVertical: verticalScale(6),
//       borderRadius: scale(20),
//       backgroundColor: Colors.backgroundColorLight,
//     },
//     rangeText: {
//       ...Fonts.font500,
//       fontSize: scale(12),
//       color: Colors.white,
//     },
//     list: {
//       flex: 1,
//     },
//     transactionRow: {
//       flexDirection: 'row',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       paddingVertical: verticalScale(12),
//       borderBottomWidth: StyleSheet.hairlineWidth,
//       borderBottomColor: Colors.grey,
//     },
//     transactionLeft: {
//       flex: 1,
//       paddingRight: scale(10),
//     },
//     merchantText: {
//       ...Fonts.font500,
//       color: Colors.white,
//       fontSize: scale(15),
//       marginBottom: verticalScale(4),
//     },
//     dateText: {
//       ...Fonts.font400,
//       color: Colors.lightGrey,
//       fontSize: scale(12),
//     },
//     tagPill: {
//       marginTop: verticalScale(6),
//       alignSelf: 'flex-start',
//       paddingHorizontal: scale(10),
//       paddingVertical: verticalScale(4),
//       borderRadius: scale(16),
//       backgroundColor: 'rgba(136,225,250,0.18)',
//     },
//     tagText: {
//       ...Fonts.font500,
//       color: Colors.white,
//       fontSize: scale(12),
//     },
//     transactionRight: {
//       alignItems: 'flex-end',
//       justifyContent: 'center',
//     },
//     amountText: {
//       ...Fonts.font600,
//       color: Colors.white,
//       fontSize: scale(16),
//       marginBottom: verticalScale(4),
//     },
//     editButton: {
//       padding: scale(6),
//     },
//     loaderContainer: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     loaderText: {
//       marginTop: verticalScale(10),
//       ...Fonts.font400,
//       color: Colors.lightGrey,
//     },
//     emptyState: {
//       flex: 1,
//       alignItems: 'center',
//       justifyContent: 'center',
//       paddingTop: verticalScale(40),
//     },
//     emptyContent: {
//       flexGrow: 1,
//     },
//     emptyTitle: {
//       ...Fonts.font600,
//       color: Colors.white,
//       fontSize: scale(16),
//       marginBottom: verticalScale(6),
//     },
//     emptySubtitle: {
//       ...Fonts.font400,
//       color: Colors.lightGrey,
//       fontSize: scale(13),
//       textAlign: 'center',
//       paddingHorizontal: scale(30),
//     },
//   });

// export default CategoryTransactionsSheet;

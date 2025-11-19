import React, {useState, useEffect} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {formatCurrency} from '../../../utils/formattedText';
import EditIcon from '../../../../assets/icons/Edit';
import {format} from 'date-fns';
import {Button} from '../../../components/common';
import {returnOnlyNumber} from '../../../utils/validations';
import BudgetAmountField from './micro/BudgetAmountField';
import useCategoryTransactionsSheetStyles from './useCategoryTransactionsSheetStyles';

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
  onHeightChange?: (height: number) => void;
  onSaveTransaction?: (
    transaction: CategoryTransaction,
    newAmount: number,
  ) => void;
}

const CategoryTransactionsSheet: React.FC<CategoryTransactionsSheetProps> = ({
  categoryName,
  budgeted = 0,
  totalSpent = 0,
  transactions,
  onEditTransaction,
  onHeightChange,
  onSaveTransaction,
}) => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useCategoryTransactionsSheetStyles();

  const [editingTransaction, setEditingTransaction] =
    useState<CategoryTransaction | null>(null);
  const [editingAmount, setEditingAmount] = useState<string>('0');
  const [isEditMode, setIsEditMode] = useState(false);

  // Default heights
  const DEFAULT_HEIGHT = verticalScale(650);
  const EDIT_MODE_HEIGHT = verticalScale(300);

  // Update height when edit mode changes
  useEffect(() => {
    if (isEditMode) {
      onHeightChange?.(EDIT_MODE_HEIGHT);
    } else {
      onHeightChange?.(DEFAULT_HEIGHT);
    }
  }, [isEditMode, onHeightChange]);

  // Reset edit mode when transactions change (e.g., category switch or data refresh)
  useEffect(() => {
    if (isEditMode) {
      setIsEditMode(false);
      setEditingTransaction(null);
      setEditingAmount('0');
    }
  }, [transactions]);

  const remaining = Math.max(budgeted - totalSpent, 0);
  const title = categoryName || 'Transactions';

  const handleEditClick = (transaction: CategoryTransaction) => {
    setEditingTransaction(transaction);
    setEditingAmount(transaction.amount.toString());
    setIsEditMode(true);
    onEditTransaction?.(transaction);
  };

  const handleCancel = () => {
    setEditingTransaction(null);
    setEditingAmount('0');
    setIsEditMode(false);
  };

  const handleSave = () => {
    if (editingTransaction) {
      const newAmount = Number(editingAmount) || 0;
      onSaveTransaction?.(editingTransaction, newAmount);
      setEditingTransaction(null);
      setEditingAmount('0');
      setIsEditMode(false);
    }
  };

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
            onPress={() => handleEditClick(item)}>
            <EditIcon width={14} height={14} color={Colors.primaryColor} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Edit Mode View
  // isEditMode && editingTransaction
  if (isEditMode && editingTransaction) {
    const currentAmountNum = Number(editingAmount) || 0;
    const originalAmount = editingTransaction?.amount || 0;
    const difference = currentAmountNum - originalAmount;
    const isIncrease = difference > 0;
    const isDecrease = difference < 0;

    const getDifferenceText = () => {
      if (difference === 0) return null;
      const absDifference = Math.abs(difference);
      if (isIncrease) {
        return `Increase of ${formatCurrency(absDifference)}`;
      } else {
        return `Decrease of ${formatCurrency(absDifference)}`;
      }
    };

    const differenceText = getDifferenceText();
    const displayCategoryName =
      categoryName || editingTransaction?.tag || 'Transaction';

    return (
      <View style={styles.editModeContainer}>
        <Text style={styles.editModeCategoryName}>{displayCategoryName}</Text>

        {/* <InputBox
          testID="new-category-input"
          // label="Marchant Name"
          placeholder="Enter marchant name (optional)"
          // value={customCategoryName.value}
          // error={customCategoryName.error}
          // onChangeText={value => setCustomCategoryName({value, error: ''})}
          containerStyle={{alignSelf: 'center', marginBottom: 20}}
          subContainerStyle={{backgroundColor: 'black', borderWidth:1,borderColor:Colors.p}}
          maxLength={20}
        /> */}

        <View style={{height: verticalScale(110)}}>
          <BudgetAmountField
            value={editingAmount}
            onChangeText={text =>
              setEditingAmount(returnOnlyNumber((Number(text) * 1).toString()))
            }
            placeholder="0"
          />

          {differenceText && (
            <Text
              style={[
                styles.differenceText,
                isIncrease ? styles.increaseText : styles.decreaseText,
              ]}>
              {differenceText}
            </Text>
          )}
        </View>

        <View style={styles.buttonRow}>
          <Button
            label="Cancel"
            withGradient={false}
            testID="cancel-button"
            onPress={handleCancel}
            style={styles.cancelButton}
            textStyle={styles.cancelButtonText}
          />
          <Button
            label="Save"
            testID="save-button"
            onPress={handleSave}
            withGradient={false}
            style={styles.saveButton}
            textStyle={styles.saveButtonText}
            disabled={!editingAmount || Number(editingAmount) <= 0}
          />
        </View>
      </View>
    );
  }

  // List View (Default)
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

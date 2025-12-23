import React from 'react';
import {View, Text, FlatList} from 'react-native';
import {useTheme} from '../../../../hooks';
import useBudgetStyles from '../useBudgetStyles';
import HistoryItem from './HistoryItem';
import {IBudgetHistoryEntry} from '../../hooks/useBudgetHistory';
import {verticalScale} from '../../../../theme/scale';

interface HistoryItemListProps {
  budgetHistory: IBudgetHistoryEntry[];
  loading: boolean;
}

const HistoryItemList: React.FC<HistoryItemListProps> = ({
  budgetHistory,
  loading,
}) => {
  const {Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const renderHistoryItem = ({item}: {item: IBudgetHistoryEntry}) => {
    return <HistoryItem item={item} />;
  };

  if (loading) {
    return (
      <View style={[Layout.center, {height: '150%'}]}>
        <Text style={styles.nodata}>Loading...</Text>
      </View>
    );
  }

  if (budgetHistory.length === 0) {
    return (
      <View style={[Layout.center, {height: '150%'}]}>
        <Text style={styles.nodata}>No budget history available</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={budgetHistory}
      renderItem={renderHistoryItem}
      keyExtractor={item => item._id}
      contentContainerStyle={{
        paddingBottom: verticalScale(20),
      }}
      showsVerticalScrollIndicator={false}
      style={{flex: 1}}
    />
  );
};

export default HistoryItemList;


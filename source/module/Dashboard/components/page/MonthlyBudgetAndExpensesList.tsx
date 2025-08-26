import {View, FlatList, RefreshControl, Text} from 'react-native';
import React from 'react';
import MonthlyCard from './MonthlyCard';
import {scale} from '../../../../theme/scale';
import {CustomizableSkeleton} from '../../../../components/common';
import {getPastYearMonthRange} from '../../../../utils/helper';
import {useMonthlyBudgetAndExpensesListController} from '../../controllers';

interface IMonthlyBudgetAndExpensesList {
  loading: boolean;
}

const MonthlyBudgetAndExpensesList: React.FC<IMonthlyBudgetAndExpensesList> = ({
  loading,
}) => {
  const {listData, refreshing, refreshData} =
    useMonthlyBudgetAndExpensesListController();

  return (
    <View
      testID="monthly-budget-and-expeses-list"
      style={{marginTop: scale(10)}}>
      {!loading && listData.length > 0 ? (
        <FlatList
          horizontal
          data={listData.reverse()}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{paddingHorizontal: 20}}
          renderItem={({item}) => <MonthlyCard cardData={item} />}
          showsHorizontalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refreshData} />
          }
        />
      ) : !loading && Array.isArray(listData) && listData.length <= 0 ? (
        <FlatList
          horizontal
          data={getPastYearMonthRange()}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{paddingHorizontal: 20}}
          renderItem={({item, index}) => (
            <MonthlyCard key={index} cardData={item} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refreshData} />
          }
        />
      ) : (
        <View style={{flexDirection: 'row'}}>
          <CustomizableSkeleton
            testID="loading-skeleton"
            style={{marginLeft: 8}}
            cardWidth={151}
            cardHeight={85}
          />
        </View>
      )}
    </View>
  );
};

export default MonthlyBudgetAndExpensesList;

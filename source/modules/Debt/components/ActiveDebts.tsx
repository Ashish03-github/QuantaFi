import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {scale} from '../../../theme/scale';
import {useGetActiveDebt} from '../hooks';
import DebtCard from './DebtCard';
import {CustomizableSkeleton} from '../../../components/common';
import useDebtStyle from './useDebtStyle';
import {IBills} from '../../Bills/types';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

interface IActiveDebts {
  loading: boolean;
  activeDebt: IBills[];
  onMarkPaid: (bill: IBills) => void;
}
const ActiveDebts = ({loading, activeDebt, onMarkPaid}: IActiveDebts) => {
  const {styles} = useDebtStyle();
  const {getActiveDebts} = useGetActiveDebt();

  React.useEffect(() => {
    CrashReporter.logEvent('Opened ActiveDebts component.', {
      activeDebtCount: activeDebt.length,
    });
  }, []);

  React.useEffect(() => {
    getActiveDebts();
  }, [loading]);

  if (loading) {
    return (
      <View
        style={[
          !loading && activeDebt?.length === 0
            ? {height: scale(220)}
            : {height: scale(310)},
        ]}>
        <CustomizableSkeleton
          card={3}
          cardHeight={90}
          style={{marginTop: scale(12)}}
        />
      </View>
    );
  }

  return (
    <View style={{marginBottom: scale(10)}}>
      {!loading && activeDebt?.length > 0 ? (
        <>
          {activeDebt.map((item, index) => (
            <DebtCard
              onMarkPaidPress={() => onMarkPaid(item)}
              key={index}
              item={item}
            />
          ))}
        </>
      ) : !loading && activeDebt?.length === 0 ? (
        <View style={styles.noItemFountContainer}>
          <Text style={styles.messageText}>
            We couldn’t find any active debts.
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default ActiveDebts;

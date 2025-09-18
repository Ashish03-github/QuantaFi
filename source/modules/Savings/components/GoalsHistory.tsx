import React, {useState, useMemo, useCallback} from 'react';
import {View, Text} from 'react-native';
import useSavingStyle from '../styles/useSavingStyle';
import {filterHistoryDropdown} from './constants';
import {useGetGoalsHistory} from '../hooks';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import {formatCurrency} from '../../../utils/formattedText';
import GoalsHistorySkeleton from './GoalsHistorySkeleton';
import {scale} from '../../../theme/scale';
import {Dropdown} from '../../../components/common';
import {DropdownIcon} from '../../../../assets/icons';

interface IGoalsHistory {
  isLoading: boolean;
}

const GoalsHistory: React.FC<IGoalsHistory> = ({isLoading}) => {
  const {styles} = useSavingStyle();
  const [status, setStatus] = useState(filterHistoryDropdown[1].value);
  const {goalsHistory, isGoalsHistoryLoading, getGoalsHistory} =
    useGetGoalsHistory(status);

  React.useEffect(() => {
    try {
      getGoalsHistory();
      CrashReporter.logEvent('Fetch Goals History - Start', {status});
    } catch (error) {
      CrashReporter.logEvent('Fetch Goals History - Failure', {status, error});
    }
  }, [status, isLoading]);

  const noData = !isGoalsHistoryLoading && goalsHistory.length === 0;

  const handleStatusChange = useCallback((item: {value: string}) => {
    setStatus(item.value);
    CrashReporter.logEvent('Goals History Status Changed', {
      status: item.value,
    });
  }, []);

  const renderHistoryItems = useMemo(
    () =>
      goalsHistory.map((item, index) => (
        <View
          testID={`goal-history-table-row-${index}`}
          key={index}
          style={styles.historyItemContainer}>
          <View style={{flex: 0.6, justifyContent: 'center'}}>
            <Text
              testID={`goal-history-message-text-${index}`}
              numberOfLines={1}
              style={styles.itemHistoryMessageText}>
              {item.name}
            </Text>
          </View>
          <View
            style={{
              flex: 0.4,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}>
            <Text numberOfLines={1} style={styles.itemHistoryAmountText}>
              {formatCurrency(item.currentAmount)}
              <Text style={styles.goalsMessageText}>
                /{formatCurrency(item.targetAmount)}
              </Text>
            </Text>
          </View>
        </View>
      )),
    [goalsHistory, styles],
  );

  const renderNoHistoryText = useMemo(() => {
    CrashReporter.logEvent('No Goals History Found', {status});
    return (
      <Text style={styles.noGoalsHistoryText}>
        {status === 'in-progress'
          ? 'We couldn’t find any in progress goal.'
          : 'We couldn’t find any completed goal.'}
      </Text>
    );
  }, [status, styles.noGoalsHistoryText]);

  if (isGoalsHistoryLoading) {
    return <GoalsHistorySkeleton />;
  }

  return (
    <View
      testID="goal-history-section"
      style={[styles.goalHistoryContainer, noData && {height: scale(200)}]}>
      {/* Header and Filter */}
      <View style={styles.history_dropdownContainer}>
        <Text testID="section-heading" style={styles.historyText}>
          History
        </Text>
        <Dropdown
          dropdownPosition="auto"
          data={filterHistoryDropdown}
          placeholder={filterHistoryDropdown[1].label}
          value={status}
          onChange={handleStatusChange}
          errorTextStyle={styles.dropdownErrorText}
          selectedTextStyle={styles.dropdownCategoriesText}
          placeholderTextStyle={styles.dropdownCategoriesText}
          dropDownStyle={{width: scale(133), marginLeft: scale(-20)}}
          renderRightIcon={() => <DropdownIcon width={12} height={12} />}
          style={styles.historyDropdownContainer}
        />
      </View>

      {/* Labels */}
      <View testID="table-head" style={styles.goal_amountContainer}>
        <Text style={styles.historyText}>Goal</Text>
        <Text style={styles.historyText}>Amount</Text>
      </View>

      {/* Content */}
      {noData ? (
        <View testID="no-data-section" style={styles.noGoalsHistoryContainer}>
          {renderNoHistoryText}
        </View>
      ) : (
        <View testID="goals-history-list">{renderHistoryItems}</View>
      )}
    </View>
  );
};

export default React.memo(GoalsHistory);

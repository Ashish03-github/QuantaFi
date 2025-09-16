import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  Fragment,
} from 'react';
import {View, Text} from 'react-native';
import dayjs from 'dayjs';
import {scale} from '../../../theme/scale';
import {Dropdown} from '../../../components/common';
import {DropdownIcon} from '../../../../assets/icons';
import useReportingStyle from '../styles/useReportingStyle';
import {useTheme} from '../../../hooks';
import {useGetReportingSumaryTableData} from '../hooks';
import SummaryReportSkeleton from './SummaryReportSkeleton';
import {MonthlySummary} from '../types';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

type SummaryTableItem = {
  index: string;
  item: MonthlySummary;
};

const SummaryReport = () => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useReportingStyle();
  const [currentDuration, setCurrentDuration] = useState<string>('6months');
  const [dateRange, setDateRange] = useState({
    start: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    end: dayjs().format('YYYY-MM-DD'),
  });

  const {sumaryData, isSumaryLoading, getSumaryTableData} =
    useGetReportingSumaryTableData(dateRange.start, dateRange.end);

  const activeCategories = useMemo(
    () => [
      {label: 'Last 30 days', value: '30days'},
      {label: 'Last 6 months', value: '6months'},
      {label: 'Last 1 year', value: '1year'},
      // {label: 'Custom Date', value: 'custom'},
    ],
    [],
  );

  const getStartDate = useCallback((range: string) => {
    const now = dayjs();
    switch (range) {
      case '30days':
        return now.subtract(30, 'day');
      case '6months':
        return now.subtract(6, 'month');
      case '1year':
        return now.subtract(1, 'year');
      default:
        return null;
    }
  }, []);

  useEffect(() => {
    CrashReporter.logEvent('Opened SummaryReport screen');
  }, []);

  useEffect(() => {
    const start = getStartDate(currentDuration);
    const end = dayjs();
    if (start) {
      setDateRange({
        start: start.format('YYYY-MM-DD'),
        end: end.format('YYYY-MM-DD'),
      });
    }
  }, [currentDuration, getStartDate]);

  useEffect(() => {
    try {
      getSumaryTableData()
        .then(() => {
          CrashReporter.logEvent('Fetched summary table data', {
            start: dateRange.start,
            end: dateRange.end,
          });
        })
        .catch(error => {
          CrashReporter.reportApiFailure('getSummaryTableData', error, {
            screen: 'SummaryReport',
            method: 'GET',
            url: '/reporting/summary',
            data: dateRange,
          });
        });
    } catch (err) {
      CrashReporter.reportScreenError('SummaryReport', err, {
        reason: 'useEffect fetch failed',
      });
    }
  }, [currentDuration]);

  const ListHeader = useMemo(
    () => (
      <View style={styles.summaryItemHeadingContainer}>
        {['Month', 'Savings', 'Remaining budget'].map((text, idx) => (
          <Text
            key={idx}
            style={[
              styles.actualVsProjectedChartHeadingText,
              Fonts.font600,
              Fonts.mediumFontSize,
              {color: Colors.lightGrey},
            ]}>
            {text}
          </Text>
        ))}
      </View>
    ),
    [styles],
  );

  const renderListItem = useCallback(
    ({index, item}: SummaryTableItem) => {
      CrashReporter.logEvent('Rendered summary row', {month: item.month});
      return (
        <View
          testID="summary-table-row"
          style={styles.summaryItemContainer}
          key={item.month + index}>
          <View style={styles.sumaryTableItem}>
            <Text style={styles.summaryItemText}>{item.month}</Text>
          </View>
          <View style={styles.sumaryTableItem}>
            <Text style={styles.summaryItemText}>{item.savings}</Text>
          </View>
          <View
            style={{
              flex: 0.4,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}>
            <Text style={styles.summaryItemText}>{item.remainingBudget}</Text>
          </View>
        </View>
      );
    },
    [styles],
  );

  return (
    <Fragment>
      <View style={{marginTop: 20}}>
        {!isSumaryLoading ? (
          <View>
            <View style={styles.reportSummaryContainer}>
              <Text
                testID="summary-heading"
                style={styles.actualVsProjectedChartHeadingText}>
                Summary table
              </Text>
              <Dropdown
                testID="summary-dropdown"
                data={activeCategories}
                dropdownPosition="top"
                value={currentDuration}
                isSpecialDropdown={true}
                placeholder="Last 6 Months"
                selectedTextStyle={{fontSize: 12}}
                placeholderTextStyle={{fontSize: 12}}
                dropDownStyle={{width: scale(130)}}
                containerStyle={{width: scale(130)}}
                onChange={item => {
                  setCurrentDuration(item.value);
                  CrashReporter.logEvent('Changed summary duration', {
                    duration: item.value,
                  });
                }}
                style={{
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  paddingRight: 0,
                }}
                renderRightIcon={() => <DropdownIcon />}
              />
            </View>

            <View style={{paddingBottom: scale(40)}}>
              {sumaryData && sumaryData.length > 0 ? (
                <>
                  {ListHeader}
                  {sumaryData.map((item, index) =>
                    renderListItem({item, index: index.toString()}),
                  )}
                </>
              ) : (
                <Text
                  testID="summary-no-data"
                  style={[
                    styles.summaryItemText,
                    {textAlign: 'center', marginTop: scale(20)},
                  ]}
                  onLayout={() =>
                    CrashReporter.logEvent('No summary data', {dateRange})
                  }>
                  We couldn't find a saving and remaining budget for the period.
                </Text>
              )}
            </View>
          </View>
        ) : (
          <SummaryReportSkeleton />
        )}
      </View>
    </Fragment>
  );
};

export default SummaryReport;

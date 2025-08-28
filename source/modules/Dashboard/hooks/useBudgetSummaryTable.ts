import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { IBudgetSummartTableRes, ITableData } from '../../../hooks/index.type';
import { useToast } from '../../../hooks';
import { useFocusEffect } from '@react-navigation/native';

const useBudgetSummaryTable = () => {
  const [summaryTableData, setSummaryTableData] =
    React.useState<IBudgetSummartTableRes>();
  const [summaryTableDataFormatted, setSummaryTableDataFormatted] =
    React.useState<ITableData['tableData']>([]);

  const { loading: getSummaryTableLoading, makeApiCall } = useApi({
    url: `/auth/budget/getSavingsLast12Months`,
    method: 'GET',
  });
  const { showToast } = useToast();

  const getSummaryTable = async () => {
    const { response, error } = await makeApiCall<
      undefined,
      IBudgetSummartTableRes
    >();

    if (response?.success) {
      setSummaryTableData(response);
      const summaryTableDataFormattedTemp: ITableData['tableData'] = [];
      response.data
        .filter(dat => dat.budget !== 0)
        .forEach(d => {
          summaryTableDataFormattedTemp.push([d.month, '$ ' + d.budget]);
        });
      setSummaryTableDataFormatted(summaryTableDataFormattedTemp);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setSummaryTableData(undefined);
      setSummaryTableDataFormatted([]);
    }
    if (error) {
      showToast('error', error.message);
      setSummaryTableData(undefined);
      setSummaryTableDataFormatted([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getSummaryTable();
    }, []),
  );

  return {
    getSummaryTableLoading,
    getSummaryTable,
    summaryTableData,
    summaryTableDataFormatted,
  };
};

export default useBudgetSummaryTable;

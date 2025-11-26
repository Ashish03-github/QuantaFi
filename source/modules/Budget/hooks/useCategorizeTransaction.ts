import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

interface CategorizeTransactionRequest {
  category: string;
  subcategory: string;
  budgetId: string;
}

interface CategorizeTransactionResponse {
  success: boolean;
  message: string;
}

const useCategorizeTransaction = () => {
  const { loading: categorizeLoading, makeApiCall } = useApi({
    url: '/auth/transactions',
    method: 'PATCH',
  });
  const { showToast } = useToast();

  const categorizeTransaction = React.useCallback(
    async (
      transactionId: string,
      payload: CategorizeTransactionRequest,
    ): Promise<CategorizeTransactionResponse | null> => {

      // console.log("FormData Ashish ====>", payload)
      try {
        const { response, error } = await makeApiCall<
          CategorizeTransactionRequest,
          CategorizeTransactionResponse
        >(payload, `/auth/transactions/${transactionId}/categorize`);
        // console.log('Response Ashish ====>', response, error);
        if (response?.success) {
          showToast('success', response.message || 'Transaction categorized successfully');
          return response;
        } else if (error) {
          showToast('error', error.message || 'Failed to categorize transaction');
          return null;
        } else if (response && !response.success) {
          showToast('error', response.message || 'Failed to categorize transaction');
          return null;
        }
        return null;
      } catch (error: any) {
        showToast('error', 'An error occurred while categorizing the transaction');
        return null;
      }
    },
    [makeApiCall, showToast],
  );

  return {
    categorizeLoading,
    categorizeTransaction,
  };
};

export default useCategorizeTransaction;


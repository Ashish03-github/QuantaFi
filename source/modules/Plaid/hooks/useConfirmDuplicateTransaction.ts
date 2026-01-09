import {useCallback, useState} from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {PlaidError} from '../types';

export type ConfirmDuplicateAction = 'confirm' | 'reject';

export interface ConfirmDuplicateRequest {
  confirmationId: string;
  action: ConfirmDuplicateAction;
}

export interface ConfirmDuplicateResponse {
  success: boolean;
  message?: string;
  confirmationId?: string;
  transactionId?: string;
  action?: string;
}

const useConfirmDuplicateTransaction = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);

  const {makeApiCall} = useApi({
    url: '/plaid/transactions/confirm-duplicate',
    method: 'POST',
  });
  const {showToast} = useToast();

  const confirmDuplicate = useCallback(
    async (payload: ConfirmDuplicateRequest) => {
      try {
        setIsProcessing(true);
        setError(null);

        const {response, error: apiError} = await makeApiCall<
          ConfirmDuplicateRequest,
          ConfirmDuplicateResponse
        >(payload);

        if (response?.success) {
          showToast('success', response.message ?? 'Transaction updated');
          return {success: true, response};
        }

        if (apiError) {
          showToast(
            'error',
            apiError.message ?? 'Unable to update duplicate transaction',
          );
          setError({
            errorType: 'API_ERROR',
            errorCode: 'CONFIRM_DUPLICATE_ERROR',
            errorMessage: apiError.message,
          });
        } else {
          showToast('error', 'Unable to update duplicate transaction');
        }

        return {success: false, response};
      } catch (err: any) {
        showToast(
          'error',
          err?.message ?? 'Unable to update duplicate transaction',
        );
        setError({
          errorType: 'API_ERROR',
          errorCode: 'CONFIRM_DUPLICATE_ERROR',
          errorMessage: err?.message ?? 'Unknown error',
        });
        return {success: false};
      } finally {
        setIsProcessing(false);
      }
    },
    [makeApiCall, showToast],
  );

  return {
    confirmDuplicate,
    isProcessing,
    error,
  };
};

export default useConfirmDuplicateTransaction;



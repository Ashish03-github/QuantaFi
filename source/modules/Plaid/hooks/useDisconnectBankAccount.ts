import { useCallback } from 'react'
import useApi from '../../../hooks/useApi'
import { useToast } from '../../../hooks';

type DisconnectBankAccountResponse = {
    success: boolean;
    message: string;
}

const useDisconnectBankAccount = (itemId?: string) => {
    const { loading: isDisconnectionInProgress, makeApiCall } = useApi({
        url: `/plaid/accounts/${itemId || ''}`,
        method: 'DELETE',
    })

    const { showToast } = useToast()

    const disconnectBankAccount = useCallback(async (idToDisconnect?: string) => {
        const targetId = idToDisconnect || itemId;

        if (!targetId) {
            showToast('error', 'No account ID provided');
            return { success: false };
        }

        try {
            const { response, error } =
                await makeApiCall<undefined, DisconnectBankAccountResponse>(
                    undefined,
                    `/plaid/accounts/${targetId}`
                );

            console.log('Disconnect bank account response:', response);

            if (response?.success) {
                showToast('success', response?.message || 'Bank account disconnected successfully')
                return { success: true, data: response };
            }

            if (error) {
                showToast('error', error.message || 'Failed to disconnect bank account')
                return { success: false, error };
            }

            return { success: false };

        } catch (error: any) {
            const errorMessage = error?.message || 'An error occurred while disconnecting';
            showToast('error', errorMessage)
            return { success: false, error: errorMessage };
        }
    }, [itemId, makeApiCall, showToast])

    return { isDisconnectionInProgress, disconnectBankAccount }
}

export default useDisconnectBankAccount
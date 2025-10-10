import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import useApi from '../../../hooks/useApi'
import { useToast } from '../../../hooks';

type DisconnectBankAccountResponse = {
    success: boolean;
    message: string;
}
const useDisconnectBankAccount = (accountId: string = 'y43qN3ybkjSa1qXJEEqPhGBMezmGdouyBwPLo') => {
    const { loading: isDisconnectionInProgress, makeApiCall } = useApi({
        url: `/plaid/accounts/${accountId}`,
        method: 'DELETE',
    })

    const { showToast } = useToast()

    const disconnectBankAccount = async () => {
        try {
            const { response, error } =
                await makeApiCall<undefined, DisconnectBankAccountResponse>();

            console.log('Disconnect bank account response:', response);
            if (response?.success) {
                showToast('success', response?.message)
            }

            if (error) {
                showToast('error', error.message)
            }

        } catch (error: any) {
            if (error) {
                showToast('error', error.message)
            }
        }
    }

    useEffect(() => {
        disconnectBankAccount()
    }, [])

    return { isDisconnectionInProgress, disconnectBankAccount }
}

export default useDisconnectBankAccount
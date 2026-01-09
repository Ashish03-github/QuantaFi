import { View, Text } from 'react-native'
import React, { useState } from 'react'
import useApi from '../../../hooks/useApi';
import { PlaidError, PlaidExchangeTokenRequest, PlaidExchangeTokenResponse } from '../types';
import { useToast } from '../../../hooks';

const useExchangePlaidLinkToken = () => {
    const [error, setError] = useState<PlaidError | null>(null);
    const { loading: isExchangingToken, makeApiCall } = useApi({
        url: '/plaid/exchange-token',
        method: 'POST',
    });

    const { showToast } = useToast()

    const exchangePublicToken = async (publicToken: string) => {
        try {
            setError(null);
            const { response, error } = await makeApiCall<{ publicToken: string }, PlaidExchangeTokenResponse>({ publicToken: publicToken });

            if (response?.success) {
                showToast('success', response.message);
                return response;
            }

            if (error) {
                const plaidError: PlaidError = {
                    errorType: 'EXCHANGE_TOKEN_ERROR',
                    errorCode: 'EXCHANGE_FAILED',
                    errorMessage: error.message,
                };
                setError(plaidError);
                showToast('error', error.message);
            }
        } catch (err: any) {
            const plaidError: PlaidError = {
                errorType: 'EXCHANGE_TOKEN_ERROR',
                errorCode: 'EXCHANGE_FAILED',
                errorMessage: err.message,
            };
            setError(plaidError);
            showToast('error', err.message)
            throw plaidError;
        }
    }

    return { isExchangingToken, exchangePublicToken, error }
}

export default useExchangePlaidLinkToken
import { View, Text } from 'react-native';
import React, { useCallback, useState } from 'react';
import { PlaidError, PlaidExchangeTokenRequest, PlaidExchangeTokenResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

const usePlaidConnection = () => {
    const [connectionError, setConnectionError] = useState<PlaidError | null>(null);
    
    const { loading: isConnecting, makeApiCall } = useApi({
        url: '/plaid/exchange-token',
        method: 'POST',
    });
    const { showToast } = useToast();

    const connectBankAccount = useCallback(async (exchangeData: PlaidExchangeTokenRequest) => {
        try {
            setConnectionError(null);
            const { response, error } = await makeApiCall<{ publicToken: string }, PlaidExchangeTokenResponse>({ publicToken: exchangeData.public_token });
            
            if (response?.success) {
                showToast('success', response.message || 'Bank account connected successfully!');
                return response;
            } else if (response?.message) {
                setConnectionError({
                    errorType: 'API_ERROR',
                    errorCode: 'CONNECT_ACCOUNT_ERROR',
                    errorMessage: response.message,
                });
                showToast('error', response.message);
                throw new Error(response.message);
            }
            
            if (error) {
                setConnectionError({
                    errorType: 'API_ERROR',
                    errorCode: 'CONNECT_ACCOUNT_ERROR',
                    errorMessage: error.message,
                });
                showToast('error', error.message);
                throw new Error(error.message);
            }
        } catch (err: any) {
            const errorMessage = err.message || 'Failed to connect bank account';
            setConnectionError({
                errorType: 'API_ERROR',
                errorCode: 'CONNECT_ACCOUNT_ERROR',
                errorMessage,
            });
            showToast('error', errorMessage);
            throw err;
        }
    }, [makeApiCall, showToast]);

    return {
        isConnecting,
        connectionError,
        connectBankAccount,
    };
};


export default usePlaidConnection;

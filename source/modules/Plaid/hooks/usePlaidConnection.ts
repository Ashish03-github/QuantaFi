import { View, Text } from 'react-native';
import React, { useCallback, useState } from 'react';
import { PlaidError, PlaidExchangeTokenRequest } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import PlaidService from '../services';

const usePlaidConnection = () => {
    const [isConnecting, setIsConnecting] = useState(false);
    const [connectionError, setConnectionError] = useState<PlaidError | null>(null);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const connectBankAccount = useCallback(async (exchangeData: PlaidExchangeTokenRequest) => {
        if (!userDetails?.accessToken) {return;}

        try {
            setIsConnecting(true);
            setConnectionError(null);
            const response = await PlaidService.exchangePublicToken(exchangeData, userDetails.accessToken);
            return response;
        } catch (err: any) {
            setConnectionError({
                errorType: 'API_ERROR',
                errorCode: 'CONNECT_ACCOUNT_ERROR',
                errorMessage: err.message,
            });
            throw err;
        } finally {
            setIsConnecting(false);
        }
    }, [userDetails?.accessToken]);

    return {
        isConnecting,
        connectionError,
        connectBankAccount,
    };
};


export default usePlaidConnection;

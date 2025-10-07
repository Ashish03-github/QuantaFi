import { View, Text } from 'react-native'
import React, { useCallback, useState } from 'react'
import { PlaidError, PlaidLinkTokenResponse } from '../types';
import useApi from '../../../hooks/useApi';
import { useToast } from '../../../hooks';
import { useFocusEffect } from '@react-navigation/native';

const useCreatePlaidLinkToken = () => {
    const [error, setError] = useState<PlaidError | null>(null);
    const [plaidLinkData, setPlaidLinkData] = useState<any>(null);

    const { loading: isLoading, makeApiCall } = useApi({
        url: '/plaid/link-token',
        method: 'POST',
    });
    const { showToast } = useToast();

    const createLinkToken = async () => {
        try {
            setError(null);
            const { response, error } = await makeApiCall<undefined, PlaidLinkTokenResponse>();
            //console.log('Create Link Token Response:', response, error);
            if (response?.success && response.link_token) {
                return response;
            }
            // else if (response?.message) {
            //     const plaidError: PlaidError = {
            //         errorType: 'LINK_TOKEN_ERROR',
            //         errorCode: 'CREATE_TOKEN_FAILED',
            //         errorMessage: response.message,
            //     };
            //     setError(plaidError);
            //     showToast('error', response.message);
            //     throw plaidError;
            // }

            if (error) {
                const plaidError: PlaidError = {
                    errorType: 'LINK_TOKEN_ERROR',
                    errorCode: 'CREATE_TOKEN_FAILED',
                    errorMessage: error.message,
                };
                setError(plaidError);
                showToast('error', error.message);
                throw plaidError;
            }
        } catch (err: any) {
            const plaidError: PlaidError = {
                errorType: 'LINK_TOKEN_ERROR',
                errorCode: 'CREATE_TOKEN_FAILED',
                errorMessage: err.message,
            };
            setError(plaidError);
            showToast('error', err.message);
            throw plaidError;
        }
    };

    return {
        createLinkToken,
        isLoading,
        error
    }
}

export default useCreatePlaidLinkToken
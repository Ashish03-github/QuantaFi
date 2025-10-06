import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, UsePlaidLinkOptions, UsePlaidLinkReturn, PlaidLinkTokenResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

const usePlaidLink = (options: UsePlaidLinkOptions = {}): UsePlaidLinkReturn => {
    const [ready, setReady] = useState(false);
    const [error, setError] = useState<PlaidError | null>(null);
    const [linkToken, setLinkToken] = useState<string | null>(null);
    
    const { loading: isCreatingLinkToken, makeApiCall } = useApi({
        url: '/plaid/link-token',
        method: 'POST',
    });
    const { showToast } = useToast();

    const initializeLinkToken = useCallback(async () => {
        try {
            setError(null);
            
            const { response, error } = await makeApiCall<undefined, any>();
            
            if (response?.success && response.link_token) {
                setLinkToken(response.link_token);
                setReady(true);
            } else if (response?.message) {
                const plaidError: PlaidError = {
                    errorType: 'LINK_ERROR',
                    errorCode: 'LINK_TOKEN_ERROR',
                    errorMessage: response.message,
                };
                setError(plaidError);
                showToast('error', response.message);
            }
            
            if (error) {
                const plaidError: PlaidError = {
                    errorType: 'LINK_ERROR',
                    errorCode: 'LINK_TOKEN_ERROR',
                    errorMessage: error.message,
                };
                setError(plaidError);
                showToast('error', error.message);
            }
        } catch (err: any) {
            const plaidError: PlaidError = {
                errorType: 'LINK_ERROR',
                errorCode: 'LINK_TOKEN_ERROR',
                errorMessage: err.message,
            };
            setError(plaidError);
            showToast('error', err.message);
        }
    }, [makeApiCall, showToast]);

    const handleSuccess = useCallback((success: any) => {
        console.log('Plaid Link Success:', success);
        if (options.onSuccess) {
            options.onSuccess(success.publicToken, success.metadata);
        }
    }, [options]);

    const handleExit = useCallback((linkExit: any) => {
        console.log('Plaid Link Exit:', linkExit);
        if (options.onExit) {
            options.onExit(linkExit.error, linkExit.metadata);
        }
    }, [options]);

    const handleEvent = useCallback((event: any) => {
        console.log('Plaid Link Event:', event);
        if (options.onEvent) {
            options.onEvent(event);
        }
    }, [options]);

    useEffect(() => {
        initializeLinkToken();
    }, [initializeLinkToken]);

    return {
        ready,
        error,
        linkToken,
        handleSuccess,
        handleExit,
        handleEvent,
        initializeLinkToken,
    };
};

export default usePlaidLink;

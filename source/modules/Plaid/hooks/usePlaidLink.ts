import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, UsePlaidLinkOptions, UsePlaidLinkReturn } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import PlaidService from '../services';

const usePlaidLink = (options: UsePlaidLinkOptions = {}): UsePlaidLinkReturn => {
    const [ready, setReady] = useState(false);
    const [error, setError] = useState<PlaidError | null>(null);
    const [linkToken, setLinkToken] = useState<string | null>(null);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const initializeLinkToken = useCallback(async () => {
        try {
            setError(null);
            if (!userDetails?.accessToken) {
                throw new Error('User not authenticated');
            }

            // Create link token
            const linkTokenResponse = await PlaidService.createLinkToken(userDetails.accessToken);
            setLinkToken(linkTokenResponse.link_token);
            setReady(true);
        } catch (err: any) {
            setError({
                errorType: 'LINK_ERROR',
                errorCode: 'LINK_TOKEN_ERROR',
                errorMessage: err.message,
            });
        }
    }, [userDetails?.accessToken]);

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

import { useState, useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { useToast } from '../../../hooks';

type Payload = {
    itemId: string;
};

export type UpdatePlaidLinkTokenResponse = {
    success: boolean;
    link_token: string;
    expiration: string; // ISO date string
    request_id: string;
    mode: 'create' | 'update' | 'reconnect';
    institutionName: string;
    message: string;
};

const useReconnectBankAccount = () => {
    const [reconnectionLinkToken, setReconnectionLinkToken] = useState<string>('');
    const [institutionName, setInstitutionName] = useState<string>('');
    const { loading: isLoadingToken, makeApiCall: reconnectApiCall } = useApi({
        url: '/plaid/reconnect-link-token',
        method: 'POST',
    });
    const { showToast } = useToast();

    const getReconnectionToken = useCallback(async (itemId: string) => {
        if (!itemId) {
            showToast('error', 'No account ID provided');
            return null;
        }

        try {
            setReconnectionLinkToken('');
            setInstitutionName('');
            const { response, error } = await reconnectApiCall<Payload, UpdatePlaidLinkTokenResponse>({
                itemId: itemId
            });

            console.log(`Reconnet Response =>`, response, "error =>", error);

            if (response?.success && response.link_token) {
                setReconnectionLinkToken(response.link_token);
                setInstitutionName(response.institutionName);
                return response;
            }

            if (error) {
                showToast('error', error.message || 'Failed to generate reconnection link');
                return null;
            }

            if (response && !response.success) {
                showToast('error', response.message || 'Failed to generate reconnection link');
                return null;
            }

            return null
        } catch (error: any) {
            showToast('error', error?.message || 'An error occurred during reconnection');
            return null;
        }
    }, [reconnectApiCall, showToast]);

    const clearToken = useCallback(() => {
        setReconnectionLinkToken('');
        setInstitutionName('');
    }, []);

    return {
        isLoadingToken,
        reconnectionLinkToken,
        institutionName,
        getReconnectionToken,
        clearToken,
    };
};

export default useReconnectBankAccount;
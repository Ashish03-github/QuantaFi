import React from "react";
import { PlaidError } from "../types";
import { useState } from "react";
import { create, LinkIOSPresentationStyle, LinkLogLevel, open, destroy } from "react-native-plaid-link-sdk";
import { useToast } from "../../../hooks";
import useCreatePlaidLinkToken from "../hooks/useCreatePlaidLinkToken";
import useExchangePlaidLinkToken from "../hooks/useExchangePlaidLinkToken";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { useGetBankAccounts, useGetBankTransactions, useSyncTransactions } from "../hooks";
import useDisconnectBankAccount from "../hooks/useDisconnectBankAccount";

const usePlaidLinkController = () => {
    const [error, setError] = useState<PlaidError | null>(null);
    const { showToast } = useToast();
    const [isPlaidLoading, setIsPlaidLoading] = useState(false);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);
    const { createLinkToken, isLoading } = useCreatePlaidLinkToken()
    const { isFetchingAccounts, fetchAccounts } = useGetBankAccounts()
    const { isExchangingToken, exchangePublicToken } = useExchangePlaidLinkToken()
    const { isTransactionSyncIsLoading, syncTransactions } = useSyncTransactions()
    const { isFetchingTransactions, fetchTransactions } = useGetBankTransactions()
    // const { isDisconnectionInProgress, disconnectBankAccount } = useDisconnectBankAccount()

    // React.useEffect(() => {
    //     disconnectBankAccount()
    // }, [])

    // initialize plaid link
    const linkBankAccount = async () => {
        if (!userDetails?.accessToken) {
            showToast('error', 'Please log in to connect your bank account.');
            return;
        }

        try {
            setIsPlaidLoading(true);
            await openPlaidLink();
        } catch (error) {
            console.error('Error opening Plaid Link:', error);
        } finally {
            setIsPlaidLoading(false);
        }
    };

    // plaid bank linking
    const openPlaidLink = async () => {
        try {
            setError(null);
            destroy()

            const linkTokenResponse = await createLinkToken();
            const tokenConfiguration = {
                token: linkTokenResponse?.link_token || '',
                logLevel: LinkLogLevel.ERROR,
                noLoadingState: false,
            };

            const openProps = {
                onSuccess: async (data: any) => {
                    console.log('Plaid Link Success:', data);
                    // if (onSuccess) {
                    //     onSuccess(success.publicToken, success.metadata);
                    // }
                    await exchangePublicToken(data.publicToken)
                },
                onExit: (linkExit: any) => {
                    console.log('Plaid Link Exit:', linkExit);
                    // if (onExit) {
                    //     onExit(linkExit.error, linkExit.metadata);
                    // }
                },
                iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
                logLevel: LinkLogLevel.ERROR,
            };

            create(tokenConfiguration);
            open(openProps);

        } catch (err: any) {
            const plaidError: PlaidError = {
                errorType: 'LINK_ERROR',
                errorCode: 'OPEN_LINK_FAILED',
                errorMessage: err.message,
            };
            setError(plaidError);
            showToast('error', err.message);
        }
    }

    return {
        error,
        linkBankAccount,
        isLoading: isLoading || isPlaidLoading,
    };
};

export default usePlaidLinkController;
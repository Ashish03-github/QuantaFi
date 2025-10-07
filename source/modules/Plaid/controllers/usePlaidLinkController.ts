import { PlaidError, PlaidExchangeTokenRequest } from "../types";
import { useCallback, useState } from "react";
import { create, LinkIOSPresentationStyle, LinkLogLevel, open, destroy } from "react-native-plaid-link-sdk";
import { useToast } from "../../../hooks";
import useCreatePlaidLinkToken from "../hooks/useCreatePlaidLinkToken";
import useExchangePlaidLinkToken from "../hooks/useExchangePlaidLinkToken";

const usePlaidLinkController = () => {
    const [error, setError] = useState<PlaidError | null>(null);
    const { createLinkToken, isLoading } = useCreatePlaidLinkToken()
    const { exchangePublicToken, isExchangingToken } = useExchangePlaidLinkToken()
    const { showToast } = useToast();

    const openPlaidLink = async () => {
        try {
            setError(null);
            destroy()
            // Create link token
            const linkTokenResponse = await createLinkToken();
            //console.log('Link Token Response:', linkTokenResponse);
            // Create Plaid Link configuration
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
            console.log("Plaid link open =>",openProps)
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
        openPlaidLink,
        createLinkToken,
        isLoading: isLoading,
    };
};

export default usePlaidLinkController;
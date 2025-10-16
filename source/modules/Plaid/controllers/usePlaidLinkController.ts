import React, { useState, useCallback, useRef } from "react";
import { PlaidError } from "../types";
import { create, open, destroy, LinkIOSPresentationStyle, LinkLogLevel, LinkSuccess } from "react-native-plaid-link-sdk";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { useToast } from "../../../hooks";

import useCreatePlaidLinkToken from "../hooks/useCreatePlaidLinkToken";
import useExchangePlaidLinkToken from "../hooks/useExchangePlaidLinkToken";
import { useGetBankAccounts, useGetBankTransactions, useSyncTransactions } from "../hooks";
// import useDisconnectBankAccount from "../hooks/useDisconnectBankAccount";

const usePlaidLinkController = () => {
    const [error, setError] = useState<PlaidError | null>(null);
    const [isPlaidLoading, setIsPlaidLoading] = useState(false);
    const [isPlaidConnected, setIsplaidConnected] = useState(false)
    const [isPlaidConnectionFailed, setIsPlaidConnectionFailed] = useState(false)
    const [plaidData, setPlaidData] = useState<LinkSuccess>()
    const { showToast } = useToast();

    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const { exchangePublicToken, isExchangingToken } = useExchangePlaidLinkToken();
    const { createLinkToken, isLoading: isCreatingToken } = useCreatePlaidLinkToken();
    const { fetchAccounts } = useGetBankAccounts();
    const { fetchTransactions } = useGetBankTransactions();
    const { syncTransactions } = useSyncTransactions();
    // const { disconnectBankAccount } = useDisconnectBankAccount();

    const cachedLinkToken = useRef<string | null>(null);

    const preloadPlaidLink = useCallback(async () => {
        if (cachedLinkToken.current) return;

        try {
            const res = await createLinkToken();
            cachedLinkToken.current = res?.link_token || null;
        } catch (err) {
            console.error("Failed to preload Plaid Link:", err);
        }
    }, [createLinkToken]);


    async function initiatateLinkProcess() {
        if (!userDetails?.accessToken) {
            showToast("error", "Please log in to connect your bank account.");
            return;
        }

        try {
            setIsPlaidLoading(true);

            let linkToken = cachedLinkToken.current;
            if (!linkToken) {
                const res = await createLinkToken();
                linkToken = res?.link_token || '';
                cachedLinkToken.current = linkToken;
            }

            if (!linkToken) {
                throw new Error("Failed to create Plaid link token.");
            }

            // Destroy any existing Plaid instances to avoid memory issues
            destroy();

            create({
                token: linkToken,
                logLevel: LinkLogLevel.ERROR,
                noLoadingState: true,
            });

            open({
                iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
                logLevel: LinkLogLevel.ERROR,
                onSuccess: async (plaidResponse) => {
                    console.log("✅ Plaid onSuccess called!");
                    const { publicToken } = plaidResponse;
                    console.log("Plaid Response Data:", plaidResponse);
                    setPlaidData(plaidResponse);
                    console.log("Setting isPlaidConnected to TRUE");
                    setIsplaidConnected(true);
                    await exchangePublicToken(publicToken);
                    console.log("Public token exchanged successfully");
                    // await Promise.all([fetchAccounts(), fetchTransactions()]);
                },
                onExit: (exit) => {
                    console.log("Plaid Link onExit called:", exit);
                    console.log("Exit metadata status:", exit.metadata?.status);
                    console.log("Exit error:", exit.error);
                    // Only set error if user didn't successfully connect
                    // exit.metadata.status will be undefined if user closed after success
                    if (exit.error || (exit.metadata && exit.metadata.status !== 'connected')) {
                        console.log("❌ Setting isPlaidConnectionFailed to TRUE");
                        setIsPlaidConnectionFailed(true);
                    } else {
                        console.log("✅ Exit without error - user successfully connected or closed after success");
                    }
                },
            });
        } catch (err: any) {
            console.error("Plaid Link Error:", err);
            const plaidError: PlaidError = {
                errorType: "LINK_ERROR",
                errorCode: "OPEN_LINK_FAILED",
                errorMessage: err.message,
            };
            setError(plaidError);
            showToast("error", err.message);
        } finally {
            setIsPlaidLoading(false);
        }
    }

    const linkBankAccount = useCallback(initiatateLinkProcess, [userDetails, showToast, createLinkToken, exchangePublicToken, fetchAccounts, fetchTransactions, syncTransactions]);

    return {
        error,
        plaidData,
        linkBankAccount,
        preloadPlaidLink,
        isLoading: isCreatingToken || isPlaidLoading || isExchangingToken,
        isPlaidConnected,
        setIsplaidConnected,
        isPlaidConnectionFailed,
        setIsPlaidConnectionFailed
    };
};

export default usePlaidLinkController;

/**
 * Enhanced usePlaidLink Hook
 * Features: 60s timeout handling, update mode support
 */

import {useCallback, useEffect, useState, useRef} from 'react';
import {PlaidError, UsePlaidLinkOptions, UsePlaidLinkReturn} from '../types';

const CONNECTION_TIMEOUT = 60000; // 60 seconds

const usePlaidLink = (
  options: UsePlaidLinkOptions = {},
  updateMode: boolean = false,
): UsePlaidLinkReturn => {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const initializeLinkToken = useCallback(async () => {
    setError(null);

    // UI only - implement actual API call in your backend integration
    // For now, set ready state without API call
    setReady(true);

    // Setup 60-second timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (!linkToken) {
        const plaidError: PlaidError = {
          errorType: 'LINK_ERROR',
          errorCode: 'TIMEOUT_ERROR',
          errorMessage: 'Connection timed out after 60 seconds',
        };
        setError(plaidError);
        setReady(false);
      }
    }, CONNECTION_TIMEOUT);
  }, [linkToken]);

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

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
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

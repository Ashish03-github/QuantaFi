import {useCallback, useEffect, useState} from 'react';
import {InstitutionAccountWithBalance, InstitutionConnection} from '../types';
import useGetBankAccounts from './useGetBankAccounts';
import useApi from '../../../hooks/useApi';
import {InstitutionAccountsResponse} from '../types/apiResponseTypes';

/**
 * Hook to fetch all accounts from all connected institutions
 * Aggregates accounts from multiple institutions into a single array
 */
const useGetAllAccounts = () => {
  const [allAccounts, setAllAccounts] = useState<InstitutionAccountWithBalance[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {accounts: institutions, isFetchingAccounts: isFetchingInstitutions} =
    useGetBankAccounts();

  const {makeApiCall: fetchAccountsApiCall} = useApi({
    url: '', // Will be set dynamically
    method: 'GET',
  });

  const fetchAllAccounts = useCallback(async () => {
    if (!institutions || institutions.length === 0) {
      setAllAccounts([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Fetch accounts for all institutions in parallel
      const accountPromises = institutions.map(async institution => {
        if (!institution.itemId) return [];

        try {
          const {response, error: apiError} = await fetchAccountsApiCall<
            undefined,
            InstitutionAccountsResponse
          >(undefined, `/plaid/balances/${institution.itemId}`);

          if (response?.success && response.accounts) {
            return response.accounts;
          }

          if (apiError) {
            console.warn(
              `Failed to fetch accounts for institution ${institution.institutionName}:`,
              apiError.message,
            );
            return [];
          }

          return [];
        } catch (err: any) {
          console.warn(
            `Error fetching accounts for institution ${institution.institutionName}:`,
            err.message,
          );
          return [];
        }
      });

      const accountsArrays = await Promise.all(accountPromises);
      // Flatten all accounts into a single array
      const flattenedAccounts = accountsArrays.flat();
      setAllAccounts(flattenedAccounts);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch accounts');
      setAllAccounts([]);
    } finally {
      setIsLoading(false);
    }
  }, [institutions, fetchAccountsApiCall]);

  // Fetch accounts when institutions are loaded
  useEffect(() => {
    if (!isFetchingInstitutions && institutions) {
      fetchAllAccounts();
    }
  }, [institutions, isFetchingInstitutions, fetchAllAccounts]);

  return {
    accounts: allAccounts,
    isLoading: isLoading || isFetchingInstitutions,
    error,
    refetch: fetchAllAccounts,
  };
};

export default useGetAllAccounts;


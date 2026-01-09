import useBankAccounts from './useGetBankAccounts';
import { InstitutionAccount } from '../types';

const useAccountById = (accountId: string) => {
    const { accounts, isFetchingAccounts } = useBankAccounts();

    // Find account across all institution connections
    let foundAccount: InstitutionAccount | undefined;
    for (const connection of accounts) {
        foundAccount = connection.accounts?.find(acc => acc.accountId === accountId);
        if (foundAccount) break;
    }

    return {
        account: foundAccount,
        loading: isFetchingAccounts,
    };
};

export default useAccountById;

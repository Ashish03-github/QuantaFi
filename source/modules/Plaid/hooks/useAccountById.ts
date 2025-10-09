import useBankAccounts from './useGetBankAccounts';

const useAccountById = (accountId: string) => {
    const { accounts, loading } = useBankAccounts();

    const account = accounts.find(acc => acc.accountId === accountId);

    return {
        account,
        loading,
    };
};

export default useAccountById;

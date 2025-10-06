import { Alert, Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';
import {
  PlaidLinkTokenResponse,
  PlaidExchangeTokenRequest,
  PlaidExchangeTokenResponse,
  PlaidAccountsResponse,
  PlaidTransactionsResponse,
  PlaidBalanceResponse,
  BankAccount,
  Transaction,
  AccountBalance,
  ApiResponse,
  PaginatedResponse,
} from '../types';

const deviceInfo = DeviceInfo.getVersion();
const platform = Platform.OS === 'android' ? 'android' : 'ios';
const utcTimeOffset = new Date().getTimezoneOffset();

// Base API configuration
const createApiConfig = (url: string, method: string = 'GET', data?: any, accessToken?: string) => ({
  url: `http://159.65.37.101:5012/api${url}`,
  method,
  data: data ? { formData: data } : undefined,
  headers: {
    'Content-Type': 'application/json',
    ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
  },
  params: {
    offset: utcTimeOffset,
    os: platform,
    version: deviceInfo,
  },
});

export const createLinkToken = async (accessToken: string): Promise<PlaidLinkTokenResponse> => {
  try {
    const config = createApiConfig('/plaid/link-token', 'POST', {}, accessToken);
    const response = await axios(config);
    // console.log('Link Token Response:', response);
    if (response.data.success) {
      return {
        link_token: response.data.link_token,
        expiration: response.data.expiration,
        request_id: response.data.request_id
      };
    }
    throw new Error(response.data.message || 'Failed to create link token');
  } catch (error: any) {
    console.error('Error creating link token:', error);
    throw new Error(error.response?.data?.message || 'Failed to create link token');
  }
};

export const exchangePublicToken = async (
  exchangeData: PlaidExchangeTokenRequest,
  accessToken: string
): Promise<PlaidExchangeTokenResponse> => {
  try {
    const config = createApiConfig('/plaid/exchange-token', 'POST', { publicToken: exchangeData.public_token }, accessToken);
    const response = await axios(config);
    console.log('Exchange Token Response:', response);
    if (response.data.success) {
      return response.data;
    }
    throw new Error(response.data.message || 'Failed to exchange token');
  } catch (error: any) {
    console.error('Error exchanging public token:', error);
    throw new Error(error.response?.data?.message || 'Failed to exchange token');
  }
};

export const getBankAccounts = async (accessToken: string): Promise<PlaidAccountsResponse> => {
  try {
    const config = createApiConfig('/plaid/accounts', 'GET', undefined, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        accounts: response.data.data || [],
        totalCount: response.data.totalCount || 0,
      };
    }
    throw new Error(response.data.message || 'Failed to fetch bank accounts');
  } catch (error: any) {
    console.error('Error fetching bank accounts:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch bank accounts');
  }
};

export const getTransactions = async (
  accountId: string,
  accessToken: string,
  startDate?: string,
  endDate?: string,
  page: number = 1,
  limit: number = 50
): Promise<PlaidTransactionsResponse> => {
  try {
    const params = {
      accountId,
      page,
      limit,
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    };

    const config = createApiConfig('/plaid/transactions', 'GET', params, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        transactions: response.data.data || [],
        totalCount: response.data.totalCount || 0,
        hasMore: response.data.hasMore || false,
      };
    }
    throw new Error(response.data.message || 'Failed to fetch transactions');
  } catch (error: any) {
    console.error('Error fetching transactions:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch transactions');
  }
};

export const getAccountBalances = async (accessToken: string): Promise<PlaidBalanceResponse> => {
  try {
    const config = createApiConfig('/plaid/balances', 'GET', undefined, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        balances: response.data.data || [],
      };
    }
    throw new Error(response.data.message || 'Failed to fetch balances');
  } catch (error: any) {
    console.error('Error fetching balances:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch balances');
  }
};

export const disconnectAccount = async (accountId: string, accessToken: string): Promise<ApiResponse<void>> => {
  try {
    const config = createApiConfig('/plaid/disconnect-account', 'DELETE', { accountId }, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        message: response.data.message || 'Account disconnected successfully',
      };
    }
    throw new Error(response.data.message || 'Failed to disconnect account');
  } catch (error: any) {
    console.error('Error disconnecting account:', error);
    throw new Error(error.response?.data?.message || 'Failed to disconnect account');
  }
};

export const refreshAccountData = async (accountId: string, accessToken: string): Promise<ApiResponse<void>> => {
  try {
    const config = createApiConfig('/plaid/refresh-account', 'POST', { accountId }, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        message: response.data.message || 'Account data refreshed successfully',
      };
    }
    throw new Error(response.data.message || 'Failed to refresh account data');
  } catch (error: any) {
    console.error('Error refreshing account data:', error);
    throw new Error(error.response?.data?.message || 'Failed to refresh account data');
  }
};

export const getInstitutions = async (accessToken: string): Promise<ApiResponse<any[]>> => {
  try {
    const config = createApiConfig('/plaid/institutions', 'GET', undefined, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        data: response.data.data || [],
      };
    }
    throw new Error(response.data.message || 'Failed to fetch institutions');
  } catch (error: any) {
    console.error('Error fetching institutions:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch institutions');
  }
};

export const updateAccountSettings = async (
  accountId: string,
  settings: { isActive: boolean; name?: string },
  accessToken: string
): Promise<ApiResponse<BankAccount>> => {
  try {
    const config = createApiConfig('/plaid/update-account', 'PUT', { accountId, ...settings }, accessToken);
    const response = await axios(config);

    if (response.data.success) {
      return {
        success: true,
        data: response.data.data,
        message: response.data.message || 'Account updated successfully',
      };
    }
    throw new Error(response.data.message || 'Failed to update account');
  } catch (error: any) {
    console.error('Error updating account:', error);
    throw new Error(error.response?.data?.message || 'Failed to update account');
  }
};

export const PlaidService = {
  createLinkToken,
  exchangePublicToken,
  getBankAccounts,
  getTransactions,
  getAccountBalances,
  disconnectAccount,
  refreshAccountData,
  getInstitutions,
  updateAccountSettings,
};

export default PlaidService;

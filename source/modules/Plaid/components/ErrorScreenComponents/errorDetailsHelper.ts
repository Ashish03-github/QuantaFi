// Import PlaidError type
import { PlaidError } from '../../types/commonTypes';

export type ErrorType =
  | 'connection'
  | 'authentication'
  | 'server'
  | 'timeout'
  | 'item_login_required'
  | 'invalid_credentials'
  | 'institution_down'
  | 'mfa_required'
  | 'general';

/**
 * Maps PlaidError to ErrorType based on error message and code
 */
export const mapPlaidErrorToErrorType = (error: PlaidError | null): ErrorType => {
  if (!error) return 'general';

  const message = (error.errorMessage || '').toLowerCase();
  const code = (error.errorCode || '').toLowerCase();
  const errorType = (error.errorType || '').toLowerCase();

  // Network/Connection errors
  if (
    message.includes('network') ||
    message.includes('connection') ||
    message.includes('fetch') ||
    message.includes('failed to fetch') ||
    message.includes('network request failed') ||
    code === 'econnrefused' ||
    code === 'network_error' ||
    errorType === 'network_error'
  ) {
    return 'connection';
  }

  // Timeout errors
  if (
    message.includes('timeout') ||
    message.includes('timed out') ||
    code === 'etimedout' ||
    code === 'timeout'
  ) {
    return 'timeout';
  }

  // Server errors
  if (
    message.includes('server') ||
    message.includes('500') ||
    message.includes('503') ||
    code === '500' ||
    code === '503' ||
    errorType === 'server_error'
  ) {
    return 'server';
  }

  // Authentication errors
  if (
    message.includes('auth') ||
    message.includes('credential') ||
    message.includes('unauthorized') ||
    message.includes('invalid_credentials') ||
    code === '401' ||
    errorType === 'authentication_error'
  ) {
    return 'authentication';
  }

  // Item login required
  if (
    message.includes('item_login_required') ||
    code === 'item_login_required' ||
    errorType === 'item_login_required'
  ) {
    return 'item_login_required';
  }

  // Institution down
  if (
    message.includes('institution_down') ||
    message.includes('bank unavailable') ||
    code === 'institution_down'
  ) {
    return 'institution_down';
  }

  // MFA required
  if (
    message.includes('mfa') ||
    message.includes('multi-factor') ||
    code === 'mfa_required'
  ) {
    return 'mfa_required';
  }

  // Default to general
  return 'general';
};

export interface ErrorDetails {
  title: string;
  message: string;
  icon: string;
  color: string;
  bgColor: string;
  suggestions: string[];
  retryable: boolean;
}

interface GetErrorDetailsParams {
  errorType: ErrorType;
  customErrorMessage?: string;
  institutionName?: string;
  colors: {
    lightRed: string;
    darkOrange: string;
    orange: string;
    primaryColor: string;
    backgroundColor2: string;
    textGrey: string;
    darkGrey: string;
  };
}

export const getErrorDetails = ({
  errorType,
  customErrorMessage,
  institutionName,
  colors,
}: GetErrorDetailsParams): ErrorDetails => {
  switch (errorType) {
    case 'connection':
      return {
        title: 'Connection Failed',
        message:
          customErrorMessage ||
          'Unable to establish a connection to your bank. Please check your internet connection and try again.',
        icon: 'wifi-off',
        color: colors.lightRed,
        bgColor: colors.darkOrange,
        suggestions: [
          'Verify your internet connection is stable',
          'Disable VPN if enabled',
          'Try switching between WiFi and mobile data',
          'Check if your firewall is blocking the connection',
        ],
        retryable: true,
      };
    case 'authentication':
    case 'invalid_credentials':
      return {
        title: 'Invalid Credentials',
        message:
          customErrorMessage ||
          'The username or password you entered is incorrect. Please verify your credentials and try again.',
        icon: 'lock-alert',
        color: colors.orange,
        bgColor: colors.darkOrange,
        suggestions: [
          'Double-check your username and password',
          'Make sure Caps Lock is off',
          'Verify your account is not locked',
          'Reset your password through your bank if needed',
          "Ensure you're using your online banking credentials",
        ],
        retryable: true,
      };
    case 'item_login_required':
      return {
        title: 'Login Required',
        message:
          customErrorMessage ||
          'Your bank requires you to log in again. This may be due to a password change or security update.',
        icon: 'login',
        color: colors.primaryColor,
        bgColor: colors.backgroundColor2,
        suggestions: [
          'Log in with your current bank credentials',
          'Update your password if recently changed',
          'Complete any required security verification',
          'Check for notifications from your bank',
        ],
        retryable: true,
      };
    case 'institution_down':
      return {
        title: 'Bank Unavailable',
        message:
          customErrorMessage ||
          `${institutionName || 'Your bank'} is currently experiencing technical difficulties. Please try again later.`,
        icon: 'server-off',
        color: colors.textGrey,
        bgColor: colors.darkGrey,
        suggestions: [
          'Wait 15-30 minutes and try again',
          "Check your bank's website or app for status updates",
          "Verify the issue isn't with your bank account",
          'Try again during off-peak hours',
        ],
        retryable: true,
      };
    case 'server':
      return {
        title: 'Server Error',
        message:
          customErrorMessage ||
          'Our servers are currently experiencing issues. We apologize for the inconvenience.',
        icon: 'server-network-off',
        color: colors.lightRed,
        bgColor: colors.darkOrange,
        suggestions: [
          'Wait a few minutes and try again',
          'Check our status page for updates',
          'Clear app cache and retry',
          'Contact support if the problem persists',
        ],
        retryable: true,
      };
    case 'timeout':
      return {
        title: 'Request Timeout',
        message:
          customErrorMessage ||
          'The connection request took too long to complete. This could be due to slow network or bank server issues.',
        icon: 'clock-alert-outline',
        color: colors.orange,
        bgColor: colors.darkOrange,
        suggestions: [
          'Ensure you have a stable internet connection',
          'Try again with a better network signal',
          'Close other apps using bandwidth',
          'Wait a few minutes before retrying',
        ],
        retryable: true,
      };
    case 'mfa_required':
      return {
        title: 'Additional Verification Required',
        message:
          customErrorMessage ||
          'Your bank requires additional authentication. Please have your MFA device ready.',
        icon: 'two-factor-authentication',
        color: colors.primaryColor,
        bgColor: colors.backgroundColor2,
        suggestions: [
          'Have your authentication device ready',
          'Check for SMS or email codes',
          'Use your authenticator app if applicable',
          'Ensure you can receive notifications from your bank',
        ],
        retryable: true,
      };
    default:
      return {
        title: 'Connection Failed',
        message:
          customErrorMessage ||
          'An unexpected error occurred while connecting to your bank account. Please try again.',
        icon: 'alert-circle-outline',
        color: colors.lightRed,
        bgColor: colors.darkOrange,
        suggestions: [
          'Try connecting again',
          'Verify your bank credentials are correct',
          "Check if your account is accessible via your bank's app",
          'Contact support if the issue continues',
        ],
        retryable: true,
      };
  }
};



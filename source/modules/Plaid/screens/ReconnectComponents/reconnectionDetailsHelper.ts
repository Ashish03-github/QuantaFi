/**
 * Reconnection Details Helper
 * Provides reconnection configuration based on reason
 */

export type ReconnectionReason =
  | 'expired_token'
  | 'changed_credentials'
  | 'bank_maintenance'
  | 'security_update';

export interface ReconnectionDetails {
  title: string;
  icon: string;
  color: string;
  description: string;
  steps: string[];
  tips: string[];
}

interface GetReconnectionDetailsParams {
  reason: ReconnectionReason;
  institutionName: string;
  colors: {
    orange: string;
    primaryColor: string;
    textGrey: string;
    green: string;
    lightRed: string;
  };
}

export const getReconnectionDetails = ({
  reason,
  institutionName,
  colors,
}: GetReconnectionDetailsParams): ReconnectionDetails => {
  switch (reason) {
    case 'expired_token':
      return {
        title: 'Connection Expired',
        icon: 'clock-alert-outline',
        color: colors.orange,
        description: `Your connection to ${institutionName} has expired. This is normal and happens for security reasons.`,
        steps: [
          'Click "Start Reconnection" below',
          'Log in to your bank using your current credentials',
          'Authorize QuantaFi to access your account',
          'Your historical data will be preserved',
        ],
        tips: [
          'Make sure you have your bank login credentials ready',
          'The reconnection process takes less than 2 minutes',
          'No data will be lost during this process',
        ],
      };

    case 'changed_credentials':
      return {
        title: 'Credentials Changed',
        icon: 'lock-reset',
        color: colors.primaryColor,
        description: `Your login credentials for ${institutionName} have changed. Update them to continue syncing.`,
        steps: [
          'Click "Start Reconnection" below',
          'Enter your NEW bank login credentials',
          'Complete any security verification required',
          'Your account will reconnect automatically',
        ],
        tips: [
          'Use your current online banking username and password',
          'If you recently changed your password, use the new one',
          "Contact your bank if you've forgotten your credentials",
        ],
      };

    case 'bank_maintenance':
      return {
        title: 'Bank Under Maintenance',
        icon: 'wrench-clock',
        color: colors.textGrey,
        description: `${institutionName} is currently under maintenance. Please try reconnecting later.`,
        steps: [
          'Wait 15-30 minutes for maintenance to complete',
          "Check your bank's website or app for status updates",
          'Try the reconnection button below when ready',
          'Contact support if the issue persists beyond 24 hours',
        ],
        tips: [
          'Bank maintenance usually completes within a few hours',
          'Your data is safe and will sync once reconnected',
          'You can try reconnecting multiple times without penalty',
        ],
      };

    case 'security_update':
      return {
        title: 'Security Update Required',
        icon: 'shield-alert',
        color: colors.green,
        description: `${institutionName} requires a security update to your connection.`,
        steps: [
          'Click "Start Reconnection" below',
          'Review and accept the updated security terms',
          'Complete multi-factor authentication if required',
          'Your connection will be secured with the latest protocols',
        ],
        tips: [
          'This update enhances your account security',
          'Your data remains encrypted throughout the process',
          'The update is required by your financial institution',
        ],
      };

    default:
      return {
        title: 'Reconnection Required',
        icon: 'alert-circle',
        color: colors.lightRed,
        description: `${institutionName} needs to be reconnected.`,
        steps: [
          'Click "Start Reconnection" below',
          'Follow the authentication prompts',
          'Complete any required verification',
          'Your account will reconnect successfully',
        ],
        tips: [
          'Keep your bank credentials handy',
          'The process is secure and takes only a few minutes',
          'Contact support if you need assistance',
        ],
      };
  }
};


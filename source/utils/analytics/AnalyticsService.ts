import analytics from '@react-native-firebase/analytics';
import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';
import {
  EventName,
  UserPropertyName,
  ConversionEvent,
  EVENT_NAMES,
  USER_PROPERTIES,
  CONVERSION_EVENTS,
} from './types';

class AnalyticsService {
  private isEnabled: boolean = true;
  private userId: string | null = null;
  private userType: string | null = null;
  private country: string | null = null;
  private isDebugMode: boolean = false;

  constructor() {
    // Initialize analytics asynchronously
    this.initializeAnalytics().catch(error => {
      console.error('Analytics initialization failed:', error);
      this.isEnabled = false;
    });
  }

  private async initializeAnalytics() {
    try {
      // Check if analytics is available
      if (!analytics) {
        console.warn('Firebase Analytics not available');
        this.isEnabled = false;
        return;
      }

      // Enable analytics collection
      await analytics().setAnalyticsCollectionEnabled(true);

      // Enable debug mode for development
      await this.enableDebugMode();

      // Set default user properties
      await this.setDefaultUserProperties();

      // console.log('Analytics initialized successfully');
    } catch (error) {
      console.error('Failed to initialize analytics:', error);
      this.isEnabled = false;
    }
  }

  private async enableDebugMode() {
    try {
      // Check if we're in development mode
      const isDev = __DEV__;

      if (isDev) {
        // Enable verbose logging
        await analytics().setAnalyticsCollectionEnabled(true);

        // For Android, you can also enable verbose logging
        if (Platform.OS === 'android') {
          // This will enable verbose logging in Android logs
          // console.log('Analytics: Debug mode enabled for Android');
        }

        // For iOS, debug mode is automatically enabled in development
        if (Platform.OS === 'ios') {
          // console.log('Analytics: Debug mode enabled for iOS (development)');
        }

        this.isDebugMode = true;
        // console.log('Analytics: Debug mode enabled');
      }
    } catch (error) {
      console.warn('Failed to enable debug mode:', error);
    }
  }

  private async setDefaultUserProperties() {
    try {
      // Set app version
      try {
        const appVersion = DeviceInfo.getVersion();
        if (appVersion) {
          await this.setUserProperty(USER_PROPERTIES.APP_VERSION, appVersion);
        }
      } catch (versionError) {
        console.warn('Could not get app version:', versionError);
      }

      // Note: getCountry() is not available in current react-native-device-info version
      // Country will be set manually when available from user data
      console.log('Analytics: Default user properties initialized');
    } catch (error) {
      console.error('Failed to set default user properties:', error);
    }
  }

  // User Properties
  async setUserProperty(name: UserPropertyName, value: string | number | boolean) {
    if (!this.isEnabled || !analytics) {return;}

    try {
      await analytics().setUserProperty(name, String(value));
      // console.log(`Analytics: Set user property ${name} = ${value}`);
    } catch (error) {
      console.error(`Failed to set user property ${name}:`, error);
    }
  }

  async setUserId(userId: string) {
    if (!this.isEnabled || !analytics) {return;}

    try {
      await analytics().setUserId(userId);
      this.userId = userId;
      await this.setUserProperty(USER_PROPERTIES.USER_ID, userId);
      // console.log(`Analytics: Set user ID ${userId}`);
    } catch (error) {
      console.error('Failed to set user ID:', error);
    }
  }

  async setUserType(userType: 'free' | 'premium') {
    if (!this.isEnabled) {return;}

    try {
      await this.setUserProperty(USER_PROPERTIES.USER_TYPE, userType);
      this.userType = userType;
      // console.log(`Analytics: Set user type ${userType}`);
    } catch (error) {
      console.error('Failed to set user type:', error);
    }
  }

  async setCountry(country: string) {
    if (!this.isEnabled) {return;}

    try {
      await this.setUserProperty(USER_PROPERTIES.COUNTRY, country);
      this.country = country;
      // console.log(`Analytics: Set country ${country}`);
    } catch (error) {
      console.error('Failed to set country:', error);
    }
  }

  // Check if analytics is available and enabled
  isAnalyticsAvailable(): boolean {
    return this.isEnabled && !!analytics;
  }

  // Event Tracking
  async logEvent(eventName: EventName, parameters?: Record<string, any>) {
    if (!this.isEnabled || !analytics) {return;}

    try {
      // Add common parameters
      const eventParams: Record<string, any> = {
        timestamp: new Date().toISOString(),
        platform: Platform.OS,
        ...parameters,
      };

      // Try to get app version, but don't fail if it's not available
      try {
        const appVersion = DeviceInfo.getVersion();
        if (appVersion) {
          eventParams.app_version = appVersion;
        }
      } catch (versionError) {
        console.warn('Could not get app version for event:', versionError);
      }

      // Log to Firebase Analytics
      await analytics().logEvent(eventName, eventParams);

      // Enhanced logging for debug mode
      // if (this.isDebugMode) {
      //   console.log(`🔥 Analytics Debug - Event: ${eventName}`, {
      //     event_name: eventName,
      //     parameters: eventParams,
      //     timestamp: new Date().toISOString(),
      //     debug_mode: true
      //   });
      // } else {
      //   console.log(`Analytics: Logged event ${eventName}`, eventParams);
      // }
    } catch (error) {
      console.error(`Failed to log event ${eventName}:`, error);
    }
  }

  // Authentication Events
  async logSignUp(method: 'email' | 'google' | 'apple', success: boolean) {
    await this.logEvent(EVENT_NAMES.SIGN_UP, { method, success });
  }

  async logLogin(method: 'email' | 'google' | 'apple', success: boolean) {
    await this.logEvent(EVENT_NAMES.LOGIN, { method, success });
  }

  async logLogout() {
    await this.logEvent(EVENT_NAMES.LOGOUT);
  }

  // Goal Events - Enhanced with additional tracking
  async logGoalCreated(goalId: string, goalName: string, goalAmount: number, category: string, targetDate: string) {
    const eventParams = {
      new_goal_id: goalId,
      new_goal_name: goalName,
      new_goal_amount: goalAmount,
      new_goal_category: category,
      new_goal_category_target_date: targetDate,
    };

    // Log to Firebase Analytics
    await this.logEvent(EVENT_NAMES.GOAL_CREATED, eventParams);

    // Log additional goal tracking info
    // console.log(`🎯 Goal Created: ${goalName} (${goalAmount} ${category}) - Target: ${targetDate}`);
  }

  async logGoalEdited(goalId: string, goalName: string, goalAmount: number, category: string, targetDate: string) {
    const eventParams = {
      edited_goal_id: goalId,
      edited_goal_name: goalName,
      edited_goal_amount: goalAmount,
      edited_goal_category: category,
      edited_goal_target_date: targetDate,
    };

    // Log to Firebase Analytics
    await this.logEvent(EVENT_NAMES.GOAL_EDITED, eventParams);

    // Log additional goal tracking info
    // console.log(`✏️ Goal Edited: ${fieldChanged} changed from "${oldValue}" to "${newValue}"`);
  }

  async logGoalDeleted(goalId: string) {
    const eventParams = { deleted_goal_id: goalId };

    // Log to Firebase Analytics
    await this.logEvent(EVENT_NAMES.GOAL_DELETED, eventParams);

    // Log additional goal tracking info
    // console.log(`🗑️ Goal Deleted: ${goalId}`);
  }

  async logGoalProgress(goalId: string, amount: number) {
    const eventParams = {
      progress_goal_id: goalId,
      progress_goal_amount: amount,
    };

    // Log to Firebase Analytics
    await this.logEvent(EVENT_NAMES.GOAL_PROGRESS, eventParams);

    // Log additional goal tracking info
    // console.log(`🎉 Goal Completed: ${goalId} on ${completionDate}`);
  }

  // Bill Events
  async logBillAdded(
    billId: string,
    category: string,
    amount: number,
    dueDate: string,
    recurrence: string,
    paymentMethod: string
  ) {
    await this.logEvent(EVENT_NAMES.BILL_ADDED, {
      bill_id: billId,
      category,
      amount,
      due_date: dueDate,
      recurrence,
      payment_method: paymentMethod,
    });
  }

  async logBillEdited(
    billId: string,
    category: string,
    amount: number,
    dueDate: string,
    recurrence: string,
    paymentMethod: string,
    oldCategory?: string,
    oldAmount?: number,
    oldDueDate?: string,
    oldRecurrence?: string,
    oldPaymentMethod?: string
  ) {
    await this.logEvent(EVENT_NAMES.BILL_EDITED, {
      bill_id: billId,
      category,
      amount,
      due_date: dueDate,
      recurrence,
      payment_method: paymentMethod,
      old_category: oldCategory,
      old_amount: oldAmount,
      old_due_date: oldDueDate,
      old_recurrence: oldRecurrence,
      old_payment_method: oldPaymentMethod,
    });
  }

  async logBillPaid(billId: string, billName: string, amount: number, paymentMethod: string) {
    await this.logEvent(EVENT_NAMES.BILL_PAID, {
      bill_id: billId,
      bill_name: billName,
      bill_amount: amount,
      bill_payment_method: paymentMethod,
    });
  }

  // Expense Events
  async logExpenseLogged(expenseId: string, category: string, amount: number, date: string) {
    await this.logEvent(EVENT_NAMES.EXPENSE_LOGGED, {
      expense_id: expenseId,
      category,
      amount,
      date,
    });
  }

  async logExpenseAdded(expenseId: string, category: string, amount: number, date: string) {
    await this.logEvent(EVENT_NAMES.EXPENSE_ADDED, {
      expense_id: expenseId,
      category,
      amount,
      date,
    });
  }

  async logExpenseEdited(
    expenseId: string,
    category: string,
    amount: number,
    date: string,
    oldCategory?: string,
    oldAmount?: number,
    oldDate?: string
  ) {
    await this.logEvent(EVENT_NAMES.EXPENSE_EDITED, {
      expense_id: expenseId,
      category,
      amount,
      date,
      old_category: oldCategory,
      old_amount: oldAmount,
      old_date: oldDate,
    });
  }

  async logExpenseDeleted(expenseId: string, category: string, amount: number, date: string) {
    await this.logEvent(EVENT_NAMES.EXPENSE_DELETED, {
      expense_id: expenseId,
      category,
      amount,
      date,
    });
  }

  // Budget Events
  async logBudgetCreated(budgetId: string, category: string, amount: number, period: string) {
    await this.logEvent(EVENT_NAMES.BUDGET_CREATED, {
      budget_id: budgetId,
      category,
      amount,
      period,
    });
  }

  async logBudgetEdited(
    budgetId: string,
    category: string,
    amount: number,
    period: string,
    oldCategory?: string,
    oldAmount?: number
  ) {
    await this.logEvent(EVENT_NAMES.BUDGET_EDITED, {
      budget_id: budgetId,
      category,
      amount,
      period,
      old_category: oldCategory,
      old_amount: oldAmount,
    });
  }

  async logBudgetDeleted(budgetId: string, category: string, amount: number, period: string) {
    await this.logEvent(EVENT_NAMES.BUDGET_DELETED, {
      budget_id: budgetId,
      category,
      amount,
      period,
    });
  }

  async logBudgetExceeded(budgetId: string, amountSpent: number, budgetLimit: number) {
    await this.logEvent(EVENT_NAMES.BUDGET_EXCEEDED, {
      budget_id: budgetId,
      amount_spent: amountSpent,
      budget_limit: budgetLimit,
    });
  }

  // Savings Events
  async logSavingsDeposit(goalId: string, amount: number, date: string) {
    await this.logEvent(EVENT_NAMES.SAVINGS_DEPOSIT, {
      goal_id: goalId,
      amount,
      date,
    });
  }

  // Debt Events
  async logDebtAdded(debtId: string, amount: number, type: string, dueDate: string, minimumPayment?: number) {
    await this.logEvent(EVENT_NAMES.DEBT_ADDED, {
      debt_id: debtId,
      debt_amount: amount,
      debt_category: type,
      debt_due_date: dueDate,
      minimum_payment: minimumPayment,
    });
  }

  async logDebtEdited(
    debtId: string,
    amount: number,
    type: string,
    dueDate: string,
    minimumPayment: number,
    oldAmount?: number,
    oldMinimumPayment?: number,
    oldDueDate?: string,
    oldInterestRate?: number,
    oldDaysBefore?: number
  ) {
    await this.logEvent(EVENT_NAMES.DEBT_EDITED, {
      debt_id: debtId,
      debt_amount: amount,
      debt_category: type,
      debt_due_date: dueDate,
      minimum_payment: minimumPayment,
      old_debt_amount: oldAmount,
      old_minimum_payment: oldMinimumPayment,
      old_debt_due_date: oldDueDate,
      old_interest_rate: oldInterestRate,
      old_days_before: oldDaysBefore,
    });
  }

  async logDebtPaymentMade(debtId: string, amount: number, paymentMethod: string) {
    await this.logEvent(EVENT_NAMES.DEBT_PAID, {
      debt_id: debtId,
      debt_amount: amount,
      payment_method: paymentMethod,
    });
  }

  // Notification Events
  async logNotificationReceived(notificationId: string, type: string) {
    await this.logEvent(EVENT_NAMES.NOTIFICATION_RECEIVED, {
      notification_id: notificationId,
      type,
    });
  }

  async logNotificationClicked(notificationId: string, screenRedirect: string) {
    await this.logEvent(EVENT_NAMES.NOTIFICATION_CLICKED, {
      notification_id: notificationId,
      screen_redirect: screenRedirect,
    });
  }

  // API Events
  async logApiFailure(endpoint: string, errorCode: string) {
    await this.logEvent(EVENT_NAMES.API_FAILURE, {
      endpoint,
      error_code: errorCode,
    });
  }

  // Screen Tracking
  async logScreenView(screenName: string, screenClass?: string) {
    if (!this.isEnabled) {return;}

    try {
      await analytics().logScreenView({
        screen_name: screenName,
        screen_class: screenClass || screenName,
      });
      // console.log(`Analytics: Screen view ${screenName}`);
    } catch (error) {
      console.error(`Failed to log screen view ${screenName}:`, error);
    }
  }

  // Utility Methods
  async clearUserData() {
    if (!this.isEnabled) {return;}

    try {
      await analytics().setUserId(null);
      this.userId = null;
      this.userType = null;
      // console.log('Analytics: Cleared user data');
    } catch (error) {
      console.error('Failed to clear user data:', error);
    }
  }

  setAnalyticsEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    analytics().setAnalyticsCollectionEnabled(enabled);
    // console.log(`Analytics: ${enabled ? 'enabled' : 'disabled'}`);
  }

  // Debug Mode Control
  async setDebugMode(enabled: boolean) {
    try {
      this.isDebugMode = enabled;

      if (enabled) {
        // Enable verbose logging
        await analytics().setAnalyticsCollectionEnabled(true);
        // console.log('Analytics: Debug mode manually enabled');
      } else {
        // console.log('Analytics: Debug mode manually disabled');
      }
    } catch (error) {
      console.error('Failed to set debug mode:', error);
    }
  }

  // Get debug mode status
  getDebugMode(): boolean {
    return this.isDebugMode;
  }

  // Get current state
  getCurrentUserId(): string | null {
    return this.userId;
  }

  getUserType(): string | null {
    return this.userType;
  }

  getCountry(): string | null {
    return this.country;
  }

  isAnalyticsEnabled(): boolean {
    return this.isEnabled;
  }
}

// Export singleton instance
export const analyticsService = new AnalyticsService();
export default analyticsService;

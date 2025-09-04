// import { useCallback } from 'react';
// import analyticsService from './AnalyticsService';
// import { EventName } from './types';

// export const useAnalytics = () => {
//   // User Properties
//   const setUserId = useCallback((userId: string) => {
//     return analyticsService.setUserId(userId);
//   }, []);

//   const setUserType = useCallback((userType: 'free' | 'premium') => {
//     return analyticsService.setUserType(userType);
//   }, []);

//   const setCountry = useCallback((country: string) => {
//     return analyticsService.setCountry(country);
//   }, []);

//   // Authentication Events
//   const logSignUp = useCallback((method: 'email' | 'google' | 'apple', success: boolean) => {
//     return analyticsService.logSignUp(method, success);
//   }, []);

//   const logLogin = useCallback((method: 'email' | 'google' | 'apple', success: boolean) => {
//     return analyticsService.logLogin(method, success);
//   }, []);

//   const logLogout = useCallback(() => {
//     return analyticsService.logLogout();
//   }, []);

//   // Goal Events
//   const logGoalCreated = useCallback((
//     goalId: string,
//     goalName: string,
//     goalAmount: number,
//     category: string,
//     targetDate: string
//   ) => {
//     return analyticsService.logGoalCreated(goalId, goalName, goalAmount, category, targetDate);
//   }, []);

//   const logGoalEdited = useCallback((
//     goalId: string,
//     goalName: string,
//     goalAmount: number,
//     category: string,
//     targetDate: string
//   ) => {
//     return analyticsService.logGoalEdited(goalId, goalName, goalAmount, category, targetDate);
//   }, []);

//   const logGoalDeleted = useCallback((goalId: string) => {
//     return analyticsService.logGoalDeleted(goalId);
//   }, []);

//   // const logGoalCompleted = useCallback((goalId: string, completionDate: string) => {
//   //   return analyticsService.logGoalCompleted(goalId, completionDate);
//   // }, []);

//   // Bill Events
//   const logBillAdded = useCallback((
//     billId: string,
//     category: string,
//     amount: number,
//     dueDate: string,
//     recurrence: string,
//     paymentMethod: string
//   ) => {
//     return analyticsService.logBillAdded(billId, category, amount, dueDate, recurrence, paymentMethod);
//   }, []);

//   const logBillEdited = useCallback((
//     billId: string,
//     category: string,
//     amount: number,
//     dueDate: string,
//     recurrence: string,
//     paymentMethod: string,
//     oldCategory?: string,
//     oldAmount?: number,
//     oldDueDate?: string,
//     oldRecurrence?: string,
//     oldPaymentMethod?: string
//   ) => {
//     return analyticsService.logBillEdited(
//       billId,
//       category,
//       amount,
//       dueDate,
//       recurrence,
//       paymentMethod,
//       oldCategory,
//       oldAmount,
//       oldDueDate,
//       oldRecurrence,
//       oldPaymentMethod
//     );
//   }, []);

//   const logBillPaid = useCallback((
//     billId: string,
//     amount: number,
//     billName: string,
//     paymentMethod: string
//   ) => {
//     return analyticsService.logBillPaid(billId, billName, amount, paymentMethod);
//   }, []);

//   // Expense Events
//   const logExpenseLogged = useCallback((
//     expenseId: string,
//     category: string,
//     amount: number,
//     date: string
//   ) => {
//     return analyticsService.logExpenseLogged(expenseId, category, amount, date);
//   }, []);

//   const logExpenseAdded = useCallback((
//     expenseId: string,
//     category: string,
//     amount: number,
//     date: string
//   ) => {
//     return analyticsService.logExpenseAdded(expenseId, category, amount, date);
//   }, []);

//   const logExpenseEdited = useCallback((
//     expenseId: string,
//     category: string,
//     amount: number,
//     date: string,
//     oldCategory?: string,
//     oldAmount?: number,
//     oldDate?: string
//   ) => {
//     return analyticsService.logExpenseEdited(
//       expenseId,
//       category,
//       amount,
//       date,
//       oldCategory,
//       oldAmount,
//       oldDate
//     );
//   }, []);

//   const logExpenseDeleted = useCallback((
//     expenseId: string,
//     category: string,
//     amount: number,
//     date: string
//   ) => {
//     return analyticsService.logExpenseDeleted(expenseId, category, amount, date);
//   }, []);

//   // Budget Events
//   const logBudgetCreated = useCallback((
//     budgetId: string,
//     category: string,
//     amount: number,
//     period: string
//   ) => {
//     return analyticsService.logBudgetCreated(budgetId, category, amount, period);
//   }, []);

//   const logBudgetEdited = useCallback((
//     budgetId: string,
//     category: string,
//     amount: number,
//     period: string,
//     oldCategory?: string,
//     oldAmount?: number
//   ) => {
//     return analyticsService.logBudgetEdited(budgetId, category, amount, period, oldCategory, oldAmount);
//   }, []);

//   const logBudgetDeleted = useCallback((
//     budgetId: string,
//     category: string,
//     amount: number,
//     period: string
//   ) => {
//     return analyticsService.logBudgetDeleted(budgetId, category, amount, period);
//   }, []);

//   const logBudgetExceeded = useCallback((
//     budgetId: string,
//     amountSpent: number,
//     budgetLimit: number
//   ) => {
//     return analyticsService.logBudgetExceeded(budgetId, amountSpent, budgetLimit);
//   }, []);

//   // Savings Events
//   const logSavingsDeposit = useCallback((
//     goalId: string,
//     amount: number,
//     date: string
//   ) => {
//     return analyticsService.logSavingsDeposit(goalId, amount, date);
//   }, []);

//   // Debt Events
//   const logDebtAdded = useCallback((
//     debtId: string,
//     amount: number,
//     type: string,
//     dueDate: string,
//     minimumPayment?: number
//   ) => {
//     return analyticsService.logDebtAdded(debtId, amount, type, dueDate, minimumPayment);
//   }, []);

//   const logDebtEdited = useCallback((
//     debtId: string,
//     amount: number,
//     type: string,
//     dueDate: string,
//     minimumPayment: number,
//     oldAmount?: number,
//     oldMinimumPayment?: number,
//     oldDueDate?: string,
//     oldInterestRate?: number,
//     oldDaysBefore?: number
//   ) => {
//     return analyticsService.logDebtEdited(
//       debtId,
//       amount,
//       type,
//       dueDate,
//       minimumPayment,
//       oldAmount,
//       oldMinimumPayment,
//       oldDueDate,
//       oldInterestRate,
//       oldDaysBefore
//     );
//   }, []);

//   const logDebtPaymentMade = useCallback((
//     debtId: string,
//     amount: number,
//     paymentMethod: string
//   ) => {
//     return analyticsService.logDebtPaymentMade(debtId, amount, paymentMethod);
//   }, []);

//   // Notification Events
//   const logNotificationReceived = useCallback((notificationId: string, type: string) => {
//     return analyticsService.logNotificationReceived(notificationId, type);
//   }, []);

//   const logNotificationClicked = useCallback((notificationId: string, screenRedirect: string) => {
//     return analyticsService.logNotificationClicked(notificationId, screenRedirect);
//   }, []);

//   // API Events
//   const logApiFailure = useCallback((endpoint: string, errorCode: string) => {
//     return analyticsService.logApiFailure(endpoint, errorCode);
//   }, []);

//   // Screen Tracking
//   const logScreenView = useCallback((screenName: string, screenClass?: string) => {
//     return analyticsService.logScreenView(screenName, screenClass);
//   }, []);

//   // Custom Events
//   const logEvent = useCallback((eventName: EventName, parameters?: Record<string, any>) => {
//     return analyticsService.logEvent(eventName, parameters);
//   }, []);

//   // Utility Methods
//   const clearUserData = useCallback(() => {
//     return analyticsService.clearUserData();
//   }, []);

//   const setAnalyticsEnabled = useCallback((enabled: boolean) => {
//     return analyticsService.setAnalyticsEnabled(enabled);
//   }, []);

//   const getCurrentUserId = useCallback(() => {
//     return analyticsService.getCurrentUserId();
//   }, []);

//   const getUserType = useCallback(() => {
//     return analyticsService.getUserType();
//   }, []);

//   const getCountry = useCallback(() => {
//     return analyticsService.getCountry();
//   }, []);

//   const isAnalyticsEnabled = useCallback(() => {
//     return analyticsService.isAnalyticsEnabled();
//   }, []);

//   return {
//     // User Properties
//     setUserId,
//     setUserType,
//     setCountry,

//     // Authentication Events
//     logSignUp,
//     logLogin,
//     logLogout,

//     // Goal Events
//     logGoalCreated,
//     logGoalEdited,
//     logGoalDeleted,
//     // logGoalCompleted,

//     // Bill Events
//     logBillAdded,
//     logBillEdited,
//     logBillPaid,

//     // Expense Events
//     logExpenseLogged,
//     logExpenseAdded,
//     logExpenseEdited,
//     logExpenseDeleted,

//     // Budget Events
//     logBudgetCreated,
//     logBudgetEdited,
//     logBudgetDeleted,
//     logBudgetExceeded,

//     // Savings Events
//     logSavingsDeposit,

//     // Debt Events
//     logDebtAdded,
//     logDebtEdited,
//     logDebtPaymentMade,

//     // Notification Events
//     logNotificationReceived,
//     logNotificationClicked,

//     // API Events
//     logApiFailure,

//     // Screen Tracking
//     logScreenView,

//     // Custom Events
//     logEvent,

//     // Utility Methods
//     clearUserData,
//     setAnalyticsEnabled,
//     getCurrentUserId,
//     getUserType,
//     getCountry,
//     isAnalyticsEnabled,
//   };
// };

export interface AnalyticsUserProperty {
  name: string;
  type: 'string' | 'number' | 'boolean';
  description: string;
}

export interface AnalyticsEventParameter {
  name: string;
  type: 'string' | 'number' | 'boolean';
  example?: string | number | boolean;
}

export interface AnalyticsEvent {
  event_name: string;
  description: string;
  parameters: AnalyticsEventParameter[];
}

export interface AnalyticsSchema {
  user: {
    user_properties: AnalyticsUserProperty[];
  };
  events: AnalyticsEvent[];
  conversions: string[];
}

// User Properties
export const USER_PROPERTIES = {
  USER_ID: 'user_id',
  USER_TYPE: 'user_type',
  COUNTRY: 'country',
  APP_VERSION: 'app_version',
} as const;

// Event Names
export const EVENT_NAMES = {
  SIGN_UP: 'sign_up',
  LOGIN: 'login',
  LOGOUT: 'logout',
  LOGIN_VALIDATION_FAILED: 'login_validation_failed',
  LOGIN_FAILED: 'login_failed',
  SOCIAL_LOGIN_PROVIDER_ACTION: 'social_login_provider_action',
  LOGIN_SCREEN_VIEWED: 'login_screen_viewed',
  SCREEN_VIEW: 'screen_view',
  GOAL_CREATED: 'goal_created',
  GOAL_EDITED: 'goal_edited',
  GOAL_DELETED: 'goal_deleted',
  GOAL_COMPLETED: 'goal_completed',
  GOAL_PROGRESS: 'goal_progress',
  BILL_ADDED: 'bill_added',
  BILL_EDITED: 'bill_edited',
  BILL_PAID: 'bill_paid',
  BILL_FORM_SCREEN_OPENED: 'bill_form_screen_opened',
  BILL_FORM_RESET: 'bill_form_reset',
  BILL_FORM_EDITING_EXISTING: 'bill_form_editing_existing',
  BILL_FORM_FIELD_CHANGED: 'bill_form_field_changed',
  BILL_FORM_SUBMIT_ATTEMPTED: 'bill_form_submit_attempted',
  BILL_FORM_SAVING: 'bill_form_saving',
  BILL_FORM_SAVE_SUCCESS: 'bill_form_save_success',
  BILL_FORM_SAVE_FAILED: 'bill_form_save_failed',
  BILL_FORM_SAVE_ERROR: 'bill_form_save_error',
  BILL_FORM_VALIDATION_FAILED: 'bill_form_validation_failed',
  BILL_CALENDAR_BOTTOM_SHEET_CLOSED: 'bill_calendar_bottom_sheet_closed',
  BILL_DUE_DATE_CONFIRMED: 'bill_due_date_confirmed',
  EXPENSE_LOGGED: 'expense_logged',
  EXPENSE_ADDED: 'expense_added',
  EXPENSE_EDITED: 'expense_edited',
  EXPENSE_DELETED: 'expense_deleted',
  BUDGET_CREATED: 'budget_created',
  BUDGET_EDITED: 'budget_edited',
  BUDGET_DELETED: 'budget_deleted',
  BUDGET_EXCEEDED: 'budget_exceeded',
  SAVINGS_DEPOSIT: 'savings_deposit',
  DEBT_ADDED: 'debt_added',
  DEBT_EDITED: 'debt_edited',
  DEBT_PAID: 'debt_paid',
  DEBT_FORM_VALIDATION_FAILED: 'debt_form_validation_failed',
  NOTIFICATION_RECEIVED: 'notification_received',
  NOTIFICATION_CLICKED: 'notification_clicked',
  API_FAILURE: 'api_failure',
} as const;

// Conversion Events
export const CONVERSION_EVENTS = [
  EVENT_NAMES.SIGN_UP,
  EVENT_NAMES.GOAL_CREATED,
  EVENT_NAMES.GOAL_COMPLETED,
  EVENT_NAMES.BUDGET_CREATED,
  EVENT_NAMES.BILL_PAID,
  EVENT_NAMES.SAVINGS_DEPOSIT,
  EVENT_NAMES.DEBT_ADDED,
  EVENT_NAMES.EXPENSE_ADDED,
] as const;

export type EventName = typeof EVENT_NAMES[keyof typeof EVENT_NAMES];
export type UserPropertyName = typeof USER_PROPERTIES[keyof typeof USER_PROPERTIES];
export type ConversionEvent = typeof CONVERSION_EVENTS[number];

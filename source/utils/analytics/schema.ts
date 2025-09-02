import { AnalyticsSchema } from './types';

export const ANALYTICS_SCHEMA: AnalyticsSchema = {
  "user": {
    "user_properties": [
      { "name": "user_id", "type": "string", "description": "Unique user identifier" },
      { "name": "user_type", "type": "string", "description": "User type: free, premium" },
      { "name": "country", "type": "string", "description": "User's country" },
      { "name": "app_version", "type": "string", "description": "App version used" }
    ]
  },
  "events": [
    {
      "event_name": "sign_up",
      "description": "When a user signs up",
      "parameters": [
        { "name": "method", "type": "string", "example": "email/google/apple" },
        { "name": "success", "type": "boolean", "example": true }
      ]
    },
    {
      "event_name": "login",
      "description": "When a user logs in",
      "parameters": [
        { "name": "method", "type": "string", "example": "email/google/apple" },
        { "name": "success", "type": "boolean", "example": true }
      ]
    },
    {
      "event_name": "logout",
      "description": "When a user logs out",
      "parameters": []
    },
    {
      "event_name": "goal_created",
      "description": "User creates a new savings goal",
      "parameters": [
        { "name": "goal_id", "type": "string", "example": "goal123" },
        { "name": "goal_name", "type": "string", "example": "Buy a Car" },
        { "name": "goal_amount", "type": "number", "example": 500000 },
        { "name": "currency", "type": "string", "example": "INR" },
        { "name": "target_date", "type": "string", "example": "2025-12-31" }
      ]
    },
    {
      "event_name": "goal_edited",
      "description": "User edits an existing goal",
      "parameters": [
        { "name": "goal_id", "type": "string" },
        { "name": "field_changed", "type": "string", "example": "amount/date" },
        { "name": "old_value", "type": "string" },
        { "name": "new_value", "type": "string" }
      ]
    },
    {
      "event_name": "goal_deleted",
      "description": "User deletes a goal",
      "parameters": [
        { "name": "goal_id", "type": "string" }
      ]
    },
    {
      "event_name": "goal_completed",
      "description": "User completes a goal",
      "parameters": [
        { "name": "goal_id", "type": "string" },
        { "name": "completion_date", "type": "string" }
      ]
    },
    {
      "event_name": "bill_added",
      "description": "User adds a bill",
      "parameters": [
        { "name": "bill_id", "type": "string" },
        { "name": "category", "type": "string", "example": "Utilities" },
        { "name": "amount", "type": "number" },
        { "name": "due_date", "type": "string" }
      ]
    },
    {
      "event_name": "bill_paid",
      "description": "User pays a bill",
      "parameters": [
        { "name": "bill_id", "type": "string" },
        { "name": "amount", "type": "number" },
        { "name": "payment_method", "type": "string", "example": "UPI, Card" }
      ]
    },
    {
      "event_name": "expense_logged",
      "description": "User logs an expense",
      "parameters": [
        { "name": "expense_id", "type": "string" },
        { "name": "category", "type": "string", "example": "Food" },
        { "name": "amount", "type": "number" },
        { "name": "date", "type": "string" }
      ]
    },
    {
      "event_name": "budget_created",
      "description": "User creates a budget",
      "parameters": [
        { "name": "budget_id", "type": "string" },
        { "name": "category", "type": "string", "example": "Entertainment" },
        { "name": "amount", "type": "number" },
        { "name": "period", "type": "string", "example": "monthly" }
      ]
    },
    {
      "event_name": "budget_exceeded",
      "description": "User exceeds a budget limit",
      "parameters": [
        { "name": "budget_id", "type": "string" },
        { "name": "amount_spent", "type": "number" },
        { "name": "budget_limit", "type": "number" }
      ]
    },
    {
      "event_name": "savings_deposit",
      "description": "User deposits into a savings goal",
      "parameters": [
        { "name": "goal_id", "type": "string" },
        { "name": "amount", "type": "number" },
        { "name": "date", "type": "string" }
      ]
    },
    {
      "event_name": "debt_added",
      "description": "User adds a debt",
      "parameters": [
        { "name": "debt_id", "type": "string" },
        { "name": "amount", "type": "number" },
        { "name": "type", "type": "string", "example": "credit_card/loan" },
        { "name": "due_date", "type": "string" }
      ]
    },
    {
      "event_name": "debt_payment_made",
      "description": "User pays off debt partially or fully",
      "parameters": [
        { "name": "debt_id", "type": "string" },
        { "name": "amount", "type": "number" },
        { "name": "payment_method", "type": "string" }
      ]
    },
    {
      "event_name": "notification_received",
      "description": "User receives a push notification",
      "parameters": [
        { "name": "notification_id", "type": "string" },
        { "name": "type", "type": "string", "example": "goal_reminder/bill_due" }
      ]
    },
    {
      "event_name": "notification_clicked",
      "description": "User clicks a push notification",
      "parameters": [
        { "name": "notification_id", "type": "string" },
        { "name": "screen_redirect", "type": "string" }
      ]
    },
    {
      "event_name": "api_failure",
      "description": "API call failed",
      "parameters": [
        { "name": "endpoint", "type": "string" },
        { "name": "error_code", "type": "string" }
      ]
    }
  ],
  "conversions": [
    "sign_up",
    "goal_created",
    "goal_completed",
    "budget_created",
    "bill_paid",
    "savings_deposit",
    "debt_payment_made"
  ]
};

/**
 * Bill Calendar API Service
 * Handles all bill calendar-related API calls
 */

import { get } from './baseApi';
import {
  MonthlyCalendarResponse,
  WeeklyCalendarResponse,
  TimelineResponse,
} from './types';

const BASE_PATH = '/auth/bills/calendar';

/**
 * Get monthly calendar view of bills
 */
export async function getMonthlyCalendar(params: {
  month: number;
  year: number;
  includeRecurring?: boolean;
}) {
  return get<MonthlyCalendarResponse>(`${BASE_PATH}/monthly`, params);
}

/**
 * Get weekly calendar view of bills
 */
export async function getWeeklyCalendar(params?: {
  weekStart?: string; // ISO date string, defaults to current week
  includeRecurring?: boolean;
}) {
  return get<WeeklyCalendarResponse>(`${BASE_PATH}/weekly`, params);
}

/**
 * Get timeline view of upcoming bills
 */
export async function getTimeline(params?: {
  days?: number; // Number of days to look ahead (default: 30)
  includeRecurring?: boolean;
  status?: 'pending' | 'paid' | 'overdue' | 'all';
}) {
  return get<TimelineResponse>(`${BASE_PATH}/timeline`, params);
}

export default {
  getMonthlyCalendar,
  getWeeklyCalendar,
  getTimeline,
};

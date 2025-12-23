/**
 * Income API Service
 * Handles all income-related API calls
 */

import { get, post, put, del } from './baseApi';
import {
  ApiResponse,
  Income,
  CreateIncomeRequest,
  UpdateIncomeRequest,
  IncomeListResponse,
  MonthlyIncomeResponse,
  PendingIncomeReviewResponse,
  IncomeDetectionResponse,
} from './types';

const BASE_PATH = '/auth/income';

/**
 * Get all income entries for the user
 */
export async function getIncomeList(params?: {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  category?: string;
  isConfirmed?: boolean;
}) {
  return get<IncomeListResponse>(BASE_PATH, params);
}

/**
 * Create a new income entry
 */
export async function createIncome(data: CreateIncomeRequest) {
  return post<ApiResponse<Income>>(BASE_PATH, data);
}

/**
 * Update an existing income entry
 */
export async function updateIncome(incomeId: string, data: UpdateIncomeRequest) {
  return put<ApiResponse<Income>>(`${BASE_PATH}/${incomeId}`, data);
}

/**
 * Delete an income entry
 */
export async function deleteIncome(incomeId: string) {
  return del<ApiResponse<{ deleted: boolean }>>(`${BASE_PATH}/${incomeId}`);
}

/**
 * Get monthly income summary with breakdown and trends
 */
export async function getMonthlyIncome(params: {
  month: number;
  year: number;
}) {
  return get<MonthlyIncomeResponse>(`${BASE_PATH}/monthly`, params);
}

/**
 * Get pending income items for review (auto-detected from transactions)
 */
export async function getPendingIncomeReview() {
  return get<PendingIncomeReviewResponse>(`${BASE_PATH}/pending-review`);
}

/**
 * Confirm a pending income item
 */
export async function confirmIncome(incomeId: string, data?: {
  category?: string;
  source?: string;
}) {
  return post<ApiResponse<Income>>(`${BASE_PATH}/${incomeId}/confirm`, data);
}

/**
 * Reject a pending income item (mark as not income)
 */
export async function rejectIncome(incomeId: string, data?: {
  reason?: string;
}) {
  return post<ApiResponse<{ rejected: boolean }>>(`${BASE_PATH}/${incomeId}/reject`, data);
}

/**
 * Detect income from recent transactions
 */
export async function detectIncome(params?: {
  startDate?: string;
  endDate?: string;
  accountIds?: string[];
}) {
  return post<IncomeDetectionResponse>(`${BASE_PATH}/detect`, params);
}

export default {
  getIncomeList,
  createIncome,
  updateIncome,
  deleteIncome,
  getMonthlyIncome,
  getPendingIncomeReview,
  confirmIncome,
  rejectIncome,
  detectIncome,
};

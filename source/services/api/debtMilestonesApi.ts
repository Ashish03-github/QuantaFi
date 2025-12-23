/**
 * Debt Milestones API Service
 * Handles all debt milestone-related API calls
 */

import { get, post, put, del } from './baseApi';
import {
  ApiResponse,
  DebtMilestone,
  CreateMilestoneRequest,
  UpdateMilestoneRequest,
  MilestoneSuggestionsResponse,
} from './types';

/**
 * Get all milestones for a specific debt
 */
export async function getMilestones(debtId: string) {
  return get<ApiResponse<DebtMilestone[]>>(`/auth/debts/${debtId}/milestones`);
}

/**
 * Create a new milestone for a debt
 */
export async function createMilestone(debtId: string, data: CreateMilestoneRequest) {
  return post<ApiResponse<DebtMilestone>>(`/auth/debts/${debtId}/milestones`, data);
}

/**
 * Get suggested milestones based on debt amount and payment history
 */
export async function getMilestoneSuggestions(debtId: string) {
  return get<MilestoneSuggestionsResponse>(`/auth/debts/${debtId}/milestones/suggestions`);
}

/**
 * Get a specific milestone
 */
export async function getMilestoneById(debtId: string, milestoneId: string) {
  return get<ApiResponse<DebtMilestone>>(`/auth/debts/${debtId}/milestones/${milestoneId}`);
}

/**
 * Update a milestone
 */
export async function updateMilestone(
  debtId: string,
  milestoneId: string,
  data: UpdateMilestoneRequest,
) {
  return put<ApiResponse<DebtMilestone>>(`/auth/debts/${debtId}/milestones/${milestoneId}`, data);
}

/**
 * Delete a milestone
 */
export async function deleteMilestone(debtId: string, milestoneId: string) {
  return del<ApiResponse<{ deleted: boolean }>>(`/auth/debts/${debtId}/milestones/${milestoneId}`);
}

export default {
  getMilestones,
  createMilestone,
  getMilestoneSuggestions,
  getMilestoneById,
  updateMilestone,
  deleteMilestone,
};

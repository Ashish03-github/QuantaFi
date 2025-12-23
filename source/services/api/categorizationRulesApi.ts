/**
 * Categorization Rules API Service
 * Handles all categorization rules-related API calls
 */

import { get, post, put, patch, del } from './baseApi';
import {
  ApiResponse,
  CategorizationRule,
  CreateRuleRequest,
  UpdateRuleRequest,
  RuleSuggestionsResponse,
  RuleTestRequest,
  RuleTestResponse,
  ApplyRuleResponse,
} from './types';

const BASE_PATH = '/auth/rules/categorization';

/**
 * Get all categorization rules for the user
 */
export async function getRules(params?: {
  isActive?: boolean;
  categoryId?: string;
  sortBy?: 'priority' | 'matchCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}) {
  return get<ApiResponse<CategorizationRule[]>>(BASE_PATH, params);
}

/**
 * Create a new categorization rule
 */
export async function createRule(data: CreateRuleRequest) {
  return post<ApiResponse<CategorizationRule>>(BASE_PATH, data);
}

/**
 * Update an existing rule
 */
export async function updateRule(ruleId: string, data: UpdateRuleRequest) {
  return put<ApiResponse<CategorizationRule>>(`${BASE_PATH}/${ruleId}`, data);
}

/**
 * Delete a rule
 */
export async function deleteRule(ruleId: string) {
  return del<ApiResponse<{ deleted: boolean }>>(`${BASE_PATH}/${ruleId}`);
}

/**
 * Apply a rule to matching uncategorized transactions
 */
export async function applyRule(ruleId: string, params?: {
  startDate?: string;
  endDate?: string;
  dryRun?: boolean;
}) {
  return post<ApplyRuleResponse>(`${BASE_PATH}/${ruleId}/apply`, params);
}

/**
 * Toggle rule active status
 */
export async function toggleRule(ruleId: string, isActive: boolean) {
  return patch<ApiResponse<CategorizationRule>>(`${BASE_PATH}/${ruleId}/toggle`, { isActive });
}

/**
 * Get rule suggestions based on user's transaction history
 */
export async function getRuleSuggestions(params?: {
  limit?: number;
  minConfidence?: number;
}) {
  return get<RuleSuggestionsResponse>(`${BASE_PATH}/suggestions`, params);
}

/**
 * Test a rule against transactions without applying
 */
export async function testRule(data: RuleTestRequest) {
  return post<RuleTestResponse>(`${BASE_PATH}/test`, data);
}

export default {
  getRules,
  createRule,
  updateRule,
  deleteRule,
  applyRule,
  toggleRule,
  getRuleSuggestions,
  testRule,
};

/**
 * ML Prediction API Service
 * Handles all ML-related API calls for transaction categorization
 */

import { get, post } from './baseApi';
import {
  TransactionSuggestionResponse,
  CategoryFeedbackRequest,
  CategoryFeedbackResponse,
} from './types';

const BASE_PATH = '/auth/transactions';

/**
 * Get ML-powered category suggestion for a transaction
 */
export async function getTransactionSuggestion(transactionId: string) {
  return get<TransactionSuggestionResponse>(`${BASE_PATH}/${transactionId}/suggest`);
}

/**
 * Submit feedback on a category suggestion to improve ML model
 */
export async function submitCategoryFeedback(
  transactionId: string,
  data: CategoryFeedbackRequest,
) {
  return post<CategoryFeedbackResponse>(`${BASE_PATH}/${transactionId}/feedback`, data);
}

export default {
  getTransactionSuggestion,
  submitCategoryFeedback,
};

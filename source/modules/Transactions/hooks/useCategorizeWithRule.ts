/**
 * Hook for submitting category feedback to ML model and optionally creating rules
 */

import { useState, useCallback } from 'react';
import useToast from '../../../hooks/useToast';
import { mlPredictionApi, categorizationRulesApi } from '../../../services/api';
import { CategoryFeedbackRequest, RuleCondition } from '../../../services/api/types';

interface FeedbackResult {
  feedbackRecorded: boolean;
  ruleCreated?: boolean;
  ruleId?: string;
  improvedConfidence?: number;
}

const useCategorizeWithRule = () => {
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  /**
   * Submit feedback on a category suggestion
   */
  const submitFeedback = useCallback(async (
    transactionId: string,
    data: CategoryFeedbackRequest,
  ): Promise<FeedbackResult | null> => {
    setLoading(true);
    try {
      const result = await mlPredictionApi.submitCategoryFeedback(transactionId, data);

      if (result.success && result.data?.success && result.data.data) {
        const feedbackData = result.data.data;

        if (feedbackData.ruleCreated) {
          showToast('success', 'Category saved and rule created for future transactions');
        } else if (data.wasCorrect) {
          showToast('success', 'Category confirmed');
        } else {
          showToast('success', 'Category updated');
        }

        return feedbackData;
      } else {
        showToast('error', result.error || 'Failed to submit feedback');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  /**
   * Categorize transaction and optionally create a rule
   */
  const categorizeAndCreateRule = useCallback(async (
    transactionId: string,
    categoryId: string,
    categoryName: string,
    createRule: boolean,
    ruleConditions?: RuleCondition[],
  ): Promise<{ success: boolean; ruleId?: string }> => {
    setLoading(true);
    try {
      // First, submit the category feedback
      const feedbackResult = await mlPredictionApi.submitCategoryFeedback(transactionId, {
        selectedCategoryId: categoryId,
        selectedCategoryName: categoryName,
        wasCorrect: true,
        createRule,
      });

      if (!feedbackResult.success) {
        showToast('error', feedbackResult.error || 'Failed to categorize transaction');
        return { success: false };
      }

      // If we need to create a custom rule with specific conditions
      if (createRule && ruleConditions && ruleConditions.length > 0) {
        const ruleResult = await categorizationRulesApi.createRule({
          name: `Auto-rule for ${categoryName}`,
          conditions: ruleConditions,
          categoryId,
          categoryName,
          isActive: true,
        });

        if (ruleResult.success && ruleResult.data?.success && ruleResult.data.data) {
          showToast('success', 'Transaction categorized and rule created');
          return { success: true, ruleId: ruleResult.data.data._id };
        }
      }

      showToast('success', 'Transaction categorized successfully');
      return {
        success: true,
        ruleId: feedbackResult.data?.data?.ruleId,
      };
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  return {
    loading,
    submitFeedback,
    categorizeAndCreateRule,
  };
};

export default useCategorizeWithRule;

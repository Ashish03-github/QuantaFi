/**
 * Hook for getting ML-powered transaction categorization suggestions
 */

import { useState, useCallback } from 'react';
import useToast from '../../../hooks/useToast';
import { mlPredictionApi } from '../../../services/api';
import { TransactionSuggestion, RuleCondition } from '../../../services/api/types';

interface CategorySuggestion {
  categoryId: string;
  categoryName: string;
  confidence: number;
}

interface SuggestedRule {
  name: string;
  conditions: RuleCondition[];
}

interface TransactionWithConfidence {
  transactionId: string;
  suggestedCategory: CategorySuggestion;
  alternativeCategories: CategorySuggestion[];
  suggestedRule?: SuggestedRule;
  basedOn: 'ml_model' | 'user_history' | 'similar_transactions' | 'rule_match';
}

const useGetTransactionWithConfidence = () => {
  const [suggestion, setSuggestion] = useState<TransactionWithConfidence | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const getSuggestion = useCallback(async (
    transactionId: string,
  ): Promise<TransactionWithConfidence | null> => {
    setLoading(true);
    try {
      const result = await mlPredictionApi.getTransactionSuggestion(transactionId);

      if (result.success && result.data?.success && result.data.data) {
        const data = result.data.data;
        setSuggestion(data);
        return data;
      } else {
        // Don't show toast for suggestions - they're optional
        setSuggestion(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSuggestion = useCallback(() => {
    setSuggestion(null);
  }, []);

  return {
    suggestion,
    loading,
    getSuggestion,
    clearSuggestion,
  };
};

export default useGetTransactionWithConfidence;

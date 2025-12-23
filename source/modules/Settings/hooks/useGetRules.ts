/**
 * Hook for fetching categorization rules
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import { categorizationRulesApi } from '../../../services/api';
import { CategorizationRule, RuleSuggestion } from '../../../services/api/types';

interface UseGetRulesParams {
  isActive?: boolean;
  categoryId?: string;
  sortBy?: 'priority' | 'matchCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  autoFetch?: boolean;
}

const useGetRules = (params: UseGetRulesParams = {}) => {
  const { autoFetch = true, ...queryParams } = params;
  const [rules, setRules] = useState<CategorizationRule[]>([]);
  const [suggestions, setSuggestions] = useState<RuleSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const { showToast } = useToast();

  const fetchRules = useCallback(async (overrideParams?: typeof queryParams) => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.getRules(overrideParams || queryParams);

      if (result.success && result.data?.success && result.data.data) {
        setRules(result.data.data);
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to fetch rules');
        setRules([]);
      }
    } finally {
      setLoading(false);
    }
  }, [queryParams, showToast]);

  const fetchSuggestions = useCallback(async (limit?: number, minConfidence?: number) => {
    setSuggestionsLoading(true);
    try {
      const result = await categorizationRulesApi.getRuleSuggestions({ limit, minConfidence });

      if (result.success && result.data?.success && result.data.data) {
        setSuggestions(result.data.data.suggestions);
        return result.data.data.suggestions;
      } else {
        showToast('error', result.error || 'Failed to fetch suggestions');
        setSuggestions([]);
        return [];
      }
    } finally {
      setSuggestionsLoading(false);
    }
  }, [showToast]);

  useFocusEffect(
    useCallback(() => {
      if (autoFetch) {
        fetchRules();
      }
    }, [autoFetch, fetchRules]),
  );

  return {
    rules,
    suggestions,
    loading,
    suggestionsLoading,
    refetch: fetchRules,
    fetchSuggestions,
  };
};

export default useGetRules;

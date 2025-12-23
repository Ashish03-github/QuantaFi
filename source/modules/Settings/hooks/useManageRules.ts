/**
 * Hook for managing categorization rules (create, update, delete, toggle, apply, test)
 */

import { useState, useCallback } from 'react';
import useToast from '../../../hooks/useToast';
import { categorizationRulesApi } from '../../../services/api';
import {
  CategorizationRule,
  CreateRuleRequest,
  UpdateRuleRequest,
  RuleCondition,
} from '../../../services/api/types';

interface TestResult {
  matchedTransactions: Array<{
    transactionId: string;
    merchantName: string;
    description: string;
    amount: number;
    date: string;
  }>;
  totalMatches: number;
}

const useManageRules = () => {
  const [loading, setLoading] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const { showToast } = useToast();

  const createRule = useCallback(async (data: CreateRuleRequest): Promise<CategorizationRule | null> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.createRule(data);

      if (result.success && result.data?.success && result.data.data) {
        showToast('success', result.data.message || 'Rule created successfully');
        return result.data.data;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to create rule');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const updateRule = useCallback(async (
    ruleId: string,
    data: UpdateRuleRequest,
  ): Promise<CategorizationRule | null> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.updateRule(ruleId, data);

      if (result.success && result.data?.success && result.data.data) {
        showToast('success', result.data.message || 'Rule updated successfully');
        return result.data.data;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to update rule');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const deleteRule = useCallback(async (ruleId: string): Promise<boolean> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.deleteRule(ruleId);

      if (result.success && result.data?.success) {
        showToast('success', result.data.message || 'Rule deleted successfully');
        return true;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to delete rule');
        return false;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const toggleRule = useCallback(async (
    ruleId: string,
    isActive: boolean,
  ): Promise<CategorizationRule | null> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.toggleRule(ruleId, isActive);

      if (result.success && result.data?.success && result.data.data) {
        showToast('success', `Rule ${isActive ? 'enabled' : 'disabled'}`);
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to toggle rule');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const applyRule = useCallback(async (
    ruleId: string,
    params?: { startDate?: string; endDate?: string; dryRun?: boolean },
  ): Promise<{ appliedCount: number; transactions: string[] } | null> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.applyRule(ruleId, params);

      if (result.success && result.data?.success && result.data.data) {
        const { appliedCount } = result.data.data;
        if (params?.dryRun) {
          showToast('success', `Rule would apply to ${appliedCount} transactions`);
        } else {
          showToast('success', `Rule applied to ${appliedCount} transactions`);
        }
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to apply rule');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const testRule = useCallback(async (
    conditions: RuleCondition[],
    limit?: number,
  ): Promise<TestResult | null> => {
    setLoading(true);
    try {
      const result = await categorizationRulesApi.testRule({ conditions, limit });

      if (result.success && result.data?.success && result.data.data) {
        setTestResult(result.data.data);
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to test rule');
        setTestResult(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const clearTestResult = useCallback(() => {
    setTestResult(null);
  }, []);

  return {
    loading,
    testResult,
    createRule,
    updateRule,
    deleteRule,
    toggleRule,
    applyRule,
    testRule,
    clearTestResult,
  };
};

export default useManageRules;

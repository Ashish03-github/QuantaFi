/**
 * useAccountPreferences Hook
 * Manages account visibility toggles and user preferences
 * Stores preferences in AsyncStorage for persistence
 */

import {useState, useCallback, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AccountPreferences, AccountVisibilityState} from '../types';
import {useToast} from '../../../hooks';

const STORAGE_KEY = '@plaid_account_preferences';

interface UseAccountPreferencesReturn {
  preferences: Map<string, AccountPreferences>;
  visibilityState: AccountVisibilityState;
  isLoading: boolean;
  isAccountVisible: (accountId: string) => boolean;
  toggleAccountVisibility: (accountId: string) => Promise<void>;
  setAccountPreference: (
    accountId: string,
    preference: Partial<AccountPreferences>,
  ) => Promise<void>;
  getAccountPreference: (accountId: string) => AccountPreferences | null;
  hideAccount: (accountId: string) => Promise<void>;
  showAccount: (accountId: string) => Promise<void>;
  hideAllAccounts: () => Promise<void>;
  showAllAccounts: () => Promise<void>;
  resetPreferences: () => Promise<void>;
}

const useAccountPreferences = (): UseAccountPreferencesReturn => {
  const [preferences, setPreferences] = useState<Map<string, AccountPreferences>>(
    new Map(),
  );
  const [visibilityState, setVisibilityState] = useState<AccountVisibilityState>(
    {},
  );
  const [isLoading, setIsLoading] = useState(true);
  const {showToast} = useToast();

  /**
   * Load preferences from AsyncStorage
   */
  const loadPreferences = useCallback(async () => {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);
        const prefsMap = new Map<string, AccountPreferences>(
          Object.entries(parsed),
        );
        setPreferences(prefsMap);

        // Build visibility state
        const visibility: AccountVisibilityState = {};
        prefsMap.forEach((pref, accountId) => {
          visibility[accountId] = pref.isVisible;
        });
        setVisibilityState(visibility);
      }
    } catch (error: any) {
      console.error('Error loading account preferences:', error);
      showToast('error', 'Failed to load account preferences');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  /**
   * Save preferences to AsyncStorage
   */
  const savePreferences = useCallback(
    async (newPreferences: Map<string, AccountPreferences>) => {
      try {
        const obj = Object.fromEntries(newPreferences);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      } catch (error: any) {
        console.error('Error saving account preferences:', error);
        showToast('error', 'Failed to save account preferences');
      }
    },
    [showToast],
  );

  /**
   * Check if account is visible
   */
  const isAccountVisible = useCallback(
    (accountId: string): boolean => {
      return visibilityState[accountId] !== false; // Default to true if not set
    },
    [visibilityState],
  );

  /**
   * Toggle account visibility
   */
  const toggleAccountVisibility = useCallback(
    async (accountId: string) => {
      const currentPref = preferences.get(accountId) || {
        accountId,
        isVisible: true,
        notificationsEnabled: true,
        syncEnabled: true,
        lastModified: new Date().toISOString(),
      };

      const newPref: AccountPreferences = {
        ...currentPref,
        isVisible: !currentPref.isVisible,
        lastModified: new Date().toISOString(),
      };

      const newPreferences = new Map(preferences);
      newPreferences.set(accountId, newPref);

      setPreferences(newPreferences);
      setVisibilityState(prev => ({
        ...prev,
        [accountId]: newPref.isVisible,
      }));

      await savePreferences(newPreferences);
    },
    [preferences, savePreferences],
  );

  /**
   * Set account preference
   */
  const setAccountPreference = useCallback(
    async (accountId: string, preference: Partial<AccountPreferences>) => {
      const currentPref = preferences.get(accountId) || {
        accountId,
        isVisible: true,
        notificationsEnabled: true,
        syncEnabled: true,
        lastModified: new Date().toISOString(),
      };

      const newPref: AccountPreferences = {
        ...currentPref,
        ...preference,
        accountId, // Ensure accountId is always set
        lastModified: new Date().toISOString(),
      };

      const newPreferences = new Map(preferences);
      newPreferences.set(accountId, newPref);

      setPreferences(newPreferences);

      if (preference.isVisible !== undefined) {
        setVisibilityState(prev => ({
          ...prev,
          [accountId]: preference.isVisible!,
        }));
      }

      await savePreferences(newPreferences);
    },
    [preferences, savePreferences],
  );

  /**
   * Get account preference
   */
  const getAccountPreference = useCallback(
    (accountId: string): AccountPreferences | null => {
      return preferences.get(accountId) || null;
    },
    [preferences],
  );

  /**
   * Hide account
   */
  const hideAccount = useCallback(
    async (accountId: string) => {
      await setAccountPreference(accountId, {isVisible: false});
    },
    [setAccountPreference],
  );

  /**
   * Show account
   */
  const showAccount = useCallback(
    async (accountId: string) => {
      await setAccountPreference(accountId, {isVisible: true});
    },
    [setAccountPreference],
  );

  /**
   * Hide all accounts
   */
  const hideAllAccounts = useCallback(async () => {
    const newPreferences = new Map(preferences);
    const newVisibility: AccountVisibilityState = {};

    newPreferences.forEach((pref, accountId) => {
      newPreferences.set(accountId, {
        ...pref,
        isVisible: false,
        lastModified: new Date().toISOString(),
      });
      newVisibility[accountId] = false;
    });

    setPreferences(newPreferences);
    setVisibilityState(newVisibility);
    await savePreferences(newPreferences);
  }, [preferences, savePreferences]);

  /**
   * Show all accounts
   */
  const showAllAccounts = useCallback(async () => {
    const newPreferences = new Map(preferences);
    const newVisibility: AccountVisibilityState = {};

    newPreferences.forEach((pref, accountId) => {
      newPreferences.set(accountId, {
        ...pref,
        isVisible: true,
        lastModified: new Date().toISOString(),
      });
      newVisibility[accountId] = true;
    });

    setPreferences(newPreferences);
    setVisibilityState(newVisibility);
    await savePreferences(newPreferences);
  }, [preferences, savePreferences]);

  /**
   * Reset all preferences
   */
  const resetPreferences = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setPreferences(new Map());
      setVisibilityState({});
      showToast('success', 'Account preferences reset');
    } catch (error: any) {
      console.error('Error resetting preferences:', error);
      showToast('error', 'Failed to reset preferences');
    }
  }, [showToast]);

  // Load preferences on mount
  useEffect(() => {
    loadPreferences();
  }, [loadPreferences]);

  return {
    preferences,
    visibilityState,
    isLoading,
    isAccountVisible,
    toggleAccountVisibility,
    setAccountPreference,
    getAccountPreference,
    hideAccount,
    showAccount,
    hideAllAccounts,
    showAllAccounts,
    resetPreferences,
  };
};

export default useAccountPreferences;


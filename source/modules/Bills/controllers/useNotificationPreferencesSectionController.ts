import React, {useState, useCallback} from 'react';

export const useNotificationPreferencesSectionController = () => {
  const [notificationPreferences, setNotificationPreferences] = useState({
    email: true,
    push: true,
    sms: false,
  });

  const handlePreferenceChange = useCallback((key: string, value: boolean) => {
    setNotificationPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  return {
    notificationPreferences,
    handlePreferenceChange,
  };
};

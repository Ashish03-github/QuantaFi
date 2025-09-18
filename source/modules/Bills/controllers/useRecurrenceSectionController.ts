import React, {useState, useCallback} from 'react';

export const useRecurrenceSectionController = () => {
  const [selectedRecurrence, setSelectedRecurrence] = useState<string>('');

  const handleRecurrenceSelect = useCallback((recurrence: string) => {
    setSelectedRecurrence(recurrence);
  }, []);

  const recurrenceOptions = [
    {label: 'None', value: ''},
    {label: 'Daily', value: 'daily'},
    {label: 'Weekly', value: 'weekly'},
    {label: 'Monthly', value: 'monthly'},
    {label: 'Yearly', value: 'yearly'},
  ];

  return {
    selectedRecurrence,
    handleRecurrenceSelect,
    recurrenceOptions,
  };
};

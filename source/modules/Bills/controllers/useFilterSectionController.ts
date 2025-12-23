import React, {useState, useEffect, useCallback} from 'react';
import {IBillsControllerFilterState} from './useBillsController';
import {BillCategories} from './useAddBillsController';

type BottomSheetType =
  | ''
  | 'selectStartDate'
  | 'selectEndDate'
  | 'addEdit'
  | 'calendar';

interface UseFilterSectionControllerProps {
  dropDownCategories: BillCategories[];
  filterState: IBillsControllerFilterState;
  setFilterState: (value: React.SetStateAction<IBillsControllerFilterState>) => void;
  setCurrentBottomSheet: (value: React.SetStateAction<BottomSheetType>) => void;
  selectedTab: 'Upcoming Bills' | 'Past Bills';
}

// Utility function to safely format dates
const safeFormatDate = React.useCallback((date: Date | string | null | undefined): string => {
  try {
    if (!date) return '';
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return '';
    return dateObj.toISOString().split('T')[0]; // YYYY-MM-DD format
  } catch (error) {
    console.error('safeFormatDate error:', error);
    return '';
  }
}, []);

export const useFilterSectionController = ({
  dropDownCategories,
  filterState,
  setFilterState,
  setCurrentBottomSheet,
  selectedTab,
}: UseFilterSectionControllerProps) => {
  const [filterText, setFilterText] = useState('Filter By');
  const [isSortingVisible, setIsSortingVisible] = useState(false);

  const initialFilterState: IBillsControllerFilterState = React.useMemo(() => ({
    startDate: '',
    endDate: '',
    status: '',
    category: '',
    recurrence: '',
    sortOrder: '',
  }), []);

  useEffect(() => {
    let hasFilter = false;
    Object.keys(filterState).forEach(key => {
      if (filterState[key as keyof IBillsControllerFilterState]) {
        hasFilter = true;
      }
    });
    if (hasFilter) {
      setFilterText('Clear Filter');
    } else {
      setFilterText('Filter By');
    }
  }, [filterState]);

  const handleSortToggle = useCallback(() => {
    setIsSortingVisible(prev => !prev);
  }, []);

  const handleSortOrderChange = useCallback((order: 'asc' | 'desc') => {
    setFilterState((prev: IBillsControllerFilterState) => ({
      ...prev,
      sortOrder: prev.sortOrder === order ? '' : order,
    }));
    setIsSortingVisible(false);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilterState(initialFilterState);
  }, [initialFilterState]);

  const handleStatusChange = useCallback((item: {value: string}) => {
    setFilterState((preVal: IBillsControllerFilterState) => ({
      ...preVal,
      status: preVal.status === item.value ? '' : item.value,
    }));
  }, []);

  const handleCategoryChange = useCallback((item: {value: string}) => {
    setFilterState((preVal: IBillsControllerFilterState) => ({
      ...preVal,
      category: preVal.category === item.value ? '' : item.value,
    }));
  }, []);

  const handleDateFocus = useCallback((type: 'selectStartDate' | 'selectEndDate') => {
    setCurrentBottomSheet(type);
  }, [setCurrentBottomSheet]);

  // Date selection handlers with proper validation and error handling
  const handleStartDateSelect = useCallback((date: Date | string) => {
    try {
      if (!date) {
        console.warn('handleStartDateSelect: Invalid date provided');
        return;
      }

      const newStartDate = new Date(date);
      if (isNaN(newStartDate.getTime())) {
        console.error('handleStartDateSelect: Invalid date format', date);
        return;
      }

      setFilterState((prev: IBillsControllerFilterState) => {
        try {
          const currentEndDate = prev.endDate ? new Date(prev.endDate) : null;

          // Reset endDate if it's before the new startDate or if endDate is invalid
          const shouldResetEndDate = currentEndDate && !isNaN(currentEndDate.getTime()) && newStartDate > currentEndDate;

          return {
            ...prev,
            startDate: date,
            endDate: shouldResetEndDate ? '' : prev.endDate,
          };
        } catch (error) {
          console.error('Error in handleStartDateSelect setState:', error);
          return {
            ...prev,
            startDate: date,
            endDate: '', // Reset end date on error
          };
        }
      });
    } catch (error) {
      console.error('Error in handleStartDateSelect:', error);
    }
  }, []);

  const handleEndDateSelect = useCallback((date: Date | string) => {
    try {
      if (!date) {
        console.warn('handleEndDateSelect: Invalid date provided');
        return;
      }

      const newEndDate = new Date(date);
      if (isNaN(newEndDate.getTime())) {
        console.error('handleEndDateSelect: Invalid date format', date);
        return;
      }

      setFilterState((prev: IBillsControllerFilterState) => ({
        ...prev,
        endDate: date,
      }));
    } catch (error) {
      console.error('Error in handleEndDateSelect:', error);
    }
  }, []);

  // Get date constraints based on selected tab with error handling
  const getDateConstraints = useCallback(() => {
    try {
      const today = new Date();
      if (isNaN(today.getTime())) {
        console.error('getDateConstraints: Invalid today date');
        return {
          minDate: undefined,
          maxDate: undefined,
          minEndDate: undefined,
        };
      }

      let startDate = null;
      if (filterState.startDate) {
        try {
          startDate = new Date(filterState.startDate);
          if (isNaN(startDate.getTime())) {
            console.warn('getDateConstraints: Invalid startDate format', filterState.startDate);
            startDate = null;
          }
        } catch (error) {
          console.error('getDateConstraints: Error parsing startDate', error);
          startDate = null;
        }
      }

      if (selectedTab === 'Upcoming Bills') {
        return {
          minDate: today, // Can't select past dates for upcoming bills
          maxDate: undefined, // No upper limit for future dates
          minEndDate: startDate || today, // End date must be after start date or today
        };
      } else {
        // Past Bills
        return {
          minDate: undefined, // Can select any past date
          maxDate: today, // Can't select future dates for past bills
          minEndDate: startDate, // End date must be after start date
        };
      }
    } catch (error) {
      console.error('Error in getDateConstraints:', error);
      return {
        minDate: undefined,
        maxDate: undefined,
        minEndDate: undefined,
      };
    }
  }, [selectedTab, filterState.startDate]);

  const getStartDateConstraints = useCallback(() => {
    try {
      const constraints = getDateConstraints();
      return {
        minDate: constraints?.minDate || undefined,
        maxDate: constraints?.maxDate || undefined,
      };
    } catch (error) {
      console.error('Error in getStartDateConstraints:', error);
      return {
        minDate: undefined,
        maxDate: undefined,
      };
    }
  }, [getDateConstraints]);

  const getEndDateConstraints = useCallback(() => {
    try {
      const constraints = getDateConstraints();
      return {
        minDate: constraints?.minEndDate || undefined,
        maxDate: constraints?.maxDate || undefined,
      };
    } catch (error) {
      console.error('Error in getEndDateConstraints:', error);
      return {
        minDate: undefined,
        maxDate: undefined,
      };
    }
  }, [getDateConstraints]);

  return {
    // State
    filterText,
    isSortingVisible,
    setIsSortingVisible,
    initialFilterState,
    
    // Actions
    handleSortToggle,
    handleSortOrderChange,
    handleClearFilters,
    handleStatusChange,
    handleCategoryChange,
    handleDateFocus,
    handleStartDateSelect,
    handleEndDateSelect,
    getStartDateConstraints,
    getEndDateConstraints,
    
    // Utility functions
    safeFormatDate,
  };
};

/**
 * Hook for fetching bills calendar data
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import { billCalendarApi } from '../../../services/api';
import { CalendarBill } from '../../../services/api/types';

interface DailyBreakdown {
  date: string;
  dayOfWeek?: string;
  bills: CalendarBill[];
  totalAmount: number;
}

interface MonthlyCalendarData {
  month: string;
  year: number;
  bills: CalendarBill[];
  summary: {
    totalDue: number;
    totalPaid: number;
    totalPending: number;
    billCount: number;
  };
  dailyBreakdown: DailyBreakdown[];
}

interface WeeklyCalendarData {
  weekStart: string;
  weekEnd: string;
  bills: CalendarBill[];
  dailyBreakdown: DailyBreakdown[];
}

interface TimelineData {
  timeline: Array<{
    date: string;
    bills: CalendarBill[];
    cumulativeAmount: number;
  }>;
  upcomingTotal: number;
  nextDueDate: string;
}

type CalendarView = 'monthly' | 'weekly' | 'timeline';

const useGetBillsForCalendar = (
  view: CalendarView = 'monthly',
  params?: {
    month?: number;
    year?: number;
    weekStart?: string;
    days?: number;
    includeRecurring?: boolean;
    status?: 'pending' | 'paid' | 'overdue' | 'all';
  },
  autoFetch = true,
) => {
  const [monthlyData, setMonthlyData] = useState<MonthlyCalendarData | null>(null);
  const [weeklyData, setWeeklyData] = useState<WeeklyCalendarData | null>(null);
  const [timelineData, setTimelineData] = useState<TimelineData | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchMonthlyCalendar = useCallback(async (month: number, year: number, includeRecurring?: boolean) => {
    setLoading(true);
    try {
      const result = await billCalendarApi.getMonthlyCalendar({ month, year, includeRecurring });

      if (result.success && result.data?.success && result.data.data) {
        setMonthlyData(result.data.data);
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to fetch monthly calendar');
        setMonthlyData(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const fetchWeeklyCalendar = useCallback(async (weekStart?: string, includeRecurring?: boolean) => {
    setLoading(true);
    try {
      const result = await billCalendarApi.getWeeklyCalendar({ weekStart, includeRecurring });

      if (result.success && result.data?.success && result.data.data) {
        setWeeklyData(result.data.data);
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to fetch weekly calendar');
        setWeeklyData(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const fetchTimeline = useCallback(async (
    days?: number,
    includeRecurring?: boolean,
    status?: 'pending' | 'paid' | 'overdue' | 'all',
  ) => {
    setLoading(true);
    try {
      const result = await billCalendarApi.getTimeline({ days, includeRecurring, status });

      if (result.success && result.data?.success && result.data.data) {
        setTimelineData(result.data.data);
        return result.data.data;
      } else {
        showToast('error', result.error || 'Failed to fetch timeline');
        setTimelineData(null);
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const refetch = useCallback(async () => {
    const now = new Date();
    const month = params?.month || (now.getMonth() + 1);
    const year = params?.year || now.getFullYear();

    switch (view) {
      case 'monthly':
        return fetchMonthlyCalendar(month, year, params?.includeRecurring);
      case 'weekly':
        return fetchWeeklyCalendar(params?.weekStart, params?.includeRecurring);
      case 'timeline':
        return fetchTimeline(params?.days, params?.includeRecurring, params?.status);
      default:
        return null;
    }
  }, [view, params, fetchMonthlyCalendar, fetchWeeklyCalendar, fetchTimeline]);

  useFocusEffect(
    useCallback(() => {
      if (autoFetch) {
        refetch();
      }
    }, [autoFetch, refetch]),
  );

  return {
    monthlyData,
    weeklyData,
    timelineData,
    loading,
    refetch,
    fetchMonthlyCalendar,
    fetchWeeklyCalendar,
    fetchTimeline,
  };
};

export default useGetBillsForCalendar;

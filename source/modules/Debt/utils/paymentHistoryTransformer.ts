import { CombinedData, LineDataset, LineValue } from 'react-native-charts-wrapper';
import { processColor } from 'react-native';
import { PaymentSchedule } from '../types';

export interface TransformedPaymentData {
  combinedData: CombinedData;
  labels: string[];
  monthlyData: Array<{
    month: string;
    principal: number;
    interest: number;
    total: number;
    remainingBalance: number;
  }>;
}

export type TimeRange = '3months' | '6months' | '12months' | '2years' | '5years';
const parseCurrency = (value: string): number => {
  if (!value) return 0;
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ''));
  return isNaN(numeric) ? 0 : numeric;
};
const getMonthAbbr = (month: string): string => {
  const date = new Date(month);
  if (!isNaN(date.getTime())) {
    return date.toLocaleString('default', { month: 'short' });
  }

  const monthMap: { [key: string]: string } = {
    January: 'Jan',
    February: 'Feb',
    March: 'Mar',
    April: 'Apr',
    May: 'May',
    June: 'Jun',
    July: 'Jul',
    August: 'Aug',
    September: 'Sep',
    October: 'Oct',
    November: 'Nov',
    December: 'Dec',
  };
  return monthMap[month] || month.substring(0, 3);
};

export const filterByTimeRange = (
  schedules: PaymentSchedule[],
  timeRange: TimeRange,
): PaymentSchedule[] => {
  if (!schedules || schedules.length === 0) return [];

  const now = new Date();
  const cutoffDate = new Date();

  switch (timeRange) {
    case '3months':
      cutoffDate.setMonth(now.getMonth() - 3);
      break;
    case '6months':
      cutoffDate.setMonth(now.getMonth() - 6);
      break;
    case '12months':
      cutoffDate.setMonth(now.getMonth() - 12);
      break;
    case '2years':
      cutoffDate.setFullYear(now.getFullYear() - 2);
      break;
    case '5years':
      cutoffDate.setFullYear(now.getFullYear() - 5);
      break;
    default:
      cutoffDate.setMonth(now.getMonth() - 12);
  }

  return schedules.filter(schedule => {
    // Parse month string to date - handle various formats
    let scheduleDate: Date;
    try {
      scheduleDate = new Date(schedule.month);
      // If parsing fails or results in invalid date, try alternative parsing
      if (isNaN(scheduleDate.getTime())) {
        // Try parsing as "Month Year" format
        const parts = schedule.month.split(' ');
        if (parts.length >= 2) {
          scheduleDate = new Date(schedule.month);
        } else {
          return false; // Skip if we can't parse
        }
      }
    } catch {
      return false; // Skip if parsing fails
    }
    return scheduleDate >= cutoffDate && scheduleDate <= now;
  });
};

const aggregateByMonth = (
  schedules: PaymentSchedule[],
): Map<string, { principal: number; interest: number; total: number; remainingBalance: number }> => {
  const monthlyMap = new Map<
    string,
    { principal: number; interest: number; total: number; remainingBalance: number }
  >();

  schedules.forEach(schedule => {
    const monthKey = schedule.month;
    const principal = parseCurrency(schedule.principal);
    const interest = parseCurrency(schedule.interest);
    const total = principal + interest;

    if (monthlyMap.has(monthKey)) {
      const existing = monthlyMap.get(monthKey)!;
      existing.principal += principal;
      existing.interest += interest;
      existing.total += total;
      existing.remainingBalance = schedule.remainingBalance;
    } else {
      monthlyMap.set(monthKey, {
        principal,
        interest,
        total,
        remainingBalance: schedule.remainingBalance,
      });
    }
  });

  return monthlyMap;
};

export const transformPaymentHistoryData = (
  schedules: PaymentSchedule[],
  timeRange: TimeRange = '12months',
): TransformedPaymentData => {
  const filteredSchedules = filterByTimeRange(schedules, timeRange);

  if (filteredSchedules.length === 0) {
    return {
      combinedData: {
        lineData: {
          dataSets: [],
        },
      },
      labels: [],
      monthlyData: [],
    };
  }

  const monthlyMap = aggregateByMonth(filteredSchedules);

  const sortedMonths = Array.from(monthlyMap.keys()).sort((a, b) => {
    return new Date(a).getTime() - new Date(b).getTime();
  });

  const principalValues: LineValue[] = [];
  const interestValues: LineValue[] = [];
  const totalValues: LineValue[] = [];
  const labels: string[] = [];
  const monthlyData: Array<{
    month: string;
    principal: number;
    interest: number;
    total: number;
    remainingBalance: number;
  }> = [];

  sortedMonths.forEach(month => {
    const data = monthlyMap.get(month)!;
    let monthAbbr: string;
    try {
      const date = new Date(month);
      if (!isNaN(date.getTime())) {
        monthAbbr = date.toLocaleString('default', { month: 'short' });
      } else {
        monthAbbr = getMonthAbbr(month);
      }
    } catch {
      monthAbbr = getMonthAbbr(month);
    }

    labels.push(monthAbbr);
    principalValues.push({ y: data.principal });
    interestValues.push({ y: data.interest });
    totalValues.push({ y: data.total });

    monthlyData.push({
      month: monthAbbr,
      principal: data.principal,
      interest: data.interest,
      total: data.total,
      remainingBalance: data.remainingBalance,
    });
  });

  const principalDataset: LineDataset = {
    values: principalValues,
    label: 'Principal',
    config: {
      color: processColor('#3B9199'),
      circleColor: processColor('#3B9199'),
      circleRadius: 0,
      lineWidth: 2,
      drawValues: false,
      drawCircles: false,
      drawCubicIntensity: 0.2,
      mode: 'CUBIC_BEZIER',
      drawFilled: true,
      fillColor: processColor('#3B9199'),
      fillAlpha: 180,
    },
  };

  const interestValuesStacked: LineValue[] = principalValues.map((principal, index) => ({
    y: principal.y + interestValues[index].y,
  }));

  const interestDataset: LineDataset = {
    values: interestValuesStacked,
    label: 'Interest',
    config: {
      color: processColor('#88E1FA'),
      circleColor: processColor('#88E1FA'),
      circleRadius: 0,
      lineWidth: 2,
      drawValues: false,
      drawCircles: false,
      drawCubicIntensity: 0.2,
      mode: 'CUBIC_BEZIER',
      drawFilled: true,
      fillColor: processColor('#88E1FA'),
      fillAlpha: 180,
    },
  };

  const totalLineDataset: LineDataset = {
    values: interestValuesStacked,
    label: 'Total Payment',
    config: {
      color: processColor('#88E1FA'),
      circleColor: processColor('#88E1FA'),
      circleRadius: 5,
      lineWidth: 2.5,
      drawValues: false,
      drawCircles: true,
      drawCircleHole: false,
      drawCubicIntensity: 0.2,
      mode: 'CUBIC_BEZIER',
      drawFilled: false,
      highlightColor: processColor('#88E1FA'),
      highlightLineWidth: 2,
    },
  };

  const combinedData: CombinedData = {
    lineData: {
      dataSets: [principalDataset, interestDataset, totalLineDataset],
    },
  };

  return {
    combinedData,
    labels,
    monthlyData,
  };
};


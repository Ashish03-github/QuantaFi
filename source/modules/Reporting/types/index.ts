// Reporting Module Types
// This file contains all type definitions specific to the Reporting module

export interface BudgetTrendResponse {
  success: boolean;
  message: string;
  xAxisData: string[];
  datasets: BudgetDataset[];
}

export interface BudgetDataset {
  config: {
    borderColor: string;
    backgroundColor: string;
  };
  label: string;
  values: Array<{
    date: string;
    amount: number;
  }>;
}

export interface CategoryExpenseResponse {
  success: boolean;
  message: string;
  category: string;
  data: CategoryExpense[];
}

export interface CategoryExpense {
  date: string;
  actual: number;
  projected: number;
}

export interface MonthlySummary {
  month: string;
  savings: string; // e.g. "$0.00"
  remainingBudget: string; // e.g. "$-3332.00"
}

export interface ReportingSummaryResponse {
  success: boolean;
  message: string;
  summary: MonthlySummary[];
}

export interface IDropdownData {
  label: string;
  value: string;
}

export interface SummaryTableItem {
  index: string;
  item: MonthlySummary;
}

export interface ReportingChartConfig {
  mode: 'CUBIC_BEZIER';
  drawValues: boolean;
  lineWidth: number;
  drawCircles: boolean;
  circleColor: any;
  drawCircleHole: boolean;
  circleRadius: number;
  highlightColor: any;
  color: any;
  valueTextSize: number;
}

export interface ReportingDateRange {
  start: string;
  end: string;
}

export interface ReportingDuration {
  label: string;
  value: string;
}

// Component Types
export interface ChartProps {
  testID?: string;
  xAxisData: string[];
  actualVsProjectedExpenseChartData?: CategoryExpenseResponse;
}

export interface ActualVsProjectedExpensesChartSkeletonProps {
  testID?: string;
}
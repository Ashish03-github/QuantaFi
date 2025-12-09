// Debt Module Types

export interface Debt {
  _id: string;
  name: string;
  initialAmount: number;
  interestRate: number;
  minimumPayment: number;
  dueDate: string;
  type: string;
  daysBefore: string;
  createdAt: string;
  updatedAt?: string;
  status?: string;
  user?: string;
  timeOfDay?: string;
  __v: number;
}

export interface DebtsByIdResponse {
  success: boolean;
  message: string;
  strategy: string;
  debt: Debt;
}

export interface DebtsResponse {
  success: boolean;
  message: string;
  warning?: string;
  strategy: string;
  debts: Debt[];
}

export interface DebtMethod {
  totalInterestPaid: string;
  estimatedTimeToDebtFree?: string;
  totalInterestSaved?: string;
}

export interface DebtSummary {
  totalRemainingDebt: string;
  estimatedDebtFreeTime: string;
  totalInterestSaved: string;
  methods: {
    snowball: DebtMethod;
    avalanche: DebtMethod;
  };
}

export interface DebtSummaryResponse {
  success: boolean;
  message: string;
  summary: DebtSummary;
}

export interface DebtComparisonResponse {
  success: boolean;
  message: string;
  totalRemainingDebt: string;
  snowballMethod: DebtMethodInfo;
  avalancheMethod: DebtMethodInfo;
}

export interface DebtMethodInfo {
  totalInterestPaid: string;
  estimatedTimeToDebtFree: string;
  totalInterestSaved: string;
}

export interface PaymentSchedule {
  debtName: string;
  month: string;
  paymentAmount: number;
  principal: string;
  interest: string;
  remainingBalance: number;
}

export interface PaymentScheduleResponse {
  success: boolean;
  message: string;
  schedule: PaymentSchedule[];
}

export interface DebtProgressDataset {
  label: string;
  data: number[];
  datasets: Dataset[];
  borderColor: string;
  backgroundColor: string;
  tension: number;
}

export interface DebtProgressResponse {
  success: boolean;
  message: string;
  labels: string[];
  xAxisData: string[];
  datasets: {
    config: { circleColor: string; color: string };
    label: string;
    values?: Array<number | any>;
  }[];
}

export interface DebtRepaymentMethod {
  totalInterestPaid: string; // e.g., "$41282.97"
}

export interface DebtStatus {
  totalRemainingDebt: string;
  estimatedDebtFreeTime: string;
  methods: {
    snowball: DebtRepaymentMethod;
    avalanche: DebtRepaymentMethod;
  };
  totalInterestSaved: string;
}

export interface DebtStatusResponse {
  success: boolean;
  message: string;
  summary: DebtStatus;
}

// Form types
export interface DebtFormData {
  _id?: string;
  name: string;
  initialAmount: string;
  interestRate: string;
  minimumPayment: string;
  dueDate: string;
  type: string;
  daysBefore: string;
}

export interface DebtPayload {
  name: string;
  initialAmount: string;
  interestRate: string;
  minimumPayment: string;
  dueDate: string;
  type: string;
  daysBefore: string;
}

// Component prop types
export interface IfilterState {
  startDate: string;
  endDate: string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '';
}

export interface LoaderProps {
  loading: boolean;
  skeletonStyle?: any;
  cardHeight?: number;
  children: React.ReactNode;
  card?: number;
}

// Hook return types
export interface UseDebtControllerReturn {
  // Data
  activeDebt: Debt[];
  debtChartData?: DebtProgressResponse;
  debtComparison?: DebtComparisonResponse;
  paymentSchedule?: PaymentScheduleResponse;
  debtStatus?: DebtStatusResponse;

  // Loading states
  isActiveDebtLoading: boolean;
  isDebtChartDataLoading: boolean;
  isDebtComparisonLoading: boolean;
  isPaymentScheduleLoading: boolean;
  isDebtStatusLoading: boolean;
  updatePaymentStatusLoading: boolean;
  isSavingDebt: boolean;

  // Actions
  getActiveDebts: () => void;
  getDebtChartData: () => void;
  getDebtComparison: () => void;
  getPaymentSchedule: () => void;
  getDebtStatus: () => void;
  updateDebtPaymentStatus: (debt: Debt) => void;
  saveDebt: (debtData: DebtPayload) => void;
  refreshAllDebtData: () => void;
}

// Dataset types for charts
export interface DatasetConfig {
  color: string;
  circleColor: string;
}

export interface DatasetValue {
  date: string;
  amount: number;
}

export interface Dataset {
  config: DatasetConfig;
  label: string;
  values: DatasetValue[];
}

// Milestone Types
export type MilestoneType =
  | 'payment_count'
  | 'balance_threshold'
  | 'date_based'
  | 'custom_amount';

export interface Milestone {
  _id: string;
  debtId: string;
  name: string;
  type: MilestoneType;
  targetValue: number;
  currentValue: number;
  progress: number;
  isCompleted: boolean;
  completedAt?: string;
  targetDate?: string;
  createdAt: string;
  updatedAt?: string;
  __v?: number;
}

export interface MilestonePayload {
  debtId: string;
  name: string;
  type: MilestoneType;
  targetValue: number;
  targetDate?: string;
}

export interface MilestoneResponse {
  success: boolean;
  message: string;
  milestone: Milestone;
}

export interface MilestonesResponse {
  success: boolean;
  message: string;
  milestones: Milestone[];
}
export interface PayoffSimulatorResult {
  payoffDate: string;
  totalInterest: number;
  monthsToPayoff: number;
  totalPaid: number;
}

export interface PayoffComparison {
  current: PayoffSimulatorResult;
  optimized: PayoffSimulatorResult;
  interestSaved: number;
}

export interface PaymentMonth {
  month: number;
  balance: number;
  interest: number;
  principal: number;
  payment: number;
}

export interface PayoffCalculatorParams {
  principal: number;
  interestRate: number;
  monthlyPayment: number;
  startDate: Date;
}


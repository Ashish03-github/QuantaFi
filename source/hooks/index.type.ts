import {CombinedData, LineValue} from 'react-native-charts-wrapper';

export interface dropDownProps {
  label: string;
  value: string;
}
export interface IRegisterAccountReq {
  email: string;
  password: string;
}
export interface IRegisterAccountRes {
  success: boolean;
  message: string;
  otp: string;
}
export interface IForgotPasswordReq {
  email?: string;
}
export interface IVerifyCodeReq {
  email?: string;
  otp: string;
}
export interface IResetPasswordReq {
  email: string;
  newPassword: string;
}

export interface IForgotPasswordRes {
  data: boolean | {otp_code: number};
  otp: string;
  message: string;
  success: boolean;
}
export interface ISaveProfileReq {
  firstName?: string;
  lastName?: string;
  dob?: string;
  phoneNumber?: string;
  password?: string;
}
export interface ICategory {
  _id?: string;
  name: string;
  actualSpent: number;
  budgetedAmount: number;
}
export interface ISaveBudgetReq {
  period: string;
  month: string;
  year: number;
  totalBudget?: number;
  categories?: ICategory[];
}
export interface ISaveBudgetRes {
  budget: {
    createdAt: string;
    endDate: string;
    period: string;
    startDate: string;
    totalBudget: number;
    totalSpent: number;
    userId: string;
    __v: number;
    _id: string;
    categories: ICategory[];
  };
  success: boolean;
  message: string;
}
export interface ICategoriesRes {
  categories: string[];
  success: boolean;
  message: string;
}

export interface IPaymentCategoriesRes {
  success: boolean;
  paymentMethods: string[];
  message: string;
}

export interface IBillDetails {
  name: string;
  amount: string | number;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: any;
  notes: string;
  status: string;
  daysBefore: string;
  timeOfDay: string;
  type: string;
}
export interface ISaveBillRes {
  success: boolean;
  message: string;
  warning?:string;
  bill: {
    user: string;
    name: string;
    amount: string;
    dueDate: string;
    recurrence: string;
    category: string;
    paymentMethod: string;
    notes: string;
    status: string;
    _id: string;
    createdAt: string;
    __v: 0;
  };
}
export interface ITableData {
  loading: boolean;
  tableHead: string[];
  widthArr: number[];
  tableData: (string | number)[][];
}
export interface IBudgetSummartTableRes {
  data: {budget: 0; month: 'Mar 2024'; savings: 0; spent: 0}[];
  success: boolean;
  message: string;
}
export interface IBudgetChartDataRes {
  success: boolean;
  message: string;
  xAxisData: string[];
  datasets: {
    config: {circleColor: string; color: string};
    label: string;
    values?: Array<number | LineValue>;
  }[];
}

export interface IDeleteBudgetResponse {
  success: boolean;
  message: string;
  budget: IDeleteBudget;
}

export interface IDeleteBudget {
  _id: string;
  userId: string;
  period: 'Monthly' | 'Yearly' | string;
  startDate: string;
  endDate: string;
  totalBudget: number;
  totalSpent: number;
  categories: ICategory[];
  createdAt: string;
  __v: number;
}
export interface IChartDataRes {
  success: boolean;
  message: string;
  xAxisData: string[];
  data: {
    barData: {
      dataSets: {
        values: number[];
        label: string;
        config: {
          color: string;
          highlightColor: string;
        };
      }[];
    };
    lineData: {
      dataSets: {
        values: number[];
        label: string;
        config: {
          color: string;
          circleColor: string;
        };
      }[];
    };
  };
}
export interface IExpense {
  amount: number;
  category: string;
  date: string;
  isCustomCategory: boolean;
  source: string;
  userId: string;
  __v: number;
  _id: string;
}
export interface IGetExpensesRes {
  categories: {amount: number; category: string}[];
  expenses: IExpense[];
  period: string;
  message: string;
  success: boolean;
  totalExpenses: number;
}
export interface ISaveExpensesReq {
  category: string;
  amount: string;
  date: string;
}

export interface HExpense {
  _id: string;
  userId: string;
  amount: number;
  category: string;
  date: string;
  isCustomCategory: boolean;
  source: string;
  linkedId?: string; // Optional since "Groceries" doesn't have it
  __v: number;
  monthYear: string;
}

export interface IFilteredExpensesResponse {
  success: boolean;
  message: string;
  startDate: string;
  endDate: string;
  totalExpenses: number;
  expenses: HExpense[];
}

// const data = {
//   success: true,
//   message: 'Expenses vs Budget data retrieved successfully.',
//   xAxisData: ['Aug 24', 'Aug 24', 'Aug 24', 'Aug 24', 'Aug 24'],
//   datasets: [
//     {
//       values: [{y: 400}, {y: 410}, {y: 380}, {y: 400}, {y: 400}],
//       label: 'Budget',
//       config: {
//         color: '#88E1FA',
//         circleColor: '#88E1FA',
//       },
//     },
//     {
//       values: [{y: 300}, {y: 230}, {y: 360}, {y: 310}, {y: 100}],
//       label: 'Expenses',
//       config: {
//         color: '#4ED28B',
//         circleColor: '#4ED28B',
//       },
//     },
//   ],
// };

export interface IBills {
  _id: string;
  user?: string;
  name: string;
  amount?: any;
  dueDate: string;
  recurrence?: string;
  category?: string;
  paymentMethod?: string;
  notes?: string;
  status?: string;
  createdAt?: string;
  daysBefore?: string;
  timeOfDay?: string;
  type?: string;
  __v?: number;
}

export interface IAllBillsRes {
  success: boolean;
  message: string;
  totalBills: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  sortBy: string;
  order: 'asc' | 'desc';
  upcomingBills: IBills[];
}

export interface IPastBill {
  _id: string;
  user: string;
  name: string;
  amount: number;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: string;
  notes: string;
  status: string;
  createdAt: string;
  __v: number;
}

export interface IPastBillsRes {
  success: boolean;
  count: number;
  message: string;
  pastBills: IBills[];
}

// Saving Screen Props
export interface IActiveGoals {
  values: {
    _id?: string;
    name?: string;
    targetAmount: string;
    currentAmount: string;
    percentage: string;
    category: string;
    targetMonth?: string;
    targetYear?: string;
  };
  errors: {
    _id?: string;
    name?: string;
    targetAmount?: string;
    currentAmount?: string;
    percentage?: string;
    category?: string;
    targetMonth?: string;
    targetYear?: string;
  };
}

export interface IActiveGoalsRes {
  success: boolean;
  message: string;
  goals: IActiveGoals[];
}

export interface ISaveGoalsRes {
  success: boolean;
  message: string;
  goal: {
    userId: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    targetDate: string; // ISO date string
    category: string;
    status: 'in-progress' | 'completed' | 'paused';
    paymentFrequency: 'Monthly' | 'Weekly' | 'Bi-Weekly' | 'One-Time';
    _id: string;
    milestones: any[]; // If you have a structure for milestones, you can replace `any`
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    __v: number;
  };
}

// Debt Management
export interface Debt {
  _id: string;
  name: string;
  initialAmount: number;
  interestRate: number;
  minimumPayment: number;
  status: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  user: string;
  timeOfDay:string;
  daysBefore:string;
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
  warning?:string
  strategy: string;
  debt: Debt[];
}

export interface DebtMethod {
  totalInterestPaid: string;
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
  interest: string;
  month: string;
  principal: string;
}

export interface PaymentScheduleResponse {
  success: boolean;
  message: string;
  schedule: PaymentSchedule[];
}

interface DatasetConfig {
  color: string;
  circleColor: string;
}

interface DatasetValue {
  date: string;
  amount: number;
}

interface Dataset {
  config: DatasetConfig;
  label: string;
  values: DatasetValue[];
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
  // datasets: Dataset[];
  datasets: {
    config: {circleColor: string; color: string};
    label: string;
    values?: Array<number | LineValue>;
  }[];
}

// Profile
export interface UserProfileResponse {
  message: string;
  success: boolean;
  userProfile: UserProfile;
}

export interface UserProfile {
  _id: string;
  createdAt: string; // ISO date string
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  password: string;
  notificationMethods: string[];
}
export interface IUser {
  _id: string;
  email: string;
  notificationMethods: string[];
  firstName: string;
  lastName: string;
}

export interface INotificationPreferenceResponse {
  success: boolean;
  message: string;
  user: IUser;
}

// Reporting
export interface BudgetTrendResponse {
  success: boolean;
  message: string;
  xAxisData: string[];
  datasets: BudgetDataset[];
}

export interface BudgetDataset {
  label: string;
  values: number[];
  config: BudgetDatasetConfig;
}

export interface BudgetDatasetConfig {
  borderColor?: string;
  backgroundColor?: string;
  fill?: boolean;
  tension?: number;
  pointRadius?: number;
  pointHoverRadius?: number;
  [key: string]: any; // optional catch-all for any other config keys
}

export interface ExpenseDataItem {
  month: string;
  budgeted: number;
  spent: number;
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string;
  borderColor?: string;
  fill?: boolean;
  [key: string]: any; // To allow other chart.js dataset props
}

export interface ChartConfig {
  datasets: ChartDataset[];
  xAxisData: string[];
}

// export interface CategoryExpenseResponse {
//   category: string;
//   chartConfig: ChartConfig;
//   message: string;
//   success: boolean;
//   data: ExpenseDataItem[];
// }

export interface CategoryExpense {
  value: number;
  frontColor: string;
  spacing?: number;
  label?: string;
}

export interface CategoryExpenseResponse {
  success: boolean;
  message: string;
  category: string;
  data: CategoryExpense[];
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

export interface ExpenseCategoriesResponse {
  success: boolean;
  message: string;
  categories: string[];
}

// Dashboard Screen

export interface Last12MonthSavingsData {
  month: string;
  budget: number;
  spent: number;
  savings: number;
}

export interface Last12MonthSavingsResponse {
  success: boolean;
  message: string;
  data: Last12MonthSavingsData[];
}

export interface MonthlyBudgetData {
  month: string;
  totalBudget: number;
  totalExpenses: number;
}

export interface MonthlyBudgetResponse {
  success: boolean;
  data: MonthlyBudgetData[];
}

export interface RecentExpense {
  _id: string;
  userId: string;
  amount: number;
  category: string;
  date: string; // ISO string format
  isCustomCategory: boolean;
  source: string;
  __v: number;
}

export interface RecentExpensesResponse {
  success: boolean;
  message: string;
  expenses: RecentExpense[];
}

export interface NextUpcomingBill {
  _id: string;
  user: string;
  name: string;
  amount: number;
  dueDate: string; // ISO string format
  recurrence: string;
  category: string;
  paymentMethod: string;
  notes: string;
  status: string;
  createdAt: string;
  __v: number;
}

export interface NextUpcomingBillResponse {
  success: boolean;
  message: string;
  count: number;
  upcomingBills: NextUpcomingBill[];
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

export interface CategoryExpenditure {
  category: string;
  categoryId: string;
  budgeted: number;
  totalSpent: number;
  ids: string[];
}

export interface CategoryExpenditureResponse {
  success: boolean;
  message: string;
  data: CategoryExpenditure[];
}

// Notifications

export interface Notification {
  _id: string;
  userId: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
  __v: number;
}

export interface NotificationGroup {
  date: string;
  notifications: Notification[];
}

export interface NotificationsResponse {
  success: boolean;
  currentPage: number;
  totalPages: number;
  totalNotifications: number;
  data: NotificationGroup[];
}
export interface IGetAllNotificationsRes {
  data: {
    items: {
      docs: [];
      limit: number;
      page: number;
      pages: number;
      total: number;
    };
  };
  message: string;
  success: boolean;
}

export interface IUpdateDeviceTokenReq {
  fcmToken?: string;
  deviceType?: string;
  timeZone?:string;
}

export interface IUpdateDeviceTokenRes {
  message:string;
  success:boolean
}


// Snooze
export interface Reminder {
  _id: string;
  userId: string;
  amount: number;
  createdAt: string;
  updatedAt: string;
  dueDate: string;
  snoozedUntil: string;
  isSnoozed: boolean;
  lastSentAt: string;
  maxRetries: number;
  retries: number;
  status: 'pending' | 'completed' | 'failed';
  type: 'bill' | 'event' | 'task';
  repeat: 'none' | 'daily' | 'weekly' | 'monthly';
  notificationMethods: ('in-app' | 'push' | 'email')[];
  overdueEscalationLevel: number;
  referenceId: string;
  referenceStatus: 'in-progress' | 'completed' | 'cancelled';
  referencedueDate: string;
  __v: number;
}

export interface SnoozeResponse {
  success: boolean;
  message: string;
  reminder: Reminder;
}

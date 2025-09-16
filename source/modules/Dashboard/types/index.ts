import { LineValue } from 'react-native-charts-wrapper';

export interface IconProps {
    color?: string;
    width?: number;
    height?: number;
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

export interface DebtProgressResponse {
    success: boolean;
    message: string;
    labels: string[];
    xAxisData: string[];
    // datasets: Dataset[];
    datasets: {
        config: { circleColor: string; color: string };
        label: string;
        values?: Array<number | LineValue>;
    }[];
}

export interface DebtStatusResponse {
    success: boolean;
    message: string;
    summary: DebtStatus;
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

export interface CategoryExpenditure {
    category: string;
    categoryId: string;
    budgeted: number;
    totalSpent: number;
    ids: string[];
}

export interface NextUpcomingBill {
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

export interface NextUpcomingBillResponse {
    success: boolean;
    message: string;
    count: number;
    upcomingBills: NextUpcomingBill[];
}


export interface CategoryExpenditureResponse {
    success: boolean;
    message: string;
    data: CategoryExpenditure[];
}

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

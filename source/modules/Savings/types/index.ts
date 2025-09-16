// Savings Module Types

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
  goals: IGoalById[];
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

export interface ICategoriesRes {
  success: boolean;
  message: string;
  categories: string[];
}

export interface SavingsCategories {
  label: string;
  value: string;
}

export interface IGoalById {
  _id: string;
  userId: string;
  name: string;
  targetAmount: string;
  currentAmount: string;
  targetDate?: string;
  category: string;
  status: 'in-progress' | 'completed' | 'cancelled' | '';
  paymentFrequency: 'Daily' | 'Weekly' | 'Bi-Weekly' | 'Monthly' | 'Yearly' | '';
  milestones?: any[];
  createdAt?: string;
  updatedAt?: string;
  __v?: string;
  percentage: string;
  targetMonth: string;
  targetYear: string;
}

export interface IGoalsData {
  '_id': string,
  'name': string,
  'targetAmount': number,
  'currentAmount': number
}

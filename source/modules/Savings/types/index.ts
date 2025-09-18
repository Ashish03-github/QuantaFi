// Savings Module Types
import React from 'react';
import {BillCategories} from '../../Bills/types';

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

// Component Types
export interface IAddEditGoalSheet {
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
  dropDownCategories: BillCategories[];
  isLoading?: boolean;
  onPress: () => void;
}

export interface IActiveGoalCardProps {
  testID?: string;
  index?: number;
  item: IActiveGoals['values'];
  isDeletable?: boolean;
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
}

export interface IGraphLine {
  count: number;
  height: number;
}

export interface IGoalsDetailsChart {
  goal: IGoalById;
  loading?: boolean;
}

export interface IGoalsHistory {
  isLoading: boolean;
}

export interface IGoalBottomSheet {
  onPress: () => void;
  onDeletePress?: () => void;
  onClose?: () => void;
  type: 'Add' | 'Edit' | 'Delete' | 'Edit Goal Details';
  state: IActiveGoals;
  dropDownCategories: BillCategories[];
  isLoading?: boolean;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
}

export interface GoalBottomSheetManagerProps {
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
  dropDownCategories: BillCategories[];
  onSaveGoals: () => Promise<void>;
  onEditGoalPress: () => Promise<void>;
  onDeleteGoalPress: () => Promise<void>;
  loading: boolean;
}

export interface IActiveGoalSection {
  testID?: string;
  isLoading?: boolean;
  refresh?: boolean;
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
}

export interface IDeleteGoalSheet {
  state: IActiveGoals;
  isLoading?: boolean;
  onPress: () => void;
  onClose?: () => void;
}

export interface IEditGoalDetailsSheet {
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
  isLoading?: boolean;
  onPress: () => void;
}

// Hook Types
export interface IGoalByIdRes {
  success: boolean;
  message: string;
  goal: IGoalById;
}

export interface IGoalProgress {
  amount: number;
}

export interface IGoalProgressRes {
  success: boolean;
  message: string;
  goal: IGoalProgress;
}

export interface IGoalsHistoryRes {
  success: boolean;
  goals: IGoalsData[];
}

export interface IDeleteGoalRes {
  message: string;
  success: boolean;
}

// Constants Types
export interface FilterHistoryDropdownItem {
  label: string;
  value: string;
}

export interface IGoalBottomSheetSkeleton {
  type?: 'Edit Goals Details' | 'Edit' | 'Add' | '';
}
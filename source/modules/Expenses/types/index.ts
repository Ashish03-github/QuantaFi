// Expenses Module Types
import { GestureResponderEvent } from 'react-native';
import { ButtonProps } from '../../../components/common/Button';

export interface IExpense {
  amount: number;
  category: string;
  date: string;
  isCustomCategory: boolean;
  source: string;
  userId: string;
  __v: number;
  _id: string;
  merchant?: string;
  merchantName?: string;
}

export interface IGetExpensesRes {
  categories: { amount: number; category: string }[];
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
  merchantName?: string;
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

export interface ExpenseCategoriesResponse {
  success: boolean;
  message: string;
  categories: string[];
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

// Chart data types for expenses
export interface IChartDataRes {
  success: boolean;
  message: string;
  xAxisData: string[];
  datasets: {
    label: string;
    values: {
      y: number;
      color?: string;
      circleColor?: string;
    }[];
  }[];
}

// Form types
export interface ExpenseFormData {
  _id?: string;
  category: string;
  expense: string;
  merchant?: string;
}

export interface ExpenseFilterData {
  startDate: string;
  endDate: string;
}

// Component prop types
export interface ExpenseTableProps {
  expenseCategories: string[];
  getSummaryTableLoading?: boolean;
  summaryTableDataFormatted: (string | number)[][];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedRange: string;
  setSelectedRange: (value: string) => void;
}

export interface ExpenseChartProps {
  chartData?: IChartDataRes;
  getChartDataLoading?: boolean;
  filterDates: ExpenseFilterData;
  setFilterDates: React.Dispatch<React.SetStateAction<ExpenseFilterData>>;
}

export interface AddEditExpenseProps {
  disabled?: boolean;
  currentExpenseItem: ExpenseFormData;
  setCurrentExpenseItem: React.Dispatch<React.SetStateAction<ExpenseFormData>>;
  activeCategories: { label: string; value: string }[];
  handleSaveExpense?: (event: any) => void;
}

export interface ExpensesDataProps {
  loading?: boolean;
  showAddBtn?: boolean;
  headingText: string;
  expensesData?: IGetExpensesRes;
  buttons: ButtonProps[];
  handleEdit: (item: IExpense) => void;
  onAddMore?: (event: GestureResponderEvent) => void;
  handlePrevious?: (event: GestureResponderEvent) => void;
  handleNext?: (event: GestureResponderEvent) => void;
  handleDelete: (expenseId: string, text: string) => void;
}

export interface DeleteExpensesProps {
  currentBottomSheet: 'Add' | 'Edit' | 'Delete' | '';
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<'Add' | 'Edit' | 'Delete' | ''>>;
  deletableExpense: { id: string; text: string };
  setDeletableExpense: React.Dispatch<React.SetStateAction<{ id: string; text: string }>>;
  handleDeleteExpense: () => void;
  deleteExpenseLoading?: boolean;
}

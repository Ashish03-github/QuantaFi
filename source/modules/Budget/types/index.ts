// Budget Module Types
export interface ICategory {
  reason?: string;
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

export interface IBudgetSummartTableRes {
  data: { budget: 0; month: 'Mar 2024'; savings: 0; spent: 0 }[];
  success: boolean;
  message: string;
}

export interface IBudgetChartDataRes {
  success: boolean;
  message: string;
  xAxisData: string[];
  datasets: {
    config: { circleColor: string; color: string };
    label: string;
    values?: Array<number>;
  }[];
}

export interface ITableData {
  loading: boolean;
  tableHead: string[];
  widthArr: number[];
  tableData: (string | number)[][];
}

export interface IDeleteBudget {
  budgetId: string;
  categoryId: string;
  text: string;
}

export interface IDeleteBudgetResponse {
  success: boolean;
  message: string;
}

export interface ICategoryDropdown {
  label: string;
  value: string;
}

export interface IBudgetItem {
  _id?: string;
  category: string;
  budget: string;
}

export interface ICustomCategoryName {
  value: string;
  error: string;
}
export interface IReasonForUpdate {
  value: string;
  error: string;
}

export interface IFilterDates {
  startDate: string;
  endDate: string;
}

export type BottomSheetType =
  | 'addEdit'
  | 'delete'
  | 'calendar'
  | 'categoryTransactions'
  | 'editTransaction'
  | '';

export interface IBudgetDetailsForAnalytics {
  category: string;
  amount: number;
  period: string;
}

export interface CategoryTransaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category?: string;
  subcategory?: string | null;
  tag?: string;
}

export interface CategoryTransactionsDetails {
  category: string;
  budgeted: number;
  totalSpent: number;
  transactions: CategoryTransaction[];
}

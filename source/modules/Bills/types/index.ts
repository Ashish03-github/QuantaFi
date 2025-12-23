// Bills Module Types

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

// Component prop types
export interface BillCategories {
  label: string;
  value: string;
}

export interface PaymentCategories {
  label: string;
  value: string;
}

export interface IfilterState {
  startDate: Date | string;
  endDate: Date | string;
  status: string;
  category: string;
  recurrence: string;
  sortOrder: 'asc' | 'desc' | '' | string;
}

// Form types
export interface BillFormData {
  _id?: string;
  name: string;
  amount: string;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: string;
  notes?: string;
  status?: string;
}

// Hook return types
export interface UseBillsControllerReturn {
  // Data
  allBills?: IBills[];
  upcomingBills?: IBills[];
  pastBills?: IBills[];
  categories?: ICategoriesRes;
  
  // Loading states
  isAllBillsLoading: boolean;
  isUpcomingBillsLoading: boolean;
  isPastBillsLoading: boolean;
  updatePaymentStatusLoading: boolean;
  
  // Actions
  getAllBills: () => void;
  getUpcomingBills: (filterState: IfilterState) => void;
  getPastBills: (filterState: IfilterState) => void;
  updatePaymentStatus: (billId: string, status: string) => void;
  saveBill: (billData: BillFormData) => void;
}

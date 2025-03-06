import {CombinedData} from 'react-native-charts-wrapper';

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
}
export interface IForgotPasswordReq {
  email?: string;
}
export interface IVerifyCodeReq {
  otp: string;
}
export interface IResetPasswordReq {
  email: string;
  newPassword: string;
}

export interface IForgotPasswordRes {
  data: boolean | {otp_code: number};
  message: string;
  success: boolean;
}
export interface ISaveProfileReq {
  firstName?: string;
  lastName?: string;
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

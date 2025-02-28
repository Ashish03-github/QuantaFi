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

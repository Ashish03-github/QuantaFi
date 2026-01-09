import {
  PayoffSimulatorResult,
  PaymentMonth,
  PayoffCalculatorParams,
} from '../types';
import { getMonthName } from '../../../utils/datetime';

const roundToTwoDecimals = (value: number): number => {
  return Math.round(value * 100) / 100;
};

export const calculatePayoffSchedule = (
  principal: number,
  interestRate: number,
  monthlyPayment: number,
  startDate: Date,
): PayoffSimulatorResult & { schedule: PaymentMonth[] } => {
  if (principal <= 0) {
    throw new Error('Principal must be greater than 0');
  }
  if (interestRate < 0) {
    throw new Error('Interest rate cannot be negative');
  }
  if (monthlyPayment <= 0) {
    throw new Error('Monthly payment must be greater than 0');
  }

  const monthlyRate = interestRate / 12;
  let balance = roundToTwoDecimals(principal);
  let totalInterest = 0;
  let month = 0;
  const schedule: PaymentMonth[] = [];
  const maxMonths = 600;

  const firstMonthInterest = roundToTwoDecimals(balance * monthlyRate);
  if (monthlyPayment <= firstMonthInterest) {
    return {
      monthsToPayoff: -1,
      totalInterest: 0,
      payoffDate: 'Never',
      totalPaid: 0,
      schedule: [],
    };
  }

  while (balance > 0.01 && month < maxMonths) {
    month++;
    const interest = roundToTwoDecimals(balance * monthlyRate);
    let principalPaid = roundToTwoDecimals(monthlyPayment - interest);
    if (principalPaid > balance) {
      principalPaid = balance;
    }

    balance = roundToTwoDecimals(balance - principalPaid);
    totalInterest = roundToTwoDecimals(totalInterest + interest);

    schedule.push({
      month,
      balance,
      interest,
      principal: principalPaid,
      payment: monthlyPayment,
    });
  }

  const payoffDate = formatPayoffDate(month, startDate);
  const totalPaid = roundToTwoDecimals(principal + totalInterest);

  return {
    monthsToPayoff: month,
    totalInterest: roundToTwoDecimals(totalInterest),
    payoffDate,
    totalPaid,
    schedule,
  };
};

export const formatPayoffDate = (
  monthsFromNow: number,
  startDate: Date,
): string => {
  if (monthsFromNow < 0) {
    return 'Never';
  }

  const payoffDate = new Date(startDate);
  payoffDate.setMonth(payoffDate.getMonth() + monthsFromNow);

  const monthName = getMonthName(payoffDate.getMonth());
  const year = payoffDate.getFullYear();

  return `${monthName} ${year}`;
};

export const calculateTotalInterest = (
  principal: number,
  interestRate: number,
  monthlyPayment: number,
): number => {
  try {
    const result = calculatePayoffSchedule(
      principal,
      interestRate,
      monthlyPayment,
      new Date(),
    );
    return result.totalInterest;
  } catch (error) {
    return 0;
  }
};

export const calculateInterestSaved = (
  currentInterest: number,
  optimizedInterest: number,
): number => {
  const saved = roundToTwoDecimals(currentInterest - optimizedInterest);
  return Math.max(0, saved);
};

export const validatePaymentAmount = (
  payment: number,
  minimumPayment: number,
  maximumPayment: number,
): { valid: boolean; error?: string } => {
  if (payment < minimumPayment) {
    return {
      valid: false,
      error: `Payment must be at least ${minimumPayment}`,
    };
  }
  if (payment > maximumPayment) {
    return {
      valid: false,
      error: `Payment cannot exceed ${maximumPayment}`,
    };
  }
  return { valid: true };
};

export const calculateMonthsToPayoff = (
  principal: number,
  interestRate: number,
  monthlyPayment: number,
): number => {
  try {
    const result = calculatePayoffSchedule(
      principal,
      interestRate,
      monthlyPayment,
      new Date(),
    );
    return result.monthsToPayoff;
  } catch (error) {
    return -1;
  }
};


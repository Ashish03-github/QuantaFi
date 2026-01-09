import moment from 'moment';
import {IActiveGoals} from '../hooks/index.type';
import {IProfileState} from '../modules/Profile/types';

export const validateOnlyChacters = (name: string = '') => {
  const safeInput = typeof name === 'string' ? name : '';
  return safeInput
    .replace(/[^\p{L}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
};

export const validateOnlyNumbers = (number: string) => {
  const re = /^[0-9]{1,12}$/;
  return re.test(number);
};

export const validatePassword = (password: string) => {
  const re =
    /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{7,}/;
  return re.test(password);
};

export const validateEmail = (email: string) => {
  const re =
    /[a-z0-9!#$%&'*+=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/;
  return re.test(email);
};

export const validatePhone = (phone: string) => {
  // const re = /^[0-9]{10}$/;
  const re = /^[0-9]{6,13}$/;
  return re.test(phone);
};

export const inputPhoneMasking = (e: string) => {
  let value = e;
  value = value.replace(/\D/g, '');
  value = value.replace(/(\d{3})(\d)/, '$1-$2');
  value = value.replace(/(\d{3})(\d)/, '$1-$2');
  value = value.substring(0, 12);

  return value;
};
export const inputSSNMasking = (e: string) => {
  let value = e;
  value = value.replace(/\D/g, '');
  value = value.replace(/^(\d{3})(\d{1,2})/, '$1-$2');
  value = value.replace(/^(\d{3})-(\d{2})(.+)/, '$1-$2-$3');
  value = value.substring(0, 11);

  return value;
};

export const unMasking = (e: string) => {
  let value = e;
  value = value.replaceAll('-', '');

  return value;
};

export const returnOnlyNumber = (data: string) => {
  let value = data;
  value = value.replace(/\D/g, '');
  return value;
};
export function numberWithCommas(x: string) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export const validateForm = (state: any) => {
  let isValid = true;
  let newState = {...state};

  const namePattern = /^[A-Za-z0-9 ]{3,}$/;
  const amountPattern = /^[0-9]+(\.[0-9]{1,2})?$/;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  // Validate name
  if (!state.name.value.trim() || !namePattern.test(state.name.value)) {
    newState.name.error = 'Enter a valid name (min 3 characters).';
    isValid = false;
  } else {
    newState.name.error = '';
  }

  // Validate amount
  if (
    !state.amount.numericValue ||
    isNaN(state.amount.numericValue) ||
    parseFloat(state.amount.numericValue) <= 0
  ) {
    newState.amount.error =
      'Enter a valid amount greater than 0 (e.g., 100 or 100.50).';
    isValid = false;
  } else {
    newState.amount.error = '';
  }

  // Validate due date
  if (!state.dueDate.value.trim() || !datePattern.test(state.dueDate.value)) {
    newState.dueDate.error = 'Enter a valid date (YYYY-MM-DD).';
    isValid = false;
  } else {
    newState.dueDate.error = '';
  }

  // Validate category
  if (!state.category.value.trim()) {
    newState.category.error = 'Select a category.';
    isValid = false;
  } else {
    newState.category.error = '';
  }

  // Validate payment method
  if (!state.paymentMethod.value.trim()) {
    newState.paymentMethod.error = 'Select a payment method.';
    isValid = false;
  } else {
    newState.paymentMethod.error = '';
  }

  // Validate notes
  // if (!state.notes.value.trim()) {
  //   newState.notes.error = "Notes cannot be empty.";
  //   isValid = false;
  // } else if (state.notes.value.trim().length < 3) {
  //   newState.notes.error = "Notes must be at least 3 characters long.";
  //   isValid = false;
  // } else {
  //   newState.notes.error = "";
  // }

  // Validate days before
  // if (
  //   !state.daysBefore.value.trim() ||
  //   isNaN(Number(state.daysBefore.value)) ||
  //   Number(state.daysBefore.value) <= 0
  // ) {
  //   newState.daysBefore.error = 'Enter a valid number of days before.';
  //   isValid = false;
  // } else {
  //   newState.daysBefore.error = '';
  // }

  // Validate time of day
  // if (!state.timeOfDay.value.trim()) {
  //   newState.timeOfDay.error = 'Select a valid time.';
  //   isValid = false;
  // } else {
  //   newState.timeOfDay.error = '';
  // }

  // Validate type
  if (!state.type.value.trim()) {
    newState.type.error = 'Select a notification type.';
    isValid = false;
  } else {
    newState.type.error = '';
  }

  return {isValid, newState};
};

export const validateAddDebtForm = (state: any) => {
  const newState = {...state};
  let isValid = true;

  // Validation logic for each field
  if (!state.name.value.trim()) {
    newState.name.error = 'Debt name is required';
    isValid = false;
  } else {
    newState.name.error = '';
  }

  if (
    state.initialAmount.numericValue === undefined ||
    state.initialAmount.numericValue === null
  ) {
    newState.initialAmount.error = 'Initial amount is required';
    isValid = false;
  } else if (isNaN(parseInt(state.initialAmount.numericValue))) {
    newState.initialAmount.error = 'Initial amount must be a number';
    isValid = false;
  } else {
    newState.initialAmount.error = '';
  }

  if (!state.interestRate.value.trim()) {
    newState.interestRate.error = 'Interest rate is required';
    isValid = false;
  } else if (isNaN(parseInt(state.interestRate.value))) {
    newState.interestRate.error = 'Interest rate must be a number';
    isValid = false;
  } else {
    newState.interestRate.error = '';
  }

  if (
    state.minimumPayment.numericValue === undefined ||
    state.minimumPayment.numericValue === null
  ) {
    newState.minimumPayment.error = 'Minimum payment is required';
    isValid = false;
  } else if (isNaN(parseInt(state.minimumPayment.numericValue))) {
    newState.minimumPayment.error = 'Minimum payment must be a number';
    isValid = false;
  } else {
    newState.minimumPayment.error = '';
  }

  if (!state.dueDate.value.trim()) {
    newState.dueDate.error = 'Due date is required';
    isValid = false;
  } else {
    newState.dueDate.error = '';
  }

  return {isValid, newState};
};

export const validateSaveGoalsDetails = (state: IActiveGoals) => {
  let valid = true;
  const newState = {...state};

  // Reset errors
  newState.errors = {...state.errors};

  // Target Amount
  if (!state.values.targetAmount || state.values.targetAmount === '0') {
    newState.errors.targetAmount = 'Goal Amount should be greater than 0';
    valid = false;
  } else {
    newState.errors.targetAmount = '';
  }

  // Target Amount
  // if (!state.values.currentAmount || state.values.currentAmount === "0") {
  //   newState.errors.currentAmount = "Saved Amount should be greater than 0";
  //   valid = false;
  // } else {
  //   newState.errors.currentAmount = "";
  // }

  // Category
  if (!state.values.category) {
    newState.errors.category = 'Category is required';
    valid = false;
  } else {
    newState.errors.category = '';
  }

  // Month
  if (!state.values.targetMonth) {
    newState.errors.targetMonth = 'Month is required';
    valid = false;
  } else {
    newState.errors.targetMonth = '';
  }

  // Year
  if (!state.values.targetYear) {
    newState.errors.targetYear = 'Year is required';
    valid = false;
  } else {
    newState.errors.targetYear = '';
  }

  // Date Logic (month + year cannot be in the past)
  if (state.values.targetMonth && state.values.targetYear) {
    const selectedDate = moment(
      `${state.values.targetYear}-${state.values.targetMonth}-01`,
    );
    const now = moment().startOf('month');
    if (selectedDate.isBefore(now)) {
      newState.errors.targetMonth = 'Cannot select past month';
      newState.errors.targetYear = 'Cannot select past year';
      valid = false;
    } else {
      newState.errors.targetMonth = '';
      newState.errors.targetYear = '';
    }
  }

  return {valid, newState};
};

export const validateEditProfileForm = (state: IProfileState) => {
  let isValid = true;
  const newState = {...state};

  // First Name validation
  if (!state.fname.value) {
    newState.fname.error = 'First name is required';
    isValid = false;
  } else if (!validateOnlyChacters(state.fname.value)) {
    newState.fname.error = 'Enter valid first name.';
    isValid = false;
  } else {
    newState.fname.error = '';
  }

  // Last Name validation
  if (!state.lname.value) {
    newState.lname.error = 'Last name is required.';
    isValid = false;
  } else if (!validateOnlyChacters(state.lname.value)) {
    newState.lname.error = 'Enter valid last name.';
    isValid = false;
  } else {
    newState.lname.error = '';
  }

  // Phone validation (basic: 10-digit number)
  if (!validatePhone(unMasking(state.phone.value))) {
    newState.phone.error = 'Please enter your valid phone number';
    isValid = false;
  } else {
    newState.phone.error = '';
  }

  // Date of Birth validation (basic: must not be empty)
  // if (!state.dob.value.trim()) {
  //     newState.dob.error = 'Date of birth is required';
  //     isValid = false;
  // } else {
  //     newState.dob.error = '';
  // }

  return {isValid, newState};
};

export const checkAndValidatePassword = (password: any) => {
  let isValid = true;
  let newState = {...password};

  if (!password.current_pass.value.trim()) {
    newState.current_pass.error = 'please enter current password.';
    isValid = false;
  } else {
    newState.current_pass.error = '';
  }

  if (!password.current_pass.value.trim()) {
    newState.new_pass.error = 'please enter current password.';
    isValid = false;
  } else {
    newState.new_pass.error = '';
  }

  return {isValid, newState};
};

import React, {useState, useCallback} from 'react';
import {BillFormData} from '../types';
import {useSaveBills} from '../hooks';
import useToast from '../../../hooks/useToast';

export type FormData = {
  name: FormField;
  amount: AmountField;
  category: FormField;
  paymentMethod: FormField;
  dueDate: FormField;
  recurrence: FormField;
  notes: FormField;
  status: FormField;
  type: FormField;
};

export type FormField = {
  value: string;
  error: string;
};

export type AmountField = {
  value: string;
  error: string;
};

export interface BillCategories {
  label: string;
  value: string;
}

export const useAddBillsController = () => {
  const [state, setState] = useState<FormData>({
    name: {value: '', error: ''},
    amount: {value: '', error: ''},
    category: {value: '', error: ''},
    paymentMethod: {value: '', error: ''},
    dueDate: {value: '', error: ''},
    recurrence: {value: '', error: ''},
    notes: {value: '', error: ''},
    status: {value: '', error: ''},
    type: {value: '', error: ''},
  });

  const [currentButtomSheet, setCurrentBottomSheet] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date | string>('');

  const {saveBill, loading: isSavingBill} = useSaveBills();
  const {showToast} = useToast();

  const handleSaveBill = useCallback(async () => {
    try {
      const billDetails = {
        name: state.name.value,
        amount: state.amount.value,
        category: state.category.value,
        paymentMethod: state.paymentMethod.value,
        dueDate: state.dueDate.value,
        recurrence: state.recurrence.value,
        notes: state.notes.value || '',
        status: state.status.value || 'pending',
        daysBefore: '1',
        type: 'bill',
      };
      
      await saveBill(billDetails);
      showToast('success', 'Bill saved successfully');
    } catch (error) {
      console.error('Error saving bill:', error);
      showToast('error', 'Failed to save bill');
    }
  }, [state, saveBill, showToast]);

  const resetForm = useCallback(() => {
    setState({
      name: {value: '', error: ''},
      amount: {value: '', error: ''},
      category: {value: '', error: ''},
      paymentMethod: {value: '', error: ''},
      dueDate: {value: '', error: ''},
      recurrence: {value: '', error: ''},
      notes: {value: '', error: ''},
      status: {value: '', error: ''},
      type: {value: '', error: ''},
    });
  }, []);

  return {
    state,
    setState,
    currentButtomSheet,
    setCurrentBottomSheet,
    selectedDate,
    setSelectedDate,
    isSavingBill,
    handleSaveBill,
    resetForm,
  };
};

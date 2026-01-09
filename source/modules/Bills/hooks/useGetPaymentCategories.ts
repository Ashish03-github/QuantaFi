import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { IPaymentCategoriesRes } from '../types';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

const useGetPaymentCategories = () => {
  const [paymentCategories, setPaymentCategories] = React.useState<IPaymentCategoriesRes>();
  const { loading: getPaymentCategoriesLoading, makeApiCall } = useApi({
    url: '/auth/payment-categories',
    method: 'GET',
  });
  const { showToast } = useToast();

  const getPaymentCategories = async () => {
    const { response, error } = await makeApiCall<undefined, IPaymentCategoriesRes>();

    if (response?.success) {
      setPaymentCategories(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setPaymentCategories(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setPaymentCategories(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getPaymentCategories();
    }, []),
  );

  return { getPaymentCategoriesLoading, getPaymentCategories, paymentCategories };
};

export default useGetPaymentCategories;

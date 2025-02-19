import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IRegisterAccountRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetCategory = () => {
  const {loading: getCategoriesLoading, makeApiCall} = useApi({
    url: '/auth/categories',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getCategories = async () => {
    const {response, error} = await makeApiCall<
      undefined,
      IRegisterAccountRes
    >();

    console.log(response, error);

    if (response?.success) {
      showToast('success', response.message);
      return response;
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      return response;
    }
    if (error) {
      showToast('error', error.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getCategories();
    }, []),
  );

  return {getCategoriesLoading, getCategories};
};

export default useGetCategory;

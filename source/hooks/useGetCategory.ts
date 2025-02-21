import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetCategory = () => {
  const [categories, setCategories] = React.useState<ICategoriesRes>();
  const {loading: getCategoriesLoading, makeApiCall} = useApi({
    url: '/auth/categories',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getCategories = async () => {
    const {response, error} = await makeApiCall<undefined, ICategoriesRes>();

    // console.log(response, error);

    if (response?.success) {
      setCategories(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setCategories(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setCategories(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getCategories();
    }, []),
  );

  return {getCategoriesLoading, getCategories, categories};
};

export default useGetCategory;

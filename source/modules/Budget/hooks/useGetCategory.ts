import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {ICategoriesRes} from '../../Bills/types';
import useToast from '../../../hooks/useToast';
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

    if (response?.success) {
      // console.log(response)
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

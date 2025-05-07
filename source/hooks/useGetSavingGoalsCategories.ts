import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetSavingGoalsCategories = () => {
  const [categories, setCategories] = React.useState<ICategoriesRes>();
  const {loading: getCategoriesLoading, makeApiCall} = useApi({
    // url: '/auth/savings-goals/categories', use this 
    url: '/auth/categories',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getSavingGoalsCategories = async () => {
    const {response, error} = await makeApiCall<undefined, ICategoriesRes>();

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
        getSavingGoalsCategories();
    }, []),
  );

  return {getCategoriesLoading, getSavingGoalsCategories, categories};
};

export default useGetSavingGoalsCategories;

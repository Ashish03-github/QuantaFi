import { View, Text } from 'react-native';
import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

interface IDeleteResponse {
  message:string
  success: boolean
}


const useDeleteMyAccount = () => {
    let isDeleted = false;
    const { loading:isDeletingInProgress, makeApiCall } = useApi({
        url:'/auth/delete-account',
        method:'DELETE',
    });
    const { showToast } = useToast();

    const deleteMyAccount = async () =>{
      const { response, error } = await makeApiCall<undefined,IDeleteResponse>();
      if (response?.success) {
        isDeleted = true;
        showToast('success', response.message);
      }

      if (!response?.success && response?.message) {
        showToast('error', response.message);
      }

      if (error) {
        showToast('error', error.message);
      }

      return { isDeleted };
    };

    return { deleteMyAccount, isDeletingInProgress };
};

export default useDeleteMyAccount;

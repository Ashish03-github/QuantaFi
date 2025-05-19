import useApi from './useApi';
import {IUpdateDeviceTokenReq, IGetAllNotificationsRes, IUpdateDeviceTokenRes} from './index.type';

const useUpdateDeviceToken = () => {
  const {loading: updateDeviceTokenLoading, makeApiCall} = useApi({
    url: '/auth/store-fcm-token',
    method: 'POST',
  });

  const updateDeviceToken = async (formData: IUpdateDeviceTokenReq) => {
    // console.log("Data =>",formData);
    
    const {response, error} = await makeApiCall<
      IUpdateDeviceTokenReq,
      IUpdateDeviceTokenRes
    >(formData);

    // console.log("Token api response ==>",response);
    
    if (response) return response;

    if (error) return error;
  };

  return {
    updateDeviceTokenLoading,
    updateDeviceToken,
  };
};

export default useUpdateDeviceToken;

import useApi from './useApi';
import {IUpdateDeviceTokenReq, IGetAllNotificationsRes} from './index.type';

const useUpdateDeviceToken = () => {
  const {loading: updateDeviceTokenLoading, makeApiCall} = useApi({
    url: '/users/update-device-id',
    method: 'POST',
  });

  const updateDeviceToken = async (formData: IUpdateDeviceTokenReq) => {
    const {response, error} = await makeApiCall<
      IUpdateDeviceTokenReq,
      IGetAllNotificationsRes
    >(formData);

    if (response) return response;

    if (error) return error;
  };

  return {
    updateDeviceTokenLoading,
    updateDeviceToken,
  };
};

export default useUpdateDeviceToken;

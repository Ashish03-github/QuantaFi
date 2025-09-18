import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { SnoozeResponse } from '../../../hooks/index.type';

interface IDeleteGoalRes {
    message: string;
    success: boolean;
}

interface SnoozePayload {
    reminderId: number,
    days: number,
    //timeOfDay: string
}

const useSnoozeReminder = () => {
    const { loading: isSnoozing, makeApiCall } = useApi({
        url: '/auth/snooze',
        method: 'PUT',
    });
    const { showToast } = useToast();

    const snoozeReminder = async (formData: SnoozePayload) => {

        // console.log("REMINDER PAYLOAD =>",formData);

        const { response, error } = await makeApiCall<{ days: number }, SnoozeResponse>({ days: formData.days }, `/auth/snooze/${formData.reminderId}`);

        // console.log("response",response)
        if (response?.success) {
            showToast('success', response.message);
        }

        if (!response?.success && response?.message) {
            // showToast('error', response.message);
        }

        if (error) {
            // showToast('error', error.message);
        }

        //     return { response, isSnoozing }
    };

    return { snoozeReminder, isSnoozing };
};

export default useSnoozeReminder;

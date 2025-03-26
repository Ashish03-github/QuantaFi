import useApi from './useApi';
import { IActiveGoalsRes, ISaveGoalsRes } from './index.type';
import useToast from './useToast';

interface IGoalsData {
    targetAmount: string | number;
    targetMonth: string;
    targetYear: string;
    category: string;
}

const useSaveGoals = (id?: string) => {
    const { loading:isSavingOrEditingInProgress, makeApiCall } = useApi({
        url: id ? `/auth/savings-goals/${id}` : "/auth/savings-goals",
        method: id ? "PUT" : "POST"
    });

    const { showToast } = useToast();

    const saveGoals = async (data: IGoalsData) => {
        console.log("id ==>",id)
        const { response, error } = await makeApiCall<IGoalsData, ISaveGoalsRes>(data);

        if (response?.success) {
            if (id) {
                console.log("Success Toast for Edit:", response);
                showToast('success', `${response.goal.name}`);
            } else {
                // console.log("Success Toast for New Goal:", response.message);
                showToast('success', response.message);
            }
            return response;
        }

        if (!response?.success && response?.message) {
            // console.log("Error Toast:", response.message);
            showToast('error', response.message);
            return response;
        }

        if (error) {
            // console.log("Error Toast:", error.message);
            showToast('error', error.message);
        }

        return response;
    };

    return { isSavingOrEditingInProgress, saveGoals };
};

export default useSaveGoals;

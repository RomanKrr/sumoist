import { useApi } from '@/lib/api';
import { useMutation, useQueryClient  } from '@tanstack/react-query';

const useDeleteMeal = () => {
    const api = useApi();
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (mealData) => {
            const { data } = await api.delete(`/user/dishes/${mealData._id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['meals']); 
        }
    });
};

export default useDeleteMeal;

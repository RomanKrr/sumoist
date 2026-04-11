import { useApi } from '@/lib/api';
import { useMutation, useQueryClient  } from '@tanstack/react-query';

const useCreateMeal = () => {
    const api = useApi();
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (mealData) => {
            const { data } = await api.post('/user/dishes', mealData);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['meals']); 
        }
    });
};

export default useCreateMeal;
// import { useApi } from '@/lib/api';
// import { useQuery } from '@transtack/react-query';

// const createMeal = () => {
//     const api = useApi();

//     const result = useQuery({
//         queryKey: ['createMeal'],
//         queryFn: async () => {
//             const { data } = await api.post('/meals');
//             return data;
//         },
//     })

//     return result;
// }

// export default createMeal;
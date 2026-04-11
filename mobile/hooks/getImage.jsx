import { useApi } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';

export const useAnalyzeImage = () => {
  const api = useApi();

  return useMutation({
    mutationFn: async ({ imageUrl }) => {
      const { data } = await api.post('/user/analyze', {
        imageUrl, // 👈 ФІКС
      });
      return data;
    },
  });
};
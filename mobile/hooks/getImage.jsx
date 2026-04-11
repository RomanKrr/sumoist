import { useApi } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';

export const useAnalyzeImage = () => {
  const api = useApi();

  return useMutation({
    mutationFn: async (image) => {
      const { data } = await api.post('/user/analyze', {
        image,
      });
      return data;
    },
  });
};
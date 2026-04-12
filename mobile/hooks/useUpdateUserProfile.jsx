import { useApi } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";

const useUpdateUserProfile = () => {
  const api = useApi();

  return useMutation({
    mutationFn: async (userData) => {
      const { data } = await api.put("/user/profile", userData);
      return data;
    },
  });
};

export default useUpdateUserProfile;
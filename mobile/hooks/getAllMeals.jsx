// import { useApi } from "@/lib/api";
// import { useQuery } from "@tanstack/react-query";

// const getAllMeals = () => {
//   const api = useApi();

//   const result = useQuery({
//     queryKey: ["products"],
//     queryFn: async () => {
//       const { data } = await api.get("/user/dishes");
//       return data;
//     },
//     refetchOnMount: true,
//     refetchOnWindowFocus: false,
//   });

//   return result;
// };

// export default getAllMeals;
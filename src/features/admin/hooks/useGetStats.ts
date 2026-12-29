import { QUERY_KEY } from "@/shared/constants/query.constant";
import { useQuery } from "@tanstack/react-query";
import { getStatsDashboard } from "../services/dashboard.service";

export const useGetStats = () => {
  return useQuery({
    queryKey: [QUERY_KEY.STATS],
    queryFn: async () => {
      const res = await getStatsDashboard();
      if (!res.success) {
        throw new Error(res.error);
      }
      return res.data;
    },
  });
};

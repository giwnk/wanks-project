import { QUERY_KEY } from "@/shared/constants/query.constant";
import { useQuery } from "@tanstack/react-query";
import { getRecentMessage } from "../services/dashboard.service";

export const useGetRecentMsg = () => {
  return useQuery({
    queryKey: [QUERY_KEY.RECENT_MESSAGE],
    queryFn: async () => {
      const res = await getRecentMessage();
      if (!res.success) {
        throw new Error(res.error);
      }
      return res.data;
    },
  });
};

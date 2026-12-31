import { QUERY_KEY } from "@/shared/constants/query.constant";
import { TrafficRangeDays } from "@/shared/types";
import { useQuery } from "@tanstack/react-query";
import { getTrafficAnalytics } from "../services/dashboard.service";

export const useGetTraffic = (days: TrafficRangeDays) => {
  return useQuery({
    queryKey: [QUERY_KEY.TRAFFIC, days],
    queryFn: async () => {
      const res = await getTrafficAnalytics(days);
      if (!res.success) {
        throw new Error(res.error);
      }
      return res.data;
    },
  });
};

"use client";

import { QUERY_KEY } from "@/shared/constants/query.constant";
import { useQuery } from "@tanstack/react-query";
import { getTechStack } from "../services/tech-stack.service";

export const useGetTechStack = (coreOnly = false) => {
  return useQuery({
    queryKey: [coreOnly ? QUERY_KEY.CORE_TECH_STACK : QUERY_KEY.TECH_STACK],
    queryFn: async () => {
      const res = await getTechStack(coreOnly);
      if (!res.success) {
        throw new Error(res.error);
      }
      return res.data;
    },
  });
};

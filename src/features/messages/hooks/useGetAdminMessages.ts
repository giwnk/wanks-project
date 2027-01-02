"use client";

import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/shared/constants/query.constant";
import { AdminMessageParams } from "@/shared/types";
import { getAdminMessages } from "../services/message.service";

export const useGetAdminMessages = (params: AdminMessageParams = {}) => {
  const status = params.status ?? "all";
  const search = params.search ?? "";

  return useQuery({
    queryKey: [QUERY_KEY.MESSAGES, status, search],
    queryFn: async () => {
      const res = await getAdminMessages({ status, search });
      if (!res.success) {
        throw new Error(res.error || res.message);
      }
      return res.data ?? [];
    },
  });
};

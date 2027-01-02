"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { MESSAGES } from "@/shared/constants/message.constant";
import { QUERY_KEY } from "@/shared/constants/query.constant";
import { deleteMessage } from "../services/message.actions";

export const useDeleteMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteMessage(id),
    onSuccess: (res) => {
      if (res.success) {
        void queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.MESSAGES],
        });
        void queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STATS],
        });
        void queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.RECENT_MESSAGE],
        });
        toast.success(res.message || MESSAGES.SUCCESS.DELETE);
      } else {
        toast.error(res.error || MESSAGES.ERROR.DEFAULT);
      }
    },
    onError: (err) => {
      toast.error(err.message || MESSAGES.ERROR.SERVER_ERROR);
    },
  });
};

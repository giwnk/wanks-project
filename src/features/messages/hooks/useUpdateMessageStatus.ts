"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { MESSAGES } from "@/shared/constants/message.constant";
import { QUERY_KEY } from "@/shared/constants/query.constant";
import { MessageStatus } from "@/shared/constants/status.constant";
import { updateMessageStatus } from "../services/message.actions";

interface UpdateMessageStatusVariables {
  id: string;
  status: MessageStatus;
  silent?: boolean;
}

export const useUpdateMessageStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdateMessageStatusVariables) =>
      updateMessageStatus(id, status),
    onSuccess: (res, variables) => {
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

        if (!variables.silent) {
          toast.success(res.message || MESSAGES.SUCCESS.UPDATE);
        }
      } else if (!variables.silent) {
        toast.error(res.error || MESSAGES.ERROR.DEFAULT);
      }
    },
    onError: (err, variables) => {
      if (!variables.silent) {
        toast.error(err.message || MESSAGES.ERROR.SERVER_ERROR);
      }
    },
  });
};

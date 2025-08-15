import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTicket } from "../service/api";
import { useAppContext } from "@/hooks/useAppContext";
import { toast } from "sonner";

export default function useCreateTicketMutation() {
  const queryClient = useQueryClient();
  const { closeModal } = useAppContext();

  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("تیکت مورد نظر با موفقیت ایجاد شد.");
      closeModal();
    },
    onError: () => {
      toast.error("متاسفانه مشکلی بوجود امد لطفا دوباره تلاش کنید", {
        duration: Infinity,
        closeButton: true,
      });
    },
  });
}

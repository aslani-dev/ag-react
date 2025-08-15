import { useMutation, useQueryClient } from "@tanstack/react-query";

import { editTicket } from "../service/api";
import { useAppContext } from "@/hooks/useAppContext";
import { toast } from "sonner";

export default function useEditTicketMutation() {
  const queryClient = useQueryClient();
  const { closeModal } = useAppContext();
  
  return useMutation({
    mutationFn: editTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("تیکت مورد نظر با موفقیت ویرایش شد.");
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

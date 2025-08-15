import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicket } from "../service/api";
import { useAppContext } from "@/hooks/useAppContext";
import { toast } from "sonner";

export const useDeleteTicketMutation = () => {

  const queryClient = useQueryClient();
  const { closeModal } = useAppContext();
  
  return useMutation({
    mutationFn: deleteTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
      toast.success("تیکت مورد نظر با موفقیت حذف شد.");
      closeModal();
    },
    onError: () => {
      toast.error("متاسفانه مشکلی بوجود امد لطفا دوباره تلاش کنید", {
        duration: Infinity,
        closeButton: true,
      });
    },
  });
};

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ticketSchema } from "../constants/validations";


function useCreateTicketForm() {
  return useForm({
    resolver: zodResolver(ticketSchema),
  });
}

export default useCreateTicketForm;

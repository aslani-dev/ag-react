import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { type Ticket } from "../constants/types";
import { ticketSchema } from "../constants/validations";

function useEditTicketForm(ticket: Ticket) {
  return useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      title: ticket.title,
      description: ticket?.description,
      status: ticket.status,
      priority: ticket.priority,
      type: ticket.type,
    },
  });
}

export default useEditTicketForm;

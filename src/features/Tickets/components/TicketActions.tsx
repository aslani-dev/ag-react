import ModalBase from "@/components/Modal";
import { Edit, Trash } from "lucide-react";
import type { Ticket } from "../constants/types";
import type { FC } from "react";
import useScreenSize from "@/hooks/useScreenSize";

interface TicketActionsProps {
  setSelectedTicket: (ticket: Ticket) => void;
  ticket: Ticket;
}

const TicketActions: FC<TicketActionsProps> = ({
  setSelectedTicket,
  ticket,
}) => {
  const { isTabletView } = useScreenSize();

  return (
    <div className="w-full h-full flex items-center justify-around text-gray-600">
      <ModalBase.Trigger modalId="delete-ticket">
        <div onClick={() => setSelectedTicket(ticket)}>
          <Trash className="cursor-pointer" size={isTabletView ? 17 : 22} />
        </div>
      </ModalBase.Trigger>
      <ModalBase.Trigger modalId="edit-ticket">
        <div onClick={() => setSelectedTicket(ticket)}>
          <Edit className="cursor-pointer" size={isTabletView ? 17 : 22} />
        </div>
      </ModalBase.Trigger>
    </div>
  );
};

export default TicketActions;

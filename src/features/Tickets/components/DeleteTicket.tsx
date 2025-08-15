import type { FC } from "react";
import type { Ticket } from "../constants/types";
import ModalBase from "@/components/Modal";
import Card from "@/components/Card";
import { Button } from "@/components/ui/button";
import { useDeleteTicketMutation } from "../hooks/useDeleteTicketsMutation";

interface DeleteTicketProps {
  ticket: Ticket;
}

export const DeleteTicket: FC<DeleteTicketProps> = ({ ticket }) => {
  const {
    isPending,
    mutateAsync: doDelete,
  } = useDeleteTicketMutation();



  return (
    <ModalBase modalId="delete-ticket">
      <ModalBase.Content className="flex items-center max-h-fit min-md:!w-1/2 ">
        <Card className="prose min-w-full !shadow-none !py-6 !px-12 max-md:!px-1 !border-none">
          <Card.Title>حذف تیکت {ticket.id}</Card.Title>
          <Card.Content className="!py-12">
            <h5>آیا از حذف این تیکت مطمئن هستید؟</h5>
          </Card.Content>
          <Card.Footer>
            <Button
              variant="secondary"
              size="lg"
              className="!px-8"
              onClick={async () => {
                await doDelete(ticket.id);
              }}
              isLoading={isPending}
            >
              تایید
            </Button>
            <Button size="lg" className="!px-6">
              انصراف
            </Button>
          </Card.Footer>
        </Card>
      </ModalBase.Content>
    </ModalBase>
  );
};

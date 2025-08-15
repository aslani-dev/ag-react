import Card from "@/components/Card";
import ModalBase from "@/components/Modal";
import { type FormValues, type Ticket } from "../constants/types";
import type { FC } from "react";
import useEditTicketForm from "../hooks/useEditTicketForm";
import useEditTicketMutation from "../hooks/useEditTicketMutation";
import TicketForm from "./TicketForm";

interface EditTicketProps {
  ticket: Ticket;
}

const EditTicket: FC<EditTicketProps> = ({ ticket }) => {
  const {
    formState: { errors },
    register,
    handleSubmit,
    watch,
    setValue,
  } = useEditTicketForm(ticket);

  const { mutateAsync: patchTicket, isPending } = useEditTicketMutation();
  const onSunmit = async (data: FormValues) => {
    if (isPending) return;
    await patchTicket({ data, id: ticket.id });
  };

  return (
    <ModalBase modalId="edit-ticket">
      <ModalBase.Content className="flex items-center justify-center p-6">
        <Card className="!shadow-none w-full max-w-2xl max-h-full border-none overflow-y-auto">
          <Card.Title>ویرایش تیکت {ticket.id}</Card.Title>
          <Card.Content>
            <TicketForm
              register={register}
              handleSubmit={handleSubmit}
              watch={watch}
              setValue={setValue}
              errors={errors}
              onSubmit={onSunmit}
              isLoading={isPending}
            />
          </Card.Content>
        </Card>
      </ModalBase.Content>
    </ModalBase>
  );
};

export default EditTicket;

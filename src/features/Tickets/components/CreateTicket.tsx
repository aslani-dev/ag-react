import Card from "@/components/Card";
import ModalBase from "@/components/Modal";
import TicketForm from "./TicketForm";
import useCreateTicketForm from "../hooks/useCreateTicketForm";
import type { FormValues } from "../constants/types";
import useCreateTicketMutation from "../hooks/useCreateTickerMutation";

export const CreateTicket = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useCreateTicketForm();

  const { mutateAsync: doCreateTicket, isPending } = useCreateTicketMutation();

  const onSubmit = async (data: FormValues) => {
    if (isPending) return;
    await doCreateTicket(data);
  };

  return (
    <ModalBase modalId="create-ticket">
      <ModalBase.Content className="flex items-center justify-center p-6 max-md:!px-1">
        <Card className="!shadow-none w-full max-w-2xl max-h-full border-none overflow-y-auto">
          <Card.Title>ایجاد تیکت جدید</Card.Title>
          <Card.Content>
            <TicketForm
              register={register}
              handleSubmit={handleSubmit}
              watch={watch}
              setValue={setValue}
              errors={errors}
              onSubmit={onSubmit}
              isLoading={isPending}
            />
          </Card.Content>
        </Card>
      </ModalBase.Content>
    </ModalBase>
  );
};

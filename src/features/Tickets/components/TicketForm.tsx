import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import TicketSelectInput from "./TicketSelectInput";
import {
  ticketPriorities,
  ticketStatuses,
  ticketTypes,
  type FormValues,
  type TicketPriority,
  type TicketStatus,
  type TicketType,
} from "../constants/types";
import { Button } from "@/components/ui/button";
import type {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

interface TicketProps {
  handleSubmit: UseFormHandleSubmit<FormValues>;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  onSubmit: (data: FormValues) => void;
  isLoading?: boolean;
}

function TicketForm({
  handleSubmit,
  register,
  errors,
  watch,
  setValue,
  onSubmit,
  isLoading = false,
}: TicketProps) {
  return (
    <form
      className="flex flex-col  gap-4 max-md:gap-2 items-stretch"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        placeholder="عنوان"
        {...register("title")}
        error={errors.title?.message}
        className="min-w-full"
      />
      <Textarea
        placeholder="توضیحات"
        {...register("description")}
        error={errors.description?.message}
      />

      <div className="flex gap-1 items-center flex-wrap w-full justify-between">
        <TicketSelectInput
          name="status"
          options={ticketStatuses}
          placeholder="انتخاب وضعیت تیکت"
          value={watch("status")}
          onChange={(val) => setValue("status", val as TicketStatus)}
          error={errors.status?.message}
        />

        <TicketSelectInput
          name="priority"
          options={ticketPriorities}
          placeholder="انتخاب اولویت تیکت"
          value={watch("priority")}
          onChange={(val) => setValue("priority", val as TicketPriority)}
          error={errors.priority?.message}
        />

        <TicketSelectInput
          name="type"
          options={ticketTypes}
          placeholder="انتخاب نوع تیکت"
          value={watch("type")}
          onChange={(val) => setValue("type", val as TicketType)}
          error={errors.type?.message}
        />
      </div>

      <Button type="submit" isLoading={isLoading}>
        ثبت
      </Button>
    </form>
  );
}

export default TicketForm;

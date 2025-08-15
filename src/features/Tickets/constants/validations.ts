import { z } from "zod";
import { ticketPriorities, ticketStatuses, ticketTypes } from "./types";

export const ticketSchema = z.object({
  title: z.string().nonempty("عنوان الزامی است"),

  description: z.string().optional().nullable(),

  status: z.enum(ticketStatuses, "وضعیت انتخاب شده معتبر نیست"),

  priority: z.enum(ticketPriorities, "اولویت انتخاب شده معتبر نیست"),

  type: z.enum(ticketTypes, "نوع انتخاب شده معتبر نیست"),
});

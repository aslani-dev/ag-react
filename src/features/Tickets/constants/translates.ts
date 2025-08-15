import type { TicketPriority, TicketStatus, TicketType } from "./types";

export const ticketPersian: Record<
  TicketPriority | TicketStatus | TicketType,
  string
> = {
  open: "باز",
  "in-progress": "در حال انجام",
  resolved: "حل شده",
  closed: "بسته شده",

  low: "کم",
  medium: "متوسط",
  high: "زیاد",
  critical: "بحرانی",

  bug: "باگ",
  feature: "ویژگی",
  support: "پشتیبانی",
  other: "سایر",
};

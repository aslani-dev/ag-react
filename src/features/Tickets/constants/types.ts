export type TicketStatus = "open" | "in-progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "critical";
export type TicketType = "bug" | "feature" | "support" | "other";

export interface Ticket {
  id: string;
  title: string;
  description?: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  type: TicketType;
  createdAt: string;
}

export type TicketRow = Ticket & {
  actions: Ticket;
};

export const ticketStatuses: TicketStatus[] = [
  "open",
  "in-progress",
  "resolved",
  "closed",
];

export const ticketPriorities: TicketPriority[] = [
  "low",
  "medium",
  "high",
  "critical",
];

export const ticketTypes: TicketType[] = ["bug", "feature", "support", "other"];
export type FormValues = Omit<Ticket, "createdAt" | "id">;

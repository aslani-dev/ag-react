export const baseUrl: string = "http://localhost:3000/api/";

export const getTicketsUrl: string = `tickets`;
export const deleteTicketsUrl: (id: string) => string = (id: string) =>
  `tickets/${id}`;

export const patchTicketsUrl: (id: string) => string = (id: string) =>
  `tickets/${id}`;
export const postTicketUrl = "tickets";

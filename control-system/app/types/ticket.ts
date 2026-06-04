type TicketStatus = "new" | "open" | "pending";

type Ticket = {
  id: number;
  subject: string;
  requester: string;
  time: string;
  intent: string;
  status: TicketStatus;
  message: string;
};
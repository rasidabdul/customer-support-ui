export interface TicketRequest {
  customer_query: string;
  customer_email?: string;
  ticket_id?: string;
}

export interface TicketResponse {
  ticket_id: string;
  category: TicketCategory;
  final_response: string;
  needs_escalation: boolean;
  priority: Priority;
  timestamp: string;
  conversation_history?: string[];
}

export type TicketCategory = 'TECHNICAL' | 'BILLING' | 'GENERAL';
export type Priority = 'low' | 'medium' | 'high';

export interface HealthResponse {
  status: string;
  version: string;
  timestamp: string;
}

export interface ApiInfo {
  message: string;
  version: string;
  endpoints: Record<string, string>;
}

export interface StoredTicket extends TicketResponse {
  customer_query: string;
  customer_email?: string;
}

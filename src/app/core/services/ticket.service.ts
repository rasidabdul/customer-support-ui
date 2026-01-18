import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TicketRequest, TicketResponse, StoredTicket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private readonly apiUrl = environment.apiUrl;
  private readonly storageKey = 'customer_support_tickets';

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {}

  processTicket(request: TicketRequest): Observable<TicketResponse> {
    this.loadingSubject.next(true);

    return this.http
      .post<TicketResponse>(`${this.apiUrl}/api/v1/tickets/process`, request)
      .pipe(
        tap({
          next: (response) => {
            this.storeTicket(request, response);
            this.loadingSubject.next(false);
          },
          error: () => {
            this.loadingSubject.next(false);
          }
        })
      );
  }

  private storeTicket(request: TicketRequest, response: TicketResponse): void {
    const storedTicket: StoredTicket = {
      ...response,
      customer_query: request.customer_query,
      customer_email: request.customer_email
    };

    const tickets = this.getStoredTickets();
    tickets.unshift(storedTicket);

    // Keep only the last 50 tickets
    const trimmedTickets = tickets.slice(0, 50);
    localStorage.setItem(this.storageKey, JSON.stringify(trimmedTickets));
  }

  getStoredTickets(): StoredTicket[] {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as StoredTicket[];
    } catch {
      return [];
    }
  }

  getStoredTicketById(ticketId: string): StoredTicket | undefined {
    const tickets = this.getStoredTickets();
    return tickets.find(t => t.ticket_id === ticketId);
  }

  clearHistory(): void {
    localStorage.removeItem(this.storageKey);
  }
}

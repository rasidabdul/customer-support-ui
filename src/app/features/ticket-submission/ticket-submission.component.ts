import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketFormComponent } from './ticket-form/ticket-form.component';
import { TicketResultComponent } from './ticket-result/ticket-result.component';
import { TicketRequest, TicketResponse } from '../../core/models/ticket.model';
import { TicketService } from '../../core/services/ticket.service';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-ticket-submission',
  standalone: true,
  imports: [
    CommonModule,
    TicketFormComponent,
    TicketResultComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <div class="container">
      <h1 class="page-title">Submit Support Ticket</h1>
      <p class="page-subtitle">
        Describe your issue below and our AI-powered system will assist you.
      </p>

      <div class="content-grid">
        <div class="form-section">
          <app-ticket-form
            (submitTicket)="onSubmitTicket($event)"
            (clearForm)="onClearForm()"
            [isLoading]="isLoading">
          </app-ticket-form>
        </div>

        @if (ticketResponse) {
          <div class="result-section">
            <app-ticket-result
              [response]="ticketResponse"
              [customerQuery]="lastQuery">
            </app-ticket-result>
          </div>
        }
      </div>

      @if (isLoading) {
        <app-loading-spinner message="Processing your ticket..."></app-loading-spinner>
      }
    </div>
  `,
  styles: [`
    .page-title {
      font-size: 28px;
      font-weight: 500;
      margin-bottom: 8px;
      color: #1976d2;
    }

    .page-subtitle {
      color: rgba(0, 0, 0, 0.6);
      margin-bottom: 24px;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;

      @media (max-width: 992px) {
        grid-template-columns: 1fr;
      }
    }

    .form-section,
    .result-section {
      min-width: 0;
    }
  `]
})
export class TicketSubmissionComponent {
  ticketResponse: TicketResponse | null = null;
  isLoading = false;
  lastQuery = '';

  constructor(private ticketService: TicketService) {
    this.ticketService.loading$.subscribe(loading => {
      this.isLoading = loading;
    });
  }

  onSubmitTicket(request: TicketRequest): void {
    this.lastQuery = request.customer_query;
    this.ticketService.processTicket(request).subscribe({
      next: (response) => {
        this.ticketResponse = response;
      },
      error: () => {
        this.ticketResponse = null;
      }
    });
  }

  onClearForm(): void {
    this.ticketResponse = null;
    this.lastQuery = '';
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TicketService } from '../../core/services/ticket.service';
import { StoredTicket, TicketCategory, Priority } from '../../core/models/ticket.model';
import { ConfirmDialogComponent } from '../dashboard/confirm-dialog.component';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatExpansionModule,
    MatDialogModule,
    MatSnackBarModule,
    ConfirmDialogComponent
  ],
  template: `
    <div class="container">
      <div class="header-row">
        <div>
          <h1 class="page-title">Ticket History</h1>
          <p class="page-subtitle">View your previously submitted tickets</p>
        </div>
        @if (tickets.length > 0) {
          <button mat-stroked-button color="warn" (click)="confirmClear()">
            <mat-icon>delete_sweep</mat-icon>
            Clear History
          </button>
        }
      </div>

      @if (tickets.length > 0) {
        <mat-accordion class="tickets-list" multi>
          @for (ticket of tickets; track ticket.ticket_id) {
            <mat-expansion-panel>
              <mat-expansion-panel-header>
                <mat-panel-title>
                  <span class="ticket-id">{{ ticket.ticket_id }}</span>
                </mat-panel-title>
                <mat-panel-description>
                  <div class="badges-inline">
                    <mat-chip [ngClass]="getCategoryClass(ticket.category)" class="small-chip">
                      {{ ticket.category }}
                    </mat-chip>
                    <mat-chip [ngClass]="getPriorityClass(ticket.priority)" class="small-chip">
                      {{ ticket.priority | uppercase }}
                    </mat-chip>
                    @if (ticket.needs_escalation) {
                      <mat-chip class="escalation-chip small-chip">
                        <mat-icon>warning</mat-icon>
                      </mat-chip>
                    }
                  </div>
                  <span class="timestamp">{{ formatTimestamp(ticket.timestamp) }}</span>
                </mat-panel-description>
              </mat-expansion-panel-header>

              <div class="ticket-details">
                <div class="detail-section">
                  <h4>Customer Query</h4>
                  <p class="query-text">{{ ticket.customer_query }}</p>
                </div>

                @if (ticket.customer_email) {
                  <div class="detail-section">
                    <h4>Email</h4>
                    <p>{{ ticket.customer_email }}</p>
                  </div>
                }

                <div class="detail-section">
                  <h4>Response</h4>
                  <div class="response-card">{{ ticket.final_response }}</div>
                </div>

                @if (ticket.conversation_history && ticket.conversation_history.length > 0) {
                  <div class="detail-section">
                    <h4>Processing Steps</h4>
                    <div class="timeline">
                      @for (step of ticket.conversation_history; track $index) {
                        <div class="timeline-item">
                          <span class="step-badge">{{ getStepLabel(step) }}</span>
                          <p class="step-text">{{ getStepContent(step) }}</p>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            </mat-expansion-panel>
          }
        </mat-accordion>
      } @else {
        <mat-card class="empty-state">
          <mat-card-content>
            <mat-icon class="empty-icon">inbox</mat-icon>
            <h3>No Tickets Yet</h3>
            <p>Your submitted tickets will appear here</p>
          </mat-card-content>
        </mat-card>
      }
    </div>
  `,
  styles: [`
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;

      button {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .page-title {
      font-size: 28px;
      font-weight: 500;
      margin-bottom: 8px;
      color: #1976d2;
    }

    .page-subtitle {
      color: rgba(0, 0, 0, 0.6);
      margin: 0;
    }

    .tickets-list {
      display: block;
    }

    mat-expansion-panel {
      margin-bottom: 8px;
    }

    .ticket-id {
      font-family: monospace;
      font-weight: 500;
    }

    mat-panel-description {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .badges-inline {
      display: flex;
      gap: 8px;
    }

    .small-chip {
      transform: scale(0.85);

      mat-icon {
        font-size: 14px;
        width: 14px;
        height: 14px;
      }
    }

    .timestamp {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.54);
    }

    .ticket-details {
      padding: 16px 0;
    }

    .detail-section {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      h4 {
        font-size: 14px;
        font-weight: 500;
        color: rgba(0, 0, 0, 0.6);
        margin-bottom: 8px;
      }

      p {
        margin: 0;
        color: rgba(0, 0, 0, 0.87);
      }
    }

    .query-text {
      background-color: #f5f5f5;
      padding: 12px;
      border-radius: 4px;
      white-space: pre-wrap;
    }

    .response-card {
      background-color: #fafafa;
      border-left: 4px solid #1976d2;
      padding: 16px;
      white-space: pre-wrap;
      line-height: 1.6;
      border-radius: 0 4px 4px 0;
    }

    .timeline {
      padding-left: 8px;
    }

    .timeline-item {
      position: relative;
      padding-left: 24px;
      padding-bottom: 12px;
      border-left: 2px solid #e0e0e0;

      &:last-child {
        padding-bottom: 0;
        border-left-color: transparent;
      }

      &::before {
        content: '';
        position: absolute;
        left: -6px;
        top: 4px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #1976d2;
      }
    }

    .step-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 500;
      background-color: #e3f2fd;
      color: #1976d2;
      padding: 2px 6px;
      border-radius: 4px;
      margin-bottom: 4px;
    }

    .step-text {
      font-size: 13px;
      color: rgba(0, 0, 0, 0.7);
    }

    .empty-state {
      mat-card-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 64px !important;
        text-align: center;
      }

      .empty-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        color: rgba(0, 0, 0, 0.26);
        margin-bottom: 16px;
      }

      h3 {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 8px;
        color: rgba(0, 0, 0, 0.87);
      }

      p {
        color: rgba(0, 0, 0, 0.6);
        margin: 0;
      }
    }

    :host ::ng-deep {
      .category-technical {
        --mdc-chip-elevated-container-color: #2196f3;
        --mdc-chip-label-text-color: white;
      }

      .category-billing {
        --mdc-chip-elevated-container-color: #4caf50;
        --mdc-chip-label-text-color: white;
      }

      .category-general {
        --mdc-chip-elevated-container-color: #9c27b0;
        --mdc-chip-label-text-color: white;
      }

      .priority-high {
        --mdc-chip-elevated-container-color: #f44336;
        --mdc-chip-label-text-color: white;
      }

      .priority-medium {
        --mdc-chip-elevated-container-color: #ff9800;
        --mdc-chip-label-text-color: white;
      }

      .priority-low {
        --mdc-chip-elevated-container-color: #9e9e9e;
        --mdc-chip-label-text-color: white;
      }

      .escalation-chip {
        --mdc-chip-elevated-container-color: #ffebee;
        --mdc-chip-label-text-color: #f44336;
      }
    }

    @media (max-width: 576px) {
      .header-row {
        flex-direction: column;

        button {
          width: 100%;
        }
      }
    }
  `]
})
export class HistoryComponent implements OnInit {
  tickets: StoredTicket[] = [];

  constructor(
    private ticketService: TicketService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.tickets = this.ticketService.getStoredTickets();
  }

  getCategoryClass(category: TicketCategory): string {
    return `category-${category.toLowerCase()}`;
  }

  getPriorityClass(priority: Priority): string {
    return `priority-${priority}`;
  }

  formatTimestamp(timestamp: string): string {
    return new Date(timestamp).toLocaleString();
  }

  getStepLabel(step: string): string {
    const match = step.match(/^\[([A-Z_]+)\]/);
    return match ? match[1] : 'STEP';
  }

  getStepContent(step: string): string {
    return step.replace(/^\[[A-Z_]+\]\s*/, '');
  }

  confirmClear(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Clear History',
        message: 'Are you sure you want to clear all ticket history? This action cannot be undone.',
        confirmText: 'Clear',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.ticketService.clearHistory();
        this.tickets = [];
        this.snackBar.open('History cleared', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      }
    });
  }
}

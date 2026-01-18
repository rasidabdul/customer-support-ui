import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TicketResponse, TicketCategory, Priority } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-ticket-result',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatChipsModule,
    MatExpansionModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  template: `
    <mat-card class="result-card">
      <mat-card-header>
        <mat-card-title class="result-title">
          <mat-icon class="success-icon">check_circle</mat-icon>
          Ticket Processed
        </mat-card-title>
      </mat-card-header>

      <mat-card-content>
        <div class="ticket-id-row">
          <span class="ticket-id">{{ response.ticket_id }}</span>
          <button
            mat-icon-button
            matTooltip="Copy Ticket ID"
            (click)="copyTicketId()">
            <mat-icon>content_copy</mat-icon>
          </button>
        </div>

        <div class="badges-row">
          <mat-chip [ngClass]="getCategoryClass(response.category)">
            {{ response.category }}
          </mat-chip>
          <mat-chip [ngClass]="getPriorityClass(response.priority)">
            {{ response.priority | uppercase }}
          </mat-chip>
          @if (response.needs_escalation) {
            <mat-chip class="escalation-chip">
              <mat-icon>warning</mat-icon>
              ESCALATED
            </mat-chip>
          } @else {
            <mat-chip class="resolved-chip">
              <mat-icon>check</mat-icon>
              RESOLVED
            </mat-chip>
          }
        </div>

        <div class="response-section">
          <h3>Response</h3>
          <div class="response-card">{{ response.final_response }}</div>
        </div>

        @if (response.conversation_history && response.conversation_history.length > 0) {
          <mat-expansion-panel class="history-panel">
            <mat-expansion-panel-header>
              <mat-panel-title>
                <mat-icon>history</mat-icon>
                Processing Timeline ({{ response.conversation_history.length }} steps)
              </mat-panel-title>
            </mat-expansion-panel-header>

            <div class="timeline">
              @for (step of response.conversation_history; track $index) {
                <div class="timeline-item">
                  <div class="timeline-content">
                    <span class="step-badge">{{ getStepLabel(step) }}</span>
                    <p class="step-text">{{ getStepContent(step) }}</p>
                  </div>
                </div>
              }
            </div>
          </mat-expansion-panel>
        }

        <div class="timestamp">
          Processed at: {{ formatTimestamp(response.timestamp) }}
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .result-card {
      animation: fadeIn 0.3s ease-in;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .result-title {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #4caf50;
    }

    .success-icon {
      color: #4caf50;
    }

    .ticket-id-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
    }

    .ticket-id {
      font-size: 18px;
      font-weight: 500;
      font-family: monospace;
      background-color: #f5f5f5;
      padding: 8px 16px;
      border-radius: 4px;
    }

    .badges-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 24px;

      mat-chip {
        mat-icon {
          font-size: 16px;
          width: 16px;
          height: 16px;
          margin-right: 4px;
        }
      }
    }

    .response-section {
      margin-bottom: 24px;

      h3 {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 12px;
        color: rgba(0, 0, 0, 0.87);
      }
    }

    .response-card {
      background-color: #fafafa;
      border-left: 4px solid #1976d2;
      padding: 16px;
      white-space: pre-wrap;
      line-height: 1.6;
      border-radius: 0 4px 4px 0;
    }

    .history-panel {
      margin-bottom: 16px;

      mat-panel-title {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .timeline {
      padding: 16px 0;
    }

    .timeline-item {
      position: relative;
      padding-left: 24px;
      padding-bottom: 16px;
      border-left: 2px solid #e0e0e0;
      margin-left: 8px;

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
      font-size: 12px;
      font-weight: 500;
      background-color: #e3f2fd;
      color: #1976d2;
      padding: 2px 8px;
      border-radius: 4px;
      margin-bottom: 4px;
    }

    .step-text {
      margin: 0;
      color: rgba(0, 0, 0, 0.7);
      font-size: 14px;
    }

    .timestamp {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.54);
      text-align: right;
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

      .resolved-chip {
        --mdc-chip-elevated-container-color: #e8f5e9;
        --mdc-chip-label-text-color: #4caf50;
      }
    }
  `]
})
export class TicketResultComponent {
  @Input() response!: TicketResponse;
  @Input() customerQuery = '';

  constructor(private snackBar: MatSnackBar) {}

  getCategoryClass(category: TicketCategory): string {
    return `category-${category.toLowerCase()}`;
  }

  getPriorityClass(priority: Priority): string {
    return `priority-${priority}`;
  }

  copyTicketId(): void {
    navigator.clipboard.writeText(this.response.ticket_id).then(() => {
      this.snackBar.open('Ticket ID copied to clipboard', 'Close', {
        duration: 2000,
        panelClass: ['success-snackbar']
      });
    });
  }

  getStepLabel(step: string): string {
    const match = step.match(/^\[([A-Z_]+)\]/);
    return match ? match[1] : 'STEP';
  }

  getStepContent(step: string): string {
    return step.replace(/^\[[A-Z_]+\]\s*/, '');
  }

  formatTimestamp(timestamp: string): string {
    return new Date(timestamp).toLocaleString();
  }
}

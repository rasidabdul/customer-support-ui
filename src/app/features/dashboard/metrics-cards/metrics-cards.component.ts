import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MetricsResponse } from '../../../core/models/metrics.model';

@Component({
  selector: 'app-metrics-cards',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule],
  template: `
    <div class="metrics-grid">
      <mat-card class="metric-card">
        <mat-card-content>
          <div class="metric-icon total">
            <mat-icon>confirmation_number</mat-icon>
          </div>
          <div class="metric-info">
            <span class="metric-value">{{ metrics.total_tickets }}</span>
            <span class="metric-label">Total Tickets</span>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="metric-card">
        <mat-card-content>
          <div class="metric-icon automation">
            <mat-icon>smart_toy</mat-icon>
          </div>
          <div class="metric-info">
            <span class="metric-value">{{ metrics.automation_rate | number:'1.1-1' }}%</span>
            <span class="metric-label">Automation Rate</span>
            <mat-progress-bar
              mode="determinate"
              [value]="metrics.automation_rate"
              color="accent">
            </mat-progress-bar>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="metric-card">
        <mat-card-content>
          <div class="metric-icon time">
            <mat-icon>schedule</mat-icon>
          </div>
          <div class="metric-info">
            <span class="metric-value">{{ metrics.average_response_time | number:'1.1-1' }}s</span>
            <span class="metric-label">Avg Response Time</span>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="metric-card">
        <mat-card-content>
          <div class="metric-icon escalated">
            <mat-icon>priority_high</mat-icon>
          </div>
          <div class="metric-info">
            <span class="metric-value">{{ metrics.escalated_tickets }}</span>
            <span class="metric-label">Escalated Tickets</span>
            @if (metrics.total_tickets > 0) {
              <span class="metric-percent">
                {{ (metrics.escalated_tickets / metrics.total_tickets * 100) | number:'1.1-1' }}%
              </span>
            }
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;

      @media (max-width: 992px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 576px) {
        grid-template-columns: 1fr;
      }
    }

    .metric-card {
      mat-card-content {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 16px !important;
      }
    }

    .metric-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      mat-icon {
        color: white;
        font-size: 24px;
        width: 24px;
        height: 24px;
      }

      &.total {
        background: linear-gradient(135deg, #1976d2, #42a5f5);
      }

      &.automation {
        background: linear-gradient(135deg, #00bcd4, #4dd0e1);
      }

      &.time {
        background: linear-gradient(135deg, #9c27b0, #ba68c8);
      }

      &.escalated {
        background: linear-gradient(135deg, #f44336, #ef5350);
      }
    }

    .metric-info {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .metric-value {
      font-size: 28px;
      font-weight: 500;
      color: rgba(0, 0, 0, 0.87);
      line-height: 1.2;
    }

    .metric-label {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.6);
      margin-bottom: 8px;
    }

    .metric-percent {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.54);
    }

    mat-progress-bar {
      border-radius: 4px;
    }
  `]
})
export class MetricsCardsComponent {
  @Input() metrics!: MetricsResponse;
}

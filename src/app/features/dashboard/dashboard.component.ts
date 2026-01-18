import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MetricsCardsComponent } from './metrics-cards/metrics-cards.component';
import { CategoryChartComponent } from './category-chart/category-chart.component';
import { MetricsService } from '../../core/services/metrics.service';
import { MetricsResponse } from '../../core/models/metrics.model';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from './confirm-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MetricsCardsComponent,
    CategoryChartComponent,
    LoadingSpinnerComponent,
    ConfirmDialogComponent
  ],
  template: `
    <div class="container">
      <div class="header-row">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Monitor your support system performance</p>
        </div>
        <div class="action-buttons">
          <button mat-raised-button color="primary" (click)="refreshMetrics()">
            <mat-icon>refresh</mat-icon>
            Refresh
          </button>
          <button mat-stroked-button color="warn" (click)="confirmReset()">
            <mat-icon>restart_alt</mat-icon>
            Reset Metrics
          </button>
        </div>
      </div>

      @if (isLoading) {
        <app-loading-spinner message="Loading metrics..."></app-loading-spinner>
      } @else if (metrics) {
        <app-metrics-cards [metrics]="metrics"></app-metrics-cards>

        <div class="chart-section">
          <h2>Category Distribution</h2>
          <app-category-chart [distribution]="metrics.category_distribution"></app-category-chart>
        </div>
      } @else if (error) {
        <div class="error-state">
          <mat-icon class="error-icon">error_outline</mat-icon>
          <p>Failed to load metrics</p>
          <button mat-raised-button color="primary" (click)="refreshMetrics()">
            Try Again
          </button>
        </div>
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

    .action-buttons {
      display: flex;
      gap: 12px;

      button {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .chart-section {
      margin-top: 32px;

      h2 {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 16px;
        color: rgba(0, 0, 0, 0.87);
      }
    }

    .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px;
      text-align: center;

      .error-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        color: #f44336;
        margin-bottom: 16px;
      }

      p {
        font-size: 18px;
        color: rgba(0, 0, 0, 0.6);
        margin-bottom: 24px;
      }
    }

    @media (max-width: 576px) {
      .header-row {
        flex-direction: column;
      }

      .action-buttons {
        width: 100%;
        flex-direction: column;

        button {
          width: 100%;
        }
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  metrics: MetricsResponse | null = null;
  isLoading = false;
  error = false;

  constructor(
    private metricsService: MetricsService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.refreshMetrics();
  }

  refreshMetrics(): void {
    this.isLoading = true;
    this.error = false;

    this.metricsService.getMetrics().subscribe({
      next: (data) => {
        this.metrics = data;
        this.isLoading = false;
      },
      error: () => {
        this.error = true;
        this.isLoading = false;
      }
    });
  }

  confirmReset(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Reset Metrics',
        message: 'Are you sure you want to reset all metrics? This action cannot be undone.',
        confirmText: 'Reset',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.resetMetrics();
      }
    });
  }

  private resetMetrics(): void {
    this.metricsService.resetMetrics().subscribe({
      next: () => {
        this.snackBar.open('Metrics reset successfully', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        this.refreshMetrics();
      },
      error: () => {
        this.snackBar.open('Failed to reset metrics', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}

import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NgxChartsModule, LegendPosition, Color, ScaleType } from '@swimlane/ngx-charts';
import { CategoryDistribution, ChartData } from '../../../core/models/metrics.model';

@Component({
  selector: 'app-category-chart',
  standalone: true,
  imports: [CommonModule, MatCardModule, NgxChartsModule],
  template: `
    <mat-card class="chart-card">
      <mat-card-content>
        @if (chartData.length > 0 && hasData) {
          <div class="chart-container">
            <ngx-charts-pie-chart
              [view]="[400, 300]"
              [results]="chartData"
              [legend]="true"
              [legendTitle]="'Categories'"
              [legendPosition]="legendPosition"
              [labels]="true"
              [doughnut]="true"
              [arcWidth]="0.4"
              [scheme]="colorScheme"
              [animations]="true">
            </ngx-charts-pie-chart>
          </div>
        } @else {
          <div class="no-data">
            <p>No ticket data available yet</p>
          </div>
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .chart-card {
      mat-card-content {
        padding: 16px !important;
      }
    }

    .chart-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 300px;
    }

    .no-data {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 200px;

      p {
        color: rgba(0, 0, 0, 0.54);
        font-size: 16px;
      }
    }

    @media (max-width: 576px) {
      .chart-container {
        overflow-x: auto;
      }
    }
  `]
})
export class CategoryChartComponent implements OnChanges {
  @Input() distribution!: CategoryDistribution;

  chartData: ChartData[] = [];
  hasData = false;
  legendPosition: LegendPosition = LegendPosition.Right;

  colorScheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#2196f3', '#4caf50', '#9c27b0']
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['distribution'] && this.distribution) {
      this.updateChartData();
    }
  }

  private updateChartData(): void {
    this.chartData = [
      { name: 'Technical', value: this.distribution.TECHNICAL || 0 },
      { name: 'Billing', value: this.distribution.BILLING || 0 },
      { name: 'General', value: this.distribution.GENERAL || 0 }
    ];

    this.hasData = this.chartData.some(item => item.value > 0);
  }
}

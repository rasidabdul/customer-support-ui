import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { HealthService } from '../../../core/services/health.service';

@Component({
  selector: 'app-health-indicator',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatTooltipModule, MatButtonModule],
  template: `
    <button
      mat-icon-button
      [matTooltip]="(isHealthy$ | async) ? 'API Connected' : 'API Disconnected'"
      (click)="refresh()">
      <mat-icon
        [ngClass]="{
          'health-connected': (isHealthy$ | async),
          'health-disconnected': !(isHealthy$ | async)
        }">
        {{ (isHealthy$ | async) ? 'wifi' : 'wifi_off' }}
      </mat-icon>
    </button>
  `,
  styles: [`
    button {
      color: white;
    }

    .health-connected {
      color: #81c784 !important;
    }

    .health-disconnected {
      color: #ef5350 !important;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
  `]
})
export class HealthIndicatorComponent implements OnInit {
  isHealthy$ = this.healthService.healthy$;

  constructor(private healthService: HealthService) {}

  ngOnInit(): void {
    // Health check is started by AppComponent
  }

  refresh(): void {
    this.healthService.refreshHealth();
  }
}

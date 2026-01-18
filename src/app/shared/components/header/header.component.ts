import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HealthIndicatorComponent } from '../health-indicator/health-indicator.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    HealthIndicatorComponent
  ],
  template: `
    <mat-toolbar color="primary" class="header-toolbar">
      <div class="toolbar-content">
        <div class="brand">
          <mat-icon class="brand-icon">support_agent</mat-icon>
          <span class="brand-title">Customer Support AI</span>
        </div>

        <nav class="nav-links">
          <a
            mat-button
            routerLink="/"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }">
            <mat-icon>add_circle</mat-icon>
            <span class="nav-text">Submit Ticket</span>
          </a>
          <a
            mat-button
            routerLink="/dashboard"
            routerLinkActive="active">
            <mat-icon>dashboard</mat-icon>
            <span class="nav-text">Dashboard</span>
          </a>
          <a
            mat-button
            routerLink="/history"
            routerLinkActive="active">
            <mat-icon>history</mat-icon>
            <span class="nav-text">History</span>
          </a>
        </nav>

        <app-health-indicator></app-health-indicator>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header-toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .toolbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .brand-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .brand-title {
      font-size: 20px;
      font-weight: 500;

      @media (max-width: 576px) {
        display: none;
      }
    }

    .nav-links {
      display: flex;
      gap: 8px;

      a {
        display: flex;
        align-items: center;
        gap: 6px;
        color: rgba(255, 255, 255, 0.9);
        text-decoration: none;
        padding: 8px 16px;
        border-radius: 4px;
        transition: background-color 0.2s;

        &:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        &.active {
          background-color: rgba(255, 255, 255, 0.2);
          color: white;
        }

        mat-icon {
          font-size: 20px;
          width: 20px;
          height: 20px;
        }
      }

      @media (max-width: 768px) {
        .nav-text {
          display: none;
        }

        a {
          padding: 8px 12px;
        }
      }
    }
  `]
})
export class HeaderComponent {}

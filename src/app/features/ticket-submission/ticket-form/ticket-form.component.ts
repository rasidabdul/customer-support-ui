import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TicketRequest } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>
          <mat-icon class="header-icon">support_agent</mat-icon>
          New Support Request
        </mat-card-title>
      </mat-card-header>

      <mat-card-content>
        <form [formGroup]="ticketForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Describe your issue</mat-label>
            <textarea
              matInput
              formControlName="customer_query"
              rows="6"
              placeholder="Please describe your issue in detail...">
            </textarea>
            <mat-hint align="end">
              {{ ticketForm.get('customer_query')?.value?.length || 0 }} / 10 min characters
            </mat-hint>
            @if (ticketForm.get('customer_query')?.hasError('required') && ticketForm.get('customer_query')?.touched) {
              <mat-error>Please describe your issue</mat-error>
            }
            @if (ticketForm.get('customer_query')?.hasError('minlength') && ticketForm.get('customer_query')?.touched) {
              <mat-error>Description must be at least 10 characters</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email (optional)</mat-label>
            <input
              matInput
              type="email"
              formControlName="customer_email"
              placeholder="your.email@example.com">
            <mat-icon matSuffix>email</mat-icon>
            @if (ticketForm.get('customer_email')?.hasError('email') && ticketForm.get('customer_email')?.touched) {
              <mat-error>Please enter a valid email address</mat-error>
            }
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Ticket ID (optional)</mat-label>
            <input
              matInput
              formControlName="ticket_id"
              placeholder="TKT-XXXXXXXX">
            <mat-icon matSuffix>confirmation_number</mat-icon>
            <mat-hint>Enter existing ticket ID for follow-up</mat-hint>
          </mat-form-field>

          <div class="button-row">
            <button
              mat-raised-button
              color="primary"
              type="submit"
              [disabled]="ticketForm.invalid || isLoading">
              <mat-icon>send</mat-icon>
              Submit Ticket
            </button>
            <button
              mat-stroked-button
              type="button"
              (click)="onClear()"
              [disabled]="isLoading">
              <mat-icon>clear</mat-icon>
              Clear
            </button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    mat-card {
      margin-bottom: 16px;
    }

    mat-card-header {
      margin-bottom: 16px;
    }

    mat-card-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 20px;
    }

    .header-icon {
      color: #1976d2;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .button-row {
      display: flex;
      gap: 12px;
      margin-top: 8px;

      button {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    textarea {
      resize: vertical;
    }
  `]
})
export class TicketFormComponent {
  @Input() isLoading = false;
  @Output() submitTicket = new EventEmitter<TicketRequest>();
  @Output() clearForm = new EventEmitter<void>();

  ticketForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.ticketForm = this.fb.group({
      customer_query: ['', [Validators.required, Validators.minLength(10)]],
      customer_email: ['', [Validators.email]],
      ticket_id: ['']
    });
  }

  onSubmit(): void {
    if (this.ticketForm.valid) {
      const request: TicketRequest = {
        customer_query: this.ticketForm.value.customer_query,
        customer_email: this.ticketForm.value.customer_email || undefined,
        ticket_id: this.ticketForm.value.ticket_id || undefined
      };
      this.submitTicket.emit(request);
    }
  }

  onClear(): void {
    this.ticketForm.reset();
    this.clearForm.emit();
  }
}

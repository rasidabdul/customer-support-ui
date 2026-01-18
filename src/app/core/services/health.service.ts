import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subscription, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HealthResponse } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class HealthService implements OnDestroy {
  private readonly apiUrl = environment.apiUrl;
  private readonly checkInterval = environment.healthCheckInterval;

  private healthySubject = new BehaviorSubject<boolean>(false);
  public healthy$ = this.healthySubject.asObservable();

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private subscription: Subscription | null = null;

  constructor(private http: HttpClient) {}

  checkHealth(): Observable<HealthResponse | null> {
    return this.http.get<HealthResponse>(`${this.apiUrl}/health`).pipe(
      catchError(() => of(null))
    );
  }

  startHealthCheck(): void {
    this.performHealthCheck();

    this.intervalId = setInterval(() => {
      this.performHealthCheck();
    }, this.checkInterval);
  }

  stopHealthCheck(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
  }

  refreshHealth(): void {
    this.performHealthCheck();
  }

  private performHealthCheck(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.subscription = this.checkHealth().subscribe({
      next: (response) => {
        this.healthySubject.next(response !== null && response.status === 'healthy');
      },
      error: () => {
        this.healthySubject.next(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.stopHealthCheck();
  }
}

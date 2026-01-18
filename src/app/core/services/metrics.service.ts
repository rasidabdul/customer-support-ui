import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MetricsResponse } from '../models/metrics.model';

@Injectable({
  providedIn: 'root'
})
export class MetricsService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMetrics(): Observable<MetricsResponse> {
    return this.http.get<MetricsResponse>(`${this.apiUrl}/api/v1/metrics`);
  }

  resetMetrics(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/api/v1/metrics/reset`, {});
  }
}

export interface MetricsResponse {
  total_tickets: number;
  escalated_tickets: number;
  automation_rate: number;
  average_response_time: number;
  category_distribution: CategoryDistribution;
}

export interface CategoryDistribution {
  TECHNICAL: number;
  BILLING: number;
  GENERAL: number;
}

export interface ChartData {
  name: string;
  value: number;
}

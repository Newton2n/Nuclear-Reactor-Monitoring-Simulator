// Reactor TypeScript types

export type OperatingStatus = 'Normal' | 'Warning' | 'Critical' | 'Shutdown';

export type ApiConnectionStatus = 'checking' | 'connected' | 'disconnected';

export interface Reactor {
  id: string;
  name: string;
  core_temperature: number;
  pressure: number;
  cooling_active: boolean;
  is_shutdown: boolean;
  operating_status: OperatingStatus;
}

export interface ReactorActionResponse {
  message: string;
  reactor: Reactor;
}

export interface HealthResponse {
  status: string;
  environment: string;
}

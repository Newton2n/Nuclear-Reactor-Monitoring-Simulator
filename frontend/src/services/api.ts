// Fetch API client

import type {
  HealthResponse,
  Reactor,
  ReactorActionResponse,
} from '@/types/reactor';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

function getBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL environment variable is not set.');
  }
  return API_BASE_URL.replace(/\/+$/, '');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${getBaseUrl()}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = (await response.json().catch(() => null)) as
    | (T & { detail?: string })
    | null;

  if (!response.ok) {
    const message =
      data?.detail || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

// Check API health
export function checkHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health');
}

// Fetch all reactors
export function fetchReactors(): Promise<Reactor[]> {
  return request<Reactor[]>('/api/reactors');
}

// Monitor one reactor
export function monitorReactor(reactorId: string): Promise<Reactor> {
  return request<Reactor>(`/api/reactors/${reactorId}`);
}

// Activate reactor cooling
export function activateCooling(
  reactorId: string
): Promise<ReactorActionResponse> {
  return request<ReactorActionResponse>(`/api/reactors/${reactorId}/cool`, {
    method: 'POST',
  });
}

// Trigger emergency shutdown
export function emergencyShutdown(
  reactorId: string
): Promise<ReactorActionResponse> {
  return request<ReactorActionResponse>(
    `/api/reactors/${reactorId}/emergency-shutdown`,
    {
      method: 'POST',
    }
  );
}

// Reset reactor state
export function resetReactor(
  reactorId: string
): Promise<ReactorActionResponse> {
  return request<ReactorActionResponse>(`/api/reactors/${reactorId}/reset`, {
    method: 'POST',
  });
}

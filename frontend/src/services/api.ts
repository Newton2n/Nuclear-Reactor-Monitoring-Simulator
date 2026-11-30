// Fetch API client

import type {
  HealthResponse,
  Reactor,
  ReactorActionResponse,
} from '@/types/reactor';

const BACKEND_API_URL = 'https://backend-eyyj.vercel.app';

function getBaseUrl(): string {
  return BACKEND_API_URL.replace(/\/+$/, '');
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

// Dashboard header

import type { ApiConnectionStatus } from '@/types/reactor';

interface HeaderProps {
  apiStatus: ApiConnectionStatus;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function Header({
  apiStatus,
  onRefresh,
  isRefreshing,
}: HeaderProps) {
  const statusMap: Record<
    ApiConnectionStatus,
    { label: string; className: string }
  > = {
    connected: { label: 'API Connected', className: 'api-connected' },
    disconnected: { label: 'API Disconnected', className: 'api-disconnected' },
    checking: { label: 'Checking API...', className: 'api-checking' },
  };

  const currentStatus = statusMap[apiStatus] || statusMap.checking;

  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <div className="header-title-row">
          <h1>Reactor Monitor</h1>
          <span className="educational-label">Educational Simulator</span>
        </div>
        <p className="header-subtitle">
          Demonstrating Python OOP: Classes, Objects, Access Modifiers &amp;
          Encapsulation
        </p>
      </div>

      <div className="header-actions">
        <div className={`api-status-pill ${currentStatus.className}`}>
          <span className="status-dot" aria-hidden="true" />
          <span>{currentStatus.label}</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? 'Refreshing...' : 'Refresh All'}
        </button>
      </div>
    </header>
  );
}

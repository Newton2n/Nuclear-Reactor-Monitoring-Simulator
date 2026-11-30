// Operating status badge

import type { OperatingStatus } from '@/types/reactor';

interface StatusBadgeProps {
  status: OperatingStatus | string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = (status || 'unknown').toLowerCase();

  return (
    <span className={`status-badge status-${normalized}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

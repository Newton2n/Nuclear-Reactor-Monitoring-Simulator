// Reactor fleet summary

import type { Reactor } from '@/types/reactor';

interface OverviewProps {
  reactors: Reactor[];
}

export default function Overview({ reactors }: OverviewProps) {
  const total = reactors.length;
  const normal = reactors.filter((r) => r.operating_status === 'Normal').length;
  const warning = reactors.filter(
    (r) => r.operating_status === 'Warning'
  ).length;
  const critical = reactors.filter(
    (r) => r.operating_status === 'Critical'
  ).length;
  const shutdown = reactors.filter((r) => r.is_shutdown).length;

  const stats = [
    { label: 'Total Reactors', value: total, tone: 'accent' },
    { label: 'Normal Reactors', value: normal, tone: 'normal' },
    { label: 'Warning Reactors', value: warning, tone: 'warning' },
    { label: 'Critical Reactors', value: critical, tone: 'critical' },
    { label: 'Shutdown Reactors', value: shutdown, tone: 'shutdown' },
  ];

  return (
    <section className="overview-section" aria-label="Fleet Overview">
      {stats.map((stat) => (
        <div key={stat.label} className={`overview-card tone-${stat.tone}`}>
          <span className="overview-label">{stat.label}</span>
          <strong className="overview-value">{stat.value}</strong>
        </div>
      ))}
    </section>
  );
}

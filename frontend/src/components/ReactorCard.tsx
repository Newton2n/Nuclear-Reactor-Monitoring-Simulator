// Single reactor card

import type { Reactor } from '@/types/reactor';
import StatusBadge from './StatusBadge';

interface ReactorCardProps {
  reactor: Reactor;
  isBusy: boolean;
  onMonitor: (reactorId: string) => void;
  onCool: (reactorId: string) => void;
  onRequestShutdown: (reactor: Reactor) => void;
  onReset: (reactorId: string) => void;
}

export default function ReactorCard({
  reactor,
  isBusy,
  onMonitor,
  onCool,
  onRequestShutdown,
  onReset,
}: ReactorCardProps) {
  return (
    <article className="reactor-card" aria-label={reactor.name}>
      <div className="reactor-card-header">
        <div>
          <h2>{reactor.name}</h2>
          <span className="reactor-id">Object ID: {reactor.id}</span>
        </div>
        <StatusBadge status={reactor.operating_status} />
      </div>

      <dl className="telemetry-grid">
        <div className="telemetry-item">
          <dt>Core Temperature</dt>
          <dd className="telemetry-value">
            {reactor.core_temperature.toFixed(1)} °C
          </dd>
        </div>
        <div className="telemetry-item">
          <dt>Pressure</dt>
          <dd className="telemetry-value">{reactor.pressure.toFixed(1)} bar</dd>
        </div>
        <div className="telemetry-item">
          <dt>Cooling Status</dt>
          <dd>
            <span
              className={`cooling-pill ${
                reactor.cooling_active ? 'cooling-on' : 'cooling-off'
              }`}
            >
              {reactor.cooling_active ? 'Active' : 'Standby'}
            </span>
          </dd>
        </div>
        <div className="telemetry-item">
          <dt>Operating Status</dt>
          <dd>{reactor.operating_status}</dd>
        </div>
      </dl>

      <div className="reactor-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onMonitor(reactor.id)}
          disabled={isBusy}
        >
          Monitor
        </button>
        <button
          type="button"
          className="btn btn-accent"
          onClick={() => onCool(reactor.id)}
          disabled={isBusy || reactor.is_shutdown}
          title={
            reactor.is_shutdown
              ? 'Reset the reactor before activating cooling'
              : 'Reduce simulated core temperature'
          }
        >
          Activate Cooling
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onRequestShutdown(reactor)}
          disabled={isBusy || reactor.is_shutdown}
          title={
            reactor.is_shutdown
              ? 'Reactor is already shut down'
              : 'Trigger simulated emergency shutdown'
          }
        >
          Emergency Shutdown
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onReset(reactor.id)}
          disabled={isBusy}
        >
          Reset
        </button>
      </div>
    </article>
  );
}

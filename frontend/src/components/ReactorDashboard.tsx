'use client';

// Main reactor dashboard

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Overview from '@/components/Overview';
import ReactorCard from '@/components/ReactorCard';
import {
  activateCooling,
  checkHealth,
  emergencyShutdown,
  fetchReactors,
  monitorReactor,
  resetReactor,
} from '@/services/api';
import type { ApiConnectionStatus, Reactor } from '@/types/reactor';

export default function ReactorDashboard() {
  const [reactors, setReactors] = useState<Reactor[]>([]);
  const [apiStatus, setApiStatus] = useState<ApiConnectionStatus>('checking');
  const [isLoading, setIsLoading] = useState(true);
  const [busyReactorId, setBusyReactorId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [actionNotice, setActionNotice] = useState('');
  const [shutdownCandidate, setShutdownCandidate] = useState<Reactor | null>(
    null
  );

  // Fetch reactor data
  async function loadDashboard() {
    setIsLoading(true);
    setErrorMessage('');

    try {
      await checkHealth();
      setApiStatus('connected');
      const data = await fetchReactors();
      setReactors(data);
    } catch (error) {
      setApiStatus('disconnected');
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to connect to the backend API.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  // Update reactor status
  function updateReactorInState(updatedReactor: Reactor) {
    setReactors((prev) =>
      prev.map((item) =>
        item.id === updatedReactor.id ? updatedReactor : item
      )
    );
  }

  async function handleMonitor(reactorId: string) {
    setBusyReactorId(reactorId);
    setErrorMessage('');

    try {
      const updated = await monitorReactor(reactorId);
      updateReactorInState(updated);
      setActionNotice(
        `Monitored ${updated.name}: ${updated.operating_status} (${updated.core_temperature.toFixed(1)} °C, ${updated.pressure.toFixed(1)} bar).`
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to monitor reactor.'
      );
    } finally {
      setBusyReactorId(null);
    }
  }

  async function handleCool(reactorId: string) {
    setBusyReactorId(reactorId);
    setErrorMessage('');

    try {
      const result = await activateCooling(reactorId);
      updateReactorInState(result.reactor);
      setActionNotice(result.message);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to activate cooling.'
      );
    } finally {
      setBusyReactorId(null);
    }
  }

  async function handleConfirmShutdown() {
    if (!shutdownCandidate) return;

    const targetId = shutdownCandidate.id;
    setShutdownCandidate(null);
    setBusyReactorId(targetId);
    setErrorMessage('');

    try {
      const result = await emergencyShutdown(targetId);
      updateReactorInState(result.reactor);
      setActionNotice(result.message);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Failed to trigger emergency shutdown.'
      );
    } finally {
      setBusyReactorId(null);
    }
  }

  async function handleReset(reactorId: string) {
    setBusyReactorId(reactorId);
    setErrorMessage('');

    try {
      const result = await resetReactor(reactorId);
      updateReactorInState(result.reactor);
      setActionNotice(result.message);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to reset reactor.'
      );
    } finally {
      setBusyReactorId(null);
    }
  }

  return (
    <div className="app-shell">
      <div className="dashboard-container">
        <Header
          apiStatus={apiStatus}
          onRefresh={loadDashboard}
          isRefreshing={isLoading}
        />

        {errorMessage && (
          <div className="banner banner-error" role="alert">
            <span>{errorMessage}</span>
            <button
              type="button"
              className="banner-close"
              onClick={() => setErrorMessage('')}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {actionNotice && !errorMessage && (
          <div className="banner banner-info" role="status">
            <span>{actionNotice}</span>
            <button
              type="button"
              className="banner-close"
              onClick={() => setActionNotice('')}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        <Overview reactors={reactors} />

        <section className="reactors-section" aria-label="Simulated Reactors">
          <div className="section-heading">
            <h2>Reactor Units</h2>
            <p>
              Each card represents an independent <code>Reactor</code> object
              managed in Python backend memory.
            </p>
          </div>

          {isLoading && reactors.length === 0 ? (
            <div className="loading-state">
              Loading reactor telemetry from backend...
            </div>
          ) : reactors.length === 0 ? (
            <div className="empty-state">
              No reactor data available. Verify the FastAPI server is running
              and click Refresh All.
            </div>
          ) : (
            <div className="reactor-grid">
              {reactors.map((reactor) => (
                <ReactorCard
                  key={reactor.id}
                  reactor={reactor}
                  isBusy={busyReactorId === reactor.id}
                  onMonitor={handleMonitor}
                  onCool={handleCool}
                  onRequestShutdown={setShutdownCandidate}
                  onReset={handleReset}
                />
              ))}
            </div>
          )}
        </section>

        <section className="info-section" aria-label="Educational Information">
          <h2>About This Educational Simulator</h2>
          <p>
            This application is a fictional educational simulator designed to
            demonstrate Python Object-Oriented Programming (OOP) concepts in a
            working full-stack app. All numbers and thresholds (Normal &lt; 330
            °C, Warning 330–399 °C, Critical ≥ 400 °C) are simplified
            demonstration values, not real nuclear engineering or safety
            thresholds.
          </p>
          <div className="oop-concepts-grid">
            <div className="oop-concept-box">
              <h3>1. Class</h3>
              <p>
                <code>Reactor</code> in <code>app/models/reactor.py</code> is
                the blueprint defining shared attributes and methods.
              </p>
            </div>
            <div className="oop-concept-box">
              <h3>2. Objects</h3>
              <p>
                Alpha, Beta, and Gamma are three separate instances created from{' '}
                <code>Reactor</code>, each holding independent state in memory.
              </p>
            </div>
            <div className="oop-concept-box">
              <h3>3. Access Modifiers</h3>
              <p>
                Public (<code>name</code>, <code>cooling_active</code>,{' '}
                <code>is_shutdown</code>), Protected (<code>_pressure</code>),
                and Private (<code>__core_temperature</code> via name mangling)
                demonstrate encapsulation.
              </p>
            </div>
          </div>
        </section>
      </div>

      {shutdownCandidate && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shutdown-modal-title"
        >
          <div className="modal-dialog">
            <h3 id="shutdown-modal-title">Confirm Emergency Shutdown</h3>
            <p>
              Are you sure you want to trigger an emergency shutdown for{' '}
              <strong>{shutdownCandidate.name}</strong>? Cooling will be
              disabled until the reactor is reset.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShutdownCandidate(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmShutdown}
              >
                Confirm Shutdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

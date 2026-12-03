import React from 'react';
import { FiAward, FiExternalLink } from 'react-icons/fi';

export default function EventsPanel({ events }) {
  return (
    <section id="events" className="cc-panel">
      <div className="cc-section-head">
        <div>
          <h2 className="cc-section-title">Events, Hackathons & Milestones</h2>
          <p className="cc-section-sub">
            Live timeline — new achievements and Data Science learning milestones can be published anytime from Admin Studio.
          </p>
        </div>
        <span className="cc-badge">
          <FiAward size={12} /> {events.length} Logged
        </span>
      </div>

      {events.length === 0 ? (
        <div className="cc-alert">No published milestones yet.</div>
      ) : (
        <div className="cc-events-grid">
          {events.map((ev) => (
            <article key={ev.id} className="cc-event-card">
              <div className="cc-card-meta">
                <span className="cc-badge featured">{ev.tag}</span>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {ev.status === 'draft' && <span className="cc-badge draft">Draft</span>}
                  <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {ev.date}
                  </span>
                </div>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{ev.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', flex: 1 }}>{ev.description}</p>
              {ev.link && (
                <a
                  href={ev.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mono"
                  style={{ fontSize: '0.78rem', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  Reference <FiExternalLink size={12} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

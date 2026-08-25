import React from 'react';
import { Database, GitPullRequest, ShieldCheck, Server } from 'lucide-react';

export const EngineeringPhilosophy: React.FC = () => {
  const principles = [
    {
      icon: <Database size={22} style={{ color: 'var(--color-primary)' }} />,
      title: 'Database as Source of Truth',
      description: 'I design backend workflows around transactional consistency. State changes land in PostgreSQL first — using row-level locking like FOR UPDATE SKIP LOCKED to prevent concurrency races across horizontal workers.'
    },
    {
      icon: <GitPullRequest size={22} style={{ color: 'var(--color-primary)' }} />,
      title: 'Decoupled Asynchronous Execution',
      description: 'Isolating request handling from external downstream latencies using event streams (Redis Streams, Celery). System state remains responsive while background consumer groups handle execution.'
    },
    {
      icon: <ShieldCheck size={22} style={{ color: 'var(--color-primary)' }} />,
      title: 'Idempotency & Resilience',
      description: 'Designing APIs and workers that survive retries, network drops, and worker crashes. Utilizing persistent 64-bit Telegram random IDs, atomic Redis SET NX guards, and dead-letter queue recovery.'
    },
    {
      icon: <Server size={22} style={{ color: 'var(--color-primary)' }} />,
      title: 'Protocol & Container Control',
      description: 'Moving beneath framework abstractions — directly managing persistent TCP connections for MTProto RPC calls and leveraging the Docker Engine API for dynamic container provisioning.'
    }
  ];

  return (
    <section id="architecture" className="section-padding" style={{ borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--color-canvas)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '720px', marginBottom: '48px' }}>
          <span className="caption-uppercase" style={{ display: 'block', marginBottom: '8px' }}>
            Engineering Mindset
          </span>
          <h2 className="display-lg" style={{ marginBottom: '16px' }}>
            How I approach backend systems and architecture
          </h2>
          <p className="body-tracked">
            Rather than treating backend frameworks as black boxes, I focus on the low-level mechanics that keep software correct under failure conditions: transactional boundary management, distributed worker locking, event deduplication, and protocol interactions.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}
        >
          {principles.map((p, idx) => (
            <div key={idx} className="feature-card">
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-canvas-soft)',
                  border: '1px solid var(--color-hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}
              >
                {p.icon}
              </div>
              <h3 className="title-md" style={{ marginBottom: '10px' }}>
                {p.title}
              </h3>
              <p className="body-sm" style={{ color: 'var(--color-body)', lineHeight: 1.6 }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

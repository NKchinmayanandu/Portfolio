import React from 'react';
import { ExternalLink, Box, Server, RefreshCw } from 'lucide-react';
import { GithubIcon } from './Icons';

export const DeploymentPlatformCaseStudy: React.FC = () => {
  const steps = [
    { title: 'API Ingestion', desc: 'FastAPI accepts deployment manifest & validates build configuration.' },
    { title: 'Task Queue', desc: 'Redis queue receives async deployment task with idempotency guard key.' },
    { title: 'Celery Worker', desc: 'Background worker picks task with retry policy & dead-letter queue backup.' },
    { title: 'Docker SDK Engine', desc: 'Direct Docker API container creation, image pull & network bridge setup.' },
    { title: 'Runtime Sandbox', desc: 'Environment variables injected & dynamic free host port assigned.' },
    { title: 'Log Streaming', desc: 'Real-time stdout/stderr log capture piped to PostgreSQL state machine.' }
  ];

  return (
    <section id="deployment-platform" className="section-padding" style={{ borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--color-canvas)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="badge-pill">SECONDARY PROJECT</span>
            <span className="tech-tag">FastAPI</span>
            <span className="tech-tag">PostgreSQL</span>
            <span className="tech-tag">Celery</span>
            <span className="tech-tag">Redis</span>
            <span className="tech-tag">Docker SDK</span>
            <span className="tech-tag">SQLAlchemy 2.0</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <h2 className="display-lg" style={{ marginBottom: '8px' }}>
                Asynchronous Deployment Platform
              </h2>
              <p className="body-tracked" style={{ fontSize: '18px', maxWidth: '780px' }}>
                Container provisioning & deployment orchestration system with async background workers, Docker Engine control, idempotency protection, and container log visibility.
              </p>
            </div>
            
            <a
              href="https://github.com/NKchinmayanandu/deploymentplatform"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
              style={{ whiteSpace: 'nowrap' }}
            >
              <GithubIcon size={16} />
              <span>Inspect Source Code</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Conceptual Pipeline Flow Visualizer */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-card)',
            border: '1px solid var(--color-hairline)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            marginBottom: '32px'
          }}
        >
          <span className="caption-uppercase" style={{ display: 'block', marginBottom: '16px' }}>
            Deployment Execution Lifecycle
          </span>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '12px'
            }}
          >
            {steps.map((s, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-canvas-soft)',
                  border: '1px solid var(--color-hairline)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-code)', color: 'var(--color-primary)', fontWeight: 600 }}>
                    STEP 0{idx + 1}
                  </span>
                  <Box size={14} style={{ color: 'var(--color-muted)' }} />
                </div>
                <span className="title-sm" style={{ fontSize: '14px', color: 'var(--color-ink)' }}>
                  {s.title}
                </span>
                <p style={{ fontSize: '12px', color: 'var(--color-body)', margin: 0, lineHeight: 1.4 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Case Study Breakdown Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}
        >
          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Server size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 className="title-md">Async Task Queue & Workers</h3>
            </div>
            <p className="body-sm" style={{ lineHeight: 1.6 }}>
              Long-running container build and startup processes are offloaded to Celery background workers backed by Redis. State transitions (QUEUED → BUILDING → DEPLOYED → FAILED) are persisted asynchronously via SQLAlchemy 2.0 asyncpg.
            </p>
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Box size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 className="title-md">Docker Engine & SDK Control</h3>
            </div>
            <p className="body-sm" style={{ lineHeight: 1.6 }}>
              Interacts directly with the Docker Daemon API to pull base images, inject runtime environment variables, dynamically allocate available host ports, and start container sandboxes with isolated network namespaces.
            </p>
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <RefreshCw size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 className="title-md">Retry Logic & DLQ Guard</h3>
            </div>
            <p className="body-sm" style={{ lineHeight: 1.6 }}>
              Build steps feature exponential backoff retry policies for transient network interruptions. Failed deployments land in a Dead-Letter Queue (DLQ) for inspection while maintaining idempotency guards to prevent duplicate provisioning.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

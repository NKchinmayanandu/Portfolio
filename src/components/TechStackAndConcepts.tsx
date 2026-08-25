import React from 'react';
import { Code, Database, Server, Wrench, Shield, Cpu, Layers } from 'lucide-react';

export const TechStackAndConcepts: React.FC = () => {
  const techGroups = [
    {
      category: 'Languages',
      icon: <Code size={18} style={{ color: 'var(--color-primary)' }} />,
      items: ['Python (3.11+)', 'SQL (PostgreSQL)']
    },
    {
      category: 'Backend & APIs',
      icon: <Server size={18} style={{ color: 'var(--color-primary)' }} />,
      items: ['FastAPI', 'SQLAlchemy 2.0 (Async)', 'Pydantic v2', 'RESTful API Design', 'JWT Authentication', 'OAuth2']
    },
    {
      category: 'Data & In-Memory Stores',
      icon: <Database size={18} style={{ color: 'var(--color-primary)' }} />,
      items: ['PostgreSQL 15', 'Redis 7 Streams', 'Redis Caching & Pub/Sub', 'asyncpg', 'Lua Scripts']
    },
    {
      category: 'Infrastructure & Tools',
      icon: <Wrench size={18} style={{ color: 'var(--color-primary)' }} />,
      items: ['Docker & Docker Engine API', 'Linux System Administration', 'Git & GitHub', 'Alembic Migrations', 'Pytest']
    }
  ];

  const concepts = [
    {
      title: 'Systems Reliability',
      icon: <Shield size={18} style={{ color: 'var(--color-primary)' }} />,
      badges: ['Transactional Outbox Pattern', 'Idempotency Guards', 'Exponential Retries', 'Dead-Letter Queues (DLQ)', 'Exactly-Once Semantics']
    },
    {
      title: 'Data Integrity & Locking',
      icon: <Database size={18} style={{ color: 'var(--color-primary)' }} />,
      badges: ['PostgreSQL ACID Transactions', 'FOR UPDATE SKIP LOCKED', 'Row-Level Locking', 'Redis Atomic SET NX', 'Alembic Versioning']
    },
    {
      title: 'Distributed Execution',
      icon: <Cpu size={18} style={{ color: 'var(--color-primary)' }} />,
      badges: ['Redis Consumer Groups', 'Background Worker Scaling', 'Celery Task Queues', 'Asyncio Event Loops', 'Horizontal Concurrency']
    },
    {
      title: 'Protocols & Infrastructure',
      icon: <Layers size={18} style={{ color: 'var(--color-primary)' }} />,
      badges: ['MTProto Binary Protocol (Telethon)', '64-bit Telegram random_id', 'Docker Container Sandbox', 'Container Log Streaming', 'Automatic Port Allocation']
    }
  ];

  return (
    <section id="skills" className="section-padding" style={{ borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--color-canvas)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '720px', marginBottom: '48px' }}>
          <span className="caption-uppercase" style={{ display: 'block', marginBottom: '8px' }}>
            Technical Capabilities
          </span>
          <h2 className="display-lg" style={{ marginBottom: '16px' }}>
            Technologies & Engineering Concepts
          </h2>
          <p className="body-tracked">
            Categorized technical stack and backend systems concepts demonstrated across projects and implementation work.
          </p>
        </div>

        {/* Tech Stack 4-Column Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}
        >
          {techGroups.map((group, idx) => (
            <div key={idx} className="feature-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                {group.icon}
                <h3 className="title-md">{group.category}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {group.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      color: 'var(--color-ink)',
                      padding: '6px 10px',
                      backgroundColor: 'var(--color-canvas-soft)',
                      border: '1px solid var(--color-hairline)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Systems Concepts Grid */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-card)',
            border: '1px solid var(--color-hairline)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px'
          }}
        >
          <h3 className="title-md" style={{ marginBottom: '20px' }}>
            Core Systems & Architectural Concepts
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {concepts.map((concept, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  {concept.icon}
                  <span className="title-sm" style={{ color: 'var(--color-ink)' }}>
                    {concept.title}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {concept.badges.map((b, bIdx) => (
                    <span
                      key={bIdx}
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '12px',
                        color: 'var(--color-ink)',
                        backgroundColor: 'var(--color-canvas)',
                        border: '1px solid var(--color-hairline-strong)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '4px 8px'
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

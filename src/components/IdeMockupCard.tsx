import React, { useState } from 'react';
import { Terminal, Code, Layers, CheckCircle2, Database } from 'lucide-react';

export const IdeMockupCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'code' | 'timeline' | 'architecture'>('timeline');
  const [activeStep, setActiveStep] = useState<number>(3); // 0 to 4

  const codeSnippet = `
# app/workers/outbox_scheduler.py
from sqlalchemy import select
from app.database import async_session
from app.models import OutboxEvent

async def poll_transactional_outbox():
    """
    Atomically claim outbox records using FOR UPDATE SKIP LOCKED
    to prevent worker race conditions in scaled deployments.
    """
    async with async_session() as session:
        async with session.begin():
            stmt = (
                select(OutboxEvent)
                .where(OutboxEvent.status == "PENDING")
                .order_by(OutboxEvent.created_at.asc())
                .with_for_update(skip_locked=True)
                .limit(10)
            )
            events = (await session.execute(stmt)).scalars().all()
            
            for event in events:
                # Generate persistent 64-bit Telegram random_id for MTProto idempotency
                event.status = "DISPATCHED"
                await push_to_redis_stream(event.id, event.random_id, event.payload)
`.trim();

  const architectureJson = `{
  "system": "API Watchdog v2",
  "pattern": "Transactional Outbox + Redis Stream Consumer Groups",
  "guarantees": {
    "persistence": "PostgreSQL (Transactional Source of Truth)",
    "worker_locking": "FOR UPDATE SKIP LOCKED",
    "deduplication": "Redis Streams + Lua (SET NX)",
    "execution_semantics": "Exactly-Once Execution via Persistent 64-bit Telegram random_id",
    "protocol": "MTProto RPC via Telethon (Persistent TCP)"
  },
  "worker_pool": {
    "concurrency": "Horizontal Worker Scaling",
    "retry_policy": "Exponential Backoff with Dead-Letter Queue"
  }
}`.trim();

  const timelineSteps = [
    {
      stage: 'thinking',
      pillClass: 'timeline-pill-thinking',
      label: 'THINKING',
      time: '00:00.012',
      title: 'HTTP Webhook Received & Outbox Record Written',
      detail: 'FastAPI inserts alert payload into PostgreSQL outbox table inside the same DB transaction as endpoint check result.',
      code: 'INSERT INTO outbox (id, random_id, payload, status) VALUES ($1, $2, $3, "PENDING")'
    },
    {
      stage: 'read',
      pillClass: 'timeline-pill-read',
      label: 'READING',
      time: '00:00.018',
      title: 'Transactional Outbox Fetch',
      detail: 'Outbox poller locks pending events without blocking concurrent instances using database row-level locking.',
      code: 'SELECT * FROM outbox WHERE status = "PENDING" FOR UPDATE SKIP LOCKED LIMIT 10'
    },
    {
      stage: 'grep',
      pillClass: 'timeline-pill-grep',
      label: 'GREPPING',
      time: '00:00.024',
      title: 'Redis Stream Producer Deduplication',
      detail: 'Event is dispatched to Redis Stream with Lua script checking SET NX idempotency guard to prevent duplicates.',
      code: 'XADD watchdog:events * event_id 94827 random_id 847291048201948 payload {...}'
    },
    {
      stage: 'edit',
      pillClass: 'timeline-pill-edit',
      label: 'EDITING',
      time: '00:00.041',
      title: 'MTProto Direct RPC Dispatch',
      detail: 'Autonomous background worker executes SendMessageRequest via persistent Telethon TCP connection using persistent random_id.',
      code: 'client.invoke(SendMessageRequest(peer=peer_id, message=alert_msg, random_id=847291048201948))'
    },
    {
      stage: 'done',
      pillClass: 'timeline-pill-done',
      label: 'DONE',
      time: '00:00.055',
      title: 'Outbox Event Marked Completed',
      detail: 'Telegram MTProto acknowledges message receipt; worker atomically marks outbox event as PROCESSED in PostgreSQL.',
      code: 'UPDATE outbox SET status = "PROCESSED", processed_at = NOW() WHERE id = 94827'
    }
  ];

  return (
    <div className="ide-mockup-card">
      {/* IDE Window Titlebar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          backgroundColor: 'var(--color-canvas)',
          borderBottom: '1px solid var(--color-hairline)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#e5695d', display: 'inline-block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#e6b74e', display: 'inline-block' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#56c253', display: 'inline-block' }} />
          </div>
          <span style={{ fontSize: '12px', color: 'var(--color-muted)', marginLeft: '12px', fontFamily: 'var(--font-code)' }}>
            api-watchdog-v2 ~ outbox-engine
          </span>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => setActiveTab('timeline')}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 500,
              padding: '4px 10px',
              borderRadius: 'var(--radius-xs)',
              border: 'none',
              backgroundColor: activeTab === 'timeline' ? 'var(--color-surface-card)' : 'transparent',
              color: activeTab === 'timeline' ? 'var(--color-ink)' : 'var(--color-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Layers size={13} />
            Execution Timeline
          </button>
          <button
            onClick={() => setActiveTab('code')}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 500,
              padding: '4px 10px',
              borderRadius: 'var(--radius-xs)',
              border: 'none',
              backgroundColor: activeTab === 'code' ? 'var(--color-surface-card)' : 'transparent',
              color: activeTab === 'code' ? 'var(--color-ink)' : 'var(--color-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Code size={13} />
            scheduler.py
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 500,
              padding: '4px 10px',
              borderRadius: 'var(--radius-xs)',
              border: 'none',
              backgroundColor: activeTab === 'architecture' ? 'var(--color-surface-card)' : 'transparent',
              color: activeTab === 'architecture' ? 'var(--color-ink)' : 'var(--color-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Terminal size={13} />
            architecture.json
          </button>
        </div>
      </div>

      {/* Main IDE Workspace Pane */}
      <div style={{ padding: '20px', backgroundColor: 'var(--color-surface-card)' }}>
        {activeTab === 'timeline' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <span className="caption-uppercase" style={{ display: 'block', marginBottom: '4px' }}>
                  Live System Execution Trace
                </span>
                <span style={{ fontSize: '14px', color: 'var(--color-ink)', fontWeight: 500 }}>
                  Transactional Outbox → Redis Stream → MTProto Delivery
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-semantic-success)', display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-code)' }}>
                  <CheckCircle2 size={13} /> EXACTLY-ONCE SEMANTICS
                </span>
              </div>
            </div>

            {/* Timeline Pills Stage Interactive Bar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '8px',
                marginBottom: '20px',
                padding: '12px',
                backgroundColor: 'var(--color-canvas)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-hairline)'
              }}
            >
              {timelineSteps.map((step, idx) => (
                <button
                  key={step.stage}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '6px',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: idx === activeStep ? '1px solid var(--color-ink)' : '1px solid transparent',
                    backgroundColor: idx === activeStep ? 'var(--color-surface-card)' : 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span className={step.pillClass}>{step.label}</span>
                  <span style={{ fontSize: '11px', color: 'var(--color-muted)', fontFamily: 'var(--font-code)' }}>
                    {step.time}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Step Details */}
            <div className="ide-pane">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={timelineSteps[activeStep].pillClass}>
                    {timelineSteps[activeStep].label}
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--color-ink)', fontSize: '14px' }}>
                    {timelineSteps[activeStep].title}
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--color-muted)', fontFamily: 'var(--font-code)' }}>
                  Step {activeStep + 1} of 5
                </span>
              </div>
              <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: 'var(--color-body)', lineHeight: 1.5 }}>
                {timelineSteps[activeStep].detail}
              </p>
              <div
                style={{
                  backgroundColor: 'var(--color-canvas)',
                  border: '1px solid var(--color-hairline)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '10px 12px',
                  fontFamily: 'var(--font-code)',
                  fontSize: '12px',
                  color: 'var(--color-ink)',
                  overflowX: 'auto'
                }}
              >
                <code>{timelineSteps[activeStep].code}</code>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="ide-pane">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--color-hairline)' }}>
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '12px', color: 'var(--color-muted)' }}>
                app/workers/outbox_scheduler.py
              </span>
              <span className="badge-pill">Python 3.11 / SQLAlchemy 2.0 Async</span>
            </div>
            <pre style={{ margin: 0, overflowX: 'auto', fontFamily: 'var(--font-code)', fontSize: '13px', lineHeight: 1.6, color: 'var(--color-ink)' }}>
              <code>{codeSnippet}</code>
            </pre>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="ide-pane">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--color-hairline)' }}>
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '12px', color: 'var(--color-muted)' }}>
                architecture_spec.json
              </span>
              <span className="badge-pill">System Architecture</span>
            </div>
            <pre style={{ margin: 0, overflowX: 'auto', fontFamily: 'var(--font-code)', fontSize: '13px', lineHeight: 1.6, color: 'var(--color-ink)' }}>
              <code>{architectureJson}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Footer bar of IDE mockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 16px',
          backgroundColor: 'var(--color-canvas)',
          borderTop: '1px solid var(--color-hairline)',
          fontSize: '12px',
          color: 'var(--color-muted)',
          fontFamily: 'var(--font-code)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span><Database size={12} style={{ display: 'inline', marginRight: 4 }} /> PostgreSQL 15</span>
          <span>Redis 7 Streams</span>
          <span>MTProto Telethon</span>
        </div>
        <div>
          <span>UTF-8</span>
          <span style={{ marginLeft: 12 }}>Python 3.11</span>
        </div>
      </div>
    </div>
  );
};

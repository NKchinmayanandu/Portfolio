import React, { useState } from 'react';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export const ApiWatchdogCaseStudy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'reliability' | 'mtproto' | 'stack'>('architecture');

  const pipelineNodes = [
    {
      title: 'FastAPI Webhook',
      role: 'Ingestion Layer',
      desc: 'Receives alert/endpoint check payload & opens PostgreSQL transaction',
      badge: 'FastAPI',
      pill: 'timeline-pill-thinking',
      label: '1. THINKING'
    },
    {
      title: 'PostgreSQL Outbox',
      role: 'Transactional Truth',
      desc: 'Stores outbox record with generated 64-bit persistent Telegram random_id',
      badge: 'SKIP LOCKED',
      pill: 'timeline-pill-read',
      label: '2. READING'
    },
    {
      title: 'Redis Streams',
      role: 'Deduplicated Queue',
      desc: 'Consumer groups execute Lua scripts with SET NX for producer-side deduplication',
      badge: 'Redis Streams',
      pill: 'timeline-pill-grep',
      label: '3. GREPPING'
    },
    {
      title: 'Worker Pool',
      role: 'Autonomous Scaling',
      desc: 'Workers acquire locked events via FOR UPDATE SKIP LOCKED without race conditions',
      badge: 'Python Workers',
      pill: 'timeline-pill-edit',
      label: '4. EDITING'
    },
    {
      title: 'Telegram MTProto',
      role: 'Direct Notification',
      desc: 'Telethon TCP connection executes SendMessageRequest with persistent random_id',
      badge: 'MTProto RPC',
      pill: 'timeline-pill-done',
      label: '5. DONE'
    }
  ];

  return (
    <section id="api-watchdog" className="section-padding" style={{ borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--color-canvas)' }}>
      <div className="container">
        
        {/* Project Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="badge-pill" style={{ backgroundColor: 'var(--color-primary)', color: '#fff' }}>
              FEATURED PROJECT
            </span>
            <span className="tech-tag">FastAPI</span>
            <span className="tech-tag">PostgreSQL</span>
            <span className="tech-tag">Redis Streams</span>
            <span className="tech-tag">MTProto</span>
            <span className="tech-tag">Docker</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <h2 className="display-lg" style={{ marginBottom: '8px' }}>
                API Watchdog v2
              </h2>
              <p className="body-tracked" style={{ fontSize: '18px', maxWidth: '780px' }}>
                High-throughput endpoint monitoring & Telegram alert notification engine designed with the Transactional Outbox pattern, Redis Streams consumer groups, and MTProto direct RPC delivery.
              </p>
            </div>
            
            <a
              href="https://github.com/NKchinmayanandu/api-watch-dog-v2"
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

        {/* System Flow Diagram Box */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-card)',
            border: '1px solid var(--color-hairline)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
            marginBottom: '32px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <span className="caption-uppercase">
              End-to-End System Pipeline Visualizer
            </span>
            <span style={{ fontSize: '12px', color: 'var(--color-muted)', fontFamily: 'var(--font-code)' }}>
              Transactional Outbox → Consumer Groups → MTProto
            </span>
          </div>

          {/* Interactive Flow Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '12px',
              position: 'relative'
            }}
          >
            {pipelineNodes.map((node, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: 'var(--color-canvas-soft)',
                  border: '1px solid var(--color-hairline)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className={node.pill}>{node.label}</span>
                  <span style={{ fontSize: '10px', fontFamily: 'var(--font-code)', color: 'var(--color-muted)' }}>
                    {node.badge}
                  </span>
                </div>
                <span className="title-sm" style={{ fontSize: '15px', color: 'var(--color-ink)' }}>
                  {node.title}
                </span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-muted)' }}>
                  {node.role}
                </span>
                <p style={{ fontSize: '12px', color: 'var(--color-body)', margin: 0, lineHeight: 1.4 }}>
                  {node.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Case Study Navigation Tabs */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-card)',
            border: '1px solid var(--color-hairline)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden'
          }}
        >
          {/* Tab Selection Bar */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--color-hairline)',
              backgroundColor: 'var(--color-canvas)',
              overflowX: 'auto'
            }}
          >
            {[
              { id: 'architecture', label: 'Architecture & Outbox Pattern' },
              { id: 'reliability', label: 'Deduplication & SKIP LOCKED' },
              { id: 'mtproto', label: 'Telegram MTProto RPC Delivery' },
              { id: 'stack', label: 'Tech Stack & Engineering Specs' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 500,
                  padding: '14px 20px',
                  border: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                  backgroundColor: activeTab === tab.id ? 'var(--color-surface-card)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--color-ink)' : 'var(--color-body)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div style={{ padding: '28px' }}>
            {activeTab === 'architecture' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div>
                  <h3 className="title-md" style={{ marginBottom: '12px' }}>
                    Dual Database-Queue Isolation
                  </h3>
                  <p className="body-sm" style={{ marginBottom: '16px', lineHeight: 1.6 }}>
                    Traditional systems publish directly to message queues during HTTP request handling. If the queue publish fails or the HTTP transaction rolls back, data inconsistency occurs.
                  </p>
                  <p className="body-sm" style={{ lineHeight: 1.6 }}>
                    API Watchdog implements the <strong>Transactional Outbox Pattern</strong>: endpoint check results and notification events are saved inside the same PostgreSQL ACID transaction. A background process polls the outbox and streams events downstream cleanly.
                  </p>
                </div>

                <div className="ide-pane">
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '8px' }}>
                    Key Architectural Guarantee
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--color-semantic-success)', marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'var(--color-ink)' }}>
                        <strong>Transactional Atomicity:</strong> Event state cannot be created without a persistent database commit.
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--color-semantic-success)', marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'var(--color-ink)' }}>
                        <strong>Worker Concurrency:</strong> Multiple background workers safely share the outbox table without lock contention.
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--color-semantic-success)', marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'var(--color-ink)' }}>
                        <strong>At-Least-Once Delivery + Idempotency:</strong> Guarantees event processing even during worker node crashes.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reliability' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div>
                  <h3 className="title-md" style={{ marginBottom: '12px' }}>
                    Row Locking & Stream Deduplication
                  </h3>
                  <p className="body-sm" style={{ marginBottom: '16px', lineHeight: 1.6 }}>
                    To achieve horizontal worker scaling without dual execution, PostgreSQL queries use <code>FOR UPDATE SKIP LOCKED</code>. This tells PostgreSQL to select uncommitted rows for processing while automatically skipping rows currently held by another worker transaction.
                  </p>
                  <p className="body-sm" style={{ lineHeight: 1.6 }}>
                    On the Redis side, consumer groups utilize atomic Lua scripts with <code>SET NX</code> to perform producer-side deduplication before job execution begins.
                  </p>
                </div>

                <div className="code-block">
                  <div style={{ fontSize: '11px', color: 'var(--color-muted)', marginBottom: '8px' }}>
                    -- PostgreSQL Concurrency Query
                  </div>
                  <pre style={{ margin: 0, color: 'var(--color-ink)' }}>
<code>{`SELECT * FROM outbox
WHERE status = 'PENDING'
ORDER BY created_at ASC
FOR UPDATE SKIP LOCKED
LIMIT 50;`}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'mtproto' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <div>
                  <h3 className="title-md" style={{ marginBottom: '12px' }}>
                    MTProto Protocol & Persistent Telegram RPC
                  </h3>
                  <p className="body-sm" style={{ marginBottom: '16px', lineHeight: 1.6 }}>
                    Rather than relying on basic HTTP Telegram Bot API calls which suffer from rate limits and HTTP overhead, API Watchdog communicates directly via Telegram's native <strong>MTProto binary protocol</strong> using Telethon over persistent TCP connections.
                  </p>
                  <p className="body-sm" style={{ lineHeight: 1.6 }}>
                    Every notification generates a <strong>persistent 64-bit signed Telegram random ID</strong> stored in PostgreSQL outbox. In case of network disconnection during RPC dispatch, retrying the direct <code>SendMessageRequest</code> call with the same <code>random_id</code> guarantees Telegram will deduplicate the message natively.
                  </p>
                </div>

                <div className="ide-pane">
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '8px' }}>
                    MTProto Telegram RPC Specifications
                  </span>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                    <li><strong>Transport:</strong> Persistent TCP connection over MTProto binary socket</li>
                    <li><strong>RPC Call:</strong> <code>telethon.tl.functions.messages.SendMessageRequest</code></li>
                    <li><strong>Idempotency Identifier:</strong> 64-bit signed integer (<code>random_id</code>)</li>
                    <li><strong>Crash Semantics:</strong> Safe retries without duplicate message delivery</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'stack' && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}
              >
                <div style={{ border: '1px solid var(--color-hairline)', padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-canvas-soft)' }}>
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '4px' }}>Framework</span>
                  <span className="title-sm" style={{ display: 'block', marginBottom: '4px' }}>FastAPI</span>
                  <span className="body-sm" style={{ fontSize: '13px' }}>Asynchronous REST endpoints & webhook ingestion.</span>
                </div>
                <div style={{ border: '1px solid var(--color-hairline)', padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-canvas-soft)' }}>
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '4px' }}>Database</span>
                  <span className="title-sm" style={{ display: 'block', marginBottom: '4px' }}>PostgreSQL</span>
                  <span className="body-sm" style={{ fontSize: '13px' }}>Transactional outbox source of truth with SKIP LOCKED.</span>
                </div>
                <div style={{ border: '1px solid var(--color-hairline)', padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-canvas-soft)' }}>
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '4px' }}>Queue & Cache</span>
                  <span className="title-sm" style={{ display: 'block', marginBottom: '4px' }}>Redis Streams</span>
                  <span className="body-sm" style={{ fontSize: '13px' }}>Consumer groups, Lua scripts & SET NX deduplication.</span>
                </div>
                <div style={{ border: '1px solid var(--color-hairline)', padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-canvas-soft)' }}>
                  <span className="caption-uppercase" style={{ display: 'block', marginBottom: '4px' }}>Protocol</span>
                  <span className="title-sm" style={{ display: 'block', marginBottom: '4px' }}>MTProto (Telethon)</span>
                  <span className="body-sm" style={{ fontSize: '13px' }}>Persistent TCP connection & 64-bit random_id RPCs.</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

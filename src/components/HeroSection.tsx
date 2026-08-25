import React from 'react';
import { Terminal, Shield, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { IdeMockupCard } from './IdeMockupCard';

export const HeroSection: React.FC = () => {
  return (
    <section id="about" style={{ backgroundColor: 'var(--color-canvas)', paddingTop: '64px', paddingBottom: '80px' }}>
      <div className="container">
        <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center', marginBottom: '48px' }}>
          
          {/* Eyebrow badge pill */}
          <div style={{ display: 'inline-flex', marginBottom: '20px' }}>
            <span className="badge-pill">
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} />
              Backend & Systems Engineer
            </span>
          </div>

          {/* Headline - Display Mega (72px weight 400 magazine voice) */}
          <h1 className="display-mega" style={{ marginBottom: '24px' }}>
            Building backend systems around transactional consistency, asynchronous execution, and failure handling.
          </h1>

          {/* Positioning Subhead */}
          <p className="body-tracked" style={{ fontSize: '18px', maxWidth: '760px', margin: '0 auto 32px auto' }}>
            Hi, I’m <strong style={{ color: 'var(--color-ink)', fontWeight: 600 }}>Chinmay N K</strong>. I build backend services using Python, FastAPI, PostgreSQL, Redis Streams, and Docker — with an emphasis on row locking, worker coordination, outbox patterns, and reliable API delivery.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/NKchinmayanandu"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              <GithubIcon size={16} />
              <span>Explore GitHub Repos</span>
            </a>
            <a
              href="https://linkedin.com/in/chinmayanandu-n-k-91ab95383"
              target="_blank"
              rel="noopener noreferrer"
              className="button-ink"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn Profile</span>
            </a>
            <a
              href="#api-watchdog"
              className="button-secondary"
            >
              <Terminal size={15} />
              <span>View Systems Architecture</span>
            </a>
          </div>

          {/* Key Engineering Focus Pillars */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              marginTop: '36px',
              fontSize: '13px',
              color: 'var(--color-muted)',
              fontFamily: 'var(--font-code)',
              flexWrap: 'wrap'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Shield size={14} style={{ color: 'var(--color-primary)' }} /> Transactional Outbox
            </span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Cpu size={14} style={{ color: 'var(--color-primary)' }} /> Redis Stream Workers
            </span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={14} style={{ color: 'var(--color-primary)' }} /> MTProto & Docker Engine
            </span>
          </div>

        </div>

        {/* Hero IDE Mockup Card */}
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <IdeMockupCard />
        </div>
      </div>
    </section>
  );
};

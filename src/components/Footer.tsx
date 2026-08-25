import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px' }}>
          
          {/* Brand info */}
          <div style={{ maxWidth: '360px' }}>
            <div className="brand-wordmark" style={{ marginBottom: '12px' }}>
              <span className="brand-dot" />
              <span>Chinmay N K</span>
            </div>
            <p className="body-sm" style={{ margin: 0, color: 'var(--color-body)', lineHeight: 1.6 }}>
              Backend-focused developer building reliable systems with Python, FastAPI, PostgreSQL, Redis Streams, Docker, and asynchronous workers.
            </p>
          </div>

          {/* Direct Navigation Links */}
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            <div>
              <span className="caption-uppercase" style={{ display: 'block', marginBottom: '12px' }}>
                Navigation
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#about" className="nav-link">About</a></li>
                <li><a href="#architecture" className="nav-link">Architecture</a></li>
                <li><a href="#api-watchdog" className="nav-link">API Watchdog</a></li>
                <li><a href="#deployment-platform" className="nav-link">Deployment Platform</a></li>
              </ul>
            </div>

            <div>
              <span className="caption-uppercase" style={{ display: 'block', marginBottom: '12px' }}>
                Skills & Experience
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#skills" className="nav-link">Tech Stack</a></li>
                <li><a href="#skills" className="nav-link">Engineering Concepts</a></li>
                <li><a href="#education" className="nav-link">Education</a></li>
                <li><a href="#contact" className="nav-link">Contact</a></li>
              </ul>
            </div>

            <div>
              <span className="caption-uppercase" style={{ display: 'block', marginBottom: '12px' }}>
                Verified Links
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>
                  <a href="https://github.com/NKchinmayanandu" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <GithubIcon size={14} /> GitHub
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/chinmayanandu-n-k-91ab95383" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <LinkedinIcon size={14} /> LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Chinmay N K. Designed strictly per DESIGN.md specifications.
          </span>

          <button
            onClick={scrollToTop}
            className="button-tertiary-text"
            style={{ fontSize: '13px' }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

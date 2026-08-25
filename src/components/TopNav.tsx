import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface TopNavProps {
  activeSection: string;
}

export const TopNav: React.FC<TopNavProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'API Watchdog', href: '#api-watchdog' },
    { name: 'Deployment Platform', href: '#deployment-platform' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="top-nav">
      <div className="container top-nav-inner">
        <a href="#about" className="brand-wordmark">
          <span className="brand-dot" />
          <span>Chinmay N K</span>
        </a>

        {/* Desktop Links */}
        <nav>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <a
            href="https://github.com/NKchinmayanandu"
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary"
            style={{ height: '36px', padding: '6px 12px', fontSize: '13px' }}
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            href="#contact"
            className="button-primary"
            style={{ height: '36px', padding: '6px 14px', fontSize: '13px' }}
          >
            <span>Contact</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            className="mobile-toggle button-secondary"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ height: '36px', width: '36px', padding: 0 }}
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileOpen && (
          <div className="nav-links mobile-open">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <a
                href="https://github.com/NKchinmayanandu"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
                style={{ flex: 1 }}
              >
                <GithubIcon size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href="https://linkedin.com/in/chinmayanandu-n-k-91ab95383"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
                style={{ flex: 1 }}
              >
                <LinkedinIcon size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useForm, ValidationError } from '@formspree/react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [state, handleSubmit] = useForm('moeqwyel');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'nkchinmayanandunk@gmail.com';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact">
      {/* Pre-footer CTA Band matching DESIGN.md */}
      <div className="cta-band">
        <div className="container" style={{ maxWidth: '800px' }}>
          <span className="caption-uppercase" style={{ display: 'block', marginBottom: '12px' }}>
            Get in Touch
          </span>
          <h2 className="display-lg" style={{ marginBottom: '20px' }}>
            Interested in discussing backend architecture or potential opportunities?
          </h2>
          <p className="body-tracked" style={{ marginBottom: '32px' }}>
            I am always open to technical discussions regarding FastAPI services, database transactions, background queues, and reliable system design.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button onClick={copyToClipboard} className="button-primary">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
            </button>
            <a href={`mailto:${email}`} className="button-ink">
              <Mail size={16} />
              <span>Send Direct Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Contact Grid & Form Surface */}
      <div className="section-padding" style={{ backgroundColor: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'start'
            }}
          >
            {/* Contact Channels Card */}
            <div>
              <h3 className="display-md" style={{ marginBottom: '12px' }}>
                Contact Channels
              </h3>
              <p className="body-tracked" style={{ marginBottom: '28px' }}>
                Feel free to reach out via email or connect on LinkedIn and GitHub to inspect my codebase repositories.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Email Box */}
                <div
                  style={{
                    backgroundColor: 'var(--color-surface-card)',
                    border: '1px solid var(--color-hairline)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Mail size={20} style={{ color: 'var(--color-primary)' }} />
                    <div>
                      <span className="caption" style={{ display: 'block' }}>Email Address</span>
                      <a href={`mailto:${email}`} style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-ink)', textDecoration: 'none' }}>
                        {email}
                      </a>
                    </div>
                  </div>
                  <button onClick={copyToClipboard} className="button-secondary" style={{ padding: '6px 12px', height: '34px', fontSize: '12px' }}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>

                {/* LinkedIn Box */}
                <a
                  href="https://linkedin.com/in/chinmayanandu-n-k-91ab95383"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: 'var(--color-surface-card)',
                    border: '1px solid var(--color-hairline)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    color: 'var(--color-ink)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <LinkedinIcon size={20} style={{ color: 'var(--color-primary)' }} />
                    <div>
                      <span className="caption" style={{ display: 'block' }}>LinkedIn Profile</span>
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>chinmayanandu-n-k-91ab95383</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} style={{ color: 'var(--color-muted)' }} />
                </a>

                {/* GitHub Box */}
                <a
                  href="https://github.com/NKchinmayanandu"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: 'var(--color-surface-card)',
                    border: '1px solid var(--color-hairline)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    color: 'var(--color-ink)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <GithubIcon size={20} style={{ color: 'var(--color-primary)' }} />
                    <div>
                      <span className="caption" style={{ display: 'block' }}>GitHub Repositories</span>
                      <span style={{ fontSize: '14px', fontWeight: 600 }}>github.com/NKchinmayanandu</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} style={{ color: 'var(--color-muted)' }} />
                </a>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div
              style={{
                backgroundColor: 'var(--color-surface-card)',
                border: '1px solid var(--color-hairline)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px'
              }}
            >
              <h3 className="title-md" style={{ marginBottom: '8px' }}>
                Send a Direct Message
              </h3>
              <p className="body-sm" style={{ marginBottom: '20px' }}>
                Submit a note directly to my inbox.
              </p>

              {state.succeeded ? (
                <div
                  style={{
                    backgroundColor: 'var(--color-canvas-soft)',
                    border: '1px solid var(--color-semantic-success)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                    textAlign: 'center'
                  }}
                >
                  <Check size={28} style={{ color: 'var(--color-semantic-success)', marginBottom: '8px' }} />
                  <h4 className="title-sm" style={{ color: 'var(--color-ink)', marginBottom: '4px' }}>
                    Message Recorded!
                  </h4>
                  <p className="body-sm" style={{ color: 'var(--color-body)', margin: 0 }}>
                    Thank you for reaching out. I will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--color-ink)', marginBottom: '6px' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Alex Rivera"
                      className="text-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <ValidationError field="name" errors={state.errors} />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--color-ink)', marginBottom: '6px' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@company.com"
                      className="text-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <ValidationError field="email" errors={state.errors} />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--color-ink)', marginBottom: '6px' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Discussing a backend role or technical system..."
                      className="text-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                    <ValidationError field="message" errors={state.errors} />
                  </div>

                  <button 
                    type="submit" 
                    disabled={state.submitting} 
                    className="button-primary" 
                    style={{ width: '100%', height: '44px', opacity: state.submitting ? 0.7 : 1 }}
                  >
                    <Send size={16} />
                    <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="section-padding" style={{ borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--color-canvas)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '720px', marginBottom: '36px' }}>
          <span className="caption-uppercase" style={{ display: 'block', marginBottom: '8px' }}>
            Academic Background
          </span>
          <h2 className="display-lg" style={{ marginBottom: '12px' }}>
            Education
          </h2>
        </div>

        {/* Concise Education Card */}
        <div className="feature-card" style={{ maxWidth: '720px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <GraduationCap size={20} style={{ color: 'var(--color-primary)' }} />
                <h3 className="title-md" style={{ fontSize: '20px' }}>REVA University</h3>
              </div>
              <span className="body-tracked" style={{ fontSize: '15px', color: 'var(--color-body)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} style={{ color: 'var(--color-muted)' }} /> Bengaluru, India
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span className="badge-pill" style={{ backgroundColor: 'var(--color-surface-strong)', marginBottom: '4px' }}>
                <Calendar size={12} /> Expected 2029
              </span>
              <span style={{ fontSize: '14px', fontFamily: 'var(--font-code)', fontWeight: 600, color: 'var(--color-ink)' }}>
                CGPA: 8.9 / 10.0
              </span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-hairline)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-ink)' }}>
              Bachelor of Technology (B.Tech) in Computer Science
            </span>
            <p className="body-sm" style={{ margin: 0, color: 'var(--color-body)' }}>
              Coursework & foundational focus in Data Structures & Algorithms, Operating Systems, Database Management Systems (SQL & relational algebra), Computer Networks, and Software Engineering principles.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

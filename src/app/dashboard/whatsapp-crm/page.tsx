'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';

export default function WhatsAppCRM() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal-up');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="dashboard-layout premium-bg">
      <div className="bg-mesh"></div>
      
      <aside className="dashboard-sidebar glass-card" style={{ padding: '24px 20px', borderRadius: 0, height: '100vh', position: 'fixed', width: '260px', borderTop: 'none', borderBottom: 'none', borderLeft: 'none' }}>
        <div className="brand" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="brand-icon" style={{ width: '28px', height: '28px', fontSize: '12px', background: 'linear-gradient(135deg, var(--cyan), var(--purple))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}>AI</div>
          <span className="font-mono" style={{ fontSize: '14px', letterSpacing: '1px' }}>Client Portal</span>
        </div>
        
        <div className="sidebar-nav" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '12px', marginLeft: '12px' }}>MAIN METRICS</div>
          <Link href="/dashboard" className="nav-item" style={{ padding: '12px 16px', color: 'var(--text-secondary)', textDecoration: 'none', display: 'block', fontSize: '14px' }}>
            Command Center
          </Link>
          <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '32px 0 12px 12px' }}>INTELLIGENCE LOGS</div>
          <Link href="/dashboard/voice-transcripts" className="nav-item" style={{ padding: '12px 16px', color: 'var(--text-secondary)', textDecoration: 'none', display: 'block', fontSize: '14px' }}>
            Voice Transcripts
          </Link>
          <Link href="/dashboard/whatsapp-crm" className="nav-item active" style={{ padding: '12px 16px', background: 'rgba(69, 162, 158, 0.1)', color: 'var(--cyan)', borderLeft: '2px solid var(--cyan)', borderRadius: '0 8px 8px 0', textDecoration: 'none', display: 'block', fontSize: '14px', fontWeight: '500' }}>
            WhatsApp CRM
          </Link>
        </div>
      </aside>
      
      <main className="dashboard-main" style={{ flex: 1, marginLeft: '260px', padding: '40px', position: 'relative', zIndex: 10 }}>
        <header className="reveal-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '8px' }}>WhatsApp CRM</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>Extracted Lead Database from WhatsApp Conversations.</p>
          </div>
          <Link href="/" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '13px' }}>Exit to Landing Page</Link>
        </header>

        <div className="reveal-up delay-100 terminal-window" style={{ border: '1px solid var(--glass-border)' }}>
          <div className="terminal-header" style={{ display: 'flex', justifyContent: 'space-between', paddingRight: '16px' }}>
            <span className="font-mono" style={{ fontSize: '12px', color: 'var(--purple-bright)' }}>DATABASE // WHATSAPP_LEADS</span>
            <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '11px', height: '100%', borderRadius: '4px' }}>Export CSV</button>
          </div>
          
          <div style={{ padding: '0 24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1.5fr 1fr', padding: '16px 0', borderBottom: '1px solid var(--obsidian-border)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              <div>Lead Name</div>
              <div>Phone Number</div>
              <div>Captured Intent</div>
              <div>Date</div>
            </div>

            {[
              { name: 'Usman Bello', phone: '+234 803 111 2233', intent: 'Ad Campaign Interest', date: 'Today, 14:30' },
              { name: 'Aisha Lawal', phone: '+234 705 444 5566', intent: 'Pricing Inquiry (Premium)', date: 'Today, 11:15' },
              { name: 'Emeka Okafor', phone: '+234 902 777 8899', intent: 'Partnership Proposal', date: 'Yesterday, 09:45' },
              { name: 'Sarkin Mota Autos', phone: '+234 813 000 1122', intent: 'API Integration Request', date: 'Yesterday, 08:00' },
            ].map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1.5fr 1fr', padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', alignItems: 'center' }}>
                <div style={{ fontSize: '14px', fontWeight: '500', color: 'white' }}>{row.name}</div>
                <div className="font-mono" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{row.phone}</div>
                <div><span style={{ padding: '6px 12px', background: 'rgba(138,43,226,0.1)', color: 'var(--purple-bright)', borderRadius: '4px', fontSize: '12px' }}>{row.intent}</span></div>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--text-dark)' }}>{row.date}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

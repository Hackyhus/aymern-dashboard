'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';

export default function VoiceTranscripts() {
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
      
      {/* Sidebar Overlay */}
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
          <Link href="/dashboard/voice-transcripts" className="nav-item active" style={{ padding: '12px 16px', background: 'rgba(69, 162, 158, 0.1)', color: 'var(--cyan)', borderLeft: '2px solid var(--cyan)', borderRadius: '0 8px 8px 0', textDecoration: 'none', display: 'block', fontSize: '14px', fontWeight: '500' }}>
            Voice Transcripts
          </Link>
          <Link href="/dashboard/whatsapp-crm" className="nav-item" style={{ padding: '12px 16px', color: 'var(--text-secondary)', textDecoration: 'none', display: 'block', fontSize: '14px' }}>
            WhatsApp CRM
          </Link>
        </div>
      </aside>
      
      <main className="dashboard-main" style={{ flex: 1, marginLeft: '260px', padding: '40px', position: 'relative', zIndex: 10 }}>
        <header className="reveal-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '8px' }}>Voice Transcripts</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>Live Call Interceptions & Sentiment Analysis.</p>
          </div>
          <Link href="/" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '13px' }}>Exit to Landing Page</Link>
        </header>

        <div className="reveal-up delay-100 glass-card" style={{ padding: '60px', textAlign: 'center' }}>
          <div className="font-mono" style={{ color: 'var(--cyan)', marginBottom: '16px' }}>SYSTEM // NO_LIVE_CALLS</div>
          <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Standby Mode</h2>
          <p style={{ color: 'var(--text-muted)' }}>Aymern Voice Agents are currently awaiting inbound connection streams.</p>
        </div>
      </main>
    </div>
  );
}

'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
          <Link href="/dashboard" className="nav-item active" style={{ padding: '12px 16px', background: 'rgba(69, 162, 158, 0.1)', color: 'var(--cyan)', borderLeft: '2px solid var(--cyan)', borderRadius: '0 8px 8px 0', textDecoration: 'none', display: 'block', fontSize: '14px', fontWeight: '500' }}>
            Command Center
          </Link>
          <div className="font-mono" style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '32px 0 12px 12px' }}>INTELLIGENCE LOGS</div>
          <Link href="/dashboard/voice-transcripts" className="nav-item" style={{ padding: '12px 16px', color: 'var(--text-secondary)', textDecoration: 'none', display: 'block', fontSize: '14px' }}>
            Voice Transcripts
          </Link>
          <Link href="/dashboard/whatsapp-crm" className="nav-item" style={{ padding: '12px 16px', color: 'var(--text-secondary)', textDecoration: 'none', display: 'block', fontSize: '14px' }}>
            WhatsApp CRM
          </Link>
        </div>
        
        <div style={{ position: 'absolute', bottom: '24px', left: '20px', right: '20px', padding: '16px', background: 'rgba(69, 162, 158, 0.05)', borderRadius: '12px', border: '1px solid var(--glass-border)'}}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div className="status-dot"></div>
            <span className="font-mono" style={{ fontSize: '11px', color: 'var(--cyan-bright)' }}>API: ONLINE</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Nodes are intercepting inbound communications actively.</p>
        </div>
      </aside>
      
      <main className="dashboard-main" style={{ flex: 1, marginLeft: '260px', padding: '40px', position: 'relative', zIndex: 10 }}>
        <header className="reveal-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '8px' }}>Command Center</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>Real-time telemetry and interaction logs for your business.</p>
          </div>
          <Link href="/" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '13px' }}>Exit to Landing Page</Link>
        </header>

        {/* Metrics Row */}
        <div className="metrics-row reveal-up delay-100" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '40px' }}>
          <div className="glass-card" style={{ padding: '24px' }}>
            <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px' }}>TOTAL INTERACTIONS</div>
            <div className="text-gradient" style={{ fontSize: '36px', fontWeight: '800', fontFamily: 'JetBrains Mono', letterSpacing: '-2px' }}>1,482</div>
            <div className="css-chart-bar" style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '40px', marginTop: '24px' }}>
               {/* Pure CSS Bar Chart simulation */}
               <div style={{ flex: 1, background: 'var(--obsidian-border)', height: '30%', borderRadius: '2px 2px 0 0' }}></div>
               <div style={{ flex: 1, background: 'var(--obsidian-border)', height: '40%', borderRadius: '2px 2px 0 0' }}></div>
               <div style={{ flex: 1, background: 'var(--obsidian-border)', height: '60%', borderRadius: '2px 2px 0 0' }}></div>
               <div style={{ flex: 1, background: 'var(--cyan)', height: '100%', borderRadius: '2px 2px 0 0', boxShadow: '0 0 10px rgba(69,162,158,0.5)' }}></div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px' }}>APPOINTMENTS BOOKED</div>
            <div style={{ fontSize: '36px', fontWeight: '800', color: 'var(--cyan-bright)', fontFamily: 'JetBrains Mono', letterSpacing: '-2px' }}>184</div>
            <div style={{ marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)' }}><span style={{ color: 'var(--cyan-bright)' }}>+24%</span> from last week</div>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px' }}>WHATSAPP LEADS</div>
            <div className="text-gradient-purple" style={{ fontSize: '36px', fontWeight: '800', fontFamily: 'JetBrains Mono', letterSpacing: '-2px' }}>426</div>
             <div style={{ marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)' }}><span style={{ color: 'var(--purple-bright)' }}>+12%</span> from last week</div>
          </div>

          <div className="glass-card" style={{ padding: '24px', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
            <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px' }}>HUMAN ESCALATIONS</div>
            <div style={{ fontSize: '36px', fontWeight: '800', color: '#ef4444', fontFamily: 'JetBrains Mono', letterSpacing: '-2px' }}>12</div>
             <div style={{ marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>Less than <span style={{ color: 'white' }}>1%</span> required reception.</div>
          </div>
        </div>

        {/* Live Terminal Data Table */}
        <div className="dashboard-tables reveal-up delay-200" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          
          <div className="terminal-window" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="terminal-header">
              <span className="font-mono" style={{ fontSize: '12px', color: 'var(--cyan)' }}>RECENT_INTELLIGENCE_LOGS</span>
            </div>
            
            <div style={{ padding: '0 24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 2fr 1fr 1fr', padding: '16px 0', borderBottom: '1px solid var(--obsidian-border)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <div>Vector / Channel</div>
                <div>Payload Data</div>
                <div>Intent</div>
                <div>Status</div>
              </div>

              {[
                { type: 'Voice Inbound', color: 'var(--cyan-bright)', load: '+234 803 *** **89', time: '2m ago', intent: 'Price Inquiry', status: 'Handled', sc: 'var(--cyan)' },
                { type: 'WhatsApp', color: 'var(--purple-bright)', load: 'Usman Bello (Ad Campaign)', time: '15m ago', intent: 'Consultation', status: 'Scheduled', sc: 'var(--cyan)' },
                { type: 'Voice Outbound', color: 'var(--text-main)', load: 'Patient Checkup', time: '1h ago', intent: 'Post-Surgery', status: 'Escalated', sc: '#ef4444' },
                { type: 'WhatsApp', color: 'var(--purple-bright)', load: '+234 701 *** **11', time: '2h ago', intent: 'Test Drive', status: 'Scheduled', sc: 'var(--cyan)' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 2fr 1fr 1fr', padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', alignItems: 'center', transition: 'background 0.2s' }}>
                  <div className="font-mono" style={{ color: row.color, fontSize: '13px' }}>{row.type}</div>
                  <div>
                    <div style={{ fontSize: '14px', color: 'white' }}>{row.load}</div>
                    <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{row.time}</div>
                  </div>
                  <div><span style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '12px' }}>{row.intent}</span></div>
                  <div><span className="font-mono" style={{ color: row.sc, fontSize: '12px' }}>[{row.status.toUpperCase()}]</span></div>
                </div>
              ))}
            </div>
          </div>

          <div className="terminal-window">
             <div className="terminal-header">
              <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>LIVE_ACTIVITY_FEED</span>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '1px solid var(--obsidian-border)' }}>
                  <div style={{ position: 'absolute', left: '-5px', top: '0', width: '9px', height: '9px', background: 'var(--obsidian)', border: '2px solid var(--cyan-bright)', borderRadius: '50%' }}></div>
                  <h4 className="font-mono" style={{ fontSize: '11px', color: 'var(--cyan-bright)', marginBottom: '8px' }}>NODE 04 // PROCESS COMPLETED</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Successfully scheduled consultation via WhatsApp payload.</p>
                </div>
                <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '1px solid var(--obsidian-border)' }}>
                  <div style={{ position: 'absolute', left: '-5px', top: '0', width: '9px', height: '9px', background: 'var(--obsidian)', border: '2px solid #ef4444', borderRadius: '50%' }}></div>
                  <h4 className="font-mono" style={{ fontSize: '11px', color: '#ef4444', marginBottom: '8px' }}>NODE 02 // HANDOFF PROTOCOL</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Query complexity exceeded threshold. Redirected call to Reception Desk.</p>
                </div>
                <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '1px solid var(--glass-border)' }}>
                  <div style={{ position: 'absolute', left: '-5px', top: '0', width: '9px', height: '9px', background: 'var(--obsidian)', border: '2px solid var(--text-muted)', borderRadius: '50%' }}></div>
                  <h4 className="font-mono" style={{ fontSize: '11px', color: 'white', marginBottom: '8px' }}>NODE 01 // LEAD CAPTURED</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>New contact isolated and written to primary database cluster.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

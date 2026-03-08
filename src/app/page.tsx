'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ExperiencePage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', painPoint: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      setTimeout(() => {
        document.getElementById('inquiry-container')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    }
    else {
      setIsSubmitting(true);
      setTimeout(() => setStep(4), 2500); // Simulate processing
    }
  };

  return (
    <div className="premium-bg">
      <div className="bg-mesh"></div>
      <div className="grid-overlay"></div>

      <div className="container">
        {/* Navigation */}
        <nav className="reveal-up">
          <div className="brand-logo">
            <div className="brand-icon">AI</div>
            Aymern Intelligence
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#psychology" className="btn btn-outline" style={{ border: 'none' }}>The Cost of Ignoring</a>
            <a href="#inquiry" className="btn btn-primary animate-pulse-glow" style={{ padding: '10px 24px' }}>Automate Now</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="status-badge reveal-up delay-100">
              <span className="status-dot"></span>
              ROUTING SYSTEMS: ONLINE
            </div>
            <h1 className="reveal-up delay-200">
              The Silent Leak in <br/>
              <span className="text-gradient">Your Business.</span>
            </h1>
            <p className="reveal-up delay-300">
              Nigerian businesses lose millions yearly because they cannot answer every WhatsApp DM at 2 AM. 
              Aymern AI architects hyper-realistic Voice Agents and WhatsApp flows that turn missed connections into booked appointments, while you sleep.
            </p>
            <div className="reveal-up delay-400" style={{ display: 'flex', gap: '20px' }}>
              <a href="#inquiry" className="btn btn-primary">Start The Experience</a>
              <Link href="/dashboard" className="btn btn-outline">View Client Portal</Link>
            </div>
          </div>

          {/* Interactive Hero Visuals (Terminal + Phone Mockups) */}
          <div className="reveal-up delay-300 hero-visuals-container animate-float-slow">
            
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ed6a5e' }}></div>
                <div className="terminal-dot" style={{ background: '#f4bf4f' }}></div>
                <div className="terminal-dot" style={{ background: '#61c554' }}></div>
                <span className="font-mono" style={{ marginLeft: '12px', fontSize: '11px', color: 'var(--text-muted)' }}>system.aymern_ai.routing</span>
              </div>
              <div className="terminal-body">
                <div className="log-entry d-1">
                  <div className="log-time">02:14:03</div>
                  <div className="log-content">
                    <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>INBOUND WHATSAPP</span>
                    <div style={{ marginTop: '4px', fontSize: '14px', color: 'white' }}>"Is the 2019 Camry still available?"</div>
                  </div>
                </div>
                <div className="log-entry d-2">
                  <div className="log-time">02:14:04</div>
                  <div className="log-content" style={{ borderColor: 'var(--glass-border)', background: 'rgba(69, 162, 158, 0.05)' }}>
                    <span style={{ color: 'var(--cyan)', fontSize: '12px' }}>AI RESPONSE INITIATED</span>
                    <div style={{ marginTop: '4px', fontSize: '14px', color: 'white' }}>"Yes! It's available for ₦8.5M. Shall I schedule a test drive at Sarkin Mota Autos tomorrow?"</div>
                  </div>
                </div>
                <div className="log-entry d-3">
                  <div className="log-time">02:14:15</div>
                  <div className="log-content" style={{ borderColor: 'var(--glass-border)', background: 'rgba(138, 43, 226, 0.05)' }}>
                    <span style={{ color: 'var(--purple-bright)', fontSize: '12px' }}>INTENT RECOGNIZED: BOOKING</span>
                    <div style={{ marginTop: '4px', fontSize: '14px', color: 'white' }}>Calendar updated. Lead secured while owner is offline.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="phone-mockup hide-on-mobile">
              <div className="phone-header">
                <div className="avatar">AI</div>
                <div className="contact-info">
                  <h4>Sarkin Mota Autos</h4>
                  <p>online</p>
                </div>
              </div>
              <div className="chat-container">
                <div className="chat-bubble chat-received d-1">
                  Is the 2019 Camry still available?
                  <span className="chat-time">2:14 AM</span>
                </div>
                <div className="chat-bubble chat-sent d-2">
                  Yes! It's available for ₦8.5M. Shall I schedule a test drive at the showroom tomorrow? 😊
                  <span className="chat-time">2:14 AM</span>
                </div>
                <div className="chat-bubble chat-received d-3">
                  Yeah 10am works for me!
                  <span className="chat-time">2:15 AM</span>
                </div>
                <div className="chat-bubble chat-sent" style={{ animationDelay: '5s' }}>
                  Perfect. I've booked you in for 10:00 AM tomorrow. See you then! 🚘
                  <span className="chat-time">2:15 AM</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* The Psychology Section */}
        <section id="psychology" className="psycho-section">
          <div className="section-header reveal-up">
            <h2>You are a Business Owner, <br/><span className="text-gradient-purple">Not a Receptionist.</span></h2>
            <p>Every minute spent manually replying to "How much?" is a minute stolen from scaling your enterprise.</p>
          </div>

          <div className="bento-grid">
            <div className="glass-card reveal-up delay-100">
              <div style={{ fontSize: '40px', marginBottom: '24px' }}>📉</div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>The Cost of Delay</h3>
              <p style={{ color: 'var(--text-muted)' }}>In modern commerce, the business that responds first wins. A 5-minute delay drops lead qualification by 400%.</p>
            </div>
            <div className="glass-card reveal-up delay-200">
              <div style={{ fontSize: '40px', marginBottom: '24px' }}>🥱</div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Sleep Deprivation</h3>
              <p style={{ color: 'var(--text-muted)' }}>Founders burn out trying to maintain 24/7 responsiveness. Let algorithms handle the night shift.</p>
            </div>
            <div className="glass-card reveal-up delay-300">
              <div style={{ fontSize: '40px', marginBottom: '24px' }}>🤖</div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Generic Responses</h3>
              <p style={{ color: 'var(--text-muted)' }}>Standard auto-responders frustrate clients. Aymern's NLP is tuned specifically for natural conversations.</p>
            </div>
          </div>
        </section>

        {/* Features / Capabilities */}
        <section className="psycho-section" style={{ borderTop: 'none', paddingTop: '40px' }}>
           <div className="section-header reveal-up">
            <h2>The Aymern <span className="text-gradient">Advantage</span></h2>
          </div>
          <div className="bento-grid">
            <div className="glass-card bento-large reveal-up delay-100" style={{ backgroundImage: 'linear-gradient(to right, rgba(138,43,226,0.05), transparent)' }}>
              <div className="font-mono" style={{ color: 'var(--cyan)' }}>01 // VOICE ARCHITECTURE</div>
              <h3 style={{ fontSize: '32px', margin: '16px 0 20px', letterSpacing: '-1px' }}>Hyper-Realistic Voice Agents</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '18px', maxWidth: '500px' }}>
                We deploy intelligent voice agents capable of handling inbound inquiries, screening candidates, or doing post-surgery follow-ups for dental clinics. 
              </p>
            </div>
            <div className="glass-card reveal-up delay-200">
              <div className="font-mono" style={{ color: 'var(--purple-bright)' }}>02 // WHATSAPP</div>
              <h3 style={{ fontSize: '24px', margin: '16px 0' }}>CRM Integration</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Conversations are never lost. Every lead is automatically extracted and logged into your dashboard database.
              </p>
            </div>
            
            <div className="glass-card bento-large reveal-up delay-300" style={{ backgroundImage: 'linear-gradient(to right, rgba(69, 162, 158, 0.05), transparent)' }}>
              <div className="font-mono" style={{ color: 'var(--cyan-bright)' }}>03 // NLP CORE (IN DEPLOYMENT)</div>
              <h3 style={{ fontSize: '32px', margin: '16px 0 20px', letterSpacing: '-1px' }}>Native Multilingual Intelligence</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '18px', maxWidth: '600px' }}>
                Nigeria speaks over 500 languages. Why shouldn't your business? We are finalizing proprietary LLM layers to seamlessly handle complex inquiries in Hausa, Yoruba, Igbo, and Pidgin without breaking character.
              </p>
            </div>
          </div>
        </section>

        {/* The Inquiry Experience */}
        <section id="inquiry" className="psycho-section" style={{ borderTop: '1px solid rgba(255,255,255,0.03)' }}>
          <div className="exp-container">
            <div id="inquiry-container" className="glass-card" style={{ padding: '60px' }}>
              {step < 4 ? (
                <>
                  <div className="step-indicator">
                    <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
                    <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
                    <div className={`step-dot ${step >= 3 ? 'active' : ''}`}></div>
                  </div>
                  
                  <form onSubmit={handleNext}>
                    {step === 1 && (
                      <div className="animate-fade-up">
                        <label className="font-mono" style={{ color: 'var(--cyan)', display: 'block', marginBottom: '24px' }}>INITIALIZING PROTOCOL...</label>
                        <h2 style={{ fontSize: '40px', marginBottom: '40px', letterSpacing: '-1px' }}>What is the name of your business?</h2>
                        <input 
                          type="text" 
                          className="exp-input" 
                          placeholder="e.g. Sarkin Mota Autos" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                    )}
                    
                    {step === 2 && (
                      <div className="animate-fade-up">
                        <label className="font-mono" style={{ color: 'var(--cyan)', display: 'block', marginBottom: '24px' }}>SYSTEM ANALYSIS...</label>
                        <h2 style={{ fontSize: '40px', marginBottom: '40px', letterSpacing: '-1px', lineHeight: '1.2' }}>Where are you losing the most time?</h2>
                        <input 
                          type="text" 
                          className="exp-input" 
                          placeholder="Answering DMs, taking calls, scheduling?" 
                          value={formData.painPoint}
                          onChange={(e) => setFormData({...formData, painPoint: e.target.value})}
                          required
                        />
                      </div>
                    )}

                    {step === 3 && (
                      <div className="animate-fade-up">
                        <label className="font-mono" style={{ color: 'var(--cyan)', display: 'block', marginBottom: '24px' }}>FINAL CLEARANCE...</label>
                        <h2 style={{ fontSize: '40px', marginBottom: '40px', letterSpacing: '-1px' }}>Let's build your AI Engine.</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '18px' }}>
                          Faruk will review your architecture request for <strong>{formData.name}</strong> and contact you to schedule a live proof-of-concept.
                        </p>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '24px', fontSize: '20px' }}>
                          {isSubmitting ? 'Deploying Request...' : 'Initiate Transmission'}
                        </button>
                      </div>
                    )}
                    
                    {step < 3 && (
                      <button type="submit" className="btn btn-outline" style={{ marginTop: '40px' }}>
                        Press Enter or Click to Continue &rarr;
                      </button>
                    )}
                  </form>
                </>
              ) : (
                <div className="animate-fade-up" style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(102, 252, 241, 0.1)', border: '2px solid var(--cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px', color: 'var(--cyan)' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  </div>
                  <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Transmission Secured.</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '18px' }}>Welcome to the future of Nigerian commerce.</p>
                </div>
              )}
            </div>
          </div>
        </section>
        
        <footer style={{ textAlign: 'center', padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '80px' }}>
          <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
            AYMERN_AI // NGN // ARCHITECTED BY FARUK SANI AIMAN
          </div>
        </footer>
      </div>
    </div>
  );
}

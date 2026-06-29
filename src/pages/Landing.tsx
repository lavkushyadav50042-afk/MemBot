import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';
import TypingAnimation from '../components/ui/TypingAnimation';
import Particles from '../components/ui/Particles';
import { Check, ChevronDown, ArrowRight, Star, Zap, Brain, Shield, BarChart3, Users, MessageSquare } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen', role: 'Product Manager, TechCorp', avatar: 'SC', color: '#6C47FF',
    text: 'MemBot remembers every detail about our customers. It\'s like having a brilliant assistant who never forgets. Our CSAT jumped 34% in 3 months.',
    stars: 5,
  },
  {
    name: 'Marcus Johnson', role: 'CEO, StartupLab', avatar: 'MJ', color: '#00D4FF',
    text: 'We went from losing 20% of customers annually to retaining 94% of them. MemBot\'s AI predictions saved us from countless churn incidents.',
    stars: 5,
  },
  {
    name: 'David Kim', role: 'CTO, Enterprise Solutions', avatar: 'DK', color: '#FFB800',
    text: 'The technical depth of MemBot\'s memory is incredible. It understands context across 150+ conversations and surfaces exactly what I need.',
    stars: 5,
  },
];

const features = [
  {
    icon: '🧠', color: '#6C47FF',
    title: 'Persistent Memory', desc: 'AI remembers every interaction across all sessions. No more re-explaining. Conversations pick up exactly where they left off.'
  },
  {
    icon: '🎯', color: '#00D4FF',
    title: 'Deep Personalization', desc: 'Tailor every response to individual preferences, communication style, and goals. Every customer feels uniquely understood.'
  },
  {
    icon: '⚡', color: '#00E5A0',
    title: 'Real-time Insights', desc: 'Instant AI analysis of customer sentiment, churn risk, and engagement patterns. Act before problems arise.'
  },
  {
    icon: '🔒', color: '#FFB800',
    title: 'Enterprise Security', desc: 'SOC 2 Type II certified. End-to-end encryption. Your customer data is protected with military-grade security.'
  },
  {
    icon: '📊', color: '#FF4D6D',
    title: 'Rich Analytics', desc: 'Beautiful dashboards showing memory growth, emotion trends, satisfaction scores, and team performance metrics.'
  },
  {
    icon: '🤝', color: '#6C47FF',
    title: 'Team Collaboration', desc: 'Shared customer context across your entire team. No more siloed conversations or repeated questions.'
  },
];

const faqs = [
  {
    q: 'How does MemBot\'s AI memory work?',
    a: 'MemBot uses advanced NLP to extract key information from every conversation — preferences, goals, pain points, context — and stores it in a structured memory graph. This context is automatically surfaced in future conversations.'
  },
  {
    q: 'Is my customer data secure?',
    a: 'Absolutely. MemBot is SOC 2 Type II certified, GDPR compliant, and uses AES-256 encryption at rest and in transit. We never train on your customer data without explicit consent.'
  },
  {
    q: 'Can MemBot integrate with my existing tools?',
    a: 'Yes! We integrate with Slack, HubSpot, Salesforce, Intercom, Zendesk, and 50+ other tools via native integrations and Zapier webhooks.'
  },
  {
    q: 'How many customers can I manage?',
    a: 'The Free plan supports up to 100 customers. Pro supports 2,500, and Enterprise is unlimited with dedicated infrastructure.'
  },
  {
    q: 'What happens to the AI\'s memory when a customer is deleted?',
    a: 'Customer data and all associated memories are permanently deleted within 30 days, in compliance with GDPR\'s right-to-erasure requirements.'
  },
];

const demoMessages = [
  { role: 'user', text: 'Hey, can you help me plan our product launch?' },
  { role: 'assistant', text: '📋 I remember you\'re launching your AI churn prediction feature in 6 weeks. Based on your Q2 success, I\'d recommend starting with beta access for your top 20 users...' },
  { role: 'user', text: 'Perfect. Draft a launch email.' },
  { role: 'assistant', text: '✉️ Here\'s a personalized email for your segment — factoring in your direct communication style and data-driven positioning...' },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [demoStep, setDemoStep] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDemoStep(s => (s + 1) % (demoMessages.length + 1));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleMessages = demoMessages.slice(0, demoStep);

  return (
    <div className="landing" data-theme="dark">
      {/* Nav */}
      <nav className="hero-nav">
        <div className="nav-logo">
          <span>🧠</span> MemBot AI X
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How It Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-cta">
          <button className="btn btn-ghost" onClick={() => navigate('/login')}>Sign In</button>
          <button className="btn btn-primary" onClick={() => navigate('/signup')}>Get Started Free</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <Particles />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            🚀 Introducing MemBot AI X 2.0
          </div>

          <h1 className="hero-title">
            The AI that{' '}
            <span className="highlight">
              <TypingAnimation
                texts={['never forgets.', 'remembers everything.', 'knows your customers.', 'builds relationships.']}
                speed={80}
                pause={2200}
              />
            </span>
          </h1>

          <p className="hero-subtitle">
            MemBot AI X remembers every customer across every conversation — their goals, preferences, and history — delivering hyper-personalized experiences that drive loyalty, retention, and revenue.
          </p>

          <div className="hero-cta-group">
            <button className="btn btn-primary btn-hero" onClick={() => navigate('/signup')}>
              Start Free — No credit card <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary btn-hero" onClick={() => navigate('/dashboard')}>
              View Live Demo
            </button>
          </div>

          <div className="hero-stats">
            {[
              { value: '10M+', label: 'Memories Stored' },
              { value: '94%', label: 'Retention Rate' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '2,400+', label: 'Teams Using' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Chat */}
      <div style={{ padding: '0 2rem 4rem', maxWidth: 700, margin: '0 auto' }}>
        <div className="demo-chat">
          <div className="demo-chat-header">
            <div className="avatar avatar-md" style={{ background: 'linear-gradient(135deg, #6C47FF, #00D4FF)', color: 'white' }}>SC</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Sarah Chen</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span className="status-dot status-online" />
                128 memories stored
              </div>
            </div>
            <span className="badge badge-primary" style={{ marginLeft: 'auto' }}>🧠 AI Memory Active</span>
          </div>

          {visibleMessages.map((msg, i) => (
            <div key={i} className={`demo-message ${msg.role}`}>
              <div className="avatar avatar-sm" style={{
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg, #6C47FF, #00D4FF)'
                  : 'linear-gradient(135deg, #00E5A0, #00D4FF)',
                color: 'white'
              }}>
                {msg.role === 'user' ? 'SC' : '🧠'}
              </div>
              <div className={`demo-bubble ${msg.role}`}>{msg.text}</div>
            </div>
          ))}

          {demoStep > 0 && demoStep <= demoMessages.length && demoStep % 2 === 0 && (
            <div className="demo-message assistant">
              <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg, #00E5A0, #00D4FF)', color: 'white' }}>🧠</div>
              <div className="demo-bubble assistant">
                <div className="ai-thinking">
                  <div className="thinking-dot" />
                  <div className="thinking-dot" />
                  <div className="thinking-dot" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Features */}
      <div id="features" style={{ background: 'var(--bg-surface)', padding: '0', borderTop: '1px solid var(--border)' }}>
        <div className="section">
          <div className="section-label">Features</div>
          <h2 className="section-title">Everything you need to <span className="gradient-text">remember</span></h2>
          <p className="section-subtitle">Powerful AI memory features that transform how you serve customers, built for teams that care about relationships.</p>

          <div className="features-grid">
            {features.map((f, i) => (
              <div key={f.title} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon" style={{ background: `${f.color}22` }}>
                  <span style={{ fontSize: '1.5rem' }}>{f.icon}</span>
                </div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div id="how">
        <div className="section">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div className="section-label">How It Works</div>
            <h2 className="section-title">Up and running in <span className="gradient-text">3 steps</span></h2>
          </div>

          <div className="steps-grid">
            {[
              { n: '1', title: 'Connect', desc: 'Integrate MemBot with your existing chat platform in minutes. No complex setup required.' },
              { n: '2', title: 'Remember', desc: 'AI automatically extracts and stores customer context, preferences, and history from every conversation.' },
              { n: '3', title: 'Personalize', desc: 'Every future interaction is informed by rich memory — creating deeply personal, human-like experiences.' },
            ].map((step, i) => (
              <div key={step.n} className="step-card" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="step-number">{step.n}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="section">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">Loved by <span className="gradient-text">2,400+ teams</span></h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={t.name} className="testimonial-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="avatar avatar-md" style={{ background: t.color, color: 'white' }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing">
        <div className="section">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div className="section-label">Pricing</div>
            <h2 className="section-title">Simple, <span className="gradient-text">transparent</span> pricing</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Start free. Scale as you grow. No hidden fees, ever.</p>
          </div>

          <div className="pricing-grid">
            {[
              {
                plan: 'Free',
                price: '$0',
                period: '/month forever',
                features: ['Up to 100 customers', '1,000 memories/month', 'Basic chat interface', 'Email support', '7-day history'],
                cta: 'Get Started Free',
                popular: false,
              },
              {
                plan: 'Pro',
                price: '$49',
                period: '/month per workspace',
                features: ['Up to 2,500 customers', 'Unlimited memories', 'Advanced analytics', 'AI suggestions', 'Priority support', 'API access', 'All integrations'],
                cta: 'Start 14-Day Trial',
                popular: true,
              },
              {
                plan: 'Enterprise',
                price: '$199',
                period: '/month per workspace',
                features: ['Unlimited customers', 'Unlimited memories', 'Custom AI training', 'SSO & SAML', 'Dedicated support', 'SLA guarantee', 'On-premise option'],
                cta: 'Contact Sales',
                popular: false,
              },
            ].map(plan => (
              <div key={plan.plan} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="pricing-popular-badge">Most Popular</div>}
                <div className="pricing-plan">{plan.plan}</div>
                <div className="pricing-price">{plan.price}</div>
                <div className="pricing-period">{plan.period}</div>
                <ul className="pricing-features">
                  {plan.features.map(f => (
                    <li key={f} className="pricing-feature">
                      <Check size={14} color="var(--success)" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => navigate('/signup')}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div id="faq" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="section">
          <div className="section-label">FAQ</div>
          <h2 className="section-title">Frequently asked <span className="gradient-text">questions</span></h2>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                  {faq.q}
                  <ChevronDown
                    size={18}
                    style={{
                      transition: 'transform 0.2s',
                      transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {activeFaq === i && <div className="faq-answer">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
        padding: '5rem 2rem',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>
          Ready to never forget again?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
          Join 2,400+ teams using MemBot AI X to build unforgettable customer relationships.
        </p>
        <button
          className="btn"
          style={{ background: 'white', color: 'var(--primary)', fontSize: '1rem', padding: '0.875rem 2.5rem', borderRadius: 'var(--radius-lg)', fontWeight: 700 }}
          onClick={() => navigate('/signup')}
        >
          Get Started Free — It takes 2 minutes
        </button>
      </div>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-grid">
          <div>
            <div className="nav-logo" style={{ marginBottom: '1rem' }}>
              <span>🧠</span> MemBot AI X
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 280, marginBottom: '1.5rem' }}>
              The AI customer memory platform that remembers everything so you can focus on what matters — building genuine relationships.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div className="newsletter-form">
                <input className="newsletter-input" placeholder="Enter your email" />
                <button className="btn btn-primary" style={{ padding: '0.625rem 1rem' }}>Subscribe</button>
              </div>
            </div>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Contact'] },
            { title: 'Resources', links: ['Documentation', 'API Reference', 'Community', 'Support', 'Privacy'] },
          ].map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <div className="footer-links">
                {col.links.map(link => <a key={link} href="#">{link}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', maxWidth: 1200, margin: '0 auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <span>© 2026 MemBot AI X. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Privacy</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Terms</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

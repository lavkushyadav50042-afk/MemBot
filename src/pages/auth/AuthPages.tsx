import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/pages.css';
import { Eye, EyeOff, Github } from 'lucide-react';

type AuthScreen = 'login' | 'signup' | 'forgot' | 'otp' | 'welcome';

const AuthPages: React.FC = () => {
  const [screen, setScreen] = useState<AuthScreen>('login');
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setScreen('welcome');
    setTimeout(() => navigate('/dashboard'), 1800);
  };

  const handleSignup = () => setScreen('otp');
  const handleOtp = () => {
    setScreen('welcome');
    setTimeout(() => navigate('/dashboard'), 1800);
  };

  return (
    <div className="auth-page">
      <div className="auth-blob-1" />
      <div className="auth-blob-2" />

      {/* Welcome Screen */}
      {screen === 'welcome' && (
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'float 2s ease-in-out infinite' }}>🎉</div>
          <h2 className="auth-title">Welcome to MemBot AI X!</h2>
          <p className="auth-subtitle">Setting up your AI memory dashboard...</p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
            <div style={{ width: 40, height: 40, border: '3px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          </div>
        </div>
      )}

      {/* OTP Screen */}
      {screen === 'otp' && (
        <div className="auth-card">
          <div className="auth-logo">
            <div className="logo-icon" style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,var(--primary),var(--accent))', display:'flex',alignItems:'center',justifyContent:'center', fontSize:'1.25rem' }}>🧠</div>
            <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize:'1.2rem', background:'linear-gradient(135deg,var(--primary),var(--accent))', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>MemBot AI X</span>
          </div>
          <h2 className="auth-title">Verify your email</h2>
          <p className="auth-subtitle">We sent a 6-digit code to your email address</p>

          <div className="otp-inputs">
            {[0,1,2,3,4,5].map(i => (
              <input
                key={i}
                className="otp-input"
                maxLength={1}
                onKeyUp={(e) => {
                  if (e.key !== 'Backspace' && (e.target as HTMLInputElement).value) {
                    const next = (e.target as HTMLElement).nextElementSibling as HTMLInputElement;
                    if (next) next.focus();
                  }
                }}
              />
            ))}
          </div>

          <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', fontSize:'1rem', padding:'0.875rem' }} onClick={handleOtp}>
            Verify Email
          </button>

          <p style={{ textAlign:'center', fontSize:'0.875rem', color:'var(--text-muted)', marginTop:'1rem' }}>
            Didn't receive code? <button style={{background:'none',border:'none',cursor:'pointer',color:'var(--primary)',fontWeight:600,fontSize:'0.875rem'}}>Resend</button>
          </p>
        </div>
      )}

      {/* Forgot Password */}
      {screen === 'forgot' && (
        <div className="auth-card">
          <div className="auth-logo">
            <div style={{ width:40,height:40,borderRadius:10,background:'linear-gradient(135deg,var(--primary),var(--accent))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem' }}>🧠</div>
            <span style={{ fontFamily:'Outfit',fontWeight:800,fontSize:'1.2rem',background:'linear-gradient(135deg,var(--primary),var(--accent))',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent' }}>MemBot AI X</span>
          </div>
          <h2 className="auth-title">Reset password</h2>
          <p className="auth-subtitle">Enter your email and we'll send you a reset link</p>

          <div className="auth-form">
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="input" type="email" placeholder="you@company.com" />
            </div>
            <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', marginTop:'0.5rem' }} onClick={() => setScreen('login')}>
              Send Reset Link
            </button>
            <button className="btn btn-ghost" style={{ width:'100%', justifyContent:'center' }} onClick={() => setScreen('login')}>
              ← Back to Login
            </button>
          </div>
        </div>
      )}

      {/* Login */}
      {screen === 'login' && (
        <div className="auth-card">
          <div className="auth-logo">
            <div style={{ width:40,height:40,borderRadius:10,background:'linear-gradient(135deg,var(--primary),var(--accent))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem' }}>🧠</div>
            <span style={{ fontFamily:'Outfit',fontWeight:800,fontSize:'1.2rem',background:'linear-gradient(135deg,var(--primary),var(--accent))',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent' }}>MemBot AI X</span>
          </div>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Sign in to your AI memory platform</p>

          <div className="auth-form">
            <div style={{ display:'flex', gap:'0.75rem' }}>
              <button className="social-btn" style={{ flex:1 }}>
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button className="social-btn" style={{ flex:1 }}>
                <Github size={18} />
                GitHub
              </button>
            </div>

            <div className="auth-divider">or continue with email</div>

            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="input" type="email" placeholder="you@company.com" defaultValue="demo@membot.ai" />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position:'relative' }}>
                <input className="input" type={showPw ? 'text' : 'password'} placeholder="••••••••" defaultValue="demo123" style={{ paddingRight:'3rem' }} />
                <button
                  onClick={() => setShowPw(!showPw)}
                  style={{ position:'absolute',right:'0.75rem',top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{ display:'flex', justifyContent:'flex-end' }}>
              <button
                className="btn btn-ghost"
                style={{ padding:'0',fontSize:'0.825rem',color:'var(--primary)' }}
                onClick={() => setScreen('forgot')}
              >
                Forgot password?
              </button>
            </div>

            <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', fontSize:'1rem', padding:'0.875rem', marginTop:'0.5rem' }} onClick={handleLogin}>
              Sign In
            </button>

            <p style={{ textAlign:'center', fontSize:'0.875rem', color:'var(--text-muted)' }}>
              Don't have an account?{' '}
              <button style={{background:'none',border:'none',cursor:'pointer',color:'var(--primary)',fontWeight:700,fontSize:'0.875rem'}} onClick={() => setScreen('signup')}>
                Sign up free
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Signup */}
      {screen === 'signup' && (
        <div className="auth-card">
          <div className="auth-logo">
            <div style={{ width:40,height:40,borderRadius:10,background:'linear-gradient(135deg,var(--primary),var(--accent))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem' }}>🧠</div>
            <span style={{ fontFamily:'Outfit',fontWeight:800,fontSize:'1.2rem',background:'linear-gradient(135deg,var(--primary),var(--accent))',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent' }}>MemBot AI X</span>
          </div>
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-subtitle">Start building unforgettable customer relationships</p>

          <div className="auth-form">
            <div style={{ display:'flex', gap:'0.75rem' }}>
              <button className="social-btn" style={{ flex:1 }}>
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button className="social-btn" style={{ flex:1 }}>
                <Github size={18} />
                GitHub
              </button>
            </div>

            <div className="auth-divider">or sign up with email</div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.875rem' }}>
              <div className="form-group">
                <label className="form-label">First name</label>
                <input className="input" placeholder="Alex" />
              </div>
              <div className="form-group">
                <label className="form-label">Last name</label>
                <input className="input" placeholder="Johnson" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Work email</label>
              <input className="input" type="email" placeholder="you@company.com" />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="input" type={showPw ? 'text' : 'password'} placeholder="At least 8 characters" />
            </div>

            <p style={{ fontSize:'0.78rem', color:'var(--text-muted)', lineHeight:1.5 }}>
              By signing up, you agree to our <a href="#" style={{ color:'var(--primary)' }}>Terms of Service</a> and <a href="#" style={{ color:'var(--primary)' }}>Privacy Policy</a>.
            </p>

            <button className="btn btn-primary" style={{ width:'100%', justifyContent:'center', fontSize:'1rem', padding:'0.875rem' }} onClick={handleSignup}>
              Create Account
            </button>

            <p style={{ textAlign:'center', fontSize:'0.875rem', color:'var(--text-muted)' }}>
              Already have an account?{' '}
              <button style={{background:'none',border:'none',cursor:'pointer',color:'var(--primary)',fontWeight:700,fontSize:'0.875rem'}} onClick={() => setScreen('login')}>
                Sign in
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthPages;

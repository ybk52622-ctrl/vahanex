import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Radar } from 'lucide-react';
import { partners } from './data/siteData';

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [resetEmail, setResetEmail] = useState('');
  const [status, setStatus] = useState('');

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submit(event) {
    event.preventDefault();
    localStorage.setItem(
      'vahanex-admin-session',
      JSON.stringify({ email: form.email, signedInAt: Date.now() })
    );
    setStatus('Admin login successful. Opening Vahanex...');
    window.setTimeout(() => navigate('/'), 700);
  }

  function requestReset(event) {
    event.preventDefault();
    setStatus(`A demo password reset request has been prepared for ${resetEmail}. Connect an email service to send the real reset link.`);
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-visual">
          <div className="auth-photo gps-photo" role="img" aria-label="Professional GPS-enabled fleet vehicle"></div>
          <div className="auth-visual-overlay">
            <span><Radar /> LIVE GPS</span>
            <h2>Stay close to what matters.</h2>
            <p>Connected visibility for vehicles, fleets and daily operations.</p>
          </div>
        </div>
        <div className="auth-content">
          <Link to="/" className="auth-brand"><Radar /> VAHANEX</Link>
          <p className="eyebrow">ADMIN ACCESS</p>
          <h1>{forgot ? 'Reset your password' : 'Admin login'}</h1>
          <p className="auth-intro">
            {forgot
              ? 'Enter your admin email to prepare a password reset request.'
              : 'Sign in to access the Vahanex administration workspace.'}
          </p>

          {forgot ? (
            <form onSubmit={requestReset} className="auth-form">
              <label>
                Admin email
                <span className="auth-input"><Mail /><input required type="email" value={resetEmail} onChange={event => setResetEmail(event.target.value)} placeholder="email id*" /></span>
              </label>
              <button className="btn primary auth-submit">Request reset <ArrowRight /></button>
              <button type="button" className="forgot-link" onClick={() => { setForgot(false); setStatus(''); }}>Back to admin login</button>
            </form>
          ) : (
            <form onSubmit={submit} className="auth-form">
              <label>
                Admin email
                <span className="auth-input"><Mail /><input required type="email" name="email" value={form.email} onChange={change} placeholder="email id*" /></span>
              </label>
              <label>
                Password
                <span className="auth-input"><LockKeyhole /><input required minLength="6" type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={change} placeholder="password*" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff /> : <Eye />}</button></span>
              </label>
              <button type="button" className="forgot-link" onClick={() => { setForgot(true); setStatus(''); }}>Forgot password?</button>
              <button className="btn primary auth-submit">Admin login <ArrowRight /></button>
            </form>
          )}

          {status && <p role="status" className="auth-status">{status}</p>}
          <small className="auth-note">Demo admin authentication only. Connect a secure backend before production.</small>
        </div>
      </div>
      <section className="auth-trust" aria-label="Vahanex partner companies">
        <p className="eyebrow">TRUSTED BY GROWING TEAMS</p>
        <h2>Businesses use Vahanex to stay connected.</h2>
        <div className="partner-marquee">
          <div className="partner-track">
            {[...partners, ...partners].map((partner, index) => (
              <span className="partner-logo" key={`${partner.name}-${index}`} aria-hidden={index >= partners.length}>
                <img src={partner.image} alt={index >= partners.length ? '' : partner.name} />
              </span>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

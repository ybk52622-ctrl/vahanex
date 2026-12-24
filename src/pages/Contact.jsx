import React, { useState } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import PageTop from '../components/PageTop';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  function submit(event) {
    event.preventDefault();
    const text = [
      'Hello Vahanex, I want to request a demo.',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Message: ${form.message}`
    ].join('\n');
    window.open(`https://wa.me/919305815719?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setStatus('Your demo request is ready in WhatsApp. Press Send to deliver it.');
  }

  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=90" eyebrow="LET'S TALK" title="Tell us what you want to track." description="Share your requirements and request a Vahanex demo." />
      <section className="section">
        <div className="shell contact-grid">
          <div>
            <h2>Get in touch</h2>
            <p>Send your details directly to Vahanex on WhatsApp.</p>
            <p className="contact-line"><Mail /><span><small>Email</small><b>hello@vahanex.com</b></span></p>
            <p className="contact-line"><Phone /><span><small>Phone</small><b>+91 93058 15719</b></span></p>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <h2>Request a demo</h2>
            <div className="form-grid">
              <label>Name *<input required name="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
              <label>Email *<input required type="email" name="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
              <label>Phone *<input required type="tel" name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></label>
              <label className="wide">Message *<textarea required rows="5" name="message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></label>
            </div>
            <button className="btn primary">Send via WhatsApp <ArrowRight /></button>
            {status && <p role="status" className="success">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}

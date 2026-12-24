import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTop from '../components/PageTop';
import { companyLinks, faqs, industries } from '../data/siteData';

export function HowItWorks() {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=90" eyebrow="HOW IT WORKS" title="From live data to clear decisions." description="Connect your assets, define operational rules and turn movement into useful insight." />
      <section className="section"><div className="shell steps-grid">
        {[
          ['01', 'Connect', 'Add the vehicles, people or assets you want to monitor.'],
          ['02', 'Configure', 'Set alerts, routes, teams and reporting preferences.'],
          ['03', 'Operate', 'Use live maps, reports and AI summaries to act faster.']
        ].map(([number, title, text]) => <article key={number}><b>{number}</b><h2>{title}</h2><p>{text}</p></article>)}
      </div></section>
    </>
  );
}

export function About() {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=90" eyebrow="ABOUT VAHANEX" title="A clearer connection to every moving operation." description="Vahanex brings tracking, automation and reporting into one practical workspace." />
      <section className="section"><div className="shell split-layout"><div><p className="eyebrow">OUR APPROACH</p><h2>Useful technology. Clear experiences.</h2><p>Vahanex is built around simple setup, reliable visibility and operational clarity for businesses and individuals.</p></div><div className="about-panel"><h3>One connected view</h3><p>Vehicles, people, assets, alerts and reports in a single operational experience.</p></div></div></section>
    </>
  );
}

export function Industries() {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=90" eyebrow="INDUSTRIES" title="Built for the way every industry moves." description="Connected tracking for transport, construction, emergency response, retail and public operations." />
      <section className="section"><div className="shell industry-grid">
        {industries.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div></section>
    </>
  );
}

export function Company() {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=90" eyebrow="COMPANY" title="The people and purpose behind Vahanex." description="Discover our journey, team, media, careers and partnership opportunities." />
      <section className="section"><div className="shell company-grid">
        {companyLinks.map(([title, path, description]) => <Link key={title} to={path}><h3>{title}</h3><p>{description}</p></Link>)}
      </div></section>
    </>
  );
}

export function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90" eyebrow="HELP CENTER" title="Frequently asked questions." description="Helpful answers about Vahanex tracking and operations." />
      <section className="section"><div className="shell faq-list large">
        {faqs.map((item, index) => (
          <article className="faq-item" key={item.question}>
            <button onClick={() => setActive(active === index ? -1 : index)}>{item.question}<span>{active === index ? '−' : '+'}</span></button>
            {active === index && <p>{item.answer}</p>}
          </article>
        ))}
      </div></section>
    </>
  );
}

export function Legal({ privacy = false }) {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=90" eyebrow="LEGAL" title={privacy ? 'Privacy policy' : 'Terms & conditions'} description="Template legal content for Vahanex. Review with qualified counsel before launch." />
      <section className="section"><div className="shell legal"><h2>1. Website use</h2><p>Use this website lawfully and do not interfere with its operation.</p><h2>2. Tracking information</h2><p>Capabilities and availability depend on the configured devices, region and service plan.</p><h2>3. Data and privacy</h2><p>Production deployments should explain collection, storage, use and retention of personal and operational data.</p></div></section>
    </>
  );
}

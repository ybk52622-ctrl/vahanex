import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  Bot,
  Building2,
  Check,
  Fuel,
  MapPinned,
  Landmark,
  PackageCheck,
  Radar,
  Route,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Utensils,
  Users,
  Video
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyLinks, faqs, industries, partners, solutions } from '../data/siteData';

const icons = { MapPinned, Truck, Users, PackageCheck, Fuel, Video, ShieldCheck, Bot, Building2, ShoppingCart, Utensils, BatteryCharging, Landmark, Route };
const industryIcons = { Truck, Building2, ShieldCheck, Utensils, ShoppingCart, Bus: Truck, BriefcaseMedical: ShieldCheck };

function SectionHead({ eyebrow, title, description }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');

  function askAI(event) {
    event.preventDefault();
    const question = aiQuestion.trim();
    if (!question) return;

    const lowerQuestion = question.toLowerCase();
    let answer =
      'Vahanex can help you connect vehicles, people and assets, then turn live activity into clear operational insights.';

    if (/fleet|vehicle|tracking|location/.test(lowerQuestion)) {
      answer = 'Vahanex live tracking shows vehicle location, speed, stops and status in one operational map.';
    } else if (/fuel|cost|saving/.test(lowerQuestion)) {
      answer = 'Vahanex fuel monitoring helps identify unusual usage, reduce waste and understand fleet consumption.';
    } else if (/delivery|last mile|dispatch/.test(lowerQuestion)) {
      answer = 'Vahanex delivery management improves last-mile visibility with dispatch control, live updates and route planning.';
    } else if (/driver|safety|alert/.test(lowerQuestion)) {
      answer = 'Vahanex can monitor driver activity, incidents and configurable alerts to improve fleet safety.';
    }

    setAiAnswer(answer);
  }

  return (
    <>
      <section className="home-hero">
        <div className="shell hero-grid">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
            <span className="hero-pill"><Radar /> One platform. Complete control.</span>
            <h1>We track everything<br /><b>that matters to you.</b></h1>
            <p>Track, monitor and optimize vehicles, people and assets in real time through one connected platform.</p>
            <div className="hero-actions">
              <Link className="btn primary" to="/contact">Book a demo <ArrowRight /></Link>
              <a className="btn outline" href="#how-it-works">How it works</a>
            </div>
          </motion.div>
          <motion.div className="hero-media" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}>
            <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1200&q=90">
              <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4" type="video/mp4" />
            </video>
            <div className="live-card"><span><MapPinned /></span><div><b>Live operations</b><small>Every asset, in one view</small></div><em>LIVE</em></div>
          </motion.div>
        </div>
      </section>

      <section className="partner-strip">
        <div className="shell">
          <p>Trusted by operations teams across growing businesses</p>
          <div className="partner-marquee">
            <div className="partner-track">
              {[...partners, ...partners].map((partner, index) => (
                <span className="partner-logo" key={`${partner.name}-${index}`}>
                  <img src={partner.image} alt={partner.name} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="shell">
          <SectionHead eyebrow="HOW IT WORKS" title="One platform. Endless possibilities." description="Connect assets, processes and people to create a unified operational view." />
          <div className="audience-grid">
            <article>
              <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85" alt="Fleet operations" />
              <div><span><Truck /></span><h3>Engineered for enterprises</h3><p>Track fleets, optimize deliveries and streamline complex operations.</p></div>
            </article>
            <article>
              <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85" alt="Personal vehicle" />
              <div><span><ShieldCheck /></span><h3>Designed for individuals</h3><p>Keep vehicles, loved ones and personal assets connected and visible.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="shell">
          <SectionHead eyebrow="CONNECTED OPERATIONS" title="Track, automate, optimize and simplify." description="One workspace to bring live movement, alerts, routes and reports together." />
          <div className="capability-grid">
            {[
              ['Live tracking', 'See location, speed, stops and status as activity happens.', MapPinned],
              ['Smart automation', 'Create rules for speed, idling, route changes and late arrivals.', Bot],
              ['Cost optimization', 'Reduce idle time, find shorter routes and spot unusual fuel activity.', Route],
              ['Simple reporting', 'Turn trips, fuel, drivers and costs into clear operational reports.', Check]
            ].map(([title, text, Icon]) => (
              <article key={title}><span><Icon /></span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead eyebrow="ABOUT VAHANEX" title="Built around trust, clarity and growth." description="Explore our journey, media, careers and partnership opportunities." />
          <div className="company-grid">
            {companyLinks.map(([title, path, description]) => (
              <Link key={title} to={path}>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead eyebrow="OUR SOLUTIONS" title="Whatever you need, Vahanex can help." description="Purpose-built capabilities for fleets, delivery teams, field workforce and connected assets." />
          <div className="solution-grid">
            {[solutions[6], solutions[0], solutions[4], solutions[8], solutions[9], solutions[12]].map(item => {
              const Icon = icons[item.icon];
              return (
                <article key={item.id}>
                  <span><Icon /></span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/contact">Request demo <ArrowRight /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="shell">
          <SectionHead eyebrow="INDUSTRIES" title="Built for the way every industry moves." description="Connected tracking capabilities for teams across transport, construction, emergency response and daily operations." />
          <div className="industry-grid">
            {industries.slice(0, 6).map(([title, description, iconName]) => {
              const Icon = industryIcons[iconName];
              return (
                <article key={title}>
                  <span><Icon /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="shell faq-layout">
          <div className="faq-top-row">
            <div className="faq-intro">
              <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Questions, answered.</h2>
              <p>Helpful details about Vahanex tracking and operations.</p>
            </div>
            <div className="ai-agent">
              <div className="ai-agent-head"><span><Bot /></span><div><b>Vahanex AI Agent</b><small>Ask about tracking, fleet, fuel or delivery</small></div></div>
              <form onSubmit={askAI}>
                <input value={aiQuestion} onChange={event => setAiQuestion(event.target.value)} placeholder="Ask Vahanex AI..." aria-label="Ask Vahanex AI" />
                <button aria-label="Ask Vahanex AI"><ArrowRight /></button>
              </form>
              <div className="ai-suggestions">
                {['Track my fleet', 'Reduce fuel cost', 'Improve delivery'].map(question => (
                  <button type="button" key={question} onClick={() => setAiQuestion(question)}>{question}</button>
                ))}
              </div>
              {aiAnswer && <p className="ai-answer" role="status">{aiAnswer}</p>}
            </div>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 4).map((item, index) => (
              <article className="faq-item" key={item.question}>
                <button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}>
                  {item.question}<span>{activeFaq === index ? '−' : '+'}</span>
                </button>
                {activeFaq === index && <p>{item.answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="shell">
          <p>READY TO CONNECT YOUR OPERATIONS?</p>
          <h2>Make every journey clearer.</h2>
          <Link className="btn white" to="/contact">Book a demo <ArrowRight /></Link>
        </div>
      </section>
    </>
  );
}

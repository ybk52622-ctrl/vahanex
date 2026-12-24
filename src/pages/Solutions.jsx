import React from 'react';
import { ArrowRight, BatteryCharging, Bot, Building2, Fuel, Landmark, MapPinned, PackageCheck, Route, ShieldCheck, Truck, Users, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTop from '../components/PageTop';
import { solutions } from '../data/siteData';

const icons = { MapPinned, Truck, Users, PackageCheck, Fuel, Video, BatteryCharging, Bot, Building2, Landmark, Route, ShieldCheck };

export default function Solutions() {
  return (
    <>
      <PageTop image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=90" eyebrow="VAHANEX SOLUTIONS" title="One platform for every moving operation." description="Explore connected capabilities for fleets, delivery, workforce and assets." />
      <section className="section">
        <div className="shell solution-grid">
          {solutions.map(item => {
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
      </section>
    </>
  );
}

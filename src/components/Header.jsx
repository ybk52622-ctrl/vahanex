import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { industries, solutions } from '../data/siteData';

const links = [
  ['Home', '/'],
  ['How it works', '/how-it-works'],
  ['About', '/about'],
  ['FAQ', '/faq'],
  ['Contact', '/contact']
];

const mobileSolutionTitles = {
  'real-time-tracking': 'Fleet Management',
  'yard-parking': 'Yard & Parking',
  'battery-management': 'Battery Management',
  'highway-om': 'Highway O&M',
  'last-mile': 'Last Mile'
};

const mobileIndustryTitles = {
  'Transportation & Logistics': 'Transport & Logistics',
  'Emergency Services': 'Emergency',
  'Food & Beverages': 'Food & Beverage',
  'Pharmaceutical': 'Pharma',
  'E-commerce & Retail': 'E-commerce'
};

export function Logo() {
  return (
    <Link to="/" className="site-logo" aria-label="Vahanex home">
      <img src="/vahanex-logo.jpg" alt="Vahanex" />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState('');
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDropdown('');
  }, [location]);

  useEffect(() => {
    function closeDropdown(event) {
      if (!event.target.closest('.nav-dropdown, .mobile-nav-dropdown')) {
        setActiveDropdown('');
      }
    }
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);

  function toggleDropdown(event, name) {
    event.stopPropagation();
    setActiveDropdown(current => current === name ? '' : name);
  }

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="shell site-nav">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path}>{label}</NavLink>
          ))}
          <div className={activeDropdown === 'solutions' ? 'nav-dropdown open' : 'nav-dropdown'}>
            <button type="button" aria-expanded={activeDropdown === 'solutions'} onClick={event => toggleDropdown(event, 'solutions')}>Solutions <ChevronDown /></button>
            <div className="dropdown-panel solution-menu">
              <p>OUR SOLUTIONS</p>
              {solutions.map(item => <Link key={item.id} to="/solutions"><b>{item.title}</b><small>{item.description}</small></Link>)}
            </div>
          </div>
          <div className={activeDropdown === 'industries' ? 'nav-dropdown open' : 'nav-dropdown'}>
            <button type="button" aria-expanded={activeDropdown === 'industries'} onClick={event => toggleDropdown(event, 'industries')}>Industries <ChevronDown /></button>
            <div className="dropdown-panel industry-menu">
              <p>INDUSTRIES</p>
              {industries.map(([title, description]) => <Link key={title} to="/industries"><b>{title}</b><small>{description}</small></Link>)}
            </div>
          </div>
        </nav>
        <div className="header-actions desktop-nav">
          <Link className="btn primary" to="/login">Admin login <ArrowRight /></Link>
        </div>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
            {links.map(([label, path]) => (
              <Link key={path} to={path}>{label}</Link>
            ))}
            <div className={`mobile-nav-dropdown ${activeDropdown === 'solutions' ? 'open' : ''}`}>
              <button type="button" aria-expanded={activeDropdown === 'solutions'} onClick={event => toggleDropdown(event, 'solutions')}>
                Solutions <ChevronDown />
              </button>
              <div className="mobile-dropdown-panel">
                {solutions.map(item => (
                  <Link key={item.id} to="/solutions">
                    <b>{mobileSolutionTitles[item.id] || item.title}</b>
                  </Link>
                ))}
              </div>
            </div>
            <div className={`mobile-nav-dropdown ${activeDropdown === 'industries' ? 'open' : ''}`}>
              <button type="button" aria-expanded={activeDropdown === 'industries'} onClick={event => toggleDropdown(event, 'industries')}>
                Industries <ChevronDown />
              </button>
              <div className="mobile-dropdown-panel">
                {industries.map(([title]) => (
                  <Link key={title} to="/industries">
                    <b>{mobileIndustryTitles[title] || title}</b>
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/login">Admin login</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

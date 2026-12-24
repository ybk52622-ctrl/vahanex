import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPinned, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Header';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p className="footer-description">Connected visibility for vehicles, fleets, people and the things that matter.</p>
          <p className="footer-mobile-text">Track everything that matters.</p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter /></a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/company">Company</Link>
          <Link to="/about">About</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Admin login</Link>
          <Link to="/contact">Request demo</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p><Mail /><span>hello@vahanex.com</span></p>
          <p><Phone /><span>+91 93058 15719</span></p>
          <p><MapPinned /><span>India</span></p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Vahanex. All rights reserved.</span>
        <span><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}

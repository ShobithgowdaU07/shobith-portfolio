import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp } from 'react-icons/fi';
import './Footer.css';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <a href="#home" className="footer-logo">
            <span className="navbar-logo-bracket">&lt;</span>
            Shobith<span className="navbar-logo-dot">.</span>UG
            <span className="navbar-logo-bracket">/&gt;</span>
          </a>

          <nav className="footer-links">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="footer-socials">
            <a href="https://github.com/ShobithgowdaU07" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href="https://www.linkedin.com/in/shobithugowda" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Shobith U Gowda. All rights reserved.</p>
          <button className="footer-top-btn" onClick={scrollTop} aria-label="Back to top">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

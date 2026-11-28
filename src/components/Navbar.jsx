import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useScrollSpy } from '../hooks/useScrollSpy';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const links = [['Home','home'],['About','about'],['Skills','skills'],['Projects','projects'],['Achievements','achievements'],['Certifications','certifications'],['Contact','contact']];
export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(links.map(([, id]) => id));
  return <header className="site-header">
    <nav className="nav-shell container" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label="Sonai Roshini home">SR<span>.</span></a>
      <button className="icon-button menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>)}
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      <div className="desktop-theme"><ThemeToggle theme={theme} onToggle={toggleTheme} /></div>
    </nav>
  </header>;
}

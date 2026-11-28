import { useEffect, useState } from 'react';
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/profile';
import './Hero.css';

const roles = ['Full Stack Developer', 'MERN Developer', 'Problem Solver'];
function useTyping() {
  const [role, setRole] = useState('');
  useEffect(() => {
    let roleIndex = 0, charIndex = 0, deleting = false, timer;
    const tick = () => {
      const current = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      setRole(current.slice(0, charIndex));
      if (!deleting && charIndex === current.length) { deleting = true; timer = setTimeout(tick, 1300); return; }
      if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
      timer = setTimeout(tick, deleting ? 42 : 78);
    };
    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, []);
  return role;
}
export default function Hero() {
  const role = useTyping();
  return <section className="hero section" id="home">
    <div className="container hero-grid">
      <div className="hero-copy">
        <div className="availability"><span />Open to internships &amp; full-time</div>
        <p className="hero-intro">Hello, I’m</p>
        <h1>{profile.name}<span className="name-period">.</span></h1>
        <p className="hero-role"><span>{role}</span><i aria-hidden="true" /></p>
        <p className="hero-tagline">Building thoughtful digital experiences, one line of code at a time.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View Projects <FiArrowDownRight /></a>
          <a className="button button-secondary" href={profile.resume} download>Download Resume <FiArrowUpRight /></a>
          <a className="button button-text" href="#contact">Contact Me <FiArrowUpRight /></a>
        </div>
        <div className="hero-socials" aria-label="Social links">
          <a href={`mailto:${profile.email}`} aria-label="Email Sonai Roshini"><FiMail /></a>
          <a href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><FiGithub /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-monogram">SR<span>.</span></div><div className="art-caption">FULL STACK<br/>DEVELOPER</div><div className="art-dot dot-one"/><div className="art-dot dot-two"/></div>
    </div>
  </section>;
}

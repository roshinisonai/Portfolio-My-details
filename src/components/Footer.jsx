import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profile';
import './Footer.css';
export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><a href="#home" className="footer-brand">SR<span>.</span></a><p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p><a className="careerezi-link" href={profile.careerEzi} target="_blank" rel="noreferrer">CareerEzi profile <FiArrowUpRight /></a><a href="#home" className="back-top" aria-label="Back to top"><FiArrowUp /></a></div></footer>;
}

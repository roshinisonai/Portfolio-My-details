import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import { certifications } from '../data/certifications';
import SectionTitle from './SectionTitle';
import './Certifications.css';
export default function Certifications() {
  return <section className="section section-soft" id="certifications"><div className="container"><SectionTitle eyebrow="Continuous learning" title="Certifications" description="Verified credentials from Fynity Innovations."/><div className="cert-grid">{certifications.map((item) => <article className="cert-card card reveal" key={item.title}><div className="cert-mark"><FiCheckCircle /></div><div className="cert-info"><h3>{item.title}</h3><p>{item.issuer}</p><span className="verified"><FiCheckCircle /> {item.status}</span></div><a className="verify-button" href={item.url} target="_blank" rel="noreferrer">Verify <FiArrowUpRight /></a></article>)}</div></div></section>;
}

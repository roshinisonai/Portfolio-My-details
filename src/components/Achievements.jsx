import { FiArrowUpRight, FiAward } from 'react-icons/fi';
import { achievements } from '../data/achievements';
import SectionTitle from './SectionTitle';
import './Achievements.css';
export default function Achievements() {
  return <section className="section" id="achievements"><div className="container"><SectionTitle eyebrow="Milestones" title="Achievements" description="Experiences that helped me grow."/><div className="achievement-list">{achievements.map((item) => <article className="achievement-card card reveal" key={item.title}><div className="achievement-icon"><FiAward /></div><div className="achievement-main"><div className="achievement-meta"><span>{item.organization}</span><span>{item.date}</span></div><h3>{item.title}</h3><p>{item.description}</p><a className="inline-link" href={item.url} target="_blank" rel="noreferrer">View achievement <FiArrowUpRight /></a></div></article>)}</div></div></section>;
}

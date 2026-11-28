import { FiBookOpen, FiAward } from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import './Education.css';

const education = [
  { title: 'Degree', detail: '[DEGREE]', school: '[COLLEGE]', year: '[YEAR]', icon: <FiBookOpen /> },
  { title: 'Intermediate / Diploma', detail: '[INTERMEDIATE DETAILS]', school: '[COLLEGE]', year: '[YEAR]', icon: <FiBookOpen /> },
  { title: 'SSC', detail: '[SSC DETAILS]', school: '[SCHOOL]', year: '[YEAR]', icon: <FiBookOpen /> },
  { title: 'Aarohan AI Fellowship 2026', detail: 'MERN · Batch 2026', school: 'Aarohan AI Fellowship', year: '2026', icon: <FiAward />, featured: true },
];
export default function Education() {
  return <section className="section" id="education"><div className="container"><SectionTitle eyebrow="Learning journey" title="Education" description="Academic background and focused learning."/><div className="education-grid">{education.map((item) => <article className={`education-card card reveal ${item.featured ? 'featured' : ''}`} key={item.title}><span className="education-icon">{item.icon}</span><div className="education-year">{item.year}</div><h3>{item.title}</h3><p>{item.detail}</p><span className="education-school">{item.school}</span></article>)}</div></div></section>;
}

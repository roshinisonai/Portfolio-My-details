import { FiBriefcase } from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import './Experience.css';

const experience = [];
export default function Experience() {
  return <section className="section section-soft" id="experience"><div className="container"><SectionTitle eyebrow="Professional journey" title="Experience" description="Work and learning beyond the classroom."/>{experience.length ? <div className="experience-list">{experience.map((entry) => <article className="experience-card card" key={entry.title}><h3>{entry.title}</h3><p>{entry.description}</p></article>)}</div> : <div className="experience-empty card reveal"><span className="empty-icon"><FiBriefcase /></span><div><h3>Ready for the next opportunity</h3><p>Actively seeking internships. Projects and hackathon work shown above.</p></div></div>}</div></section>;
}

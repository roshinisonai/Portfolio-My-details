import { skillGroups } from '../data/skills';
import SectionTitle from './SectionTitle';
import './Skills.css';
export default function Skills() {
  return <section className="section section-soft" id="skills"><div className="container"><SectionTitle eyebrow="What I work with" title="Skills & tools" description="A growing toolkit for building complete web applications."/><div className="skills-grid">{skillGroups.map((group) => <article className="skill-group card reveal" key={group.title}><h3>{group.title}</h3><div className="skill-chips">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></article>)}</div></div></section>;
}

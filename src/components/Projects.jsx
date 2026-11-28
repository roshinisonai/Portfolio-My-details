import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import './Projects.css';
export default function Projects() {
  const filters = useMemo(() => ['All', ...new Set(projects.flatMap((project) => project.tech))], []);
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((project) => filter === 'All' || project.tech.includes(filter));
  return <section className="section" id="projects"><div className="container"><SectionTitle eyebrow="Selected work" title="Projects" description="Things I have built and learned along the way."/><div className="project-filter" aria-label="Filter projects by technology">{filters.map((item) => <button key={item} className={filter === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><div className="projects-grid">{shown.map((project) => <ProjectCard project={project} key={project.title}/>)}</div></div></section>;
}

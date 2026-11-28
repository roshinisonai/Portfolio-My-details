import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import './ProjectCard.css';
export default function ProjectCard({ project }) {
  return <article className="project-card card reveal"><div className="project-topline"><span className="project-index">SELECTED PROJECT</span><span className="project-date">{project.subtitle.split('·').at(-1).trim()}</span></div><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><div className="project-tags">{project.tech.map((item) => <span className="project-tag" key={item}>{item}</span>)}</div><div className="project-actions"><a className="button button-primary button-small" href={project.demo} target="_blank" rel="noreferrer">Live Demo <FiArrowUpRight /></a><a className="button button-secondary button-small" href={project.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a></div></article>;
}

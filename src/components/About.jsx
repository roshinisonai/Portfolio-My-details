import { FiMapPin, FiMessageCircle, FiBookOpen, FiBriefcase } from 'react-icons/fi';
import { profile } from '../data/profile';
import SectionTitle from './SectionTitle';
import './About.css';

export default function About() {
  const facts = [
    { icon: <FiMapPin />, label: 'Location', value: profile.location },
    { icon: <FiMessageCircle />, label: 'Languages', value: profile.languages.join(', ') },
    { icon: <FiBookOpen />, label: 'Program', value: profile.program },
    { icon: <FiBriefcase />, label: 'Availability', value: profile.status },
  ];
  return <section className="section section-soft" id="about"><div className="container">
    <SectionTitle eyebrow="A little about me" title="About me" description="The person behind the code." />
    <div className="about-grid">
      <div className="profile-card reveal">
        {profile.photo ? <img className="profile-photo" src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy" /> : <div className="photo-placeholder" role="img" aria-label="Profile photo placeholder"><span>SR</span><small>PROFILE PHOTO</small></div>}
        <div className="profile-card-caption"><strong>{profile.name}</strong><span>{profile.title}</span></div>
      </div>
      <div className="about-content reveal"><p className="about-bio">{profile.bio}</p><div className="facts-grid">{facts.map((fact) => <div className="fact" key={fact.label}><span className="fact-icon">{fact.icon}</span><div><span className="fact-label">{fact.label}</span><strong>{fact.value}</strong></div></div>)}</div></div>
    </div>
  </div></section>;
}

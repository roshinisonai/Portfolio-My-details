import { FiMoon, FiSun } from 'react-icons/fi';
import './ThemeToggle.css';
export default function ThemeToggle({ theme, onToggle }) {
  return <button className="icon-button theme-toggle" onClick={onToggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title="Toggle color theme">
    {theme === 'light' ? <FiMoon /> : <FiSun />}
  </button>;
}

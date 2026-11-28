import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { profile } from '../data/profile';
import SectionTitle from './SectionTitle';
import './Contact.css';

const emailReady = (value) => value && !value.includes('[') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !emailReady(form.email) || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name, a valid email address, and a message.' }); return;
    }
    // Configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY in .env.local.
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus({ type: 'error', text: 'The contact form is not configured yet. Please use the direct email link.' }); return;
    }
    setSending(true); setStatus({ type: '', text: '' });
    try {
      await emailjs.send(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, { from_name: form.name, reply_to: form.email, message: form.message }, VITE_EMAILJS_PUBLIC_KEY);
      setStatus({ type: 'success', text: 'Thanks for reaching out. Your message was sent successfully.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: 'Something went wrong while sending your message. Please try again or email me directly.' });
    } finally { setSending(false); }
  };
  return <section className="section contact-section" id="contact"><div className="container"><SectionTitle eyebrow="Let’s connect" title="Get in touch" description="Have an opportunity or an idea? I’d be glad to hear from you."/><div className="contact-grid"><div className="contact-aside reveal"><h3>Let’s start a conversation.</h3><p>I am open to internships and full-time roles, and always happy to connect with fellow builders.</p><div className="contact-details"><a href={`mailto:${profile.email}`}><span className="contact-icon"><FiMail /></span><span><small>Email</small><strong>{profile.email}</strong></span><FiArrowUpRight /></a><div className="contact-detail"><span className="contact-icon"><FiMapPin /></span><span><small>Location</small><strong>{profile.location}</strong></span></div></div><div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a></div></div><form className="contact-form card reveal" onSubmit={submit} noValidate><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Your name" required/><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" placeholder="you@example.com" required/><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" value={form.message} onChange={update} placeholder="Tell me a little about what you have in mind..." rows="5" required/><button type="submit" className="button button-primary submit-button" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <FiArrowUpRight /></button>{status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}</form></div></div></section>;
}

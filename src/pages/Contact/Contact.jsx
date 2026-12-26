import React, { useState } from 'react';
import { Send, MapPin, Mail, Orbit, Sparkles, User, MessageSquare, CheckCircle2, AlertCircle, Loader2, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import './Contact.css';

const empty = { name: '', email: '', subject: '', message: '' };
const contactEmail = 'veekayvijay04@gmail.com';
const accessKey = '0befb89d-93ba-4359-873c-6c47ff99ac3d';

const socials = [
  { name: 'LinkedIn', description: 'Professional profile', icon: Linkedin, url: 'https://www.linkedin.com/in/yogesh-waran-v-b0b360243/', theme: 'linkedin' },
  { name: 'GitHub', description: 'Explore my code', icon: Github, url: 'https://github.com/VYogeshwaran-projects', theme: 'github' },
];

export default function Contact() {
  const [formData, setFormData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const reduced = useReducedMotion();
  const validateForm = () => {
    const next = {};
    Object.keys(empty).forEach(key => {
      if (!formData[key].trim()) next[key] = `${key[0].toUpperCase()}${key.slice(1)} is required`;
    });
    if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email.trim())) next.email = 'Email is invalid';
    setErrors(next);
    return !Object.keys(next).length;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (sending) return;
    if (!validateForm()) { setStatus({ type: 'error', text: 'Please check the required fields.' }); return; }
    if (!accessKey || accessKey === 'YOUR_NEW_ACCESS_KEY') { setStatus({ type: 'error', text: 'Contact form is not configured yet.' }); return; }
    setSending(true); setStatus(null);
    try {
      const form = new FormData();
      form.append('access_key', accessKey);
      Object.entries(formData).forEach(([key, value]) => form.append(key, value.trim()));
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: form });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Unable to send message.');
      setStatus({ type: 'success', text: 'Transmission received! Your message was sent successfully.' });
      setFormData({ ...empty }); setErrors({});
    } catch (error) { setStatus({ type: 'error', text: error.message || 'Please try again.' }); }
    finally { setSending(false); }
  };
  const fields = [ ['name','Your Name',User,'text','Your name'], ['email','Your Email',Mail,'email','you@example.com'], ['subject','Subject',MessageSquare,'text','What would you like to discuss?'], ['message','Your Message',MessageSquare,'textarea','Tell me about your idea...'] ];
  return (
    <main className="cosmic-contact">
      <motion.header className="cc-header" initial={reduced ? false : {opacity:0,y:-15}} animate={{opacity:1,y:0}}>
        <span className="cc-eyebrow"><Orbit size={16}/> ESTABLISH CONNECTION</span>
        <h1>Let's <span>Connect</span></h1>
        <p>Great ideas begin with a conversation.</p>
      </motion.header>
      <div className="cc-layout">
        <motion.aside className="cc-glass cc-info" initial={reduced ? false : {opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{duration:.6}}>
          <div className="cc-planet-area" aria-hidden="true"><div className="cc-planet"><Mail size={45}/><i className="cc-orbit"/><i className="cc-orbit cc-orbit-two"/><i className="cc-orbit cc-orbit-three"/></div></div>
          <h2>Communication Station</h2>
          <p className="cc-muted">Let's discuss projects, collaboration and new ideas.</p>
          <div className="cc-detail"><span className="cc-icon"><Mail size={21}/></span><div><small>Email</small>{contactEmail ? <a href={`mailto:${contactEmail}`}>{contactEmail}</a> : <span>Use the contact form</span>}</div></div>
          <div className="cc-detail"><span className="cc-icon violet"><MapPin size={21}/></span><div><small>Location</small><span>Chennai, India</span></div></div>
          <div className="cc-socials">
            <p className="cc-social-heading">CONNECT WITH ME</p>
            <div className="cc-social-grid">
              {socials.map(({ name, description, icon: Icon, url, theme }) => {
                const content = <><Icon size={23}/><span><strong>{name}</strong><small>{url ? description : 'Link not configured'}</small></span><ArrowUpRight className="cc-social-arrow" size={15}/></>;
                return url && /^https:\/\//i.test(url) ? (
                  <a key={name} className={`cc-social-link ${theme}`} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile (opens in new tab)`}>{content}</a>
                ) : <div key={name} className={`cc-social-link ${theme} disabled`} aria-disabled="true">{content}</div>;
              })}
            </div>
          </div>
          <div className="cc-signal"><span/> Communication channel</div>
        </motion.aside>
        <motion.section className="cc-glass cc-form-card" initial={reduced ? false : {opacity:0,x:24}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:reduced?0:.15}}>
          <h2><Sparkles size={22}/> Send a Transmission</h2>
          <p className="cc-muted">Have a project in mind? Let's talk.</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="cc-fields">{fields.map(([key,label,Icon,type,placeholder])=>{
              const props={id:`cc-${key}`,name:key,value:formData[key],placeholder,required:true,disabled:sending,'aria-invalid':!!errors[key],'aria-describedby':errors[key]?`cc-error-${key}`:undefined,onChange:e=>{setFormData(prev=>({...prev,[key]:e.target.value}));setErrors(prev=>({...prev,[key]:undefined}));}};
              return <div key={key} className={`cc-field ${key==='subject'||key==='message'?'cc-wide':''}`}><label htmlFor={props.id}><Icon size={14}/>{label}</label>{type==='textarea'?<textarea {...props} rows={4}/>:<input {...props} type={type} autoComplete={key==='name'?'name':key==='email'?'email':undefined}/>}{errors[key]&&<small className="cc-error" id={`cc-error-${key}`}>{errors[key]}</small>}</div>;
            })}</div>
            <button className="cc-send" type="submit" disabled={sending}>{sending?<><Loader2 className="cc-spin" size={18}/> Sending transmission...</>:<>Send Message <Send className="cc-rocket" size={18}/></>}</button>
          </form>
          {status&&<div role="status" className={`cc-status ${status.type}`}>{status.type==='success'?<CheckCircle2 size={19}/>:<AlertCircle size={19}/>}<span>{status.text}</span></div>}
        </motion.section>
      </div>
      <footer className="cc-footer"><Sparkles size={14}/> CONNECT · COLLABORATE · CREATE</footer>
    </main>
  );
}

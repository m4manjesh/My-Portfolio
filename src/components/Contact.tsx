import { useRef, useState } from 'react';
import { availability, contact, profile } from '../data/content';

export function Contact() {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);
  const heading = availability.openToWork ? availability.openContactHeading : availability.currentContactHeading;

  const selectEmail = () => {
    const el = emailRef.current;
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      selectEmail();
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-inner">
        <p className="kicker">Contact</p>
        <h2 className="contact-title">
          {heading[0]}
          <br />
          {heading[1]}
        </h2>
        <p className="contact-lead">{contact.lead}</p>
        <div className="email-row">
          <a className="email" ref={emailRef} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button className="btn btn-ghost copy slide-fill" type="button" onClick={copyEmail}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
        <ul className="socials">
          {contact.links.map((link) => (
            <li key={link.href}>
              <a className="slide-fill" href={link.href} target="_blank" rel="noopener">
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

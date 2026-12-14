import { useRef, useState } from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Bio } from "../data/constants";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const SERVICE = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function Contact({ onToast }) {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  // Without EmailJS configured, fall back to the visitor's own email app.
  const openMailClient = () => {
    const d = new FormData(form.current);
    const subject = d.get("subject") || `Portfolio enquiry from ${d.get("from_name")}`;
    const body = `${d.get("message")}\n\n— ${d.get("from_name")} (${d.get("from_email")})`;
    window.location.href = `mailto:${Bio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    onToast("Opening your email app…");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // Honeypot: real visitors never see this field, so a filled value means a bot. Pretend success, send nothing.
    if (new FormData(form.current).get("company")) {
      onToast("Message sent — I'll get back to you soon.");
      form.current.reset();
      return;
    }
    if (SERVICE && TEMPLATE && PUBLIC_KEY) {
      setSending(true);
      try {
        const { default: emailjs } = await import("@emailjs/browser"); // loaded only when a message is sent
        await emailjs.sendForm(SERVICE, TEMPLATE, form.current, PUBLIC_KEY);
        onToast("Message sent — I'll get back to you soon.");
        form.current.reset();
      } catch (err) {
        onToast(`Couldn't send. Please email ${Bio.email}`);
      } finally {
        setSending(false);
      }
    } else {
      openMailClient();
      form.current.reset();
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="wrap">
        <SectionHead id="contact-h" index="06" label="Contact" title="Let's talk" />
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <p className="contact-sub">
              Have a role or a project in mind? I'm happy to talk about embedded C++, Bluetooth stacks, AOSP, or anything you're building.
            </p>
            <a className="contact-mail" href={`mailto:${Bio.email}`}>
              {Bio.email} <FiArrowUpRight aria-hidden="true" />
            </a>
            <ul className="socials">
              <li><a className="textlink mono" href={Bio.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></li>
              <li><a className="textlink mono" href={Bio.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a></li>
              <li><a className="textlink mono" href={`mailto:${Bio.email}`}><FiMail aria-hidden="true" /> Email</a></li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form ref={form} className="form" onSubmit={onSubmit}>
              <label className="hp" aria-hidden="true">
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              <label>
                <span className="mono">Name</span>
                <input name="from_name" autoComplete="name" required />
              </label>
              <label>
                <span className="mono">Email</span>
                <input name="from_email" type="email" autoComplete="email" required />
              </label>
              <label>
                <span className="mono">Subject <em>(optional)</em></span>
                <input name="subject" />
              </label>
              <label>
                <span className="mono">Message</span>
                <textarea name="message" rows="5" required />
              </label>
              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send message"} <FiArrowUpRight aria-hidden="true" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

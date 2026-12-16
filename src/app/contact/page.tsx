import type { Metadata } from "next";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">CONTACT / START A CONVERSATION</span>
        <h1 className="page-title">Have a problem worth <em>solving?</em></h1>
        <p className="page-intro">Whether you are hiring, exploring an AI or data project, or simply want to exchange ideas, I would be glad to hear from you.</p>
      </section>
      <section className="page-content container">
        <div className="contact-grid">
          <div>
            <h2 className="detail-heading">Get in touch</h2>
            <p className="page-intro">The best conversations start with a clear problem and an open mind.</p>
            <div className="contact-methods">
              <a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email} <ArrowUpRight size={14} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

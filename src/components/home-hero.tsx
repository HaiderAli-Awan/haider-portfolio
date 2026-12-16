import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

export function HomeHero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability"><span className="availability-pulse" /> {profile.availability}</div>
          <p className="eyebrow">AI ENGINEERING / BUSINESS INTELLIGENCE / SOFTWARE</p>
          <h1>Building intelligent solutions for <em>real-world</em> problems.</h1>
          <p className="hero-description">
            I&apos;m {profile.name} — an AI Automation Engineer, Business Intelligence specialist, and Full-Stack Developer. I turn complex workflows and data into useful digital products.
          </p>
          <div className="hero-actions">
            <Link href="/projects" className="button button-primary">Explore my work <ArrowUpRight size={16} /></Link>
            <a href="/resume/Haider-Ali-CV.pdf" className="button button-secondary" download>Download CV <Download size={16} /></a>
          </div>
          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href={`mailto:${profile.email}`}><span className="social-mail">↗</span> Email</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portrait placeholder">
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <span className="portrait-initials">HA</span>
              <span className="portrait-instruction">Add your portrait<br />public/images/haider-ali.jpg</span>
            </div>
            <div className="portrait-caption"><span>BASED IN</span><strong>{profile.location}</strong></div>
          </div>
          <div className="orbit-note orbit-note-top"><span className="orbit-note-dot" /> AI × DATA × SOFTWARE</div>
          <div className="orbit-note orbit-note-bottom">Curiosity into capability <ArrowDown size={14} /></div>
          <div className="visual-grid" />
        </div>
      </div>
      <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
    </section>
  );
}

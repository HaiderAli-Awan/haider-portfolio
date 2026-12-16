import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="wordmark">HA<span>.</span></Link>
          <p className="footer-note">Thoughtful software. Practical AI. Better decisions.</p>
        </div>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          <Link href="/contact">Contact <ArrowUpRight size={14} /></Link>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Haider Ali. Built with care.</p>
      </div>
    </footer>
  );
}

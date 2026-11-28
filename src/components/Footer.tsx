import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 border-t border-slate-800/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500/10 border border-cyan-500/40 rounded-md flex items-center justify-center">
              <Terminal size={14} className="text-cyan-400" />
            </div>
            <div>
              <p className="font-mono font-semibold text-slate-200 text-sm">Nahdiya Niyas</p>
              <p className="text-xs text-slate-500">Cloud & DevOps Engineering</p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-600 font-mono text-center md:text-right">
            © {year} Nahdiya Niyas. Built with React + TypeScript + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown, Download, ExternalLink, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const typingTexts = [
  'Cloud Infrastructure',
  'DevOps Automation',
  'Container Orchestration',
  'Infrastructure as Code',
  'CI/CD Pipelines',
];

function TerminalLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="flex items-start gap-3 text-sm font-mono"
    >
      <span className="text-cyan-500 select-none shrink-0">$</span>
      <span className="text-slate-300">{children}</span>
    </motion.div>
  );
}

function GridDots() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-cyan-400/30 rounded-full"
          style={{ left: `${20 + i * 15}%`, top: `${40 + (i % 3) * 15}%` }}
          animate={{ y: [0, -10, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = typingTexts[textIndex];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setTypedText(current.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIndex > 0) {
          setTypedText(current.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        } else {
          setDeleting(false);
          setTextIndex(i => (i + 1) % typingTexts.length);
        }
      }
    }, deleting ? 50 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative bg-navy-950 overflow-hidden">
      <GridDots />

      {/* ── COVER IMAGE BANNER ── */}
      <div className="relative w-full h-56 sm:h-64 md:h-72 overflow-hidden">
        <img
          src={profile.coverImage}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        {/* Gradient fade into page background at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-navy-950" />
        {/* Subtle cyan tint overlay */}
        <div className="absolute inset-0 bg-cyan-900/10" />
      </div>

      {/* ── PROFILE CARD overlapping the cover ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT — profile photo + identity */}
          <div>
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-mono tracking-widest uppercase">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                Available for Internships
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-5xl sm:text-6xl font-bold text-slate-100 leading-none mb-3"
            >
              {profile.name.split(' ')[0]}
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {profile.name.split(' ')[1]}
              </span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="text-slate-500 font-mono text-sm">~/</span>
              <span className="text-cyan-400 font-mono text-sm font-medium">
                {typedText}
                <span className="animate-blink">|</span>
              </span>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex items-center gap-1.5 text-slate-500 text-sm mb-5"
            >
              <MapPin size={13} />
              <span>{profile.location}</span>
              <span className="mx-1 text-slate-700">·</span>
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              <span className="text-green-400 text-xs">Open to on-site, remote & hybrid</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-lg sm:text-xl font-semibold text-slate-200 mb-3 leading-snug"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-slate-400 text-sm leading-relaxed mb-7 max-w-lg"
            >
              {profile.description}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap gap-3 mb-6"
            >
              <button onClick={scrollToProjects} className="btn-primary">
                <ExternalLink size={15} />
                View Projects
              </button>
              <a href={profile.cvUrl} download className="btn-secondary">
                <Download size={15} />
                Download CV
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 border border-slate-600 text-slate-300 font-semibold rounded-lg hover:border-slate-400 hover:text-slate-100 transition-all duration-200 text-sm"
              >
                <Mail size={15} />
                Contact
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-4 pb-16"
            >
              <a href={profile.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors text-sm font-mono group">
                <Github size={16} className="group-hover:text-cyan-400 transition-colors" />
                GitHub
              </a>
              <span className="w-px h-4 bg-slate-700" />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors text-sm font-mono group">
                <Linkedin size={16} className="group-hover:text-cyan-400 transition-colors" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* RIGHT — terminal card, vertically centred alongside the left column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="hidden lg:block pt-8"
          >
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500" />
                <div className="terminal-dot bg-yellow-500" />
                <div className="terminal-dot bg-green-500" />
                <span className="ml-2 text-slate-500 text-xs font-mono">nahdiya@cloud-workstation:~</span>
              </div>
              <div className="p-5 space-y-3">
                <TerminalLine delay={0.5}>whoami</TerminalLine>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
                  className="pl-6 text-sm font-mono text-slate-400">
                  nahdiya niyas — cloud &amp; devops engineer (aspiring)
                </motion.div>

                <TerminalLine delay={1.1}>cat skills.yaml | grep -i cloud</TerminalLine>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                  className="pl-6 space-y-1 text-xs font-mono">
                  <div className="text-green-400">  cloud: AWS [EC2, S3, IAM, VPC, Lambda, CloudWatch]</div>
                  <div className="text-cyan-400">  iac: Terraform</div>
                  <div className="text-blue-400">  containers: Docker, Docker Compose, Kubernetes</div>
                  <div className="text-purple-400">  cicd: GitHub Actions</div>
                  <div className="text-orange-400">  os: Linux · Python · Bash</div>
                </motion.div>

                <TerminalLine delay={1.8}>ls projects/</TerminalLine>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
                  className="pl-6 text-xs font-mono text-cyan-300 grid grid-cols-2 gap-x-4 gap-y-1">
                  <span>nexus/</span><span>studyflow/</span>
                  <span>pennywise/</span><span>serverless-api/</span>
                  <span>food-saver/</span><span>smart-feeder/</span>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}
                  className="flex items-center gap-2 text-sm font-mono">
                  <span className="text-cyan-500">$</span>
                  <span className="animate-blink text-cyan-400">|</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}

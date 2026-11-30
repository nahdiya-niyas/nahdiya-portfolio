import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Github, ExternalLink, ArrowRight, CheckCircle2, Clock, Circle } from 'lucide-react';
import { projects, ProjectStatus, Project } from '../data/projects';
import { Link } from 'react-router-dom';

type Filter = 'all' | 'cloud-devops' | 'fullstack' | 'iot';

const filters: { label: string; value: Filter }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Cloud & DevOps', value: 'cloud-devops' },
  { label: 'Full-Stack', value: 'fullstack' },
  { label: 'IoT', value: 'iot' },
];

function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === 'completed') {
    return (
      <span className="status-completed">
        <CheckCircle2 size={12} />
        Completed
      </span>
    );
  }
  if (status === 'in-progress') {
    return (
      <span className="status-inprogress">
        <Clock size={12} />
        In Progress
      </span>
    );
  }
  return (
    <span className="status-planned">
      <Circle size={12} />
      Planned
    </span>
  );
}

function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="relative w-full h-44 overflow-hidden bg-navy-900 rounded-t-xl">
      <img
        src={project.imagePlaceholder}
        alt={project.imageAlt}
        className="w-full h-full object-cover opacity-80"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-800/80 to-transparent" />
      {/* Category badge */}
      <div className="absolute top-3 left-3">
        {project.category === 'cloud-devops' && (
          <span className="tag">Cloud / DevOps</span>
        )}
        {project.category === 'fullstack' && (
          <span className="tag-blue">Full-Stack</span>
        )}
        {project.category === 'iot' && (
          <span className="tag-orange">IoT</span>
        )}
      </div>
      {/* Status badge */}
      <div className="absolute top-3 right-3 bg-navy-900/80 px-2 py-1 rounded">
        <StatusBadge status={project.status} />
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="card overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group flex flex-col"
    >
      {/* Category + status bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div>
          {project.category === 'cloud-devops' && <span className="tag">Cloud / DevOps</span>}
          {project.category === 'fullstack' && <span className="tag-blue">Full-Stack</span>}
          {project.category === 'iot' && <span className="tag-orange">IoT</span>}
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-cyan-400 font-mono mt-0.5">{project.subtitle}</p>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tag text-xs">{tech}</span>
          ))}
          {project.technologies.length > 5 && (
            <span className="text-xs text-slate-500 font-mono self-center">+{project.technologies.length - 5}</span>
          )}
        </div>

        {/* Key highlights (top 3) */}
        <div className="space-y-1.5 mb-4">
          {project.highlights.slice(0, 3).map((h) => (
            <div key={h.label} className="flex items-start gap-2 text-xs">
              {h.status === 'completed' && <CheckCircle2 size={12} className="text-green-400 shrink-0 mt-0.5" />}
              {h.status === 'in-progress' && <Clock size={12} className="text-amber-400 shrink-0 mt-0.5" />}
              {h.status === 'planned' && <Circle size={12} className="text-slate-500 shrink-0 mt-0.5" />}
              <span className={
                h.status === 'completed' ? 'text-slate-300' :
                h.status === 'in-progress' ? 'text-amber-200/70' :
                'text-slate-500'
              }>{h.label}</span>
            </div>
          ))}
        </div>

        {/* Footer links */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-300 transition-colors"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-xs font-semibold text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all"
              >
                <ExternalLink size={12} />
                Live Demo
              </a>
            )}
          </div>
          {project.caseStudy && (
            <Link
              to={`/projects/${project.id}`}
              className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-mono transition-colors group/link"
            >
              Case Study
              <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView(0.1);
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-navy-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// featured work</p>
          <h2 className="section-heading">Projects</h2>
          <p className="text-slate-400 text-base mt-2 mb-8 max-w-2xl">
            A collection of projects across cloud infrastructure, DevOps, full-stack development, and embedded systems. 
            Task status accurately reflects what's completed versus in progress.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === f.value
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'text-slate-400 border border-slate-700/50 hover:border-slate-600 hover:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Status legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex flex-wrap gap-5 text-xs text-slate-500 font-mono"
        >
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={12} className="text-green-400" />
            Completed task
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-amber-400" />
            In progress
          </div>
          <div className="flex items-center gap-1.5">
            <Circle size={12} className="text-slate-500" />
            Planned / not yet started
          </div>
        </motion.div>
      </div>
    </section>
  );
}

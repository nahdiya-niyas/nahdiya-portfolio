import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { skillCategories, SkillLevel } from '../data/skills';
import { Cloud, GitBranch, Layers, Code2, Terminal, Code, Globe, Database, Network } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Cloud: <Cloud size={16} />,
  GitBranch: <GitBranch size={16} />,
  Layers: <Layers size={16} />,
  Code2: <Code2 size={16} />,
  Terminal: <Terminal size={16} />,
  Code: <Code size={16} />,
  Globe: <Globe size={16} />,
  Database: <Database size={16} />,
  Network: <Network size={16} />,
};

const levelConfig: Record<SkillLevel, { label: string; color: string; dot: string }> = {
  experienced: {
    label: 'Experienced',
    color: 'text-green-400 bg-green-500/10 border-green-500/30',
    dot: 'bg-green-400',
  },
  practiced: {
    label: 'Practiced',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    dot: 'bg-cyan-400',
  },
  familiar: {
    label: 'Familiar',
    color: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
    dot: 'bg-slate-400',
  },
};

export default function Skills() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="skills" className="py-24 bg-navy-900 relative">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// technical skills</p>
          <h2 className="section-heading">What I Work With</h2>
          <p className="text-slate-400 text-base mt-2 mb-10 max-w-2xl">
            Skills organized by domain. Labels reflect honest self-assessment — not marketing copy.
          </p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          {Object.entries(levelConfig).map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-2 text-sm">
              <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
              <span className={`px-2 py-0.5 rounded border text-xs font-mono ${cfg.color}`}>{cfg.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + catIdx * 0.05, duration: 0.5 }}
              className="card p-5 hover:border-cyan-500/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-cyan-500/10 rounded-md text-cyan-400">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-sm font-semibold text-slate-200">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const cfg = levelConfig[skill.level];
                  return (
                    <div key={skill.name} className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
                      <span className="text-sm text-slate-300">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 text-xs text-slate-600 font-mono text-center"
        >
          * Skill labels reflect honest self-assessment: Experienced (deep regular use), Practiced (applied in projects), Familiar (studied and applied in exercises).
        </motion.p>
      </div>
    </section>
  );
}

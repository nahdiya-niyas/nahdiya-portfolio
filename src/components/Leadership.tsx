import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Users, Zap, GraduationCap, Star } from 'lucide-react';
import { leadership } from '../data/profile';

const typeConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  leadership: {
    icon: <Users size={16} />,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  hackathon: {
    icon: <Zap size={16} />,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  ambassador: {
    icon: <Star size={16} />,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  teaching: {
    icon: <GraduationCap size={16} />,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
};

export default function Leadership() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="leadership" className="py-24 bg-navy-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// beyond the terminal</p>
          <h2 className="section-heading">Leadership & Extracurricular</h2>
          <p className="text-slate-400 text-base mt-2 mb-10 max-w-2xl">
            Roles and activities outside of technical projects that reflect communication, teamwork, and professional engagement.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {leadership.map((item, i) => {
            const config = typeConfig[item.type] || typeConfig.leadership;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                className="card p-5 hover:border-slate-600 transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${config.bg} ${config.color} shrink-0`}>
                    {config.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-100 leading-tight">{item.role}</h3>
                    <p className={`text-sm font-medium ${config.color} mt-0.5`}>{item.organization}</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

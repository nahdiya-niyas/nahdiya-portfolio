import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Briefcase, ExternalLink, Calendar, FileText } from 'lucide-react';
import { certifications } from '../data/profile';

export default function Certifications() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="certifications" className="py-24 bg-navy-900 relative">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// credentials</p>
          <h2 className="section-heading">Certifications & Internships</h2>
          <p className="text-slate-400 text-base mt-2 mb-10 max-w-2xl">
            Professional credentials, internship experience, and completed programs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              className="card p-6 hover:border-cyan-500/40 transition-all duration-300"
            >
              {/* Image or document icon panel */}
              <div className="w-full h-32 bg-navy-800/60 rounded-lg mb-4 overflow-hidden flex items-center justify-center border border-slate-700/40">
                {cert.certificateImage ? (
                  <img
                    src={cert.certificateImage}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    {cert.type === 'internship' ? (
                      <Briefcase size={32} className="text-cyan-500/40" />
                    ) : (
                      <Briefcase size={32} className="text-cyan-500/40" />
                    )}
                    <span className="text-xs text-slate-500 font-mono">
                      {cert.type === 'internship' ? 'Virtual Internship' : 'Certification'}
                    </span>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-sm font-semibold text-slate-100 leading-tight">{cert.title}</h3>
                {cert.type === 'internship' ? (
                  <span className="tag-blue shrink-0">Internship</span>
                ) : (
                  <span className="tag shrink-0">Certification</span>
                )}
              </div>

              <p className="text-cyan-400 text-sm font-medium mb-2">{cert.issuer}</p>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                <Calendar size={11} />
                {cert.date}
              </div>

              {/* Link — offer letter or certificate verify */}
              {cert.verificationUrl ? (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-xs text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 font-mono transition-all"
                >
                  <FileText size={11} />
                  {(cert as { documentLabel?: string }).documentLabel ?? 'View Document'}
                  <ExternalLink size={10} />
                </a>
              ) : (
                <span className="text-xs text-slate-600 font-mono">Document to be added</span>
              )}
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

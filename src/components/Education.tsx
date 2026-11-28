import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { profile } from '../data/profile';

const relevantCourses = [
  'Computer Networks & Data Communications',
  'Network Security',
  'TCP/IP Protocol Suite',
  'Network Administration',
  'Database Systems',
  'Web Application Development',
  'Operating Systems',
  'Software Engineering',
  'IoT Systems',
  'Cloud Computing',
];

export default function Education() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="education" className="py-24 bg-navy-900 relative">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// academic background</p>
          <h2 className="section-heading">Education</h2>
        </motion.div>

        <div className="mt-10 grid lg:grid-cols-2 gap-8 items-start">
          {/* Main degree card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="card p-7"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-cyan-500/10 rounded-xl shrink-0">
                <GraduationCap size={24} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100 leading-tight">
                  {profile.education.degree}
                </h3>
                <p className="text-cyan-400 font-medium mt-1">{profile.education.university}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-300">
                <BookOpen size={15} className="text-slate-500 shrink-0" />
                <span>Specialization: <strong className="text-slate-100">{profile.education.specialization}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin size={15} className="text-slate-500 shrink-0" />
                <span>{profile.education.country}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Calendar size={15} className="text-slate-500 shrink-0" />
                <span>Expected Graduation: <strong className="text-slate-100">{profile.education.expectedGraduation}</strong></span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-700/50">
              <p className="text-slate-400 text-sm leading-relaxed">
                The Network Technology specialization provides a strong foundation in the networking 
                concepts that underpin cloud infrastructure — VPCs, subnetting, routing, security groups, 
                and load balancers map directly to coursework in TCP/IP, IP addressing, and network security.
              </p>
            </div>
          </motion.div>

          {/* Relevant courses */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="card p-6">
              <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <BookOpen size={15} className="text-cyan-400" />
                Relevant Coursework
              </h3>
              <div className="flex flex-wrap gap-2">
                {relevantCourses.map((course) => (
                  <span key={course} className="px-3 py-1.5 bg-navy-900/60 border border-slate-700/50 rounded-lg text-xs text-slate-300">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Learning approach */}
            <div className="card p-6">
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Self-Directed Learning</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Beyond coursework, I actively supplement academic learning with hands-on project work, 
                AWS documentation, Kubernetes and Terraform official guides, and practical lab exercises 
                through the Codomax Digital Solutions internship program.
              </p>
              <div className="flex flex-wrap gap-2">
                {['AWS Documentation', 'Kubernetes Docs', 'Terraform Docs', 'Lab Projects', 'GitHub Practice'].map((item) => (
                  <span key={item} className="tag-blue text-xs">{item}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

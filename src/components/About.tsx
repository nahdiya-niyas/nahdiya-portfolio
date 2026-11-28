import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { GraduationCap, MapPin, Zap } from 'lucide-react';
import { profile } from '../data/profile';

const highlights = [
  { label: 'AWS Cloud', icon: '☁️' },
  { label: 'Docker & Kubernetes', icon: '🐳' },
  { label: 'Terraform IaC', icon: '🏗️' },
  { label: 'GitHub Actions', icon: '⚙️' },
  { label: 'CI/CD Pipelines', icon: '🔄' },
  { label: 'Linux Administration', icon: '🐧' },
];

export default function About() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="about" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// about me</p>
          <h2 className="section-heading">Who I Am</h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-5 gap-12 items-start">

          {/* Profile image column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6"
          >
            {/* Profile image placeholder */}
            <div className="relative w-56 h-56 mx-auto lg:mx-0">
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-cyan-500/30 bg-navy-800">
                <img
                  src={profile.profileImage}
                  alt="Nahdiya Niyas"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback when image not yet added
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.placeholder-text')) {
                      const div = document.createElement('div');
                      div.className = 'placeholder-text w-full h-full flex flex-col items-center justify-center gap-2';
                      div.innerHTML = '<div class="text-5xl font-bold text-cyan-500/30 font-mono">NN</div><div class="text-xs text-slate-600 font-mono text-center px-4">Replace with your<br/>professional photo</div>';
                      parent.appendChild(div);
                    }
                  }}
                />
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-cyan-500/40 rounded-br-xl" />
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-blue-500/40 rounded-tl-xl" />
            </div>

            {/* Quick facts card */}
            <div className="card p-5 w-full max-w-xs mx-auto lg:mx-0 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <GraduationCap size={16} className="text-cyan-400 shrink-0" />
                <div>
                  <div className="text-slate-200 font-medium">BCT (Hons)</div>
                  <div className="text-slate-500 text-xs">Network Technology · USJ</div>
                </div>
              </div>
              <div className="border-t border-slate-700/50" />
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-cyan-400 shrink-0" />
                <div>
                  <div className="text-slate-200 font-medium">Sri Lanka</div>
                  <div className="text-slate-500 text-xs">Open to on-site, remote & hybrid</div>
                </div>
              </div>
              <div className="border-t border-slate-700/50" />
              <div className="flex items-center gap-3 text-sm">
                <Zap size={16} className="text-cyan-400 shrink-0" />
                <div>
                  <div className="text-slate-200 font-medium">Expected Graduation</div>
                  <div className="text-slate-500 text-xs">{profile.education.expectedGraduation}</div>
                </div>
              </div>
            </div>


          </motion.div>

          {/* Bio column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I'm a third-year ICT undergraduate at the University of Sri Jayewardenepura, specializing in Network Technology, with a strong interest in Cloud Computing and DevOps Engineering.
              </p>
              <p>
                My foundation in networking — TCP/IP, subnetting, DNS, routing, and network security — shapes how I approach cloud infrastructure, from designing AWS VPCs to configuring security groups and secure network connectivity.
              </p>
              <p>
                I enjoy building, automating, and deploying infrastructure through hands-on projects. My experience includes AWS, Docker, Docker Compose, Kubernetes, Terraform, and GitHub Actions for CI/CD automation. I also work with Linux, Python, and Bash for system operations and scripting.
              </p>
              <p>
                I'm continuously expanding my technical capabilities through practical projects and hands-on learning, with a focus on building secure, scalable, and reliable cloud infrastructure.
              </p>
            </div>

            {/* Focus areas */}
            <div>
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-3">Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <span key={h.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-navy-800 border border-slate-700/60 rounded-lg text-sm text-slate-300">
                    <span>{h.icon}</span>
                    {h.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-3">Professional Interests</h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span key={interest} className="tag">{interest}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

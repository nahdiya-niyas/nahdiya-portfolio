import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { profile } from '../data/profile';

type FormState = 'idle' | 'sending' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const [formState, setFormState] = useState<FormState>('idle');
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) {
      e.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim()) {
      e.message = 'Message is required.';
    } else if (form.message.trim().length < 20) {
      e.message = 'Message must be at least 20 characters.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormState('sending');
    // Mailto fallback — replace with a form service (Formspree, EmailJS) for production
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
      `From: ${form.name} <${form.email}>\n\n${form.message}`
    )}`;
    try {
      window.location.href = mailto;
      setTimeout(() => setFormState('success'), 500);
    } catch {
      setFormState('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(er => ({ ...er, [name]: undefined }));
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full bg-navy-900 border rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:ring-1 transition-colors ${
      errors[field]
        ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/30'
        : 'border-slate-700/60 focus:border-cyan-500 focus:ring-cyan-500/30'
    }`;

  return (
    <section id="contact" className="py-24 bg-navy-950 relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subheading">// get in touch</p>
          <h2 className="section-heading">Contact</h2>
          <p className="text-slate-400 text-base mt-2 mb-10 max-w-2xl">
            Interested in working together or have a question? Send a message or connect through any of the channels below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="card p-6 space-y-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="p-2.5 bg-cyan-500/10 rounded-lg">
                  <Mail size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Email</p>
                  <p className="text-sm text-slate-200 group-hover:text-cyan-400 transition-colors break-all">
                    {profile.email}
                  </p>
                </div>
              </a>

              <div className="border-t border-slate-700/50" />

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="p-2.5 bg-blue-500/10 rounded-lg">
                  <Linkedin size={18} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">LinkedIn</p>
                  <p className="text-sm text-slate-200 group-hover:text-blue-400 transition-colors">linkedin.com/in/nahdiya-niyas</p>
                </div>
              </a>

              <div className="border-t border-slate-700/50" />

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="p-2.5 bg-slate-500/10 rounded-lg">
                  <Github size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">GitHub</p>
                  <p className="text-sm text-slate-200 group-hover:text-slate-100 transition-colors">github.com/nahdiya-niyas</p>
                </div>
              </a>

              <div className="border-t border-slate-700/50" />

              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-green-500/10 rounded-lg">
                  <MapPin size={18} className="text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Location</p>
                  <p className="text-sm text-slate-200">{profile.location}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Open to remote & hybrid opportunities</p>
                </div>
              </div>
            </div>

            <div className="card p-5 text-center">
              <p className="text-xs text-slate-500 font-mono mb-2">Response Time</p>
              <p className="text-sm text-slate-300">Usually within 24–48 hours</p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="card p-7">
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="p-4 bg-green-500/10 rounded-full">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-100">Message sent!</h3>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Your email client should have opened with the message pre-filled. I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => { setFormState('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-secondary text-sm mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass('name')}
                        autoComplete="name"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClass('email')}
                        autoComplete="email"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship opportunity / Collaboration / General"
                      className={inputClass('subject')}
                    />
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about the opportunity or what you have in mind..."
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {formState === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm">
                      <AlertCircle size={15} />
                      Something went wrong. Please email directly at {profile.email}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send size={15} />
                    {formState === 'sending' ? 'Opening email client...' : 'Send Message'}
                  </button>

                  <p className="text-xs text-slate-600 font-mono text-center">
                    This form opens your email client. No data is stored.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

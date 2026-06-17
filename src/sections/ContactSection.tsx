import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Instagram, Send, FileDown, Code } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const resumeUrl = "https://drive.google.com/file/d/1QGZmwTt36BcswFAfbsRapXVbfL-BdP3C/view?usp=sharing";

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) tempErrors.name = "Name is required";
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!form.subject.trim()) tempErrors.subject = "Subject is required";
    if (!form.message.trim()) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="relative min-h-screen bg-[#0C0C0C] text-textSoft dark:text-[#D7E2EA] py-20 px-5 sm:px-8 md:px-10 z-20 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[3.2rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] mb-16">
            Contact
          </h2>
        </FadeIn>

        {/* Dual Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mt-4">
          
          {/* Left Side: Info + Socials + Resume */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <FadeIn delay={0.1} y={30}>
              <div className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/20 rounded-[30px] p-6 sm:p-8 flex flex-col gap-6 light:bg-white light:border-gray-200 light:shadow-sm">
                <h3 className="font-bold uppercase tracking-wider text-lg text-white dark:text-[#D7E2EA] border-b border-neutral-850 pb-3 light:text-neutral-850 light:border-gray-150">
                  Get In Touch
                </h3>
                
                {/* Contact details */}
                <div className="flex flex-col gap-4">
                  <a 
                    href="mailto:pravin390pkpk@gmail.com"
                    className="flex items-center gap-4 group text-neutral-400 dark:text-[#D7E2EA]/80 hover:text-white dark:hover:text-white transition-colors duration-200 light:text-neutral-600 light:hover:text-black"
                  >
                    <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-2xl group-hover:bg-purple-500/10 group-hover:border-purple-500/30 transition-colors duration-300 light:bg-gray-50 light:border-gray-200">
                      <Mail className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-[0.65rem] text-neutral-500 uppercase tracking-widest">Email Me</div>
                      <div className="text-sm font-semibold">pravin390pkpk@gmail.com</div>
                    </div>
                  </a>

                  <a 
                    href="tel:8838014093"
                    className="flex items-center gap-4 group text-neutral-400 dark:text-[#D7E2EA]/80 hover:text-white dark:hover:text-white transition-colors duration-200 light:text-neutral-600 light:hover:text-black"
                  >
                    <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-2xl group-hover:bg-blue-500/10 group-hover:border-blue-500/30 transition-colors duration-300 light:bg-gray-50 light:border-gray-200">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-[0.65rem] text-neutral-500 uppercase tracking-widest">Call Me</div>
                      <div className="text-sm font-semibold">88380 14093</div>
                    </div>
                  </a>
                </div>

                {/* Social icons */}
                <div className="pt-4 border-t border-neutral-800/80 light:border-gray-100">
                  <div className="text-[0.65rem] text-neutral-500 uppercase tracking-widest mb-3">Follow me</div>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { icon: <Linkedin className="w-4.5 h-4.5" />, url: "https://www.linkedin.com/in/pravin-b-0a720b31a/", label: "LinkedIn" },
                      { icon: <Github className="w-4.5 h-4.5" />, url: "https://github.com/Pravin7070", label: "GitHub" },
                      { icon: <Code className="w-4.5 h-4.5" />, url: "https://leetcode.com/u/PRAVIN-1802/", label: "LeetCode" },
                      { icon: <Instagram className="w-4.5 h-4.5" />, url: "https://www.instagram.com/_pravin390", label: "Instagram" }
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-neutral-900/60 border border-neutral-800/80 text-neutral-400 rounded-xl hover:text-white hover:border-[#D7E2EA]/30 hover:bg-neutral-800 transition-all duration-300 light:bg-gray-100 light:text-gray-600 light:border-transparent light:hover:bg-gray-200 light:hover:text-black"
                        title={social.label}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Resume button card */}
            <FadeIn delay={0.2} y={30}>
              <a 
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#7621B0]/20 via-[#B600A8]/20 to-[#BE4C00]/20 border border-[#7621B0]/30 hover:border-white/30 rounded-[25px] p-6 flex items-center justify-between group transition-all duration-300 hover:shadow-[0_15px_30px_rgba(182,0,168,0.08)] light:bg-purple-50 light:border-purple-100 light:hover:border-purple-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-[#0C0C0C] rounded-2xl border border-neutral-800 text-purple-400 group-hover:scale-110 transition-transform duration-300 light:bg-white light:border-purple-200">
                    <FileDown className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white dark:text-[#D7E2EA] group-hover:text-white uppercase tracking-wider text-sm light:text-neutral-800">
                      Download Resume
                    </h4>
                    <p className="text-[0.65rem] text-neutral-500 uppercase tracking-widest mt-0.5">
                      Google Drive PDF File
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full border border-neutral-800 group-hover:border-purple-500 flex items-center justify-center text-neutral-500 group-hover:text-purple-400 transition-colors duration-300 light:border-purple-200">
                  &rarr;
                </div>
              </a>
            </FadeIn>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.25} y={30}>
              <form 
                onSubmit={handleSubmit}
                className="bg-[#121212]/80 dark:bg-[#121212]/80 border border-[#232323] hover:border-[#D7E2EA]/20 rounded-[30px] p-6 sm:p-8 flex flex-col gap-5 transition-all duration-300 light:bg-white light:border-gray-200 light:shadow-sm"
              >
                <h3 className="font-bold uppercase tracking-wider text-lg text-white dark:text-[#D7E2EA] border-b border-neutral-850 pb-3 light:text-neutral-850 light:border-gray-150">
                  Send A Message
                </h3>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.65rem] uppercase tracking-widest text-neutral-500 font-semibold">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`px-4 py-3 bg-[#0C0C0C] border ${errors.name ? 'border-rose-500' : 'border-neutral-800 focus:border-purple-500'} rounded-xl text-sm text-white focus:outline-none transition-colors duration-200 light:bg-gray-50 light:text-black light:border-gray-200`}
                    />
                    {errors.name && <span className="text-[0.65rem] text-rose-500 uppercase font-semibold">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.65rem] uppercase tracking-widest text-neutral-500 font-semibold">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your email address"
                      className={`px-4 py-3 bg-[#0C0C0C] border ${errors.email ? 'border-rose-500' : 'border-neutral-800 focus:border-purple-500'} rounded-xl text-sm text-white focus:outline-none transition-colors duration-200 light:bg-gray-50 light:text-black light:border-gray-200`}
                    />
                    {errors.email && <span className="text-[0.65rem] text-rose-500 uppercase font-semibold">{errors.email}</span>}
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.65rem] uppercase tracking-widest text-neutral-500 font-semibold">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject of your message"
                    className={`px-4 py-3 bg-[#0C0C0C] border ${errors.subject ? 'border-rose-500' : 'border-neutral-800 focus:border-purple-500'} rounded-xl text-sm text-white focus:outline-none transition-colors duration-200 light:bg-gray-50 light:text-black light:border-gray-200`}
                  />
                  {errors.subject && <span className="text-[0.65rem] text-rose-500 uppercase font-semibold">{errors.subject}</span>}
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.65rem] uppercase tracking-widest text-neutral-500 font-semibold">Message</label>
                  <textarea 
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Your message content here..."
                    className={`px-4 py-3 bg-[#0C0C0C] border ${errors.message ? 'border-rose-500' : 'border-neutral-800 focus:border-purple-500'} rounded-xl text-sm text-white focus:outline-none resize-none transition-colors duration-200 light:bg-gray-50 light:text-black light:border-gray-200`}
                  />
                  {errors.message && <span className="text-[0.65rem] text-rose-500 uppercase font-semibold">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-2 w-full py-4 bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00] text-white font-medium uppercase tracking-widest rounded-xl transition-all duration-300 hover:opacity-95 hover:shadow-[0_10px_20px_rgba(182,0,168,0.15)] flex items-center justify-center gap-2 disabled:opacity-50 select-none text-xs sm:text-sm active:scale-[0.98]"
                >
                  {status === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : status === 'success' ? (
                    <span>Message Sent Successfully!</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Status messages */}
                {status === 'success' && (
                  <div className="text-center text-xs font-bold uppercase text-emerald-500 animate-pulse mt-1">
                    Thank you! I will get back to you shortly.
                  </div>
                )}
              </form>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

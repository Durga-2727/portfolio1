import { motion } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Send, MapPin } from 'lucide-react';
import { useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success('Message sent! I\'ll get back to you soon 🚀', {
        style: {
          background: '#0a0a1a',
          color: '#00f5ff',
          border: '1px solid rgba(0, 245, 255, 0.2)',
        },
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <Toaster position="bottom-right" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10 mb-2">// GET_IN_TOUCH</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">Let's build something <br /><span className="gradient-text tracking-tighter">great together.</span></h2>
          </div>

          <p className="text-white/60 leading-relaxed max-w-lg">
            Have a project in mind or just want to chat about AI/Tech? My inbox is always open.
          </p>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-4 group">
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-cyan-accent/10 text-cyan-accent transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-mono text-white/40 uppercase">Email</p>
                <p className="text-white/80 group-hover:text-cyan-accent transition-colors">durgakoushik1009@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-cyan-accent/10 text-cyan-accent transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs font-mono text-white/40 uppercase">Phone</p>
                <p className="text-white/80 group-hover:text-cyan-accent transition-colors">+91 XXXXXXXXXX</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-cyan-accent/10 text-cyan-accent transition-all">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs font-mono text-white/40 uppercase">Location</p>
                <p className="text-white/80 group-hover:text-cyan-accent transition-colors">Chennai, India</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-8">
            {[
              { icon: Github, href: 'https://github.com/durgakoushik' },
              { icon: Linkedin, href: 'https://linkedin.com/in/durgan' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -5 }}
                className="p-4 rounded-full glass-card hover:text-cyan-accent transition-colors"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 neon-border"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/40 uppercase ml-2">Name</label>
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-accent/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/40 uppercase ml-2">Email</label>
                <input
                  required
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-accent/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/40 uppercase ml-2">Subject</label>
              <input
                required
                type="text"
                placeholder="Project Discussion"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-accent/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-white/40 uppercase ml-2">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Hello, I'd like to talk about..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-accent/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20 resize-none"
              />
            </div>
            
            <button
              disabled={isSubmitting}
              className="btn-primary w-full justify-center group py-4"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

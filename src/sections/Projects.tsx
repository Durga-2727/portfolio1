import { motion } from 'motion/react';
import { Github, ExternalLink, ShieldCheck, Cpu, Layout } from 'lucide-react';

const otherProjects = [
  {
    title: 'Portfolio Website',
    desc: 'Advanced personal portfolio with Three.js and Framer Motion.',
    tech: ['React', 'Three.js', 'Tailwind'],
    github: '#',
    demo: '#',
  },
  {
    title: 'AI Image Generator',
    desc: 'Web application that generates images from text prompts using DALL-E.',
    tech: ['React', 'Node.js', 'OpenAI'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Weather Dashboard',
    desc: 'Real-time weather tracking with location-based forecasts.',
    tech: ['JS', 'Tailwind', 'OpenWeather'],
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10 mb-4"
        >
          // FEATURED_PROJECTS
        </motion.p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </div>

      <div className="space-y-12">
        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card overflow-hidden group border-cyan-accent/20 relative"
        >
          <div className="absolute top-6 right-8 text-[10px] font-mono text-white/20 hidden lg:block">ID: PROJECT_2024_01</div>
          <div className="grid md:grid-cols-2 gap-8 p-8 lg:p-12">
            <div className="space-y-6">
              <div className="flex gap-3">
                <span className="px-3 py-1 bg-cyan-accent/10 text-cyan-accent text-xs font-mono rounded-full border border-cyan-accent/20 flex items-center gap-1">
                  <ShieldCheck size={12} /> AI-Powered
                </span>
                <span className="px-3 py-1 bg-purple-accent/10 text-purple-accent text-xs font-mono rounded-full border border-purple-accent/20">
                  Featured
                </span>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-display font-bold leading-tight">
                Real-Time Crowd Monitoring & <br />
                <span className="text-cyan-accent">Stampede Prevention System</span>
              </h3>
              
              <p className="text-white/60 leading-relaxed">
                An intelligent AI-based system designed to monitor crowd density in real time and help prevent stampede situations using smart surveillance, computer vision, and predictive analytics.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Python', 'OpenCV', 'React', 'Node.js', 'TensorFlow'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/5 text-white/50 text-xs font-mono rounded-md hover:text-cyan-accent transition-colors">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-6">
                <a href="#" className="btn-primary">
                  Live Preview <ExternalLink size={18} />
                </a>
                <a href="#" className="btn-outline">
                  GitHub <Github size={18} />
                </a>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden aspect-video md:aspect-auto h-64 md:h-full bg-linear-to-br from-cyan-accent/10 to-purple-accent/10 border border-white/10 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
               <Cpu className="text-cyan-accent/20 w-32 h-32 animate-pulse" />
               <div className="absolute bottom-4 left-4 p-4 glass-card border-cyan-accent/30 flex items-center gap-4">
                  <Layout className="text-cyan-accent" />
                  <div className="text-xs font-mono">
                    <p className="text-white/80">DASHBOARD_UP</p>
                    <p className="text-white/40">REFRESH_RATE: 60HZ</p>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Small projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col h-full hover:border-cyan-accent/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-white/5 rounded-xl group-hover:text-cyan-accent transition-colors">
                  <Cpu size={24} />
                </div>
                <div className="flex gap-3">
                  <a href={project.github} className="text-white/40 hover:text-cyan-accent"><Github size={20} /></a>
                  <a href={project.demo} className="text-white/40 hover:text-cyan-accent"><ExternalLink size={20} /></a>
                </div>
              </div>
              
              <h4 className="text-xl font-display font-bold mb-3">{project.title}</h4>
              <p className="text-sm text-white/50 mb-8 flex-grow leading-relaxed">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono text-cyan-accent/60 uppercase">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

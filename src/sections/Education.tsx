import { motion } from 'motion/react';
import { GraduationCap, School, BookOpen } from 'lucide-react';

const education = [
  {
    title: 'B.E. Computer Science and Engineering',
    institution: 'Velammal Institute of Technology',
    period: '2022 – Present',
    score: 'CGPA: 8.52',
    desc: 'Pursuing undergraduate degree with focus on software development, AI, and system design.',
    icon: GraduationCap,
  },
  {
    title: 'Higher Secondary Education (Class XII)',
    institution: 'State Board',
    period: '2022',
    score: 'Score: 79%',
    desc: 'Completed higher secondary education with specialization in Mathematics and Computer Science.',
    icon: School,
  },
  {
    title: 'Secondary School Education (Class X)',
    institution: 'CBSE / State Board',
    period: '2020',
    score: 'Score: 83%',
    desc: 'Graduated with strong performance in academics and extracurricular activities.',
    icon: BookOpen,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20 space-y-4">
        <p className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit mx-auto px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10 mb-4">
          // EDUCATION_TIMELINE
        </p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">
          My <span className="gradient-text">Education</span>
        </h2>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-accent/50 to-transparent hidden md:block" />

        <div className="space-y-12 md:space-y-8 relative">
          {education.map((edu, i) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className={`flex-1 w-full ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className="glass-card p-6 neon-border group hover:-translate-y-1 transition-transform">
                  <div className="flex items-center gap-4 mb-4 md:hidden">
                    <edu.icon className="text-cyan-accent" />
                    <span className="font-mono text-cyan-accent text-sm">{edu.period}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">{edu.title}</h3>
                  <div className="flex flex-col gap-1 text-white/50 text-sm font-mono mb-4">
                    <p>{edu.institution}</p>
                  </div>
                  <p className="text-white/60 mb-4 leading-relaxed">{edu.desc}</p>
                  <span className="py-1 px-3 bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent rounded-full text-xs font-mono">
                    {edu.score}
                  </span>
                </div>
              </div>

              {/* Node Dot */}
              <div className="relative z-10 hidden md:block">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="w-12 h-12 rounded-full bg-rich-black border-2 border-cyan-accent flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                >
                  <edu.icon size={20} className="text-cyan-accent" />
                </motion.div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-cyan-accent/20 rounded-full blur-xl animate-pulse" />
              </div>

              <div className="hidden md:block flex-1">
                 <div className={`px-8 font-mono text-cyan-accent/50 text-sm ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                   {edu.period}
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

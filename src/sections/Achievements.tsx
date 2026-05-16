import { motion } from 'motion/react';
import { Award, Code, Brain, TrendingUp, Download } from 'lucide-react';
import { useEffect, useState } from 'react';

const stats = [
  { label: 'AI Projects Built', value: 1, icon: Brain },
  { label: 'Technologies Learned', value: 10, icon: Code },
  { label: 'CGPA Maintained', value: 8.52, icon: TrendingUp },
  { label: 'Hours of Coding', value: 100, icon: Award },
];

const achievements = [
  'Built AI-Based Safety System',
  'Strong Frontend Fundamentals',
  'Full Stack Development Learner',
  'Problem-Solving Enthusiast',
  'Consistent Academic Performer',
];

function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(progress * value);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  return <span>{value % 1 === 0 ? Math.floor(count) : count.toFixed(2)}</span>;
}

export default function Achievements() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 text-center neon-border group relative overflow-hidden"
          >
            <div className="absolute -top-4 -right-4 text-cyan-accent/5 group-hover:scale-110 transition-transform duration-500">
              <stat.icon size={120} />
            </div>
            <h3 className="text-4xl font-display font-bold text-cyan-accent mb-2">
              <CountUp value={stat.value} />+
            </h3>
            <p className="text-xs font-mono text-white/40 uppercase tracking-widest">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mb-12">
        <p className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit mx-auto px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10 mb-4">// ACHIEVEMENTS_METRICS</p>
        <h3 className="text-3xl font-display font-bold mb-8">Key <span className="gradient-text">Achievements</span></h3>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="py-2 px-6 glass-card border-none ring-1 ring-cyan-accent/30 flex items-center gap-2 hover:ring-cyan-accent transition-all cursor-default"
            >
              <Award size={16} className="text-cyan-accent" />
              <span className="text-sm font-medium text-white/80">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div id="resume" className="mt-32 glass-card p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-accent/5 to-purple-accent/5" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold">Want to know more?</h2>
          <p className="text-white/60">
            Download my full resume to explore my skills, projects, and achievements in detail.
          </p>
          <motion.a
            href="/Durga_N_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary py-4 px-12 text-lg mx-auto w-fit group"
          >
            Download Resume
            <div className="relative w-6 h-6 ml-2 overflow-hidden">
               <Download className="group-hover:translate-y-0 -translate-y-full transition-transform absolute inset-0 text-rich-black" />
               <Download className="group-hover:translate-y-full translate-y-0 transition-transform absolute inset-0 text-rich-black" />
            </div>
          </motion.a>
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] pt-4">Last updated: 2025</p>
        </div>
      </div>
    </section>
  );
}

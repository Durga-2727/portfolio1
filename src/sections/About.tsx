import { motion } from 'motion/react';

const stats = [
  { label: 'CGPA', value: '8.52' },
  { label: 'Projects', value: '10+' },
  { label: 'AI Projects', value: '1+' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <p className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10">// ABOUT_ME</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Crafting Digital <br />
              <span className="gradient-text tracking-tighter">Experiences</span>
            </h2>
          </div>

          <p className="text-lg text-white/70 leading-relaxed">
            I am a <span className="text-cyan-accent font-medium">Computer Science Engineering</span> student passionate about frontend development, full stack technologies, and <span className="text-cyan-accent font-medium">AI-powered systems</span>.
          </p>
          
          <p className="text-white/60 leading-relaxed">
            I enjoy creating interactive user experiences and solving real-world problems using technology. I continuously learn modern technologies and build practical projects to improve my skills.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-4 text-center neon-border"
              >
                <p className="text-2xl font-display font-bold text-cyan-accent">{stat.value}</p>
                <p className="text-xs font-mono text-white/40 uppercase mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-accent/20 to-purple-accent/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
          <div className="relative glass-card aspect-square flex items-center justify-center overflow-hidden">
            {/* Visual element placeholder - could be an image or 3D element */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-accent/5 to-purple-accent/5" />
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-2/3 h-2/3 border-2 border-dashed border-cyan-accent/20 rounded-full flex items-center justify-center"
            >
              <div className="w-2/3 h-2/3 border-2 border-dashed border-purple-accent/20 rounded-full" />
            </motion.div>
            <div className="absolute text-center bg-rich-black/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 scale-110">
              <p className="text-sm font-mono text-cyan-accent mb-2">DURGA N</p>
              <p className="text-xs text-white/40">CSE STUDENT @ 2026</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

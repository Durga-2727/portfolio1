import { motion } from 'motion/react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt } from 'react-icons/fa';
import { SiExpress, SiCplusplus, SiC } from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: FaHtml5, color: '#E34F26', level: 95 },
  { name: 'CSS', icon: FaCss3Alt, color: '#1572B6', level: 90 },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', level: 85 },
  { name: 'React.js', icon: FaReact, color: '#61DAFB', level: 85 },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933', level: 75 },
  { name: 'Express.js', icon: SiExpress, color: '#FFFFFF', level: 70 },
  { name: 'Python', icon: FaPython, color: '#3776AB', level: 80 },
  { name: 'Java', icon: FaJava, color: '#007396', level: 70 },
  { name: 'C', icon: SiC, color: '#A8B9CC', level: 75 },
  { name: 'C++', icon: SiCplusplus, color: '#00599C', level: 70 },
  { name: 'Git & GitHub', icon: FaGitAlt, color: '#F05032', level: 85 },
  { name: 'Responsive Design', icon: FaReact, color: '#61DAFB', level: 90 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-cyan-accent font-mono tracking-[0.2em] text-[10px] uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)] w-fit mx-auto px-2 py-1 bg-cyan-accent/5 rounded border border-cyan-accent/10"
        >
          // SKILLSET_PROFICIENCY
        </motion.p>
        <h2 className="text-4xl md:text-5xl font-display font-bold">
          Technical <span className="gradient-text">Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="glass-card p-6 neon-border group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors"
                style={{ color: skill.color }}
              >
                <skill.icon size={28} />
              </div>
              <h3 className="font-display font-medium">{skill.name}</h3>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-white/40">
                <span>Proficiency</span>
                <span>{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-cyan-accent to-purple-accent"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

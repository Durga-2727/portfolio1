import { motion } from 'motion/react';
import { ChevronDown, Download, Mail, ExternalLink } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { FaReact, FaPython, FaJs, FaNodeJs, FaGitAlt } from 'react-icons/fa';

const TechIcon = ({ icon: Icon, color, delay }: { icon: any, color: string, delay: number }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [-10, 10, -10] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    className="text-4xl md:text-5xl opacity-40 hover:opacity-100 transition-opacity cursor-pointer p-4 group"
    style={{ color }}
  >
    <Icon className="group-hover:scale-125 transition-transform" />
  </motion.div>
);

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-accent/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="relative z-10 text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-cyan-accent font-mono tracking-widest mb-2"
        >
          // HI THERE, I'M
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-display font-bold mb-6 gradient-text"
        >
          Durga N
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-2xl md:text-4xl font-display text-white/80 h-12"
        >
          <Typewriter
            options={{
              strings: [
                'Frontend Developer',
                'Full Stack Learner',
                'AI Enthusiast',
                'Problem Solver'
              ],
              autoStart: true,
              loop: true,
              deleteSpeed: 50,
            }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 text-white/50 text-lg max-w-xl mx-auto"
        >
          Computer Science Engineering Student passionate about building premium digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          <a href="#projects" className="btn-primary">
            View Projects <ExternalLink size={18} />
          </a>
          <a href="/Durga_N_Resume.pdf" download className="btn-outline">
            Resume <Download size={18} />
          </a>
          <a href="#contact" className="hover:text-cyan-accent transition-colors flex items-center gap-2 text-white/60">
            <Mail size={18} /> Contact Me
          </a>
        </motion.div>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-[20%] left-[10%]"><TechIcon icon={FaReact} color="#61DAFB" delay={0} /></div>
        <div className="absolute top-[60%] left-[15%]"><TechIcon icon={FaPython} color="#3776AB" delay={1} /></div>
        <div className="absolute bottom-[20%] right-[10%]"><TechIcon icon={FaJs} color="#F7DF1E" delay={0.5} /></div>
        <div className="absolute top-[25%] right-[15%]"><TechIcon icon={FaNodeJs} color="#339933" delay={1.5} /></div>
        <div className="absolute bottom-[40%] right-[20%] invisible md:visible"><TechIcon icon={FaGitAlt} color="#F05032" delay={2} /></div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10"
      >
        <ChevronDown className="text-white/30" size={32} />
      </motion.div>
    </section>
  );
}

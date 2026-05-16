import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/src/hooks/useTheme';
import { motion } from 'motion/react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-8 right-8 z-[100] p-4 glass-card rounded-full text-cyan-accent hover:scale-110 active:scale-95 transition-all shadow-2xl border-cyan-accent/20"
      whileHover={{ rotate: 180 }}
    >
      {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
    </motion.button>
  );
}

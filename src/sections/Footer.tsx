import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-accent/30 to-transparent" />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-xs font-mono text-white/30 tracking-widest uppercase mb-1">DEVELOPER_ID: DURGA_N [v2.0.5]</p>
            <p className="text-[10px] font-mono text-white/20">SYSTEM_REVISION: 16_MAY_2026</p>
        </div>

        <p className="text-sm text-white/50 flex items-center gap-2">
          Designed & Built with <Heart size={14} className="text-pink-accent fill-pink-accent" /> by Durga N
        </p>

        <div className="text-xs font-mono text-white/30 text-center md:text-right">
          <p>© 2025 All Rights Reserved</p>
          <a href="#" className="hover:text-cyan-accent transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

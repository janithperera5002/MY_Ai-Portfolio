import { CodeXml, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-[#0a0f1a] border-t border-white/10 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center p-[1px]">
            <div className="w-full h-full bg-[#0a0f1a] rounded-lg flex items-center justify-center">
              <CodeXml className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <span className="font-bold text-lg tracking-tight text-white/90 group-hover:text-white transition-colors">
            AI.Dev
          </span>
        </div>

        <p className="text-sm text-slate-500 flex items-center gap-1.5 text-center md:text-left">
          Crafted with <Heart className="w-4 h-4 text-red-500 fill-red-500/20" /> 
          and AI. © {new Date().getFullYear()} All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

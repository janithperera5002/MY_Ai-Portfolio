import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Bot, Sparkles, Terminal, CodeXml } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function HeroSection() {
  const titles = [
    "I build intelligent web systems.",
    "I engineer AI-driven applications.",
    "I create seamless digital experiences.",
  ];
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
      if (text === "") {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
        timeoutId = setTimeout(() => {}, 500); // Wait before typing
      } else {
        timeoutId = setTimeout(() => setText(currentTitle.slice(0, text.length - 1)), 50);
      }
    } else {
      if (text === currentTitle) {
        timeoutId = setTimeout(() => setIsDeleting(true), 2000); // Wait before deleting
      } else {
        timeoutId = setTimeout(() => setText(currentTitle.slice(0, text.length + 1)), 100);
      }
    }
    
    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, titleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1633743252577-ccb68cbdb6ed?q=80&w=1080')] bg-cover bg-center opacity-5 mix-blend-overlay" />
        {/* Simple grid lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Text Content */}
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Software Engineer</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">Alex</span> <br/>
          </h1>
          
          <div className="h-20 md:h-24 flex items-start justify-center lg:justify-start">
            <p className="text-2xl md:text-4xl font-medium text-slate-300 flex items-center gap-3">
              <Terminal className="w-8 h-8 text-violet-400" />
              <span className="min-w-[10px]">{text}</span>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-1 md:w-[2px] h-8 md:h-10 bg-cyan-400 inline-block"
              />
            </p>
          </div>

          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Bridging the gap between cutting-edge artificial intelligence and robust, scalable web architecture. I turn complex problems into elegant, intelligent solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 rounded-full bg-cyan-500 text-[#0a0f1a] font-bold text-lg flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all"
            >
              View Projects
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg flex items-center gap-2 hover:bg-white/10 hover:border-violet-400/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all"
            >
              <Bot className="w-5 h-5 text-violet-400" />
              Chat with AI
            </motion.button>
          </div>
        </motion.div>

        {/* Hero Image / Avatar */}
        <motion.div 
          className="flex-1 flex justify-center lg:justify-end relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Glowing rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/30 shadow-[0_0_40px_rgba(34,211,238,0.2)] animate-spin [animation-duration:10s]" />
            <div className="absolute inset-4 rounded-full border border-violet-500/30 shadow-[0_0_30px_rgba(139,92,246,0.2)] animate-spin [animation-duration:15s] [animation-direction:reverse]" />
            
            <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl relative z-10 bg-[#0a0f1a]">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1549394325-200e58997f69?q=80&w=1080" 
                alt="AI Software Engineer"
                className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-transparent to-transparent opacity-50" />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl shadow-xl z-20 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <CodeXml className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-sm font-bold text-white">React & Next.js</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-1/4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl shadow-xl z-20 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-violet-400" />
              </div>
              <div className="text-sm font-bold text-white">AI Integration</div>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </motion.div>
    </section>
  );
}

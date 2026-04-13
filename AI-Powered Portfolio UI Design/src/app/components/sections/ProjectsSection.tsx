import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Bot, Cloud, CodeXml, Cpu, Eye, Sparkles, LayoutGrid } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "AI", "Web", "Cloud"];

  const projects = [
    {
      id: 1,
      title: "Neural Vision API",
      category: "AI",
      image: "https://images.unsplash.com/photo-1751448582395-27fc57293f1a?q=80&w=1080",
      tags: ["Python", "TensorFlow", "FastAPI"],
      desc: "Real-time image recognition API powered by custom trained neural networks.",
      link: "#",
    },
    {
      id: 2,
      title: "OmniDashboard Pro",
      category: "Web",
      image: "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?q=80&w=1080",
      tags: ["React", "Next.js", "Tailwind"],
      desc: "A highly customizable analytics dashboard template for modern SaaS companies.",
      link: "#",
    },
    {
      id: 3,
      title: "Serverless Mesh",
      category: "Cloud",
      image: "https://images.unsplash.com/photo-1667984390527-850f63192709?q=80&w=1080",
      tags: ["AWS", "Lambda", "Terraform"],
      desc: "Automated serverless infrastructure deployment platform for enterprise scale.",
      link: "#",
    },
    {
      id: 4,
      title: "Conversational GenAI",
      category: "AI",
      image: "https://images.unsplash.com/photo-1633743252577-ccb68cbdb6ed?q=80&w=1080",
      tags: ["OpenAI", "LangChain", "Node.js"],
      desc: "Context-aware chatbot interface with long-term memory and tool integration.",
      link: "#",
    },
  ];

  const filteredProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  // Simulate AI recommendation
  const recommendedProject = projects[3];

  return (
    <section className="py-32 bg-[#0a0f1a] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-cyan-400 uppercase mb-3 flex items-center gap-2">
              <CodeXml className="w-4 h-4" /> Selected Works
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Featured Projects & Experiments
            </h3>
            <p className="text-lg text-slate-400">
              A collection of my recent work in artificial intelligence, robust web platforms, and scalable cloud architectures.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 md:gap-4"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? "bg-cyan-500 text-[#0a0f1a] shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                    : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:border-cyan-400/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* AI Recommendation Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-white/10 rounded-2xl p-1 shadow-[0_0_30px_rgba(139,92,246,0.15)] overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-cyan-400/20 to-violet-500/0 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
          <div className="bg-[#0a0f1a]/80 backdrop-blur-xl rounded-xl p-6 flex items-center justify-between flex-wrap gap-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
                <Sparkles className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-1">AI Suggestion</p>
                <h4 className="text-lg font-bold text-white">You might like: {recommendedProject.title}</h4>
              </div>
            </div>
            <a 
              href={recommendedProject.link}
              className="px-6 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-violet-400/50 text-white text-sm font-medium transition-all flex items-center gap-2"
            >
              View Project <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)] transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-transparent to-transparent z-10 opacity-60" />
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-6 left-6 z-20">
                    <div className="px-3 py-1.5 rounded-full bg-[#0a0f1a]/80 backdrop-blur-md border border-white/10 text-xs font-bold text-white flex items-center gap-1.5">
                      {project.category === "AI" && <Bot className="w-3 h-3 text-violet-400" />}
                      {project.category === "Web" && <LayoutGrid className="w-3 h-3 text-cyan-400" />}
                      {project.category === "Cloud" && <Cloud className="w-3 h-3 text-blue-400" />}
                      {project.category}
                    </div>
                  </div>

                  {/* Hover Overlay Link */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0a0f1a]/40 backdrop-blur-[2px]">
                    <a href={project.link} className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center text-[#0a0f1a] hover:scale-110 transition-transform shadow-[0_0_30px_rgba(34,211,238,0.6)]">
                      <Eye className="w-6 h-6" />
                    </a>
                  </div>
                </div>

                <div className="p-8">
                  <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-md bg-white/5 border border-white/10 text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors group">
            View All Projects 
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Bot, Briefcase, Code, Cpu, Database, GraduationCap, LayoutGrid } from "lucide-react";

export function AboutSection() {
  const skills = [
    { name: "Frontend Development", value: 95, icon: LayoutGrid, color: "bg-cyan-400" },
    { name: "Backend Architecture", value: 85, icon: Database, color: "bg-violet-500" },
    { name: "AI Integration", value: 90, icon: Bot, color: "bg-blue-400" },
    { name: "Cloud Native (Azure/AWS)", value: 80, icon: Cpu, color: "bg-indigo-400" },
  ];

  const timeline = [
    {
      year: "2023 - Present",
      role: "Senior AI Software Engineer",
      company: "TechNova Solutions",
      desc: "Leading the development of an LLM-powered internal tool that improved developer productivity by 40%.",
      icon: Briefcase,
    },
    {
      year: "2020 - 2023",
      role: "Full Stack Developer",
      company: "CloudCore Inc.",
      desc: "Built scalable microservices in Node.js and interactive dashboards using React and Tailwind.",
      icon: Code,
    },
    {
      year: "2018 - 2020",
      role: "M.S. Computer Science",
      company: "Stanford University",
      desc: "Specialized in Artificial Intelligence and Machine Learning. Published paper on Neural Networks.",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="relative py-24 bg-[#050812]">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-cyan-400 uppercase mb-3">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white">The Human Behind the Code</h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Glass Card Introduction */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.3)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="text-lg text-slate-300 leading-relaxed relative z-10">
                I am a passionate <strong className="text-white">Software Engineer</strong> specializing in building intelligent web applications. 
                With a strong foundation in modern JavaScript frameworks and an obsession with emerging AI technologies, 
                I create seamless digital experiences that are not only visually stunning but technically profound.
              </p>
              <br />
              <p className="text-lg text-slate-300 leading-relaxed relative z-10">
                My approach to development is <strong className="text-white">dark-mode first</strong>, 
                focusing on clean code, performant architectures, and intuitive user interfaces. When I'm not coding, 
                you can find me exploring new language models or reading about the future of human-computer interaction.
              </p>
            </div>

            {/* Skill Bars */}
            <div className="space-y-6 mt-4">
              <h4 className="text-2xl font-bold text-white mb-6">Technical Expertise</h4>
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-slate-200">
                      <skill.icon className="w-4 h-4 text-slate-400" />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-cyan-400 font-bold">{skill.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full ${skill.color} rounded-full shadow-[0_0_10px_currentColor]`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="pl-4 lg:pl-10 border-l border-white/10"
          >
            <h4 className="text-2xl font-bold text-white mb-10 -ml-10">Journey & Experience</h4>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[54px] lg:-left-[78px] w-10 h-10 rounded-full bg-[#050812] border-2 border-white/20 flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all">
                    <item.icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  
                  {/* Content Card */}
                  <div className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    <span className="text-sm font-bold tracking-widest text-violet-400 uppercase">{item.year}</span>
                    <h5 className="text-xl font-bold text-white mt-2">{item.role}</h5>
                    <h6 className="text-md font-medium text-slate-400 mb-4">{item.company}</h6>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Github, Linkedin, Mail, MapPin, Send, Twitter } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSent(false), 3000);
    }, 1500);
  };

  const socialLinks = [
    { name: "GitHub", icon: Github, href: "#", color: "hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]" },
    { name: "LinkedIn", icon: Linkedin, href: "#", color: "hover:text-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
    { name: "Twitter", icon: Twitter, href: "#", color: "hover:text-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.5)]" },
    { name: "Email", icon: Mail, href: "#", color: "hover:text-violet-400 hover:shadow-[0_0_15px_rgba(139,92,246,0.5)]" },
  ];

  return (
    <section className="py-24 bg-[#050812] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-violet-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-violet-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" /> Get In Touch
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Let's Build the Future</h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Whether you have a project in mind or just want to chat about AI and modern web technologies, I'm always open to connecting.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-10"
          >
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-white mb-8">Contact Information</h4>
              <div className="flex items-start gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group hover:border-cyan-400 transition-colors">
                  <Mail className="w-5 h-5 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-lg">Email</h5>
                  <a href="mailto:hello@ai-dev.io" className="hover:text-cyan-400 transition-colors">hello@ai-dev.io</a>
                </div>
              </div>
              <div className="flex items-start gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group hover:border-violet-400 transition-colors">
                  <MapPin className="w-5 h-5 group-hover:text-violet-400 transition-colors" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-lg">Location</h5>
                  <p>San Francisco, CA (Remote Friendly)</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <h4 className="text-xl font-bold text-white mb-6">Socials</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 ${social.color}`}
                    title={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] relative"
          >
            {isSent ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#0a0f1a]/95 backdrop-blur-md rounded-3xl z-10 border border-cyan-500/30">
                <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6">
                  <Send className="w-10 h-10 text-cyan-400" />
                </div>
                <h4 className="text-3xl font-bold text-white mb-2">Message Sent!</h4>
                <p className="text-slate-400">I'll get back to you as soon as possible.</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-0">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0a0f1a]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0a0f1a]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#0a0f1a]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-[#0a0f1a] font-bold text-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-[#0a0f1a]/30 border-t-[#0a0f1a] rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

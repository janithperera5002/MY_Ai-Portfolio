import { HeroSection } from "../components/sections/HeroSection";
import { AboutSection } from "../components/sections/AboutSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { ContactSection } from "../components/sections/ContactSection";
import { Navbar } from "../components/layout/Navbar";
import { Chatbot } from "../components/chatbot/Chatbot";
import { Footer } from "../components/layout/Footer";

export function PortfolioPage() {
  return (
    <div className="relative scroll-smooth">
      <Navbar />
      <main>
        <div id="home"><HeroSection /></div>
        <div id="about"><AboutSection /></div>
        <div id="projects"><ProjectsSection /></div>
        <div id="contact"><ContactSection /></div>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

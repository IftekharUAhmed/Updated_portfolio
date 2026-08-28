import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Methodology } from "@/components/Methodology";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-slate-300 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Skills />
      <Methodology />
      <Projects />
      <Education />
      <Footer />
    </div>
  );
}

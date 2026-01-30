import Header from "@/app/components/Header";
import Hero from "@/app/sections/Hero";
import About from "@/app/sections/About";
import Projects from "@/app/sections/Projects"; 
import Skills from "@/app/sections/Skills";
import Contact from "@/app/sections/Contact";
import Footer from "@/app/sections/Footer";

export default function Home() {
  return (
    <main className="bg-slate-950 text-slate-100 overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
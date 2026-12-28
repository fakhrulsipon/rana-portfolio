import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Hero from "@/components/Hero";
import SkillsStrip from "@/components/SkillsStrip";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SkillsStrip />
        <Projects />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}

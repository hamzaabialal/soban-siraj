import Hero from "@/sections/Hero";
import ToolsMarquee from "@/sections/ToolsMarquee";
import About from "@/sections/About";
import Stats from "@/sections/Stats";
import Services from "@/sections/Services";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import InProgress from "@/sections/InProgress";
import Snapshots from "@/sections/Snapshots";
import Testimonials from "@/sections/Testimonials";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <ToolsMarquee />
      <About />
      <Stats />
      <Services />
      <Skills />
      <Projects />
      <InProgress />
      <Snapshots />
      <Testimonials />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

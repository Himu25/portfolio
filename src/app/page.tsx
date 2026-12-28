import { Nav, RevealObserver } from "@/components/site/Chrome";
import Hero from "@/components/site/Hero";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/site/Skills";
import Journey from "@/components/site/Journey";
import Contact from "@/components/site/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <RevealObserver />
    </>
  );
}

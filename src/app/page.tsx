import { Nav, RevealObserver } from "@/components/site/Chrome";
import Hero from "@/components/site/Hero";
import Journey from "@/components/site/Journey";
import Work from "@/components/site/Work";
import Projects from "@/components/portfolio/Projects";
import Approach from "@/components/site/Approach";
import Contact from "@/components/site/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Journey />
        <Work />
        <Projects />
        <Approach />
        <Contact />
      </main>
      <RevealObserver />
    </>
  );
}

import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { skills } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Marquee items={["UI Design", "UX Research", "Prototyping", "Web Development", "Design Systems"]} />
        <Work />
        <Marquee items={skills.build} baseVelocity={2} />
        <About />
        <Contact />
      </main>
    </>
  );
}

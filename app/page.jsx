import Nav from "@/components/Nav/Nav";
import VideoIntro from "@/components/VideoIntro/VideoIntro";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Work from "@/components/Work/Work";
import Experience from "@/components/Experience/Experience";
import Achievements from "@/components/Achievements/Achievements";
import Contact from "@/components/Contact/Contact";

export default function HomePage() {
  return (
    <main>
      <Nav />

      <VideoIntro
        eyebrow="Full-Stack Developer & AI Engineer"
        firstName="Mohd Adil"
        lastName="Ansari"
        subtitle="I build AI-integrated web applications with React, Node.js, and modern LLM APIs — from full-stack products to search systems built from first principles."
        nextSectionId="work"
      />

      <Work />
      <About />
      <Skills />
      <Experience />
      <Achievements />
      <Contact />
    </main>
  );
}

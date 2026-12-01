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
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <VideoIntro />
        <Work />
        <About />
        <Skills />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}

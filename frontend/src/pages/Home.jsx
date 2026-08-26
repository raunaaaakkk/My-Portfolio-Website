import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Experience from "../components/Experience.jsx";
import Projects from "../components/Projects.jsx";
import Education from "../components/Education.jsx";
import Certifications from "../components/Certifications.jsx";
import Achievements from "../components/Achievements.jsx";
import GithubSection from "../components/GithubSection.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Achievements />
      <GithubSection />
      <Contact />
    </>
  );
}

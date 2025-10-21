import About from "~/src/components/sections/about";
import Contact from "~/src/components/sections/contact";
import Experience from "~/src/components/sections/experience";
import Intro from "~/src/components/sections/intro";
import Projects from "~/src/components/sections/projects";
import SectionDivider from "~/src/components/sections/section-divider";
import Skills from "~/src/components/sections/skills";

export default function Home() {
  return (
    <main className='flex flex-col items-center px-4'>
      <Intro />
      <SectionDivider />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}

import { useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import ProjectsSection from '../components/ProjectsSection';
import Experience from '../components/Experience';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';

export default function HomePage() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <Hero />
      <About />
      <Skills selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
      <ProjectsSection selectedSkill={selectedSkill} onClearSkill={() => setSelectedSkill(null)} />
      <Experience />
      <Certificates />
      <Contact />
    </main>
  );
}

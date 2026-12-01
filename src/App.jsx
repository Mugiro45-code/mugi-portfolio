import { useEffect } from 'react';
import Hero from './hero/Hero.jsx';
import Work from './work/Work.jsx';
import Experience from './experience/Experience.jsx';
import Life from './life/Life.jsx';
import Skills from './skills/Skills.jsx';
import Contact from './contact/Contact.jsx';
import MailPanel from './MailPanel.jsx';
import Project from './project/Project.jsx';
import { initSmooth } from './smooth.js';

export default function App() {
  useEffect(() => initSmooth(), []);
  // /project is its own page: the project brief.
  if (location.pathname.replace(/\/+$/, '') === '/project') return <><Project /><MailPanel /></>;
  return (
    <main id="top">
      <Hero />
      <Work />
      <Experience />
      <Life />
      <Skills />
      <Contact />
      <MailPanel />
    </main>
  );
}

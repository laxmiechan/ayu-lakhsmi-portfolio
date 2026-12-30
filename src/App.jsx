import {useState} from 'react';
import useMotionReveal from './hooks/useMotionReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import SelectedWork from './components/SelectedWork';
import Process from './components/Process';
import Tools from './components/Tools';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  useMotionReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="reading-progress" aria-hidden="true"/>
      <Header />
      <main id="main">
        <Hero onOpenProject={setActiveProject} />
        <About />
        <Expertise />
        <Experience />
        <SelectedWork active={activeProject} setActive={setActiveProject} />
        <Process />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

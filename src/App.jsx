import { useCallback, useState } from 'react';
import Background from './components/Background';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <>
      {!ready && <Loader onDone={onDone} />}
      <Background />
      <Cursor />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

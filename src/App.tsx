import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { toggle } = useTheme();

  return (
    <>
      <Header onToggleTheme={toggle} />
      <main id="top">
        <Hero />
        <SelectedWork />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

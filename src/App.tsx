import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PalettePicker } from './components/PalettePicker';
import { SelectedWork } from './components/SelectedWork';
import { SHOW_PALETTE_PICKER } from './data/palettes';
import { usePalette } from './hooks/usePalette';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { toggle } = useTheme();
  const { palette, setPalette } = usePalette();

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
      {SHOW_PALETTE_PICKER && <PalettePicker value={palette} onChange={setPalette} />}
    </>
  );
}

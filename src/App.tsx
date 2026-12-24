import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Problems from './components/Problems';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => (
  <>
    <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-cable focus:p-3 focus:font-semibold focus:text-[#08262a]">
      Skip to my work
    </a>
    <Header />
    <main>
      <Hero />
      <Work />
      <Problems />
      <Experience />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;

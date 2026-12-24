import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Playground from './components/Playground';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Strands from './components/Strands';

const App = () => (
  <>
    <a href="#about" className="btn btn-main sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
    <Strands />
    <Header />
    <main>
      <Hero />
      <About />
      <Portfolio />
      <Playground />
      <Resume />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;

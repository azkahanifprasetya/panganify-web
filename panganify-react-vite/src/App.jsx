import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TechStrip from './components/TechStrip.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import Team from './components/Team.jsx';
import FAQ from './components/FAQ.jsx';
import CallToAction from './components/CallToAction.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechStrip />
        <About />
        <Features />
        <Team />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

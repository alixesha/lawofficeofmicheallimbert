import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Attorneys from './components/Attorneys';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Attorneys />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

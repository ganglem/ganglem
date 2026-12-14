import { About } from './components/About';
import { Contact } from './components/Contact';
import { Events } from './components/Events';
import { Food } from './components/Food';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mobile } from './components/Mobile';
import { News } from './components/News';
import { Support } from './components/Support';
import { Team } from './components/Team';

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <News />
        <About />
        <Events />
        <Food />
        <Mobile />
        <Team />
        <Support />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Pruebas from '@/components/Pruebas';
import Inscripciones from '@/components/Inscripciones';
import Horarios from '@/components/Horarios';
import Acompanantes from '@/components/Acompanantes';
import Prensa from '@/components/Prensa';
import Faq from '@/components/Faq';
import Contacto, { Footer } from '@/components/Contacto';
import { LangProvider } from '@/i18n/LangContext';

function Page() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar onInscribirse={() => (window.location.hash = '#inscripciones')} />
      <main>
        <Hero onInscribirse={() => (window.location.hash = '#inscripciones')} />
        <Pruebas />
        <Inscripciones />
        <Horarios />
        <Acompanantes />
        <Prensa />
        <Faq />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

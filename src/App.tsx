import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Hero from './components/Hero';
import Proyectos from './components/Proyectos';
import Habilidades from './components/Habilidades';
import Formacion from './components/Formacion';
import Footer from './components/Footer';
import ProyectoDetalle from './components/ProyectoDetalle';
import BotonSubir from './components/BotonSubir';
import LanguageToggle from './components/LanguageToggle';
import LanguageProvider from './i18n/LanguageProvider';

function HomePage() {
  return (
    <>
      <Hero />
      <Proyectos />
      <Habilidades />
      <Formacion />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <div className="min-h-screen bg-slate-900 font-sans text-slate-50 selection:bg-cyan-500 selection:text-slate-900 flex flex-col justify-between">
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/proyecto/:slug" element={<ProyectoDetalle />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <BotonSubir />
          </main>

          <Footer />
          <LanguageToggle />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;

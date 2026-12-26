import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';

const IconoCopiar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
);

const IconoCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M20 6 9 17l-5-5"/></svg>
);

const anioActual = new Date().getFullYear();

const Footer = () => {
  const { t } = useLanguage();
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  const copiarTexto = (texto: string, id: string) => {
    navigator.clipboard.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => setCopiadoId(null), 2000);
  };

  return (
    <footer id="contacto" className="bg-gradient-to-b from-slate-800 to-slate-900 py-20 px-6 md:px-24 border-t border-slate-700 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">

        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">
          {t.footer.heading}
        </h2>

        <p className="text-slate-400 mb-12 text-lg max-w-2xl leading-relaxed">
          {t.footer.description}
        </p>

        <div className="flex flex-wrap flex-col lg:flex-row gap-4 mb-16 w-full justify-center items-center font-mono text-sm">

          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all text-slate-300 w-full lg:w-auto shadow-lg group">
            <a
              href="mailto:alcantarafeliberto0@gmail.com"
              className="flex items-center gap-3 px-4 md:px-6 py-4 hover:text-cyan-400 transition-colors flex-grow justify-center lg:justify-start shrink-0"
              title={t.footer.emailTitle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span className="text-xs md:text-sm whitespace-nowrap shrink-0">alcantarafeliberto0@gmail.com</span>
            </a>
            <div className="w-px h-8 bg-slate-700 shrink-0"></div>
            <button
              onClick={() => copiarTexto('alcantarafeliberto0@gmail.com', 'correo1')}
              className="p-4 text-slate-500 hover:text-cyan-400 transition-colors shrink-0"
              title={t.footer.copyTitle}
            >
              {copiadoId === 'correo1' ? <IconoCheck /> : <IconoCopiar />}
            </button>
          </div>

          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all text-slate-300 w-full lg:w-auto shadow-lg group">
            <a
              href="mailto:mrprincevinsmoke50@gmail.com"
              className="flex items-center gap-3 px-4 md:px-6 py-4 hover:text-cyan-400 transition-colors flex-grow justify-center lg:justify-start shrink-0"
              title={t.footer.emailTitle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span className="text-xs md:text-sm whitespace-nowrap shrink-0">mrprincevinsmoke50@gmail.com</span>
            </a>
            <div className="w-px h-8 bg-slate-700 shrink-0"></div>
            <button
              onClick={() => copiarTexto('mrprincevinsmoke50@gmail.com', 'correo2')}
              className="p-4 text-slate-500 hover:text-cyan-400 transition-colors shrink-0"
              title={t.footer.copyTitle}
            >
              {copiadoId === 'correo2' ? <IconoCheck /> : <IconoCopiar />}
            </button>
          </div>

          <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all text-slate-300 w-full lg:w-auto shadow-lg group">
            <a
              href="tel:+18097745099"
              className="flex items-center gap-3 px-4 md:px-6 py-4 hover:text-cyan-400 transition-colors flex-grow justify-center lg:justify-start shrink-0"
              title={t.footer.callTitle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span className="text-xs md:text-sm whitespace-nowrap shrink-0">+1 (809) 774-5099</span>
            </a>
            <div className="w-px h-8 bg-slate-700 shrink-0"></div>
            <button
              onClick={() => copiarTexto('+18097745099', 'telefono')}
              className="p-4 text-slate-500 hover:text-cyan-400 transition-colors shrink-0"
              title={t.footer.copyTitle}
            >
              {copiadoId === 'telefono' ? <IconoCheck /> : <IconoCopiar />}
            </button>
          </div>

        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-10 font-mono text-sm">
          <a href="https://github.com/kuroashi-Alcantara" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            {t.footer.github}
          </a>
          <a href="https://www.linkedin.com/in/feliberto-alcantara-otañez-2189a3322/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            {t.footer.linkedin}
          </a>
          <a
            href={t.footer.cvHref}
            download={t.footer.cvDownload}
            className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
          >
            {t.footer.downloadCv}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </a>
        </div>

        <p className="text-slate-500 text-sm font-mono mt-4">
          {t.footer.copyright} &copy; {anioActual}
        </p>
      </div>
    </footer>
  );
};

export default Footer;

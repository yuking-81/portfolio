import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    // Check if current language starts with 'ja' (like ja-JP)
    const currentLang = i18n.language || 'en';
    const nextLang = currentLang.startsWith('ja') ? 'en' : 'ja';
    i18n.changeLanguage(nextLang);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
          <div className="max-w-7xl mx-auto px-6 sm:px-8 flex justify-between items-center">
            <span className="text-xl font-bold tracking-tighter mix-blend-difference cursor-pointer">
              {t('portfolio')}
            </span>
            <div className="flex items-center space-x-6">
              <ul className="hidden md:flex space-x-8 text-sm font-medium text-neutral-400">
                <li className="hover:text-white transition-colors cursor-pointer">{t('nav.about')}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t('nav.experience')}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t('nav.skills')}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t('nav.contact')}</li>
              </ul>
              
              <button 
                onClick={toggleLanguage} 
                className="px-3 py-1.5 text-xs font-semibold rounded-full border border-neutral-700 hover:border-neutral-500 transition-colors bg-white/5 backdrop-blur-md cursor-pointer"
                aria-label="Toggle language"
              >
                {i18n.language?.startsWith('ja') ? 'EN' : 'JA'}
              </button>

              <button className="md:hidden text-neutral-400 hover:text-white ml-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
              </button>
            </div>
          </div>
        </nav>

        <main className="flex-grow pt-32 pb-16 px-6 sm:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          <div className="inline-flex space-x-2 items-center px-4 py-2 rounded-full glass text-xs font-semibold text-blue-300 mb-8 animate-[pulse_3s_ease-in-out_infinite]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>{t('hero.badge')}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 pb-2">
              {t('hero.title1')}
            </span>
            <span className="block mt-2 text-neutral-100">{t('hero.title2')}</span>
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl text-neutral-400 mb-12 leading-relaxed">
            {t('hero.desc')}
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] cursor-pointer">
              {t('hero.btn_experience')}
            </button>
            <button className="px-8 py-4 rounded-full glass glass-hover text-white font-semibold transition-colors cursor-pointer">
              {t('hero.btn_contact')}
            </button>
          </div>
        </main>

        <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 'strategy', icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { id: 'engineering', icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
              { id: 'innovation', icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
            ].map((item) => (
              <div key={item.id} className="glass p-8 rounded-3xl hover:bg-white/[0.06] transition-all cursor-pointer group border border-white/[0.05] hover:border-white/[0.1]">
                <div className="h-12 w-12 rounded-2xl glass mb-6 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon}></path></svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-neutral-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                  {t(`features.${item.id}`)}
                </h3>
                <p className="text-neutral-400 leading-relaxed text-sm">
                  {t(`features.${item.id}_desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, LogIn, Sparkles, Shield, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState<'PL' | 'EN'>('PL');
  const [langOpen, setLangOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  
  // Login states
  const [phoneInput, setPhoneInput] = useState('');
  const [loginStep, setLoginStep] = useState(1);
  const [pinCode, setPinCode] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginStep === 1 && phoneInput.length >= 9) {
      setLoginStep(2);
    } else if (loginStep === 2 && pinCode.length === 4) {
      setLoginSuccess(true);
      setTimeout(() => {
        setLoginModalOpen(false);
        // Reset states
        setLoginStep(1);
        setPhoneInput('');
        setPinCode('');
        setLoginSuccess(false);
      }, 1500);
    }
  };

  const navItems = [
    { label: 'Konto', href: '#konto' },
    { label: 'Karta', href: '#karta' },
    { label: 'Oszczędności', href: '#oszczednosci' },
    { label: 'Inwestycje', href: '#inwestycje' },
    { label: 'Kredyty', href: '#kredyty' },
    { label: 'Dla firm', href: '#dla-firm' },
    { label: 'Cennik', href: '#cennik' },
    { label: 'Pomoc', href: '#pomoc' }
  ];

  return (
    <>
      <nav 
        id="navbar-container"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white backdrop-blur-md shadow-sm border-b border-slate-200 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2" id="logo-link">
            <div className="w-7 h-7 bg-indigo-600 rounded flex items-center justify-center">
              <div className="w-3.5 h-3.5 bg-white rotate-45"></div>
            </div>
            <span className="font-display text-xl font-bold tracking-tight uppercase text-slate-900">Karta</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-7" id="desktop-nav-links">
            {navItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                className="text-[14px] font-medium text-slate-600 hover:text-indigo-600 transition-colors relative group py-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4" id="nav-actions-right">
            {/* Language Selector */}
            <div className="relative">
              <button 
                id="language-picker-btn"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center space-x-1.5 text-sm font-semibold text-slate-700 hover:text-indigo-600 py-1.5 px-3 rounded-lg hover:bg-slate-50 transition-all"
              >
                <Globe className="w-4 h-4 text-slate-400" />
                <span>{lang}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-28 bg-white border border-slate-100 rounded-xl shadow-lg py-1 z-50"
                  >
                    <button 
                      onClick={() => { setLang('PL'); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-slate-50 flex items-center justify-between ${lang === 'PL' ? 'text-indigo-600' : 'text-slate-600'}`}
                    >
                      Polski
                      {lang === 'PL' && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                    </button>
                    <button 
                      onClick={() => { setLang('EN'); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-slate-50 flex items-center justify-between ${lang === 'EN' ? 'text-indigo-600' : 'text-slate-600'}`}
                    >
                      English
                      {lang === 'EN' && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Login Button */}
            <button 
              id="login-btn"
              onClick={() => setLoginModalOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-all shadow-sm flex items-center space-x-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Zaloguj się</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            <button 
              onClick={() => setLang(lang === 'PL' ? 'EN' : 'PL')}
              className="text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 py-1.5 px-2.5 rounded-lg transition-colors"
            >
              {lang}
            </button>
            <button 
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-4 space-y-3 flex flex-col">
                {navItems.map((item) => (
                  <a 
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-[16px] font-semibold text-slate-700 hover:text-indigo-600 py-2 border-b border-slate-50 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 flex flex-col space-y-3">
                  <button 
                    onClick={() => { setIsOpen(false); setLoginModalOpen(true); }}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white text-[15px] font-semibold py-3 rounded-md transition-all flex items-center justify-center space-x-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Zaloguj się</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Interactive Login Modal */}
      <AnimatePresence>
        {loginModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLoginModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-xl shadow-xl p-6 overflow-hidden z-10 border border-slate-200"
            >
              <button 
                onClick={() => setLoginModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2 mb-6">
                <div className="w-7 h-7 bg-indigo-600 rounded flex items-center justify-center">
                  <div className="w-3.5 h-3.5 bg-white rotate-45"></div>
                </div>
                <span className="font-display text-xl font-bold tracking-tight uppercase text-slate-900">Karta</span>
                <span className="inline-flex items-center px-2.5 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-[10px] font-bold tracking-wider uppercase ml-2 space-x-1">
                  <Shield className="w-3 h-3" />
                  <span>Bezpieczne logowanie</span>
                </span>
              </div>

              {loginSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <Sparkles className="w-8 h-8 animate-pulse" />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-slate-900">Zalogowano pomyślnie!</h3>
                  <p className="text-sm text-slate-500">Witamy z powrotem w panelu bankowości Karta.</p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  {loginStep === 1 ? (
                    <>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 mb-1">Wpisz swój numer telefonu</h3>
                        <p className="text-sm text-slate-500 mb-4">Wyślemy jednorazowy kod uwierzytelniający.</p>
                        
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Numer telefonu</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">+48</span>
                          <input 
                            type="tel"
                            required
                            placeholder="000 000 000"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 9))}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 font-medium tracking-wide placeholder-slate-400"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        disabled={phoneInput.length < 9}
                        className={`w-full py-3.5 rounded-md font-semibold transition-all flex items-center justify-center space-x-2 ${
                          phoneInput.length >= 9 
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10' 
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <span>Dalej</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 mb-1">Podaj PIN bezpieczeństwa</h3>
                        <p className="text-sm text-slate-500 mb-4">Użyj swojego 4-cyfrowego kodu PIN do aplikacji mobilnej.</p>
                        
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">PIN do aplikacji</label>
                        <input 
                          type="password"
                          required
                          maxLength={4}
                          placeholder="••••"
                          value={pinCode}
                          onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          className="w-full text-center py-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-2xl font-bold tracking-[0.5em] text-slate-800 placeholder-slate-300"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <button 
                          type="button"
                          onClick={() => setLoginStep(1)}
                          className="text-xs font-semibold text-slate-500 hover:text-indigo-600"
                        >
                          Wróć
                        </button>
                        <a href="#reset-pin" className="text-xs font-semibold text-indigo-600 hover:underline">
                          Nie pamiętasz PIN-u?
                        </a>
                      </div>

                      <button 
                        type="submit"
                        disabled={pinCode.length < 4}
                        className={`w-full py-3.5 rounded-md font-semibold transition-all flex items-center justify-center space-x-2 ${
                          pinCode.length === 4 
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10' 
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>Potwierdź i zaloguj</span>
                      </button>
                    </>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

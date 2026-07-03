import { useState } from 'react';
import { ShieldCheck, CheckCircle2, ShieldAlert, Fingerprint, Bell, HelpCircle, Lock, Sparkles, Smartphone, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Security() {
  const [notificationActive, setNotificationActive] = useState(false);
  const [notifDetails, setNotifDetails] = useState({ title: '', body: '' });

  const triggerMockNotification = (type: 'payment' | 'login' | 'block') => {
    if (notificationActive) return;

    if (type === 'payment') {
      setNotifDetails({
        title: 'Płatność kartą 💳',
        body: 'Zarejestrowano płatność na kwotę 120,00 zł w Starbucks Warszawa. Czy to Ty?'
      });
    } else if (type === 'login') {
      setNotifDetails({
        title: 'Nowe logowanie 🔐',
        body: 'Zalogowano na nowym urządzeniu (iPhone 15, Warszawa PL). Kliknij, aby sprawdzić.'
      });
    } else {
      setNotifDetails({
        title: 'Blokada karty 🛑',
        body: 'Karta została pomyślnie tymczasowo zablokowana z poziomu aplikacji.'
      });
    }

    setNotificationActive(true);
    setTimeout(() => {
      setNotificationActive(false);
    }, 4500);
  };

  const securityPoints = [
    'Szyfrowanie 256-bit SSL najwyższej klasy wojskowej',
    'Monitorowanie i zapobieganie podejrzanym transakcjom 24/7',
    'Pełna zgodność z regulacjami KNF (Polska) oraz unijną dyrektywą PSD2',
    'Twoje środki są w pełni gwarantowane przez BFG do równowartości 100 000 €'
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="pomoc">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-indigo-50 rounded-full blur-3xl -z-10" />

      {/* HTML Notification Toast Portal Simulation */}
      <AnimatePresence>
        {notificationActive && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm mx-auto px-4 pointer-events-auto"
            id="mock-push-notification"
          >
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 text-white rounded-xl p-4 shadow-2xl flex items-start space-x-3">
              <div className="p-2 bg-indigo-600 rounded-md">
                <Bell className="w-5 h-5 text-white animate-bounce" />
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">KARTA MOBILE</span>
                  <span className="text-[9px] text-slate-500 font-medium">Przed chwilą</span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 mt-0.5">{notifDetails.title}</h4>
                <p className="text-xs text-slate-400 leading-tight mt-0.5">{notifDetails.body}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Bullet checklist */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4 mr-1.5" />
                Bezpieczeństwo przede wszystkim
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter leading-none text-slate-900">
                Bezpieczeństwo <br/><span className="text-indigo-600 font-extrabold">na pierwszym miejscu.</span>
              </h2>
              <p className="text-slate-500 text-[15px] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Stosujemy najwyższe standardy bezpieczeństwa, aby Twoje pieniądze i dane były zawsze pod pełną ochroną. Karta to licencjonowana instytucja płatnicza.
              </p>
            </div>

            {/* Checklist with animation */}
            <div className="space-y-3.5 max-w-lg mx-auto lg:mx-0 text-left">
              {securityPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-slate-700 leading-relaxed">{point}</span>
                </div>
              ))}
            </div>

            {/* Notification Interactive Trigger panel */}
            <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 max-w-md mx-auto lg:mx-0">
              <span className="block text-left text-[11px] font-bold text-indigo-600 uppercase tracking-wide mb-3">Wypróbuj interaktywne powiadomienia</span>
              <div className="grid grid-cols-3 gap-2.5">
                <button 
                  onClick={() => triggerMockNotification('payment')}
                  className="bg-white hover:bg-slate-50 border border-slate-200 shadow-xs text-[10px] font-bold py-2 px-1.5 rounded-md text-slate-700 transition-colors"
                >
                  Płatność kartą
                </button>
                <button 
                  onClick={() => triggerMockNotification('login')}
                  className="bg-white hover:bg-slate-50 border border-slate-200 shadow-xs text-[10px] font-bold py-2 px-1.5 rounded-md text-slate-700 transition-colors"
                >
                  Nowe logowanie
                </button>
                <button 
                  onClick={() => triggerMockNotification('block')}
                  className="bg-white hover:bg-slate-50 border border-slate-200 shadow-xs text-[10px] font-bold py-2 px-1.5 rounded-md text-slate-700 transition-colors"
                >
                  Blokada karty
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Shield with radar animation */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
              
              {/* Radar Rings background */}
              <div className="absolute inset-0 border border-indigo-100 rounded-full animate-ping opacity-25" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-8 border border-purple-100 rounded-full animate-ping opacity-25" style={{ animationDuration: '5s' }} />
              <div className="absolute inset-16 border border-slate-100 rounded-full" />
              <div className="absolute inset-28 border border-slate-100 rounded-full" />

              {/* Central Phone mock with biometric pad */}
              <div className="w-[180px] h-[360px] bg-slate-950 rounded-[32px] p-2.5 shadow-2xl border-4 border-slate-800 relative z-10 flex-shrink-0">
                <div className="w-full h-full bg-slate-900 rounded-[24px] overflow-hidden relative p-4 flex flex-col justify-between text-center select-none">
                  
                  {/* Speaker slot */}
                  <div className="w-10 h-1 bg-slate-800 rounded-full mx-auto mb-4" />

                  {/* Shield graphic */}
                  <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center">
                        <Lock className="w-6 h-6 animate-pulse" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-slate-900">
                        ✓
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">System Aktywny</h4>
                      <p className="text-[9px] text-slate-500 leading-none mt-1">Karta SafeGate™ v4.2</p>
                    </div>
                  </div>

                  {/* Bottom touch id */}
                  <div className="pb-2">
                    <Fingerprint className="w-8 h-8 text-indigo-400 mx-auto animate-pulse" />
                    <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1">Biometria aktywna</span>
                  </div>
                </div>
              </div>

              {/* Floating badges around the central phone */}
              {/* Badge 1: Logowanie biometryczne */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute top-10 left-0 bg-white border border-slate-200 shadow-sm rounded-xl p-3.5 flex items-center space-x-2.5 max-w-[190px] text-left z-20 cursor-default"
              >
                <div className="p-2 bg-indigo-50 rounded-md text-indigo-600 flex-shrink-0">
                  <Fingerprint className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-slate-800 leading-tight">Logowanie biometryczne</h5>
                  <p className="text-[8px] text-slate-400 leading-none mt-0.5">FaceID lub odciskiem palca</p>
                </div>
              </motion.div>

              {/* Badge 2: Powiadomienia */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute top-20 right-0 bg-white border border-slate-200 shadow-sm rounded-xl p-3.5 flex items-center space-x-2.5 max-w-[190px] text-left z-20 cursor-default"
              >
                <div className="p-2 bg-purple-50 rounded-md text-purple-600 flex-shrink-0">
                  <Bell className="w-4 h-4 animate-bounce" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-slate-800 leading-tight">Powiadomienia push</h5>
                  <p className="text-[8px] text-slate-400 leading-none mt-0.5">W czasie rzeczywistym</p>
                </div>
              </motion.div>

              {/* Badge 3: Szybka blokada */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-10 left-10 bg-white border border-slate-200 shadow-sm rounded-xl p-3.5 flex items-center space-x-2.5 max-w-[210px] text-left z-20 cursor-default"
              >
                <div className="p-2 bg-emerald-50 rounded-md text-emerald-600 flex-shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-slate-800 leading-tight">Blokada w aplikacji</h5>
                  <p className="text-[8px] text-slate-400 leading-none mt-0.5">Błyskawiczne zablokowanie zgubionej karty</p>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

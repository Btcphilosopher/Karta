import React, { useState, useRef } from 'react';
import { CreditCard, Check, ArrowRight, ShieldCheck, Truck, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CARD_STYLES, CardStyle } from '../types';

export default function CardCustomizer() {
  const [selectedStyle, setSelectedStyle] = useState<CardStyle>(CARD_STYLES[0]);
  const [cardHolderName, setCardHolderName] = useState('JAN KOWALSKI');
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderStep, setOrderStep] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    zip: '',
    phone: ''
  });

  // 3D Tilting Effect states
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coordinates relative to card element
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Normalize rotation angle
    const degX = (mouseY / (height / 2)) * -12; // tilt angle
    const degY = (mouseX / (width / 2)) * 12;
    
    setRotateX(degX);
    setRotateY(degY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderStep === 1) {
      setOrderStep(2);
    } else {
      setOrderStep(3);
      setTimeout(() => {
        setIsOrdering(false);
        setOrderStep(1);
        // Keep name, reset address
        setDeliveryAddress({ street: '', city: '', zip: '', phone: '' });
      }, 3000);
    }
  };

  return (
    <section className="bg-slate-900 py-24 text-white relative overflow-hidden" id="karta">
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6" id="zamow-karte">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Live Card Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Podgląd 3D na żywo</h4>
            
            {/* Interactive 3D credit card component */}
            <div 
              className="relative w-full max-w-[380px] aspect-[1.58/1] cursor-pointer"
              style={{ perspective: 1000 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div 
                ref={cardRef}
                style={{
                  rotateX: rotateX,
                  rotateY: rotateY,
                  transformStyle: 'preserve-3d'
                }}
                className={`w-full h-full rounded-xl p-6 text-white relative overflow-hidden shadow-2xl transition-all duration-100 ${selectedStyle.bgClass}`}
              >
                {/* Holographic light sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 mix-blend-overlay pointer-events-none" />
                
                {/* Micro-texture lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:10px_10px]" />

                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${selectedStyle.id === 'card-white' ? 'bg-slate-950' : 'bg-white'}`}>
                        <div className={`w-2.5 h-2.5 rotate-45 ${selectedStyle.id === 'card-white' ? 'bg-white' : 'bg-slate-950'}`}></div>
                      </div>
                      <span className={`font-display text-sm font-bold tracking-tight uppercase ${selectedStyle.textClass}`}>Karta</span>
                    </div>
                    <p className="text-[10px] opacity-75 font-semibold mt-1">Debit</p>
                  </div>
                  {/* Contactless symbol */}
                  <svg className="w-6 h-6 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h.01M8.5 8.5a5 5 0 010 7M12 5a10 10 0 010 14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Chip and Numbers */}
                <div className="mt-8 flex items-center justify-between relative z-10">
                  <div className={`w-11 h-8 rounded-lg border ${selectedStyle.chipClass}`} />
                  <p className="text-sm sm:text-base font-mono tracking-[0.18em] font-medium drop-shadow-sm">
                    •••• •••• •••• 1234
                  </p>
                </div>

                {/* Cardholder name and Visa logo */}
                <div className="mt-8 flex justify-between items-end relative z-10">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider opacity-60">Właściciel karty</p>
                    <p className="text-xs font-mono font-bold tracking-wider truncate max-w-[200px]">
                      {cardHolderName.toUpperCase() || 'JAN KOWALSKI'}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black italic tracking-wider">VISA</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* In-place input to customize card name */}
            <div className="w-full max-w-[380px] bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Twoje imię na karcie</label>
              <input 
                type="text"
                maxLength={22}
                value={cardHolderName}
                onChange={(e) => setCardHolderName(e.target.value.replace(/[^a-zA-Z\s]/g, '').toUpperCase())}
                placeholder="IMIE NAZWISKO"
                className="w-full bg-slate-950/60 border border-slate-800 text-white rounded-md px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 tracking-wider font-mono text-center uppercase"
              />
            </div>
          </div>

          {/* Right Column: Style Selectors & Ordering CTA */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3 py-1 bg-indigo-950 border border-indigo-900 rounded-full text-indigo-400 text-xs font-bold tracking-wider uppercase">Kreator Personalizacji</span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter leading-none">
                Twoja karta.<br /><span className="text-indigo-400">Twój styl.</span>
              </h2>
              <p className="text-slate-400 text-[15px] leading-relaxed max-w-xl">
                Wybierz design karty, który do Ciebie pasuje. Płać zbliżeniowo telefonem, zegarkiem lub fizyczną kartą na całym świecie bez prowizji za przewalutowanie.
              </p>
            </div>

            {/* Cards Selector Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CARD_STYLES.map((style) => {
                const isSelected = selectedStyle.id === style.id;
                return (
                  <button 
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all h-[150px] relative overflow-hidden group ${
                      isSelected 
                        ? 'bg-slate-800 border-indigo-500 shadow-md' 
                        : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-950/60'
                    }`}
                  >
                    {/* Small color indicator */}
                    <div className="flex items-center justify-between w-full">
                      <div className={`w-3.5 h-3.5 rounded-full ${
                        style.id === 'card-holo' ? 'bg-gradient-to-tr from-purple-400 to-indigo-400' :
                        style.id === 'card-dark' ? 'bg-slate-900' : 'bg-white'
                      } border border-white/20`} />
                      {isSelected && <Check className="w-4 h-4 text-indigo-400" />}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">{style.name}</h4>
                      <p className="text-[10px] text-slate-500 font-medium leading-tight">{style.colorName}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Main Info Strip */}
            <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-left">
                <span className="block text-xs font-bold text-indigo-400 uppercase tracking-wide">Bezpieczna przesyłka kurierska</span>
                <p className="text-xs text-slate-400">Wyślemy Twoją spersonalizowaną kartę w ciągu 48 godzin za darmo.</p>
              </div>
              
              <button 
                onClick={() => setIsOrdering(true)}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-6 py-3.5 rounded-md transition-all flex items-center justify-center space-x-2.5 shadow-md group flex-shrink-0"
              >
                <span>Zamów kartę</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Elegant Card Ordering Multi-Step Modal */}
      <AnimatePresence>
        {isOrdering && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOrdering(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 md:p-8 text-slate-100"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOrdering(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2 mb-6">
                <span className="font-display text-2xl font-bold tracking-tight text-white">karta</span>
                <span className="w-2 h-2 rounded-full bg-indigo-500 self-end mb-1.5" />
                <span className="text-xs bg-indigo-500/10 text-indigo-400 font-bold px-2.5 py-0.5 rounded-full ml-2">Zamówienie</span>
              </div>

              {/* Progress Bar inside ordering dialog */}
              <div className="grid grid-cols-3 gap-2 mb-8">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="space-y-1.5">
                    <div className={`h-1 rounded-full transition-all duration-300 ${step <= orderStep ? 'bg-indigo-500' : 'bg-slate-800'}`} />
                    <span className="hidden sm:block text-[9px] font-bold uppercase tracking-wider text-slate-500 text-center">
                      {step === 1 ? 'Adres' : step === 2 ? 'Metoda' : 'Potwierdzenie'}
                    </span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleOrderSubmit} className="space-y-6">
                {orderStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold">Gdzie mamy wysłać Twoją kartę?</h3>
                    <p className="text-xs text-slate-400">Podaj adres dostawy spersonalizowanej karty fizycznej.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Ulica i numer</label>
                        <input 
                          type="text"
                          required
                          value={deliveryAddress.street}
                          onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                          placeholder="ul. Marszałkowska 12"
                          className="w-full bg-slate-950 border border-slate-800 text-sm font-semibold rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Miejscowość</label>
                        <input 
                          type="text"
                          required
                          value={deliveryAddress.city}
                          onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
                          placeholder="Warszawa"
                          className="w-full bg-slate-950 border border-slate-800 text-sm font-semibold rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Kod pocztowy</label>
                        <input 
                          type="text"
                          required
                          value={deliveryAddress.zip}
                          onChange={(e) => setDeliveryAddress({ ...deliveryAddress, zip: e.target.value })}
                          placeholder="00-001"
                          className="w-full bg-slate-950 border border-slate-800 text-sm font-semibold rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Telefon kontaktowy</label>
                        <input 
                          type="tel"
                          required
                          value={deliveryAddress.phone}
                          onChange={(e) => setDeliveryAddress({ ...deliveryAddress, phone: e.target.value })}
                          placeholder="123 456 789"
                          className="w-full bg-slate-950 border border-slate-800 text-sm font-semibold rounded-md px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-md text-xs flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/10"
                    >
                      <span>Przejdź dalej</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {orderStep === 2 && (
                  <div className="space-y-5">
                    <h3 className="font-display text-lg font-bold">Wybierz formę dostawy</h3>
                    <p className="text-xs text-slate-400">Wszystkie przesyłki są darmowe w ramach pakietu startowego.</p>
                    
                    <div className="space-y-3">
                      <div className="p-4 bg-slate-950 border border-indigo-500/30 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-left">
                          <Truck className="w-5 h-5 text-indigo-400" />
                          <div>
                            <h4 className="text-xs font-bold">Kurier DHL (Ekspresowy)</h4>
                            <p className="text-[10px] text-slate-500">Dostawa do rąk własnych w 1-2 dni robocze</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-emerald-400">0 zł</span>
                      </div>

                      <div className="p-4 bg-slate-950 border border-slate-800 opacity-60 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-left">
                          <ShieldCheck className="w-5 h-5 text-slate-400" />
                          <div>
                            <h4 className="text-xs font-bold">Paczkomat InPost</h4>
                            <p className="text-[10px] text-slate-500">Odbiór o dowolnej porze (Dostępne wkrótce)</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-600">0 zł</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button 
                        type="button" 
                        onClick={() => setOrderStep(1)}
                        className="text-xs font-bold text-slate-400 hover:text-white"
                      >
                        Wstecz
                      </button>
                      <button 
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-md text-xs flex items-center space-x-2 shadow-md shadow-indigo-600/10"
                      >
                        <span>Potwierdź zamówienie</span>
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {orderStep === 3 && (
                  <div className="text-center py-8 space-y-4">
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-16 h-16 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto"
                    >
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </motion.div>
                    <h3 className="font-display text-xl font-bold">Karta zamówiona!</h3>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      Dziękujemy! Twoja spersonalizowana karta <strong>{selectedStyle.name}</strong> dla <strong>{cardHolderName}</strong> została przekazana do tłoczenia.
                    </p>
                    <div className="bg-slate-950 rounded-lg p-4 text-left text-xs max-w-sm mx-auto border border-slate-850 space-y-1.5">
                      <div className="flex justify-between"><span className="text-slate-500">Dostawa:</span> <span className="font-medium text-white">Kurier DHL</span></div>
                      <div className="flex justify-between"><span className="text-slate-500">Adres:</span> <span className="font-medium text-white">{deliveryAddress.street}, {deliveryAddress.city}</span></div>
                    </div>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

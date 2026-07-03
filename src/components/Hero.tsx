import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Plus, Send, MoreHorizontal, Apple, Settings, Check, CreditCard, Lock, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_TRANSACTIONS, Transaction } from '../types';

export default function Hero() {
  const [balance, setBalance] = useState(7540.50);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [phone2CardLocked, setPhone2CardLocked] = useState(false);
  const [showCardNumber, setShowCardNumber] = useState(false);
  const [activePhoneTab, setActivePhoneTab] = useState<'konto' | 'oszczednosci'>('konto');
  const [savingsBalance, setSavingsBalance] = useState(2450.00);

  // Modal to add money inside the phone simulation
  const [isAddingMoney, setIsAddingMoney] = useState(false);
  const [addAmount, setAddAmount] = useState('500');

  const handleAddMoneySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(addAmount);
    if (!isNaN(parsedAmount) && parsedAmount > 0) {
      if (activePhoneTab === 'konto') {
        setBalance(prev => prev + parsedAmount);
        // Add transaction
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          title: 'Wpłata własna',
          category: 'Zasilenie konta',
          time: 'Przed chwilą',
          amount: parsedAmount,
          type: 'income',
          logoType: 'salary'
        };
        setTransactions([newTx, ...transactions]);
      } else {
        setSavingsBalance(prev => prev + parsedAmount);
      }
      setIsAddingMoney(false);
    }
  };

  const handleSendMoney = () => {
    if (balance >= 50) {
      setBalance(prev => prev - 50);
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        title: 'Przelew wychodzący',
        category: 'Inne płatności',
        time: 'Przed chwilą',
        amount: -50.00,
        type: 'expense',
        logoType: 'custom'
      };
      setTransactions([newTx, ...transactions]);
    }
  };

  const getTxIcon = (logoType: string) => {
    switch (logoType) {
      case 'shopping':
        return <div className="w-9 h-9 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">B</div>;
      case 'transport':
        return <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">Bolt</div>;
      case 'salary':
        return <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">K</div>;
      case 'entertainment':
        return <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">N</div>;
      default:
        return <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">★</div>;
    }
  };

  return (
    <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 bg-white overflow-hidden border-b border-slate-200" id="konto">
      {/* Geometric visual accents and line layouts */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 -z-10" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 border-l border-slate-100 -z-10" />
      <div className="absolute -top-12 right-[20%] w-24 h-24 bg-indigo-50 rounded-full opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Hero Content */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold tracking-wider uppercase">
              v2.0 Performance Update
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-none text-slate-900">
              Finanse, które<br/>nadążają <span className="text-indigo-600">za Tobą.</span>
            </h1>

            <p className="text-lg text-slate-500 max-w-md leading-relaxed mx-auto lg:mx-0">
              Nowoczesne konto, karta, oszczędności i inwestycje w jednej aplikacji. Prosto, bez ukrytych opłat i na Twoich zasadach. Dołącz do cyfrowej rewolucji już dziś.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#zamow-karte"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-lg text-base font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center space-x-3 group text-center"
              >
                <span>Załóż konto w 5 minut</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </a>

              <a 
                href="#funkcje"
                className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-lg text-base font-bold hover:bg-slate-50 transition-all text-center flex items-center justify-center space-x-2"
              >
                <span>Dowiedz się więcej</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                <img 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120" 
                  alt="Użytkownik"
                  referrerPolicy="no-referrer"
                />
                <img 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120" 
                  alt="Użytkownik"
                  referrerPolicy="no-referrer"
                />
                <img 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120" 
                  alt="Użytkownik"
                  referrerPolicy="no-referrer"
                />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-900 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  +4k
                </div>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-sm font-semibold text-slate-800">
                  Ponad <span className="text-indigo-600 font-bold">250 000 Polaków</span>
                </p>
                <p className="text-xs text-slate-500">zaufało nam w kwestii zarządzania swoimi finansami.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Simulated Interactive Phones */}
          <div className="lg:col-span-6 flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-4 relative px-4">
            
            {/* Phone 1: Dashboard */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-[310px] h-[620px] bg-slate-950 rounded-[48px] p-3 shadow-2xl border-4 border-slate-800 flex-shrink-0"
              style={{ perspective: 1000 }}
              id="phone-dashboard-mockup"
            >
              {/* iPhone Notch/Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-950 rounded-full z-30 flex items-center justify-between px-2">
                <div className="w-2 h-2 rounded-full bg-slate-900" />
                <div className="w-10 h-1.5 bg-slate-900 rounded-full" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
              </div>

              {/* iPhone Speaker & Camera */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-1 bg-slate-800 rounded-full z-30" />

              {/* Phone Screen Container */}
              <div className="w-full h-full bg-white rounded-[40px] overflow-hidden relative pt-8 pb-3 px-4 flex flex-col select-none border border-slate-200">
                
                {/* Phone Status bar */}
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-900 px-1 mb-2">
                  <span>9:41</span>
                  <div className="flex items-center space-x-1">
                    <span>5G</span>
                    <div className="w-5 h-2.5 border border-slate-900 rounded-sm p-0.5 flex items-center"><div className="w-full h-full bg-slate-900 rounded-2xs" /></div>
                  </div>
                </div>

                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Cześć,</p>
                    <h4 className="text-base font-bold text-slate-800 flex items-center">Kasia <span className="ml-1">👋</span></h4>
                  </div>
                  <img 
                    className="w-8 h-8 rounded-full object-cover border border-slate-100"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120"
                    alt="Kasia"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Phone Tabs */}
                <div className="grid grid-cols-2 bg-slate-100 rounded-xl p-1 mb-4 text-xs font-bold text-slate-600">
                  <button 
                    onClick={() => setActivePhoneTab('konto')}
                    className={`py-1.5 rounded-lg transition-all ${activePhoneTab === 'konto' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900'}`}
                  >
                    Konto
                  </button>
                  <button 
                    onClick={() => setActivePhoneTab('oszczednosci')}
                    className={`py-1.5 rounded-lg transition-all ${activePhoneTab === 'oszczednosci' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900'}`}
                  >
                    Oszczędności
                  </button>
                </div>

                {/* Balance & Quick Actions inside simulated screen */}
                <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-4 mb-4 shadow-md shadow-indigo-950/10 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl" />
                  <p className="text-[11px] text-indigo-200 uppercase tracking-wider font-bold mb-1">Dostępne środki</p>
                  
                  <motion.h3 
                    key={activePhoneTab === 'konto' ? balance : savingsBalance}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-extrabold tracking-tight mb-3"
                  >
                    {activePhoneTab === 'konto' 
                      ? `${balance.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`
                      : `${savingsBalance.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł`
                    }
                  </motion.h3>

                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setIsAddingMoney(true)}
                      className="bg-white/10 hover:bg-white/15 text-white py-2 px-1 rounded-xl text-[10px] font-bold flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Dodaj wpłatę</span>
                    </button>
                    <button 
                      onClick={handleSendMoney}
                      disabled={balance < 50}
                      className={`py-2 px-1 rounded-xl text-[10px] font-bold flex items-center justify-center space-x-1.5 transition-colors ${
                        balance >= 50 && activePhoneTab === 'konto'
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                          : 'bg-white/5 text-white/30 cursor-not-allowed'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Wyślij 50 zł</span>
                    </button>
                  </div>
                </div>

                {/* Simulated Screen Transaction List */}
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-800">Ostatnie transakcje</span>
                    <button className="text-[10px] font-bold text-indigo-600 hover:underline">Zobacz wszystkie</button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5 no-scrollbar">
                    {transactions.map((tx) => (
                      <motion.div 
                        key={tx.id}
                        layoutId={tx.id}
                        onClick={() => setSelectedTx(tx)}
                        className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors border border-slate-50/50"
                      >
                        <div className="flex items-center space-x-2.5">
                          {getTxIcon(tx.logoType)}
                          <div className="text-left">
                            <h5 className="text-[11px] font-bold text-slate-900 leading-tight">{tx.title}</h5>
                            <p className="text-[9px] text-slate-400 leading-none">{tx.time}</p>
                          </div>
                        </div>
                        <span className={`text-[11px] font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-800'}`}>
                          {tx.type === 'income' ? '+' : ''}{tx.amount.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} zł
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Custom Add Money Inner Screen Sheet */}
                <AnimatePresence>
                  {isAddingMoney && (
                    <motion.div 
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      className="absolute inset-x-0 bottom-0 bg-white border-t border-slate-100 rounded-t-3xl shadow-2xl p-4 z-20"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-800">Zasil konto {activePhoneTab === 'konto' ? 'główne' : 'skarbonki'}</span>
                        <button onClick={() => setIsAddingMoney(false)} className="text-[10px] text-slate-400 font-bold hover:text-slate-600">Zamknij</button>
                      </div>
                      <form onSubmit={handleAddMoneySubmit} className="space-y-3">
                        <div className="relative">
                          <input 
                            type="number"
                            value={addAmount}
                            onChange={(e) => setAddAmount(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 text-slate-800 font-bold text-sm text-center"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">PLN</span>
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl text-[11px] transition-colors">
                          Wpłać środki
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Custom Transaction Details Inner Sheet */}
                <AnimatePresence>
                  {selectedTx && (
                    <motion.div 
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      className="absolute inset-x-0 bottom-0 bg-white border-t border-slate-100 rounded-t-3xl shadow-2xl p-4 z-20 text-center"
                    >
                      <div className="w-8 h-1 bg-slate-200 rounded-full mx-auto mb-2" />
                      <div className="flex items-center justify-center mb-2">
                        {getTxIcon(selectedTx.logoType)}
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900">{selectedTx.title}</h4>
                      <p className="text-[10px] text-slate-400 mb-2">{selectedTx.category}</p>
                      
                      <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-1.5 text-left text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Status</span>
                          <span className="text-emerald-600 font-bold flex items-center"><Check className="w-3.5 h-3.5 mr-0.5" /> Rozliczona</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Data i godzina</span>
                          <span className="text-slate-700 font-medium">{selectedTx.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Kwota oryginalna</span>
                          <span className="text-slate-900 font-bold">{selectedTx.amount} zł</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setSelectedTx(null)}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-xl text-[11px] transition-colors"
                      >
                        Zamknij
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simulated Screen Bottom Navigation */}
                <div className="border-t border-slate-100 pt-2 grid grid-cols-5 text-center text-[8px] font-bold text-slate-400">
                  <div className="text-indigo-600">
                    <span className="block h-1 w-1 bg-indigo-600 rounded-full mx-auto mb-1" />
                    Pulpit
                  </div>
                  <div className="hover:text-slate-800 cursor-pointer">Płatności</div>
                  <div className="hover:text-slate-800 cursor-pointer">Finanse</div>
                  <div className="hover:text-slate-800 cursor-pointer">Karta</div>
                  <div className="hover:text-slate-800 cursor-pointer">Profil</div>
                </div>

              </div>
            </motion.div>

            {/* Phone 2: Card Management */}
            <motion.div 
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-[310px] h-[620px] bg-slate-950 rounded-[48px] p-3 shadow-2xl border-4 border-slate-800 md:-mt-10 flex-shrink-0"
              style={{ perspective: 1000 }}
              id="phone-card-mockup"
            >
              {/* iPhone Notch/Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-950 rounded-full z-30 flex items-center justify-between px-2">
                <div className="w-2 h-2 rounded-full bg-slate-900" />
                <div className="w-10 h-1.5 bg-slate-900 rounded-full" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
              </div>

              {/* iPhone Speaker & Camera */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-1 bg-slate-800 rounded-full z-30" />

              {/* Phone Screen Container */}
              <div className="w-full h-full bg-white rounded-[40px] overflow-hidden relative pt-8 pb-3 px-4 flex flex-col select-none border border-slate-200">
                
                {/* Phone Status bar */}
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-900 px-1 mb-2">
                  <span>9:41</span>
                  <div className="flex items-center space-x-1">
                    <span>5G</span>
                    <div className="w-5 h-2.5 border border-slate-900 rounded-sm p-0.5 flex items-center"><div className="w-full h-full bg-slate-900 rounded-2xs" /></div>
                  </div>
                </div>

                {/* Card Screen Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400">‹ Powrót</span>
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Moja Karta</h4>
                  <span className="w-5" />
                </div>

                {/* Simulated holographic Card inside Phone */}
                <div className={`w-full aspect-[1.58/1] rounded-2xl p-4 text-white relative overflow-hidden shadow-md transition-all duration-500 ${
                  phone2CardLocked 
                    ? 'bg-gradient-to-r from-slate-400 to-slate-500 opacity-60 grayscale' 
                    : 'bg-gradient-to-tr from-purple-600 via-indigo-600 to-indigo-800'
                }`}>
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-3xs" />
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <p className="text-[10px] font-bold tracking-widest opacity-80 uppercase">karta.</p>
                      <p className="text-[8px] opacity-60">Debit</p>
                    </div>
                    {/* Simulated contactless payment icon */}
                    <svg className="w-4 h-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>

                  {/* Card Number & Chip */}
                  <div className="mt-4 flex items-center justify-between relative z-10">
                    <div className="w-7 h-5 bg-amber-200/80 rounded border border-amber-300" />
                    <p className="text-xs font-mono tracking-widest">
                      {showCardNumber ? '4253 8790 1234 5678' : '•••• •••• •••• 1234'}
                    </p>
                  </div>

                  {/* Cardholder name and Visa logo */}
                  <div className="mt-3 flex justify-between items-end relative z-10">
                    <div>
                      <p className="text-[8px] opacity-60 uppercase">Właściciel</p>
                      <p className="text-[9px] font-bold tracking-wider">Katarzyna Kowalska</p>
                    </div>
                    <span className="text-xs font-extrabold italic text-white/90">VISA</span>
                  </div>

                  {phone2CardLocked && (
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-3xs flex items-center justify-center">
                      <div className="bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center space-x-1 border border-slate-700">
                        <Lock className="w-3 h-3" />
                        <span>Karta zablokowana</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Add to Apple Wallet button */}
                <button className="mt-4 w-full bg-black hover:bg-slate-900 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 shadow-sm transition-all">
                  <Apple className="w-4 h-4 fill-white" />
                  <span>Dodaj do Apple Pay</span>
                </button>

                {/* Card Settings Options */}
                <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto no-scrollbar">
                  <div 
                    onClick={() => setPhone2CardLocked(!phone2CardLocked)}
                    className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors border border-slate-100"
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <Lock className="w-4 h-4 text-indigo-600" />
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-800">Zablokuj kartę</h5>
                        <p className="text-[9px] text-slate-400">Tymczasowo wstrzymaj płatności</p>
                      </div>
                    </div>
                    <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${phone2CardLocked ? 'bg-red-500' : 'bg-slate-200'}`}>
                      <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform ${phone2CardLocked ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                  </div>

                  <div 
                    onClick={() => setShowCardNumber(!showCardNumber)}
                    className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors border border-slate-100"
                  >
                    <div className="flex items-center space-x-3 text-left">
                      {showCardNumber ? <EyeOff className="w-4 h-4 text-indigo-600" /> : <Eye className="w-4 h-4 text-indigo-600" />}
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-800">Dane karty</h5>
                        <p className="text-[9px] text-slate-400">Pokaż pełny numer i CVV</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-slate-400">{showCardNumber ? 'Ukryj' : 'Pokaż'}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors border border-slate-100">
                    <div className="flex items-center space-x-3 text-left">
                      <Settings className="w-4 h-4 text-indigo-600" />
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-800">Zarządzaj limitami</h5>
                        <p className="text-[9px] text-slate-400">Dzienny limit zakupów i bankomatów</p>
                      </div>
                    </div>
                    <span className="text-slate-300">›</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors border border-slate-100">
                    <div className="flex items-center space-x-3 text-left">
                      <CreditCard className="w-4 h-4 text-indigo-600" />
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-800">Zmień PIN</h5>
                        <p className="text-[9px] text-slate-400">Zmień kod autoryzacji transakcji</p>
                      </div>
                    </div>
                    <span className="text-slate-300">›</span>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}

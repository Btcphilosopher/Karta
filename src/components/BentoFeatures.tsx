import { useState, useEffect } from 'react';
import { Smartphone, PiggyBank, BarChart3, Coins, ArrowUpRight, Timer, RefreshCw, Plus, Minus, Info, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ActiveSection = 'none' | 'platnosci' | 'oszczednosci' | 'inwestycje' | 'kredyty';

export default function BentoFeatures() {
  const [activeTab, setActiveTab] = useState<ActiveSection>('none');

  // BLIK State
  const [blikCode, setBlikCode] = useState('482 195');
  const [blikTimer, setBlikTimer] = useState(120);
  const [isGeneratingBlik, setIsGeneratingBlik] = useState(false);

  // Savings Calculator State
  const [savingsGoalName, setSavingsGoalName] = useState('Nowy MacBook Pro');
  const [savingsGoalAmount, setSavingsGoalAmount] = useState(8000);
  const [monthlyContribution, setMonthlyContribution] = useState(400);

  // Investments State
  const [selectedAsset, setSelectedAsset] = useState<'Karta Gold' | 'Global Tech' | 'Crypto Core' | 'SP500'>('Karta Gold');
  const [chartPath, setChartPath] = useState('');

  // Credit Calculator State
  const [loanAmount, setLoanAmount] = useState(15000);
  const [loanPeriod, setLoanPeriod] = useState(12);

  // Generate BLIK Code logic
  const generateBlik = () => {
    setIsGeneratingBlik(true);
    setTimeout(() => {
      const code1 = Math.floor(100 + Math.random() * 900);
      const code2 = Math.floor(100 + Math.random() * 900);
      setBlikCode(`${code1} ${code2}`);
      setBlikTimer(120);
      setIsGeneratingBlik(false);
    }, 600);
  };

  // BLIK timer countdown
  useEffect(() => {
    if (activeTab === 'platnosci' && blikTimer > 0) {
      const timer = setTimeout(() => setBlikTimer(blikTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else if (blikTimer === 0) {
      generateBlik();
    }
  }, [blikTimer, activeTab]);

  // Investments Chart Generator (Generates pretty custom SVG paths)
  useEffect(() => {
    const assetPaths: Record<string, string> = {
      'Karta Gold': 'M 0 80 Q 25 70, 50 75 T 100 60 T 150 45 T 200 50 T 250 30 T 300 15 T 350 25 T 400 10',
      'Global Tech': 'M 0 90 Q 25 85, 50 65 T 100 70 T 150 50 T 200 40 T 250 45 T 300 20 T 350 15 T 400 5',
      'Crypto Core': 'M 0 95 Q 25 50, 50 80 T 100 40 T 150 65 T 200 30 T 250 75 T 300 20 T 350 35 T 400 2',
      'SP500': 'M 0 75 Q 25 72, 50 70 T 100 62 T 150 58 T 200 50 T 250 45 T 300 38 T 350 32 T 400 25'
    };
    setChartPath(assetPaths[selectedAsset]);
  }, [selectedAsset]);

  // Calculations for Savings Calculator
  const monthsToGoal = Math.ceil(savingsGoalAmount / monthlyContribution);
  const savingsProgress = Math.min((monthlyContribution / savingsGoalAmount) * 100, 100);

  // Calculations for Credit Calculator (Simple APR 6.5%)
  const annualRate = 0.065;
  const monthlyRate = annualRate / 12;
  const monthlyInstallment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanPeriod));
  const totalRepayment = monthlyInstallment * loanPeriod;

  const bentoCards = [
    {
      id: 'platnosci' as const,
      icon: <Smartphone className="w-6 h-6 text-indigo-600" />,
      bgIconClass: 'bg-indigo-50 border-indigo-100',
      title: 'Płatności',
      desc: 'BLIK, przelewy, płatności mobilne i zagraniczne bez komplikacji.',
      hoverBg: 'hover:border-indigo-200 hover:shadow-indigo-500/5',
      actionText: 'Generuj kod BLIK'
    },
    {
      id: 'oszczednosci' as const,
      icon: <PiggyBank className="w-6 h-6 text-emerald-600" />,
      bgIconClass: 'bg-emerald-50 border-emerald-100',
      title: 'Oszczędności',
      desc: 'Odkładaj na swoje cele zautomatyzuj oszczędzanie i patrz jak rosną.',
      hoverBg: 'hover:border-emerald-200 hover:shadow-emerald-500/5',
      actionText: 'Skonfiguruj skarbonkę'
    },
    {
      id: 'inwestycje' as const,
      icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
      bgIconClass: 'bg-blue-50 border-blue-100',
      title: 'Inwestycje',
      desc: 'Inwestuj już od 10 zł. Prosto, bezpiecznie i bez prowizji.',
      hoverBg: 'hover:border-blue-200 hover:shadow-blue-500/5',
      actionText: 'Zobacz wyniki funduszy'
    },
    {
      id: 'kredyty' as const,
      icon: <Coins className="w-6 h-6 text-amber-600" />,
      bgIconClass: 'bg-amber-50 border-amber-100',
      title: 'Kredyty',
      desc: 'Elastyczne kredyty dopasowane do Ciebie. Decyzja nawet w kilka minut.',
      hoverBg: 'hover:border-amber-200 hover:shadow-amber-500/5',
      actionText: 'Oblicz ratę kredytu'
    }
  ];

  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden" id="oszczednosci">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-10 right-0 w-80 h-80 bg-indigo-100/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left mb-16 space-y-4">
          <div className="inline-flex items-center px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold tracking-wider uppercase">
            Ekosystem usług
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter leading-none text-slate-900">
            Jedna aplikacja.<br />
            <span className="text-indigo-600">Wiele możliwości.</span>
          </h2>
          <p className="text-slate-500 text-[15px] leading-relaxed max-w-md">
            Zarządzaj pieniędzmi tak, jak lubisz. Wszystko w jednym miejscu. Kliknij wybraną funkcję poniżej, aby przetestować ją w czasie rzeczywistym!
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {bentoCards.map((card) => {
            const isSelected = activeTab === card.id;
            return (
              <motion.div 
                key={card.id}
                onClick={() => setActiveTab(activeTab === card.id ? 'none' : card.id)}
                layoutId={`bento-${card.id}`}
                className={`cursor-pointer rounded-xl p-6 bg-white border transition-all flex flex-col justify-between relative group overflow-hidden ${
                  isSelected 
                    ? 'border-indigo-600 ring-2 ring-indigo-600/10 shadow-lg shadow-indigo-600/5' 
                    : `border-slate-200 shadow-sm ${card.hoverBg}`
                }`}
              >
                {/* Background accent */}
                <div className={`absolute -right-4 -bottom-4 w-16 h-16 rounded-full opacity-0 group-hover:opacity-10 transition-opacity blur-lg ${
                  card.id === 'platnosci' ? 'bg-indigo-500' :
                  card.id === 'oszczednosci' ? 'bg-emerald-500' :
                  card.id === 'inwestycje' ? 'bg-blue-500' : 'bg-amber-500'
                }`} />

                <div>
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-5 shadow-xs ${card.bgIconClass}`}>
                    {card.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-800 mb-2">{card.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">{card.desc}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    isSelected ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-600'
                  }`}>
                    {isSelected ? 'Ukryj panel' : card.actionText}
                  </span>
                  <ArrowUpRight className={`w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-all ${
                    isSelected ? 'rotate-45 text-indigo-600' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  }`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Drawers Container */}
        <AnimatePresence mode="wait">
          {activeTab !== 'none' && (
            <motion.div 
              id="bento-interactive-panel"
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 md:p-8 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 z-10">
                <button 
                  onClick={() => setActiveTab('none')}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-md border border-slate-200 transition-colors text-xs font-bold"
                >
                  Zamknij panel ✕
                </button>
              </div>

              {/* DRAWERS: PLATNOSCI (BLIK) */}
              {activeTab === 'platnosci' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="blik-simulator-tab">
                  <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-lg border border-slate-200 text-center">
                    <div className="flex items-center space-x-1.5 mb-4">
                      <span className="font-display font-extrabold text-indigo-600 text-lg uppercase tracking-widest">blik</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm py-5 px-8 mb-4 w-full max-w-[240px]">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1">Twój kod BLIK</p>
                      <motion.h3 
                        key={blikCode}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-2xl font-mono font-bold tracking-[0.2em] text-slate-800"
                      >
                        {blikCode}
                      </motion.h3>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 mb-4">
                      <Timer className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Kod wygasa za: <span className="text-slate-800 font-mono font-extrabold">{blikTimer}s</span></span>
                    </div>

                    <button 
                      onClick={generateBlik}
                      disabled={isGeneratingBlik}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold text-xs py-2.5 px-6 rounded-md shadow-sm flex items-center space-x-2 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingBlik ? 'animate-spin' : ''}`} />
                      <span>{isGeneratingBlik ? 'Generowanie...' : 'Generuj nowy kod'}</span>
                    </button>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <h4 className="font-display text-xl font-bold text-slate-900">Szybkie płatności mobilne BLIK</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Wypłacaj pieniądze z bankomatu, plać w sklepach stacjonarnych oraz internetowych bez wpisywania haseł i podawania danych karty. Wystarczy wpisać 6-cyfrowy kod BLIK z aplikacji i zatwierdzić transakcję na telefonie.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="block text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">0 zł prowizji</span>
                        <p className="text-xs text-slate-500">Wypłaty ze wszystkich bankomatów w Polsce.</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="block text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Przelewy na telefon</span>
                        <p className="text-xs text-slate-500">Przesyłaj pieniądze znajomym natychmiastowo, zupełnie bezpłatnie.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* DRAWERS: OSZCZEDNOSCI (SAVINGS CALCULATOR) */}
              {activeTab === 'oszczednosci' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="savings-calculator-tab">
                  <div className="md:col-span-6 space-y-6">
                    <h4 className="font-display text-xl font-bold text-slate-900">Symulator Twoich Oszczędności</h4>
                    
                    {/* Goal Name Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Nazwa celu</label>
                      <input 
                        type="text"
                        value={savingsGoalName}
                        onChange={(e) => setSavingsGoalName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/10 text-sm text-slate-800 font-semibold"
                      />
                    </div>

                    {/* Target Amount Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="uppercase tracking-wide">Kwota docelowa</span>
                        <span className="text-indigo-600 font-mono text-sm">{savingsGoalAmount.toLocaleString('pl-PL')} zł</span>
                      </div>
                      <input 
                        type="range"
                        min={1000}
                        max={50000}
                        step={500}
                        value={savingsGoalAmount}
                        onChange={(e) => setSavingsGoalAmount(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    {/* Monthly Contribution Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="uppercase tracking-wide">Miesięczna kwota odkładania</span>
                        <span className="text-emerald-600 font-mono text-sm">{monthlyContribution.toLocaleString('pl-PL')} zł</span>
                      </div>
                      <input 
                        type="range"
                        min={100}
                        max={5000}
                        step={100}
                        value={monthlyContribution}
                        onChange={(e) => setMonthlyContribution(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-6 bg-slate-50 rounded-lg border border-slate-200 p-6 flex flex-col justify-between h-full min-h-[280px]">
                    <div className="text-center md:text-left space-y-4">
                      <div className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        <span>Szybkie oszczędzanie</span>
                      </div>
                      <h5 className="font-display text-lg font-bold text-slate-800">Cel: {savingsGoalName || 'Skarbonka'}</h5>
                      
                      {/* Results display */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Czas do celu</p>
                          <p className="text-2xl font-extrabold text-slate-800 font-mono">{monthsToGoal} <span className="text-xs font-bold text-slate-500">mies.</span></p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Miesięczny postęp</p>
                          <p className="text-2xl font-extrabold text-emerald-600 font-mono">{savingsProgress.toFixed(1)}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar illustration */}
                    <div className="mt-6 space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold text-slate-400">
                        <span>Zaczynamy</span>
                        <span>{savingsGoalAmount.toLocaleString('pl-PL')} zł</span>
                      </div>
                      <div className="w-full h-3 bg-slate-200 rounded-md overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-md transition-all duration-300" 
                          style={{ width: `${Math.min((monthsToGoal > 12 ? 100 / monthsToGoal : savingsProgress * 1.5), 100)}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium text-center italic">Przybliżona symulacja oszczędzania z oprocentowaniem 6.5% na Karcie Oszczędnościowej</p>
                    </div>
                  </div>
                </div>
              )}

              {/* DRAWERS: INWESTYCJE (MARKET TICKER & SPARKLINE) */}
              {activeTab === 'inwestycje' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="investment-fund-tab">
                  <div className="md:col-span-5 space-y-4">
                    <h4 className="font-display text-xl font-bold text-slate-900">Inwestuj w gotowe fundusze</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Wybierz jeden z gotowych portfeli dopasowanych do Twojego profilu ryzyka. Możesz inwestować automatycznie już od 10 zł. Bez prowizji na start.
                    </p>

                    <div className="space-y-2.5">
                      {[
                        { name: 'Karta Gold', label: 'Zrównoważony (Złoto i Obligacje)', return: '+6.8% rocznie' },
                        { name: 'Global Tech', label: 'Wzrostowy (Giełda Tech)', return: '+18.4% rocznie' },
                        { name: 'Crypto Core', label: 'Agresywny (Główne krypto)', return: '+42.1% rocznie' },
                        { name: 'SP500', label: 'Spokojny (Amerykański S&P 500)', return: '+10.2% rocznie' }
                      ].map((asset) => (
                        <button 
                          key={asset.name}
                          onClick={() => setSelectedAsset(asset.name as any)}
                          className={`w-full text-left p-3 rounded-md border text-xs font-semibold flex items-center justify-between transition-all ${
                            selectedAsset === asset.name 
                              ? 'bg-blue-50 border-blue-200 text-blue-900' 
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <div className="text-left">
                            <span className="block font-bold">{asset.name}</span>
                            <span className="text-[10px] font-medium text-slate-400">{asset.label}</span>
                          </div>
                          <span className="text-emerald-600 font-bold font-mono bg-emerald-50 px-2 py-0.5 rounded-full">{asset.return}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sparkline chart visual */}
                  <div className="md:col-span-7 bg-slate-900 rounded-xl p-6 text-white flex flex-col justify-between min-h-[300px] border border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Live Fund Performance</span>
                        <h5 className="font-display text-lg font-bold">{selectedAsset} Portfolio</h5>
                      </div>
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-500/10">Aktywny</span>
                    </div>

                    {/* Animated SVG Sparkline */}
                    <div className="h-40 flex items-end justify-center relative my-4">
                      {/* Grid Lines */}
                      <div className="absolute inset-x-0 top-0 h-px bg-white/5" />
                      <div className="absolute inset-x-0 top-1/3 h-px bg-white/5" />
                      <div className="absolute inset-x-0 top-2/3 h-px bg-white/5" />
                      
                      <svg className="w-full h-full text-emerald-400" viewBox="0 0 400 100" fill="none" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <motion.path 
                          key={selectedAsset}
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          d={chartPath}
                          stroke="currentColor" 
                          strokeWidth="3" 
                          strokeLinecap="round" 
                        />
                        {/* Area Fill */}
                        <path 
                          d={`${chartPath} L 400 100 L 0 100 Z`}
                          fill="url(#gradient-area)" 
                        />
                      </svg>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[11px] text-slate-400">
                      <span>Inwestycje wiążą się z ryzykiem utraty kapitału. KNF nr licencji: IP-3829.</span>
                      <a href="#prospekt" className="text-blue-400 hover:underline font-bold">Prospekt funduszu PDF</a>
                    </div>
                  </div>
                </div>
              )}

              {/* DRAWERS: KREDYTY (LOAN CALCULATOR) */}
              {activeTab === 'kredyty' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="loan-calculator-tab">
                  <div className="md:col-span-6 space-y-6">
                    <h4 className="font-display text-xl font-bold text-slate-900">Szybka decyzja kredytowa w 5 minut</h4>
                    
                    {/* Loan Amount Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="uppercase tracking-wide">Kwota kredytu</span>
                        <span className="text-amber-600 font-mono text-sm">{loanAmount.toLocaleString('pl-PL')} zł</span>
                      </div>
                      <input 
                        type="range"
                        min={1000}
                        max={50000}
                        step={1000}
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-600"
                      />
                    </div>

                    {/* Period Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="uppercase tracking-wide">Okres spłaty</span>
                        <span className="text-indigo-600 font-mono text-sm">{loanPeriod} miesięcy</span>
                      </div>
                      <input 
                        type="range"
                        min={3}
                        max={36}
                        step={3}
                        value={loanPeriod}
                        onChange={(e) => setLoanPeriod(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>

                    <div className="flex items-start space-x-2 bg-amber-50 text-amber-800 p-3.5 rounded-lg border border-amber-200">
                      <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed">
                        RRSO (Rzeczywista Roczna Stopa Oprocentowania) wynosi jedynie 6.70%. Kredyt gotówkowy bez zbędnych zaświadczeń i ukrytych prowizji przygotowawczych.
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-6 bg-slate-50 rounded-lg border border-slate-200 p-6 flex flex-col justify-between h-full min-h-[280px]">
                    <div className="text-center md:text-left space-y-4">
                      <div className="inline-flex items-center space-x-1 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        <span>Jasne warunki</span>
                      </div>
                      <h5 className="font-display text-lg font-bold text-slate-800">Twój harmonogram spłat</h5>
                      
                      {/* Results display */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Miesięczna rata</p>
                          <p className="text-xl font-extrabold text-amber-600 font-mono">{monthlyInstallment.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} <span className="text-xs font-bold text-slate-500">zł</span></p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Całkowita spłata</p>
                          <p className="text-xl font-extrabold text-slate-800 font-mono">{totalRepayment.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} <span className="text-xs font-bold text-slate-500">zł</span></p>
                        </div>
                      </div>
                    </div>

                    <button className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-md text-xs transition-colors flex items-center justify-center space-x-2">
                      <span>Złóż wniosek o kredyt</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

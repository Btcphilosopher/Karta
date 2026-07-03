import { ArrowUp, ShieldCheck, Mail, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function DownloadFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-12 relative overflow-hidden border-t border-slate-900" id="cennik">
      {/* Visual background gradient glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* DOWNLOAD SECTION BANNER */}
        <div className="bg-gradient-to-tr from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 rounded-xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left relative overflow-hidden shadow-2xl">
          <div className="space-y-4 max-w-xl z-10">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Dołącz do tysięcy Polaków, którzy już korzystają z nowoczesnej bankowości.
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm font-medium">
              Pobierz aplikację na swój telefon z systemem iOS, Android lub HarmonyOS i ciesz się pełną kontrolą nad swoimi finansami już teraz.
            </p>
          </div>

          {/* Download App Store, Google Play, AppGallery Styled Buttons */}
          <div className="flex flex-wrap justify-center gap-4 z-10">
            {/* App Store */}
            <a 
              href="#app-store"
              className="bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white px-5 py-3 rounded-md flex items-center space-x-3 transition-all cursor-pointer shadow-lg w-[160px] text-left"
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94.12 1.05 1.15 2.05 2.81 1.67z" />
              </svg>
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold leading-none">Pobierz w</span>
                <span className="text-xs font-bold leading-none">App Store</span>
              </div>
            </a>

            {/* Google Play */}
            <a 
              href="#google-play"
              className="bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white px-5 py-3 rounded-md flex items-center space-x-3 transition-all cursor-pointer shadow-lg w-[160px] text-left"
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M3 5.25v13.5c0 .83.67 1.5 1.5 1.5H19.5c.83 0 1.5-.67 1.5-1.5V5.25c0-.83-.67-1.5-1.5-1.5H4.5c-.83 0-1.5.67-1.5 1.5zm11.25 4.5l-4.5-4.5 1.06-1.06L15.31 8.7l-1.06 1.05zm1.5 4.5l-4.5 4.5-1.06-1.06 4.5-4.5 1.06 1.06z" />
              </svg>
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold leading-none">POBIERZ Z</span>
                <span className="text-xs font-bold leading-none">Google Play</span>
              </div>
            </a>

            {/* AppGallery */}
            <a 
              href="#app-gallery"
              className="bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white px-5 py-3 rounded-md flex items-center space-x-3 transition-all cursor-pointer shadow-lg w-[160px] text-left"
            >
              <svg className="w-5 h-5 fill-red-500" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" />
              </svg>
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold leading-none">ODKRYWAJ W</span>
                <span className="text-xs font-bold leading-none">AppGallery</span>
              </div>
            </a>
          </div>
        </div>

        {/* MULTI-COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 md:gap-12 pb-16 border-b border-slate-900">
          
          {/* Logo & Info column */}
          <div className="col-span-2 lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-1.5">
              <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-slate-950 rotate-45"></div>
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white uppercase">Karta</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Nowoczesna, w pełni cyfrowa platforma bankowa. Karta sp. z o.o. z siedzibą w Warszawie jest licencjonowaną krajową instytucją płatniczą pod nadzorem KNF.
            </p>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-slate-600" />
                <span>kontakt@karta.pl</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-slate-600" />
                <span>+48 22 123 45 67 (pn-pt 8-18)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-slate-600" />
                <span>ul. Marszałkowska 100, 00-016 Warszawa</span>
              </div>
            </div>
          </div>

          {/* Column 2: Produkty */}
          <div className="col-span-1 lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Produkty</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#konto" className="hover:text-white transition-colors">Konto osobiste</a></li>
              <li><a href="#karta" className="hover:text-white transition-colors">Karty wielowalutowe</a></li>
              <li><a href="#oszczednosci" className="hover:text-white transition-colors">Konta oszczędnościowe</a></li>
              <li><a href="#inwestycje" className="hover:text-white transition-colors">Portfele inwestycyjne</a></li>
              <li><a href="#kredyty" className="hover:text-white transition-colors">Kredyty ratalne</a></li>
              <li><a href="#biznes" className="hover:text-white transition-colors">Konto dla firm</a></li>
            </ul>
          </div>

          {/* Column 3: Bezpieczeństwo i regulacje */}
          <div className="col-span-1 lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Bezpieczeństwo i regulacje</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#knf" className="hover:text-white transition-colors flex items-center">Nadzór KNF <ExternalLink className="w-3 h-3 ml-1 text-slate-600" /></a></li>
              <li><a href="#bfg" className="hover:text-white transition-colors flex items-center">Gwarancje BFG <ExternalLink className="w-3 h-3 ml-1 text-slate-600" /></a></li>
              <li><a href="#regulamin" className="hover:text-white transition-colors">Regulamin świadczenia usług</a></li>
              <li><a href="#prywatnosc" className="hover:text-white transition-colors">Polityka prywatności i cookies</a></li>
              <li><a href="#oplaty" className="hover:text-white transition-colors">Tabela Opłat i Prowizji PDF</a></li>
            </ul>
          </div>

          {/* Column 4: Pomoc i narzędzia */}
          <div className="col-span-1 lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Pomoc i narzędzia</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#faq" className="hover:text-white transition-colors">Centrum Pomocy (FAQ)</a></li>
              <li><a href="#zablokuj" className="hover:text-white transition-colors">Jak zablokować kartę</a></li>
              <li><a href="#reklamacje" className="hover:text-white transition-colors">Zgłoszenia reklamacyjne</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Napisz do doradcy</a></li>
              <li><a href="#api" className="hover:text-white transition-colors">Open Banking API (PSD2)</a></li>
            </ul>
          </div>

        </div>

        {/* BANKING LEGAL DISCLAIMER FOOTNOTES */}
        <div className="pt-8 text-[10px] text-slate-600 leading-relaxed text-left space-y-3">
          <div className="flex items-center space-x-1 text-slate-500 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
            <span>Licencjonowany Nadzór Bankowy w Polsce</span>
          </div>
          <p>
            Karta Spółka z o.o. z siedzibą w Warszawie przy ul. Marszałkowskiej 100, wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego prowadzonego przez Sąd Rejonowy dla m.st. Warszawy, XII Wydział Gospodarczy KRS pod numerem KRS 0000881928, NIP 5252873910, REGON 389201938. Karta sp. z o.o. działa jako Krajowa Instytucja Płatnicza na podstawie zezwolenia Komisji Nadzoru Finansowego (KNF) o numerze IP-392/2021 wpisana do rejestru usług płatniczych.
          </p>
          <p>
            Środki zgromadzone na Kontach Oszczędnościowych i Kontach Osobistych Karta są deponowane w bankach partnerskich i są w pełni objęte gwarancjami Bankowego Funduszu Gwarancyjnego (BFG) do kwoty równowartości 100 000 EUR w 100% dla jednego deponenta. Usługi inwestycyjne oferowane są za pośrednictwem Karta Brokerage S.A. na podstawie licencji KNF. Inwestowanie w fundusze i instrumenty finansowe wiąże się z ryzykiem rynkowym oraz możliwością utraty części lub całości kapitału. Stopa zwrotu z przeszłości nie gwarantuje zysków w przyszłości.
          </p>
        </div>

        {/* BOTTOM ROW: Copyright & Back to top */}
        <div className="pt-8 mt-8 border-t border-slate-900/40 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600">
          <div className="flex items-center space-x-1.5 mb-4 sm:mb-0">
            <span>© {new Date().getFullYear()} Karta sp. z o.o. Wszystkie prawa zastrzeżone.</span>
          </div>

          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-slate-500 hover:text-white transition-all py-1.5 px-3 rounded-lg hover:bg-slate-900"
          >
            <span>Wróć na górę</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}

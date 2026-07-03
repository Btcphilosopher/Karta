import React from 'react';
import { motion } from 'motion/react';

export default function FeatureStrip() {
  const features = [
    {
      title: 'Konto mobilne',
      desc: 'W pełni funkcjonalne konto osobiste w zaledwie 5 minut bez wychodzenia z domu.'
    },
    {
      title: 'Darmowa karta',
      desc: 'Wielowalutowa karta płatnicza Visa z darmową dostawą i płatnościami zbliżeniowymi.'
    },
    {
      title: 'Mądre oszczędzanie',
      desc: 'Odkładaj na cele z automatycznym zaokrąglaniem kwot transakcji na skarbonki.'
    },
    {
      title: 'Jasne zasady',
      desc: 'Bez ukrytych prowizji, opłat za prowadzenie rachunku czy krajowych przelewów.'
    },
    {
      title: 'Pełna ochrona',
      desc: 'Twoje fundusze są w pełni chronione przez Bankowy Fundusz Gwarancyjny.'
    }
  ];

  return (
    <section className="bg-slate-50 border-y border-slate-200 py-12 relative overflow-hidden" id="funkcje">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {features.map((feat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="space-y-2 text-left"
            >
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm tracking-wide uppercase">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                {feat.title}
              </div>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

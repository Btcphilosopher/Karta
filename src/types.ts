export interface Transaction {
  id: string;
  title: string;
  category: string;
  time: string;
  amount: number;
  type: 'expense' | 'income';
  logoType: 'shopping' | 'transport' | 'salary' | 'entertainment' | 'custom';
}

export interface CardStyle {
  id: string;
  name: string;
  colorName: string;
  bgClass: string;
  textClass: string;
  chipClass: string;
  logoColor: string;
  description: string;
}

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Biedronka',
    category: 'Zakupy spożywcze',
    time: 'Dzisiaj, 08:56',
    amount: -67.45,
    type: 'expense',
    logoType: 'shopping'
  },
  {
    id: 'tx-2',
    title: 'Bolt',
    category: 'Transport',
    time: 'Wczoraj, 17:23',
    amount: -18.90,
    type: 'expense',
    logoType: 'transport'
  },
  {
    id: 'tx-3',
    title: 'Wynagrodzenie',
    category: 'Karta Corp LLC',
    time: '12 maja, 09:15',
    amount: 4950.00,
    type: 'income',
    logoType: 'salary'
  },
  {
    id: 'tx-4',
    title: 'Netflix',
    category: 'Rozrywka',
    time: '11 maja, 21:07',
    amount: -49.00,
    type: 'expense',
    logoType: 'entertainment'
  }
];

export const CARD_STYLES: CardStyle[] = [
  {
    id: 'card-holo',
    name: 'Holo Aurora',
    colorName: 'Fioletowy holograficzny',
    bgClass: 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-indigo-500/20',
    textClass: 'text-white',
    chipClass: 'bg-amber-200/80 border-amber-300',
    logoColor: 'text-white',
    description: 'Nasz flagowy, mieniący się tęczowymi barwami design.'
  },
  {
    id: 'card-dark',
    name: 'Cosmic Black',
    colorName: 'Głęboka czerń',
    bgClass: 'bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 shadow-slate-950/40 border border-slate-800',
    textClass: 'text-slate-100',
    chipClass: 'bg-slate-300/80 border-slate-400',
    logoColor: 'text-white',
    description: 'Minimalistyczna czerń dla ceniących klasyczną elegancję.'
  },
  {
    id: 'card-white',
    name: 'Pristine White',
    colorName: 'Matowa biel',
    bgClass: 'bg-gradient-to-br from-neutral-50 via-white to-neutral-100 shadow-neutral-200/50 border border-neutral-200',
    textClass: 'text-neutral-800',
    chipClass: 'bg-amber-100/80 border-amber-200',
    logoColor: 'text-neutral-900',
    description: 'Stylowa, matowa biel ze srebrnymi lub złotymi akcentami.'
  }
];

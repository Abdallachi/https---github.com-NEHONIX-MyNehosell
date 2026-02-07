
import React from 'react';
import { Truck, CreditCard, Headphones, ShieldCheck } from 'lucide-react';

interface Props {
  isDarkMode?: boolean;
}

const Features: React.FC<Props> = ({ isDarkMode }) => {
  const features = [
    {
      icon: <Truck size={20} />,
      title: "Livraison Rapide",
      desc: "Offerte dès 50€"
    },
    {
      icon: <CreditCard size={20} />,
      title: "Paiement Sécurisé",
      desc: "Multiple options"
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Garantie Qualité",
      desc: "Satisfait ou remboursé"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mt-16 sm:mt-24 py-8 sm:py-12 border-t border-gray-100 dark:border-white/5 transition-colors">
      {features.map((f, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50/50 dark:bg-white/5 sm:bg-transparent sm:dark:bg-transparent group transition-all hover:bg-gray-100 dark:hover:bg-white/10">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-[#1E3A5F]/20 rounded-xl flex items-center justify-center text-[#1E3A5F] dark:text-[#FF6B35] shadow-sm transition-colors group-hover:bg-[#FF6B35] group-hover:text-white">
            {f.icon}
          </div>
          <div>
            <h4 className="font-bold text-[#1E3A5F] dark:text-white text-sm">{f.title}</h4>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Features;

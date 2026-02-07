
import React from 'react';
import { Award, ShieldCheck, Zap, Users, Globe, ShoppingBag, Sparkles, Heart } from 'lucide-react';

interface Props {
  isDarkMode?: boolean;
}

const AboutPage: React.FC<Props> = ({ isDarkMode }) => {
  return (
    <div className="animate-fadeIn space-y-24 sm:space-y-32 pb-20">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-12">
        <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest animate-bounce">
          <Sparkles size={14} /> Notre Histoire
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-[#1E3A5F] dark:text-white font-serif leading-tight">
          Redéfinir <br /> <span className="text-[#FF6B35]">l'Excellence</span> Quotidienne.
        </h1>
        <p className="text-sm sm:text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          OmniMarket n’est pas seulement une boutique. C’est une destination pensée pour ceux qui exigent le meilleur de leur environnement, qu’il soit physique ou numérique.
        </p>
      </section>

      {/* Philosophy Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-gray-50 dark:bg-[#1E3A5F]/5 rounded-[3rem] p-8 sm:p-20 border border-gray-100 dark:border-white/5">
        <div className="space-y-8">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#1E3A5F] dark:text-white font-serif leading-tight">
            Pourquoi avons-nous <br /> créé OmniMarket ?
          </h2>
          <div className="space-y-6 text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            <p>
              Dans un monde saturé d'options médiocres, nous avons identifié un besoin crucial : une plateforme de confiance capable de filtrer le bruit pour n'offrir que l'essentiel.
            </p>
            <p>
              Notre mission est de fusionner le tangible et l'intangible. Nous croyons que la beauté d'un sérum de luxe ou la solidité d'une lampe minimaliste complètent parfaitement la puissance d'un guide numérique expert.
            </p>
          </div>
          <div className="flex gap-12 pt-4">
             <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#FF6B35]">15k+</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Clients Heureux</p>
             </div>
             <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#FF6B35]">500+</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Produits Curatés</p>
             </div>
          </div>
        </div>
        <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200" 
            alt="Showroom" 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/60 to-transparent flex items-end p-8">
              <p className="text-white font-bold italic">"L'excellence n'est pas un acte, mais une habitude."</p>
           </div>
        </div>
      </section>

      {/* Our Three Pillars */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold text-[#1E3A5F] dark:text-white font-serif">Nos Trois Piliers</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto uppercase tracking-widest font-bold">L'ADN qui nous définit chaque jour</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Award className="text-[#FF6B35]" size={32} />,
              title: "Sélection Rigoureuse",
              desc: "Chaque article physique est testé pendant 30 jours, et chaque ebook est révisé par des experts du domaine avant d'apparaître dans notre catalogue."
            },
            {
              icon: <Zap className="text-[#FF6B35]" size={32} />,
              title: "Dualité Innovante",
              desc: "Nous sommes les pionniers du 'Phygital' : une offre hybride qui répond à vos besoins matériels et à votre soif de connaissances numériques."
            },
            {
              icon: <ShieldCheck className="text-[#FF6B35]" size={32} />,
              title: "Transparence Totale",
              desc: "Pas de frais cachés. Une logistique claire pour le physique et un accès instantané pour le digital. Votre confiance est notre plus grand atout."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-[#1E3A5F]/10 p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="mb-6 w-16 h-16 bg-orange-50 dark:bg-[#FF6B35]/10 rounded-2xl flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] dark:text-white mb-4">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Founders Note */}
      <section className="relative overflow-hidden bg-[#1E3A5F] dark:bg-[#FF6B35] rounded-[3rem] p-10 sm:p-24 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-2xl space-y-8 relative z-10">
           <Heart size={40} className="text-[#FF6B35] dark:text-[#1E3A5F]" />
           <h2 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">Un mot de l'équipe</h2>
           <p className="text-lg sm:text-2xl text-white/80 leading-relaxed italic">
             "Nous ne voulons pas seulement que vous achetiez un produit. Nous voulons que vous viviez une expérience qui améliore votre quotidien. Merci de faire partie de l'aventure OmniMarket."
           </p>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold">OM</div>
              <div>
                 <p className="font-bold">OmniMarket Team</p>
                 <p className="text-xs text-white/60 uppercase tracking-widest font-bold">Est. 2024</p>
              </div>
           </div>
        </div>
      </section>

      {/* Partners / Trust */}
      <section className="text-center space-y-12">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Propulsé par des technologies de pointe</p>
        <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
           <span className="text-2xl font-bold text-[#1E3A5F] dark:text-white">NEHOSELL</span>
           <span className="text-2xl font-bold text-[#1E3A5F] dark:text-white tracking-tighter">GEMINI AI</span>
           <span className="text-2xl font-bold text-[#1E3A5F] dark:text-white">STRIPE</span>
           <span className="text-2xl font-bold text-[#1E3A5F] dark:text-white italic">LOGISTICS+</span>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

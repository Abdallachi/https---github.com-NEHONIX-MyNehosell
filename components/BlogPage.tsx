
import React, { useState } from 'react';
import { Calendar, User, Clock, ChevronRight, BookOpen, Sparkles, ArrowLeft, Share2, MessageSquare, Quote } from 'lucide-react';
import { ALL_PRODUCTS } from '../constants';
import { Product } from '../types';

interface BlogPageProps {
  onSelectProduct: (product: Product) => void;
  isDarkMode?: boolean;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: {
    intro: string;
    sections: { title: string; text: string }[];
    conclusion: string;
  };
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  relatedProducts: Product[];
}

const BlogPage: React.FC<BlogPageProps> = ({ onSelectProduct, isDarkMode }) => {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 'post-1',
      title: 'Guide ultime du Skin Care : Nos favoris 2026',
      excerpt: 'Découvrez comment obtenir une peau radieuse avec notre sélection exclusive de sérums et rituels beauté.',
      content: {
        intro: "La quête d'une peau parfaite ne s'arrête jamais, mais en 2026, la science et la nature s'unissent comme jamais auparavant pour offrir des résultats spectaculaires sans compromis. Dans ce guide, nous explorons les rituels qui transforment réellement le derme.",
        sections: [
          { 
            title: "L'importance de l'hydratation profonde", 
            text: "Il ne suffit plus d'appliquer une crème en surface. Les nouveaux sérums utilisent des vecteurs moléculaires capables de transporter les actifs dans les couches plus profondes de l'épiderme. C'est ici que le SilkSkin Serum entre en jeu, révolutionnant l'élasticité cutanée." 
          },
          { 
            title: "La routine du soir : Le secret de la régénération", 
            text: "C'est durant le sommeil que votre peau travaille le plus. Un nettoyage double, suivi d'une application ciblée, permet de maximiser le renouvellement cellulaire. Nos tests montrent une amélioration de 40% de l'éclat après seulement 15 jours de rigueur." 
          }
        ],
        conclusion: "Prendre soin de soi est un investissement, pas une dépense. En choisissant les bons outils, vous offrez à votre visage la longévité qu'il mérite."
      },
      category: 'Beauté',
      author: 'Équipe OmniMarket',
      date: '12 Oct 2025',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200',
      relatedProducts: ALL_PRODUCTS.filter(p => p.id === 'silk-skin-serum' || p.id === 'bamboo-brush-set')
    },
    {
      id: 'post-2',
      title: 'Apprentissage numérique : Boostez vos compétences',
      excerpt: 'Pourquoi les guides digitaux révolutionnent notre façon d\'apprendre et de progresser au quotidien.',
      content: {
        intro: "L'éducation ne se limite plus aux salles de classe traditionnelles. En 2026, l'accès instantané au savoir via des formats numériques optimisés permet une progression fulgurante dans n'importe quel domaine.",
        sections: [
          { 
            title: "La flexibilité au cœur du succès", 
            text: "Pouvoir consulter un guide de photographie entre deux rendez-vous ou écouter une masterclass dans les transports transforme chaque temps mort en opportunité de croissance. Le format digital offre une interactivité que le papier ne peut égaler." 
          },
          { 
            title: "Des outils conçus pour la rétention", 
            text: "Les guides modernes utilisent des structures cognitives avancées pour faciliter la mémorisation. Que ce soit pour la photographie ou la gestion financière, la structure est la clé." 
          }
        ],
        conclusion: "Le futur appartient à ceux qui apprennent en continu. Nos ressources numériques sont là pour vous accompagner."
      },
      category: 'Éducation',
      author: 'Léa Designer',
      date: '08 Oct 2025',
      readTime: '7 min',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200',
      relatedProducts: ALL_PRODUCTS.filter(p => p.id === 'ebook-glow-guide' || p.id === 'digital-photography-masterclass')
    }
  ];

  const selectedPost = blogPosts.find(p => p.id === selectedPostId);

  if (selectedPost) {
    return (
      <div className="animate-fadeIn max-w-4xl mx-auto pb-32">
        {/* Section en-tête supprimée comme demandé */}
        
        {/* Image à la une qui devient l'élément de tête */}
        <div className="rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl mb-12 h-[300px] sm:h-[550px] relative group">
          <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8 sm:p-12">
             <div>
                <span className="bg-[#FF6B35] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">{selectedPost.category}</span>
                <h1 className="text-2xl sm:text-4xl font-bold text-white font-serif">{selectedPost.title}</h1>
             </div>
          </div>
        </div>

        {/* Barre auteur et partage */}
        <div className="mb-12 px-2">
          <div className="flex flex-col sm:flex-row items-center justify-between border-y border-gray-100 dark:border-white/5 py-6 gap-6">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[#1E3A5F] dark:text-[#FF6B35] font-bold border border-gray-100 dark:border-white/5">
                {selectedPost.author.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E3A5F] dark:text-white">{selectedPost.author}</p>
                <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">{selectedPost.date} • {selectedPost.readTime} de lecture</p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end">
               <button 
                 onClick={() => setSelectedPostId(null)}
                 className="px-4 py-2 text-xs font-bold text-[#1E3A5F] dark:text-gray-400 bg-gray-50 dark:bg-white/5 rounded-xl hover:bg-[#FF6B35] hover:text-white transition-all flex items-center gap-2"
               >
                 <ArrowLeft size={14} /> Retour
               </button>
               <div className="h-6 w-px bg-gray-100 dark:bg-white/5 mx-2 hidden sm:block" />
               <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all">
                 <Share2 size={16} />
               </button>
               <button className="w-10 h-10 rounded-full border border-gray-100 dark:border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all">
                 <MessageSquare size={16} />
               </button>
            </div>
          </div>
        </div>

        {/* Contenu de l'article */}
        <div className="space-y-10 sm:space-y-14 text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-serif px-2">
          <p className="text-lg sm:text-2xl text-[#1E3A5F] dark:text-white/90 font-medium italic border-l-4 border-[#FF6B35] pl-6 py-2 leading-snug">
            {selectedPost.content.intro}
          </p>

          {selectedPost.content.sections.map((section, i) => (
            <div key={i} className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] dark:text-white font-sans mt-12 leading-tight">{section.title}</h2>
              <p className="font-sans leading-relaxed">{section.text}</p>
              
              {/* Insertion produit contextuel */}
              {i === 0 && selectedPost.relatedProducts.length > 0 && (
                <div className="my-12 bg-gray-50 dark:bg-[#1E3A5F]/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center gap-8 group font-sans">
                  <div className="w-32 h-32 sm:w-48 sm:h-48 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
                    <img src={selectedPost.relatedProducts[0].images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <span className="text-[10px] font-bold text-[#FF6B35] uppercase tracking-[0.2em] mb-3 block">Recommandé par l'auteur</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1E3A5F] dark:text-white mb-3">{selectedPost.relatedProducts[0].name}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 mb-8 line-clamp-2 leading-relaxed">{selectedPost.relatedProducts[0].description}</p>
                    <button 
                      onClick={() => onSelectProduct(selectedPost.relatedProducts[0])}
                      className="w-full sm:w-auto bg-[#1E3A5F] dark:bg-[#FF6B35] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:brightness-110 shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      Voir le produit <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          <div className="bg-[#1E3A5F]/5 dark:bg-white/5 p-8 sm:p-12 rounded-2xl sm:rounded-[2.5rem] relative overflow-hidden border border-gray-100 dark:border-white/5">
             <Quote size={60} className="text-[#FF6B35] opacity-5 absolute -top-4 -left-4" />
             <p className="relative z-10 text-xl sm:text-2xl font-bold text-[#1E3A5F] dark:text-white text-center italic leading-snug">
               "{selectedPost.content.conclusion}"
             </p>
          </div>
        </div>

        {/* Pied d'article */}
        <div className="mt-20 pt-16 border-t border-gray-100 dark:border-white/5 text-center px-2">
           <h4 className="text-[#1E3A5F] dark:text-white font-bold mb-4">Avez-vous aimé cet article ?</h4>
           <p className="text-xs text-gray-400 mb-10 max-w-sm mx-auto">Rejoignez notre communauté pour ne plus manquer aucun guide exclusif OmniMarket.</p>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => setSelectedPostId(null)}
                className="w-full sm:w-auto border-2 border-[#1E3A5F] dark:border-white/20 text-[#1E3A5F] dark:text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#1E3A5F] hover:text-white transition-all active:scale-95"
              >
                Retour au blog
              </button>
              <button className="w-full sm:w-auto bg-[#FF6B35] text-white px-8 py-4 rounded-2xl font-bold hover:brightness-110 shadow-xl active:scale-95 transition-all">
                 S'abonner à la newsletter
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn py-6 sm:py-10 transition-colors duration-300">
      <div className="text-center mb-16 sm:mb-24">
        <div className="inline-flex items-center gap-2 bg-orange-50 dark:bg-[#FF6B35]/10 text-[#FF6B35] px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
          <BookOpen size={14} />
          Le Blog OmniMarket
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-[#1E3A5F] dark:text-white mb-6 font-serif">Inspiration & Conseils</h1>
        <p className="text-sm sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Explorez nos guides, astuces et découvertes pour enrichir votre quotidien.
        </p>
      </div>

      <div className="space-y-24 sm:space-y-40">
        {blogPosts.map((post, index) => (
          <article key={post.id} className={`flex flex-col lg:flex-row gap-10 lg:gap-20 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 w-full relative">
              <div 
                className="relative group overflow-hidden rounded-[2rem] sm:rounded-[3rem] shadow-2xl cursor-pointer aspect-video"
                onClick={() => setSelectedPostId(post.id)}
              >
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                   <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-2">
                     <Clock size={14} /> {post.readTime} de lecture
                   </div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                <span className="text-[#FF6B35]">{post.category}</span>
                <span className="w-1 h-1 bg-gray-300 dark:bg-gray-700 rounded-full" />
                <span className="flex items-center gap-2"><Calendar size={12} /> {post.date}</span>
              </div>

              <h2 
                className="text-2xl sm:text-4xl font-bold text-[#1E3A5F] dark:text-white leading-tight hover:text-[#FF6B35] transition-colors cursor-pointer font-serif"
                onClick={() => setSelectedPostId(post.id)}
              >
                {post.title}
              </h2>

              <p className="text-sm sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex flex-col sm:flex-row lg:justify-start justify-center items-center gap-6">
                 <button 
                  onClick={() => setSelectedPostId(post.id)}
                  className="flex items-center gap-3 font-bold text-[#1E3A5F] dark:text-white group bg-gray-50 dark:bg-white/5 pl-6 pr-2 py-2 rounded-full hover:bg-[#FF6B35] hover:text-white transition-all"
                >
                  Lire l'article
                  <div className="w-10 h-10 rounded-full bg-[#1E3A5F] dark:bg-[#FF6B35] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#FF6B35] transition-all">
                    <ChevronRight size={20} />
                  </div>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Section */}
      <div className="mt-32 sm:mt-48 bg-[#1E3A5F] dark:bg-[#FF6B35]/5 rounded-[2.5rem] sm:rounded-[4rem] p-10 sm:p-24 text-center relative overflow-hidden shadow-2xl border border-transparent dark:border-[#FF6B35]/10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B35] opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 font-serif">Inscrivez-vous à OmniNews</h2>
        <p className="text-white/60 text-sm sm:text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Rejoignez 15 000+ lecteurs et recevez nos meilleurs conseils hebdomadaires directement par email.
        </p>
        <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
          <input type="email" placeholder="votre@email.com" className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4.5 text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all" />
          <button className="bg-[#FF6B35] text-white px-10 py-4.5 rounded-2xl font-bold shadow-xl hover:scale-105 active:scale-95 transition-all">S'inscrire</button>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;

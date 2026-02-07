
import React, { useState } from 'react';
import { Product } from '../types';
import { Star } from 'lucide-react';

interface Props {
  product: Product;
}

const ProductTabs: React.FC<Props> = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'additional', label: product.type === 'digital' ? 'Infos Numériques' : 'Fiche Technique' },
    { id: 'review', label: `Avis (${product.reviewsCount})` },
  ];

  return (
    <div className="mt-16 border-t border-gray-100 dark:border-white/5 pt-12">
      <div className="flex justify-center gap-12 mb-10 overflow-x-auto pb-2 custom-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-lg font-semibold pb-2 border-b-2 whitespace-nowrap transition-all ${
              activeTab === tab.id ? 'border-[#FF6B35] text-[#FF6B35]' : 'border-transparent text-gray-400 dark:text-gray-600 hover:text-[#1E3A5F] dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-gray-500 dark:text-gray-400 leading-relaxed text-sm min-h-[200px]">
        {activeTab === 'description' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-[#1E3A5F] dark:text-white">À propos de ce produit</h3>
            <p>{product.description}</p>
            <div className="bg-orange-50 dark:bg-[#FF6B35]/10 p-6 rounded-xl border border-orange-100 dark:border-[#FF6B35]/20 transition-colors">
               <h4 className="font-bold text-[#FF6B35] mb-2">Pourquoi choisir ce {product.type === 'digital' ? 'guide' : 'produit'} ?</h4>
               <ul className="space-y-2 text-[#1E3A5F]/80 dark:text-white/80">
                  <li className="flex items-center gap-2">✓ Qualité premium testée</li>
                  <li className="flex items-center gap-2">✓ {product.type === 'digital' ? 'Accès immédiat après achat' : 'Livraison sécurisée'}</li>
                  <li className="flex items-center gap-2">✓ Satisfaction client garantie</li>
               </ul>
            </div>
          </div>
        )}

        {activeTab === 'additional' && (
          <div className="bg-gray-50 dark:bg-[#1E3A5F]/10 p-8 rounded-xl animate-fadeIn transition-colors border border-transparent dark:border-white/5">
             <table className="w-full text-left">
                <tbody>
                  {product.type === 'physical' ? (
                    <>
                      <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Poids</td><td className="py-3">{product.additionalInfo?.weight}</td></tr>
                      <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Dimensions</td><td className="py-3">{product.additionalInfo?.dimensions}</td></tr>
                    </>
                  ) : (
                    <>
                      <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Format</td><td className="py-3">{product.additionalInfo?.format}</td></tr>
                      <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Nombre de pages</td><td className="py-3">{product.additionalInfo?.pages}</td></tr>
                      <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Langue</td><td className="py-3">{product.additionalInfo?.language}</td></tr>
                    </>
                  )}
                  <tr className="border-b border-gray-200 dark:border-white/5"><td className="py-3 font-semibold text-[#1E3A5F] dark:text-white">Référence (SKU)</td><td className="py-3 uppercase">{product.sku}</td></tr>
                </tbody>
             </table>
          </div>
        )}

        {activeTab === 'review' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-center gap-8 bg-gray-50 dark:bg-[#1E3A5F]/10 p-6 rounded-xl mb-10 transition-colors border border-transparent dark:border-white/5">
               <div className="text-center">
                  <div className="text-5xl font-bold text-[#1E3A5F] dark:text-white">{product.rating}</div>
                  <div className="flex justify-center my-2">
                     {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "#FFB800" : "none"} stroke="#FFB800" />)}
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{product.reviewsCount} avis</div>
               </div>
               <div className="flex-1 w-full space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="text-xs w-4 font-bold text-[#1E3A5F] dark:text-white">{stars}</span>
                      <div className="flex-1 h-1.5 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FF6B35]" style={{ width: stars === 5 ? '80%' : stars === 4 ? '15%' : '2%' }}></div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-gray-100 dark:border-white/5 pb-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-[#1E3A5F] dark:text-white">{rev.user}</h4>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < rev.rating ? "#FFB800" : "none"} stroke="#FFB800" />)}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500">{rev.date}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
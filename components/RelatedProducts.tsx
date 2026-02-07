
import React from 'react';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import { ALL_PRODUCTS } from '../constants';
import { Product } from '../types';

interface Props {
  currentProductId: string;
  onSelectProduct: (product: Product) => void;
  customList?: Product[];
}

const RelatedProducts: React.FC<Props> = ({ currentProductId, onSelectProduct, customList }) => {
  const displayList = (customList || ALL_PRODUCTS)
    .filter(p => p.id !== currentProductId)
    .slice(0, 8);

  if (displayList.length === 0) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
      {displayList.map((product) => (
        <div 
          key={product.id} 
          className="group cursor-pointer bg-white dark:bg-[#1E3A5F]/10 rounded-2xl p-2 sm:p-3 border border-transparent hover:border-gray-100 dark:hover:border-[#FF6B35]/30 hover:shadow-xl transition-all duration-300 flex flex-col"
          onClick={() => onSelectProduct(product)}
        >
          <div className="relative aspect-[4/5] bg-gray-50 dark:bg-[#0F172A] rounded-xl overflow-hidden mb-3">
            <img 
              src={product.images[0]} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            />
            
            {product.oldPrice && (
              <div className="absolute top-2 left-2 bg-[#FF6B35] text-white text-[8px] sm:text-[10px] px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full uppercase font-bold tracking-tighter shadow-md">
                -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
              </div>
            )}

            <div className="absolute bottom-3 left-3 right-3 hidden lg:block translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
               <button className="w-full bg-[#1E3A5F] text-white py-2.5 rounded-lg text-xs font-bold shadow-lg flex items-center justify-center gap-2 hover:bg-[#FF6B35] transition-all">
                 <ShoppingBag size={14} /> Voir
               </button>
            </div>
            
            <button className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 bg-white/80 dark:bg-[#1E3A5F]/80 backdrop-blur rounded-full flex items-center justify-center shadow-md hover:bg-orange-50 hover:text-[#FF6B35] transition-colors lg:opacity-0 group-hover:opacity-100 text-gray-600 dark:text-white">
               <Heart size={14} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          <div className="flex justify-between items-start mb-1 px-1">
            <p className="text-[8px] sm:text-[10px] text-[#1E3A5F]/60 dark:text-gray-400 font-bold uppercase tracking-widest truncate max-w-[60%]">{product.category}</p>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Star size={10} fill="#FFB800" stroke="#FFB800" className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              <span className="text-[9px] sm:text-[10px] font-bold text-[#1E3A5F] dark:text-white">{product.rating}</span>
            </div>
          </div>
          <h3 className="font-bold text-[#1E3A5F] dark:text-white text-xs sm:text-sm mb-2 group-hover:text-[#FF6B35] transition-colors truncate px-1 flex-grow">{product.name}</h3>
          <div className="flex items-center gap-3 px-1 mt-auto">
            <span className="font-bold text-[#FF6B35] text-sm sm:text-lg">${product.price.toFixed(2)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RelatedProducts;

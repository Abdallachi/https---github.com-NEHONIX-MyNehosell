
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  images: string[];
  isDarkMode?: boolean;
}

const ProductGallery: React.FC<Props> = ({ images, isDarkMode }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset active index when product changes
  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const next = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="relative aspect-square sm:aspect-[4/5] lg:aspect-square rounded-2xl overflow-hidden bg-gray-50 dark:bg-[#0F172A] border border-gray-100 dark:border-white/5 group shadow-sm">
        {images.length > 0 ? (
          <img 
            src={images[activeIndex]} 
            alt="Product View" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 dark:text-gray-600">
            <p className="text-xs">Image non disponible</p>
          </div>
        )}
        
        {images.length > 1 && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 dark:bg-[#1E3A5F]/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-[#1E3A5F] transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 dark:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 dark:bg-[#1E3A5F]/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-[#1E3A5F] transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 dark:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Dots pagination if more than 5 images */}
      {images.length > 5 && (
        <div className="flex justify-center gap-1.5 mt-1">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'bg-[#FF6B35] w-5' : 'bg-gray-300 dark:bg-gray-700 w-1.5'
              }`}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Thumbnails */}
      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 custom-scrollbar">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`flex-shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all ${
              idx === activeIndex ? 'border-[#FF6B35] opacity-100 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;

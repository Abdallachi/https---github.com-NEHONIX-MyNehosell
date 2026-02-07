
import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, ChevronDown, Sun, Moon, Menu, X, ChevronRight, Home, BookOpen, Info, LayoutGrid } from 'lucide-react';

interface Category {
  name: string;
  count: number;
}

interface Props {
  categories: Category[];
  onSelectCategory: (category: string) => void;
  onOpenBlog: () => void;
  onOpenAbout: () => void;
  activeCategory: string;
  activeView: string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<Props> = ({ 
  categories, 
  onSelectCategory, 
  onOpenBlog, 
  onOpenAbout,
  activeCategory, 
  activeView, 
  isDarkMode,
  toggleDarkMode,
  cartCount,
  onOpenCart
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCatsOpen, setIsMobileCatsOpen] = useState(false);

  const handleMobileNav = (action: () => void) => {
    action();
    setIsMobileMenuOpen(false);
    setIsMobileCatsOpen(false);
  };

  return (
    <nav className="bg-white dark:bg-[#0F172A] border-b border-gray-100 dark:border-white/5 py-4 px-4 md:px-12 flex items-center justify-between sticky top-0 z-50 shadow-sm transition-colors duration-300">
      {/* Logo Section */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleMobileNav(() => onSelectCategory('Tous'))}>
        <div className="w-8 h-8 bg-[#1E3A5F] dark:bg-[#FF6B35] rounded-full flex items-center justify-center transition-colors">
          <div className="w-4 h-4 border-2 border-[#FF6B35] dark:border-[#1E3A5F] rounded-sm rotate-45"></div>
        </div>
        <span className="text-xl font-bold tracking-tight text-[#1E3A5F] dark:text-white">OmniMarket.</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700 dark:text-gray-300">
        <button 
          onClick={() => handleMobileNav(() => onSelectCategory('Tous'))}
          className={`transition-colors hover:text-[#FF6B35] ${(activeView === 'catalog' && activeCategory === 'Tous') ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]' : ''}`}
        >
          Accueil
        </button>

        <div 
          className="relative group"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <button className={`flex items-center gap-1 transition-colors py-2 ${isDropdownOpen || (activeView === 'catalog' && activeCategory !== 'Tous') ? 'text-[#FF6B35]' : 'hover:text-[#FF6B35]'}`}>
            Catégories <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <div className={`absolute top-full left-0 w-64 bg-white dark:bg-[#1E3A5F] shadow-2xl rounded-xl border border-gray-100 dark:border-white/10 py-3 transition-all duration-300 origin-top ${isDropdownOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
            <div className="max-h-[70vh] overflow-y-auto custom-scrollbar px-2">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    onSelectCategory(cat.name);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all hover:bg-gray-50 dark:hover:bg-white/5 flex items-center justify-between group/item ${activeCategory === cat.name && activeView === 'catalog' ? 'bg-orange-50 dark:bg-[#FF6B35]/10 text-[#FF6B35] font-bold' : 'text-gray-600 dark:text-gray-400'}`}
                >
                  <span>{cat.name} <span className="text-[10px] opacity-60 ml-1">({cat.count})</span></span>
                  <div className={`w-1.5 h-1.5 rounded-full bg-[#FF6B35] transition-opacity ${activeCategory === cat.name && activeView === 'catalog' ? 'opacity-100' : 'opacity-0 group-hover/item:opacity-50'}`}></div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={onOpenAbout}
          className={`transition-colors hover:text-[#FF6B35] ${activeView === 'about' ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]' : ''}`}
        >
          À Propos
        </button>
        <button 
          onClick={onOpenBlog}
          className={`transition-colors hover:text-[#FF6B35] ${activeView === 'blog' ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]' : ''}`}
        >
          Blog
        </button>
      </div>

      {/* Icons Section */}
      <div className="flex items-center gap-2 sm:gap-5">
        <button 
          onClick={toggleDarkMode} 
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 transition-all"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button 
          onClick={onOpenCart}
          className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 transition-all"
        >
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 bg-[#FF6B35] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
          )}
        </button>

        {/* Burger Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-[#1E3A5F] dark:text-white transition-all"
        >
          <Menu size={26} />
        </button>
      </div>

      {/* MOBILE MENU DRAWER */}
      <div className={`fixed inset-0 z-[9999] lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        {/* Backdrop Overlay */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        {/* Drawer Content */}
        <div className={`absolute right-0 top-0 bottom-0 w-[85%] sm:w-[320px] bg-white dark:bg-[#0F172A] shadow-2xl transition-transform duration-500 transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          
          {/* Header */}
          <div className="p-6 flex justify-between items-center border-b border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FF6B35] rounded-xl flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
                <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-xl font-bold text-[#1E3A5F] dark:text-white">Menu</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2.5 bg-gray-100 dark:bg-white/10 rounded-full text-gray-500 dark:text-gray-300 hover:scale-110 transition-all"
            >
              <X size={22} />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto p-4 py-8">
            <div className="flex flex-col gap-3">
              
              {/* ACCUEIL */}
              <button 
                onClick={() => handleMobileNav(() => onSelectCategory('Tous'))}
                className={`w-full flex items-center justify-between p-5 rounded-2xl font-bold text-lg transition-all ${activeView === 'catalog' && activeCategory === 'Tous' ? 'bg-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/20' : 'text-[#1E3A5F] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                <span>Accueil</span>
                <Home size={20} className={activeView === 'catalog' && activeCategory === 'Tous' ? 'opacity-100' : 'opacity-20'} />
              </button>

              {/* CATÉGORIES */}
              <div className="flex flex-col">
                <button 
                  onClick={() => setIsMobileCatsOpen(!isMobileCatsOpen)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl font-bold text-lg transition-all ${activeView === 'catalog' && activeCategory !== 'Tous' ? 'text-[#FF6B35]' : 'text-[#1E3A5F] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'}`}
                >
                  <span>Catégories</span>
                  <ChevronDown size={20} className={`transition-transform duration-300 ${isMobileCatsOpen ? 'rotate-180 text-[#FF6B35]' : 'opacity-20'}`} />
                </button>
                
                <div className={`overflow-hidden transition-all duration-500 ${isMobileCatsOpen ? 'max-h-[500px] opacity-100 mt-2 mb-4' : 'max-h-0 opacity-0'}`}>
                  <div className="grid grid-cols-1 gap-1 pl-4 pr-2">
                    {categories.map((cat) => (
                      <button 
                        key={cat.name}
                        onClick={() => handleMobileNav(() => onSelectCategory(cat.name))}
                        className={`w-full text-left p-4 rounded-xl text-base font-medium flex justify-between items-center transition-colors ${activeCategory === cat.name && activeView === 'catalog' ? 'text-[#FF6B35] bg-orange-50/50 dark:bg-[#FF6B35]/10' : 'text-gray-500 dark:text-gray-400'}`}
                      >
                        {cat.name}
                        <span className="text-[11px] font-bold bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded-full opacity-60">{cat.count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* BLOG */}
              <button 
                onClick={() => handleMobileNav(onOpenBlog)}
                className={`w-full flex items-center justify-between p-5 rounded-2xl font-bold text-lg transition-all ${activeView === 'blog' ? 'bg-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/20' : 'text-[#1E3A5F] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                <span>Blog Inspiration</span>
                <BookOpen size={20} className={activeView === 'blog' ? 'opacity-100' : 'opacity-20'} />
              </button>

              {/* À PROPOS */}
              <button 
                onClick={() => handleMobileNav(onOpenAbout)}
                className={`w-full flex items-center justify-between p-5 rounded-2xl font-bold text-lg transition-all ${activeView === 'about' ? 'bg-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/20' : 'text-[#1E3A5F] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'}`}
              >
                <span>À Propos</span>
                <Info size={20} className={activeView === 'about' ? 'opacity-100' : 'opacity-20'} />
              </button>

            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

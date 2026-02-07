
import React, { useState, useEffect, useMemo } from 'react';
import { Star, Heart, Download, Package, Filter, X, ChevronUp, ShoppingCart, CreditCard, Smartphone, Bitcoin, ExternalLink, Sparkles, ChevronDown, ArrowLeft, Grid, Moon, Sun, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import TopBanner from './components/TopBanner';
import Navbar from './components/Navbar';
import ProductGallery from './components/ProductGallery';
import ProductTabs from './components/ProductTabs';
import RelatedProducts from './components/RelatedProducts';
import Features from './components/Features';
import ChatBot from './components/ChatBot';
import BlogPage from './components/BlogPage';
import AboutPage from './components/AboutPage';
import CartDrawer from './components/CartDrawer';
import { ALL_PRODUCTS } from './constants';
import { Product } from './types';

export interface CartItem {
  product: Product;
  quantity: number;
}

const App: React.FC = () => {
  const [currentProductId, setCurrentProductId] = useState<string>(ALL_PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [viewMode, setViewMode] = useState<'detail' | 'catalog' | 'blog' | 'about'>('catalog');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currency, setCurrency] = useState<'USD' | 'XOF'>('XOF');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
           (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  const categoriesWithCounts = useMemo(() => {
    const cats = Array.from(new Set(ALL_PRODUCTS.map(p => p.category)));
    return [
      { name: 'Tous', count: ALL_PRODUCTS.length },
      ...cats.map(cat => ({
        name: cat,
        count: ALL_PRODUCTS.filter(p => p.category === cat).length
      }))
    ];
  }, []);

  const currentProduct = ALL_PRODUCTS.find(p => p.id === currentProductId) || ALL_PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const formatPrice = (price: number) => {
    if (currency === 'XOF') {
      const xofPrice = price * 600;
      return new Intl.NumberFormat('fr-FR').format(xofPrice) + ' F CFA';
    }
    return '$' + price.toFixed(2);
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Tous') return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const addToCart = (product: Product, qty: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { product, quantity: qty }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity: Math.max(1, qty) } : item));
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleProductSelect = (e: any) => {
      if (e.detail) {
        setCurrentProductId(e.detail.id);
        setViewMode('detail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('select-product', handleProductSelect);
    return () => window.removeEventListener('select-product', handleProductSelect);
  }, []);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setViewMode('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (product: Product) => {
    setCurrentProductId(product.id);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBlog = () => {
    setViewMode('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAbout = () => {
    setViewMode('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0F172A]' : 'bg-white'} selection:bg-[#FF6B35] selection:text-white relative overflow-x-hidden`}>
     
      <Navbar 
        categories={categoriesWithCounts} 
        onSelectCategory={handleCategorySelect} 
        onOpenBlog={handleOpenBlog}
        onOpenAbout={handleOpenAbout}
        activeCategory={selectedCategory} 
        activeView={viewMode}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateCartQuantity}
        formatPrice={formatPrice}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-6 sm:py-10">
        
        {viewMode === 'detail' && (
          <div className="animate-fadeIn">
            <button 
              onClick={() => setViewMode('catalog')}
              className="flex items-center gap-2 text-gray-400 dark:text-gray-500 hover:text-[#FF6B35] dark:hover:text-[#FF6B35] font-bold text-xs mb-6 sm:mb-8 transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Retour au catalogue
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 xl:gap-20">
              <ProductGallery key={currentProduct.id} images={currentProduct.images} isDarkMode={isDarkMode} />

              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-orange-50 dark:bg-[#FF6B35]/10 text-[#FF6B35] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{currentProduct.category}</span>
                  <span className="text-gray-300 dark:text-gray-600 text-[10px] font-bold">• SKU: {currentProduct.sku}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] dark:text-white mb-6 leading-tight">{currentProduct.name}</h1>
                
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold">Prix du produit</span>
                  <div className="relative inline-block text-left">
                    <select 
                      value={currency} 
                      onChange={(e) => setCurrency(e.target.value as any)}
                      className="bg-[#1E3A5F] dark:bg-[#1E3A5F]/80 text-white text-[10px] px-3 py-1.5 rounded-md font-bold appearance-none pr-8 outline-none border-none cursor-pointer"
                    >
                      <option value="XOF">XOF FCFA</option>
                      <option value="USD">USD $</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" size={12} />
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-3xl font-bold text-[#1E3A5F] dark:text-white">{formatPrice(currentProduct.price)}</span>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 font-medium">Statut: <span className="text-green-500 font-bold">{currentProduct.stockStatus}</span></p>
                </div>

                <div className="flex items-center bg-gray-50 dark:bg-[#1E3A5F]/10 rounded-lg w-fit mb-8 border border-gray-100 dark:border-[#1E3A5F]/20 p-1">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#FF6B35] font-bold">-</button>
                  <span className="w-12 text-center font-bold text-[#1E3A5F] dark:text-white">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#FF6B35] font-bold">+</button>
                </div>

                <div className="bg-white dark:bg-[#1E3A5F]/10 border border-gray-100 dark:border-[#1E3A5F]/20 rounded-xl p-5 sm:p-6 mb-8 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <ShoppingCart size={16} className="text-[#FF6B35]" />
                    <h3 className="font-bold text-[#1E3A5F] dark:text-white text-sm uppercase tracking-tight">Récapitulatif</h3>
                  </div>
                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-50 dark:border-white/5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-gray-400 dark:text-gray-500">Sous-total</span>
                      <span className="text-[#1E3A5F] dark:text-white">{formatPrice(currentProduct.price * quantity)}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#1E3A5F] dark:text-white">Total</span>
                    <span className="font-bold text-[#FF6B35] text-xl">{formatPrice(currentProduct.price * quantity)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mb-8">
                  <button 
                    onClick={() => addToCart(currentProduct, quantity)}
                    className="w-full bg-[#FF6B35] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg hover:brightness-110 transition-all active:scale-95"
                  >
                    <ShoppingCart size={20} />
                    Ajouter au panier
                  </button>
                  <button className="w-full border-2 border-[#1E3A5F] dark:border-[#FF6B35]/50 text-[#1E3A5F] dark:text-white py-4 rounded-xl font-bold hover:bg-[#1E3A5F] dark:hover:bg-[#FF6B35] hover:text-white transition-all">
                    Acheter maintenant
                  </button>
                </div>

                <div className="mb-8">
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase mb-4 tracking-widest">Moyens de paiement acceptés :</p>
                  <div className="flex flex-wrap gap-2">
                    {[{ icon: <Smartphone size={14} />, label: 'Mobile Money' }, { icon: <CreditCard size={14} />, label: 'Carte bancaire' }, { icon: <Bitcoin size={14} />, label: 'Cryptomonnaie' }].map((pay, i) => (
                      <div key={i} className="flex items-center gap-2 bg-gray-50 dark:bg-[#1E3A5F]/20 px-3 py-2 rounded-lg text-[10px] font-bold text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-[#1E3A5F]/30">
                        <span className="text-[#FF6B35]">{pay.icon}</span>
                        {pay.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <ProductTabs product={currentProduct} />
          </div>
        )}

        {viewMode === 'catalog' && (
          <div className="animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 border-b border-gray-100 dark:border-white/5 pb-8 gap-4">
               <div>
                  <div className="flex items-center gap-2 mb-2">
                     <Grid size={16} className="text-[#FF6B35]" />
                     <span className="text-[10px] font-bold text-[#FF6B35] uppercase tracking-widest">Catalogue OmniMarket</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] dark:text-white">
                    {selectedCategory === 'Tous' ? 'Tous les produits' : selectedCategory}
                  </h2>
               </div>
               <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">{filteredProducts.length} articles disponibles</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-8 sm:gap-y-12">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group cursor-pointer bg-white dark:bg-[#1E3A5F]/10 rounded-2xl p-2 sm:p-3 border border-transparent hover:border-gray-100 dark:hover:border-[#FF6B35]/30 hover:shadow-xl dark:hover:shadow-[#FF6B35]/5 transition-all duration-300 flex flex-col h-full"
                  onClick={() => handleViewProduct(product)}
                >
                  <div className="relative aspect-[4/5] bg-gray-50 dark:bg-[#0F172A] rounded-xl overflow-hidden mb-3">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-2 right-2 bg-white/90 dark:bg-[#1E3A5F]/90 backdrop-blur text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded text-[#1E3A5F] dark:text-white shadow-sm uppercase">
                      {product.type === 'digital' ? 'Num' : 'Phy'}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 hidden lg:block translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                      <button className="w-full bg-[#1E3A5F] text-white py-2.5 rounded-lg text-xs font-bold shadow-lg flex items-center justify-center gap-2 hover:bg-[#FF6B35] transition-all">
                         Voir le produit
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-start mb-1 px-1">
                    <p className="text-[8px] sm:text-[10px] text-[#1E3A5F]/60 dark:text-gray-400 font-bold uppercase tracking-widest truncate max-w-[60%]">{product.category}</p>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <Star size={10} fill="#FFB800" stroke="#FFB800" className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#1E3A5F] dark:text-white">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-[#1E3A5F] dark:text-white text-xs sm:text-sm mb-2 group-hover:text-[#FF6B35] transition-colors truncate px-1 flex-grow leading-snug">{product.name}</h3>
                  <div className="flex items-center gap-3 px-1 mt-auto">
                    <span className="font-bold text-[#FF6B35] text-sm sm:text-lg">{formatPrice(product.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'blog' && (
          <BlogPage onSelectProduct={handleViewProduct} isDarkMode={isDarkMode} />
        )}

        {viewMode === 'about' && (
          <AboutPage isDarkMode={isDarkMode} />
        )}

        <Features isDarkMode={isDarkMode} />
      </main>

      <footer className="bg-[#0F172A] pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          {/* NehoSell Promo - Professional version */}
          

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-white pb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#FF6B35] rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 border-2 border-[#0F172A] rounded-sm rotate-45"></div>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">OmniMarket.</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Votre destination premium pour une sélection rigoureuse de produits physiques et numériques. Qualité et service garantis.
              </p>
              <div className="flex gap-4">
                <Facebook size={18} className="text-gray-500 hover:text-[#FF6B35] cursor-pointer transition-colors" />
                <Instagram size={18} className="text-gray-500 hover:text-[#FF6B35] cursor-pointer transition-colors" />
                <Twitter size={18} className="text-gray-500 hover:text-[#FF6B35] cursor-pointer transition-colors" />
                <Youtube size={18} className="text-gray-500 hover:text-[#FF6B35] cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div className="hidden sm:block">
              <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Navigation</h4>
              <ul className="text-xs text-gray-400 space-y-4 font-medium">
                <li><button onClick={() => handleCategorySelect('Tous')} className="hover:text-[#FF6B35] transition-colors">Catalogue</button></li>
                <li><button onClick={handleOpenBlog} className="hover:text-[#FF6B35] transition-colors">Notre Blog</button></li>
                <li><button onClick={handleOpenAbout} className="hover:text-[#FF6B35] transition-colors">À Propos</button></li>
                <li><button className="hover:text-[#FF6B35] transition-colors">Contact</button></li>
              </ul>
            </div>

            <div className="hidden sm:block">
              <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Informations</h4>
              <ul className="text-xs text-gray-400 space-y-4 font-medium">
                <li><a href="#" className="hover:text-[#FF6B35] transition-colors">Conditions Générales</a></li>
                <li><a href="#" className="hover:text-[#FF6B35] transition-colors">Politique de Confidentialité</a></li>
                <li><a href="#" className="hover:text-[#FF6B35] transition-colors">F.A.Q</a></li>
                <li><a href="#" className="hover:text-[#FF6B35] transition-colors">Support Client</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Newsletter</h4>
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">Inscrivez-vous pour recevoir nos offres exclusives et nouveaux guides.</p>
              <div className="flex rounded-xl overflow-hidden border border-white/10 bg-white/5 p-1 focus-within:border-[#FF6B35]/50 transition-all">
                <input type="email" placeholder="votre@email.com" className="bg-transparent border-none p-3 text-xs w-full outline-none" />
                <button className="bg-[#FF6B35] px-4 rounded-lg text-xs font-bold hover:brightness-110 transition-all">OK</button>
              </div>
            </div>
          </div>
          
          <div className="py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 gap-4 uppercase tracking-widest">
            <p>© 2026 OmniMarket. Tous droits réservés.</p>
            <div className="flex items-center gap-1 font-bold">
              Une plateforme <a href="https://nehosell.com" target="_blank" className="text-[#FF6B35] hover:underline flex items-center gap-1">NEHOSELL <ExternalLink size={10} /></a>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-24 right-6 z-40 w-10 h-10 sm:w-12 sm:h-12 bg-[#FF6B35] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp size={24} />
      </button>

      <ChatBot />
    </div>
  );
};

export default App;

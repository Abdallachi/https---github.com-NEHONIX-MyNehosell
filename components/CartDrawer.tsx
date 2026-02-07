
import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { CartItem } from '../App';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  formatPrice: (price: number) => string;
}

const CartDrawer: React.FC<Props> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, formatPrice }) => {
  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[70] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed right-0 top-0 bottom-0 w-full sm:w-[400px] bg-white dark:bg-[#0F172A] z-[80] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}
      >
        <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-[#FF6B35]" size={20} />
            <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-white">Votre Panier</h2>
            <span className="text-xs font-bold bg-orange-50 dark:bg-[#FF6B35]/10 text-[#FF6B35] px-2 py-0.5 rounded-full">{items.length}</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors text-gray-400">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-600">
                <ShoppingBag size={40} />
              </div>
              <div>
                <p className="font-bold text-[#1E3A5F] dark:text-white">Votre panier est vide</p>
                <p className="text-sm text-gray-400">Il est temps de faire du shopping !</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-[#1E3A5F] dark:bg-[#FF6B35] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg"
              >
                Parcourir le catalogue
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4 group">
                <div className="w-20 h-20 bg-gray-50 dark:bg-white/5 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-[#1E3A5F] dark:text-white text-sm truncate pr-2">{item.product.name}</h3>
                    <button onClick={() => onRemove(item.product.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{item.product.category}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/5">
                      <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#FF6B35]"><Minus size={12} /></button>
                      <span className="w-8 text-center text-xs font-bold text-[#1E3A5F] dark:text-white">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-[#FF6B35]"><Plus size={12} /></button>
                    </div>
                    <span className="font-bold text-[#FF6B35] text-sm">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 dark:border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total estimé</span>
              <span className="text-2xl font-bold text-[#1E3A5F] dark:text-white">{formatPrice(total)}</span>
            </div>
            <p className="text-[10px] text-gray-400 text-center uppercase tracking-tighter">TVA incluse. Frais de port calculés au paiement.</p>
            <button className="w-full bg-[#FF6B35] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-xl hover:brightness-110 transition-all">
              Commander maintenant
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;

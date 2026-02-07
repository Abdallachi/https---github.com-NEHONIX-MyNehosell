
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2, Mic, ShoppingCart, Info, Sparkles, MessageSquare, Zap, Search } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ALL_PRODUCTS } from '../constants';
import { Product } from '../types';

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  suggestedProduct?: Product;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: 'Bonjour ! Je suis l\'intelligence d\'OmniMarket. Je peux vous aider à trouver le produit parfait, répondre à vos questions sur notre catalogue ou vous conseiller. Que recherchez-vous aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterPrompts = [
    "Quels sont vos meilleurs ebooks ?",
    "Montre-moi des produits de beauté",
    "Avez-vous des accessoires gaming ?",
    "Quelles sont les nouveautés ?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textOverride?: string) => {
    const messageToSend = textOverride || input.trim();
    if (!messageToSend || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const catalogInfo = ALL_PRODUCTS.map(p => 
        `ID: ${p.id} | Nom: ${p.name} | Prix: ${p.price}$ | Catégorie: ${p.category} | Description: ${p.description.substring(0, 50)}...`
      ).join('\n');

      const systemInstruction = `
        Tu es l'Assistant IA Premium d'OmniMarket.
        Ton style est expert, élégant et concis, semblable à Gemini.
        Aide le client à naviguer dans le catalogue suivant :
        ${catalogInfo}

        RÈGLES :
        1. Si un produit correspond parfaitement, termine TOUJOURS par : [SUGGESTION: ID_PRODUIT]
        2. Utilise un ton professionnel mais chaleureux.
        3. Ne liste pas tout le catalogue, fais une sélection pertinente.
        4. Réponds en Français.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: messageToSend,
        config: { systemInstruction, temperature: 0.7 },
      });

      const fullText = response.text || "Désolé, je rencontre une petite difficulté technique.";
      
      let cleanText = fullText;
      let suggestedProduct: Product | undefined;
      const suggestionMatch = fullText.match(/\[SUGGESTION:\s*([\w-]+)\]/);
      
      if (suggestionMatch) {
        const productId = suggestionMatch[1];
        suggestedProduct = ALL_PRODUCTS.find(p => p.id === productId);
        cleanText = fullText.replace(/\[SUGGESTION:.*?\]/g, '').trim();
      }

      setMessages(prev => [...prev, { role: 'bot', text: cleanText, suggestedProduct }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Oups, une erreur est survenue lors de la communication avec mon cerveau artificiel." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Bouton Flottant (Toujours visible si fermé) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 pointer-events-auto w-16 h-16 rounded-2xl bg-[#FF6B35] text-white shadow-[0_10px_40px_-10px_rgba(255,107,53,0.5)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 group"
        >
          <Bot size={30} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-orange-500"></span>
          </span>
        </button>
      )}

      {/* Interface de Chat Immersive */}
      <div className={`absolute inset-0 bg-white dark:bg-[#0F172A] pointer-events-auto transition-all duration-500 ease-in-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        
        {/* Header Style Gemini */}
        <div className="max-w-5xl mx-auto flex items-center justify-between p-6 sm:p-8 border-b border-gray-100 dark:border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#FF6B35] to-[#FF8E64] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Bot size={22} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] dark:text-white flex items-center gap-2">
                OmniMarket AI <Sparkles size={16} className="text-[#FF6B35]" />
              </h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Assistant Intelligent</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-3 bg-gray-50 dark:bg-white/5 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Zone des Messages (Large & Centrée) */}
        <div className="max-w-4xl mx-auto h-[calc(100%-180px)] overflow-y-auto px-6 py-10 space-y-12 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 sm:gap-6 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
              {msg.role === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex-shrink-0 flex items-center justify-center text-white mt-1">
                  <Bot size={16} />
                </div>
              )}
              
              <div className={`max-w-[85%] sm:max-w-[75%] space-y-4 ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
                <div className={`text-base sm:text-lg leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-gray-100 dark:bg-white/5 p-4 sm:p-6 rounded-[2rem] rounded-tr-none text-[#1E3A5F] dark:text-gray-200 shadow-sm' 
                    : 'text-[#1E3A5F] dark:text-gray-300'
                }`}>
                  {msg.text}
                </div>

                {/* Carte de Produit Recommandé Style Carte Moderne */}
                {msg.suggestedProduct && (
                  <div className="mt-6 w-full sm:w-80 bg-white dark:bg-[#1E3A5F] border border-gray-100 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-fadeIn group">
                     <div className="relative h-48">
                        <img src={msg.suggestedProduct.images[0]} alt={msg.suggestedProduct.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-4 left-4 bg-[#FF6B35] text-white text-[9px] font-bold px-2 py-1 rounded-full uppercase">Recommandé</div>
                     </div>
                     <div className="p-6">
                        <h4 className="font-bold text-lg text-[#1E3A5F] dark:text-white mb-2 truncate">{msg.suggestedProduct.name}</h4>
                        <div className="flex justify-between items-center mt-4">
                           <span className="text-[#FF6B35] font-black text-xl">${msg.suggestedProduct.price}</span>
                           <button 
                             onClick={() => {
                               window.dispatchEvent(new CustomEvent('select-product', { detail: msg.suggestedProduct }));
                               setIsOpen(false);
                             }}
                             className="bg-[#1E3A5F] dark:bg-white text-white dark:text-[#1E3A5F] px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-[#FF6B35] dark:hover:bg-[#FF6B35] dark:hover:text-white transition-all active:scale-95"
                           >
                             Voir le produit
                           </button>
                        </div>
                     </div>
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-[#FF6B35] flex-shrink-0 flex items-center justify-center text-white mt-1 order-2">
                  <span className="text-xs font-bold">U</span>
                </div>
              )}
            </div>
          ))}

          {/* Indicateur de chargement Style Gemini */}
          {isLoading && (
            <div className="flex gap-6 animate-pulse">
               <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-white/10" />
               <div className="space-y-3 flex-1">
                  <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 dark:bg-white/10 rounded w-1/2" />
               </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Pied de page avec barre de Prompt (Large et Flottante) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white dark:from-[#0F172A] via-white dark:via-[#0F172A] to-transparent pt-10">
          <div className="max-w-4xl mx-auto">
            
            {/* Starter Prompts - Affichés seulement s'il n'y a pas beaucoup de messages */}
            {messages.length < 3 && (
              <div className="flex flex-wrap gap-2 mb-6 justify-center">
                {starterPrompts.map((p, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(p)}
                    className="px-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-full text-xs font-medium text-gray-500 hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* La Barre de Prompt "Gemini Style" */}
            <div className="relative bg-gray-50 dark:bg-[#1E3A5F]/50 rounded-[2.5rem] border border-gray-200 dark:border-white/10 shadow-xl focus-within:border-[#FF6B35]/50 transition-all p-2 flex items-center">
              <div className="pl-4 text-gray-400">
                <Search size={20} />
              </div>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez-moi n'importe quelle question sur OmniMarket..."
                className="flex-1 bg-transparent border-none py-4 px-4 text-sm sm:text-base outline-none text-[#1E3A5F] dark:text-white"
              />
              <div className="flex items-center gap-2 pr-2">
                <button className="p-3 text-gray-400 hover:text-[#FF6B35] transition-colors">
                  <Mic size={20} />
                </button>
                <button 
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className={`p-3 rounded-full transition-all ${input.trim() ? 'bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30' : 'bg-gray-100 dark:bg-white/5 text-gray-300'}`}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
            
            <p className="text-[10px] text-gray-400 text-center mt-4 uppercase tracking-widest font-bold">
              Propulsé par Gemini AI • OmniMarket 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;


import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Sun, Moon } from 'lucide-react';

interface Props {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const TopBanner: React.FC<Props> = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <div className="bg-[#1E3A5F] text-white py-2 px-4 md:px-12 flex justify-between items-center text-xs">
      <div className="flex items-center gap-4">
        <span>Assistance : +123-456-789</span>
        <button 
          onClick={toggleDarkMode}
          className="ml-4 p-1 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2 font-medium"
        >
          {isDarkMode ? <Sun size={14} className="text-yellow-400" /> : <Moon size={14} />}
          <span className="hidden sm:inline">{isDarkMode ? 'Mode Clair' : 'Mode Sombre'}</span>
        </button>
      </div>
      <div className="flex-1 text-center hidden md:block">
        Inscrivez-vous et obtenez -20% sur votre première commande. <a href="#" className="underline font-semibold ml-1 hover:text-[#FF6B35] transition-colors">S'inscrire</a>
      </div>
      <div className="flex items-center gap-4">
        <Facebook size={14} className="cursor-pointer hover:text-[#FF6B35] transition-colors" />
        <Twitter size={14} className="cursor-pointer hover:text-[#FF6B35] transition-colors" />
        <Instagram size={14} className="cursor-pointer hover:text-[#FF6B35] transition-colors" />
        <Youtube size={14} className="cursor-pointer hover:text-[#FF6B35] transition-colors" />
      </div>
    </div>
  );
};

export default TopBanner;
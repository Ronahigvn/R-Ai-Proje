import React from 'react';
import { Gamepad2, Briefcase, Zap, Target } from 'lucide-react';

const ModeSelector = ({ onSelectMode }) => {
  const handleModeClick = (mode) => {
    localStorage.setItem('userMode', mode);
    onSelectMode(mode);
  };
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
      <h2 className="text-4xl font-bold mb-4 text-white italic text-center">
        Nasıl Bir Macera İstiyorsun?
      </h2>
      <p className="text-gray-400 mb-12 text-center max-w-md">
        Öğrenme stilini seç, yolculuğun ona göre şekillensin. Merak etme, dilediğin zaman değiştirebilirsin.
      </p>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
       
        <button 
          
          onClick={() => handleModeClick('fun')}
          className="group relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 p-8 rounded-[2.5rem] hover:scale-105 transition-all duration-300 text-left"
        
          
        >
          <div className="flex justify-between items-start mb-6">
            <div className="bg-purple-500 p-3 rounded-2xl shadow-lg shadow-purple-500/40">
              <Gamepad2 size={32} className="text-white" />
            </div>
            <span className="bg-purple-500/10 text-purple-400 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/20">
              HİKAYE ODAKLI
            </span>
          </div>
          <h3 className="text-3xl font-black mb-3 text-white">FUN MODE</h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            C# dünyasını bir oyun gibi keşfet. Görevleri yap, canavarları kodla yen ve XP toplayarak rütbe atla!
          </p>
          <ul className="space-y-2 text-sm text-purple-300/80">
            <li className="flex items-center gap-2"><Zap size={14} /> Oyunlaştırma & Rozetler</li>
            <li className="flex items-center gap-2"><Zap size={14} /> Hikaye Modu</li>
          </ul>
        </button>


        <button 
          
          onClick={() => handleModeClick('pro')}
          className="group relative overflow-hidden bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 p-8 rounded-[2.5rem] hover:scale-105 transition-all duration-300 text-left"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="bg-cyan-500 p-3 rounded-2xl shadow-lg shadow-cyan-500/40">
              <Briefcase size={32} className="text-white" />
            </div>
            <span className="bg-cyan-500/10 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/20">
              KARİYER ODAKLI
            </span>
          </div>
          <h3 className="text-3xl font-black mb-3 text-white">PRO MODE</h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Doğrudan teknik odaklı, temiz kod prensipleriyle (Clean Code) profesyonel mülakatlara hazırlan.
          </p>
          <ul className="space-y-2 text-sm text-cyan-300/80">
            <li className="flex items-center gap-2"><Target size={14} /> Teknik Dokümantasyon</li>
            <li className="flex items-center gap-2"><Target size={14} /> Kurumsal Projeler</li>
          </ul>
        </button>
      </div>
    </div>
  );
};

export default ModeSelector;
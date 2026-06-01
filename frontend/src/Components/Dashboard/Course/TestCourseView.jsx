import React, { useState } from 'react';
import { ChevronLeft, Zap, Heart, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const TestCourseView = ({ testId, user, setUserData, onBack }) => {
  const [selected, setSelected] = useState(null);

  
  const testData = {
    potions: { title: "Veri Tipleri İksiri", q: "Metin saklamak için hangi büyü (tip) uygundur?", options: ["int", "string", "bool"], correct: 1, rewardXP: 100, rewardHP: 20 },
    gates: { title: "Karar Kapıları", q: "Şart sağlanmazsa hangi blok çalışır?", options: ["if", "else", "for"], correct: 1, rewardXP: 250, rewardHP: 50 }
  };

  const current = testData[testId];

  const handleComplete = () => {
    if (selected === current.correct) {
      const today = new Date().toDateString();
      const newHp = Math.min(100, (user.hp || 100) + current.rewardHP);
      
     
      setUserData({ 
        ...user, 
        xp: (user.xp || 0) + current.rewardXP, 
        hp: newHp,
        lastStudyDate: today 
      });
      
      toast.success(`Bonus Kazanıldı! +${current.rewardXP} XP ve +${current.rewardHP} HP ✨`);
      onBack(); // Dashboard'a döner
    } else {
      toast.error("Büyü başarısız oldu, tekrar dene!");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6">
      <button onClick={onBack} className="absolute top-10 left-10 text-gray-500 hover:text-white flex items-center gap-2 font-black italic uppercase text-xs transition-all">
        <ChevronLeft size={16}/> VAZGEÇ
      </button>

      <div className="w-full max-w-xl bg-[#0f172a] border border-purple-500/30 rounded-[3rem] p-10 text-center shadow-2xl animate-in zoom-in-95">
        <div className="flex justify-center mb-6 text-purple-400"><Zap size={48} fill="currentColor" /></div>
        <h1 className="text-2xl font-black italic uppercase mb-4 tracking-tighter text-purple-400">{current.title}</h1>
        <p className="text-gray-400 mb-10 italic">"Bu mini görevi tamamlayarak iksirini kazan!"</p>
        
        <h2 className="text-xl font-bold mb-8 italic">"{current.q}"</h2>
        
        <div className="space-y-3 mb-10">
          {current.options.map((opt, i) => (
            <button key={i} onClick={() => setSelected(i)} className={`w-full p-5 rounded-2xl border-2 transition-all font-bold text-left flex items-center gap-4 ${selected === i ? 'border-purple-500 bg-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
              <div className={`w-8 h-8 rounded-full border-2 ${selected === i ? 'bg-purple-400 border-white' : 'border-white/20'}`} />
              {opt}
            </button>
          ))}
        </div>

        <button onClick={handleComplete} className="w-full bg-purple-600 py-6 rounded-3xl font-black text-xl shadow-[0_8px_0_rgb(126,34,206)] active:translate-y-1 active:shadow-none transition-all uppercase italic">
          BÜYÜYÜ TAMAMLA 🧪
        </button>
      </div>
    </div>
  );
};

export default TestCourseView;
import React, { useState } from 'react';
import { Sword, Shield, Star, Play, ChevronRight, MessageSquare, Zap, ArrowLeft } from 'lucide-react';


const FunLesson = ({ user, setUserData, onBack }) => {
    
    const [isAttacking, setIsAttacking] = useState(false);
    const [showCrit, setShowCrit] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [mode, setMode] = useState('theory'); 

    const [lessonData] = useState({
        title: "C# Değişkenler Büyüsü",
        xpReward: 150, 
        theory: "Değişkenler, kod dünyasındaki sihirli iksir şişeleridir. İçlerine sayı, metin veya iksir koyabilirsin!",
        codeExample: "int iksirSayisi = 5;\nstring iksirIsmi = 'Can İksiri';",
        quiz: {
            q: "C# dilinde tam sayıları saklamak için hangi 'kavanoz' (tip) kullanılır?",
            options: ["string", "int", "bool", "void"],
            correct: 1
        }
    });

    
    const handleAttack = (selectedIndex) => {
        if (selectedIndex === lessonData.quiz.correct) {
            
            setIsAttacking(true);
            setTimeout(() => setShowCrit(true), 300);
            
            setTimeout(() => {
                setIsAttacking(false);
                setShowCrit(false);
                
                
                setUserData(prev => ({
                    ...prev,
                    xp: prev.xp + lessonData.xpReward,
                    level: Math.floor((prev.xp + lessonData.xpReward) / 1000) + 1 
                }));

                alert(`Canavar Yenildi! +${lessonData.xpReward} XP Kazanıldı!`);
                onBack(); 
            }, 1500);
        } else {
            
            setIsShaking(true);
            setUserData(prev => ({ ...prev, hp: Math.max(0, prev.hp - 10) })); 
            setTimeout(() => setIsShaking(false), 500);
        }
    };

    return (
        <div className={`min-h-screen bg-[#020617] text-white p-4 md:p-8 overflow-hidden transition-all ${isShaking ? 'animate-shake' : ''}`}>
            
            
            <div className="max-w-5xl mx-auto flex justify-between items-center mb-12 bg-white/5 p-6 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-md relative z-10">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all mr-2">
                        <ArrowLeft size={20} className="text-gray-400" />
                    </button>
                    <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Sword size={32} className={isAttacking ? 'animate-spin' : ''} />
                    </div>
                    <div>
                        <h4 className="font-black text-xl tracking-wide uppercase italic">{user?.displayName || "RONAHI"}</h4>
                        <div className="flex items-center gap-2">
                            <div className="w-48 h-3 bg-white/10 rounded-full overflow-hidden border border-white/5">
                                <div 
                                    className="h-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-500" 
                                    style={{ width: `${user?.hp || 100}%` }}
                                ></div>
                            </div>
                            <span className="text-[10px] text-purple-400 font-black tracking-widest uppercase">HP: {user?.hp}/100</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="px-4 py-2 bg-purple-600/20 rounded-xl border border-purple-500/30 flex items-center gap-2">
                        <Zap size={16} className="text-purple-400" />
                        <span className="font-black text-sm">{user?.xp} XP</span>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto relative">
               
                {isAttacking && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
                        <div className="w-[400px] h-2 bg-white shadow-[0_0_50px_#a855f7] rotate-45 animate-pulse" />
                    </div>
                )}

                <div className={`grid md:grid-cols-3 gap-8 transition-all duration-500 ${isAttacking ? 'scale-95 blur-sm' : 'scale-100'}`}>
                    
                    <div className="md:col-span-2 space-y-6">
                        {mode === 'theory' ? (
                            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-2xl">
                                <h2 className="text-4xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 uppercase italic tracking-tighter">
                                    {lessonData.title}
                                </h2>
                                <p className="text-xl text-gray-300 italic leading-relaxed mb-8 border-l-4 border-purple-500 pl-6">"{lessonData.theory}"</p>
                                <div className="bg-[#020617] p-8 rounded-[2rem] border-2 border-purple-500/20 font-mono text-lg shadow-inner">
                                    <pre className="text-pink-400"><code>{lessonData.codeExample}</code></pre>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-red-900/10 p-10 rounded-[2.5rem] border-2 border-red-500/30 shadow-[0_0_40px_rgba(239,68,68,0.1)]">
                                <h2 className="text-2xl font-black mb-8 uppercase tracking-widest text-red-500 italic">DÜŞMANIN SORUSU:</h2>
                                <h3 className="text-2xl font-bold mb-10 text-white">"{lessonData.quiz.q}"</h3>
                                <div className="grid gap-4">
                                    {lessonData.quiz.options.map((opt, i) => (
                                        <button 
                                            key={i}
                                            onClick={() => handleAttack(i)}
                                            className="group relative p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-red-600/20 hover:border-red-500 transition-all text-left overflow-hidden"
                                        >
                                            <div className="flex items-center justify-between relative z-10">
                                                <span className="font-black italic uppercase tracking-wider text-gray-300 group-hover:text-white">{opt}</span>
                                                <Sword size={20} className="opacity-0 group-hover:opacity-100 transition-all text-red-400 -rotate-45" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    
                    <div className="space-y-6">
                        <div className="bg-black/40 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-md shadow-xl">
                            <h3 className="font-black text-xs tracking-[.4em] mb-8 flex items-center gap-2 text-gray-500 uppercase">
                                <Play size={14} fill="currentColor" /> Görev Durumu
                            </h3>
                            <div className="space-y-4">
                                <div className={`p-5 rounded-2xl border transition-all ${mode === 'theory' ? 'bg-purple-500/20 border-purple-500 shadow-lg' : 'bg-white/5 border-white/5 opacity-50'}`}>
                                    <span className="text-sm font-black italic uppercase tracking-widest">1. Parşömeni Oku</span>
                                </div>
                                <div className={`p-5 rounded-2xl border transition-all ${mode === 'battle' ? 'bg-red-500/20 border-red-500 shadow-lg' : 'bg-white/5 border-white/5 opacity-50'}`}>
                                    <span className="text-sm font-black italic uppercase tracking-widest">2. Canavarı Hak Et</span>
                                </div>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => setMode(mode === 'theory' ? 'battle' : 'theory')}
                            className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-[2rem] font-black text-xl shadow-2xl shadow-purple-900/40 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-[0.2em] italic text-white"
                        >
                            {mode === 'theory' ? "Savaşa Hazırlan! ⚔️" : "Geri Çekil 🛡️"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FunLesson;
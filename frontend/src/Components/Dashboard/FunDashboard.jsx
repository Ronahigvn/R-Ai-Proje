import React from 'react';
import { Trophy, Star, BookOpen, Flame, ChevronRight, Layout, Zap, Settings, Terminal, Shield, Cpu, Heart } from 'lucide-react';
import { fun_quest_verileri } from '../../Veriler/FunMode/questData';
import { generateAiRecommendation } from '../../Services/aiAnaliz';

const FunDashboard = ({ user, wrongAnswersPool, onStartCourse, onStartTest = () => console.warn("onStartTest bağlı değil!"), onSettings }) => {
    
   
    const allQuests = fun_quest_verileri.flatMap(cat => cat.quests);
    const userData = user;
    
    
    const currentCategoryIndex = Math.min(Math.floor(((user?.level || 1) - 1) / 3), 9);
    const currentCategory = fun_quest_verileri[currentCategoryIndex] || fun_quest_verileri[0];

   
    const nextQuest = currentCategory.quests[0]; 
    
    
    const availablePool = allQuests.filter((_, index) => index < (userData?.level || 1));

    
    const aiReport = generateAiRecommendation(wrongAnswersPool, fun_quest_verileri);
    
    const badgeList = [
    { id: 'first_step', icon: <Star size={32} />, color: 'text-yellow-400', label: 'Keşif Başladı', desc: 'İlk 6 konuyu fethettin!' },
    { id: 'warrior', icon: <Zap size={32} />, color: 'text-purple-400', label: 'Kod Savaşçısı', desc: '12 konuyu geride bıraktın!' },
    { id: 'streak_3', icon: <Flame size={32} />, color: 'text-orange-500', label: 'Mantık Ustası', desc: '18 konuluk maraton bitti!' },
    { id: 'master', icon: <Trophy size={32} />, color: 'text-blue-400', label: 'Efsanevi', desc: '24 konunun tamamını mühürledin!' }
];

    return (
        <div className="min-h-screen bg-[#020617] text-white p-6 md:p-10 font-sans animate-in fade-in duration-700 custom-scrollbar-purple">
            
            
            <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 relative z-20">
                <div>
                    <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white">
                        SELAM, <span className="text-purple-500 drop-shadow-[0_0_10px_#a855f7]">{user?.displayName?.toUpperCase() || "TÜRKAN"}</span>! ⚔️
                    </h1>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Zırh Senkronizasyonu: %100</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="px-6 py-3 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center gap-3 shadow-lg backdrop-blur-md">
                        <Zap className="text-purple-400" fill="currentColor" size={20} />
                        <span className="font-black text-xl tracking-tighter">{user?.xp || 0} XP</span>
                    </div>
                    <div className="px-6 py-3 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-3 backdrop-blur-md">
                        <Star className="text-yellow-400" fill="currentColor" size={20} />
                        <span className="font-black text-xl tracking-tighter text-yellow-500">LVL {user?.level || 1}</span>
                    </div>
                    <button onClick={onSettings} className="p-4 bg-white/5 hover:bg-purple-600/20 rounded-2xl border border-white/10 transition-all group">
                        <Settings size={24} className="group-hover:rotate-90 transition-transform duration-500 text-gray-400 group-hover:text-purple-400" />
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                
                <div className="lg:col-span-2 space-y-8">
                   
                   

{/*R-Ai kısmı */}
<section className={`bg-black/60 border-2 rounded-[2.5rem] p-8 font-mono relative overflow-hidden group shadow-2xl transition-all duration-500 ${aiReport.alert ? 'border-red-500/30' : 'border-purple-900/40'}`}>
    
    
    {aiReport.alert && <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none" />}

    <div className="flex items-center justify-between mb-6 border-b border-purple-900/20 pb-4 relative z-10">
        <div className={`flex items-center gap-2 uppercase font-black text-[11px] tracking-widest ${aiReport.color}`}>
            <Cpu size={14} className={aiReport.alert ? "animate-spin" : "animate-spin-slow"} /> 
            R-Ai ANALİZ: {aiReport.status}
        </div>
        <div className="text-[10px] font-bold text-gray-500 italic">
            KARARLILIK: %{aiReport.stability}
        </div>
    </div>

    <div className="space-y-4 relative z-10">
       
        <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-md text-[9px] font-black ${aiReport.alert ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                {aiReport.topic}
            </div>
            {aiReport.alert && (
                <span className="text-[10px] text-red-500 animate-bounce font-black uppercase">! KRİTİK VERİ SIZINTISI</span>
            )}
        </div>

        
        <p className="text-white/80 leading-relaxed italic text-[14px] border-l-2 border-purple-500/30 pl-4 bg-purple-500/5 py-3 rounded-r-xl">
            "{aiReport.message}"
        </p>

       
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-4">
            <div 
                className={`h-full transition-all duration-1000 ${aiReport.stability < 50 ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${aiReport.stability}%` }}
            />
        </div>
    </div>
</section>

                    
                    <section className="p-10 rounded-[3.5rem] border border-purple-500/30 bg-gradient-to-br from-purple-900/20 via-[#0a0a1a] to-black relative overflow-hidden group shadow-2xl transition-all hover:border-purple-500/50">
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <Shield size={14} className="text-purple-500" />
                                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-purple-400">Aktif Kategori: {currentCategoryIndex + 1}/10</span>
                            </div>
                            <h2 className="text-5xl font-black mb-6 italic uppercase tracking-tighter text-white drop-shadow-sm">
                                {currentCategory.category}
                            </h2>
                            <p className="text-gray-400 max-w-lg mb-10 text-[16px] font-medium leading-relaxed italic">
                                "{nextQuest.lore}"
                            </p>
                            <button 
                                onClick={() => onStartCourse(currentCategoryIndex)} 
                                className="group relative flex items-center justify-center gap-4 px-12 py-6 rounded-[2rem] font-black text-white 
                                           bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-600 
                                           shadow-[0_10px_0_rgb(88,28,135),0_20px_40px_rgba(168,85,247,0.4)] 
                                           hover:shadow-[0_5px_0_rgb(88,28,135),0_10px_20px_rgba(168,85,247,0.6)] 
                                           active:shadow-none active:translate-y-[10px] 
                                           transition-all duration-150 uppercase italic tracking-[0.2em] text-xl overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                <span className="relative z-10">MACERAYA ATIL</span>
                                <ChevronRight size={28} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>
                        <Layout className="absolute -right-16 -bottom-16 size-80 opacity-[0.03] text-purple-500 rotate-12" />
                    </section>

                   
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    
    
    <div 
        onClick={() => onStartTest('potions')} 
        className="cursor-pointer p-8 bg-white/[0.03] border border-white/5 rounded-[2.5rem] flex justify-between items-center hover:bg-purple-600/10 hover:border-purple-500/30 transition-all group active:scale-95 text-left"
    >
        <div className="flex items-center gap-5">
            <div className="p-4 bg-purple-500/20 rounded-2xl text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-inner border border-white/5">
                <BookOpen size={24} />
            </div>
            <div>
                <div className="font-black text-lg text-white group-hover:text-purple-200 uppercase italic tracking-tighter">
                    İksir Laboratuvarı
                </div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1 opacity-60">
                    Bellek yönetimini mühürle.
                </div>
            </div>
        </div>
        <div className="text-right flex flex-col items-end">
            <span className="text-sm font-black text-purple-500 italic block font-mono">100 XP</span>
            <Zap size={14} className="text-yellow-500 mt-1" />
        </div>
    </div>

    
    <div 
        onClick={() => onStartTest('heal_quest')}
        className="cursor-pointer p-8 bg-gradient-to-br from-red-900/40 to-black border border-red-500/20 rounded-[2.5rem] flex justify-between items-center group hover:border-red-500/50 transition-all relative overflow-hidden active:scale-95"
    >
       
        <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>

        <div className="flex items-center gap-5 relative z-10">
            <div className="p-4 bg-red-500/20 rounded-2xl text-red-500 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <Heart size={28} fill="currentColor" />
            </div>
            <div className="text-left">
                <div className="font-black text-lg text-white uppercase italic tracking-tighter">SİBER ŞİFA RİTÜELİ</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 italic">Canını tazele!</div>
            </div>
        </div>
        
        <div className="text-right relative z-10 flex flex-col items-end">
            <span className="text-[8px] font-black text-red-400 uppercase tracking-widest mb-1 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">GÜNDE 1 KEZ</span>
            <Zap size={14} className="text-yellow-500" />
        </div>
    </div>
</div>
                </div>

               
                <div className="space-y-8">
                    <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[3rem] backdrop-blur-xl shadow-2xl">
                        <h3 className="text-lg font-black mb-8 italic flex items-center gap-3 uppercase tracking-tighter">
                            <Trophy className="text-yellow-500" size={24} /> Envanterin
                        </h3>
                        
<div className="grid grid-cols-2 gap-4">
    {badgeList.map((badge, i) => {
        const isUnlocked = user?.badges?.includes(badge.id);
        return (
            <div key={i} className="relative group p-5 rounded-3xl flex flex-col items-center justify-center border-2 transition-all duration-700 
                ${isUnlocked ? 'bg-purple-500/10 border-purple-500/30' : 'bg-black/20 border-white/5 opacity-20'}">
                
               
                <div className={`mb-2 ${isUnlocked ? badge.color : 'text-gray-600'}`}>
                    {React.cloneElement(badge.icon, { size: 32, fill: isUnlocked ? "currentColor" : "none" })}
                </div>

                
                <span className="text-[9px] font-black uppercase tracking-widest text-center">{badge.label}</span>

                
                {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/95 rounded-3xl p-3 text-center border border-white/10 z-10">
                        <span className="text-[9px] font-black text-purple-400 uppercase leading-tight italic">
                            {badge.desc}
                        </span>
                    </div>
                )}
            </div>
        );
    })}
</div>
  </div>

                  

<div className="bg-white/5 border border-white/10 p-6 rounded-[2.5rem] relative overflow-hidden group">
    
    {user.streak > 0 && (
        <div className="absolute inset-0 bg-orange-500/5 animate-pulse" />
    )}
    
    <div className="flex items-center gap-2 mb-4 relative z-10">
        <Flame 
            size={20} 
            className={user.streak > 0 ? "text-orange-500 fill-orange-500 animate-bounce" : "text-gray-600"} 
        />
        <span className="text-[10px] font-black uppercase tracking-widest text-white/80">SAVAŞ SERİSİ</span>
    </div>

    <div className="flex items-baseline gap-2 relative z-10">
        <span className={`text-6xl font-black italic tracking-tighter ${user.streak > 0 ? "text-white" : "text-gray-700"}`}>
            {user.streak || 0}
        </span>
        <span className="text-xl font-black uppercase italic text-gray-500 tracking-tighter">GÜN</span>
    </div>
</div>
                </div>
            </main>
        </div>
    );
};

export default FunDashboard;
import React, { useState, useEffect } from 'react';
import { 
    Cpu, Settings, ShieldAlert, BarChart3, Database, XCircle, CheckCircle2, ArrowRight
} from 'lucide-react'; 
import YetkinlikMatrisi from "./Course/YetkinlikMatrisi";
import { generateAiRecommendation } from '../../Services/aiAnaliz'; 
import DiagnosticScanner from './DiagnosticScanner';

const ProDashboard = ({ user, onStartCourse, onSettings, wrongAnswersPool }) => {
    const [isErrorPoolOpen, setIsErrorPoolOpen] = useState(false);

    
    const aiReport = generateAiRecommendation(wrongAnswersPool);

    const calculateProgress = (val) => Math.min(Math.floor(val || 0), 100);
    
    

    
    const [skills, setSkills] = useState([
        { label: "Bellek Yönetimi (Stack/Heap)", value: 0, color: "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]" },
        { label: "Nesne Yönelimli Programlama", value: 0, color: "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]" },
        { label: "Algoritma Optimizasyonu", value: 0, color: "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]" }
    ]);

    useEffect(() => {
        const level = user?.level || 1;
        const totalErrors = wrongAnswersPool?.length || 0;

        
        if (user?.matrix?.syntax || user?.matrix?.logic || user?.matrix?.performance) {
            setSkills([
                { label: "Bellek Yönetimi (Stack/Heap)", value: calculateProgress(user?.matrix?.syntax), color: "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]" },
                { label: "Nesne Yönelimli Programlama", value: calculateProgress(user?.matrix?.logic), color: "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]" },
                { label: "Algoritma Optimizasyonu", value: calculateProgress(user?.matrix?.performance), color: "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]" }
            ]);
            return;
        }

       
        const updatedSkills = [
            { 
                label: "Bellek Yönetimi (Stack/Heap)", 
                value: Math.min(Math.max(55 + (level * 4) - (totalErrors * 1.5), 15), 95), 
                color: "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]" 
            },
            { 
                label: "Nesne Yönelimli Programlama", 
                value: Math.min(Math.max(42 + (level * 5) - (totalErrors * 2), 10), 92), 
                color: "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]" 
            },
            { 
                label: "Algoritma Optimizasyonu", 
                value: Math.min(Math.max(68 + (level * 3) - (totalErrors * 1), 20), 98), 
                color: "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]" 
            }
        ];

        setSkills(updatedSkills);
        localStorage.setItem('rAi_skills_data', JSON.stringify(updatedSkills));

    }, [user, wrongAnswersPool]);
    return (
        <div className="min-h-screen bg-black text-cyan-500 font-mono p-6 md:p-10 relative overflow-hidden custom-scrollbar-cyan">
            
            <div className="scanline-effect"></div>
            <div className="scanline-moving"></div>

            <div className="max-w-7xl mx-auto relative z-10 animate-in fade-in duration-700">
                
                
                <header className="flex justify-between items-center border-b border-cyan-900/50 pb-8 mb-12">
                    <div className="flex items-center gap-4">
                        <div className="bg-cyan-500/10 p-3 rounded-lg border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                            <Cpu size={32} className="animate-pulse" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tighter uppercase text-white">RCODE </h1>
                            <div className="flex items-center gap-2 text-[10px] text-cyan-800">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                                <span>SİSTEM AKTİF</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setIsErrorPoolOpen(true)}
                            className="relative p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all group"
                        >
                            <ShieldAlert size={24} />
                            {wrongAnswersPool?.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                                    {wrongAnswersPool.length}
                                </span>
                            )}
                        </button>
                        <button onClick={onSettings} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-cyan-500/10 transition-all group">
                            <Settings size={24} className="group-hover:rotate-90 transition-transform duration-500" />
                        </button>
                    </div>
                </header>

                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-[#0a0a0a]/80 border border-cyan-900/40 p-6 rounded-[2rem] backdrop-blur-md relative overflow-hidden group">
                        <div className="text-[10px] text-cyan-800 mb-2 uppercase font-black tracking-widest">SİSTEM OPERATÖRÜ</div>
                        <div className="text-xl font-bold text-white italic">{user?.displayName || "RONAHI"}</div>
                    </div>
                    
                    <div className="bg-[#0a0a0a]/80 border border-cyan-900/40 p-6 rounded-[2rem] backdrop-blur-md relative overflow-hidden group">
                        <div className="text-[10px] text-cyan-800 mb-2 uppercase font-black tracking-widest">Çalışma Süresi</div>
                        <div className="text-2xl font-black text-white italic">{user?.streak || 0} GÜN</div>
                    </div>

                    <div className="bg-[#0a0a0a]/80 border border-cyan-900/40 p-6 rounded-[2rem] backdrop-blur-md relative overflow-hidden group">
                        <div className="text-[10px] text-cyan-800 mb-2 uppercase font-black tracking-widest">Kararlılık Skoru</div>
                        <div className={`${(aiReport?.stability || 100) < 70 ? 'text-red-500' : 'text-cyan-400'} text-2xl font-black italic`}>
                            %{aiReport?.stability || 100} Tamamlandı
                        </div>
                    </div>
                </div>

                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    <div className="lg:col-span-2 bg-[#050505] border border-cyan-900/30 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
                        <div className="flex items-center gap-3 mb-8">
                            <BarChart3 size={20} className="text-cyan-500" />
                            <h2 className="text-lg font-black uppercase tracking-tighter italic">Stratejik Yetkinlik Endeksi</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="relative">
                                <YetkinlikMatrisi user={user} />
                            </div>

                            <div className="space-y-8">
                                {skills.map((skill, i) => (
                                    <div key={i} className="space-y-3 group">
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                                            <span className="text-slate-500 group-hover:text-cyan-400 transition-colors">{skill.label}</span>
                                            <span className="text-cyan-500">%{skill.value}</span>
                                        </div>
                                        <div className="h-2 w-full bg-cyan-900/20 rounded-full overflow-hidden p-[1px] border border-white/5">
                                            <div 
                                                className={`h-full ${skill.color} transition-all duration-1000 rounded-full`} 
                                                style={{ width: `${skill.value}%` }} 
                                            />
                                        </div>
                                    </div>
                                ))}

                                
                                <div className="mt-6 pt-6 border-t border-white/5">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Database size={14} className="text-cyan-800" />
                                        <span className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">Aktivite Endeksi</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5 opacity-80">
                                        {[...Array(28)].map((_, i) => (
                                            <div key={i} className={`w-3 h-3 rounded-sm ${['bg-white/5', 'bg-cyan-950', 'bg-cyan-800', 'bg-cyan-500'][Math.floor(Math.random() * 4)]} transition-all hover:scale-125`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="space-y-6">
                        <DiagnosticScanner errorPool={wrongAnswersPool} />
                    </div>
                </div>

                
                <div className="bg-gradient-to-r from-cyan-950/20 via-[#050505] to-cyan-950/20 border border-cyan-500/20 p-16 rounded-[4rem] text-center relative overflow-hidden group mb-12">
                    <h2 className="text-4xl font-black mb-10 italic tracking-tighter uppercase text-white">
                        {wrongAnswersPool?.length === 0 ? "SİSTEM OPTİMİZE EDİLDİ" : "KRİTİK SAPMALAR TESPİT EDİLDİ"}
                    </h2>
                    
                    <button 
                        onClick={onStartCourse}
                        className="group relative bg-cyan-500 hover:bg-cyan-400 text-black font-black px-20 py-7 rounded-2xl transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95"
                    >
                        <span className="relative z-10 uppercase tracking-[0.3em] text-xl flex items-center gap-3">
                            Sistemi Başlat <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                        </span>
                    </button>
                </div>

                
                {isErrorPoolOpen && (
                    <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
                        <div className="w-full max-w-2xl bg-[#050505] border-2 border-red-500/30 rounded-[3rem] p-12 relative shadow-[0_0_100px_rgba(239,68,68,0.15)]">
                            <div className="flex justify-between items-center mb-10 border-b border-red-500/10 pb-8">
                                <div className="flex items-center gap-5 text-red-500 font-black italic uppercase">
                                    <ShieldAlert size={32} className="animate-pulse" />
                                    <h2>Teknik Eksiklik Havuzu</h2>
                                </div>
                                <button onClick={() => setIsErrorPoolOpen(false)} className="text-gray-600 hover:text-white p-2 bg-white/5 rounded-full">
                                    <XCircle size={32} />
                                </button>
                            </div>
                            <div className="space-y-5 max-h-[50vh] overflow-y-auto pr-6 custom-scrollbar-red">
                                {wrongAnswersPool?.length > 0 ? (
                                    wrongAnswersPool.map((item, idx) => (
                                        <div key={idx} className="bg-red-500/[0.03] border border-red-500/10 p-6 rounded-[1.5rem]">
                                            <span className="text-[10px] font-black text-red-400 uppercase tracking-widest opacity-70">Konu: {item.study}</span>
                                            <p className="text-sm text-white/90 italic my-3">"{item.q}"</p>
                                            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-red-500/10">
                                                <span className="text-[10px] text-red-500 font-bold line-through opacity-40">{item.userAnswer}</span>
                                                <ArrowRight size={12} className="text-gray-700" />
                                                <span className="text-[10px] text-green-500 font-black uppercase">{item.a[item.correct]}</span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-20 border-2 border-dashed border-cyan-900/20 rounded-[2.5rem]">
                                        <CheckCircle2 size={64} className="mx-auto text-cyan-500/20 mb-6" />
                                        <p className="text-cyan-800 italic font-black uppercase tracking-widest text-[11px]">Sistem Temiz.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div> 
    );
};

export default ProDashboard;
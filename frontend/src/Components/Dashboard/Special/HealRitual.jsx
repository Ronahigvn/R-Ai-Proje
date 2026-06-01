import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, ArrowLeft, ShieldCheck, BrainCircuit, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const HealRitual = ({ user, setUserData, onBack }) => {
    const [isActive, setIsActive] = useState(false);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState("Siber enerjiye odaklan şövalye...");

   
    const [isLocked, setIsLocked] = useState(false);
    const [timerText, setTimerText] = useState("");

    
    useEffect(() => {
        const checkLock = () => {
            const now = Date.now();
            const lastHeal = user?.lastHealTime || user?.lastHealTimestamp || 0;
            const twentyFourHours = 24 * 60 * 60 * 1000;

            if (lastHeal !== 0 && (now - lastHeal < twentyFourHours)) {
                setIsLocked(true); 
                
                const diff = twentyFourHours - (now - lastHeal);
                const h = Math.floor(diff / (1000 * 60 * 60));
                const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                setTimerText(`${h}sa ${m}dk`);
                setMessage("SİSTEM SOĞUTMA MODUNDA...");
            }
        };
        checkLock();
    }, [user]);

    
    const completeHeal = () => {
        const now = Date.now();
        setUserData(prev => ({ 
            ...prev, 
            hp: 100, 
            lastHealTimestamp: now,
            lastHealTime: now 
        }));
        
        localStorage.setItem('last_ritual_timestamp', now.toString());
        setMessage("SİSTEM %100: ZIRH MÜHÜRLENDİ!");
        
        toast.success("SİBER ŞİFA TAMAMLANDI!", {
            icon: '🛡️',
            style: { background: '#064e3b', color: '#fff', borderRadius: '12px' }
        });
    };

    
    const startRitual = () => {
        setIsActive(true);
        setMessage("Veritabanı senkronize ediliyor...");
        
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 40); 
    };

    
    useEffect(() => {
        if (progress === 100) {
            completeHeal();
        }
        
        if (progress === 30) setMessage("Nano-botlar zırhı onarıyor...");
        if (progress === 60) setMessage("Sistem çekirdeği soğutuluyor...");
        if (progress === 90) setMessage("Mühürler kontrol ediliyor...");
    }, [progress]);

    return (
        <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/10 via-transparent to-transparent animate-pulse" />

            <div className="relative z-10 max-w-lg w-full">
                
                <button onClick={onBack} className="group mb-8 flex items-center gap-3 text-gray-500 hover:text-white transition-all">
                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-red-500/20"><ArrowLeft size={18} /></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">Karargaha Dön</span>
                </button>

                
                {isLocked ? (
                    
                    <div className="p-10 bg-[#0f172a]/80 backdrop-blur-3xl border-2 border-red-500/50 rounded-[3.5rem] text-center shadow-2xl animate-in fade-in zoom-in duration-500">
                        <ShieldCheck size={64} className="text-red-500 mx-auto mb-6 animate-pulse" />
                        <h2 className="text-3xl font-black italic text-white uppercase mb-4 tracking-tighter">Mühürlü Protokol</h2>
                        <p className="text-gray-400 text-xs mb-8 font-bold italic tracking-widest leading-relaxed">
                            Siber hücrelerin yenilenmesi ve nano-botların şarj olması için beklemen gerekiyor.
                        </p>
                        <div className="bg-red-500/10 p-6 rounded-3xl border border-red-500/20 mb-8">
                            <span className="text-[10px] text-gray-500 block uppercase mb-2 tracking-widest">Yeniden Erişim Süresi:</span>
                            <span className="text-4xl font-black text-red-500 tracking-tighter font-mono">{timerText}</span>
                        </div>
                        <button onClick={onBack} className="w-full py-5 bg-white text-black font-black uppercase italic rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-xl">
                            KARARGAHA DÖN
                        </button>
                    </div>
                ) : (
                    
                    <div className={`p-1 bg-[#0f172a]/80 backdrop-blur-3xl rounded-[3.5rem] border-2 transition-all duration-700 ${
                        progress === 100 ? 'border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.2)]' : 'border-red-500/20 shadow-2xl'
                    }`}>
                        <div className="p-8 md:p-12 flex flex-col items-center text-center">
                            <div className="relative mb-12">
                                <div className={`relative p-10 rounded-full transition-all duration-500 shadow-2xl ${
                                    progress === 100 ? 'bg-cyan-500 text-black scale-110' : 'bg-red-500/10 text-red-500'
                                }`}>
                                    <Heart size={72} fill="currentColor" className={`${isActive && progress < 100 ? 'animate-ping' : ''}`} />
                                    {isActive && progress < 100 && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full backdrop-blur-sm border-4 border-red-500">
                                            <span className="text-2xl font-black italic tracking-tighter">%{progress}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2 mb-10">
                                <h1 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-3 justify-center">
                                    <Activity className="text-red-500" /> SİBER ŞİFA RİTÜELİ
                                </h1>
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-4">"{message}"</p>
                            </div>

                            {progress < 100 ? (
                                <button 
                                    disabled={isActive}
                                    onClick={startRitual}
                                    className={`w-full py-6 rounded-2xl font-black uppercase italic tracking-widest transition-all ${
                                        isActive ? 'bg-gray-800/50 text-gray-600' : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/20'
                                    }`}
                                >
                                    {isActive ? 'PROTOKOL ÇALIŞIYOR...' : 'SİSTEMLERİ YENİLE'}
                                </button>
                            ) : (
                                <button onClick={onBack} className="w-full py-6 bg-white text-black hover:bg-cyan-400 transition-colors rounded-2xl font-black uppercase italic tracking-widest">
                                    SAVAŞA GERİ DÖN
                                </button>
                            )}
                        </div>
                    </div>
                )}

                
                <div className="mt-10 flex items-center justify-center gap-4 text-gray-600">
                   <BrainCircuit size={18} className={isActive && !isLocked ? "text-cyan-500 animate-spin" : ""} />
                   <span className="text-[11px] font-black uppercase tracking-[0.2em]">Merkezi Güvenlik Protokolü Aktif</span>
                </div>
            </div>
        </div>
    );
};

export default HealRitual;
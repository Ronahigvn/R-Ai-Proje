import React, { useState, useEffect } from 'react';
import { 
    ChevronLeft, ChevronRight, Swords, Book, Mic, CheckCircle2, 
    Lock, Star, Trophy, Award, Zap, Heart, ShoppingBag, 
    Coins, Timer, Flame, Lightbulb, GraduationCap, Video, XCircle, RefreshCcw 
} from 'lucide-react';
import Confetti from 'react-confetti';
import toast from 'react-hot-toast';
import { fun_quest_verileri } from '../../../Veriler/FunMode/questData';
import Sertifika from '../../sertifika/Funsertifika';

const getMapIcon = (type, isLocked) => {
    if (isLocked) return <Lock size={20} className="text-slate-600" />;
    const iconBaseClass = "drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]";
    switch (type) {
        case 'book': return <Book size={24} className={`${iconBaseClass} text-green-100`} />;
        case 'mic': return <Mic size={24} className={`${iconBaseClass} text-blue-100`} />;
        case 'practice': return <Zap size={24} className={`${iconBaseClass} text-purple-100 animate-pulse`} />;
        case 'boss': return <GraduationCap size={28} className="text-yellow-400 animate-bounce" />;
        default: return <Star size={24} className={`${iconBaseClass} text-yellow-100`} />;
    }
};

const FunCourseView = ({ user, setUserData, onBack }) => {
    const allQuests = fun_quest_verileri.flatMap(cat => cat.quests);

    
    const [isAttacking, setIsAttacking] = useState(false);
    const [showCrit, setShowCrit] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [activeLesson, setActiveLesson] = useState(
        user?.level && user.level <= allQuests.length ? user.level - 1 : 0
    );
    const [showConfetti, setShowConfetti] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const [isBattling, setIsBattling] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [timeLeft, setTimeLeft] = useState("");

    
    const [funViewMode, setFunViewMode] = useState('rules'); 
    const [finalExamTime, setFinalExamTime] = useState(1500); 
    const [currentFinalQuestion, setCurrentFinalQuestion] = useState(0);
    const [finalAnswers, setFinalAnswers] = useState({});
    const [finalStats, setFinalStats] = useState({ correct: 0, wrong: 0, score: 0 });
    const [showCertModal, setShowCertModal] = useState(false);

    
    const currentHP = user?.hp ?? 100;
    const currentXP = user?.xp || 0;
    const currentScore = user?.score || 0;
    const currentCombo = user?.combo || 0;

    
    useEffect(() => {
        if (currentHP > 0) return;

        const timer = setInterval(() => {
            const now = Date.now();
            const nextHeal = (user?.lastHealTime || now) + (6 * 60 * 60 * 1000);
            const diff = nextHeal - now;

            if (diff <= 0) {
                setTimeLeft("Sistem Yenilendi!");
                clearInterval(timer);
            } else {
                const hours = Math.floor(diff / (1000 * 60 * 60));
                const mins = Math.floor((diff / (1000 * 60)) % 60);
                const secs = Math.floor((diff / 1000) % 60);
                setTimeLeft(`${hours}s ${mins}d ${secs}s`);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [currentHP, user?.lastHealTime]);

    
    useEffect(() => {
        let finalTimer;
        if (isBattling && activeLesson === allQuests.length - 1 && funViewMode === 'battle' && finalExamTime > 0) {
            finalTimer = setInterval(() => setFinalExamTime(prev => prev - 1), 1000);
        } else if (finalExamTime === 0 && funViewMode === 'battle') {
            handleFinalFinish();
        }
        return () => clearInterval(finalTimer);
    }, [isBattling, activeLesson, funViewMode, finalExamTime]);

    const handleStartBattle = () => {
        if (currentHP <= 0) {
            toast.error(`Zırhın parçalanmış! Yenilenme süresi: ${timeLeft}`, { icon: '⏳' });
            return;
        }
        setIsBattling(true);
        
        
        if (activeLesson === allQuests.length - 1) {
            setFunViewMode('rules');
            toast.success("Kıdemli Şövalye Final Meydan Okuması Başladı! 🛡️");
        } else {
            toast.success(`${allQuests[activeLesson].name} savaşı başladı! ⚔️`);
        }
    };

    const handleLevelUp = () => {
        if (selectedAnswer === null) {
            toast.error("Önce bir büyü seçmelisin!");
            return;
        }

        const currentQuest = allQuests[activeLesson];

        if (selectedAnswer === currentQuest.boss_quiz.correct) {
            setIsAttacking(true);
            setTimeout(() => setShowCrit(true), 300);
            const totalGain = 500 + (currentCombo * 100);

            setTimeout(() => {
                setIsAttacking(false);
                setShowCrit(false);
                setSelectedAnswer(null);
                setShowConfetti(true);
                
                const nextLevel = (user?.level || 1) + 1;
                
                
                setUserData({
                    ...user, 
                    level: nextLevel, 
                    xp: currentXP + 250, 
                    score: currentScore + totalGain, 
                    combo: currentCombo + 1
                });
                
                if (activeLesson === allQuests.length - 1) {
                    setIsBattling(false);
                    setIsFinished(true);
                    toast.success("EFSANEVİ ZAFER! Tüm konuları bitirdin! 🏆");
                } else {
                    setActiveLesson(prev => prev + 1);
                    setIsBattling(false);
                    toast.success("Canavar Yenildi! Yeni Bilgi Keşfedildi. ✨");
                }
                setTimeout(() => setShowConfetti(false), 3000);
            }, 1200);
        } else {
            
            setIsShaking(true);
            const newHp = Math.max(0, currentHP - 25);
            
            setUserData(prev => ({
                ...prev,
                hp: newHp,
                combo: 0,
                lastHealTime: newHp <= 0 ? Date.now() : prev.lastHealTime,
                wrongAnswersPool: [...(prev.wrongAnswersPool || []), {
                    q: currentQuest.boss_quiz.q,
                    topic: currentQuest.name,
                    correct: currentQuest.boss_quiz.options[currentQuest.boss_quiz.correct]
                }]
            }));

            setTimeout(() => setIsShaking(false), 500);
            if (newHp <= 0) {
                setIsBattling(false);
                toast.error("Zırhın iflas etti! Siber şifa ritüeli veya dinlenme gerek.");
            } else {
                toast.error("Büyü Başarısız! Canavar karşı saldırı yaptı.", { icon: '💥' });
            }
        }
    };

    
    const handleFinalFinish = () => {
        let correctCount = 0;
        const finalQuestions = allQuests[allQuests.length - 1].questions || [];

        finalQuestions.forEach((q, idx) => {
            if (finalAnswers[idx] === q.correct) {
                correctCount++;
            }
        });

        const finalScore = (correctCount / finalQuestions.length) * 100;
        setFinalStats({
            correct: correctCount,
            wrong: finalQuestions.length - correctCount,
            score: finalScore
        });

        if (finalScore >= 60) {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 5000);
        }
        setFunViewMode('result');
    };

   
    const handleRetryFinal = () => {
        setFinalExamTime(1500);
        setFinalAnswers({});
        setCurrentFinalQuestion(0);
        setFunViewMode('rules');
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex overflow-hidden font-sans italic">
            {showConfetti && <Confetti />}
            
            
            <aside className={`transition-all duration-500 bg-[#050510] border-r border-purple-900/30 flex flex-col items-center py-8 relative z-[80] ${isMenuOpen ? 'w-80 opacity-100' : 'w-0 opacity-0'}`}>
                <button onClick={onBack} className="self-start ml-6 mb-8 text-purple-400/50 hover:text-white flex items-center gap-2 font-black text-[10px] tracking-widest transition-all">
                    <ChevronLeft size={16}/> KALE
                </button>
                <div className="flex-1 w-full overflow-y-auto px-4 custom-scrollbar-purple">
                    <div className="flex flex-col items-center gap-12 relative py-10">
                        <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-[2px] bg-white/5" />
                        {allQuests.map((node, index) => {
                            const isLocked = index + 1 > (user?.level || 1);
                            const isCompleted = index + 1 < (user?.level || 1);
                            const isActive = activeLesson === index;
                            return (
                                <div key={index} className="relative flex flex-col items-center w-full">
                                    <button 
                                        disabled={isLocked}
                                        onClick={() => { setActiveLesson(index); setIsBattling(false); }} 
                                        className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all relative z-10
                                            ${isActive ? 'bg-purple-600 border-white scale-110 shadow-[0_0_20px_#a855f7]' : 
                                              isCompleted ? 'bg-green-500/20 border-green-500/50 text-green-400' : 
                                              'bg-white/5 border-white/10 opacity-40'}`}
                                    >
                                        {getMapIcon(index === allQuests.length - 1 ? 'boss' : 'book', isLocked)} 
                                        {isCompleted && <div className="absolute -top-1 -right-1 bg-green-500 text-black rounded-full p-0.5"><CheckCircle2 size={12} strokeWidth={4}/></div>}
                                    </button>
                                    <span className={`mt-2 text-[9px] font-black uppercase tracking-tighter text-center px-2 ${isActive ? 'text-white' : 'text-white/20'}`}>{node.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </aside>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`fixed top-1/2 -translate-y-1/2 z-[110] p-2 bg-purple-600 rounded-r-xl transition-all ${isMenuOpen ? 'left-80' : 'left-0'}`}>
                <ChevronLeft size={20} className={!isMenuOpen ? "rotate-180" : ""} />
            </button>

            <main className="flex-1 p-8 flex flex-col items-center relative overflow-y-auto custom-scrollbar-purple">
                
                <div className="w-full max-w-4xl flex justify-between items-center mb-10 bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 shadow-2xl relative z-50">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-xl font-black shadow-lg">L{user?.level || 1}</div>
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-tight text-white/90">{user?.displayName?.split(' ')[0] || "ŞÖVALYE"}</h3>
                            <div className="flex gap-3 text-[10px] font-black uppercase text-purple-400">
                                <span className="flex items-center gap-1"><Coins size={12}/> {currentXP} XP</span>
                                {currentCombo > 1 && <span className="text-orange-500 animate-pulse">x{currentCombo} KOMBO</span>}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-2 text-red-500 font-black text-xs uppercase tracking-widest">
                            <Heart size={14} fill="currentColor" className={currentHP < 30 && currentHP > 0 ? "animate-ping" : ""} /> 
                            HP: {currentHP}
                        </div>
                        <div className="w-40 h-2 bg-gray-900 rounded-full border border-white/5 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-500" style={{ width: `${currentHP}%` }} />
                        </div>
                        {currentHP <= 0 && <span className="text-[9px] text-gray-500 animate-pulse font-mono tracking-tighter">YENİLENME: {timeLeft}</span>}
                    </div>
                </div>

                {isFinished ? (
                    <div className="w-full max-w-xl bg-white/5 border-4 border-yellow-500/30 rounded-[3rem] p-12 text-center shadow-2xl backdrop-blur-xl animate-in zoom-in-95 mt-20">
                        <Award size={80} className="mx-auto text-yellow-500 mb-6 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
                        <h1 className="text-4xl font-black italic uppercase mb-2">EFSANEVİ MEZUN!</h1>
                        <p className="text-cyan-400 font-black text-xl mb-8 tracking-widest font-mono">TOPLAM PUAN: {currentScore}</p>
                        <button onClick={onBack} className="bg-yellow-500 text-black px-10 py-4 rounded-full font-black uppercase italic shadow-lg hover:scale-105 transition-all">KALE'YE DÖN 🏆</button>
                    </div>
                ) : isBattling ? (
                    
                    activeLesson === allQuests.length - 1 ? (
                        <div className="w-full max-w-4xl space-y-8 animate-in fade-in zoom-in duration-500">
                            
                            
                            {funViewMode === 'rules' && (
                                <div className="bg-[#0a0a1a] border border-yellow-500/30 rounded-[3rem] p-12 text-center space-y-10 relative overflow-hidden shadow-2xl">
                                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
                                    <Trophy size={100} className="text-yellow-500 mx-auto animate-pulse" />
                                    <div className="space-y-4">
                                        <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter">Kıdemli Şövalye Sertifikasyon Sınavı</h1>
                                        <p className="text-gray-400 text-sm max-w-lg mx-auto font-mono">R-Ai krallığındaki tüm görevleri tamamladın. Şimdi zindanın son katındaki 25 kadim soruyla yüzleşme vakti!</p>
                                    </div>
                                    <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6 text-left">
                                        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 hover:border-yellow-500/30 transition-all">
                                            <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-500"><Timer size={24} /></div>
                                            <div>
                                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Kalan Enerji</p>
                                                <p className="text-white text-lg font-black italic">25 Dakika</p>
                                            </div>
                                        </div>
                                        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 hover:border-cyan-500/30 transition-all">
                                            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500"><Swords size={24} /></div>
                                            <div>
                                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono">Düşman Dalgaları</p>
                                                <p className="text-white text-lg font-black italic">25 Kadim Soru</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-4">
                                        <button onClick={() => setFunViewMode('battle')} className="bg-yellow-500 text-black font-black px-16 py-6 rounded-[2rem] hover:scale-105 transition-all shadow-2xl shadow-yellow-500/20 uppercase tracking-widest text-lg italic hover:bg-yellow-400 font-mono">⚔️ ZİNDANI BAŞLAT ⚔️</button>
                                    </div>
                                </div>
                            )}

                           
                            {funViewMode === 'battle' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center bg-black/50 p-6 rounded-3xl border border-white/5">
                                        <div className="flex items-center gap-6 text-cyan-500 font-black text-xs uppercase tracking-widest font-mono"><Swords size={16} /> Dalga {currentFinalQuestion + 1} / {allQuests[allQuests.length - 1].questions.length}</div>
                                        <div className="text-yellow-500 font-black bg-yellow-500/10 px-8 py-3 rounded-2xl border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]"><Timer size={22} className="animate-pulse inline mr-2" /> <span className="text-2xl tracking-[0.2em] font-mono">{Math.floor(finalExamTime / 60)}:{(finalExamTime % 60).toString().padStart(2, '0')}</span></div>
                                    </div>
                                    <div className="bg-[#0a0a1a] border-2 border-purple-500/20 rounded-[3rem] p-16 space-y-12 shadow-2xl">
                                        <p className="text-3xl text-gray-200 italic leading-relaxed font-medium">"{allQuests[allQuests.length - 1].questions[currentFinalQuestion].q}"</p>
                                        <div className="grid gap-5">
                                            {allQuests[allQuests.length - 1].questions[currentFinalQuestion].a.map((ans, i) => (
                                                <button key={i} onClick={() => setFinalAnswers({ ...finalAnswers, [currentFinalQuestion]: i })} className={`w-full text-left p-8 rounded-3xl border transition-all flex items-center gap-8 ${finalAnswers[currentFinalQuestion] === i ? 'bg-purple-600 border-purple-400 text-white shadow-[0_0_30px_rgba(168,85,247,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border ${finalAnswers[currentFinalQuestion] === i ? 'bg-white text-purple-600 border-white' : 'bg-white/10 border-white/5'}`}>{String.fromCharCode(65 + i)}</div>
                                                    <span className="text-lg font-bold italic">{ans}</span>
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex justify-between pt-12 border-t border-white/5">
                                            <button disabled={currentFinalQuestion === 0} onClick={() => setCurrentFinalQuestion(prev => prev - 1)} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-all uppercase font-black text-xs italic tracking-widest"><ChevronLeft size={20} /> ÖNCEKİ DALGA</button>
                                            <button onClick={() => { if (currentFinalQuestion === allQuests[allQuests.length - 1].questions.length - 1) handleFinalFinish(); else setCurrentFinalQuestion(prev => prev + 1); }} className="bg-purple-600 text-white px-12 py-4 rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:bg-purple-500 hover:scale-105 transition-all shadow-xl shadow-purple-500/20">{currentFinalQuestion === allQuests[allQuests.length - 1].questions.length - 1 ? "ZİNDANI TAMAMLA" : "SONRAKİ DALGA"}</button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            
                            {funViewMode === 'result' && (
                                <div className={`p-16 rounded-[3rem] border-4 text-center space-y-10 relative overflow-hidden shadow-2xl ${finalStats.score >= 60 ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
                                    {finalStats.score >= 60 ? <Trophy size={120} className="text-yellow-500 mx-auto animate-bounce" /> : <XCircle size={120} className="text-red-500 mx-auto opacity-50" />}
                                    <div className="space-y-4">
                                        <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter">{finalStats.score >= 60 ? "🏆 KRALLIK FETHEDİLDİ!" : "💀 YENİLGİ"}</h1>
                                        <p className="text-gray-400 text-sm max-w-lg mx-auto font-mono">{finalStats.score >= 60 ? "Kıdemli Şövalye Mühendisi unvanını kanının son damlasına kadar hak ettin! Akademik siber sertifikan parşömenlerine işlendi." : "Maalesef zindanın koruyucularını aşamadın. Teknik eksikliklerini tamamlayıp kılıcını biledikten sonra tekrar dene!"}</p>
                                    </div>
                                    <div className="grid grid-cols-3 gap-6">
                                        <div className="bg-black/50 p-8 rounded-3xl border border-white/5"><p className="text-[10px] text-gray-500 font-bold uppercase mb-2 font-mono">Başarı Oranı</p><p className={`text-4xl font-black italic ${finalStats.score >= 60 ? 'text-green-500' : 'text-red-500'}`}>%{finalStats.score.toFixed(0)}</p></div>
                                        <div className="bg-black/50 p-8 rounded-3xl border border-white/5"><p className="text-[10px] text-gray-500 font-bold uppercase mb-2 font-mono">İsabetli</p><p className="text-4xl font-black text-white italic">{finalStats.correct}</p></div>
                                        <div className="bg-black/50 p-8 rounded-3xl border border-white/5"><p className="text-[10px] text-gray-500 font-bold uppercase mb-2 font-mono">Iskalanan</p><p className="text-4xl font-black text-gray-600 italic">{finalStats.wrong}</p></div>
                                    </div>
                                    <div className="flex gap-6 justify-center pt-8">
                                        <button onClick={handleRetryFinal} className="bg-white text-black font-black px-12 py-5 rounded-[1.5rem] hover:scale-105 transition-all flex items-center gap-3 uppercase text-sm tracking-widest font-mono"><RefreshCcw size={18} /> {finalStats.score >= 60 ? "PROTOKOLE DÖN" : "YENİDEN DENE"}</button>
                                        {finalStats.score >= 60 && (
                                            <button onClick={() => { setUserData({ ...user, isCertified: true }); setShowCertModal(true); }} className="bg-yellow-500 text-black font-black px-12 py-5 rounded-[1.5rem] hover:scale-105 transition-all flex items-center gap-3 uppercase text-sm tracking-widest shadow-xl shadow-yellow-500/20 font-mono"><Award size={18} /> SERTİFİKAYI AL</button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        
                        <div className="w-full max-w-3xl flex flex-col items-center gap-10">
                            <div className="relative flex flex-col items-center w-full mt-28 mb-10">
                                <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-80 bg-white p-6 rounded-[2.5rem] rounded-bl-none shadow-[0_20px_60px_rgba(0,0,0,0.6)] border-4 border-purple-500 z-[100] animate-in slide-in-from-bottom-5">
                                    <p className="text-slate-900 font-black italic text-center leading-tight text-lg">"{allQuests[activeLesson].boss_quiz.q}"</p>
                                    <div className="absolute -bottom-4 left-0 w-8 h-8 bg-white border-l-4 border-b-4 border-purple-500 rotate-45"></div>
                                </div>
                                <div className="w-48 h-3 bg-gray-900 rounded-full mb-8 border-2 border-red-900/50 overflow-hidden relative z-50">
                                    <div className="h-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-1000 shadow-[0_0_15px_#ef4444]" style={{ width: `${100 - (activeLesson * 2)}%` }} />
                                </div>
                                <div className={`relative transition-all duration-300 z-40 ${isAttacking ? 'scale-75 brightness-150' : 'animate-bounce duration-[4000ms]'}`}>
                                    <div className="text-9xl filter drop-shadow-[0_0_30px_#a855f7]">{activeLesson > 15 ? '👹' : '👾'}</div>
                                </div>
                            </div>

                            <div className={`w-full max-w-2xl bg-[#0a0a1a] border-2 border-purple-500/20 rounded-[3.5rem] p-10 text-center shadow-2xl relative overflow-hidden transition-all ${isShaking ? 'animate-shake border-red-500' : ''}`}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                    {allQuests[activeLesson].boss_quiz.options.map((opt, i) => (
                                        <button key={i} onClick={() => setSelectedAnswer(i)} 
                                            className={`p-6 rounded-[2rem] border-b-8 transition-all font-black text-left flex items-center gap-4
                                                ${selectedAnswer === i ? 'bg-purple-600 border-purple-900 text-white -translate-y-2' : 'bg-[#151525] border-black text-slate-400 hover:bg-white/5'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 font-mono ${selectedAnswer === i ? 'bg-white text-purple-600 border-white' : 'bg-black/40 border-white/10'}`}>{i + 1}</div>
                                            <span className="text-lg italic uppercase">{opt}</span>
                                        </button>
                                    ))}
                                </div>
                                <button onClick={handleLevelUp} className="w-full bg-red-600 py-8 rounded-[2.5rem] font-black text-3xl shadow-[0_12px_0_rgb(153,27,27)] active:translate-y-2 active:shadow-none transition-all uppercase italic tracking-widest hover:bg-red-500">BÜYÜYÜ FIRLAT! ⚔️</button>
                            </div>
                        </div>
                    )
                ) : (
                    
                    <div className="w-full max-w-2xl bg-[#0a0a1a] border-2 border-purple-500/20 rounded-[4rem] p-10 text-center shadow-2xl animate-in zoom-in relative overflow-hidden mt-10">
                        <div className="absolute -right-20 -bottom-20 opacity-[0.03] rotate-12"><Swords size={300} /></div>
                        
                        <div className="mb-8">
                            <span className="text-purple-400 font-black tracking-[0.3em] text-[10px] uppercase italic bg-purple-500/10 px-6 py-2 rounded-full border border-purple-500/20">
                                GÖREV {activeLesson + 1} / {allQuests.length}
                            </span>
                            <h1 className="text-4xl font-black mt-6 text-white uppercase italic tracking-tighter leading-tight">
                                {allQuests[activeLesson].name}
                            </h1>
                        </div>

                        {allQuests[activeLesson].videoUrl && (
                            <div className="relative w-full aspect-video mb-10 rounded-[2rem] overflow-hidden border-2 border-purple-500/30 bg-black group shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                                <video key={allQuests[activeLesson].videoUrl} controls className="w-full h-full object-cover">
                                    <source src={allQuests[activeLesson].videoUrl} type="video/mp4" />
                                </video>
                                <div className="absolute top-4 left-4 bg-purple-600/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase italic flex items-center gap-2">
                                    <Video size={12} /> BÜYÜLÜ GÖRÜNTÜ
                                </div>
                            </div>
                        )}

                        <div className="space-y-6 mb-12 relative z-10 text-left">
                            <div className="bg-purple-500/5 border-l-4 border-purple-500 p-6 rounded-r-2xl">
                                <p className="text-purple-300 font-black italic mb-2 uppercase text-[10px] tracking-widest">Hikaye:</p>
                                <p className="text-lg text-gray-300 leading-relaxed italic">"{allQuests[activeLesson].lore}"</p>
                            </div>
                            <div className="bg-cyan-500/5 border-l-4 border-cyan-500 p-6 rounded-r-2xl">
                                <p className="text-cyan-400 font-black italic mb-2 uppercase text-[10px] tracking-widest">Kadim Bilgi:</p>
                                <p className="text-lg text-white leading-relaxed font-medium">{allQuests[activeLesson].theory_short}</p>
                            </div>
                        </div>

                        <button 
                            onClick={handleStartBattle} 
                            className="group relative w-full flex items-center justify-center gap-4 py-8 rounded-[2.5rem] font-black text-white 
                                       bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-600 
                                       shadow-[0_12px_0_rgb(88,28,135),0_20px_40px_rgba(168,85,247,0.4)] 
                                       active:shadow-none active:translate-y-[12px] 
                                       transition-all duration-150 uppercase italic tracking-[0.2em] text-2xl overflow-hidden"
                        >
                            <span className="relative z-10">BİLGİYİ KUŞAN VE SALDIR! ⚔️</span>
                        </button>
                    </div>
                )}

                
                {showCertModal && (
                    <div className="fixed z-[9999] flex flex-col items-center justify-start bg-[#020617] overflow-y-auto" style={{ inset: 0, width: '100vw', height: '100vh', margin: 0, padding: '40px 20px' }}>
                        
                        {/* Kapatma Butonu */}
                        <div className="w-full max-w-[1200px] flex justify-end mb-6">
                            <button 
                                onClick={() => setShowCertModal(false)} 
                                className="group flex items-center gap-3 transition-all hover:scale-105 active:scale-95 bg-red-500/10 border-2 border-red-500/30 px-6 py-3 rounded-2xl text-red-400 hover:bg-red-600 hover:text-white"
                            >
                                <XCircle size={20} className="group-hover:rotate-90 transition-all duration-300" />
                                <span className="text-xs font-black uppercase tracking-[0.2em] font-mono">SİSTEME DÖN</span>
                            </button>
                        </div>

                        
                       <div className="w-full max-w-[1200px] animate-in zoom-in-95 duration-500">
                            <Sertifika 
                                userName={user?.displayName || "RONAHI"} 
                                score={finalStats.score.toFixed(0)} 
                                onBack={() => {
                                    setShowCertModal(false); 
                                    setIsBattling(false);    
                                    setIsFinished(false);    
                                }}
                            />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default FunCourseView;
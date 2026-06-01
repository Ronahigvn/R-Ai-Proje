import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
    ChevronLeft, ChevronRight, Terminal, Braces, HardDrive, Layers,
    Cpu, Shield, Sparkles, XCircle, AlertCircle, CheckCircle2,
    BarChart3, Lightbulb, Activity, Code2, Zap, Settings, Search,
    Boxes, Trophy, Timer, FileText, Bookmark, GraduationCap,
    ArrowRight, Award, RefreshCcw
} from 'lucide-react';
import Sertifika from '../../sertifika/Prosertifika';
import { pro_kurs_verileri as PRO_COURSE_DATA } from '../../../Veriler/ProMod/prokursverileri';


import { ANALIZ_VERITABANI } from '../../../Veriler/ProMod/analizVerileri';

import { getLessonExplanation } from '../../../Services/aiService';
import { db } from '../../../Services/firebase';


import { doc, updateDoc } from 'firebase/firestore';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import AiAssistant from '../../AI/AiAssistant';
const firstTopic = PRO_COURSE_DATA?.[0]?.topics?.[0];
const renderAiResponse = (text) => {
  
  const parts = text.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const code = part.replace(/```(csharp|cs|javascript)?/g, '').trim();
      return (
        <div key={index} className="my-4 rounded-lg overflow-hidden border border-cyan-900/50">
          <SyntaxHighlighter 
            language="csharp" 
            style={atomDark}
            customStyle={{ margin: 0, padding: '1rem', fontSize: '13px' }}
          >
            {code}
          </SyntaxHighlighter>
        </div>
      );
    }
    return <p key={index} className="text-gray-300 mb-2 leading-relaxed">{part}</p>;
  });
};
const ProCourseView = ({ 
    user, 
    setUserData, 
    onBack, 
    onShowCertificate, 
    addToErrorPool = () => console.error("HATA: App.js'den fonksiyon gelmedi!"), // 🛡️ Savunma hattı
    wrongAnswersPool = [] 
}) => {
        const [aiResult, setAiResult] = useState("");
const [aiLoading, setAiLoading] = useState(false);
    
    const [activeLesson, setActiveLesson] = useState(user?.lastStudySession?.sIdx || 0);
    const [activeTopicIdx, setActiveTopicIdx] = useState(user?.lastStudySession?.tIdx || 0);
    
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
    const [viewMode, setViewMode] = useState('lesson');
    const [showCertModal, setShowCertModal] = useState(false);

    
    const defaultCode = PRO_COURSE_DATA[user?.lastStudySession?.sIdx || 0]?.topics[user?.lastStudySession?.tIdx || 0]?.practiceCode;
    const [userCode, setUserCode] = useState(user?.lastStudySession?.savedCode || defaultCode || "// Kod yazmaya başlayın...");
    
    const [terminalLogs, setTerminalLogs] = useState([]);
    const [isSystemRunning, setIsSystemRunning] = useState(false);

   
    
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [finalTime, setFinalTime] = useState(1500);
    const [currentExamQuestion, setCurrentExamQuestion] = useState(0);
    const [examAnswers, setExamAnswers] = useState({});
    const [isPassed, setIsPassed] = useState(false);
    const [examStats, setExamStats] = useState({ correct: 0, wrong: 0, score: 0 });
    const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);

    
  const handleTopicChange = async (sIdx, tIdx, isFinal) => {
    setActiveLesson(sIdx);
    setActiveTopicIdx(tIdx);
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (!PRO_COURSE_DATA || PRO_COURSE_DATA.length === 0) {
    return <div>Veriler yükleniyor...</div>;
}
    if (isFinal) {
        setViewMode('final_rules');
    } else {
        setViewMode('lesson');
        const topicData = PRO_COURSE_DATA[sIdx].topics[tIdx];
        const newCode = topicData.practiceCode || "// Kod yazmaya başlayın...";
        setUserCode(newCode);

        
        const newSessionData = { sIdx: sIdx, tIdx: tIdx, savedCode: newCode };
        setUserData({ ...user, lastStudySession: newSessionData });

        
        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, { lastStudySession: newSessionData });
        } catch (error) {
            console.error("Bulut senkronizasyon hatası:", error);
        }
    }
};
    
const handleAnswerSubmit = (selectedIdx, correctIdx, questionData) => {
    setSelectedAnswer(selectedIdx);
    setIsAnswered(true);

    if (selectedIdx !== correctIdx) {
        
        if (typeof addToErrorPool === 'function') {
            
            addToErrorPool({
                q: questionData.q, 
                a: questionData.a, 
                correct: correctIdx, 
                userAnswer: questionData.a[selectedIdx], 
                study: PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].name 
            });
            toast.error("Teknik analiz hatası havuzuna kaydedildi!");
        } else {
            console.error("KRİTİK HATA: addToErrorPool fonksiyonu App.js'den buraya ulaşmadı!");
        }
    } else {
        toast.success("Mükemmel analiz!");
    }
};
   const handleFinalFinish = () => {
    let correctCount = 0;
    const newWrongPool = []; 
    
    const finalQuestions = PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions;

    finalQuestions.forEach((q, idx) => {
        if (examAnswers[idx] === q.correct) {
            correctCount++;
        } else {
            newWrongPool.push({
                ...q,
                topic: "Final Sertifikasyonu",
                userAnswer: examAnswers[idx] !== undefined ? q.a[examAnswers[idx]] : "Boş bırakıldı"
            });
        }
    });

    const finalScore = (correctCount / finalQuestions.length) * 100;
    setExamStats({ correct: correctCount, wrong: finalQuestions.length - correctCount, score: finalScore });

    
    newWrongPool.forEach(q => {
        if (typeof addToErrorPool === 'function') {
            addToErrorPool(q);
        }
    });

    if (finalScore >= 60) setIsPassed(true);
    setViewMode('result');
};

    const handleRetryExam = () => {
        setFinalTime(1500);
        setExamAnswers({});
        setCurrentExamQuestion(0);
        
        setViewMode('final_rules');
    };

    useEffect(() => {
        let timer;
        if (viewMode === 'final_exam' && finalTime > 0) {
            timer = setInterval(() => setFinalTime(prev => prev - 1), 1000);
        } else if (finalTime === 0) handleFinalFinish();
        return () => clearInterval(timer);
    }, [viewMode, finalTime]);


useEffect(() => {
    const fetchNewTask = async () => {
        
        const currentTopicName = PRO_COURSE_DATA[activeLesson]?.topics[activeTopicIdx]?.name;
        
        if (currentTopicName) {
            try {
            
const response = await fetch("http://localhost:5141/analyze", { 
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        action: "GET_TASK",
        topic: currentTopicName, 
        code: ""
    })
});

                const data = await response.json();
                
                
                setTerminalLogs([{ 
                    type: 'info', 
                    msg: `📡 YENİ GÖREV YÜKLENDİ: Seviye ${activeTopicIdx + 1}` 
                }]);
                
                
                setAiResult(data.result); 

            } catch (error) {
                console.error("Ödev çekme hatası:", error);
                toast.error("Yapay Zeka görevine ulaşılamadı!");
            }
        }
    };

    fetchNewTask();
}, [activeLesson, activeTopicIdx]); 
   const getDynamicAnalysis = () => {
    
    const currentTopicName = PRO_COURSE_DATA[activeLesson]?.topics[activeTopicIdx]?.name;

    
    const result = ANALIZ_VERITABANI[currentTopicName];

    
    if (result) {
        return result;
    }

    return {
        note: "Sistem Hazır: Analiz için bir konu seçin.",
        tip: "Yazılım mimarinizi geliştirmek için sol menüden bir modül seçerek teknik detayları inceleyebilirsiniz."
    };
};

    
    const handleRunSystem = async () => {
        setIsSystemRunning(true);
        setTerminalLogs([{ type: 'info', msg: 'Sistem: MSVC Derleyicisi [v14.3] Hazırlanıyor...' }]);

        
        try {
            if (user?.uid) {
                const userRef = doc(db, "users", user.uid);
                await updateDoc(userRef, { 
                    "lastStudySession.savedCode": userCode 
                });
                toast.success("Kod buluta yedeklendi", { icon: '☁️', duration: 1500 });
            }
        } catch (error) {
            console.error("Kod kaydedilemedi:", error);
        }

        
        setTimeout(() => {
            if (!userCode.includes(';') && userCode.length > 15 && !userCode.includes('}')) {
                setTerminalLogs(prev => [...prev, { 
                    type: 'error', 
                    msg: "CRITICAL_ERROR: Line End - Syntax Error: Expected ';'" 
                }]);
                toast.error("Derleme Başarısız: Noktalı virgül eksik!");
                return;
            }

            try {
                const newLogs = [];
                const code = userCode;

                
                if (code.includes("age >= 18 && age < 65") || code.includes("&& yetkisiVarMi")) newLogs.push({ type: 'success', msg: "> OUTPUT: Kabul edildi: True" });
                else if (code.includes("? \"Geçti\" : \"Kaldı\"")) newLogs.push({ type: 'success', msg: "> OUTPUT: Geçti" });
                else if (code.includes("ids.Count")) newLogs.push({ type: 'success', msg: "> OUTPUT: 1" });
                else if (code.includes("q.Dequeue()")) newLogs.push({ type: 'success', msg: "> OUTPUT: Task1" });
                else if (code.includes("GRAVITY * radius * radius")) newLogs.push({ type: 'success', msg: "> OUTPUT: Alan: 78.5375" });
                else if (code.includes("do {") && code.includes("counter < 3")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: System Tick: 0" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: System Tick: 1" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: System Tick: 2" });
                }
                else if (code.includes("Array.Reverse(servers)")) newLogs.push({ type: 'success', msg: "> OUTPUT: Sıralanmış Son Sunucu: Gamma" });
                else if (code.includes("ports[\"HTTPS\"]")) newLogs.push({ type: 'success', msg: "> OUTPUT: HTTPS Portu: 443" });
                else if (code.includes("StringBuilder sb")) newLogs.push({ type: 'success', msg: "> OUTPUT: Log 0 | Log 1 | Log 2 | Log 3 | Log 4 | " });
                else if (code.includes("Database.ConnectionCount")) newLogs.push({ type: 'success', msg: "> OUTPUT: Aktif Bağlantı: 2" });
                else if (code.includes("emp.Work()")) newLogs.push({ type: 'success', msg: "> OUTPUT: Yönetiyor..." });
                else if (code.includes("V8Engine")) newLogs.push({ type: 'success', msg: "> OUTPUT: V8 Kükrüyor!" });
                else if (code.includes("LogLevel.Error")) newLogs.push({ type: 'success', msg: "> OUTPUT: Struct: X=10, Enum: Error" });
                else if (code.includes("FormatException")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Hata: Metin sayıya çevrilemedi." });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Bellek temizleme işlemi tamamlandı." });
                }
                else if (code.includes("File.ReadAllText")) newLogs.push({ type: 'success', msg: "> OUTPUT: Dosyadan Okunan: Sistem Logu: OK" });
                else if (code.includes("Response<string>")) newLogs.push({ type: 'success', msg: "> OUTPUT: Veri Çekildi" });
                else if (code.includes("isEven(10)")) newLogs.push({ type: 'success', msg: "> OUTPUT: 10 Çift mi? True" });
                else if (code.includes("passed.First()")) newLogs.push({ type: 'success', msg: "> OUTPUT: Geçenlerin En Yüksek Notu: 100" });
                else if (code.includes("Task.Delay")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: API İsteği başlatıldı..." });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Veri başarıyla çekildi." });
                }
                else if (code.includes("OldMethod()")) newLogs.push({ type: 'success', msg: "> OUTPUT: Sistem Güvenlik Analizi: Aktif" });
                else if (code.includes("Connection String")) newLogs.push({ type: 'success', msg: "> OUTPUT: Bağlantı Dizesi (Connection String) Hazırlandı." });
                else if (code.includes("ef migrations")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Migration Komutu: dotnet ef migrations add InitialCreate" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Update Komutu: dotnet ef database update" });
                }
                else if (code.includes("/api/developers")) newLogs.push({ type: 'success', msg: "> OUTPUT: { status: 200, data: ['Ronahi', 'Backend Developer'] }" });
                else if (code.includes("ReportGenerator")) newLogs.push({ type: 'success', msg: "> OUTPUT: Veritabanına Kaydedildi: Rapor Verisi" });
                else if (code.includes("count++")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Sayac: 15" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: Son Durum: 16" });
                }
                else if (code.includes("switch(status)") && code.includes("404")) newLogs.push({ type: 'success', msg: "> OUTPUT: Not Found" });
                else if (code.includes("level: \"ERROR\"")) {
                    newLogs.push({ type: 'success', msg: "> OUTPUT: [INFO] Sistem başlatıldı" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: [WARNING] Disk doluyor!" });
                    newLogs.push({ type: 'success', msg: "> OUTPUT: [ERROR] Kernel Panic!" });
                }
                
                
                if (newLogs.length === 0) {
                    const regex = /Console\.WriteLine\(([\s\S]*?)\);/g;
                    const matches = [...code.matchAll(regex)];
                    
                    if (matches.length > 0) {
                        matches.forEach(match => {
                            let content = match[1].trim();
                            
                            content = content.replace(/^[$"]+|["]+$/g, '') 
                                             .replace(/["+]/g, ' ') 
                                             .replace(/[{}]/g, '')
                                             .trim();
                            newLogs.push({ type: 'success', msg: `> OUTPUT: ${content}` });
                        });
                    } else {
                        newLogs.push({ type: 'success', msg: "> Execution_Success: Kod belleğe (RAM) yüklendi (Konsol çıktısı yok)." });
                    }
                }

                setTerminalLogs(prev => [...prev, ...newLogs]);

            } catch (err) {
                setTerminalLogs(prev => [...prev, { type: 'error', msg: "> Runtime_Error: Konsol çıktısı işlenemedi." }]);
            }

        }, 1200);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-gray-300 flex font-mono transition-all duration-500 overflow-y-auto custom-scrollbar-cyan">

            
<div className={`fixed top-0 right-0 h-full bg-black/95 border-l border-cyan-500/30 z-[100] transition-all duration-500 p-8 ${isAnalysisOpen ? 'w-96 translate-x-0' : 'w-0 translate-x-full overflow-hidden p-0'}`}>
    <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-4 text-left">
        <h2 className="text-cyan-400 font-black text-lg italic uppercase flex items-center gap-2">
            <BarChart3 size={20}/> ANALİZ RAPORU
        </h2>
        <button onClick={() => setIsAnalysisOpen(false)} className="text-red-500 hover:rotate-90 transition-transform">
            <XCircle size={24}/>
        </button>
    </div>

    <div className="space-y-8 text-left">
        
        <div className="space-y-4">
            <h4 className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em]">MÜHENDİSLİK NOTU</h4>
            <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-3xl relative overflow-hidden">
                <Activity size={48} className="absolute top-0 right-0 p-4 opacity-5 text-cyan-400" />
                
                <p className="text-xs text-white/80 leading-relaxed font-medium italic">
                    {getDynamicAnalysis().note}
                </p>
            </div>
        </div>

        
        <div className="space-y-4">
            <h4 className="text-[10px] text-yellow-500 font-black uppercase tracking-[0.2em]">PROFESYONEL ÖNERİ</h4>
            <div className="p-6 bg-yellow-500/5 border border-yellow-500/20 rounded-3xl">
                
                <p className="text-xs text-yellow-100/70 leading-relaxed italic">
                    {getDynamicAnalysis().tip}
                </p>
            </div>
        </div>
    </div>
</div>

            
            <aside className={`transition-all duration-500 bg-black border-r border-cyan-900/20 flex flex-col p-6 sticky top-0 h-screen ${isMenuOpen ? 'w-80 opacity-100 translate-x-0' : 'w-0 p-0 overflow-hidden'}`}>
                <button onClick={onBack} className="text-gray-600 hover:text-white transition-all text-[10px] uppercase mb-10 font-black flex items-center gap-2 whitespace-nowrap"><ChevronLeft size={14} /> TERMİNALDEN_ÇIK</button>
                <div className="flex flex-col gap-1 mb-8 whitespace-nowrap border-l-2 border-cyan-500 pl-4 text-left">
                    <div className="flex items-center gap-2 text-cyan-400 font-black text-[10px] tracking-[0.3em]"><div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" /> AKTİF MÜHENDİS</div>
                    <h1 className="text-xl font-black text-white tracking-tighter uppercase italic">{user?.displayName || "RONAHI"}</h1>
                </div>
                
                
                <div className="space-y-4 w-full overflow-y-auto pr-2 custom-scrollbar-cyan scroll-smooth">
                    {PRO_COURSE_DATA.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-2">
                            <div className="flex items-center gap-3 p-2 text-gray-500 border-b border-white/5 mb-2">
                               
                                {section.isFinal ? <Trophy size={20} className="text-yellow-500"/> : <Braces size={20} />}
                                <div className="text-[10px] font-black uppercase tracking-widest">{section.title}</div>
                            </div>
                            
                            {section.topics.map((topic, tIdx) => (
                                <div 
                                    key={tIdx} 
                                    onClick={() => handleTopicChange(sIdx, tIdx, section.isFinal)} 
                                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left text-[11px] flex items-center gap-3 ${activeLesson === sIdx && activeTopicIdx === tIdx ? 'bg-cyan-500/10 border-cyan-500/50 text-white font-bold shadow-[0_0_15px_rgba(6,182,212,0.1)]' : 'border-white/5 text-gray-500 hover:bg-white/5'}`}
                                >
                                    <div className={`w-1.5 h-1.5 rounded-full ${activeLesson === sIdx && activeTopicIdx === tIdx ? 'bg-cyan-500 shadow-[0_0_8px_cyan]' : 'bg-white/10'}`} />
                                    {topic.name}
                                </div>
                            ))}
                        </div>
                    ))}

                    
                    <div
                        onClick={() => isPassed && setShowCertModal(true)}
                        className={`p-5 border-2 border-dashed rounded-2xl mt-6 flex flex-col gap-3 transition-all ${isPassed ? 'border-yellow-500 bg-yellow-500/5 text-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.2)] cursor-pointer hover:scale-105 active:scale-95' : 'border-gray-700 opacity-40 grayscale cursor-not-allowed'}`}
                    >
                        <div className="flex items-center gap-3">
                            <Award size={24} /><span className="text-[10px] font-black uppercase tracking-widest">{isPassed ? "SERTİFİKAYI_GÖRÜNTÜLE" : "SERTİFİKA_KİLİTLİ"}</span>
                        </div>
                    </div>
                </div>
            </aside>

            <div onClick={() => setIsMenuOpen(!isMenuOpen)} className={`fixed top-0 bottom-0 w-1 hover:w-2 bg-cyan-500/10 hover:bg-cyan-400 cursor-pointer z-50 transition-all ${isMenuOpen ? 'left-80' : 'left-0'}`} />

            
            <main className="flex-1 p-10 space-y-8 bg-[#0a0a0a] relative overflow-y-auto h-screen text-left">
                
                
                {viewMode === 'lesson' && (
                    <div className="space-y-8 animate-in fade-in duration-500 text-left">
                        
                        <div className="bg-black border border-cyan-500/20 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl">
                            <h4 className="text-cyan-500 font-black text-xs mb-2 tracking-[0.4em] uppercase opacity-50">AKADEMİK TEORİ</h4>
                            <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-6">
                                {PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].name}
                            </h1>
                            <p className="text-lg text-gray-400 leading-relaxed italic border-l-4 border-cyan-500/30 pl-6 mb-8">
                                {PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].theory}
                            </p>

                            
                            <div className="bg-cyan-500/5 border border-cyan-500/10 p-6 rounded-3xl mt-6">
                                <div className="flex items-center gap-2 mb-3 text-cyan-400 font-black text-xs uppercase">
                                    <GraduationCap size={18} /> TEKNİK MÜLAKAT SORUSU
                                </div>
                                <p className="text-sm text-white italic mb-4 font-bold">"{PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].interviewQuestion?.q}"</p>
                                <div className="p-4 bg-black/40 rounded-2xl text-[11px] text-gray-400 leading-relaxed border border-white/5">
                                    <span className="text-cyan-500 font-black uppercase mr-2">MÜHENDİS CEVABI:</span>
                                    {PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].interviewQuestion?.a}
                                </div>
                            </div>
                            
                        </div>
                         
                        
                        <div className="grid lg:grid-cols-3 gap-6">
                            
                            <div className="lg:col-span-1 space-y-4">
                                <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-2">UYGULAMA ÖRNEKLERİ</h3>
                                {PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].examples?.map((ex, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setUserCode(ex.code)}
                                        className="w-full bg-[#0f0f0f] border border-white/5 p-5 rounded-2xl text-left hover:border-cyan-500/50 transition-all group"
                                    >
                                        <p className="text-[10px] text-cyan-500 font-black uppercase mb-2">{ex.label}</p>
                                        <code className="text-[10px] text-gray-400 group-hover:text-white transition-colors">{ex.code.substring(0, 50)}...</code>
                                    </button>
                                ))}
                            </div>
                       
                            
                            <div className="lg:col-span-2 flex flex-col gap-4">
                                <div className="bg-[#0f0f0f] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
                                    <div className="bg-[#161616] px-6 py-4 flex justify-between items-center border-b border-white/5">
                                        <div className="flex items-center gap-3 text-gray-500 text-[10px] font-black uppercase tracking-widest"><Code2 size={14} /> Program.cs</div>
                                        <button onClick={handleRunSystem} className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-tighter">SİSTEMİ_ÇALIŞTIR</button>
                                    </div>
                                    <textarea
                                        className="w-full h-80 bg-transparent p-10 font-mono text-base text-cyan-400 focus:outline-none resize-none leading-relaxed"
                                        value={userCode}
                                        onChange={(e) => setUserCode(e.target.value)}
                                        spellCheck="false"
                                    />
                                </div>
                                {isSystemRunning && (
                                    <div className="bg-black border-2 border-cyan-500/30 rounded-3xl p-6 font-mono text-sm animate-in slide-in-from-top-4 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                                        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2"><span className="text-[10px] font-black text-cyan-500 tracking-widest uppercase">KONSOL_ÇIKTISI</span><button onClick={() => setIsSystemRunning(false)}><XCircle size={14} className="text-red-500" /></button></div>
                                        <div className="space-y-1 text-left">{terminalLogs.map((log, i) => (<div key={i} className={`flex items-center gap-2 ${log.type === 'success' ? 'text-green-400' : 'text-cyan-400/70'}`}><ChevronRight size={12} />{log.msg}</div>))}</div>
                                    </div>
                                )}
                            </div>
                        </div>

                        
                        <div className="flex gap-6 pb-10">
                            <button 
    onClick={() => {
        setIsAnalysisOpen(true);
        
        setTerminalLogs(prev => [...prev, { type: 'info', msg: 'Sistem Analiz Modu: Aktif konuya göre veriler senkronize ediliyor...' }]);
    }} 
    className="flex-1 border-2 border-cyan-500 text-cyan-500 font-black py-8 rounded-[2rem] uppercase italic text-xl hover:bg-cyan-500 transition-all flex items-center justify-center gap-4 hover:text-black group shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
>
    TEKNİK ANALİZ <Search size={28} className="group-hover:scale-110 transition-transform" />
</button>
                            <button 
    onClick={() => { 
        setViewMode('validation'); 
        setCurrentQuizQuestion(0); 
        setIsAnswered(false); 
        setSelectedAnswer(null); 
    }} 
    className="flex-1 border-2 border-cyan-500 text-cyan-500 font-black py-8 rounded-[2rem] uppercase italic text-xl hover:bg-cyan-500 transition-all flex items-center justify-center gap-4 hover:text-black"
>
    YETERLİLİK SINAMASI <Shield size={28} />
</button>

                        </div>
                       
    
   <AiAssistant 
    topicTitle={PRO_COURSE_DATA[activeLesson]?.topics[activeTopicIdx]?.name || "C# Programlama"} 
    userProfile={user} 
/>

                    </div>
                )}

                
{viewMode === 'validation' && (() => {
    
    const quizData = PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].quiz;
    const q = quizData[currentQuizQuestion];

    return (
        <div className="bg-black border-2 border-cyan-500/30 rounded-[2.5rem] p-12 relative overflow-hidden animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                <div className="flex items-center gap-4">
                    <GraduationCap className="text-cyan-500" size={32} />
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                        {PRO_COURSE_DATA[activeLesson].topics[activeTopicIdx].name} Sınaması
                    </h2>
                </div>
                
                <div className="text-cyan-500 font-black text-sm bg-cyan-500/10 px-4 py-2 rounded-xl border border-cyan-500/20">
                    Soru {currentQuizQuestion + 1} / {quizData.length}
                </div>
            </div>

            <div className="space-y-10 animate-in slide-in-from-right-4">
                <p className="text-2xl text-gray-300 italic leading-relaxed font-medium">"{q.q}"</p>
                
                <div className="grid gap-4">
                    {q.a.map((ans, aIdx) => (
                        <button 
                            key={aIdx} 
                            disabled={isAnswered} 
                            onClick={() => handleAnswerSubmit(aIdx, q.correct, { ...q, userAnswer: ans })} 
                            className={`w-full text-left p-6 rounded-2xl border transition-all flex items-center gap-6 group ${isAnswered && aIdx === q.correct ? 'bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.1)]' : isAnswered && selectedAnswer === aIdx ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-white/10 hover:border-cyan-500 hover:bg-white/10'}`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-all border ${isAnswered && aIdx === q.correct ? 'bg-green-500 text-black border-green-500' : isAnswered && selectedAnswer === aIdx ? 'bg-red-500 text-black border-red-500' : 'bg-black text-cyan-500 border-white/20 group-hover:border-cyan-500'}`}>
                                {String.fromCharCode(65 + aIdx)}
                            </div>
                            <span className="font-bold text-lg">{ans}</span>
                        </button>
                    ))}
                </div>


                {isAnswered && (
                    <div className={`p-8 rounded-[2rem] border-2 animate-in slide-in-from-bottom-4 flex items-center gap-6 shadow-2xl ${selectedAnswer === q.correct ? 'bg-green-500/5 border-green-500/30' : 'bg-red-500/5 border-red-500/30'}`}>
                        <div className={`p-4 rounded-2xl ${selectedAnswer === q.correct ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                            {selectedAnswer === q.correct ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                        </div>
                        <div className="flex-1 text-left">
                            <h4 className={`font-black text-lg uppercase tracking-widest ${selectedAnswer === q.correct ? 'text-green-500' : 'text-red-500'}`}>
                                {selectedAnswer === q.correct ? "BAŞARILI DOĞRULAMA" : "TEKNİK EKSİKLİK"}
                            </h4>
                            <p className="text-sm text-gray-400 italic mt-1">
                                {selectedAnswer === q.correct ? "Sistem mantığı kavrandı." : `Mühendislik Gelişim Alanı: ${q.study}`}
                            </p>
                        </div>
                        
                        
                        <button 
                            onClick={() => { 
                                setIsAnswered(false); 
                                setSelectedAnswer(null); 
                                if (currentQuizQuestion < quizData.length - 1) {
                                    
                                    setCurrentQuizQuestion(prev => prev + 1);
                                } else {
                                    
                                    toast.success("Modül Sınaması Tamamlandı!", { icon: '🏆', style: { background: '#0f172a', color: '#22d3ee' }});
                                    setViewMode('lesson');
                                    setCurrentQuizQuestion(0);
                                }
                            }} 
                            className="bg-cyan-500 text-black font-black px-10 py-4 rounded-xl hover:bg-cyan-400 transition-all flex items-center gap-3 uppercase text-xs tracking-widest shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95"
                        >
                            {currentQuizQuestion < quizData.length - 1 ? "SONRAKİ SORU" : "MODÜLÜ BİTİR"} <ArrowRight size={18} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
})()}

                
                
                {viewMode === 'final_rules' && (
                    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700">
                        <div className="bg-black border border-yellow-500/30 rounded-[3rem] p-12 text-center space-y-10 relative overflow-hidden shadow-2xl">
                            
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
                            
                            <Trophy size={100} className="text-yellow-500 mx-auto animate-pulse" />
                            
                            <div className="space-y-4">
                                <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter">
                                    Kıdemli Mühendis Sertifikasyon Sınavı
                                </h1>
                                <p className="text-gray-400 text-sm max-w-lg mx-auto">
                                    C# Akademi (Pro) müfredatının en üst düzey akademik unvanını almak üzeresiniz. Lütfen oturumu başlatmadan önce teknik kuralları inceleyin.
                                </p>
                            </div>

                            
                            <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6 text-left">
                                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 group hover:border-yellow-500/30 transition-all">
                                    <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-500"><Timer size={24} /></div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Oturum Süresi</p>
                                        <p className="text-white text-lg font-black italic">25 Dakika</p>
                                    </div>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 group hover:border-cyan-500/30 transition-all">
                                    <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500"><FileText size={24} /></div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Soru Havuzu</p>
                                        <p className="text-white text-lg font-black italic">25 Akademik Soru</p>
                                    </div>
                                </div>
                            </div>

                            
                            <div className="max-w-2xl mx-auto bg-[#0a0a0a] border border-white/5 p-8 rounded-[2rem] text-left space-y-4 shadow-inner">
                                <h3 className="text-xs font-black text-cyan-500 tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                                    <Shield size={14} /> SINAV PROTOKOLÜ & KURALLAR
                                </h3>
                                <ul className="space-y-3 text-xs text-gray-400 leading-relaxed font-mono">
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold">01//</span>
                                        <span>Sertifikaya hak kazanabilmek için **en az %60 başarı oranı (15 Doğru)** elde etmeniz zorunludur.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold">02//</span>
                                        <span>Süre dolduğunda sistem açık olan oturumu otomatik olarak sonlandırır ve mevcut doğrularınızı işler.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold">03//</span>
                                        <span>Sınav esnasında tarayıcıyı yenilemek veya sayfadan çıkmak oturumun **başarısız sayılmasına** neden olabilir.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold">04//</span>
                                        <span>Yanlış cevaplar doğruları eksiltmez. Mühendislik analizi için boş soru bırakmamanız önerilir.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold">05//</span>
                                        <span>Sınav sonunda hatalı yaptığınız algoritma yaklaşımları **Gelişim Alanları** havuzuna otomatik raporlanır.</span>
                                    </li>
                                </ul>
                            </div>

                           
                            <div className="pt-4">
                                <button 
                                    onClick={() => setViewMode('final_exam')} 
                                    className="bg-yellow-500 text-black font-black px-16 py-6 rounded-[2rem] hover:scale-105 transition-all shadow-2xl shadow-yellow-500/20 uppercase tracking-widest text-lg italic hover:bg-yellow-400"
                                >
                                    OTURUMU BAŞLAT
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                
                {viewMode === 'final_exam' && (
                    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                        <div className="flex justify-between items-center bg-black/50 p-6 rounded-3xl border border-white/5">
                            <div className="flex items-center gap-6 text-cyan-500 font-black text-xs uppercase tracking-widest"><FileText size={16} /> Soru {currentExamQuestion + 1} / {PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions.length}</div>
                            <div className="text-yellow-500 font-black bg-yellow-500/10 px-8 py-3 rounded-2xl border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]"><Timer size={22} className="animate-pulse inline mr-2" /> <span className="text-2xl tracking-[0.2em]">{Math.floor(finalTime / 60)}:{(finalTime % 60).toString().padStart(2, '0')}</span></div>
                        </div>
                        <div className="bg-black border-2 border-white/10 rounded-[3rem] p-16 space-y-12 shadow-2xl">
                            <p className="text-3xl text-gray-200 italic leading-relaxed font-medium">{PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions[currentExamQuestion].q}</p>
                            <div className="grid gap-5">
                                {PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions[currentExamQuestion].a.map((ans, i) => (
                                    <button key={i} onClick={() => setExamAnswers({ ...examAnswers, [currentExamQuestion]: i })} className={`w-full text-left p-8 rounded-3xl border transition-all flex items-center gap-8 ${examAnswers[currentExamQuestion] === i ? 'bg-cyan-500 border-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border ${examAnswers[currentExamQuestion] === i ? 'bg-black text-cyan-500 border-black' : 'bg-white/10 border-white/5'}`}>{String.fromCharCode(65 + i)}</div>
                                        <span className="text-lg font-bold italic">{ans}</span>
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-between pt-12 border-t border-white/5">
                                <button disabled={currentExamQuestion === 0} onClick={() => setCurrentExamQuestion(prev => prev - 1)} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-all uppercase font-black text-xs italic tracking-widest"><ChevronLeft size={20} /> ÖNCEKİ SORU</button>
                                <button onClick={() => { if (currentExamQuestion === PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions.length - 1) handleFinalFinish(); else setCurrentExamQuestion(prev => prev + 1); }} className="bg-cyan-500 text-black px-12 py-4 rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:bg-cyan-400 hover:scale-105 transition-all shadow-xl shadow-cyan-500/20">{currentExamQuestion === PRO_COURSE_DATA[PRO_COURSE_DATA.length - 1].topics[0].questions.length - 1 ? "OTURUMU TAMAMLA" : "SONRAKİ SORU"}</button>
                            </div>
                        </div>
                    </div>
                )}

                
              {viewMode === 'result' && (
                    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700">
                        <div className={`p-16 rounded-[3rem] border-4 text-center space-y-10 relative overflow-hidden shadow-2xl ${examStats.score >= 60 ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
                            {examStats.score >= 60 ? <Trophy size={120} className="text-yellow-500 mx-auto animate-bounce" /> : <XCircle size={120} className="text-red-500 mx-auto opacity-50" />}
                            
                            <div className="space-y-4">
                                <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter">
                                    {examStats.score >= 60 ? "TEBRİKLER MÜHENDİS!" : "SINAV BAŞARISIZ"}
                                </h1>
                                <p className="text-gray-400 text-sm max-w-lg mx-auto">
                                    {examStats.score >= 60 
                                        ? "Kıdemli Yazılım Mühendisi Final Sınavını başarıyla tamamladınız. Akademik sertifikanız profilinize tanımlandı." 
                                        : "Maalesef baraj puanını geçemediniz. Teknik eksikliklerinizi tamamlayıp tekrar deneyebilirsiniz."}
                                </p>
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <div className="bg-black/50 p-8 rounded-3xl border border-white/5">
                                    <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">Başarı Oranı</p>
                                    <p className={`text-4xl font-black italic ${examStats.score >= 60 ? 'text-green-500' : 'text-red-500'}`}>
                                        %{examStats.score.toFixed(0)}
                                    </p>
                                </div>
                                <div className="bg-black/50 p-8 rounded-3xl border border-white/5">
                                    <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">Doğru</p>
                                    <p className="text-4xl font-black text-white italic">{examStats.correct}</p>
                                </div>
                                <div className="bg-black/50 p-8 rounded-3xl border border-white/5">
                                    <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">Yanlış</p>
                                    <p className="text-4xl font-black text-gray-600 italic">{examStats.wrong}</p>
                                </div>
                            </div>

                            <div className="flex gap-6 justify-center pt-8">
                                <button 
                                    onClick={handleRetryExam} 
                                    className="bg-white text-black font-black px-12 py-5 rounded-[1.5rem] hover:scale-105 transition-all flex items-center gap-3 uppercase text-sm tracking-widest"
                                Dad>
                                    <RefreshCcw size={18} /> 
                                    {examStats.score >= 60 ? "KURALLARA DÖN" : "YENİDEN DENE"}
                                </button>
                                {examStats.score >= 60 && (
                                    <button
                                        onClick={() => {
                                            setUserData({ ...user, isCertified: true });
                                            setShowCertModal(true);
                                        }}
                                        className="bg-yellow-500 text-black font-black px-12 py-5 rounded-[1.5rem] hover:scale-105 transition-all flex items-center gap-3 uppercase text-sm tracking-widest shadow-xl shadow-yellow-500/20"
                                    >
                                        <Award size={18} /> SERTİFİKAYI AL
                                    </button>
                                )}
                            </div>
                        </div>
                        

                        {wrongAnswersPool.length > 0 && (
                            <div className="mt-12 space-y-6 animate-in slide-in-from-bottom-10 duration-1000">
                                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                                    <div className="bg-yellow-500/20 p-2 rounded-lg text-yellow-500">
                                        <Lightbulb size={20} className="animate-pulse" />
                                    </div>
                                    <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">
                                        Mühendislik Analizi: <span className="text-cyan-400">Gelişim Alanları</span>
                                    </h3>
                                </div>
                                <div className="grid gap-4 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar-cyan">
                                    {wrongAnswersPool.map((error, idx) => (
                                        <div key={idx} className="group relative bg-[#0f0f0f] border border-white/5 p-6 rounded-[2rem] hover:border-red-500/30 transition-all shadow-xl">
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-red-600 rounded-r-full opacity-50 group-hover:opacity-100 transition-opacity" />
                                            <div className="flex gap-6 items-start">
                                                <div className="bg-red-500/10 p-3 rounded-2xl text-red-500 group-hover:rotate-12 transition-transform">
                                                    <Zap size={20} />
                                                </div>
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex justify-between items-start text-left">
                                                        <p className="text-white font-bold text-sm italic pr-4">"{error.q}"</p>
                                                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                                                            {error.topic || "Sertifikasyon"}
                                                        </span>
                                                    </div>
                                                    <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-2xl">
                                                        <p className="text-[10px] text-cyan-500 font-black uppercase tracking-[0.2em] mb-1">Akademik Öneri</p>
                                                        <p className="text-[11px] text-cyan-200 italic leading-relaxed">
                                                            Senin Cevabın: <span className="text-red-400">{error.userAnswer}</span> <br />
                                                            Doğru Teknik Yaklaşım: <span className="text-green-400 font-bold">{error.a[error.correct]}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

               
                {showCertModal && (
                    <div className="fixed z-[9999] flex items-center justify-center bg-black" style={{ inset: 0, width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
                        <div className="relative w-full h-full flex flex-col items-center justify-center animate-in zoom-in-95 duration-500">
                            <button onClick={() => setShowCertModal(false)} className="absolute top-10 right-10 group flex flex-col items-center gap-2 transition-all z-[10000] hover:scale-110 active:scale-95">
                                <div className="p-3 bg-red-500/10 border-2 border-red-500/50 rounded-full text-red-500 group-hover:bg-red-500 group-hover:text-white group-hover:rotate-90 transition-all duration-300">
                                    <XCircle size={32} />
                                </div>
                                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] group-hover:text-red-400">SİSTEME_DÖN</span>
                            </button>
                            <div className="transform scale-[0.45] md:scale-[0.55] lg:scale-[0.60] origin-center shadow-[0_0_120px_rgba(6,182,212,0.2)] rounded-[2.5rem] border border-cyan-500/20 bg-[#0f172a] overflow-visible">
                                <Sertifika userName={user?.displayName || "RONAHI"} score={examStats.score.toFixed(0)} />
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};
ProCourseView.defaultProps = {
    addToErrorPool: (q) => console.warn("Uyarı: App.js'den addToErrorPool gelmedi!", q)
};
export default ProCourseView;
import React, { useState, useRef , useEffect} from 'react';
import { 
    Bot,  Upload, Sparkles, AlertTriangle, 
    Send, CheckCircle2, GraduationCap, ChevronRight 
} from 'lucide-react';
import toast from 'react-hot-toast';

const AiAssistant = ({ topicTitle, userProfile = {} }) => {
   
    const [viewMode, setViewMode] = useState('assignment');
    const [assignment, setAssignment] = useState(null);
    const [userCode, setUserCode] = useState("");
    const [fileName, setFileName] = useState("");
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef(null);

    const themeCyan = "text-cyan-400";
  
    const themeBorder = "border-cyan-500/20";
    const themeShadow = "shadow-[0_0_30px_rgba(6,182,212,0.1)]";
    const [analysisReport, setAnalysisReport] = useState(null); 
    const [showReport, setShowReport] = useState(false); 
    // dosa yukleme
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.name.endsWith('.cs') && !file.name.endsWith('.txt')) {
            toast.error("YALNIZCA_UYUMSUZ_FORMAT: .cs veya .txt dosyası yükleyin.");
            return;
        }

        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => setUserCode(e.target.result);
        reader.readAsText(file);
        toast.success(`'${file.name}' siber belleğe yüklendi.`);
    };


    useEffect(() => {
        console.log("📍 DERS DEĞİŞTİ: Yeni Başlık ->", topicTitle);
        setAssignment(null); 
        setAnalysisReport(null);
        setUserCode("");
    }, [topicTitle]);
   const requestAssignment = async () => {
    console.log("🚀 BUTONA BASILDI! Giden Ders:", topicTitle);
        setLoading(true);
        setViewMode('assignment');
        
        try {
            console.log(`📡 .NET API'den ${topicTitle} için görev isteniyor...`);

            const res = await fetch("http://localhost:5141/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    Action: "GET_TASK", 
                    Topic: topicTitle,  
                    Code: ""      
                })
            });

            if (!res.ok) throw new Error(`Sunucu Hatası: ${res.status}`);

            const data = await res.json();
            
            setAssignment({
                id: Math.floor(Math.random() * 9000) + 1000,
                task: data.result,
                requirements: ["Kodun derlenebilir olmalı", "Belirtilen teknikler kullanılmalı", "Mantıksal doğruluk"]
            });
            
            toast.success("🎯 GÖREV SİNKRONİZE EDİLDİ!");

        } catch (error) {
            console.error("Hata:", error);
            toast.error("Ödev motoruna ulaşılamadı. Backend terminalini kontrol et!");
        } finally {
            setLoading(false);
        }
    };

    
const submitCodeForAnalysis = async () => {
    if (!userCode.trim()) {
        return toast.error("Kod yazmadan analiz olmaz dostum 😄");
    }

    setLoading(true);
    setViewMode('analysis');

    //  Kullanıcının zayıf olduğu konuları topluyoruz
    
    const userWeaknesses = userProfile?.wrongAnswersPool?.map(e => e.study) || [];

    try {
        console.log("📡 R-Ai Analiz Motoru Devreye Giriyor...");

        const res = await fetch("http://localhost:5141/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                Action: "ANALYZE", 
                Topic: topicTitle,  
                Code: userCode,
              
                Context: userWeaknesses.join(", ") 
            })
        });

        if (!res.ok) throw new Error(`Sunucu Hatası: ${res.status}`);

        const data = await res.json();
        
        //ai yorum
        let aiMentorNote = "";
        if (data.finalScore >= 90) {
            aiMentorNote = "Mükemmel bir mimari. Yazılım prensiplerine sadık kalınmış.";
        } else if (data.finalScore >= 70) {
            aiMentorNote = "Sistem çalışıyor ancak optimizasyon açıkları var. Temiz kod (Clean Code) kurallarını incelemelisin.";
        } else {
            aiMentorNote = "KRİTİK HATA! Kodun siber standartların altında. Geçmişteki zayıf noktaların burada da karşına çıkmış gibi görünüyor.";
        }

        // Raporu State'e set ediyoruz
        setAnalysisReport({
            ...data,
            aiComment: aiMentorNote 
        }); 
        
        setShowReport(true); 
        toast.success("🤖 R-Ai ANALİZİ TAMAMLANDI!");

    } catch (err) {
        console.error("❌ Analiz Hatası:", err);
        toast.error("AI_CORE_CONNECTION_FAILED!");
    } finally {
        setLoading(false);
    }
};
    return (
        <div className={`min-h-[500px] bg-black border ${themeBorder} rounded-[3rem] p-10 font-mono transition-all duration-500 ${themeShadow}`}>
            
            <header className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Bot className={`${themeCyan} animate-pulse`} size={32} />
                        <div className="absolute top-0 right-0 w-3 h-3 bg-cyan-500 rounded-full animate-pulse blur-[4px]"></div>
                    </div>
                    <div className="text-left">
                        <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">R-Ai MENTOR</h2>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                            Ders: <span className={themeCyan}>{topicTitle}</span>
                        </p>
                    </div>
                </div>
                
                <button 
                    onClick={() => requestAssignment()}
                    disabled={loading}
                    className="group bg-cyan-500 text-black px-10 py-4 rounded-xl font-black text-xs uppercase tracking-tighter hover:bg-cyan-400 transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-3 active:scale-95"
                >
                    <Sparkles size={16} className="group-hover:rotate-180 transition-transform"/> 
                    {loading && viewMode === 'assignment' ? 'PROTOKOL_HAZIRLANIYOR...' : 'ÖDEV İSTE'}
                </button>
            </header>

            
            <main className="space-y-8">
                
                
                {assignment && (
                    <div className={`bg-cyan-500/5 border ${themeBorder} p-6 rounded-3xl text-left animate-in slide-in-from-top-4 duration-500`}>
                        <div className="flex items-center gap-2 mb-3 text-cyan-400 font-black text-xs uppercase">
                            <GraduationCap size={18} /> SİBER GÖREV: Protokol #{assignment.id || 'N/A'}
                        </div>
                        <p className="text-sm text-white italic mb-4 font-bold">"{assignment.task}"</p>
                        <ul className="text-[11px] text-gray-400 space-y-1.5 border-l border-white/10 pl-4">
                            {assignment.requirements?.map((req, i) => (
                                <li key={i} className="flex items-center gap-2"><ChevronRight size={12}/> {req}</li>
                            ))}
                        </ul>
                    </div>
                )}

               
                <div className="relative bg-[#020617] border border-white/5 rounded-3xl overflow-hidden group">
                    <div className="absolute top-2 right-2 text-[10px] text-white/20 font-black uppercase">CSHARP [v9.0]</div>
                    <textarea 
                        className="w-full h-80 bg-transparent p-10 pt-16 font-mono text-cyan-400/80 focus:text-cyan-300 focus:outline-none resize-none leading-relaxed placeholder:text-gray-700"
                        placeholder="Kodunu buraya yapıştır veya dosya yükle..."
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        spellCheck="false"
                    />
                </div>

               
                <footer className="flex justify-between items-center pt-6 border-t border-white/5">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => fileInputRef.current.click()}
                            className="bg-gray-800 text-gray-400 hover:text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 border border-white/5"
                        >
                            <Upload size={16} /> DOSYA YÜKLE (.cs, .txt)
                        </button>
                        <span className="text-xs text-gray-600 font-medium italic">{fileName || "Seçilen dosya yok"}</span>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    </div>

                    <button 
                        onClick={submitCodeForAnalysis}
                        disabled={loading}
                        className={`px-10 py-4 rounded-xl font-black italic text-sm transition-all flex items-center gap-3 ${loading && viewMode === 'analysis' ? 'bg-gray-700 text-gray-400' : 'bg-green-600 text-white hover:bg-green-500 shadow-xl shadow-green-600/20'}`}
                    >
                        <Send size={18}/> {loading && viewMode === 'analysis' ? 'ANALİZ_MOTORU_AKTİF...' : 'KODU_ANALİZ_ET'}
                    </button>
                </footer>

                
                <div className="text-center text-gray-700 text-[11px] font-bold italic pt-8 mt-12 border-t border-dashed border-white/5">
                    Hazır olduğunda butona basarak C# Programlama konusuyla ilgili görevini alabilirsin.
                    <br />
                    Kodu tamamlayınca siber analiz için tekrar buraya yükle.
                </div>
                
{showReport && analysisReport && (
    <div className={`mt-8 p-8 rounded-[2.5rem] border-2 backdrop-blur-md animate-in fade-in zoom-in duration-500 ${analysisReport.finalScore >= 70 ? 'border-cyan-500/30 bg-cyan-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
        
        
        <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-6">
            <div>
                <h3 className={`text-2xl font-black italic uppercase tracking-tighter ${analysisReport.finalScore >= 70 ? 'text-cyan-400' : 'text-red-400'}`}>
                    {analysisReport.finalScore >= 70 ? '✅ SİBER YETERLİLİK ONAYLANDI' : '❌ PROTOKOL HATASI TESPİT EDİLDİ'}
                </h3>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">AI Denetim Raporu</p>
            </div>
            <div className="text-right">
                <div className={`text-4xl font-black ${analysisReport.finalScore >= 70 ? 'text-cyan-400' : 'text-red-500'}`}>
                    {analysisReport.finalScore}<span className="text-sm opacity-50">/100</span>
                </div>
            </div>
        </div>

        <div className="space-y-6">
            
            <div className="relative p-6 bg-white/[0.03] border-l-4 border-cyan-500 rounded-r-2xl animate-in slide-in-from-left-4 duration-700">
                <div className="flex items-center gap-2 mb-2">
                    <Bot size={16} className="text-cyan-500" />
                    <span className="text-cyan-500 font-black uppercase text-[10px] tracking-widest">R-Ai Mentor Notu:</span>
                </div>
                <p className="text-white text-sm italic leading-relaxed">
                    "{analysisReport.aiMentor || "Sistem analizi yapılıyor, mentor yorumu oluşturuluyor..."}"
                </p>
            </div>

            {/* rOSLYN TEKNİK BULGULAR */}
            <div className="space-y-3">
                <span className="text-gray-600 font-black uppercase text-[9px] tracking-widest block mb-2">Teknik Kontrol Listesi (Roslyn):</span>
                {analysisReport.feedback && analysisReport.feedback.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2">
                        {analysisReport.feedback.map((f, i) => (
                            <div key={i} className="flex items-center gap-3 text-[11px] text-gray-400 bg-black/40 p-3 rounded-xl border border-white/5 group hover:border-cyan-500/30 transition-all">
                                <AlertTriangle size={14} className={f.includes('❌') || f.includes('⚠️') ? 'text-red-500' : 'text-cyan-500'} />
                                <span className="font-mono">{f}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center gap-2 text-[11px] text-green-400 bg-green-500/10 p-3 rounded-xl">
                        <CheckCircle2 size={14} />
                        Müfredat tekniklerine %100 uyum sağlandı.
                    </div>
                )}
            </div>

            
            <div className="pt-4">
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                        className={`h-full transition-all duration-1000 ${analysisReport.finalScore >= 70 ? 'bg-cyan-500' : 'bg-red-500'}`}
                        style={{ width: `${analysisReport.finalScore}%` }}
                    ></div>
                </div>
            </div>
        </div>

        <button 
            onClick={() => setShowReport(false)}
            className="mt-8 w-full py-4 border border-white/5 hover:bg-white/5 text-[10px] font-black uppercase tracking-[0.5em] text-gray-600 hover:text-white transition-all rounded-2xl"
        >
            ANALİZİ KAPAT 
        </button>
    </div>
)}
            </main>
        </div>
    );
};

export default AiAssistant;
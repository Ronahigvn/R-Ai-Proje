import React, { useState } from 'react';
import { BookOpen, Code, Terminal, CheckCircle2, FileText, ChevronRight, Award, Zap, Flame } from 'lucide-react'; // Zap ve Flame eklendi
import Sertifika from '../../sertifika/Prosertifika';
import AiAssistant from "../../AI/AiAssistant";
import YetkinlikMatrisi from "../../Dashboard/Course/YetkinlikMatrisi";
const ProLesson = ({ user, setUserData, topicTitle, userAssignments }) => {
  const [activeTab, setActiveTab] = useState('theory');
  const [isFinished, setIsFinished] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col">
     
      <header className="border-b border-slate-800 bg-[#0f172a]/50 p-4 flex justify-between items-center backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
            <BookOpen className="text-cyan-400" size={20} />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-widest">{topicTitle || "Modül 01: Bellek Yönetimi"}</h1>
            <p className="text-xs text-slate-500">C# Teknik Yetkinlik Eğitimi</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          
          <div className="flex items-center gap-2 bg-orange-500/10 px-3 py-1.5 rounded-xl border border-orange-500/20">
            <Flame size={16} className="text-orange-500 animate-pulse" />
            <span className="text-xs font-black text-orange-500">{user?.streak || 0} GÜN</span>
          </div>

          <div className="text-right hidden md:block">
            <p className="text-[10px] uppercase text-slate-500 font-bold tracking-tighter">İlerleme</p>
            <div className="w-32 h-1.5 bg-slate-800 rounded-full mt-1">
              <div className={`h-full bg-cyan-500 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(34,211,238,0.5)] ${isFinished ? 'w-full' : 'w-3/4'}`}></div>
            </div>
          </div>
          <button 
            onClick={() => setIsFinished(true)}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-md text-xs font-bold transition-all"
          >
            Görevi Tamamla
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        <section className="w-full md:w-1/2 border-r border-slate-800 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4 mb-8 border-b border-slate-800">
              <button 
                onClick={() => setActiveTab('theory')}
                className={`pb-4 text-sm font-bold transition-all ${activeTab === 'theory' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Teorik Anlatım
              </button>
              <button 
                onClick={() => setActiveTab('docs')}
                className={`pb-4 text-sm font-bold transition-all ${activeTab === 'docs' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Teknik Doküman
              </button>
            </div>

            <article className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-white mb-6">Değişkenlerde Bellek Yerleşimi</h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                C# dilinde veriler bellekte iki ana bölgede tutulur...
              </p>
              
              <div className="bg-slate-900/50 border-l-4 border-cyan-600 p-4 my-6 rounded-r-lg text-xs italic text-slate-300">
                "Mülakat Notu: Struct ve Class arasındaki en temel fark, yerleşim biçimleridir."
              </div>

              {/*  R-Ai  ve odev */}
              <div className="my-10">
                <AiAssistant topicTitle={topicTitle} userProfile={user} />
              </div>

              
              <div className="mb-10 bg-gradient-to-r from-cyan-900/20 to-transparent p-6 rounded-3xl border border-cyan-500/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-500 p-3 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                    <Zap size={24} className="text-black" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-lg leading-none">{user?.xp || 0} XP</h4>
                    <p className="text-[10px] text-cyan-500 uppercase tracking-widest mt-1 font-bold">Hesaplama Gücü</p>
                  </div>
                </div>
                <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-bold block uppercase">Level {user?.level || 1}</span>
                    <div className="w-24 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                        <div className="h-full bg-cyan-400 w-1/2"></div>
                    </div>
                </div>
              </div>

<div className="mb-6 bg-gradient-to-r from-cyan-900/20 to-transparent p-6 rounded-3xl border border-cyan-500/20 flex items-center justify-between">
    <div className="flex items-center gap-4">
        <div className="bg-cyan-500 p-3 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <Zap size={24} className="text-black" />
        </div>
        <div>
            <h4 className="text-white font-black text-lg leading-none">{user?.xp || 0} XP</h4>
            <p className="text-[10px] text-cyan-500 uppercase tracking-widest mt-1 font-bold">Hesaplama Gücü</p>
        </div>
    </div>
    <div className="text-right">
        <span className="text-[10px] text-slate-500 font-bold block uppercase">Level {user?.level || 1}</span>
        <div className="w-24 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-cyan-400 w-1/2"></div>
        </div>
    </div>
</div>


<div className="mb-10">
    <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-4 bg-cyan-500 rounded-full" />
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">
            Teknik Yetkinlik Matrisi
        </h3>
    </div>
    <YetkinlikMatrisi matrixData={user?.matrix} />
</div>
              
              <div className="mb-10">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Terminal size={18} className="text-cyan-500" /> Ödev Geçmişi
                </h3>
                <div className="space-y-2">
                  {userAssignments && userAssignments.filter(a => a.topic === topicTitle).length > 0 ? (
                    userAssignments
                      .filter(a => a.topic === topicTitle)
                      .map((assign, i) => (
                        <div key={i} className="flex justify-between items-center bg-[#0f172a] p-4 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all group">
                          <span className="text-slate-500 text-[11px] font-mono group-hover:text-slate-300">{assign.date}</span>
                          <div className="flex items-center gap-3">
                            <div className="h-1 w-8 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-cyan-500" style={{width: `${assign.score * 10}%`}}></div>
                            </div>
                            <span className="text-cyan-400 font-black text-xs">{assign.score}/10 PN</span>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-6 border-2 border-dashed border-white/5 rounded-2xl">
                      <p className="text-slate-600 text-xs italic font-light tracking-wide">Henüz bu konuda bir kayıt bulunamadı.</p>
                    </div>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 pt-6 border-t border-slate-800">
                <CheckCircle2 size={18} className="text-green-500" /> Pratik Görev
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Aşağıdaki editörde, <code className="text-pink-400">counter</code> isimli bir değişken tanımlayın.
              </p>
            </article>

            {isFinished && (
              <div className="mt-12 p-6 border border-cyan-500/30 rounded-2xl bg-cyan-500/5 animate-in zoom-in duration-500">
                <div className="flex items-center gap-3 mb-6 text-yellow-500">
                  <Award size={32} />
                  <h3 className="text-xl font-bold italic">Eğitimi Tamamladın, Şövalye!</h3>
                </div>
                <Sertifika userName={user?.displayName || "Ronahi"} />
              </div>
            )}
          </div>
        </section>

        
        <section className="w-full md:w-1/2 bg-[#010409] flex flex-col">
          <div className="bg-[#161b22] px-4 py-2 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <FileText size={14} /> Solution.cs
            </div>
          </div>
          
          <div className="flex-1 p-6 font-mono text-sm">
             <span className="text-purple-400">using</span> System;<br/>
             <span className="text-purple-400">public class</span> <span className="text-yellow-200">Program</span><br/>
             {'{'}<br/>
             &nbsp;&nbsp;<span className="text-purple-400">public static void</span> <span className="text-blue-400">Main</span>()<br/>
             &nbsp;&nbsp;{'{'} <br/>
             &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-500">// Kodunuzu buraya yazın</span><br/>
             &nbsp;&nbsp;&nbsp;&nbsp;<div className="bg-cyan-500/10 w-full h-6 animate-pulse border-l-2 border-cyan-500 mt-1"></div>
             &nbsp;&nbsp;{'}'}<br/>
             {'}'}
          </div>

          <div className="h-1/3 border-t border-slate-800 bg-[#0d1117] p-4 font-mono">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Konsol Çıktısı</span>
              <button className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded text-[10px] font-bold flex items-center gap-1">
                <Code size={12} /> KODU ÇALIŞTIR
              </button>
            </div>
            <div className="text-green-500/80 text-xs">
              {'>'} Sistem hazır...<br/>
              {'>'} {isFinished ? "Görev başarıyla tamamlandı!" : "Derleme bekleniyor..."}
            </div>
          </div>
        </section> 
      </main>
    </div>
  );
};

export default ProLesson;
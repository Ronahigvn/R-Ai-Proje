import React, { useState} from 'react';
import { Brain, Trophy, Code2, ChevronRight, Sparkles, BookOpen, Layers, Database, Cpu, X } from 'lucide-react';
import { Toaster } from 'react-hot-toast'; 
import ModeSelector from './ModeSelector';
import FunLesson from '../Modes/FunMode/FunLesson'; 
import ProLesson from '../Modes/ProfessionalMode/ProLesson';
import Register from '../Auth/Register'; 
import Login from '../Auth/Login'; 
import Playground from './Playground'; 
import ProDashboard from '../Dashboard/ProDashboard'; 
import FunDashboard from '../Dashboard/FunDashboard'; 
import Settings from '../Dashboard/Settings'; 
import FunCourseView from '../Dashboard/Course/FunCourseView'; 
import ProCourseView from '../Dashboard/Course/ProCourseView';
import PotionLab from '../Dashboard/Course/PotionLab';

const LandingPage = ({ onStart, onStartTest, user, setUserData, addToErrorPool, wrongAnswersPool }) => {
  const [view, setView] = useState('home'); 
  const [authMode, setAuthMode] = useState(null); 
  const [activeMode, setActiveMode] = useState(null); 
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false); 
  const userData = user;

  
  const modules = [
    {
      title: "Modül 1: C# Sentaksı & Temelleri",
      desc: "Değişkenler, değer ve referans tipleri, bellek yönetimi (Stack & Heap).",
      icon: <Code2 className="text-cyan-400" size={24} />
    },
    {
      title: "Modül 2: Kontrol Yapıları & Algoritmalar",
      desc: "Koşul blokları, döngüler ve performans odaklı algoritma optimizasyonları.",
      icon: <Cpu className="text-purple-400" size={24} />
    },
    {
      title: "Modül 3: Nesne Yönelimli Programlama (OOP)",
      desc: "Sınıflar, Encapsulation, Inheritance, Polymorphism ve Abstraction prensipleri.",
      icon: <Layers className="text-pink-400" size={24} />
    },
    {
      title: "Modül 4: LINQ & Veri Koleksiyonları",
      desc: "List, Dictionary, Koleksiyon yapıları ve LINQ sorgularıyla efektif veri yönetimi.",
      icon: <Database className="text-emerald-400" size={24} />
    }
  ];

  const handleAuthSuccess = (data) => {
    
    const savedMode = localStorage.getItem('userMode');
    
    let updatedData = { ...data };
    
    if (savedMode && data.mode !== savedMode) {
      
      updatedData.mode = savedMode;
      console.log("Mod Koruması Aktif: Veritabanı ezildi, yerel mod korundu:", savedMode);
    } else if (data.mode) {
      
      localStorage.setItem('userMode', data.mode);
    }

    setUserData(updatedData); 
    setView('dashboard');
    setAuthMode(null);
  };

  const handleModeSelect = (selectedMode) => {
    setActiveMode(selectedMode);
  };


  if (activeMode === 'fun') return <FunLesson user={userData} setUserData={setUserData} onBack={() => setActiveMode(null)} />;
  if (activeMode === 'professional') return <ProLesson user={userData} setUserData={setUserData} onBack={() => setActiveMode(null)} />;

  
  if (view === 'course') {
    
    const currentMode = userData?.mode || localStorage.getItem('userMode') || 'fun';
    return currentMode === 'pro' ? (
      <ProCourseView user={userData} setUserData={setUserData} addToErrorPool={addToErrorPool} onBack={() => setView('dashboard')} />
    ) : (
      <FunCourseView user={userData} setUserData={setUserData} addToErrorPool={addToErrorPool} onBack={() => setView('dashboard')} />
    );
  }


  if (view === 'potion_lab') {
    return (
      <PotionLab 
        user={userData} 
        setUserData={setUserData} 
        wrongAnswersPool={wrongAnswersPool} 
        onBack={() => setView('dashboard')} 
      />
    );
  }


  if (view === 'settings') {
    return <Settings user={userData} setUserData={setUserData} onBack={() => setView('dashboard')} />;
  }


  if (view === 'dashboard') {
    
    const currentMode = userData?.mode || localStorage.getItem('userMode') || 'fun';
    
    if (currentMode === 'pro' || currentMode === 'professional') {
      return (
        <ProDashboard 
          user={userData} 
          wrongAnswersPool={wrongAnswersPool}
          onStartCourse={() => setView('course')} 
          onStartTest={onStartTest} 
          onSettings={() => setView('settings')}
        />
      );
    } else {
      return (
        <FunDashboard 
          user={userData} 
          wrongAnswersPool={wrongAnswersPool}
          onStartCourse={() => setView('course')} 
          onStartTest={onStartTest} 
          onSettings={() => setView('settings')}
        />
      );
    }
  }

 
  if (view === 'playground') return <Playground onStartOnboarding={() => { setView('home'); setAuthMode('register'); }} />;
  if (view === 'modes') return <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6"><ModeSelector onSelectMode={handleModeSelect} /></div>;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white overflow-y-auto no-scrollbar">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '16px',
          },
        }}
      />

      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-white/5 backdrop-blur-md sticky top-0 z-40">
        <div onClick={() => setView('home')} className="text-2xl font-black text-cyan-400 tracking-tighter cursor-pointer italic flex items-center gap-2">
          <Code2 size={28} /> RCODE
        </div>
        <div className="flex gap-4">
          <button onClick={() => setAuthMode('login')} className="text-gray-400 hover:text-white transition font-medium text-sm uppercase tracking-widest">Giriş Yap</button>
          <button onClick={() => setAuthMode('register')} className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2 rounded-full font-bold transition shadow-lg shadow-cyan-500/20 text-sm">Ücretsiz Başla</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-20 pb-20 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] -z-10 rounded-full"></div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold animate-pulse uppercase tracking-widest">
          <Sparkles size={14} /> Yapay Zeka Destekli C# Eğitimi
        </div>
        
        <h1 className="text-6xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
          Geleceğin Kodunu <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 italic">Kendi Tarzınla Yaz</span>
        </h1>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
          İster oyun oynayarak (Fun Mode), ister kurumsal standartlarda (Pro Mode) 
          C# uzmanı ol. Senin öğrenme hızına adapte olan tek platform.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 mb-24">
          <button onClick={() => setView('playground')} className="bg-cyan-500 hover:bg-cyan-400 text-black font-black py-5 px-12 rounded-2xl flex items-center justify-center transition-all transform hover:scale-105 shadow-xl shadow-cyan-500/20 text-lg italic">
            HEMEN DENEYİMLE <ChevronRight className="ml-2" />
          </button>
          
         
          <button 
            onClick={() => setIsRoadmapOpen(true)}
            className="bg-white/5 hover:bg-white/10 border border-white/10 py-5 px-12 rounded-2xl transition-all font-bold text-lg opacity-80"
          >
            Müfredatı İncele
          </button>
        </div>

        
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="group p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all cursor-default shadow-lg">
            <div className="bg-cyan-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
              <Brain className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4 italic text-white">Adaptif Yapay Zeka</h3>
            <p className="text-gray-400 leading-relaxed text-sm font-medium">Algoritmamız eksik olduğun C# konularını analiz eder ve sana özel bir yol haritası çıkarır.</p>
          </div>

          <div className="group p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all cursor-default shadow-lg">
            <div className="bg-purple-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
              <Trophy className="text-purple-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4 italic text-white">Oyunlaştırma</h3>
            <p className="text-gray-400 leading-relaxed text-sm font-medium">Her ders bir seviye, her kod satırı bir XP! Rozetleri topla ve liglerde yüksel.</p>
          </div>

          <div className="group p-8 bg-white/5 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all cursor-default shadow-lg">
            <div className="bg-pink-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
              <Code2 className="text-pink-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4 italic text-white">İki Farklı Dünya</h3>
            <p className="text-gray-400 leading-relaxed text-sm font-medium">Eğlence ve profesyonellik arasında köprü kurduk. Modunu seç and kodlamaya başla.</p>
          </div>
        </div>
      </main>

      
      {authMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/95 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-2xl">
            {authMode === 'register' ? (
              <Register onClose={() => setAuthMode(null)} onRegisterSuccess={handleAuthSuccess} />
            ) : (
              <Login onClose={() => setAuthMode(null)} onLoginSuccess={handleAuthSuccess} />
            )}
          </div>
        </div>
      )}

      
      {isRoadmapOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[500] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="w-full max-w-3xl bg-[#0b0c10] border border-cyan-500/20 rounded-[3rem] p-8 md:p-12 relative shadow-[0_0_80px_rgba(6,182,212,0.15)] max-h-[85vh] overflow-y-auto custom-scrollbar-cyan">
            
            <button 
              onClick={() => setIsRoadmapOpen(false)} 
              className="absolute top-8 right-8 text-gray-500 hover:text-white p-2.5 bg-white/5 rounded-full transition-all hover:rotate-90 duration-300"
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-4 mb-10 border-b border-white/5 pb-6 text-left">
              <div className="bg-cyan-500/10 border border-cyan-500/30 p-3 rounded-2xl">
                <BookOpen size={32} className="text-cyan-400" />
              </div>
              <div>
                <h2 className="text-2xl font-black italic tracking-wide text-white uppercase">RCODE C# YOL HARİTASI</h2>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">Yapay zekâ destekli modüler eğitim müfredatı.</p>
              </div>
            </div>

            <div className="relative border-l border-cyan-900/40 ml-4 pl-8 space-y-10 text-left">
              {modules.map((mod, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -left-[53px] top-0 bg-[#0b0c10] border border-cyan-900/60 p-2.5 rounded-xl group-hover:border-cyan-400 transition-colors shadow-lg">
                    {mod.icon}
                  </div>
                  <div className="bg-[#12141c]/50 border border-white/[0.02] p-6 rounded-[2rem] hover:border-cyan-500/10 transition-all backdrop-blur-sm">
                    <h3 className="text-lg font-black text-white mb-2 group-hover:text-cyan-400 transition-colors uppercase italic tracking-tight">{mod.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-xs md:text-sm font-medium">{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
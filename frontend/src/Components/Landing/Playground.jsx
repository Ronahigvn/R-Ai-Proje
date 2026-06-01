import React, { useState, useEffect } from 'react';
import { Sparkles, Code2, ChevronRight, MessageSquare, Rocket, Terminal, Cpu } from 'lucide-react';
import toast from 'react-hot-toast';

const Playground = ({ onStartOnboarding }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Selam! Ben senin AI kod asistanın. C# dünyasına girmeden önce merak ettiğin bir şey var mı? Mesela "C# ile neler yapabilirim?" diye sorabilirsin!' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

 
  const getAIResponse = (userInput) => {
    const text = userInput.toLowerCase();
    if (text.includes("nedir") || text.includes("ne işe yarar")) {
      return "C# (C-Sharp), Microsoft tarafından geliştirilen çok güçlü ve popüler bir dildir. Oyunlardan (Unity), mobil uygulamalara kadar her şeyi yapabilirsin! 🚀";
    }
    if (text.includes("değişken")) {
      return "Değişkenler, verileri sakladığımız kutulardır. Mesela; int yas = 25; yazdığında 'yas' isminde bir kutuya 25 sayısını koymuş olursun. Çok basit değil mi? 😊";
    }
    return "Harika bir başlangıç! C# öğrenmek senin için bir süper güç olacak. Daha fazlasını keşfetmek için profilini oluşturup eğitime başlamaya ne dersin?";
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    
    setTimeout(() => {
      const aiResponse = { role: 'ai', content: getAIResponse(input) };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      toast.success("AI cevapladı!", { duration: 1000 });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
      
      
      <div className="max-w-5xl w-full flex items-center justify-between mb-8 px-4">
        <div className="flex items-center gap-4">
          <div className="bg-cyan-500/20 p-3 rounded-2xl border border-cyan-500/30 animate-pulse">
            <Cpu className="text-cyan-400" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black italic tracking-tighter leading-none">AI CORE PREVIEW</h2>
            <span className="text-[10px] text-cyan-500 font-bold uppercase tracking-widest">Neural Engine v1.0</span>
          </div>
        </div>
        <button 
          onClick={onStartOnboarding}
          className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-all"
        >
          DENEMEYİ BİTİR VE KAYDOL <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-8 bg-[#0f172a]/40 p-8 rounded-[3.5rem] border border-white/5 backdrop-blur-3xl shadow-2xl relative">
        
        
        <div className="flex flex-col h-[450px]">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar mb-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-cyan-500 text-black font-bold rounded-tr-none' 
                  : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none italic'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-2xl animate-pulse text-xs text-gray-500">AI yazıyor...</div>
              </div>
            )}
          </div>
          
          <div className="relative">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="C# hakkında bir şey sor..."
              className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl focus:border-cyan-500 outline-none pr-16 text-sm transition-all"
            />
            <button 
              onClick={handleSendMessage}
              className="absolute right-3 top-3 bg-cyan-500 p-2.5 rounded-xl text-black hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20"
            >
              <ChevronRight size={20} strokeWidth={3} />
            </button>
          </div>
        </div>

        
        <div className="flex flex-col gap-6">
          <div className="flex-1 bg-[#0d1117] rounded-[2.5rem] p-8 border border-white/5 font-mono text-sm relative group overflow-hidden shadow-inner">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <Terminal size={40} className="text-cyan-500" />
            </div>
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
            </div>
            <div className="space-y-2">
              <div className="text-gray-500 italic">// AI Önerilen Kod Taslağı</div>
              <div className="text-blue-400">using <span className="text-white">System;</span></div>
              <div className="text-purple-400 mt-4">public class <span className="text-yellow-400">Program</span></div>
              <div className="text-white">{`{`}</div>
              <div className="pl-4 text-purple-400">  static void <span className="text-yellow-400">Main</span>()</div>
              <div className="pl-4 text-white">{`  {`}</div>
              <div className="pl-8 text-green-400">    Console.WriteLine(<span className="text-orange-400">"Merhaba Gelecek!"</span>);</div>
              <div className="pl-4 text-white">{`  }`}</div>
              <div className="text-white">{`}`}</div>
            </div>
          </div>

          <button 
            onClick={onStartOnboarding}
            className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 p-6 rounded-[2rem] font-black text-black shadow-2xl shadow-cyan-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 text-xl italic"
          >
            HESABINI OLUŞTUR VE BAŞLA <Rocket size={24} className="group-hover:translate-y-[-4px] group-hover:translate-x-[4px] transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Playground;
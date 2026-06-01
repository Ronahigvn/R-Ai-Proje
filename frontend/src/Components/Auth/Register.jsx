import React, { useState } from 'react';
import { Rocket, Briefcase, ChevronRight, Sparkles, Target, GraduationCap, Mail, Lock, X, User } from 'lucide-react'; // User ikonu eklendi
import { auth, db } from '../../Services/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'; 
import { doc, setDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const Register = ({ onClose, onRegisterSuccess }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    displayName: '', 
    email: '',
    password: '',
    goal: '',
    mode: ''
  });

  const handleRegister = async () => {
    if (!formData.displayName || !formData.email || !formData.password) {
      toast.error("Lütfen tüm alanları doldur!");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      
      await updateProfile(user, {
        displayName: formData.displayName
      });

      
      if (formData.mode) {
        localStorage.setItem('userMode', formData.mode);
        localStorage.setItem('app_mode', formData.mode); 
      } else {
        localStorage.setItem('userMode', 'fun');
        localStorage.setItem('app_mode', 'fun');
      }
      

      // Firestore Kaydı
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: formData.displayName, 
        email: formData.email,
        goal: formData.goal,
        mode: formData.mode,
        xp: 0,
        level: 1,
        badges: [],
        createdAt: new Date().toISOString()
      });

      toast.success(`Hoş geldin, ${formData.displayName}!`);
      onRegisterSuccess({ ...formData, uid: user.uid });
    } catch (error) {
      toast.error("Hata: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center p-6 font-sans overflow-hidden relative">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="w-full max-w-2xl relative z-10 bg-[#0f172a]/40 p-8 md:p-12 rounded-[3rem] border border-white/5 backdrop-blur-xl">
        
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/20 hover:text-white transition-all group"
        >
          <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        <div className="flex items-center gap-2 mb-12 opacity-50">
          <Sparkles className="text-cyan-400" size={20} />
          <span className="text-sm font-bold tracking-widest uppercase italic text-white">Onboarding süreci</span>
          <div className="h-[1px] flex-1 bg-white/10 ml-4"></div>
        </div>

        
        {step === 1 && (
          <div className="flex flex-col gap-6 animate-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black italic tracking-tight uppercase text-white">Neden C# öğrenmek istiyorsun?</h2>
            <div className="grid gap-4 text-white">
              {[
                { id: 'job', label: 'İş Bulmak & Kariyer', icon: <Target className="text-cyan-400" /> },
                { id: 'school', label: 'Okul / Sınav Hazırlığı', icon: <GraduationCap className="text-purple-400" /> },
                { id: 'hobby', label: 'Oyun Geliştirmek / Hobi', icon: <Rocket className="text-pink-400" /> }
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => { setFormData({...formData, goal: item.id}); setStep(2); }}
                  className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-cyan-500/50 transition-all text-left group"
                >
                  <div className="p-3 bg-black/40 rounded-xl group-hover:scale-110 transition-transform">{item.icon}</div>
                  <span className="font-bold text-lg">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        
        {step === 2 && (
          <div className="flex flex-col gap-6 animate-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black italic tracking-tight text-cyan-400 uppercase">Tarzını Belirle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
              <button 
                onClick={() => { setFormData({...formData, mode: 'fun'}); setStep(3); }}
                className={`p-8 rounded-[2.5rem] border-2 transition-all text-left relative overflow-hidden group ${formData.mode === 'fun' ? 'border-purple-500 bg-purple-500/10' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
              >
                <Rocket size={40} className="mb-4 text-purple-400" />
                <h3 className="text-2xl font-black mb-2 italic">FUN MOD</h3>
                <p className="text-sm text-gray-400 font-medium">Hikayeler, XP'ler og oyunlaştırma ile öğren.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, mode: 'pro'}); setStep(3); }}
                className={`p-8 rounded-[2.5rem] border-2 transition-all text-left relative overflow-hidden group ${formData.mode === 'pro' ? 'border-cyan-500 bg-cyan-500/10' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
              >
                <Briefcase size={40} className="mb-4 text-cyan-400" />
                <h3 className="text-2xl font-black mb-2 italic">PRO MOD</h3>
                <p className="text-sm text-gray-400 font-medium">Teknik dokümanlar ve kurumsal standartlar.</p>
              </button>
            </div>
          </div>
        )}

        
        {step === 3 && (
          <div className="flex flex-col gap-6 animate-in slide-in-from-right duration-500">
            <h2 className="text-3xl font-black italic tracking-tight uppercase text-white">SON ADIM: HESABINI OLUŞTUR</h2>
            <div className="space-y-4">
              
              <div className="relative group">
                <User className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Adın Soyadın" 
                  value={formData.displayName}
                  onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-xl focus:border-cyan-500 outline-none text-white transition-all"
                  required 
                />
              </div>

              <div className="relative group">
                <Mail className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="E-posta Adresin" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-xl focus:border-cyan-500 outline-none text-white transition-all"
                  required 
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="Şifre Oluştur" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 p-4 pl-12 rounded-xl focus:border-cyan-500 outline-none text-white transition-all"
                  required 
                />
              </div>

              <button 
                onClick={handleRegister}
                disabled={loading}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-black py-5 rounded-xl transition-all shadow-xl shadow-cyan-500/30 uppercase tracking-tighter text-lg"
              >
                {loading ? "Sistem Hazırlanıyor..." : "Macerayı Başlat 🚀"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 flex gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 flex-1 rounded-full transition-all duration-500 ${s <= step ? 'bg-cyan-500' : 'bg-white/10'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Register;
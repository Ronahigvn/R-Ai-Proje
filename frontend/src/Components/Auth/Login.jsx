import React, { useState } from 'react';
import { auth, db } from '../../Services/firebase'; 
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore'; 
import { LogIn, Mail, Lock, Sparkles, X } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Lütfen önce e-posta adresinizi girin!", {
        style: { borderRadius: '12px', background: '#1e293b', color: '#fff' }
      });
      return;
    }
    
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("Şifre sıfırlama bağlantısı e-postanıza gönderildi!", {
        duration: 5000,
        icon: '📧',
        style: {
          borderRadius: '16px',
          background: '#0f172a',
          color: '#22d3ee',
          border: '1px solid rgba(34, 211, 238, 0.2)'
        },
      });
    } catch (error) {
      toast.error("Hata: " + error.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      
      if (userDoc.exists()) {
        const fullUserData = userDoc.data();
        
        
        if (fullUserData.mode) {
          localStorage.setItem('userMode', fullUserData.mode);
        } else {
          
          localStorage.setItem('userMode', 'fun'); 
        }
        

        onLoginSuccess(fullUserData); 
      } else {
        toast.error("Kullanıcı kaydı bulunamadı!");
      }

    } catch (error) {
      let errorMessage = "Bir siber hata oluştu. Lütfen tekrar dene.";

      switch (error.code) {
        case 'auth/invalid-email':
          errorMessage = "Girdiğin e-posta adresi geçersiz görünüyor.";
          break;
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential': 
          errorMessage = "E-posta veya şifre hatalı. Kimliğini kontrol et şövalye!";
          break;
        case 'auth/too-many-requests':
          errorMessage = "Çok fazla başarısız deneme! Sistem kendini korumaya aldı, biraz bekle.";
          break;
        default:
          errorMessage = "Sistem Hatası: " + error.message;
      }

      toast.error(errorMessage, {
        style: {
          background: '#020617',
          color: '#fff',
          border: '1px solid #ef4444',
          borderRadius: '16px',
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          fontStyle: 'italic'
        }
      });
      
    } finally { 
      setLoading(false);
    }
  };

  
  const handleClose = () => {
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div className="bg-[#0f172a] p-10 rounded-[2.5rem] border border-white/10 w-full shadow-2xl relative animate-in fade-in zoom-in duration-300 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full"></div>

      <button 
        onClick={handleClose} 
        className="absolute top-6 right-6 text-white/20 hover:text-white transition-all group z-10"
      >
        <X size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
      </button>

      <div className="text-center mb-10 pt-4">
        <div className="inline-flex p-4 bg-cyan-500/10 rounded-2xl mb-4 border border-cyan-500/20">
          <LogIn className="text-cyan-400" size={32} />
        </div>
        <h2 className="text-3xl font-black text-white italic tracking-tight uppercase">Tekrar Hoş Geldin</h2>
        <p className="text-gray-400 text-sm mt-2 font-medium">Sistem hazır, kodlamaya devam edelim mi?</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-5 relative z-10">
        <div className="relative group">
          <Mail className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
          <input 
            type="email" 
            value={email} 
            placeholder="E-posta Adresi" 
            className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 rounded-xl focus:outline-none focus:border-cyan-500 text-white transition-all outline-none"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="relative group">
          <Lock className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
          <input 
            type="password" 
            value={password} 
            placeholder="Şifre" 
            className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 rounded-xl focus:outline-none focus:border-cyan-500 text-white transition-all outline-none"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex justify-end mt-2">
          <button 
            type="button" 
            onClick={handleForgotPassword}
            className="text-[10px] font-black tracking-[0.2em] text-white/30 hover:text-cyan-400 transition-colors uppercase italic"
          >
            ŞİFREMİ UNUTTUM?
          </button>
        </div>

        <button 
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-black py-5 rounded-xl shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-50"
        >
          {loading ? "GİRİŞ YAPILIYOR..." : "SİSTEME GİRİŞ YAP"} <Sparkles size={18} />
        </button>
      </form>
    </div>
  );
};

export default Login;
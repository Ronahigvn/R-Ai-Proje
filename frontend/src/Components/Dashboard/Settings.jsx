import React, { useState } from 'react';
import { 
    ChevronLeft, ArrowLeft, User, Bell, Volume2, Moon, 
    Smartphone, Shield, Lock, Monitor, LogOut, 
    ShieldCheck, RefreshCw, Save 
} from 'lucide-react';
import { db, auth } from '../../Services/firebase';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore'; 
import { sendPasswordResetEmail, updateProfile } from 'firebase/auth';
import toast from 'react-hot-toast';
const Settings = ({ user, setUserData, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState(user?.displayName || "");

  
  const isPro = user?.mode === 'pro';
  const themeColor = isPro ? 'text-cyan-400' : 'text-purple-400';
  const themeBorder = isPro ? 'border-cyan-500/20' : 'border-purple-500/20';
  const themeBg = isPro ? 'bg-cyan-500/10' : 'bg-purple-500/10';
  const themeHover = isPro ? 'hover:bg-cyan-500' : 'hover:bg-purple-500';


  const handleUpdateName = async () => {
    if (!newName.trim()) return toast.error("İsim boş olamaz!");
    setLoading(true);
    try {
      // 1. Firebase Auth Güncelle
      await updateProfile(auth.currentUser, { displayName: newName });
      // 2. Firestore Güncelle
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { displayName: newName });
      // 3. Local State Güncelle
      setUserData({ ...user, displayName: newName });
      toast.success("Profil ismi güncellendi!");
    } catch (error) {
      toast.error("Hata: " + error.message);
    } finally {
      setLoading(false);
    }
  };
 
const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
        "DİKKAT: Siber kimliğin ve tüm ilerlemen kalıcı olarak imha edilecek. Bu işlem geri alınamaz! Onaylıyor musun?"
    );

    if (!confirmDelete) return;

    setLoading(true);
    const currentUser = auth.currentUser;

    try {
        if (currentUser) {
            // 1. Firestore Verilerini Sil
            const userRef = doc(db, "users", currentUser.uid);
            await deleteDoc(userRef);

            
            await currentUser.delete();

            
            localStorage.clear();

            toast.success("Siber kimlik başarıyla imha edildi. Sistemden çıkılıyor...");
            
            
            setTimeout(() => {
                window.location.href = "/";
            }, 2000);
        }
    } catch (error) {
        console.error("Silme hatası:", error);
        if (error.code === 'auth/requires-recent-login') {
            toast.error("Kritik işlem: Lütfen çıkış yapıp tekrar giriş yaptıktan sonra hesabı silmeyi deneyin (Güvenlik gereği).");
        } else {
            toast.error("İmha işlemi başarısız: " + error.message);
        }
    } finally {
        setLoading(false);
    }
};
const handleResetPassword = async () => {
    const userEmail = auth.currentUser?.email;

    if (!userEmail) {
        toast.error("Siber kimlik tespit edilemedi!");
        return;
    }

    try {
        await sendPasswordResetEmail(auth, userEmail);
        toast.success(
            "Siber mühür e-postana gönderildi! Gelen kutunu kontrol et.", 
            { duration: 6000, style: { background: '#020617', color: '#a855f7', border: '1px solid #a855f7' } }
        );
    } catch (error) {
        toast.error("İletişim hatası: " + error.message);
    }
};
  const handleModeChange = async (newMode) => {
    if (user.mode === newMode) return;
    setLoading(true);
    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { mode: newMode });
      setUserData({ ...user, mode: newMode }); 
      toast.success(`${newMode.toUpperCase()} Moduna Geçildi!`, {
        icon: '🚀',
        style: { borderRadius: '10px', background: '#333', color: '#fff' }
      });
    } catch (error) {
      toast.error("Mod güncellenemedi!");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    try {
      await sendPasswordResetEmail(auth, user.email);
      toast.success("Şifre sıfırlama bağlantısı e-postanıza gönderildi!");
    } catch (error) {
      toast.error("İşlem başarısız: " + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      toast.success("Oturum kapatıldı.");
      window.location.href = "/"; 
    } catch (error) {
      toast.error("Çıkış yapılırken hata oluştu.");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-12 font-sans animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl mx-auto">
        
        <header className="flex justify-between items-center mb-12 pb-6 border-b border-white/5">
          <button 
            onClick={onBack} 
            className={`group flex items-center gap-2 text-gray-400 hover:${themeColor} transition-all font-black text-xs uppercase tracking-[0.2em]`}
          >
            <div className={`p-2 rounded-full bg-white/5 group-hover:${themeBg} transition-colors`}>
              <ChevronLeft size={18} />
            </div>
            Panele Dön
          </button>
         
        </header>

        <h1 className="text-5xl font-black italic tracking-tighter mb-12 uppercase flex items-center gap-4">
          AYARLAR <ShieldCheck className={isPro ? 'text-cyan-500' : 'text-purple-500'} size={32} />
        </h1>

        <div className="space-y-6">
          
          {/* HESAP BİLGİLERİ VE İSİM DEĞİŞTİRME */}
          <section className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:border-white/20 transition-colors">
            <div className={`flex items-center gap-4 mb-8 ${themeColor} transition-colors duration-500`}>
              <User size={24} />
              <h2 className="text-xl font-black italic uppercase tracking-tight">Hesap Yönetimi</h2>
            </div>
            
            <div className="space-y-6">
              {/* İSİM GÜNCELLEME ALANI */}
              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">İsim</label>
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="flex-1 bg-black/20 p-4 rounded-2xl border border-white/5 focus:border-cyan-500 outline-none transition-all font-bold text-white placeholder:text-gray-700"
                    placeholder="Adın Soyadın"
                  />
                  <button 
                    onClick={handleUpdateName}
                    disabled={loading}
                    className={`px-6 rounded-2xl font-black italic text-xs transition-all flex items-center gap-2 ${isPro ? 'bg-cyan-500 text-black' : 'bg-purple-600 text-white'}`}
                  >
                    <Save size={16} /> KAYDET
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">E-Posta Adresi</label>
                <div className="text-lg font-medium bg-black/20 p-4 rounded-2xl border border-white/5 opacity-60 italic">{user?.email}</div>
              </div>

              <div className="space-y-4 mt-8">
    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
        ŞİFRE GÜVENLİĞİ
    </label>
    <button 
        onClick={handleResetPassword}
        className="w-full bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 py-5 px-8 rounded-2xl flex items-center justify-between transition-all group"
    >
        <span className="font-black italic text-purple-400 group-hover:text-white uppercase tracking-widest text-sm">
            ŞİFREYİ SIFIRLA (E-POSTA GÖNDER)
        </span>
        <div className="p-2 bg-purple-500/20 rounded-lg group-hover:rotate-180 transition-transform">
            <RefreshCw size={18} className="text-purple-400" />
        </div>
    </button>
</div>
            </div>
          </section>

          <section className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:border-white/20 transition-colors">
            <div className={`flex items-center gap-4 mb-8 ${themeColor} transition-colors duration-500`}>
              <Monitor size={24} />
              <h2 className="text-xl font-black italic uppercase tracking-tight">Öğrenme Deneyimi</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4 p-1.5 bg-black/40 rounded-3xl border border-white/5 relative overflow-hidden">
              <button 
                onClick={() => handleModeChange('fun')}
                disabled={loading}
                className={`py-6 rounded-[1.5rem] font-black italic transition-all duration-500 uppercase tracking-tighter flex flex-col items-center gap-1 z-10 ${
                  user?.mode === 'fun' 
                  ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/40 scale-105' 
                  : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <span className="text-lg">Fun Mode</span>
                <span className="text-[8px] opacity-60 italic font-medium tracking-widest">Oyunlaştırma Aktif</span>
              </button>
              
              <button 
                onClick={() => handleModeChange('pro')}
                disabled={loading}
                className={`py-6 rounded-[1.5rem] font-black italic transition-all duration-500 uppercase tracking-tighter flex flex-col items-center gap-1 z-10 ${
                  user?.mode === 'pro' 
                  ? 'bg-cyan-500 text-black shadow-xl shadow-cyan-600/40 scale-105' 
                  : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <span className="text-lg">Pro Mode</span>
                <span className="text-[8px] opacity-60 italic font-medium tracking-widest">Teknik Derinlik</span>
              </button>
            </div>
          </section>
<footer className="pt-12 space-y-6">
 
  <button 
    onClick={handleLogout}
    className="w-full group bg-white/5 border border-white/10 text-white/50 p-8 rounded-[2.5rem] font-black italic hover:bg-white/10 hover:text-white transition-all flex items-center justify-between uppercase tracking-widest"
  >
    <div className="flex items-center gap-4 text-xl">
      <LogOut size={24} /> Oturumu Tamamen Kapat
    </div>
    <ChevronLeft className="rotate-180 opacity-30 group-hover:translate-x-2 transition-transform" />
  </button>


  <div className="pt-8"> 
    
    <button 
        onClick={handleDeleteAccount}
        disabled={loading}
        className="w-full group bg-red-500/5 border border-red-500/10 p-8 rounded-[2.5rem] font-black italic hover:bg-red-600 hover:text-white transition-all flex items-center justify-between uppercase tracking-widest"
    >
        <span className="text-red-500 group-hover:text-white transition-colors">
            {loading ? "SİSTEMDEN SİLİNİYOR..." : "HESABI KALICI OLARAK SİL"}
        </span>
        <div className="p-3 bg-red-500/10 rounded-[1.2rem] group-hover:bg-white/20 transition-colors">
            <Shield size={22} className="text-red-500 group-hover:text-white" />
        </div>
    </button>
  </div>

  <p className="text-center text-gray-600 text-[10px] font-bold uppercase tracking-widest mt-6">
    RCODE © 2026
  </p>
</footer>
         

        </div>
      </div>
    </div>
  );
};

export default Settings;
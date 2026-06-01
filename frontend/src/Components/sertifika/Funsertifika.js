import React, { useState, useRef } from 'react';
import { Award, ShieldCheck, Star, Download, Share2, Code2, Linkedin, Twitter, MessageSquare, Instagram, Globe, XCircle } from 'lucide-react';
import html2canvas from 'html2canvas';

const FunSertifika = ({ userName = "RONAHI", onBack }) => {
    const certificateRef = useRef(null);
    const [showShareMenu, setShowShareMenu] = useState(false);

    
    const handleDownload = async () => {
        const element = certificateRef.current;
        const canvas = await html2canvas(element, {
            backgroundColor: '#020617',
            scale: 3 
        });
        const data = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = data;
        link.download = `RCODE_Sertifika_${userName}.png`;
        link.click();
    };

    
    const shareText = `C# Mühendislik Akademisi (Pro) zindanlarını başarıyla tamamlayarak 'Full-Stack C# Savaşçısı' unvanını kuşandım! Başarı puanım: %100! 🏆 ⚔️`;
    const pageUrl = window.location.href; 

    const shareLinks = {
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`,
        whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + pageUrl)}`,
        instagram: "https://www.instagram.com" // Instagram web API doğrudan post paylaşımını desteklemediği için ana sayfaya yönlendirir, indirilen resim yüklenir
    };

    return (
        <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4 md:p-10 animate-in fade-in duration-1000 relative">
            
            
            <div 
                ref={certificateRef}
                className="relative w-full max-w-[1123px] aspect-[1123/794] bg-[#020617] border-[12px] border-double border-purple-900/30 p-1 md:p-2 rounded-lg shadow-[0_0_100px_rgba(168,85,247,0.15)]"
            >
                
                <div className="h-full w-full border-4 border-purple-500/20 p-8 md:p-12 flex flex-col items-center justify-between relative overflow-hidden bg-gradient-to-br from-black via-[#050515] to-black">
                    
                    
                    <div className="absolute inset-0 opacity-[0.03] font-mono text-[10px] pointer-events-none select-none overflow-hidden leading-loose">
                        {Array(25).fill("public class RCodeMaster { static void Main() { Console.WriteLine('Mastery Unlocked'); } }").join(" ")}
                    </div>

                    
                    <div className="z-10 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="p-3 bg-purple-600 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                                <Code2 size={36} className="text-white" />
                            </div>
                            <h2 className="text-4xl font-black mt-1 italic tracking-tighter text-cyan-400">RCODE</h2>
                        </div>
                        <h1 className="text-sm md:text-base font-blackSub uppercase tracking-[0.4em] text-purple-500">Kıdemli Şövalye Başarı Sertifikası</h1>
                        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mt-3"></div>
                    </div>

                    
                    <div className="z-10 text-center space-y-4 md:space-y-6">
                        <p className="text-gray-500 italic text-sm md:text-base uppercase tracking-widest">Bu Belge Gururla Sunulur:</p>
                        <h3 className="text-5xl md:text-7xl font-black text-white italic drop-shadow-[0_5px_15px_rgba(255,255,255,0.2)] tracking-tight uppercase">
                            {userName}
                        </h3>
                        <p className="max-w-2xl text-gray-400 text-xs md:text-sm leading-relaxed mx-auto px-4">
                            Siber C# Krallığı'ndaki tüm zorlu görevleri ve ölümcül son zindanı başarıyla tamamlayarak, 
                            <span className="text-cyan-400 font-bold"> "Full-Stack C# Savaşçısı" </span> 
                            unvanını almaya hak kazanmıştır. Algoritmaları dize getiren ve mantık kapılarını mühürleyen siber ustalığınız tescil edilmiştir.
                        </p>
                    </div>

                    
                    <div className="z-10 w-full flex justify-between items-end mt-6 px-4 md:px-8">
                        <div className="text-center">
                            <div className="w-28 border-b border-purple-500/30 pb-1 mb-2 text-[10px] font-mono text-gray-500 italic">R-Ai Denetçisi</div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-purple-400">SİSTEM ONAYLI</span>
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-0 bg-purple-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div className="relative p-5 bg-purple-900/20 border border-purple-500/40 rounded-full">
                                <ShieldCheck size={44} className="text-purple-400" />
                            </div>
                            <Star className="absolute -top-1 -right-1 text-yellow-500 animate-pulse" size={20} fill="currentColor" />
                        </div>

                        <div className="text-center">
                            <div className="w-28 border-b border-purple-500/30 pb-1 mb-2 text-[10px] font-mono text-gray-500 italic">Onay Tarihi</div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-purple-400">{new Date().toLocaleDateString('tr-TR')}</span>
                        </div>
                    </div>
                </div>
            </div>

            
            <div className="mt-12 flex flex-wrap justify-center gap-6 relative z-50">
           <button 
                    onClick={() => {
                        if (typeof onBack === 'function') {
                            onBack(); 
                        }
                    }}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-black uppercase italic tracking-widest transition-all text-gray-400 text-sm font-mono"
                >
                    Karargaha Dön 🏰
                </button>
                <button 
                    onClick={handleDownload}
                    className="flex items-center gap-3 px-10 py-4 bg-purple-600 hover:bg-purple-500 rounded-2xl font-black uppercase italic tracking-widest transition-all shadow-[0_10px_30px_rgba(147,51,234,0.3)] active:translate-y-1 text-sm"
                >
                    <Download size={18} /> Belgeyi İndir
                </button>
                <button 
                    onClick={() => setShowShareMenu(true)}
                    className="flex items-center gap-3 px-10 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-2xl font-black uppercase italic tracking-widest transition-all shadow-[0_10px_30px_rgba(8,145,178,0.3)] text-sm"
                >
                    <Share2 size={18} /> Dünyaya Duyur
                </button>
            </div>

            
            {showShareMenu && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
                    <div className="bg-[#050515] border-2 border-cyan-500/30 w-full max-w-md p-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(6,182,212,0.2)] text-center space-y-8 relative">
                        
                        <button 
                            onClick={() => setShowShareMenu(false)}
                            className="absolute top-5 right-5 text-gray-500 hover:text-red-400 hover:rotate-90 transition-all duration-300"
                        >
                            <XCircle size={28} />
                        </button>

                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-cyan-400 uppercase tracking-tighter">Zaferini Duyur</h2>
                            <p className="text-xs text-gray-400 font-mono">Hangi diyardaki yazılımcılara meydan okumak istersin?</p>
                        </div>

                        
                        <div className="grid grid-cols-2 gap-4">
                           
                            <a 
                                href={shareLinks.linkedin} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500 hover:bg-blue-500/10 transition-all group"
                            >
                                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-all">
                                    <Linkedin size={20} />
                                </div>
                                <span className="font-bold text-sm tracking-wide">LINKEDIN</span>
                            </a>

                            
                            <a 
                                href={shareLinks.twitter} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-slate-400 hover:bg-white/10 transition-all group"
                            >
                                <div className="p-3 bg-white/10 text-white rounded-xl group-hover:bg-white group-hover:text-black transition-all">
                                    <Twitter size={20} />
                                </div>
                                <span className="font-bold text-sm tracking-wide">X / TWITTER</span>
                            </a>

                            
                            <a 
                                href={shareLinks.whatsapp} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-green-500 hover:bg-green-500/10 transition-all group"
                            >
                                <div className="p-3 bg-green-500/20 text-green-400 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-all">
                                    <MessageSquare size={20} />
                                </div>
                                <span className="font-bold text-sm tracking-wide">WHATSAPP</span>
                            </a>

                            
                            <a 
                                href={shareLinks.instagram} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-pink-500 hover:bg-pink-500/10 transition-all group"
                            >
                                <div className="p-3 bg-pink-500/20 text-pink-400 rounded-xl group-hover:bg-gradient-to-tr group-hover:from-yellow-500 group-hover:to-pink-500 group-hover:text-white transition-all">
                                    <Instagram size={20} />
                                </div>
                                <span className="font-bold text-sm tracking-wide">INSTAGRAM</span>
                            </a>
                        </div>

                        <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl text-left">
                            <p className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-1 font-mono">Mühendis Tavsiyesi</p>
                            <p className="text-[11px] text-gray-400 leading-relaxed italic font-mono">Instagram ve Threads hikayelerinde paylaşmadan önce belgeyi cihazına indirmeyi unutma şövalye!</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FunSertifika;
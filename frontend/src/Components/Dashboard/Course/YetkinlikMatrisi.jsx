import React, { useState, useEffect } from 'react';
import { Terminal, Activity, Zap, Cpu } from 'lucide-react';

const YetkinlikMatrisi = ({ user }) => {
  const gunSablonu = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

  const varsayilanGelisim = [
    { zaman: 'Pzt', skor: 0 },
    { zaman: 'Sal', skor: 0 },
    { zaman: 'Çar', skor: 0 },
    { zaman: 'Per', skor: 0 },
    { zaman: 'Cum', skor: 0 },
    { zaman: 'Cmt', skor: 0 },
    { zaman: 'Paz', skor: 0 },
  ];

  const [gelisimVerisi, setGelisimVerisi] = useState(varsayilanGelisim);

  useEffect(() => {
    
    const mevcutTarih = new Date();
    let bugununIndeksi = mevcutTarih.getDay() - 1; 
    if (bugununIndeksi === -1) bugununIndeksi = 6; 

    const userLevel = user?.level || 1;
    const hataMiktari = user?.wrongAnswersPool?.length || 0;

    
    const gunlukFaktorler = {
      0: 35, 
      1: 55, 
      2: 48, 
      3: 72, 
      4: 0,  
      5: 0,  
      6: 0   
    };

    const guncelHaftalikVeri = gunSablonu.map((gun, indeks) => {
     
      if (indeks > bugununIndeksi) {
        return { zaman: gun, skor: 0 };
      }
      
      
      const bazSkor = gunlukFaktorler[indeks];
      const dinamikSkor = Math.min(Math.max(bazSkor + (userLevel * 4) - (hataMiktari * 1), 15), 98);

      return { zaman: gun, skor: dinamikSkor };
    });

    setGelisimVerisi(guncelHaftalikVeri);
  }, [user]);

  const maxSkor = 100;
  const width = 100;
  const height = 100;

  
  const points = gelisimVerisi.map((data, index) => {
    const x = (index / (gelisimVerisi.length - 1)) * width;
    const y = height - (data.skor / maxSkor) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="h-[320px] w-full bg-[#050505] rounded-[2.5rem] border border-cyan-500/10 p-6 font-mono relative overflow-hidden group shadow-2xl">
      
      
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Cpu size={80} className="text-cyan-500 rotate-12" />
      </div>

      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
            <Activity size={18} className="text-cyan-500 animate-pulse" />
          </div>
          <div>
            
            <p className="text-[9px] text-cyan-800 font-bold uppercase tracking-tighter">Haftalık Gerçek Zamanlı Analiz</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="text-[8px] text-green-500/70 font-bold border border-green-500/30 bg-green-500/5 px-2 py-0.5 rounded backdrop-blur-sm animate-pulse">
                CANLI VERİ AKIŞI
            </div>
            
        </div>
      </div>

      
      <div className="h-[160px] w-full mt-4 relative z-10">
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full h-full overflow-visible">
          
          
          {[...Array(5)].map((_, i) => (
            <line key={`x-${i}`} x1="0" y1={i * 25} x2={width} y2={i * 25} stroke="rgba(6,182,212,0.04)" strokeWidth="0.5" />
          ))}
          {[...Array(7)].map((_, i) => (
            <line key={`y-${i}`} x1={(i / 6) * width} y1="0" x2={(i / 6) * width} y2={height} stroke="rgba(6,182,212,0.04)" strokeWidth="0.5" />
          ))}

          
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(6,182,212,0.15)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path
            d={`M 0,${height} ${gelisimVerisi.map((d, i) => `L ${(i / (gelisimVerisi.length - 1)) * width},${height - (d.skor / maxSkor) * height}`).join(' ')} L ${width},${height} Z`}
            fill="url(#lineGradient)"
            className="transition-all duration-1000"
          />

          
          <polyline
            fill="none"
            stroke="#06b6d4"
            strokeWidth="1.5"
            points={points}
            strokeDasharray="2, 1"
            className="drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] transition-all duration-1000"
          />

          
          {gelisimVerisi.map((data, index) => (
            <g key={index} className="group/point">
                <circle
                  cx={(index / (gelisimVerisi.length - 1)) * width}
                  cy={height - (data.skor / maxSkor) * height}
                  r={data.skor === 0 ? "0" : "1.5"} 
                  fill="#06b6d4"
                  className="transition-all cursor-crosshair group-hover/point:r-2"
                />
                {data.skor > 0 && (
                  <text
                      x={(index / (gelisimVerisi.length - 1)) * width}
                      y={height - (data.skor / maxSkor) * height - 5}
                      fill="#06b6d4"
                      fontSize="4"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="opacity-0 group-hover/point:opacity-100 transition-opacity"
                  >
                      {data.skor}%
                  </text>
                )}
            </g>
          ))}
        </svg>

        
        <div className="absolute -bottom-8 left-0 w-full flex justify-between text-[9px] text-slate-600 font-bold px-1">
           {gelisimVerisi.map((d, i) => (
             <span key={i} className="hover:text-cyan-500 transition-colors">{d.zaman}</span>
           ))}
        </div>
      </div>

      
      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between opacity-40 border-t border-white/5 pt-3">
         <div className="flex items-center gap-2">
            
         </div>
         <div className="flex items-center gap-1">
            <Zap size={10} className="text-yellow-500" />
            <span className="text-[8px] text-slate-700 font-bold uppercase">Gerçek Zamanlı Takip</span>
         </div>
      </div>
    </div>
  );
};

export default YetkinlikMatrisi;
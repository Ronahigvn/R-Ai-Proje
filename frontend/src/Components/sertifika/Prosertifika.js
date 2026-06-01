import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import { Download } from "lucide-react";

const Sertifika = ({
  userName = "RONAHI",
  score = "100",
  date = new Date().toLocaleDateString("tr-TR"),
}) => {
  const certificateRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [docId] = useState(() => `RCODE_${Math.floor(Math.random() * 100000)}`);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    setIsDownloading(true);

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 3, 
        useCORS: true,
        backgroundColor: "#0f172a",
        logging: false,
      });

      const image = canvas.toDataURL("image/png", 1.0);
      const link = document.createElement("a");
      link.download = `sertifika-${userName}.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error(err);
      alert("Sertifika indirilirken bir hata oluştu.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      style={{
        width: "100vw", 
        minHeight: "100vh",
        background: "#020617",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
    
      <div
        style={{
          width: "90vw",              
          maxWidth: "1200px",         
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "35px"
        }}
      >
        
        <div
          ref={certificateRef}
          style={{
            width: "100%",
            aspectRatio: "1123 / 794", 
            boxSizing: "border-box",
            boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.6), 0 0 50px rgba(6, 182, 212, 0.15)", // Arka plana neon derinlik efekti
            borderRadius: "12px",
            overflow: "hidden",
            background: "#0f172a",
          }}
        >
          <svg
            viewBox="0 0 1123 794"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              width: "100%",
              height: "100%",
              background: "#0f172a",
              fontFamily: "'Inter', system-ui, sans-serif",
              userSelect: "none",
              display: "block"
            }}
          >
            
            <defs>
              <pattern id="dotPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#06b6d4" opacity="0.15" />
              </pattern>
              <style>
                {`
                  @keyframes svgSpin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                  }
                  .rozet-spin {
                    transform-origin: 561px 655px;
                    animation: svgSpin 20s linear infinite;
                  }
                `}
              </style>
            </defs>
            <rect width="1123" height="794" fill="url(#dotPattern)" />

            
            <rect x="20" y="20" width="1083" height="754" rx="4" stroke="rgba(8,145,178,0.4)" strokeWidth="4" />
            <rect x="28" y="28" width="1067" height="738" rx="2" stroke="rgba(8,145,178,0.2)" strokeWidth="1" />

            
            <path d="M 40 140 L 40 40 L 140 40" stroke="#06b6d4" strokeWidth="5" fill="none" />
            <path d="M 1083 654 L 1083 754 L 983 754" stroke="#06b6d4" strokeWidth="5" fill="none" />

            
            <g opacity="0.03" transform="translate(361, 197)">
              <path d="M100,50 C100,22 150,22 150,50 L150,150 M120,50 C120,35 130,35 130,50 L130,150 M80,60 C80,10 170,10 170,60 L170,160" stroke="#06b6d4" strokeWidth="12" strokeLinecap="round" fill="none"/>
              <path d="M60,80 C60,0 200,0 200,80 L200,180 M40,110 C40,20 220,20 220,110 L220,200" stroke="#06b6d4" strokeWidth="12" strokeLinecap="round" fill="none"/>
            </g>

            
            <g transform="translate(521, 55)" fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 0 C40 10 60 0 60 0 V30 C60 50 40 65 20 70 C0 65 -20 50 -20 30 V0 C-20 0 0 10 20 0 Z" />
              <path d="M10 28 L17 35 L32 20" strokeWidth="5"/>
            </g>

            <text x="561" y="185" textAnchor="middle" fill="#22d3ee" fontSize="48" fontWeight="900" fontStyle="italic" letterSpacing="8">
              C# AKADEMİ
            </text>
            
            <path d="M 411 205 L 711 205" stroke="url(#gradientLine)" strokeWidth="3" />
            <linearGradient id="gradientLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0"/>
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="1"/>
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0"/>
            </linearGradient>

            
            <text x="561" y="275" textAnchor="middle" fill="#06b6d4" fontSize="14" fontWeight="900" letterSpacing="6">
              ÜSTÜN BAŞARI BELGESİ
            </text>

            <text x="561" y="325" textAnchor="middle" fill="#94a3b8" fontSize="17" fontStyle="italic">
              Bu belge, C# yeterliliğini kanıtlayan
            </text>

            
            <text x="561" y="420" textAnchor="middle" fill="#ffffff" fontSize="62" fontWeight="900" letterSpacing="1">
              {userName}
            </text>

            
            <text x="561" y="495" textAnchor="middle" fill="#cbd5e1" fontSize="17" fontWeight="400">
              isimli kullanıcıya, <tspan fill="#22d3ee" fontWeight="700">C# Mühendislik Akademisi (Pro)</tspan> müfredatını
            </text>
            <text x="561" y="530" textAnchor="middle" fill="#cbd5e1" fontSize="17" fontWeight="400">
              %<tspan fill="#ffffff" fontWeight="900">{score}</tspan> başarı puanı ile tamamladığı için verilmiştir.
            </text>

            
            <g transform="translate(80, 620)" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
              <rect x="0" y="0" width="44" height="44" rx="2" fill="none" />
              <rect x="8" y="8" width="10" height="10" />
              <rect x="26" y="8" width="10" height="10" />
              <rect x="8" y="26" width="10" height="10" />
              <circle cx="31" cy="31" r="2" fill="#06b6d4" />
              <text x="22" y="58" textAnchor="middle" fill="#06b6d4" fontSize="9" fontFamily="monospace" stroke="none" letterSpacing="0.5">
                DOC_ID: {docId}
              </text>
            </g>

           
            <circle cx="561" cy="655" r="45" fill="rgba(6,182,212,0.06)" stroke="rgba(6,182,212,0.3)" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="561" cy="655" r="45" fill="none" stroke="rgba(34,211,238,0.2)" strokeWidth="2" className="rozet-spin" />
            <g transform="translate(543, 635)" fill="none" stroke="#06b6d4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="18" r="12" />
              <path d="M12 28 L8 42 L18 36 L28 42 L24 28" />
            </g>
            <text x="561" y="722" textAnchor="middle" fill="#06b6d4" fontSize="9" fontWeight="900" letterSpacing="2">
              SİTEM ONAYLI
            </text>

            {/* SAĞ: İmza */}
            <text x="960" y="625" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="900" letterSpacing="2">
              ONAY MAKAMI
            </text>
            <line x1="880" y1="645" x2="1040" y2="645" stroke="rgba(6,182,212,0.25)" strokeWidth="1" />
            <text x="960" y="682" textAnchor="middle" fill="#22d3ee" fontSize="24" fontWeight="900" fontStyle="italic">
              RONAHI EDU
            </text>
            <text x="960" y="710" textAnchor="middle" fill="#0e7490" fontSize="9" fontFamily="monospace">
              {date}
            </text>
          </svg>
        </div>

        
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          style={{
            width: "100%",
            maxWidth: "400px", 
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            background: isDownloading ? "#1e293b" : "transparent",
            border: isDownloading ? "2px solid #475569" : "2px solid #06b6d4",
            color: isDownloading ? '#94a3b8' : '#22d3ee',
            padding: "16px 0",
            borderRadius: "9999px",
            fontWeight: 900,
            fontSize: 18,
            cursor: isDownloading ? "not-allowed" : "pointer",
            boxShadow: "0 0 25px rgba(6, 182, 212, 0.15)",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => {
            if (!isDownloading) {
              e.currentTarget.style.background = "rgba(6,182,212,0.1)";
            }
          }}
          onMouseLeave={e => {
            if (!isDownloading) {
              e.currentTarget.style.background = "transparent";
            }
          }}
        >
          <Download size={24} />
          {isDownloading ? "SERTİFİKA HAZIRLANIYOR..." : "SERTİFİKAYI SİSTEME İNDİR"}
        </button>
      </div>
    </div>
  );
};

export default Sertifika;
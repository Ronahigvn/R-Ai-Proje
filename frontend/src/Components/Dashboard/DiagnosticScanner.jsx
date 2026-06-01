import React from 'react';


const analyzeTechnicalGaps = (errorPool) => {
    
    const stats = errorPool.reduce((acc, curr) => {
        acc[curr.study] = (acc[curr.study] || 0) + 1;
        return acc;
    }, {});

    
    const weakestTopic = Object.entries(stats).sort((a, b) => b[1] - a[1])[0];
    return weakestTopic ? weakestTopic[0] : "Genel Mantık";
};

const DiagnosticScanner = ({ errorPool = [] }) => {
    const criticalTopic = analyzeTechnicalGaps(errorPool);
    const errorCount = errorPool.length;

    return (
        <div className="bg-black/80 p-8 rounded-[2rem] border border-white/5 font-mono text-left">
            
           

            <div className="border-t border-white/10 pt-6">
                <h3 className="text-cyan-600 font-bold mb-4 uppercase tracking-widest">
                    R-Ai Akıllı Tarama
                </h3>

                {errorCount > 0 ? (
                    <div className="space-y-4">
                        <p className="text-red-500 font-black animate-pulse">
                            {`> DİKKAT: SİBER SAPMA TESPİT EDİLDİ!`}
                        </p>
                        <p className="text-white/70 italic text-sm">
                            {`"Analiz raporuna göre ${criticalTopic} konusunda kritik bilgi açığı var."`}
                        </p>
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <p className="text-xs text-red-400 leading-relaxed">
                                <strong>STRATEJİK ÖNERİ:</strong> Bu konudaki siber kararlılığı artırmak için ilgili modüle geri dön ve teorik iskeleti tekrar incele.
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500 italic text-sm">
                        "Sistem analizi devam ediyor. Henüz yeterli veri toplanmadı."
                    </p>
                )}
            </div>

           
            <div className="mt-6 w-3 h-6 bg-cyan-500 animate-bounce"></div>
        </div>
    );
};

export default DiagnosticScanner;
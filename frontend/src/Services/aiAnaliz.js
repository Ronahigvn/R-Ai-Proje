
import { ANALIZ_VERITABANI } from '../Veriler/ProMod/analizVerileri';

export const generateAiRecommendation = (wrongAnswersPool, isFunMode = true) => {
    // Hata havuzu boşsa
    if (!wrongAnswersPool || wrongAnswersPool.length === 0) {
        return {
            status: isFunMode ? "SİSTEM STABİL" : "NOMINAL OPERATION",
            topic: isFunMode ? "TÜM SİSTEMLER" : "ALL MODULES",
            message: isFunMode 
                ? "Harikasın şövalye! Hata havuzun tertemiz. Yeni görevler için hazırsın." 
                : "System stable. Error logs empty. Ready for advanced algorithm implementation.",
            color: "text-green-400",
            alert: false,
            stability: 100
        };
    }

    // En çok hata yapılan konuyu bul
    const topics = wrongAnswersPool.map(e => e.study || "Genel Mantık");
    const counts = topics.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
    }, {});

    
    const mostFailedTopic = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    
    
    const dbEntry = ANALIZ_VERITABANI[mostFailedTopic] || {
    note: "Sistem analizi devam ediyor. Henüz yeterli veri toplanmadı.",
    tip: "Hata yaptığın konuları tekrar ederek siber kararlılığı artırabilirsin."
};

    
    const errorCount = wrongAnswersPool.length;
    
    const stabilityScore = Math.max(100 - (errorCount * 8), 10);

    
    return {
        status: isFunMode ? "DİKKAT: SİBER SAPMA" : "CRITICAL VARIANCE",
        topic: mostFailedTopic.toUpperCase(),
        message: isFunMode 
            ? `${dbEntry.note} Unutma: ${dbEntry.tip}`
            : `Analysis: ${dbEntry.note} Recommendation: ${dbEntry.tip}`,
        color: stabilityScore < 50 ? "text-red-500" : "text-yellow-500",
        alert: true,
        count: errorCount,
        stability: stabilityScore
    };
};
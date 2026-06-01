
import { db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';

const BACKEND_URL = "http://localhost:5141/analyze"; 


export const getLessonExplanation = async (lessonTitle, userProfile) => {
    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Action: "GET_TASK", 
                Topic: lessonTitle,
                Code: ""
            })
        });

        const data = await response.json();
        return data.result || "Ders içeriği şu an hazırlanamıyor.";
    } catch (error) {
        console.error("Ödev Alma Hatası:", error);
        return "Siber öğretmenle bağlantı kesildi. .NET API açık mı?";
    }
};


export const getCodeAnalysis = async (lessonTitle, userCode, userProfile) => {
    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Action: "ANALYZE", 
                Topic: lessonTitle,
                Code: userCode || ""
            })
        });

        const data = await response.json();
        
       
        if (data.feedback && data.feedback.length > 0) {
            const feedbackText = data.feedback.join('\n');
            return `${data.result}\n\n📝 DETAYLI GERİBİLDİRİM:\n${feedbackText}`;
        }
        
        return data.result;
    } catch (error) {
        console.error("Analiz Hatası:", error);
        return "Kod analiz motoruna ulaşılamıyor.";
    }
};


export const saveUserData = async (uid, data) => {
    try {
        const cleanData = JSON.parse(JSON.stringify(data, (key, value) => 
            value === undefined ? null : value
        ));

        if (!cleanData.lastUpdate) cleanData.lastUpdate = Date.now();
        await setDoc(doc(db, "users", uid), cleanData, { merge: true });
        console.log("Siber Veri Mühürlendi! 🛡️");
    } catch (error) {
        console.error("Firestore Yazma Hatası:", error);
    }
};
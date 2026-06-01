import { db } from "./firebase";
import { doc, updateDoc, arrayUnion, increment, getDoc, serverTimestamp } from "firebase/firestore";

export const updateStudentProgress = async (userId, score, topicTitle) => {
    try {
        if (!userId) return;

        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) return;

        const userData = userSnap.data();
        const earnedXp = score * 10;
        const today = new Date().toISOString().split('T')[0];

        
        let newStreak = userData.streak || 0;
        const lastLogin = userData.lastLoginDate || "";
        
        if (lastLogin !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            newStreak = (lastLogin === yesterdayStr) ? newStreak + 1 : 1;
        }

        
        await updateDoc(userRef, {
            xp: increment(earnedXp),
            streak: newStreak,
            lastLoginDate: today,
            assignments: arrayUnion({
                topic: topicTitle,
                score: score,
                date: new Date().toLocaleDateString('tr-TR'),
                timestamp: serverTimestamp()
            }),
            
            "matrix.logic": increment(score / 2),
            "matrix.syntax": increment(score / 2)
        });

        return { success: true };
    } catch (error) {
        console.error("İlerleme kaydedilemedi:", error);
        return { success: false };
    }
};


export const addErrorToPool = async (userId, errorData) => {
    try {
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, {
            
            errorPool: arrayUnion({
                ...errorData,
                timestamp: new Date().toISOString()
            }),
            
            "matrix.errorHandling": increment(1) 
        });
    } catch (e) {
        console.error("Hata kaydedilemedi:", e);
    }
};
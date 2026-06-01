import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { query, collection, where, getDocs } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDpUKI0BD98KjTAo-dEvnCk6BdBlf5TH8U",
  authDomain: "csharp-master-hub.firebaseapp.com",
  projectId: "csharp-master-hub",
  storageBucket: "csharp-master-hub.firebasestorage.app",
  messagingSenderId: "952121080184",
  appId: "1:952121080184:web:b079a365e81f396ae6308d",
  measurementId: "G-VK4R0EBWKK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// 1. VERİ KAYDETME 
export const saveUserData = async (userId, data) => {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, { 
        ...data, 
        lastUpdate: serverTimestamp() 
    }, { merge: true }); 
  } catch (error) {
    console.error("Bulut Kayıt Hatası:", error);
  }
};

//  2. VERİ ÇEKME (Get)
export const getUserData = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const snap = await getDoc(userRef);
    return snap.exists() ? snap.data() : null;
  } catch (error) {
    console.error("Bulut Veri Çekme Hatası:", error);
    return null;
  }
};
// 3. MOD TERCİHİNİ KAYDET (Fun veya Pro)
export const saveUserMode = async (userId, selectedMode) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, { 
      currentMode: selectedMode, // 'fun' veya 'pro'
      lastModeUpdate: serverTimestamp() 
    });
    console.log(`Mod güncellendi: ${selectedMode}`);
  } catch (error) {
    console.error("Mod Kayıt Hatası:", error);
  }
};
// 🚀 4. TEKNİK YANLIŞ HAVUZUNA KAYIT
export const saveTechnicalError = async (userId, errorData) => {
  try {
    
    const errorRef = doc(db, "technicalErrors", `${userId}_${Date.now()}`); 
    await setDoc(errorRef, {
      userId: userId,
      errorCode: errorData.code,
      errorMessage: errorData.message,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error("Hata Havuzu Kayıt Hatası:", error);
  }
};



export const getMyTechnicalErrors = async (userId) => {
  try {
    const errorsRef = collection(db, "technicalErrors");
    const q = query(errorsRef, where("userId", "==", userId));
    
    const querySnapshot = await getDocs(q);
    const errors = [];
    querySnapshot.forEach((doc) => {
      errors.push(doc.data());
    });
    return errors;
  } catch (error) {
    console.error("Hata Havuzu Çekme Hatası:", error);
    return [];
  }
};
//  STREAK (UPTIME) GÜNCELLEME MOTORU
export const updateUptimeStreak = async (userId) => {
  const userRef = doc(db, "users", userId);
  const snap = await getDoc(userRef);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0); 

  if (snap.exists()) {
    const data = snap.data();
    const lastLoginDate = data.lastLoginDate?.toDate(); 
    
    if (lastLoginDate) {
      lastLoginDate.setHours(0, 0, 0, 0);
      
      const diffInTime = today.getTime() - lastLoginDate.getTime();
      const diffInDays = diffInTime / (1000 * 3600 * 24);

      if (diffInDays === 1) {
        
        await updateDoc(userRef, {
          streak: (data.streak || 0) + 1,
          lastLoginDate: serverTimestamp()
        });
      } else if (diffInDays > 1) {
        
        await updateDoc(userRef, {
          streak: 1,
          lastLoginDate: serverTimestamp()
        });
      }
      
    } else {
     
      await updateDoc(userRef, { streak: 1, lastLoginDate: serverTimestamp() });
    }
  } else {
    
    await setDoc(userRef, { streak: 1, lastLoginDate: serverTimestamp() }, { merge: true });
  }
};
export default app;
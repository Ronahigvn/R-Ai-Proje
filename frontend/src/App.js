import React, { useState, useEffect } from 'react';
import LandingPage from './Components/Landing/LandingPage.jsx';
import ProCourseView from './Components/Dashboard/Course/ProCourseView.jsx';
import ProDashboard from './Components/Dashboard/ProDashboard';
import FunDashboard from './Components/Dashboard/FunDashboard'; 
import FunCourseView from './Components/Dashboard/Course/FunCourseView.jsx'; 
import Sertifika from './Components/sertifika/Prosertifika.js';
import PotionLab from './Components/Dashboard/Course/PotionLab.jsx'; 
import FunLesson from './Components/Modes/FunMode/FunLesson.jsx';
import HealRitual from './Components/Dashboard/Special/HealRitual';
import Funsertifika from './Components/sertifika/Funsertifika.js';
import { Trophy } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import Settings from './Components/Dashboard/Settings';
import { auth, saveUserData, getUserData, updateUptimeStreak  } from './Services/firebase';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  
 const [isFunMode, setIsFunMode] = useState(() => {
    const savedMode = localStorage.getItem('userMode') || localStorage.getItem('app_mode');
    if (!savedMode) return true; 
    return savedMode === 'fun'; 
  });

  const [wrongAnswersPool, setWrongAnswersPool] = useState(() => {
    const savedPool = localStorage.getItem('error_pool');
    return savedPool ? JSON.parse(savedPool) : [];
  });
  
  const [userData, setUserData] = useState(null);


  useEffect(() => {
    const syncAllSystems = async () => {
        const currentUser = auth.currentUser;
        
       
        if (!userData || !userData.uid) return; 
        
        if (currentUser && userData && userData.uid === currentUser.uid) {
            const currentModeString = isFunMode ? "fun" : "pro";
            
            const syncPackage = {
                ...userData,
                uid: currentUser.uid,
                email: currentUser.email,
                mode: currentModeString, 
                lastUpdate: Date.now(),
                lastHealTime: userData.lastHealTime || Date.now(),
                lastHealTimestamp: userData.lastHealTimestamp || Date.now()
            };

            try {
                await saveUserData(currentUser.uid, syncPackage);
                localStorage.setItem('app_mode', currentModeString);
                localStorage.setItem('userMode', currentModeString);
            } catch (error) {
                console.error("🚨 Senkronizasyon Hatası:", error);
            }
        }
    };

    syncAllSystems();
  }, [isFunMode]); 

 
  useEffect(() => {
    const initData = async () => {
        const currentUser = auth.currentUser;
        if (currentUser) {
            try {
                await updateUptimeStreak(currentUser.uid); 
            } catch (err) {
                console.error("Streak hatası:", err);
            }

            const cloudData = await getUserData(currentUser.uid);
            if (cloudData) {
               
                if (cloudData.mode) {
                    setIsFunMode(cloudData.mode === 'fun');
                    localStorage.setItem('userMode', cloudData.mode);
                    localStorage.setItem('app_mode', cloudData.mode);
                } else {
                    
                    cloudData.mode = isFunMode ? "fun" : "pro";
                }
                setUserData(cloudData);
            }
        }
    };

    initData();

  
    const interval = setInterval(() => {
        if (userData && userData.hp < 100) {
            const now = Date.now();
            const sixHours = 6 * 60 * 60 * 1000;
            if (now - userData.lastHealTime >= sixHours) {
                const recovery = Math.floor((now - userData.lastHealTime) / sixHours) * 20;
                setUserData(prev => ({ 
                    ...prev, 
                    hp: Math.min(100, prev.hp + recovery), 
                    lastHealTime: now 
                }));
            }
        }
    }, 60000);

    return () => clearInterval(interval);
  }, [auth.currentUser, currentView]); 


  useEffect(() => {
    if (!userData) return;
    const checkBadges = () => {
        let currentBadges = [...(userData.badges || [])];
        let hasNewBadge = false;
        const level = userData.level;

        const milestones = [
            { lvl: 6, id: 'first_step', label: 'İlk Adım' },
            { lvl: 12, id: 'warrior', label: 'Savaşçı' },
            { lvl: 18, id: 'streak_3', label: 'Seri Katil' },
            { lvl: 24, id: 'master', label: 'Usta' }
        ];

        milestones.forEach(m => {
            if (level > m.lvl && !currentBadges.includes(m.id)) {
                currentBadges.push(m.id);
                hasNewBadge = true;
                toast.success(`🏆 KAZANIM: ${m.label} rozeti mühürlendi!`);
            }
        });

        if (hasNewBadge) {
            setUserData(prev => ({ ...prev, badges: currentBadges }));
        }
    };
    checkBadges();
  }, [userData?.level]);

  const addToErrorPool = (questionData) => {
    if (!questionData || !questionData.q) return;
    setWrongAnswersPool((prev) => {
        const isAlreadyIn = prev.some(q => q.q === questionData.q);
        if (isAlreadyIn) return prev;
        const updatedPool = [{ ...questionData, id: Date.now(), timestamp: Date.now(), source: "ProModeAnaliz" }, ...prev];
        localStorage.setItem('error_pool', JSON.stringify(updatedPool));
        return updatedPool;
    });
  };
    
  const handleStartTest = (testId) => {
    if (testId === 'heal_quest') setCurrentView('heal_ritual');
    else if (testId === 'potions') setCurrentView('potion_lab');
    else if (testId === 'fun_lesson') setCurrentView('fun_lesson');
  };

  return (
    <div className="App bg-[#0f172a] min-h-screen text-white">
      <Toaster position="top-right" />
      
      
      {currentView === 'landing' && (
        <LandingPage 
          onStart={() => setCurrentView('dashboard')}
          onStartTest={handleStartTest}
          user={userData}
          setUserData={setUserData}
          addToErrorPool={addToErrorPool}
          wrongAnswersPool={wrongAnswersPool}
        />
      )}

      
      {currentView === 'dashboard' && (
        isFunMode ? (
            <FunDashboard 
                user={userData} 
                wrongAnswersPool={wrongAnswersPool}
                onStartCourse={() => setCurrentView('fun_course')} 
                onStartTest={handleStartTest} 
                onSettings={() => setCurrentView('settings')} 
            />
        ) : (
            <ProDashboard 
                user={userData} 
                wrongAnswersPool={wrongAnswersPool}
                onStartCourse={() => setCurrentView('pro_course')} 
                onSettings={() => setCurrentView('settings')} 
            />
        )
      )}

    
      {currentView === 'fun_course' && (
        <FunCourseView 
            user={userData}
            setUserData={setUserData}
            onBack={() => setCurrentView('dashboard')}
            onStartTest={handleStartTest}
        />
      )}

     
      {currentView === 'pro_course' && (
        <ProCourseView 
            key={userData?.level || 1} 
            user={userData} 
            setUserData={setUserData} 
            wrongAnswersPool={wrongAnswersPool} 
            addToErrorPool={addToErrorPool} 
            onBack={() => setCurrentView('dashboard')} 
        />
      )}

      
      {currentView === 'potion_lab' && (
        <PotionLab 
          user={userData} 
          setUserData={setUserData} 
          onBack={() => setCurrentView('dashboard')} 
          wrongAnswersPool={wrongAnswersPool}
        />
      )}

      
      {currentView === 'fun_lesson' && (
        <FunLesson 
          user={userData} 
          setUserData={setUserData} 
          onBack={() => setCurrentView('dashboard')} 
        />
      )}

      
      {currentView === 'certificate' && (
        isFunMode ? (
            <Funsertifika userName={userData?.displayName} onBack={() => setCurrentView('dashboard')} />
        ) : (
            <Sertifika userName={userData?.displayName} onBack={() => setCurrentView('dashboard')} />
        )
      )}

      
      {currentView === 'heal_ritual' && (
        <HealRitual 
            user={userData} 
            setUserData={setUserData} 
            onBack={() => setCurrentView('dashboard')} 
        />
      )}

     
      {currentView === 'settings' && (
        <Settings 
            user={userData} 
            setUserData={setUserData} 
            onBack={() => setCurrentView('dashboard')}
            isFunMode={isFunMode} 
            setIsFunMode={setIsFunMode} 
        />
      )}
    </div>
  );
}

export default App;
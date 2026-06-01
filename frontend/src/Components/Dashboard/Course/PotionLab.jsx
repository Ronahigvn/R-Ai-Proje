import React, { useState, useEffect } from 'react';
import { Beaker, ArrowLeft, Brain, Sparkles, Droplet, Info, XCircle, CheckCircle2 } from 'lucide-react';

const PotionLab = ({ user, onBack, setUserData }) => {
    const [activeQuestions, setActiveQuestions] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [feedback, setFeedback] = useState(null); 

    
    const getAvailableTopics = (level) => {
        const curriculum = [
            { lvl: 1, topics: ["C# Nedir, CLR ve Derleme Süreci", "Değişkenler, Value/Reference Tipler ve Boxing"] },
            { lvl: 2, topics: ["Operatörler (Matematik, Mantıksal, Atama)"] },
            { lvl: 3, topics: ["Kontrol Yapıları (If, Switch, Ternary)"] },
            { lvl: 4, topics: ["Döngüler (For, While, Do-While, Foreach)"] },
            { lvl: 5, topics: ["Metotlar ve Gelişmiş Parametre Yönetimi"] },
            { lvl: 6, topics: ["Diziler ve Çok Boyutlu Koleksiyonlar"] },
            { lvl: 7, topics: ["Gelişmiş Koleksiyonlar (Collections)"] },
            { lvl: 8, topics: ["String İşlemleri, Interpolation ve StringBuilder"] },
            { lvl: 9, topics: ["Class, Object, Kapsülleme ve Static Üyeler"] },
            { lvl: 10, topics: ["Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism)"] },
            { lvl: 11, topics: ["Soyutlama (Abstract, Interface, Sealed, Partial)"] },
            { lvl: 12, topics: ["Erişim Belirleyiciler, Struct, Enum ve Record"] },
            { lvl: 13, topics: ["Exception Handling (Hata Yönetimi)"] },
            { lvl: 14, topics: ["Dosya (File IO) ve Veri İşlemleri"] },
            { lvl: 15, topics: ["Generic Yapılar (<T>)"] },
            { lvl: 16, topics: ["Delegate, Event ve Func/Action"] },
            { lvl: 17, topics: ["Lambda Expressions ve LINQ"] },
            { lvl: 18, topics: ["Asenkron Programlama (Async / Await) ve Task"] },
            { lvl: 19, topics: ["Multithreading, Reflection ve Güvenlik"] },
            { lvl: 20, topics: ["ADO.NET ve Temel SQL"] },
            { lvl: 21, topics: ["Entity Framework Core (ORM)"] },
            { lvl: 22, topics: ["ASP.NET Core, Middleware ve Web API"] },
            { lvl: 23, topics: ["SOLID, Design Patterns ve Unit Test"] },
            { lvl: 24, topics: ["Clean Architecture ve Deployment"] }
        ];
        return curriculum.filter(c => c.lvl <= level).flatMap(c => c.topics);
    };

    
    const generateSmartQuestion = (level) => {
        const topics = getAvailableTopics(level);
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];

        const templates = {
    "C# Nedir, CLR ve Derleme Süreci": [
        { q: "C# kodunu makine diline çeviren motor?", code: "Managed Code -> MSIL -> ____ (JIT) -> Machine Code", opt: ["CLR", "RAM", "CPU", "GPU"], ans: "CLR" }
    ],
    "Değişkenler, Value/Reference Tipler ve Boxing": [
        { q: "Değer tipini referans tipine dönüştürerek Heap'e taşıma işlemi?", code: "int i = 5;\nobject o = i; // Yapılan işlem: ____", opt: ["Boxing", "Unboxing", "Casting", "Mapping"], ans: "Boxing" }
    ],
    "Operatörler (Matematik, Mantıksal, Atama)": [
        { q: "Bölme işleminden kalan sonucu (modulus) bulan operatör hangisidir?", code: "int kalan = 10 __ 3; // kalan = 1", opt: ["%", "/", "&", "#"], ans: "%" }
    ],
    "Kontrol Yapıları (If, Switch, Ternary)": [
        { q: "Tek satırda satır içi if-else (Ternary) kontrolünü sağlayan operatör?", code: "string sonuc = (not >= 50) __ \"Geçti\" : \"Kaldı\";", opt: ["?", "??", "!", ":"], ans: "?" }
    ],
    "Döngüler (For, While, Do-While, Foreach)": [
        { q: "Koleksiyonlar üzerinde dönen, salt-okunur (read-only) güvenli döngü?", code: "____ (var item in koleksiyon) {\n    // item değiştirilemez\n}", opt: ["foreach", "for", "while", "do-while"], ans: "foreach" }
    ],
    "Metotlar ve Gelişmiş Parametre Yönetimi": [
        { q: "Metot çağrılırken argümanın ilk değer alma zorunluluğu olmayan, metot içinde kesinlikle atanması gereken değişken asası?", code: "public void Hesapla(____ int sonuc) {\n    sonuc = 100;\n}", opt: ["out", "ref", "params", "this"], ans: "out" }
    ],
    "Diziler ve Çok Boyutlu Koleksiyonlar": [
        
        { q: "Her satırı birbirinden farklı uzunlukta (sütun sayısında) olabilen dizilerin dizisi yapısı?", code: "int____ jaggedArray = new int[3][];", opt: ["[][]", "[,]", "[]", "[,][]"], ans: "[][]" }
    ],
    "Gelişmiş Koleksiyonlar (Collections)": [
        { q: "Bellekte Hash Table mimarisi kullanan ve O(1) hızında anahtar-değer araması yapan koleksiyon?", code: "____<string, int> portlar = new ____<string, int>();", opt: ["Dictionary", "List", "HashSet", "Queue"], ans: "Dictionary" }
    ],
    "String İşlemleri, Interpolation ve StringBuilder": [
        { q: "Yoğun string birleştirme operasyonlarında bellekte sürekli yeni nesne oluşmasını engelleyen mutable yapı?", code: "____ sb = new ____();\nsb.Append(\"R-Ai\");", opt: ["StringBuilder", "StringWriter", "String", "Buffer"], ans: "StringBuilder" }
    ],
    "Class, Object, Kapsülleme ve Static Üyeler": [
        { q: "Nesne örneği oluşturulmadan (new'lenmeden) doğrudan sınıf ismiyle çağrılan üyeleri tanımlayan kelime?", code: "public ____ class BilgiBankasi {\n    public ____ int VeriSayisi = 0;\n}", opt: ["static", "sealed", "virtual", "abstract"], ans: "static" }
    ],
    "Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism)": [
        { q: "Türetilen sınıfta bir metodun davranışını ezmek (polymorphism) için base sınıftaki metodun imzası ne olmalıdır?", code: "public ____ void SesCikar() {\n    Console.WriteLine(\"Ses\");\n}", opt: ["virtual", "override", "sealed", "static"], ans: "virtual" }
    ],
    "Soyutlama (Abstract, Interface, Sealed, Partial)": [
        { q: "Çoklu kalıtım desteği olmayan C#'ta sınıflar arası tam bir yetenek sözleşmesi kuran yapı?", code: "public ____ IVeritabanıServisi {\n    void Baglan();\n}", opt: ["interface", "abstract class", "partial class", "sealed class"], ans: "interface" }
    ],
    "Erişim Belirleyiciler, Struct, Enum ve Record": [
        { q: "C# 9.0 ile gelen, referans tipi olmasına rağmen değer bazlı eşitlik (value-based equality) sunan veri tipi?", code: "public ____ OgrenciRecord(string Name, int Id);", opt: ["record", "struct", "class", "enum"], ans: "record" }
    ],
    "Exception Handling (Hata Yönetimi)": [
        { q: "Hata fırlatılsa da fırlatılmasa da her durumda mutlaka çalıştırılan kaynak temizleme bloğu?", code: "try { ... } \ncatch (Exception) { ... } \n____ { // Bağlantıları kapat }", opt: ["finally", "catch", "throw", "using"], ans: "finally" }
    ],
    "Dosya (File IO) ve Veri İşlemleri": [
        { q: "IDisposable arayüzüne sahip nesnelerin işi bittiğinde otomatik Dispose edilmesini sağlayan blok?", code: "____ (var stream = new StreamReader(\"log.txt\")) {\n    // Kodlar\n}", opt: ["using", "lock", "try", "fixed"], ans: "using" }
    ],
    "Generic Yapılar (<T>)": [
        { q: "Generic yapılara gönderilecek tip parametresini sadece referans tipleriyle (sınıflarla) sınırlayan kısıtlama?", code: "public class Depo<T> ____ T : class {\n    // ...\n}", opt: ["where", "struct", "new()", "interface"], ans: "where" }
    ],
    "Delegate, Event ve Func/Action": [
        { q: "Geriye veri döndürmeyen (void olan) metotların adreslerini tutmak için kullanılan yerleşik generic delege?", code: "____<string> logDelekesi = (msg) => Console.WriteLine(msg);", opt: ["Action", "Func", "Predicate", "delegate"], ans: "Action" }
    ],
    "Lambda Expressions ve LINQ": [
        { q: "LINQ metodlarında veritabanı veya koleksiyon elemanlarını süzmek (SQL'deki WHERE karşılığı) için kullanılan metot?", code: "var sonuc = list.____(x => x.Yas >= 18);", opt: ["Where", "Select", "OrderBy", "GroupBy"], ans: "Where" }
    ],
    "Asenkron Programlama (Async / Await) ve Task": [
        { q: "Asenkron operasyonlarda ana thread'i kilitlemeden görevin arka planda bitmesini bekleten kelime?", code: "public async Task VeriGetir() {\n    ____ Task.Delay(1000);\n}", opt: ["await", "async", "yield", "wait"], ans: "await" }
    ],
    "Multithreading, Reflection ve Güvenlik": [
        { q: "Çalışma zamanında (Runtime) bir sınıfın metotlarını, niteliklerini ve tip detaylarını dinamik inceleme mekanizması?", code: "Type tipBilgisi = typeof(string);\n// Yapılan işlem: ____ API kullanımı", opt: ["Reflection", "Serialization", "Cryptography", "Multithreading"], ans: "Reflection" }
    ],
    "ADO.NET ve Temel SQL": [
        { q: "Geleneksel ADO.NET mimarisinde veritabanından gelen satırları salt-okunur ve ileri yönlü çok hızlı okuyan nesne?", code: "using ____ reader = cmd.ExecuteReader();", opt: ["SqlDataReader", "SqlDataAdapter", "DataSet", "DataTable"], ans: "SqlDataReader" }
    ],
    "Entity Framework Core (ORM)": [
        { q: "EF Core mimarisinde C# sınıflarında yapılan değişiklikleri SQL veritabanı tablolarına dönüştüren araç?", code: "dotnet ef migrations add ____\ndotnet ef database update", opt: ["InitialCreate", "Scaffold", "DbContext", "Mapping"], ans: "InitialCreate" }
    ],
    "ASP.NET Core, Middleware ve Web API": [
        { q: "Aynı HTTP isteği (Request) yaşam döngüsü boyunca tek bir servis nesnesi örneği üreten Dependency Injection ömrü?", code: "builder.Services.Add____<IUnitOfWork, UnitOfWork>();", opt: ["Scoped", "Transient", "Singleton", "Static"], ans: "Scoped" }
    ],
    "SOLID, Design Patterns ve Unit Test": [
        { q: "Bir sınıfın değişmek için yalnızca tek bir nedeni (tek bir sorumluluğu) olması gerektiğini buyuran SOLID prensibi?", code: "// SOLID'in ilk harfi: ____ (Single Responsibility Principle)", opt: ["SRP", "OCP", "LSP", "DIP"], ans: "SRP" }
    ]
};

        const category = templates[randomTopic] || templates["C# Nedir, CLR ve Derleme Süreci"];
        const template = category[Math.floor(Math.random() * category.length)];

        return {
            id: Math.random(),
            title: randomTopic,
            code: template.code,
            options: [...template.opt].sort(() => 0.5 - Math.random()),
            correct: template.ans
        };
    };

    useEffect(() => {
        let questions = [];
        for (let i = 0; i < 5; i++) {
            questions.push(generateSmartQuestion(user?.level || 1));
        }
        setActiveQuestions(questions);
    }, [user?.level]);

    const handleAnswer = (answer) => {
        if (answer === activeQuestions[currentStep].correct) {
            setFeedback('correct');
            setTimeout(() => {
                setFeedback(null);
                if (currentStep + 1 < activeQuestions.length) {
                    setCurrentStep(prev => prev + 1);
                } else {
                    setIsComplete(true);
                    setUserData(prev => ({ ...prev, xp: prev.xp + 50 })); 
                }
            }, 1000);
        } else {
            setFeedback('wrong');
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    if (activeQuestions.length === 0) return null;

    return (
        <div className={`min-h-screen bg-[#020617] text-white p-6 flex flex-col items-center justify-center transition-all duration-500 ${feedback === 'correct' ? 'bg-green-900/10' : feedback === 'wrong' ? 'bg-orange-900/10' : ''}`}>
            
            <style>
                {`
                    @keyframes shake {
                        0%, 100% { transform: translate(0, 0); }
                        25% { transform: translate(-8px, 0); }
                        75% { transform: translate(8px, 0); }
                    }
                    .animate-shake { animation: shake 0.4s ease-in-out; }
                `}
            </style>

            
            <div className="max-w-4xl w-full flex justify-between items-center mb-12">
                <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 font-black text-xs uppercase tracking-widest transition-all">
                    <ArrowLeft size={18} /> Karargaha Dön
                </button>
                <div className="flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
                    <Info size={14} className="text-blue-400" />
                    <span className="text-[10px] font-black text-blue-400 uppercase">Antrenman Modu: Can Kaybı Yok</span>
                </div>
            </div>

            {!isComplete ? (
                <div className={`max-w-2xl w-full bg-slate-900/40 border-2 rounded-[3.5rem] p-10 backdrop-blur-3xl transition-all duration-300 ${feedback === 'correct' ? 'border-green-500 scale-105' : feedback === 'wrong' ? 'border-orange-500 animate-shake' : 'border-white/10'}`}>
                    
                    <div className="flex justify-center mb-8 relative">
                        <div className={`p-8 rounded-full transition-all duration-500 ${feedback === 'correct' ? 'bg-green-500 text-white shadow-[0_0_40px_rgba(34,197,94,0.4)]' : feedback === 'wrong' ? 'bg-orange-500 text-white' : 'bg-cyan-500/10 text-cyan-400 shadow-inner'}`}>
                            {feedback === 'correct' ? <CheckCircle2 size={60} /> : feedback === 'wrong' ? <XCircle size={60} /> : <Beaker size={60} className="animate-pulse" />}
                        </div>
                    </div>

                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 rounded-full text-cyan-400 font-black text-[10px] tracking-widest uppercase mb-4 border border-cyan-500/20">
                            <Droplet size={12} fill="currentColor" /> İksir {currentStep + 1} / 5
                        </div>
                        <h2 className="text-3xl font-black uppercase italic tracking-tighter">{activeQuestions[currentStep]?.title}</h2>
                    </div>

                    <div className="bg-black/60 p-10 rounded-3xl border border-white/5 font-mono text-2xl md:text-3xl text-center text-cyan-300 mb-10 shadow-inner">
                        <code>{activeQuestions[currentStep]?.code}</code>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {activeQuestions[currentStep]?.options.map((opt, i) => (
                            <button 
                                key={i}
                                disabled={feedback !== null}
                                onClick={() => handleAnswer(opt)}
                                className={`py-5 rounded-2xl font-black uppercase tracking-widest transition-all ${feedback === null ? 'bg-white/5 hover:bg-cyan-600 border border-white/10' : opt === activeQuestions[currentStep].correct ? 'bg-green-600 border-green-400 text-white' : 'bg-white/5 opacity-50'}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center animate-in zoom-in duration-500">
                    <Sparkles size={100} className="text-yellow-500 mx-auto mb-6" />
                    <h1 className="text-5xl font-black italic uppercase mb-4">HAFIZA TAZELEME TAMAM!</h1>
                    <p className="text-gray-400 mb-10 uppercase tracking-widest text-xs font-bold">Zihnin artık daha keskin mühendisim.</p>
                    <button onClick={onBack} className="px-16 py-6 bg-cyan-600 rounded-[2rem] font-black uppercase tracking-widest hover:bg-cyan-500 transition-all shadow-2xl">
                        KARARGAHA DÖN (+50 XP)
                    </button>
                </div>
            )}
        </div>
    );
};

export default PotionLab;
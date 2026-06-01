import { FINAL_BATTLE_QUESTIONS } from './finalSoruları';
export const fun_quest_verileri = [
  {
    category: "1. .NET MİMARİSİ VE TEMEL SENTAKS",
    quests: [
      {
        id: "clr_process",
        name: "C# Nedir, CLR ve Derleme Süreci",
        videoUrl: "/assets/videos/C_Nedir_CLR_ve_Derleme_Süreci.mp4",
        lore: "C# krallığında sözler doğrudan anlaşılmaz. Yazdığın büyüler önce bir taslağa (IL), sonra CLR koruyucusu tarafından gerçek güce dönüştürülür.",
        theory_short: "Kod -> MSIL -> CLR (JIT) -> Makine Dili. CLR belleği yönetir ve tip güvenliğini sağlar.",
        boss_quiz: {
          q: "Efsunun (kodun) makine diline dönüşmesini sağlayan motor hangisidir?",
          options: ["IDE", "CLR", "JDK", "V8"],
          correct: 1,
          study: "CLR ve Derleme Süreci"
        }
      },
      {
        id: "boxing_unboxing",
        name: "Değişkenler ve Boxing",
        videoUrl: "/assets/videos/Değişkenler_Value_Reference_Tipler_Boxing_Videosu.mp4",
        lore: "İksirlerin iki yeri vardır: Sırt çantan (Stack) ve Hazine Sandığın (Heap). Küçük iksirleri sandığa kilitlemek fazladan enerji harcatır!",
        theory_short: "Value Type Stack'te, Reference Type Heap'te tutulur. Boxing, değer tipini objeye çevirip Heap'e atmaktır.",
        boss_quiz: {
          q: "Değer tipini (int) referans tipine (object) dönüştürme işlemine ne ad verilir?",
          options: ["Casting", "Boxing", "Unboxing", "Parsing"],
          correct: 1,
          study: "Value/Reference Tipler ve Boxing"
        }
      },
      {
        id: "operators",
        name: "Operatörler",
        videoUrl: "/assets/videos/Operatörler.mp4",
        lore: "Savaşta hamlelerini doğru seç! Matematiksel ve mantıksal vuruşlarla canavarı şaşırt.",
        theory_short: "&& (VE), || (VEYA) kısa devre yapar. ++a değeri hemen artırır.",
        boss_quiz: {
          q: "Mantıksal 'VEYA' işlemi için hangi sembol kullanılır?",
          options: ["&&", "||", "==", "!"],
          correct: 1,
          study: "Operatörler"
        }
      },
      {
        id: "control_structures",
        name: "Kontrol Yapıları",
        videoUrl: "/assets/videos/if.mp4",
        lore: "Önünde üç kapı var! Doğru kapıyı seçmek için 'if-else' pusulanı kullanmalısın.",
        theory_short: "Switch-case, sabit değerlerde Jump Table kullanarak O(1) hızında çalışır.",
        boss_quiz: {
          q: "Çok sayıda sabit eşitlik kontrolünde en hızlı çalışan yapı hangisidir?",
          options: ["If-Else", "Ternary", "Switch-Case", "For"],
          correct: 2,
          study: "Kontrol Yapıları"
        }
      },
      {
        id: "loops",
        name: "Döngüler",
        videoUrl: "/assets/videos/donguler.mp4",
        lore: "Canavarın canı bitene kadar kılıcını savur! Ama dikkat et, sonsuz bir döngüde hapsolma.",
        theory_short: "For sayaçlıdır, Foreach koleksiyonlar için salt-okunurdur.",
        boss_quiz: {
          q: "Koleksiyonlar içinde turlamak için tasarlanmış en güvenli döngü nedir?",
          options: ["Foreach", "For", "While", "Do-While"],
          correct: 0,
          study: "Döngüler"
        }
      }
    ]
  },
  {
    category: "2. METOTLAR, DİZİLER VE STRING İŞLEMLERİ",
    quests: [
      {
        id: "methods",
        name: "Metotlar ve Parametre Yönetimi",
        videoUrl: "/assets/videos/metotlar.mp4",
        lore: "Büyülerini tekrar tekrar yazma! Onları bir parşömene (Metot) kaydet ve isimle çağır.",
        theory_short: "Ref ve Out referans taşır. Params sınırsız argüman almanı sağlar.",
        boss_quiz: {
          q: "Metodun içinde kesinlikle değer atanması gereken parametre türü hangisidir?",
          options: ["Ref", "Out", "Params", "Static"],
          correct: 1,
          study: "Metotlar"
        }
      },
      {
        id: "arrays",
        name: "Diziler ve Çok Boyutlu Koleksiyonlar",
        videoUrl: "/assets/videos/Diziler_ve_Çok_Boyutlu_Koleksiyonlar.mp4",
        lore: "Ordunu matrisler şeklinde konumlandır. Her bir askerin yerini (index) iyi bil.",
        theory_short: "Jagged Array ([][]) dizilerin dizisidir. Çok boyutlu diziler ([,]) bellekte bitişiktir.",
        boss_quiz: {
          q: "Her satırı farklı uzunlukta olabilen dizi yapısına ne denir?",
          options: ["Matrix", "Jagged Array", "List", "Static Array"],
          correct: 1,
          study: "Diziler"
        }
      },
      {
        id: "collections",
        name: "Gelişmiş Koleksiyonlar (Collections)",
        videoUrl: "/assets/videos/Gelişmiş_Koleksiyonlar.mp4",
        lore: "İksirlerini anahtarlarına göre (Dictionary) sakla ki kargaşada hemen bulabilesin.",
        theory_short: "Dictionary O(1) hızında arama yapar. HashSet benzersiz eleman tutar.",
        boss_quiz: {
          q: "Anahtar-Değer mantığıyla çalışan en hızlı arama koleksiyonu hangisidir?",
          options: ["List", "Queue", "Stack", "Dictionary"],
          correct: 3,
          study: "Koleksiyonlar"
        }
      },
      {
        id: "strings",
        name: "String İşlemleri ve StringBuilder",
        videoUrl: "/assets/videos/String_İşlemleri.mp4",
        lore: "Kelimeleri birleştirirken dikkat et! Her '+' yeni bir dünya yaratır ve hafızayı yorar.",
        theory_short: "String immutable'dır. Yoğun işlemlerde StringBuilder (mutable) kullanılmalıdır.",
        boss_quiz: {
          q: "Yüksek performanslı metin manipülasyonu için hangi sınıf tercih edilir?",
          options: ["String", "StringBuilder", "TextWriter", "Char"],
          correct: 1,
          study: "String İşlemleri"
        }
      }
    ]
  },
  {
    category: "3. NESNE YÖNELİMLİ PROGRAMLAMA (OOP) KAPSAMI",
    quests: [
      {
        id: "oop_basics",
        name: "Class, Object ve Kapsülleme",
         videoUrl: "/assets/videos/kapsulleme.mp4",
        lore: "Kendi şövalye sınıfını tasarla. Zırhını (Private) koru ve sadece kapaklarını (Property) aç.",
        theory_short: "Encapsulation veriyi gizler. Static üyeler nesneye değil sınıfa aittir.",
        boss_quiz: {
          q: "Verileri dış dünyadan gizleyip kontrollü erişim sağlamaya ne denir?",
          options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
          correct: 1,
          study: "OOP Temelleri"
        }
      },
      {
        id: "inheritance",
        name: "Kalıtım ve Çok Biçimlilik",
        videoUrl: "/assets/videos/kalıtım.mp4",
        lore: "Atalarından miras al ama kendi vuruş stilini (Override) geliştir!",
        theory_short: "Virtual metodlar türetilen sınıfta Override ile ezilebilir.",
        boss_quiz: {
          q: "Base sınıftaki virtual bir metodu alt sınıfta ezip değiştirmek için hangi kelime kullanılır?",
          options: ["New", "Override", "Sealed", "Static"],
          correct: 1,
          study: "Kalıtım"
        }
      },
      {
        id: "abstraction",
        name: "Soyutlama (Abstract & Interface)",
        videoUrl: "/assets/videos/Çocuklara_Soyutlama_Kavramı_Anlatımı.mp4",
        lore: "Şövalyeliğin yazılı olmayan kuralları (Interface) vardır. Savaşmak zorunludur ama stil sana kalmıştır.",
        theory_short: "Interface bir sözleşmedir. Abstract class'tan 'new' ile nesne üretilemez.",
        boss_quiz: {
          q: "Bir sınıfın birden fazla yetenek kazanmasını sağlayan yapı hangisidir?",
          options: ["Abstract Class", "Interface", "Sealed Class", "Record"],
          correct: 1,
          study: "Soyutlama"
        }
      },
      {
        id: "struct_enum",
        name: "Erişim Belirleyiciler, Struct, Enum ve Record",
        videoUrl: "/assets/videos/Çocuklara_Erişim_Belirleyiciler_Videosu.mp4",
        lore: "Hafif zırhlar (Struct) kullan ve rütbeni (Enum) herkese göster.",
        theory_short: "Record'lar C# 9.0 ile geldi, değer bazlı eşitlik (Value-based equality) sunar.",
        boss_quiz: {
          q: "Referans tipi olmasına rağmen değer bazlı eşitlik yapan modern C# tipi nedir?",
          options: ["Class", "Struct", "Record", "Enum"],
          correct: 2,
          study: "Modern Tipler"
        }
      }
    ]
  },
  {
    category: "4. HATA YÖNETİMİ, DOSYA VE GENERICS",
    quests: [
      {
        id: "exceptions",
        name: "Exception Handling (Hata Yönetimi)",
        videoUrl: "/assets/videos/Dosya_(File IO)_ve_Veri_İşlemleri.mp4",

        lore: "Büyün ters teperse (Error) panikleme! 'Try' kalkanını kaldır ve 'Catch' ile karşıla.",
        theory_short: "Finally her durumda çalışır. Throw; orijinal hata izini korur.",
        boss_quiz: {
          q: "Hata olsa da olmasa da çalışan kaynak temizleme bloğu hangisidir?",
          options: ["Try", "Catch", "Finally", "Using"],
          correct: 2,
          study: "Hata Yönetimi"
        }
      },
      {
        id: "file_io",
        name: "Dosya (File IO) ve Veri İşlemleri",
        videoUrl: "/assets/videos/Dosya_(File IO)_ve_Veri_İşlemleri.mp4",
        lore: "Maceralarını kadim kütüphanelere kaydet. Çıkarken kapıyı (Dispose) kapatmayı unutma.",
        theory_short: "Using bloğu IDisposable nesneleri otomatik kapatır.",
        boss_quiz: {
          q: "Dosya işlemlerinde kaynakların otomatik serbest bırakılmasını sağlayan blok hangisidir?",
          options: ["Try", "Using", "Lock", "Async"],
          correct: 1,
          study: "File IO"
        }
      },
      {
        id: "generics",
        name: "Generic Yapılar (<T>)",
        videoUrl: "/assets/videos/generik_yapılar.mp4",
        lore: "Her kılıca uyan sihirli bir kın yap. İçine ne koyarsan koy tam uyum sağlasın.",
        theory_short: "Generics tip güvenliği sağlar ve Boxing maliyetini önleyerek performansı artırır.",
        boss_quiz: {
          q: "Generic yapılarda tip parametresini temsil eden standart harf hangisidir?",
          options: ["G", "T", "X", "V"],
          correct: 1,
          study: "Generics"
        }
      }
    ]
  },
  {
    category: "5. LINQ, DELEGATE VE LAMBDA",
    quests: [
      {
        id: "delegates",
        name: "Delegate, Event ve Func/Action",
        videoUrl: "/assets/videos/Delegate_Event_ve_FuncAction.mp4",
        lore: "Sen gitme, temsilcini (Delegate) gönder. Olaylar gerçekleştiğinde haber al.",
        theory_short: "Action (void), Func (değer döner). Metot adreslerini tutarlar.",
        boss_quiz: {
          q: "Parametre alan ancak geriye değer döndürmeyen hazır delege hangisidir?",
          options: ["Func", "Action", "Predicate", "Event"],
          correct: 1,
          study: "Delegates"
        }
      },
      {
        id: "linq",
        name: "Lambda Expressions ve LINQ",
        videoUrl: "/assets/videos/Çocuklara_Lambda_ve_LINQ_Eğitimi.mp4",
        lore: "Hazine dairesindeki binlerce eşya arasından istediğini LINQ büyüleriyle anında bul.",
        theory_short: "LINQ ile SQL tarzı sorgular yazılır. Select işlemi 'Projection' olarak adlandırılır.",
        boss_quiz: {
          q: "LINQ'da verileri filtrelemek için hangi komut kullanılır?",
          options: ["Select", "Where", "OrderBy", "GroupBy"],
          correct: 1,
          study: "LINQ"
        }
      }
    ]
  },
  {
    category: "6. ASENKRON MİMARİ VE MULTITHREADING",
    quests: [
      {
        id: "async",
        name: "Asenkron Programlama (Async / Await)",
        videoUrl: "/assets/videos/Çocuklar_İçin_Asenkron_Programlama_Videosu.mp4",
        lore: "İksirin kaynamasını beklerken boş durma! Başka işler yap, hazır olunca dönersin.",
        theory_short: "Await, ana thread'i kilitlemeden işlemin bitmesini bekler.",
        boss_quiz: {
          q: "Asenkron bir operasyonun bitmesini beklerken thread'i serbest bırakan kelime nedir?",
          options: ["Task", "Await", "Wait", "Async"],
          correct: 1,
          study: "Async"
        }
      },
      {
        id: "reflection",
        name: "Multithreading, Reflection ve Güvenlik",
        videoUrl: "/assets/videos/Çocuklara_Multithreading_Reflection_Güvenlik.mp4",
        lore: "Aynı anda çok koldan saldır! Kendi içindeki güçleri keşfetmek için aynaya (Reflection) bak.",
        theory_short: "Reflection runtime'da tip bilgilerini inceler. Parallel sınıfı çekirdekleri kullanır.",
        boss_quiz: {
          q: "Çalışma zamanında nesne özelliklerini dinamik inceleme mekanizması nedir?",
          options: ["Reflection", "Injection", "Parallelism", "Abstraction"],
          correct: 0,
          study: "Reflection"
        }
      }
    ]
  },
  {
    category: "7. VERİTABANI VE EF CORE",
    quests: [
      {
        id: "ado_net",
        name: "ADO.NET ve Temel SQL",
         videoUrl: "/assets/videos/ADONET_ve_SQL_Çocuk_Videosu.mp4",
        lore: "Veritabanı zindanlarına bağlan. SQL cümlelerinle kapıları aç ama Injection tuzağına dikkat!",
        theory_short: "SqlParameter kullanmak SQL Injection zafiyetini önler.",
        boss_quiz: {
          q: "Kullanıcı verisini doğrudan SQL stringine eklemek hangi zafiyete yol açar?",
          options: ["Memory Leak", "SQL Injection", "XSS", "Deadlock"],
          correct: 1,
          study: "SQL Security"
        }
      },
      {
        id: "ef_core",
        name: "Entity Framework Core (ORM)",
        videoUrl: "/assets/videos/Çocuklar_İçin_Entity_Framework_Core.mp4",
        lore: "Artık SQL yazmana gerek yok! Sınıfların tablolara otomatik dönüşsün.",
        theory_short: "DbContext veritabanı bağlantısını, DbSet tabloları yönetir.",
        boss_quiz: {
          q: "EF Core'da sınıflardan veritabanı üretmeyi sağlayan komut seti nedir?",
          options: ["Mapping", "Migration", "Scaffolding", "Seeding"],
          correct: 1,
          study: "EF Core"
        }
      }
    ]
  },
  {
    category: "8. ASP.NET CORE VE MİMARİ",
    quests: [
      {
        id: "asp_net",
        name: "ASP.NET Core, Middleware ve Web API",
        videoUrl: "/assets/videos/ASP.NETCore_Middleware_ve_Web_API.mp4",

        lore: "Dünyaya açılan bir kapı inşa et. Her yolcu kapıdaki muhafızlardan (Middleware) geçsin.",
        theory_short: "Scoped: İstek boyu aynı nesne. Singleton: Uygulama boyu tek nesne.",
        boss_quiz: {
          q: "Aynı HTTP isteği boyunca her talepte aynı nesneyi veren DI ömrü nedir?",
          options: ["Transient", "Singleton", "Scoped", "Static"],
          correct: 2,
          study: "ASP.NET Core"
        }
      }
    ]
  },
  {
    category: "9. YAZILIM TASARIMI VE TEST",
    quests: [
      {
        id: "solid",
        name: "SOLID, Design Patterns ve Unit Test",
        videoUrl: "/assets/videos/solid.mp4",
        lore: "Sarsılmaz bir kale inşa et. Her taşı tek tek test et ki kale yıkılmasın.",
        theory_short: "SRP: Tek sorumluluk. Unit Test izole kod parçalarını doğrular.",
        boss_quiz: {
          q: "Bir sınıfın değişmek için sadece tek bir sebebi olmasını savunan prensip nedir?",
          options: ["SRP", "OCP", "LSP", "DIP"],
          correct: 0,
          study: "SOLID"
        }
      }
    ]
  },
  {
    category: "10. FİNAL SERTİFİKASYONU",
    quests: [
      {
        id: "final",
        name: "Kıdemli Mühendislik Final Sınavı",
        lore: "Tebrikler şövalye! R-Ai tüm hatalarını topladı. Şimdi o hatalarla yüzleşme zamanı!",
        theory_short: "Final sınavı, geçmişte yanlış yaptığın sorulardan oluşacak.",
        boss_quiz: {
          q: "Final sınavını başlatmaya hazır mısın?",
          options: ["Hazır Değilim", "HAZIRIM!", "Korkuyorum", "Daha Sonra"],
          correct: 1,
          study: "Final"
        },
        
        questions: FINAL_BATTLE_QUESTIONS
      }
    ]
  }
];
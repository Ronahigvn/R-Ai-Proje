// src/Veriler/analizVerileri.js

export const ANALIZ_VERITABANI = {
    // --- 1. SEKSİYON ---
    "C# Nedir, CLR ve Derleme Süreci": {
        note: "Mimari Katman Saptandı: Kodun doğrudan makineye değil, IL (Intermediate Language) katmanına derlenmesi inceleniyor.",
        tip: "Cross-platform destek için kodunuzun CLR (Common Language Runtime) standartlarına uygunluğunu her zaman kontrol edin."
    },
    "Değişkenler, Value/Reference Tipler ve Boxing": {
        note: "Bellek Yönetimi Analizi: Stack (Değer) ve Heap (Referans) bölgeleri arasındaki veri akışı gözlemleniyor.",
        tip: "Ağır yük altında 'Boxing' işlemlerinden kaçının; bu işlem CPU döngüsünü ve Garbage Collector'ı (GC) gereksiz yorar."
    },
    "Operatörler (Matematik, Mantıksal, Atama)": {
        note: "ALU Operasyon Saptandı: İşlemci seviyesinde aritmetik ve mantıksal birimlerin (Arithmetic Logic Unit) kullanımı analiz ediliyor.",
        tip: "Mantıksal '&&' ve '||' operatörleri 'Short-Circuit' (Kısa Devre) özelliğine sahiptir. Performans için en olası koşulu en başa yazın."
    },
    "Kontrol Yapıları (If, Switch, Ternary)": {
        note: "Dallanma Analizi: Kodun akış yönünü belirleyen karar mekanizmaları (Branching) inceleniyor.",
        tip: "Sabit değer kontrollerinde 'switch-case' kullanmak, derleyicinin 'Jump Table' oluşturmasını sağlar ve O(1) hızında çalışır."
    },
    "Döngüler (For, While, Do-While, Foreach)": {
        note: "İterasyon Döngüsü: Tekrarlı işlemlerin bellek üzerindeki döngüsel (Cyclic) etkileri analiz ediliyor.",
        tip: "Koleksiyonları sadece okuyacaksanız 'foreach' kullanın; eleman ekleyip çıkaracaksanız standart 'for' döngüsü daha güvenlidir."
    },

    // --- 2. SEKSİYON ---
    "Metotlar ve Gelişmiş Parametre Yönetimi": {
        note: "Modülerlik (DRY): Kod tekrarını önleyen fonksiyonel bloklar ve parametre aktarım mimarisi inceleniyor.",
        tip: "'ref' ve 'out' parametreleri veriyi referansla taşır. Büyük struct yapılarını kopyalamamak için bu yöntemleri kullanabilirsiniz."
    },
    "Diziler ve Çok Boyutlu Koleksiyonlar": {
        note: "Ardışık Bellek Analizi: RAM üzerinde yan yana ayrılmış (Contiguous) veri bloklarının yönetimi gözlemleniyor.",
        tip: "Matematiksel işlemlerde 'Jagged Arrays' yerine 'Multi-dimensional Arrays' kullanmak CPU önbelleği (Cache) için daha verimlidir."
    },
    "Gelişmiş Koleksiyonlar (Collections)": {
        note: "Dinamik Veri Yapıları: Bellekte dinamik olarak büyüyebilen Generic List ve Dictionary mimarileri analiz ediliyor.",
        tip: "Arama hızı kritikse List.Find() yerine O(1) erişim hızı sunan Dictionary<TKey, TValue> yapısını tercih edin."
    },
    "String İşlemleri, Interpolation ve StringBuilder": {
        note: "Immutability Denetimi: Bellekte değiştirilemez (Immutable) olan metinsel verilerin yönetimi inceleniyor.",
        tip: "Döngü içinde string birleştirmesi (+ operatörü) yapmayın; bu her adımda yeni bir nesne yaratır. Daima 'StringBuilder' kullanın."
    },

    // --- 3. SEKSİYON ---
    "Class, Object, Kapsülleme ve Static Üyeler": {
        note: "OOP State Analizi: Sınıf taslaklarından türetilen nesnelerin Heap üzerindeki yaşam döngüsü inceleniyor.",
        tip: "Değişkenlerinizi daima 'private' tutun ve 'Encapsulation' gereği dışarıya sadece kontrollü 'Property'ler ile açın."
    },
    "Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism)": {
        note: "Hiyerarşik Yapı (Is-a): Sınıflar arası miras ilişkisi ve metot ezme (Overriding) protokolleri analiz ediliyor.",
        tip: "Kalıtım hiyerarşisini çok derin tutmayın. 'Liskov Substitution' prensibi gereği alt sınıflar üst sınıfların tüm özelliklerini karşılamalıdır."
    },
    "Soyutlama (Abstract, Interface, Sealed, Partial)": {
        note: "Sözleşme Tabanlı Mimari: Sistemler arası gevşek bağlılık (Loose Coupling) sağlayan soyut katmanlar analiz ediliyor.",
        tip: "Kodunuzu somut sınıflara değil, arayüzlere (Interface) göre kurgulayın. Bu, 'Dependency Inversion' için temel şarttır."
    },
    "Erişim Belirleyiciler, Struct, Enum ve Record": {
        note: "Veri Görünürlüğü: DTO (Data Transfer Object) yapıları ve bellek tasarrufu sağlayan hafif veri tipleri inceleniyor.",
        tip: "C# 9.0+ ile gelen 'Record' yapıları, değer tabanlı eşitlik kontrolü için mükemmeldir ve 'class'lardan daha hızlıdır."
    },

    // --- 4. SEKSİYON ---
    "Exception Handling (Hata Yönetimi)": {
        note: "Hata Toleransı: Uygulamanın çalışma zamanında çökmesini önleyen 'Defensive Programming' mimarisi analiz ediliyor.",
        tip: "Bir hatayı yakalayıp fırlatırken 'throw ex;' derseniz hata izini (Stack Trace) sıfırlarsınız. Sadece 'throw;' kullanın."
    },
    "Dosya (File IO) ve Veri İşlemleri": {
        note: "I/O Akış Analizi: Fiziksel disk ile kurulan veri transferi ve 'Unmanaged Resource' yönetimi inceleniyor.",
        tip: "Dosya akışlarını (Stream) mutlaka 'using' bloğu içerisinde tanımlayın ki işlem bitince kaynaklar anında serbest kalsın."
    },
    "Generic Yapılar (<T>)": {
        note: "Tip Güvenliği Şablonu: Kod tekrarını önleyen ve derleme zamanında hata denetimi yapan Generic mimari inceleniyor.",
        tip: "Generic kısıtlamaları (Constraints) kullanarak 'T' tipinin özelliklerini sınırlayın (örn: where T : class)."
    },

    // --- 5. SEKSİYON ---
    "Delegate, Event ve Func/Action": {
        note: "Event-Driven Mimari: Metot adreslerini referans alan (Pointer) ve olay tabanlı çalışan sistemler analiz ediliyor.",
        tip: "Modern projelerde kendi delegate'lerinizi tanımlamak yerine Func<> ve Action<> gibi hazır yapıları kullanın."
    },
    "Lambda Expressions ve LINQ": {
        note: "Deklaratif Sorgulama: Koleksiyonlar üzerinde SQL benzeri yüksek seviyeli sorgu mimarisi analiz ediliyor.",
        tip: "LINQ sorgularında 'Deferred Execution' (Ertelenmiş Çalıştırma) vardır. Sonuç .ToList() denene kadar sorgu çalışmaz."
    },

    // --- 6. SEKSİYON ---
    "Asenkron Programlama (Async / Await) ve Task": {
        note: "Concurrency (Eşzamanlılık): Ana thread'i bloklamadan arka planda çalışan I/O işlemleri analiz ediliyor.",
        tip: "Asenkron metotlarda asla '.Result' kullanmayın; bu 'Deadlock' (Ölümcül Kilitlenme) hatasına yol açar. Daima 'await' kullanın."
    },
    "Multithreading, Reflection ve Güvenlik": {
        note: "Metadata ve Paralelizm: Kodun çalışma zamanında kendini incelemesi ve çoklu çekirdek kullanımı analiz ediliyor.",
        tip: "Reflection (Yansıma) çok güçlüdür ancak yavaştır. Performans kritik döngülerin içinde kullanmaktan kaçının."
    },

    // --- 7. SEKSİYON ---
    "ADO.NET ve Temel SQL": {
        note: "Veritabanı Katmanı: SQL Server ile kurulan düşük seviyeli (Low-level) komut akışı analiz ediliyor.",
        tip: "SQL Injection riskine karşı verileri asla string birleştirme ile göndermeyin. Daima 'SqlParameter' kullanın."
    },
    "Entity Framework Core (ORM)": {
        note: "O/RM Eşleşmesi: Nesne tabanlı verilerin SQL tablolarına dönüştürüldüğü DbContext mimarisi inceleniyor.",
        tip: "İlişkili verileri çekerken N+1 problemini önlemek için '.Include()' metodu ile 'Eager Loading' yapın."
    },

    // --- 8. SEKSİYON ---
    "ASP.NET Core, Middleware ve Web API": {
        note: "HTTP Pipeline: İsteğin (Request) Middleware zincirinden geçerek Controller'a ulaşma süreci analiz ediliyor.",
        tip: "Servislerinizi 'Dependency Injection' (DI) konteynerine eklerken yaşam döngülerini (Scoped, Singleton) doğru seçin."
    },

    // --- 9. SEKSİYON ---
    "SOLID, Design Patterns ve Unit Test": {
        note: "Mimari Tasarım: Sürdürülebilir, test edilebilir ve temiz kod (Clean Code) standartları analiz ediliyor.",
        tip: "SOLID'in 'S' harfi gereği bir sınıfın sadece tek bir sorumluluğu olmalı. Karmaşık sınıfları küçük parçalara bölün."
    }
};
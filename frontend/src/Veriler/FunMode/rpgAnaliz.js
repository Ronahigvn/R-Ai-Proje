export const RPG_ANALIZ_DB = {
    // 1. Kategori
    "CLR ve Derleme Süreci": {
        note: "Büyü Hazırlık Analizi: Efsunların CLR alemine geçiş hızı ölçülüyor.",
        tip: "JIT koruyucusuna güven, o kodlarını en hızlı makine diline çevirecektir!"
    },
    "Value/Reference Tipler ve Boxing": {
        note: "İksir Şişesi Denetimi: Verilerin Stack ve Heap arasındaki geçişi analiz ediliyor.",
        tip: "Hazine sandığına (Heap) çok fazla eşya koymak mananı (performansı) tüketebilir!"
    },
    "Operatörler": {
        note: "Savaş Hamlesi Analizi: Mantıksal vuruşlarının isabet oranı hesaplanıyor.",
        tip: "Kısa devre operatörlerini (&&, ||) kullanmak, büyü maliyetini düşürür!"
    },
    "Kontrol Yapıları": {
        note: "Yol Ayrımı Analizi: Karar kapılarından (Branching) geçerken harcanan enerji ölçülüyor.",
        tip: "Dallanmaların çoksa 'switch-case' pusulasını kullan, o en kısa yolu bilir."
    },
    "Döngüler": {
        note: "Zaman Döngüsü Analizi: Tekrarlanan büyülerin sistem üzerindeki döngüsel etkileri inceleniyor.",
        tip: "Sonsuz döngü zindanına düşmemek için mühürleri (koşulları) kontrol et!"
    },

    // 2. Kategori
    "Metotlar": {
        note: "Büyü Parşömeni Analizi: Metot çağırma ve parametre iletim hızı ölçülüyor.",
        tip: "Ref ve Out anahtarları, parşömenler arası veri aktarımında kilit rol oynar!"
    },
    "Diziler": {
        note: "Ordu Konumlandırma Analizi: Matrislerindeki yerleşim hataları tespit edildi.",
        tip: "Jagged array'leri kullanırken bellek sınırlarına dikkat et şövalye!"
    },
    "Koleksiyonlar": {
        note: "Kütüphane Rafları Analizi: Hazine sandığındaki verilerin, büyücülerin arama efsunlarıyla filtrelenme hızı ölçülüyor.",
        tip: "Dictionary asasını kullan, karmaşık veri yığınlarını tek bir satırda ayıkla!"
    },
    "String İşlemleri": {
        note: "Rün Yazımı Analizi: Kelimeleri birleştirirken harcanan büyü enerjisi (bellek) hesaplanıyor.",
        tip: "StringBuilder asasını kullan, her birleştirmede yeni rün yaratma!"
    },

    // 3. Kategori (OOP)
    "OOP Temelleri": {
        note: "Zırh ve Kalkan Analizi: Kapsülleme (Encapsulation) seviyen ölçülüyor.",
        tip: "Private üyelerle gizli rünlerini koru, dışarıdan sadece Property kapaklarını aç!"
    },
    "Kalıtım": {
        note: "Atalar Mirası Analizi: Kalıtım ağacındaki vuruş stillerin (Override) inceleniyor.",
        tip: "Atalarından miras al ama kendi vuruş stilini geliştirmekten korkma!"
    },
    "Soyutlama": {
        note: "Sözleşme Analizi: Şövalyelik kurallarına (Interface) uyumun kontrol ediliyor.",
        tip: "Interface bir sözleşmedir; ona sadık kal ama kendi uygulamanı yap!"
    },
    "Modern Tipler": {
        note: "Zırh Tasarım Analizi: Record ve Struct kullanım becerin ölçülüyor.",
        tip: "Record'ları kullan, değer bazlı eşitlik (value equality) senin en güçlü silahın!"
    },

    // 4. Kategori
    "Hata Yönetimi": {
        note: "Büyü Kalkanı Denetimi: Hata oluştuğunda sistemin ayakta kalma kapasitesi ölçülüyor.",
        tip: "Finally bloğunu her zaman hazır tut, kaynakları serbest bırakmak onur meselesidir!"
    },
    "File IO": {
        note: "Kadim Kütüphane Analizi: Dosya okuma/yazma sırasındaki sızıntılar inceleniyor.",
        tip: "Using bloğunu kullan, kapıyı (Dispose) kapatmayı unutma!"
    },
    "Generics": {
        note: "Sihirli Kın Analizi: Tip bağımsız efsun üretme yeteneğin ölçülüyor.",
        tip: "Generic <T> yapısını kullan, her kılıca uyan kınını hazırla!"
    },

    // 5. ve 6. Kategoriler...
    "Delegates": {
        note: "Temsilci Gönderimi Analizi: Olaylara verilen tepki hızı hesaplanıyor.",
        tip: "Action ve Func delegelerini kullan, ağır işleri temsilcilere devret!"
    },
    "LINQ": {
        note: "Hazine Arama Analizi: Veri yığınlarını sorgulama hızı ölçülüyor.",
        tip: "LINQ büyüleriyle SQL tarzı sorgular yaz, O(N) karmaşasından kurtul!"
    },
    "Async": {
        note: "Zaman Bükme Analizi: Main thread donmadan asenkron çalışma kapasiten ölçülüyor.",
        tip: "Await anahtarını kullan ki ana dünyan (Main Thread) donmasın!"
    }
};
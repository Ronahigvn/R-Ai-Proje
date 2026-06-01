export const FINAL_BATTLE_QUESTIONS = [
  { 
    q: "1. Kadim bellek yönetiminde 'Heap' ve 'Stack' kapıları arasındaki temel fark nedir?", 
    a: [
      "Stack LIFO (Son Giren İlk Çıkar) yapısıyla statiktir ve büyüklüğü bellidir, Heap ise dinamik büyütebildiğimiz serbest bir zindandır.", 
      "Stack sadece büyücülerin referans tiplerini saklamak içindir.", 
      "Heap bellek alanı, yıldırım hızındaki Stack'ten her zaman daha hızlı yanıt verir.", 
      "Stack'teki tüm ölü veriler Garbage Collector (Çöp Toplayıcı) şövalyesi tarafından temizlenir."
    ], 
    correct: 0 
  },
  { 
    q: "2. C# krallığında bir 'struct' zırhı ile 'class' kalesi arasındaki temel ontolojik fark nedir?", 
    a: [
      "Struct'lar Değer Tipidir (Value Type) ve Stack'te yaşar; class'lar ise Referans Tipidir (Reference Type) ve Heap zindanında filizlenir.", 
      "Class yapısı yalnızca statik büyü enerjileri barındırabilir.", 
      "Struct'lar tamamen Heap derinliklerinde saklanan gizemli yapılardır.", 
      "Struct'lar sınırsız kalıtımı desteklerken, class'lar miras alamaz."
    ], 
    correct: 0 
  },
  { 
    q: "3. Bir base sınıf büyüsünün, alt sınıflar tarafından ezilip (Polymorphism) yeniden şekillendirilebilmesi için hangi rünle (anahtar kelimeyle) mühürlenmesi gerekir?", 
    a: ["sealed", "virtual", "static", "private"], 
    correct: 1 
  },
  { 
    q: "4. LINQ büyülerinde 'Deferred Execution' (Ertelenmiş Kehanet) ne anlama gelir?", 
    a: [
      "Söz dizimi yazıldığı an tüm canavarlar yok edilir ve veri hemen gelir.", 
      "Sorgu, .ToList() veya bir foreach döngüsüyle tetiklenene kadar arka planda uyur, erkenden çalışıp enerjiyi tüketmez.", 
      "Sorgunun sadece veritabanı zindanının dışında çalışacağını belirtir.", 
      "Derleyicinin kodu optimize ederken en başa aldığı öncelik hakkıdır."
    ], 
    correct: 1 
  },
  { 
    q: "5. IDisposable arayüzü ve 'using' geçici tapınağının evrendeki temel varoluş amacı nedir?", 
    a: [
      "Kod satırlarının daha estetik ve hızlı akmasını sağlamak.", 
      "Dosya, veritabanı bağlantısı gibi dış dünyadan (Unmanaged) ödünç alınan kaynakları, Garbage Collector'ı beklemeden anında doğaya geri bırakmak.", 
      "Var olan nesneleri klonlayarak bir ordu kurmak.", 
      "Bir sınıfın kapılarını mühürleyerek dışarıya kapatmak."
    ], 
    correct: 1 
  },
  { 
    q: "6. Çoklu kalıtımın yasak olduğu C# evreninde ortaya çıkan 'Diamond Problem' (Ölümcül Elmas Çıkmazı) hangi kutsal yapıyla aşılır?", 
    a: [
      "Arayüzler (Interface) kullanılarak; bir sınıf birden fazla sözleşmeye imza atabilir.", 
      "Garbage Collector'ın hafızayı sıfırlamasıyla çözülür.", 
      "Döngülerin sonuna gizli 'break' rünü yerleştirilerek aşılır.", 
      "Aynı isimli Namespace'lerin birleştirilmesiyle çözülür."
    ], 
    correct: 0 
  },
  { 
    q: "7. .NET imparatorluğunun kalbi olan CLR (Common Language Runtime) motorunun görevi nedir?", 
    a: [
      "Veritabanındaki tabloları düzenleyen bir bekçidir.", 
      "Uygulamayı işletim sistemi üzerinde yürüten, IL kodunu makine diline çeviren ve belleği yöneten yüce sanal makinedir.", 
      "Arayüz tasarımlarını pixele dönüştüren bir büyücü asistanıdır.", 
      "Siber ağlar üzerinden veri transferi yapan bir ulaktır."
    ], 
    correct: 1 
  },
  { 
    q: "8. Boxing ve Unboxing denilen kılık değiştirme ritüelleri bellek boyutlarında tam olarak nerede gerçekleşir?", 
    a: [
      "Sadece Stack'in sığ sularında.", 
      "Sadece Heap'in derin çukurlarında.", 
      "Değer tipinin Heap'e kopyalanarak saklanması (Boxing) ve oradaki kutsal özün tekrar Stack'e geri çıkarılmasıyla (Unboxing).", 
      "İşlemcinin (CPU) en korunaklı kayıtçılarında."
    ], 
    correct: 2 
  },
  { 
    q: "9. 'sealed' rünü bir sınıfın tepesine çakıldığında derleyici muhafızları neyi engeller?", 
    a: [
      "Metotların ezilmesini zorunlu kılar.", 
      "O sınıfın kalıtım (inheritance) yoluyla soyunun devam ettirilmesini, yani miras alınmasını kesinlikle yasaklar.", 
      "Sınıfı bir JSON parşömenine dönüştürür.", 
      "Sınıftan sadece tek bir dünya kopyası (Singleton) üretilmesine izin verir."
    ], 
    correct: 1 
  },
  { 
    q: "10. Asenkron (Async/Await) zindanlarında savaşırken, hangi ölümcül hata akışı tamamen kilitleyip 'Deadlock' (Sonsuz Kilit) felaketine yol açar?", 
    a: [
      "Doğru yerde 'await' büyüsünü kullanmak.", 
      "Asenkron bir görevin ortasında .Result veya .Wait() gibi iş parçacığını (thread) acımasızca bloklayan senkron çağrılar yapmak.", 
      "Task.Run() ile görevi arka plan askerlerine devretmek.", 
      "Daha hafif olan ValueTask tılsımını kuşanmak."
    ], 
    correct: 1 
  },
  { 
    q: "11. Bağımlılık Enjeksiyonu (DI) tapınağında 'Singleton' ruhu ile 'Scoped' muhafızı arasındaki fark nedir?", 
    a: [
      "Aralarında hiçbir kudret farkı yoktur.", 
      "Singleton tüm uygulama ömrü boyunca sadece 1 kez yaratılır; Scoped ise tapınağa gelen her yeni HTTP isteğinde (Request) yeniden doğar.", 
      "Scoped her zaman daha az kaynak tüketir ve gizlidir.", 
      "Yalnızca statik (static) hanedanlıklara hizmet ederler."
    ], 
    correct: 1 
  },
  { 
    q: "12. Kadim 'var' büyü rünü kullanıldığında, bir nesnenin gerçek kimliği (tipi) ne zaman kesinleşir?", 
    a: [
      "Çalışma zamanında (Runtime) canavarlarla karşılaşınca.", 
      "Derleme zamanında (Compile-time), daha ilk değer atandığı anda kristal netliğinde kesinleşir.", 
      "Dinamik ve sürekli şekil değiştiren yapılar oluşturmak için.", 
      "Veri haritalama (Mapping) işlemi bittiğinde."
    ], 
    correct: 1 
  },
  { 
    q: "13. Garbage Collector (Çöp Toplayıcı) bir nesneyi yok etmeden hemen önce, nesnenin son arzusunu ve temizlik ayinini gerçekleştirdiği hangi metodu tetikler?", 
    a: ["Dispose()", "Finalizer / Destructor (~SınıfAdı)", "Main()", "Init()"], 
    correct: 1 
  },
  { 
    q: "14. Koleksiyon canavarlarından IEnumerable ve IQueryable orduları arasındaki taktiksel performans farkı nedir?", 
    a: [
      "İkisi de aynı miktarda kaynak tüketir.", 
      "IEnumerable tüm veriyi süzmeden belleğe (RAM) yığar; IQueryable ise filtreyi SQL diline çevirip düşmanı direkt uzak veritabanı kalesinde eler.", 
      "IQueryable ordusu daha yavaş hareket eder.", 
      "EF Core büyü kitabında asenkron asaları desteklemez."
    ], 
    correct: 1 
  },
  { 
    q: "15. 'Partial Class' mimarisinin yazılım klanlarındaki gerçek varoluş sebebi nedir?", 
    a: [
      "Yarım kalmış, eksik kod bloklarını temsil eder.", 
      "Devasa bir sınıf parşömenini birden fazla fiziksel dosyaya (.cs) bölerek, büyücülerin birbirinin kodunu ezmeden aynı anda çalışmasını sağlamak.", 
      "Sadece soyut yetenekler barındıran gizli bir odadır.", 
      "Verilerin dış dünyadan tamamen kapsüllenerek (Encapsulation) saklanmasıdır."
    ], 
    correct: 1 
  },
  { 
    q: "16. Mevcut bir sınıfa dışarıdan sihirli bir el uzatarak 'Extension Method' (Genişletme Büyüsü) eklemenin temel kuralı nedir?", 
    a: [
      "Metot mutlaka static bir sınıfın içinde, kendisi de static olmalı ve ilk parametresinin başında 'this' kelimesi yer almalıdır.", 
      "Sınıfın kalıtım bağlarını koparmak gerekir.", 
      "Metodun kesinlikle 'virtual' olarak işaretlenmesi gerekir.", 
      "Sadece struct yapılarında çalışacak şekilde sınırlandırılmalıdır."
    ], 
    correct: 0 
  },
  { 
    q: "17. Metotlara veri taşırken kullanılan 'ref' ve 'out' asalarının arasındaki en kritik sınır çizgisi nedir?", 
    a: [
      "İkisi de referans taşır fakat 'ref' asası daha az enerji harcar.", 
      "İkisi de adresi gönderir; ancak 'ref' kullanmak için değişkene önceden bir ilk değer verilmiş olmalı, 'out' için ise metodun içinde mutlaka bir değer atanmalıdır.", 
      "Out asası yalnızca sayısal (int) büyüleri kabul eder.", 
      "Asenkron akışlarda verilerin kaybolmasını engellerler."
    ], 
    correct: 1 
  },
  { 
    q: "18. C# 9.0 çağında doğan 'Record' yapısını klasik 'Class' yapısından ayıran ve onu kusursuz bir DTO (Veri Taşıyıcı) yapan özellik nedir?", 
    a: [
      "Boyutunun çok küçük olması.", 
      "Değer bazlı eşitlik (Value-based equality) sunması; yani iki farklı record nesnesinin içindeki veriler aynıysa, referanslarına bakmaksızın birbirine eşit (== true) sayılması.", 
      "Doğrudan işlemci önbelleğinde (L1 Cache) tutulması.", 
      "Interface yapılarının yerini tamamen alabilmesi."
    ], 
    correct: 1 
  },
  { 
    q: "19. Kutsal SOLID kitabının ikinci emri olan 'O' (Open/Closed Principle) mimarlara neyi buyurur?", 
    a: [
      "Veritabanı kapılarının ardına kadar açık kalmasını.", 
      "Bir yazılım varlığı gelişime ve yeni yeteneklere AÇIK, fakat mevcut temel kodların değiştirilmesine kesinlikle KAPALI olmalıdır.", 
      "Kod tabanının tamamen açık kaynaklı olmasını.", 
      "Her sınıfın sadece ve sadece tek bir silaha odaklanmasını."
    ], 
    correct: 1 
  },
  { 
    q: "20. Bir sınıfın yaşam döngüsünü başlatan Yapıcı Metot (Constructor) hakkında hangi efsane doğrudur?", 
    a: [
      "Geriye mutlaka 'void' tipinde bir enerji döndürmelidir.", 
      "Nesne dünyada ilk kez canlandırıldığında (new) sadece bir kez çalışır ve hiçbir dönüş tipi belirtilmez.", 
      "İstenildiği an kodun herhangi bir yerinden manuel olarak tekrar çağrılabilir.", 
      "Farklı parametrelerle asla aşırı yüklenemez (Overload)."
    ], 
    correct: 1 
  },
  { 
    q: "21. 'Abstract' (Soyut) olarak işaretlenmiş kadim bir sınıf ile ilgili hangisi DOĞRUDUR?", 
    a: [
      "'new' anahtar kelimesiyle doğrudan bir dünya kopyası (instance) oluşturulamaz, sadece miras alınabilir.", 
      "İçindeki tüm büyülerin gövdeleri boş kalmak zorundadır.", 
      "Yalnızca durağan (static) enerjiler barındırabilir.", 
      "Başka sınıflara miras (inheritance) verilmesi kesinlikle yasaktır."
    ], 
    correct: 0 
  },
  { 
    q: "22. Bir 'interface' (arayüz) sözleşmesinde yeteneklerin başına hiçbir erişim belirteci yazılmazsa, varsayılan (default) koruma kalkanı ne olur?", 
    a: ["private", "public", "internal", "protected"], 
    correct: 1 
  },
  { 
    q: "23. Entity Framework Core zindanında, 'Code First' ritüeliyle tasarlanan sınıfları gerçek veritabanı dünyasına basmak için sırasıyla hangi büyü komutları haykırılır?", 
    a: [
      "dotnet build -> dotnet run", 
      "Add-Migration -> Update-Database", 
      "Create-SQL -> Run-SQL", 
      "Update-DB -> Insert-Data"
    ], 
    correct: 1 
  },
  { 
    q: "24. ASP.NET Core mimarisinde, diyarlardan (Client) gelen ilk istek (Request) ordularını göğüsleyen ve onları işleyen uç kalelere ne ad verilir?", 
    a: ["Repository", "Controller", "Service", "Middleware"], 
    correct: 1 
  },
  { 
    q: "25. Tasarım desenlerinin (Design Patterns) en popüleri olan 'Singleton' tılsımı, projenin hangi stratejik bölgesinde kuşanılmalıdır?", 
    a: [
      "Her yeni oyuncu sisteme ayak bastığında yeni bir kopya oluşturmak için.", 
      "Tüm krallık boyunca tek bir örneğinin bulunması yeten (örn: Logger veya Merkezi Önbellek) ve bu tek kopyanın herkes tarafından ortaklaşa kullanılacağı durumlarda.", 
      "Geçici veritabanı bağlantılarını anlık açıp kapatırken.", 
      "Kullanıcı şifrelerini siber saldırılardan korurken."
    ], 
    correct: 1 
  }
];
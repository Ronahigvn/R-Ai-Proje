using Microsoft.AspNetCore.Mvc;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AnalyzerApi.Controllers
{
    [ApiController]
    [Route("analyze")]
    public class AnalyzeController : ControllerBase
    {
        public class RequestModel
        {
            public string? Action { get; set; }  
            public string? Code { get; set; }    
            public string? Topic { get; set; }   
            public string? Context { get; set; } 
        }

        //akademik mufredatt
        private static readonly Dictionary<int, (string Task, string[] Required, string[] Forbidden)> Syllabus = new()
        {
            { 1, ("C# Derleme Süreci Analizi: Bir konsol uygulaması iskeleti kurun. Kodun içine 'MSIL', 'CLR' ve 'JIT' kavramlarının derleme sürecindeki rollerini açıklayan profesyonel yorum satırları ekleyin. Ayrıca basit bir değişken tanımlayarak 'strongly-typed' yapısını gösterin.", 
                  new[] { "NamespaceDeclaration", "UsingDirective", "VariableDeclaration" }, 
                  new[] { "ClassDeclaration", "MethodDeclaration", "async", "await", "for", "while" }) },

            { 2, ("Bellek Yönetimi ve Tip Güvenliği Analizi: Bir 'int' değişkeni tanımlayın ve bunu bir 'object' tipine 'Boxing' yaparak aktarın. Ardından 'Unboxing' işlemini gerçekleştirin. Kodun yanına 'Stack' ve 'Heap' belleğinde o an neler olduğunu açıklayan yorum satırları ekleyin. Ayrıca bir 'const' sabit kullanarak değerini değiştirmeyi deneyip (yorum satırına alarak) neden hata aldığınızı belirtin.", 
                  new[] { "VariableDeclaration", "CastExpression" }, 
                  new[] { "MethodDeclaration", "ClassDeclaration", "async", "await", "ForStatement", "WhileStatement" }) },

            { 3, ("Operatör Önceliği ve Increment Analizi: İki adet 'int' değişkeni tanımlayın. Bir 'int' sonuç değişkeni oluşturun ve bu değişkene 'a++' (Post) ile '++b' (Pre) operatörlerini aynı satırda kullanarak matematiksel bir atama yapın. Kodun altına 'a' ve 'b' değişkenlerinin son değerlerini ve sonuç değişkeninin neden o değeri aldığını adım adım yorum satırıyla açıklayın. Ayrıca 'compound assignment' (+=, *=) kullanarak bir atama gerçekleştirin.", 
                  new[] { "VariableDeclaration", "BinaryExpression", "AssignmentExpression" }, 
                  new[] { "IfStatement", "SwitchStatement", "ClassDeclaration", "MethodDeclaration", "ForStatement", "WhileStatement" }) },

            { 4, (@"SENARYO: Bir Siber Güvenlik Duvarı (Firewall) simüle edin. Sistem, gelen 'Port' numarasına göre şu kararları vermelidir: 1. Port 80 veya 443 ise 'HTTP/HTTPS Trafiği - İzin Verildi', 2. Port 21, 22 veya 3389 ise 'Kritik Servis - Kimlik Doğrulama Gerekli', 3. Diğer tüm portlar için 'Bilinmeyen Trafik - Bloklandı'. 

                  ⚠️ İstenilenler: 
                  - Port kontrolü için 'O(1)' zaman karmaşıklığı sağlayan 'Switch-Case' yapısını kullanın (Nedenini yorum satırında 'Jump Table' kavramıyla açıklayın). 
                  - 'İzin Verildi' durumunu belirleyen mesajı atarken tek satırlık 'Ternary' operatörünü kullanın. 
                  - 'Nested if' (iç içe if) kullanarak, eğer port 22 ise ek bir 'SSH Protokolü Tespit Edildi' kontrolü yapın.
                  - Henüz döngüleri (for/while) kullanmayın, sadece tek bir port girişini analiz edin.", 
                  new[] { "SwitchStatement", "ConditionalExpression", "IfStatement" }, 
                  new[] { "ForStatement", "WhileStatement", "ClassDeclaration", "MethodDeclaration", "async" }) },

            { 5, (@"SENARYO: Bir 'Siber Atık Temizleyici' algoritması yazın. Elinizde 1'den 20'ye kadar sayılardan oluşan bir veri kümesi (Array) var. 

                ⚠️ İstenilenler:  
                 - Bir 'for' döngüsü kurarak bu veri kümesini tarayın. Eğer sayı 3'ün katıysa 'continue' ile atlayın, eğer sayı 17 ise 'break' ile döngüden tamamen çıkın.
                 - 'do-while' döngüsü kullanarak kullanıcıya en az bir kez 'Sistem Taraması Tamamlandı' mesajı basın.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, neden bir listeyi 'foreach' ile dönerken eleman silemediğimizi 'IEnumerator' ve 'ReadOnly' kavramlarıyla akademik olarak açıklayın.
                 - 'Sonsuz Döngü' riskini önlemek için sayaç kontrolünü nasıl sağladığınızı gösterin.", 
                 new[] { "ForStatement", "DoStatement", "ContinueStatement", "BreakStatement" }, 
                 new[] { "ClassDeclaration", "MethodDeclaration", "async", "await", "GenericName" }) },

            { 6, (@"SENARYO: Bir 'Siber Lojistik Dağıtım Motoru' tasarlayın. Sistem, kargo paketlerini ağırlıklarına ve önceliklerine göre işlemelidir.

                ⚠️ İstenilenler:  
                 - 'Method Overloading' kullanarak 'Hesapla' adında iki metot yazın: 
                     - Birincisi sadece 'int agirlik' alsın.
                     - İkincisi hem 'int agirlik' hem de 'string oncelik' alsın.
                 - 'params' keyword'ünü kullanarak sınırsız sayıda paket ağırlığı alıp toplam ağırlığı dönen bir 'ToplamAgirlik' metodu yazın.
                 - 'Recursive' (Özyinelemeli) bir metot yazarak, bir kargo konteynerinin içindeki alt kutu sayısını hesaplayın (Örn: kutuSayisi=5 ise 5+4+3+2+1 şeklinde toplasın).
                 - TEKNİK ANALİZ: Yorum satırında, 'ref' ve 'out' anahtar kelimelerinin bellek üzerindeki (Stack/Heap) etkisini ve farkını akademik olarak açıklayın.
                 - 'Named Parameters' kullanarak bir metodun parametrelerini sırasını değiştirerek çağırın.", 
                 new[] { "MethodDeclaration", "ParameterList", "params" }, 
                 new[] { "ClassDeclaration", "async", "await", "GenericName", "Entity" }) },

            { 7, (@"SENARYO: Bir 'Siber Görüntü Sensörü' verisi işleme motoru tasarlayın. Sistem, hem düzenli matrisleri (kamera pikselleri) hem de düzensiz veri bloklarını (sensör logları) analiz etmelidir.

                ⚠️ İstenilenler:  
                 - 3x3 boyutunda bir 'Multidimensional Array' (int[,]) tanımlayın ve içine rastgele değerler atayarak matrisin diyagonal (köşegen) toplamını hesaplayın.
                 - Bir 'Jagged Array' (int[][]) oluşturun. Bu dizinin ilk satırı 2, ikinci satırı 4, üçüncü satırı ise 3 elemanlı olsun. Her satırın ortalamasını ayrı ayrı ekrana basın.
                 - 'System.Array' sınıfının 'Sort()' ve 'Reverse()' metotlarını kullanarak, oluşturduğunuz tek boyutlu bir yardımcı diziyi önce küçükten büyüğe, sonra büyükten küçüğe sıralayın.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, 'int[,]' dizisinin bellekte neden tek bir blok (Contiguous) kapladığını ve bunun 'CPU Cache' açısından 'int[][]' yapısına göre avantajını akademik olarak açıklayın.
                 - Dizinin sınırlarını aşan bir erişim denemesi yapın (try-catch içinde) ve 'IndexOutOfRangeException' hatasını yakalayarak siber güvenlik uyarısı basın.", 
                 new[] { "ArrayType", "ArrayCreationExpression", "ElementAccessExpression", "TryStatement" }, 
                 new[] { "ClassDeclaration", "async", "await", "GenericName", "Entity" }) },

            { 8, (@"SENARYO: Bir 'Siber Kimlik Doğrulama ve Yetki Dağıtım Merkezi' tasarlayın. Sistem, milyonlarca kullanıcının ID'sini saniyeler içinde sorgulamalı ve yetki seviyelerini belirlemelidir.

                ⚠️ İstenilenler:  
                 - 'Dictionary<int, string>' kullanarak bir kullanıcı tablosu oluşturun (Key: UserID, Value: Role). En az 3 kullanıcı ekleyin ve bir ID ile rolü 'O(1)' karmaşıklığında sorgulayıp ekrana basın.
                 - 'HashSet<string>' kullanarak bir 'Yasaklı IP Adresleri' listesi oluşturun. Aynı IP adresini iki kez eklemeyi deneyin ve HashSet'in benzersizlik (uniqueness) özelliğini ispatlayın.
                 - 'Stack<string>' kullanarak bir 'Geri Al (Undo)' mekanizması simüle edin. Kullanıcının yaptığı son 3 işlemi stack'e ekleyin ve 'Pop()' metoduyla en son işlemi geri alıp ekrana basın.
                 - 'Queue<string>' kullanarak bir 'İşlem Kuyruğu' oluşturun. 'First-In-First-Out (FIFO)' mantığına göre bir işlem ekleyin ve kuyruğun başındaki elemanı 'Dequeue()' ile işleyin.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, Dictionary'nin neden List<T>'ye göre arama işlemlerinde 'O(1)' sabit zamanlı çalıştığını 'Hashing' ve 'Buckets' kavramlarıyla akademik olarak açıklayın.", 
                 new[] { "GenericName", "InvocationExpression" }, 
                 new[] { "ClassDeclaration", "async", "await", "Entity", "DbContext" }) },

            { 9, (@"SENARYO: Bir 'Siber Saldırı Log Arşivleyici' motoru tasarlayın. Sistem, saniyede binlerce log satırını birleştirip tek bir rapor dosyasına dönüştürmelidir.

                ⚠️ İstenilenler:  
                 - Bir 'for' döngüsü kurarak 100 adet log satırı oluşturun (Örn: 'Log ID: 1 - Erişim Engellendi'). Bu satırları birleştirmek için 'StringBuilder' sınıfını kullanın ve '.Append()' ile '.AppendLine()' metotlarını uygulayın.
                 - 'String Interpolation' ($) kullanarak log metninin içine o anki tarih (DateTime.Now) ve bir hata kodu (ErrorCode) değişkenini dinamik olarak yerleştirin.
                 - '.ToString()' metodunu kullanarak StringBuilder nesnesini nihai rapor metnine dönüştürün.
                 - 'string.IsNullOrWhiteSpace()' veya 'string.IsNullOrEmpty()' metotlarını kullanarak kullanıcıdan gelen bir log girişinin geçerliliğini denetleyin.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, 10.000 satırlık bir birleştirme işleminde '+' operatörü yerine neden 'StringBuilder' kullanmamız gerektiğini 'Heap Allocation', 'Immutability' ve 'Garbage Collector' kavramlarıyla akademik olarak açıklayın.", 
                 new[] { "ObjectCreationExpression", "InvocationExpression", "InterpolatedStringExpression" }, 
                 new[] { "ClassDeclaration", "async", "await", "GenericName", "Entity", "DbContext" }) },

            { 10, (@"SENARYO: Bir 'Siber Banka Hesap Yönetimi' sistemi tasarlayın. Sistem, müşteri bakiyesini dış müdahalelerden korumalı ve bankanın toplam işlem sayısını merkezi olarak takip etmelidir.

                ⚠️ İstenilenler: 
                 - 'BankaHesabı' adında bir 'Class' oluşturun. 
                 - 'private' bir bakiye değişkeni tanımlayın ve buna sadece 'public' olan 'Yatır' ve 'Çek' metotları üzerinden (Encapsulation) erişilmesini sağlayın. (Negatif değer yatırılamamalı!)
                 - 'static' bir 'ToplamIslemSayisi' değişkeni tanımlayın. Her yeni hesap açıldığında veya işlem yapıldığında bu sayaç 1 artmalıdır. 
                 - 'static' bir metot yazarak bankadaki toplam işlem sayısını ekrana basın (ClassAdi.MetotAdi şeklinde çağırın).
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, 'static' üyelerin neden 'new' anahtar kelimesine ihtiyaç duymadan çalıştığını ve bellekteki (High Frequency Heap/Static Area) ömrünü akademik olarak açıklayın.
                 - Bir 'Destructor' (~BankaHesabı) ekleyerek nesne yok edildiğinde 'Hesap Bellekten Temizlendi' mesajı (Console.WriteLine) yazdırın.", 
                 new[] { "ClassDeclaration", "PropertyDeclaration", "FieldDeclaration", "MethodDeclaration", "DestructorDeclaration" }, 
                 new[] { "async", "await", "GenericName", "Entity", "DbContext" }) },

            { 11, (@"SENARYO: Bir 'Siber Savunma Ordusu' yönetim sistemi tasarlayın. Sistemde farklı tipte robotik birimler olmalı ve her birim 'Saldır' komutuna kendine has bir tepki vermelidir.

                ⚠️ İstenilenler: 
                 - 'SiberBirim' adında bir 'Base Class' oluşturun. İçinde 'virtual' olarak işaretlenmiş bir 'Saldır()' metodu olsun (Default mesaj: 'Standart Saldırı Yapıldı').
                 - 'SiberBirim' sınıfından türeyen (Inheritance) iki alt sınıf oluşturun: 'YazılımVirüsü' ve 'DonanımBotu'.
                 - 'YazılımVirüsü' sınıfında 'Saldır()' metodunu 'override' ederek 'Veritabanı Şifrelendi!' mesajı yazdırın.
                 - 'DonanımBotu' sınıfında 'Saldır()' metodunu 'override' ederek 'Fiziksel Devreler Yakıldı!' mesajı yazdırın.
                 - Ana programda bir 'List<SiberBirim>' oluşturun, içine her iki birimden de ekleyin ve bir 'foreach' döngüsüyle hepsine 'Saldır()' emri verin (Polymorphism ispatı).
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, C#'ta neden çoklu sınıf kalıtımına (Multiple Inheritance) izin verilmediğini 'Diamond Problem' kavramı üzerinden akademik olarak açıklayın.", 
                 new[] { "ClassDeclaration", "BaseList", "MethodDeclaration", "OverrideKeyword", "VirtualKeyword" }, 
                 new[] { "async", "await", "GenericName", "Entity", "DbContext" }) },

            { 12, (@"SENARYO: Bir 'Siber Uzay İstasyonu' yönetim sistemi tasarlayın. İstasyon, farklı modüllerden oluşur ve her modülün belirli standartlara uyması gerekir.

                ⚠️ İstenilenler: 
                 - 'UzayModulu' adında bir 'abstract class' oluşturun. İçinde 'SeriNo' (property) ve 'EnerjiTuketimi()' adında 'abstract' bir metot olsun.
                 - 'IGuvenlikProtokolu' adında bir 'interface' tanımlayın. İçinde 'Sifrele()' ve 'YetkiKontrol()' metot imzaları olsun.
                 - 'LaboratuvarModulu' adında bir sınıf oluşturun. Bu sınıf 'UzayModulu'ndan türetilmeli VE 'IGuvenlikProtokolu'nu implemente etmelidir.
                 - 'KilitliVeriMerkezi' adında bir 'sealed class' oluşturun. Bu sınıftan kalıtım alınmasını engelleyin (Güvenlik gereği).
                 - 'Partial class' kullanarak 'İstasyonRaporu' sınıfını ikiye bölün: Bir dosyada (veya blokta) 'SistemLoglari', diğerinde 'HataLoglari' tutulsun.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Interface'lerin neden 'Multiple Inheritance' (Çoklu Kalıtım) sorununa yol açmadan bir sınıfa birden fazla yetenek kazandırabildiğini akademik olarak açıklayın.", 
                 new[] { "InterfaceDeclaration", "AbstractKeyword", "SealedKeyword", "PartialKeyword", "BaseList" }, 
                 new[] { "async", "await", "Entity", "DbContext" }) },

            { 13, (@"SENARYO: Bir 'Siber İstihbarat Birimi' için saha personeli ve kripto anahtar yönetim sistemi tasarlayın. Verilerin sızmaması ve hızlı işlenmesi önceliğimizdir.

                 ⚠️ İstenilenler:  
                  - 'AgentRecord' adında bir 'record' oluşturun. İçinde 'Codename' ve 'ClearanceLevel' (init-only) özellikleri olsun. İki farklı agent nesnesi oluşturup aynı isimleri vererek '==' operatörüyle değer bazlı eşitliği ispatlayın.
                  - 'CryptoKey' adında bir 'struct' tanımlayın. Küçük bir veri olduğu için Stack'te tutulmasını sağlayın (int KeyID, double Frequency). Unutmayın, structlar kalıtım alamaz!
                  - 'AccessLevel' adında bir 'enum' oluşturun (GUEST, AGENT, ADMIN, DIRECTOR). AgentRecord içindeki seviyeyi bu enum üzerinden yönetin.
                  - 'BaseSecurity' adında bir sınıf oluşturun. İçinde 'protected' bir 'EncryptionKey' değişkeni olsun. Bu değişkene sadece miras alan 'FieldAgent' sınıfından erişebilin.
                  - 'Internal' erişim belirleyicisini kullanarak bir 'AssemblyOnly' sınıfı oluşturun ve bu sınıfın sadece proje içinden erişilebilir olduğunu yorum satırında açıklayın.
                  - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Record'ların neden 'immutable' (değiştirilemez) tasarlanması gerektiğini ve siber güvenlikte 'Data Transfer Object (DTO)' olarak neden tercih edildiklerini akademik olarak açıklayın.", 
                  new[] { "RecordDeclaration", "StructDeclaration", "EnumDeclaration", "InitKeyword" }, 
                  new[] { "async", "await", "Entity", "DbContext" }) },

            { 14, (@"SENARYO: Bir 'Siber Nükleer Santral' soğutma sistemi kontrolörü tasarlayın. Sistem, sensörlerden gelen verileri işlemeli ve kritik bir hata oluştuğunda sistemi güvenli bir şekilde kapatmalıdır.

                  ⚠️ İstenilenler: 
                   - 'CoreMeltdownException' adında, 'System.Exception' sınıfından türeyen (Inheritance) bir 'Custom Exception' sınıfı oluşturun.
                   - 'SensorInput' adında bir değişken tanımlayın. Eğer bu değer negatif gelirse (Geçersiz veri), 'CoreMeltdownException' fırlatın (throw).
                   - 'Try-Catch-Finally' bloğu kurun:
                     - 'Catch' bloğunda hatayı yakalayın ve orijinal 'Stack Trace' bilgisini bozmadan (throw;) üst katmana fırlatın.
                     - 'Finally' bloğu içerisinde 'Soğutma Valfleri Kapatıldı' mesajı basın (Kaynağı serbest bırakma simülasyonu).
                   - 'DivideByZeroException' gibi spesifik bir hata tipini daha yakalayan ikinci bir 'catch' bloğu ekleyerek 'Multi-Catch' yapısını gösterin.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'throw;' ile 'throw ex;' arasındaki farkın siber adli bilişim (Forensics) ve hata ayıklama (Debugging) süreçlerindeki kritik önemini akademik olarak açıklayın.", 
                  new[] { "TryStatement", "CatchClause", "FinallyClause", "ThrowStatement", "BaseList" }, 
                  new[] { "async", "await", "Entity", "DbContext" }) },

            { 15, (@"SENARYO: Bir 'Siber Olay Kayıt Sistemi' tasarlayın. Sistem, dijital delilleri (Incident nesneleri) önce JSON formatına çevirmeli (Serialization), ardından bu veriyi şifreli bir '.txt' dosyasına kalıcı olarak kaydetmelidir.

                 ⚠️ İstenilenler: 
                  - 'Incident' adında bir sınıf oluşturun (Properties: int Id, string Description, DateTime Time).
                  - 'System.Text.Json' kütüphanesini kullanarak bu nesneyi 'JSON' metnine dönüştürün (Serialization).
                  - 'StreamWriter' sınıfını kullanarak bu JSON metnini 'log.txt' dosyasına yazın. 
                  - KRİTİK: 'StreamWriter' nesnesini mutlaka 'using' bloğu içerisinde tanımlayarak 'IDisposable' prensibine uyun.
                  - Dosyayı tekrar 'StreamReader' ile okuyup ekrana basın ve okunan metni geri nesneye çevirin (Deserialization).
                  - TEKNİK ANALİZ (Kritik): Yorum satırında, 'using' bloğu kullanılmadığında oluşabilecek 'Memory Leak' (Bellek Sızıntısı) ve 'File Lock' (Dosya Kilidi) sorunlarını akademik olarak açıklayın.", 
                  new[] { "UsingStatement", "InvocationExpression" }, 
                  new[] { "async", "await", "Entity", "DbContext" }) },

            { 16, (@"SENARYO: Bir 'Merkezi Akıllı Ev Kontrol Ünitesi' tasarlayın. Sistem, eve eklenen farklı tipteki cihazları (Lamba, Klima, KapıKilidi) tek bir merkezden yönetmeli ve saklamalıdır.

                  ⚠️ İstenilenler:  
                  - 'AkıllıCihaz' adında bir 'abstract class' oluşturun (Properties: int Id, string Marka).
                  - 'CihazDeposu<T>' adında bir 'Generic Class' oluşturun. 
                  - KRİTİK KISITLAMA: Bu generic sınıfa 'where T : AkıllıCihaz' kısıtlaması (Constraint) ekleyerek, sadece akıllı cihazların bu depoya eklenmesini garantileyin.
                  - 'CihazDeposu' içinde 'T' tipinde bir liste (List<T>) tutun ve 'Ekle(T cihaz)' ile 'Getir(int id)' metotlarını yazın.
                  - 'Lamba' ve 'Klima' sınıflarını 'AkıllıCihaz'dan türetin ve bu cihazları Generic depoya ekleyip tip güvenli (Type Safe) şekilde geri çağırın.
                  - TEKNİK ANALİZ (Kritik): Yorum satırında, 'where T : class' ile 'where T : struct' kısıtlamaları arasındaki farkı ve bu kısıtlamaların 'Null Check' (Null kontrolü) süreçlerindeki etkisini akademik olarak açıklayın.", 
                   new[] { "GenericName", "TypeParameterConstraintClause", "ClassDeclaration", "BaseList" }, 
                   new[] { "async", "Entity", "DbContext", "Middleware" }) },

            { 17, (@"SENARYO: Bir 'Akıllı Banka Hesap Takip Sistemi' tasarlayın. Sistem, hesapta kritik bir hareket (para çekme/yatırma) olduğunda otomatik olarak birden fazla bildirim kanalını (SMS, E-Posta) tetiklemelidir.

                  ⚠️ İstenilenler: 
                  - 'HesapHareketHandler' adında bir 'delegate' tanımlayın (void dönen, string mesaj alan).
                  - 'BankaHesabı' sınıfı içinde bu delegeyi kullanan bir 'OnKritikHareket' isminde 'event' tanımlayın.
                  - 'ParaCek(decimal miktar)' metodu yazın. Eğer miktar 5000 TL üzerindeyse 'OnKritikHareket' event'ini tetikleyin (Invoke).
                  - 'Action<string>' generic delegesini kullanarak 'LogKaydiOlustur' adında bir metot referansı tanımlayın ve konsola log basın.
                  - 'Func<decimal, bool>' generic delegesini kullanarak bir bakiyenin 'LimitAsimiKontrolu' yapmasını sağlayın (Geriye bool dönsün).
                  - TEKNİK ANALİZ (Kritik): Yorum satırında, 'event' anahtar kelimesini kullanmadığımızda (sadece public delegate kullandığımızda) oluşabilecek güvenlik riskini (Dışarıdan Invoke/Sıfırlama sorunu) akademik olarak açıklayın.", 
                    new[] { "DelegateDeclaration", "EventDeclaration", "InvocationExpression" }, 
                    new[] { "async", "Entity", "DbContext", "Middleware" }) },

            { 18, (@"SENARYO: Bir 'Dijital Kütüphane Arşiv Sistemi' tasarlayın. Sistem, binlerce kitap arasından belirli kriterlere uyanları milisaniyeler içinde bulup raporlamalıdır.

                  ⚠️ İstenilenler:  
                  - 'Kitap' adında bir sınıf oluşturun (Properties: int Id, string Ad, string Yazar, decimal Fiyat, int YayinYili).
                  - Bir 'List<Kitap>' oluşturun ve içine en az 5 farklı kitap verisi ekleyin.
                  - 'Lambda Expression' (=>) kullanarak şu sorguları 'Method Syntax' ile gerçekleştirin:
                      - Fiyatı 100 TL'den büyük olan kitapları filtreleyin (.Where).
                      - Kitapları yayın yılına göre yeniden eskiye sıralayın (.OrderByDescending).
                      - Sadece kitap isimlerini içeren yeni bir liste oluşturun (.Select).
                  - 'Sum' veya 'Average' operatörlerini kullanarak kütüphanedeki tüm kitapların toplam maliyetini hesaplayın.
                  - 'Deferred Execution' ispatı: Bir sorgu yazın (var sorgu = ...), sorgu yazıldıktan SONRA listeye yeni bir kitap ekleyin ve ardından sorguyu '.ToList()' ile çalıştırıp yeni eklenen kitabın listede olup olmadığını kontrol edin.
                  - TEKNİK ANALİZ (Kritik): Yorum satırında, 'IQueryable' ile 'IEnumerable' arasındaki farkı 'SQL Translation' (SQL'e çevrilme) ve 'Performance' (Performans) açısından akademik olarak açıklayın.", 
                   new[] { "LambdaExpression", "InvocationExpression", "VariableDeclaration" }, 
                   new[] { "async", "Entity", "DbContext", "Middleware" }) },

            { 19, (@"SENARYO: Bir 'Uluslararası Havalimanı Uçuş Bilgi Sistemi' tasarlayın. Sistem, aynı anda hem uzak bir API'den uçuş verilerini çekmeli (I/O) hem de bu verileri arka planda analiz etmelidir (CPU).

                  ⚠️ İstenilenler:  
                   - 'UcusVerileriniGetirAsync()' adında bir 'async' metot yazın. İçinde 'Task.Delay(2000)' kullanarak bir ağ isteğini simüle edin ve geriye 'Task<string>' (Uçuş Listesi) döndürün.
                   - 'VeriAnalizEt(string veri)' adında bir metot yazın. Bu metodu 'Task.Run()' ile çağırarak işlemciyi yoran bir analiz işlemini (CPU-bound) farklı bir thread'de simüle edin.
                   - 'await' anahtar kelimesini kullanarak ağdan gelen verinin tamamlanmasını bekleyin, ancak bu sırada 'Main Thread'in kilitlenmediğini kanıtlayan bir 'Sistem Çalışıyor...' mesajı basın.
                   - 'Task.WhenAll' kullanarak birden fazla asenkron görevi (Örn: Hava Durumu ve Uçuş Verisi) aynı anda başlatıp hepsinin bitmesini bekleyin.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Task.Run()' kullanımının neden her zaman iyi bir fikir olmadığını ve 'I/O-bound' işlemlerde neden sadece 'async/await' (Thread-less asynchrony) tercih edilmesi gerektiğini akademik olarak açıklayın.", 
                    new[] { "AwaitExpression", "AsyncModifier", "InvocationExpression" }, 
                    new[] { "Entity", "DbContext", "Middleware", "ControllerBase" }) },

            { 20, (@"SENARYO: Bir 'Siber Kuantum Kripto Analizörü' tasarlayın. Sistem, devasa veri bloklarını paralel olarak işlemeli, kendi içindeki sınıfları Reflection ile denetlemeli ve bellek güvenliğini sağlamalıdır.

                  ⚠️ İstenilenler: 
                   - 'Thread' sınıfını kullanarak iki farklı iş parçacığı (Thread) oluşturun. Her iki thread de aynı 'PaylasilanKasa' değişkenini artırmaya çalışsın. 
                   - KRİTİK: 'lock' anahtar kelimesini kullanarak 'Race Condition' (Veri Yarışması) hatasını engelleyin ve thread güvenliğini sağlayın.
                   - 'Reflection' kullanarak 'SifrelemeMotoru' adındaki bir sınıfın içindeki 'private' metotların isimlerini ve parametrelerini çalışma zamanında (Runtime) ekrana yazdırın.
                   - 'SecureString' (veya readonly char[]) kullanarak hassas verilerin bellekte düz metin olarak tutulmasını engelleyen bir yapı kurun.
                   - 'Obfuscation' (Kod Karartma) kavramının neden Reflection'ı zorlaştırdığını yorum satırında açıklayın.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Reflection' kullanımının performans maliyetini (Late Binding) ve 'Thread-Safe' olmayan bir kodun neden siber güvenlik açığı (Race Condition Exploit) yaratabileceğini akademik olarak açıklayın.", 
                    new[] { "Thread", "LockStatement", "GetType" }, 
                    new[] { "async", "Entity", "DbContext", "ControllerBase" }) },

            { 21, (@"SENARYO: Bir 'Şehir Hastanesi Randevu Kayıt Sistemi' tasarlayın. Sistem, doktor randevularını SQL veritabanına kaydetmeli ve doktor bazlı sorgulama yapabilmelidir.

                ⚠️ İstenilenler:  
                 - 'SqlConnection' kullanarak veritabanına bağlantı açın (Bağlantı cümlesini simüle edin).
                 - 'SqlCommand' nesnesi ile bir 'INSERT' sorgusu hazırlayın. 
                 - KRİTİK GÜVENLİK: Sorgu içinde asla string birleştirme (+) yapmayın! 'SqlParameter' kullanarak 'SQL Injection' saldırılarını engelleyin.
                 - 'SqlDataReader' kullanarak bir 'SELECT' sorgusu çalıştırın ve gelen verileri 'while(reader.Read())' döngüsüyle ekrana basın.
                 - 'using' bloğu kullanarak bağlantının (Connection) işlem bittiğinde otomatik kapanmasını (Dispose) sağlayın.
                 - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Disconnected Architecture' (DataSet/DataAdapter) ile 'Connected Architecture' (DataReader) arasındaki performans farkını ve 'SQL Injection'ın nasıl çalıştığını akademik olarak açıklayın.", 
                 new[] { "SqlConnection", "SqlCommand", "SqlParameter", "SqlDataReader", "UsingStatement" }, 
                 new[] { "Entity", "DbContext", "async", "await" }) },

            { 22, (@"SENARYO: Bir 'Global E-Ticaret Stok Takip Sistemi' tasarlayın. Sistem, ürünleri ve kategorileri veritabanında ilişkisel olarak tutmalı ve verimli bir şekilde sorgulamalıdır.

                  ⚠️ İstenilenler: 
                   - 'Urun' (Id, Ad, Fiyat) ve 'Kategori' (Id, Ad) adında iki 'Entity' sınıfı oluşturun. Aralarında '1-N' (Bir kategorinin birçok ürünü olur) ilişkisi kurun.
                   - 'E TicaretDbContext' adında, 'DbContext' sınıfından türeyen bir sınıf yazın ve 'DbSet<Urun>' ile 'DbSet<Kategori>' tanımlarını yapın.
                   - 'OnConfiguring' metodunu ezerek (override) bir SQL Server bağlantı cümlesi (ConnectionString) simüle edin.
                   - EF Core kullanarak bir ürünü veritabanına ekleyin (.Add) ve 'SaveChanges()' metoduyla işlemi fiziksel veritabanına mühürleyin.
                   - 'Eager Loading' (.Include) kullanarak, bir kategoriyi ve o kategoriye ait tüm ürünleri tek bir sorguda (Join) çekin.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Code First' yaklaşımının avantajlarını ve 'Tracking' (Takip) mekanizmasının performansa etkisini akademik olarak açıklayın.", 
                  new[] { "ClassDeclaration", "BaseList", "PropertyDeclaration", "InvocationExpression" }, 
                  new[] { "SqlConnection", "SqlCommand", "SqlDataReader" }) },

            { 23, (@"SENARYO: Bir 'Global Hava Durumu ve Afet Uyarı API'si' tasarlayın. Sistem, gelen her isteği loglamalı, yetkisiz erişimleri engellemeli ve hava durumu verilerini JSON formatında dönmelidir.

                  ⚠️ İstenilenler:
                   - 'HavaDurumuController' adında, 'ControllerBase' sınıfından türeyen bir API Controller oluşturun.
                   - '[HttpGet]' niteliği (Attribute) kullanarak, şehir ismine göre hava durumu dönen bir 'GetHavaDurumu(string sehir)' metodu yazın.
                   - 'Custom Middleware' (Ara Yazılım) kavramını simüle edin: Gelen her HTTP isteğinin 'Path' (Yol) bilgisini konsola yazdıran bir 'RequestLoggingMiddleware' tasarlayın.
                   - 'Dependency Injection' (DI) kullanarak, bir 'IHavaServisi' arayüzünü (Interface) Controller'ın constructor'ında (yapıcı metodunda) talep edin.
                   - 'IActionResult' kullanarak, şehir bulunamazsa '404 Not Found', bulunursa '200 OK' ile birlikte bir 'WeatherRecord' nesnesi dönün.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Middleware Pipeline' (Ara Yazılım Hattı) mantığını ve 'app.Use()' ile 'app.Run()' arasındaki farkı (Kısa Devre - Short Circuit) akademik olarak açıklayın.", 
                   new[] { "ClassDeclaration", "BaseList", "Attribute", "MethodDeclaration", "ConstructorDeclaration" }, 
                   new[] { "SqlConnection", "SqlCommand", "SqlDataReader", "DbSet" }) },

            { 24, (@"SENARYO: Bir 'Küresel Ödeme Sistemi (GlobalPay)' tasarlayın. Sistem farklı ödeme yöntemlerini (Kredi Kartı, PayPal) desteklemeli ve her yeni yöntem eklendiğinde mevcut kod değiştirilmemelidir.

                  ⚠️ İstenilenler: 
                   - 'Open/Closed Principle' (OCP) uyarınca, 'IOdemeYontemi' arayüzünü oluşturun. 'KrediKartiOdeme' ve 'PaypalOdeme' sınıflarını bu arayüzden türetin.
                   - 'Dependency Inversion' (DIP) uygulayarak, 'OdemeMotoru' sınıfının somut sınıflara (KrediKartiOdeme) değil, arayüze (IOdemeYontemi) bağımlı olmasını sağlayın.
                   - 'Factory Pattern' kullanarak, gelen talebe göre doğru ödeme nesnesini üreten bir 'OdemeFactory' tasarlayın.
                   - 'xUnit' veya 'NUnit' kütüphanesini simüle ederek, 'OdemeMotoru' sınıfı için bir 'Unit Test' metodu yazın. ([Fact] veya [Test] attribute'u kullanın).
                   - 'Mocking' kavramını yorum satırında açıklayarak, test sırasında neden gerçek bir banka API'sine istek atmadığımızı belirtin.
                   - TEKNİK ANALİZ (Kritik): Yorum satırında, 'Liskov Substitution' (LSP) prensibinin ihlal edildiği bir senaryoyu (Örn: Kare-Dikdörtgen problemi veya uçamayan kuş) akademik olarak açıklayın.", 
                   new[] { "InterfaceDeclaration", "ClassDeclaration", "ConstructorDeclaration", "Attribute", "MethodDeclaration" }, 
                    new[] { "SqlConnection", "SqlCommand", "DbSet" }) }
        };

        [HttpPost]
        public async Task<IActionResult> Process([FromBody] RequestModel req)
        {
            if (string.IsNullOrEmpty(req.Topic)) return BadRequest("Konu seçilmedi.");

            int level = GetLevelFromTopic(req.Topic);

            if (req.Action == "GET_TASK")
            {
                var taskInfo = Syllabus.ContainsKey(level) ? Syllabus[level] : Syllabus[1];
                return Ok(new { 
                    result = $"--- 🎓 AKADEMİK ÖDEV (SEVİYE {level}) ---\n\n{taskInfo.Task}\n\n⚠️ KISITLAMA: Sadece bu konu ve öncesindeki teknikleri kullanabilirsiniz!" 
                });
            }

            if (string.IsNullOrEmpty(req.Code)) return Ok(new { result = "Analiz için kod gönderilmedi." });

            var tree = CSharpSyntaxTree.ParseText(req.Code);
            var root = tree.GetRoot();
            var diagnostics = tree.GetDiagnostics().Where(d => d.Severity == DiagnosticSeverity.Error);

            int score = 100;
            var feedbacks = new List<string>();

            if (diagnostics.Any())
            {
                score -= 40;
                feedbacks.Add("❌ Kodda derleme hataları var! Önce bunları düzeltmelisin.");
            }

            var currentTask = Syllabus.ContainsKey(level) ? Syllabus[level] : Syllabus[1];

            foreach (var forbidden in currentTask.Forbidden)
            {
                if (req.Code.Contains(forbidden))
                {
                    score -= 20;
                    feedbacks.Add($"⚠️ KAPSAM DIŞI: {forbidden} kullanımı yasak!");
                }
            }

            foreach (var reqItem in currentTask.Required)
            {
                bool isFoundItem = root.DescendantNodes().Any(n => n.Kind().ToString().Contains(reqItem)) || req.Code.Contains(reqItem);
                if (!isFoundItem)
                {
                    score -= 15;
                    feedbacks.Add($"❌ EKSİK TEKNİK: Bu ödevde '{reqItem}' yapısını kullanman zorunluydu.");
                }
            }

            if (req.Code.Length < 50) score -= 10;
            if (!req.Code.Contains("//")) score -= 5;

            string aiComment = await GenerateAiMentorFeedback(req.Topic, feedbacks, score, req.Context ?? "");

            string status = score >= 70 ? "✅ BAŞARILI" : "❌ TEKRAR DENE";

            return Ok(new
            {
                result = $"📊 AKADEMİK RAPOR ({status})\nSkor: {Math.Max(0, score)}/100",
                feedback = feedbacks,
                finalScore = score,
                aiMentor = aiComment 
            });
        }

        private int GetLevelFromTopic(string topic)
        {
            if (string.IsNullOrEmpty(topic)) return 1;
            string t = topic.ToLower();

            if (t.Contains("nedir") || t.Contains("derleme")) return 1;
            if (t.Contains("boxing") || t.Contains("değişkenler")) return 2;
            if (t.Contains("operatörler")) return 3;
            if (t.Contains("kontrol yapıları")) return 4;
            if (t.Contains("döngüler")) return 5;
            if (t.Contains("metotlar")) return 6;
            if (t.Contains("diziler")) return 7;
            if (t.Contains("koleksiyonlar")) return 8;
            if (t.Contains("string") || t.Contains("builder")) return 9;
            if (t.Contains("kapsülleme") || t.Contains("static")) return 10;
            if (t.Contains("kalıtım") || t.Contains("polymorphism")) return 11;
            if (t.Contains("soyutlama") || t.Contains("interface")) return 12;
            if (t.Contains("erişim") || t.Contains("enum") || t.Contains("record")) return 13;
            if (t.Contains("handling") || t.Contains("exception")) return 14;
            if (t.Contains("dosya") || t.Contains("io")) return 15;
            if (t.Contains("generic")) return 16;
            if (t.Contains("delegate") || t.Contains("event")) return 17;
            if (t.Contains("lambda") || t.Contains("linq")) return 18;
            if (t.Contains("asenkron") || t.Contains("async")) return 19;
            if (t.Contains("thread") || t.Contains("reflection")) return 20;
            if (t.Contains("ado.net") || t.Contains("sql")) return 21;
            if (t.Contains("entity") || t.Contains("orm")) return 22;
            if (t.Contains("api") || t.Contains("middleware")) return 23;
            if (t.Contains("solid") || t.Contains("patterns")) return 24;

            return 1;
        }

        private async Task<string> GenerateAiMentorFeedback(string topic, List<string> errors, int score, string context)
        {
            await Task.Yield();
            if (score == 100) return "Siber mimarin kusursuz mühendis! Bir sonraki protokole hazırsın.";
            string feedback = $"Sistem Analizi: {topic} protokolünde teknik boşluklar var. ";
            if (!string.IsNullOrEmpty(context) && context.Contains(topic)) feedback += "Geçmişteki hataların burada da tekrarlanıyor. ";
            return feedback + "Önerim: Teknikleri doğru uygula ve kodu optimize et.";
        }
    }
}
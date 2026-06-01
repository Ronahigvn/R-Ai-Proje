export const pro_kurs_verileri = [
  {
    title: "1. .NET MİMARİSİ VE TEMEL SENTAKS",
    topics: [
      {
        name: "C# Nedir, CLR ve Derleme Süreci",
        theory: "C#, nesne yönelimli ve tip güvenli bir dildir. .NET Framework/.NET Core üzerinde koşar. Yazdığınız kod doğrudan makine diline çevrilmez; önce MSIL (Ara Dil) koduna derlenir. Program çalıştırıldığında .NET Runtime (CLR - Common Language Runtime) içindeki JIT (Just-In-Time) derleyicisi bu IL kodunu işletim sisteminin anlayacağı makine diline çevirir. Bir C# programı 'using' direktifleriyle başlayan 'Namespace' (isim uzayı) içinde yapılandırılır ve 'Main' metodu ile yürütülmeye başlanır.",
        interviewQuestion: {
          q: "CLR (Common Language Runtime) nedir ve yazılım mühendisliğindeki rolü nedir?",
          a: "CLR, .NET uygulamalarının çalışma zamanı ortamıdır. Bellek yönetimi (Garbage Collection), tip güvenliği, istisna yönetimi (Exception Handling) ve thread yönetiminden sorumludur. Kodu 'Unmanaged' (yönetilmeyen) dillerden ayıran en büyük özelliktir."
        },
        examples: [
          { label: "Temel Program Anatomisi", code: "using System;\n\nnamespace CoreApp {\n  class Program {\n    static void Main(string[] args) {\n      Console.WriteLine(\"Sistem Başlatıldı.\");\n    }\n  }\n}" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    Console.WriteLine("C# ve .NET Core Mimarisine Hoş Geldin!");\n  }\n}`,
        quiz: [
          { q: "C# kodu derlendiğinde ilk aşamada hangi dile dönüştürülür?", a: ["Makine Dili", "Assembly", "MSIL (Intermediate Language)", "C++"], correct: 2, study: "Derleme Süreci" },
          { q: "Programın işletim sistemi üzerinde koşmasını ve bellek yönetimini sağlayan motor hangisidir?", a: ["IDE", "CLR", "JDK", "V8"], correct: 1, study: ".NET Runtime" },
          { q: "Konsol uygulamasının ilk giriş noktası olan metot hangisidir?", a: ["Start", "Init", "Run", "Main"], correct: 3, study: "Program Yapısı" },
          { q: "Farklı sınıfları ve yapıları gruplayarak çakışmaları (conflict) önleyen yapı nedir?", a: ["Class", "Namespace", "Assembly", "Module"], correct: 1, study: "Namespace Kavramı" },
          { q: "Kod yazmak için kullanılan Visual Studio veya VS Code gibi programlara genel olarak ne ad verilir?", a: ["Compiler", "IDE", "Runtime", "Framework"], correct: 1, study: "IDE Kurulumu" }
        ]
      },
      {
        name: "Değişkenler, Value/Reference Tipler ve Boxing",
        theory: "Değişkenler (Variables) verileri tutan bellek alanlarıdır. C#'ta tipler ikiye ayrılır: Value Types (Değer Tipleri: int, double, bool, char) doğrudan Stack belleğinde tutulur. Reference Types (Referans Tipleri: string, class, object) ise veriyi Heap belleğinde tutar, referansını Stack'te barındırır. Bir değer tipini referans tipine çevirmeye 'Boxing', tam tersine ise 'Unboxing' denir ve ciddi performans maliyeti vardır. Sabit değerli veriler 'const' keyword'ü ile işaretlenir.",
        interviewQuestion: {
          q: "Boxing ve Unboxing işlemleri bellekte nasıl bir maliyet yaratır?",
          a: "Boxing işlemi, Stack'te duran bir değer tipinin kopyasını alıp Heap'te yeni bir nesne (object) yaratır. Unboxing ise Heap'teki veriyi tekrar Stack'e çeker. Bu işlemler CPU döngüsü ve Garbage Collector üzerinde ekstra yük oluşturur, bu yüzden mimaride generic yapılar tercih edilmelidir."
        },
        examples: [
          { label: "Boxing ve Unboxing", code: "int sayi = 100; // Stack\nobject obj = sayi; // Boxing (Heap'e kopyalandı)\nint yeniSayi = (int)obj; // Unboxing" },
          { label: "Tip Dönüşümü (Type Casting)", code: "double pi = 3.14;\nint intPi = (int)pi; // Explicit Casting (Veri kaybı olur: 3)" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    const double GRAVITY = 3.1415;\n    int radius = 5;\n    Console.WriteLine("Alan: " + (GRAVITY * radius * radius));\n  }\n}`,
        quiz: [
          { q: "Aşağıdakilerden hangisi Heap belleğinde tutulan bir 'Reference Type' örneğidir?", a: ["int", "bool", "string", "char"], correct: 2, study: "Value vs Reference Types" },
          { q: "Değer tipindeki bir değişkeni 'object' tipine atama işlemine ne ad verilir?", a: ["Casting", "Boxing", "Unboxing", "Parsing"], correct: 1, study: "Boxing ve Unboxing" },
          { q: "Program boyunca değeri asla değiştirilemeyecek değişkenler hangi anahtar kelime ile tanımlanır?", a: ["static", "readonly", "sealed", "const"], correct: 3, study: "Sabitler (Constants)" },
          { q: "Ondalıklı sayıları tutmak için kullanılan tip aşağıdakilerden hangisidir?", a: ["int", "bool", "double", "char"], correct: 2, study: "Veri Tipleri" },
          { q: "Veri kaybı yaşanabilecek tip dönüşümlerinde derleyicinin zorunlu kıldığı dönüşüm şekli nedir?", a: ["Implicit Casting", "Explicit Casting", "Boxing", "Hashing"], correct: 1, study: "Tip Dönüşümleri" }
        ]
      },
      {
        name: "Operatörler (Matematik, Mantıksal, Atama)",
        theory: "Operatörler veriler üzerinde işlem yapar. Matematiksel (+, -, *, /, %), Karşılaştırma (==, !=, >, <) ve Atama (=, +=, -=). Mantıksal operatörler (&&, ||, !) koşulları birleştirir. Ayrıca sayıyı bir artırmak/azaltmak için Increment/Decrement (++, --) operatörleri mevcuttur.",
        interviewQuestion: {
          q: "'a++' (Post-increment) ile '++a' (Pre-increment) arasındaki fark nedir?",
          a: "Post-increment (a++) değişkenin o anki değerini kullanır, sonra değerini 1 artırır. Pre-increment (++a) ise önce değişkenin değerini 1 artırır, sonra o satırdaki işleme yeni değeri verir."
        },
        examples: [
          { label: "Mantıksal ve Karşılaştırma", code: "int age = 20;\nbool isAdult = (age >= 18 && age < 65);\nConsole.WriteLine(\"Kabul edildi: \" + isAdult);" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    int count = 10;\n    count += 5; // count = count + 5\n    Console.WriteLine("Sayac: " + count++);\n    Console.WriteLine("Son Durum: " + count);\n  }\n}`,
        quiz: [
          { q: "Bölümden kalanı bulan matematiksel operatör hangisidir?", a: ["/", "%", "&", "!"], correct: 1, study: "Matematiksel operatörler" },
          { q: "İki değerin birbirine eşit OLMADIĞINI kontrol eden operatör?", a: ["==", "!=", "<>", "!"], correct: 1, study: "Karşılaştırma operatörleri" },
          { q: "Mantıksal 'VEYA' işlemi için hangi operatör kullanılır?", a: ["&&", "||", "==", "&"], correct: 1, study: "Mantıksal operatörler" },
          { q: "x += 5 ifadesinin uzun yazılışı nasıldır?", a: ["x = 5", "x = x + 5", "x = 5 + 5", "x++5"], correct: 1, study: "Atama operatörleri" },
          { q: "Değeri önce artırıp sonra işleme sokan operatör yazımı hangisidir?", a: ["x++", "++x", "x+1", "x+="], correct: 1, study: "Increment operatörleri" }
        ]
      },
      {
        name: "Kontrol Yapıları (If, Switch, Ternary)",
        theory: "Programın karar verme (Branching) noktalarıdır. If-else blokları koşula göre dallanır, içiçe (Nested if) kullanılabilir. Switch-case, bir değişkenin birçok farklı sabit değere eşitliğini kontrol etmek için daha okunaklı ve JIT derleyicisi tarafından daha optimize edilen bir yapıdır. Ternary operatör (koşul ? dogru_ise : yanlissa) tek satırlık if-else kurgusudur.",
        interviewQuestion: {
          q: "Çok sayıda eşitlik kontrolünde neden 'if-else if' zinciri yerine 'switch-case' kullanmalıyız?",
          a: "Derleyici (Compiler), 'switch' yapısı için bellek üzerinde bir 'Jump Table' (Sıçrama Tablosu) veya Hash Table oluşturur. Bu sayede 100. durumu kontrol ederken bile O(1) sabit zamanında sonuca ulaşır. If-else zincirinde ise koşullar sırayla (O(n)) değerlendirilir."
        },
        examples: [
          { label: "Ternary Operator", code: "int score = 85;\nstring result = score >= 50 ? \"Geçti\" : \"Kaldı\";\nConsole.WriteLine(result);" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    int status = 404;\n    switch(status) {\n      case 200: Console.WriteLine("OK"); break;\n      case 404: Console.WriteLine("Not Found"); break;\n      default: Console.WriteLine("Unknown"); break;\n    }\n  }\n}`,
        quiz: [
          { q: "Tek satırda if-else yazmamızı sağlayan (?) operatörüne ne ad verilir?", a: ["Lambda", "Ternary", "Binary", "Switch"], correct: 1, study: "Ternary operator" },
          { q: "Switch yapısında bir kaseden çıkıp döngüyü/bloğu sonlandırmak için ne kullanılır?", a: ["continue", "return", "break", "stop"], correct: 2, study: "Switch-case" },
          { q: "Bir if bloğunun içinde başka bir if bloğu kullanılmasına ne ad verilir?", a: ["Else-if", "Nested if (İç içe)", "Switch", "Polymorphism"], correct: 1, study: "Nested if" },
          { q: "Hangi yapı sabit eşleşme (equality) kontrollerinde derleyici tarafından 'Jump Table' ile optimize edilir?", a: ["if", "while", "switch-case", "ternary"], correct: 2, study: "Algoritma Optimizasyonu" },
          { q: "If bloğundaki koşul sağlanmadığında çalışan alternatif blok hangisidir?", a: ["else", "catch", "finally", "default"], correct: 0, study: "If-else" }
        ]
      },
      {
        name: "Döngüler (For, While, Do-While, Foreach)",
        theory: "Döngüler iterasyon işlemleridir. 'for' sayaç tabanlıdır. 'while' koşul doğru olduğu sürece çalışır. 'do-while' koşul yanlış olsa bile en az bir kez (önce çalıştır, sonra kontrol et mantığı) çalışır. 'foreach' koleksiyonlar üzerinde güvenli, salt-okunur (read-only) turlama yapar. 'break' döngüyü kırar, 'continue' o turu atlayıp sonrakine geçer. Yanlış kurulan döngüler 'Sonsuz Döngü' (Infinite Loop) oluşturup sistemi kilitler.",
        interviewQuestion: {
          q: "Foreach döngüsü çalışırken döngü içinde koleksiyona yeni eleman ekleyebilir veya silebilir miyiz?",
          a: "Hayır. Foreach, IEnumerable interface'i üzerinden IEnumerator kullanarak koleksiyonu iterasyona sokar. Koleksiyon değişirse 'InvalidOperationException' fırlatır. Modifikasyon gerekiyorsa standart 'for' döngüsü (index bazlı) kullanılmalıdır."
        },
        examples: [
          { label: "Continue ve Break", code: "for(int i=0; i<10; i++) {\n  if(i==5) continue; // 5'i atla\n  if(i==8) break;    // 8'de döngüyü bitir\n  Console.WriteLine(i);\n}" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    int counter = 0;\n    do {\n      Console.WriteLine("System Tick: " + counter);\n      counter++;\n    } while(counter < 3);\n  }\n}`,
        quiz: [
          { q: "Koşul ne olursa olsun kod bloğunun KESİNLİKLE en az 1 kez çalışmasını sağlayan döngü hangisidir?", a: ["for", "while", "do-while", "foreach"], correct: 2, study: "Do-while döngüsü" },
          { q: "Koleksiyonlar (örneğin diziler) içinde turlamak için tasarlanmış en güvenli döngü nedir?", a: ["foreach", "for", "while", "do-while"], correct: 0, study: "Foreach döngüsü" },
          { q: "Döngünün sadece o anki adımını atlayıp (pas geçip) bir sonraki adıma geçmesini sağlayan komut nedir?", a: ["break", "continue", "return", "pass"], correct: 1, study: "Continue" },
          { q: "Bir döngüden tamamen çıkmak ve iterasyonu sonlandırmak için ne kullanılır?", a: ["exit", "continue", "break", "halt"], correct: 2, study: "Break" },
          { q: "for(;;) yazımı ne anlama gelir?", a: ["Sözdizimi hatasıdır", "Hiç çalışmayan döngüdür", "Sonsuz döngüdür", "Sadece 1 kez çalışır"], correct: 2, study: "Sonsuz döngüler" }
        ]
      }
    ]
  },
  {
    title: "2. METOTLAR, DİZİLER VE STRING İŞLEMLERİ",
    topics: [
      {
        name: "Metotlar ve Gelişmiş Parametre Yönetimi",
        theory: "Metotlar, kod tekrarını önleyen bloklardır. 'Method Overloading', aynı metot adının farklı parametre tipleri/sayıları ile tekrar tanımlanmasıdır. 'Optional (İsteğe bağlı) Parameters' varsayılan değer alabilir. 'Named Parameters' ile parametreler sıradan bağımsız, ismiyle gönderilir. 'ref' ve 'out' değer tiplerini referans olarak gönderir. 'params' keyword'ü sınırsız sayıda argüman almayı sağlar. Metodun kendi kendini çağırmasına 'Recursive' (Özyinelemeli) metot denir.",
        interviewQuestion: {
          q: "Optional Parameter kullanmak yerine neden Method Overloading tercih edilebilir?",
          a: "Optional parameter'lar, kütüphane/DLL güncellemelerinde versiyonlama sorunlarına yol açabilir (çağrılan yerdeki varsayılan değer compile-time'da derlenmiş koda gömülür). Overloading ise her metodun ayrı bir bellek adresi olduğu için API/Kütüphane uyumluluğunda daha güvenlidir."
        },
        examples: [
          { label: "Params Keyword", code: "public int Topla(params int[] sayilar) {\n  int toplam = 0;\n  foreach(var s in sayilar) toplam += s;\n  return toplam;\n}\n// Kullanım: Topla(1,2,3,4,5);" },
          { label: "Recursive Metot (Faktöriyel)", code: "public int Factorial(int n) {\n  if (n == 0) return 1;\n  return n * Factorial(n - 1);\n}" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  // Optional Parameter\n  static void Log(string msg, string level = "INFO") {\n    Console.WriteLine($"[{level}] {msg}");\n  }\n  \n  public static void Main() {\n    Log("Sistem başlatıldı");\n    Log("Disk doluyor!", "WARNING");\n    // Named parameter kullanımı\n    Log(level: "ERROR", msg: "Kernel Panic!");\n  }\n}`,
        quiz: [
          { q: "Bir metodun belirsiz sayıda (sınırsız) parametre almasını sağlayan anahtar kelime nedir?", a: ["ref", "out", "params", "dynamic"], correct: 2, study: "Params parametresi" },
          { q: "Bir metodun kendi kendini çağırması işlemine mimaride ne ad verilir?", a: ["Overloading", "Overriding", "Recursive (Özyineleme)", "Encapsulation"], correct: 2, study: "Recursive metotlar" },
          { q: "Metot çağrılırken parametre sırasını dikkate almadan, değişken adını belirterek (ör: x: 5) değer atamaya ne denir?", a: ["Optional parameters", "Named parameters", "Ref parameters", "Dynamic typing"], correct: 1, study: "Named parameters" },
          { q: "Aynı isimdeki metodun farklı parametre tipleri ile tekrar yazılmasına ne ad verilir?", a: ["Method Overriding", "Method Hiding", "Method Overloading", "Method Shadowing"], correct: 2, study: "Method overloading" },
          { q: "Değer döndürmeyen metotların (void) yürütmesini sonlandırmak için hangi kelime tek başına kullanılır?", a: ["break", "continue", "return;", "exit"], correct: 2, study: "Return değerleri" }
        ]
      },
      {
        name: "Diziler ve Çok Boyutlu Koleksiyonlar",
        theory: "Diziler (Arrays) aynı tipteki verileri ardışık bellek bloklarında (Heap üzerinde) sabit boyutla saklar. Çok boyutlu diziler (Multi-dimensional - Matrix [,] ) satır/sütun matrislerini temsil eder. Jagged Arrays ([][]) ise 'dizilerin dizisi'dir ve her satırın sütun uzunluğu farklı olabilir. System.Array sınıfı, diziler üzerinde Sort(), Reverse(), IndexOf() gibi statik metotlar sunar.",
        interviewQuestion: {
          q: "Çok boyutlu dizi (int[,]) ile Jagged Array (int[][]) arasındaki bellek yerleşimi farkı nedir?",
          a: "Multi-dimensional dizi bellekte tek bir sürekli (contiguous) blok olarak ayrılır, matematiksel matris işlemleri için tasarlanmıştır. Jagged array ise dizilerin referanslarını tutan bir dizidir; bellekte parçalı halde bulunurlar, bu nedenle CPU önbellek optimizasyonu (Cache Locality) açısından farklı performans sergilerler."
        },
        examples: [
          { label: "Çok Boyutlu Matris [,]", code: "int[,] matrix = new int[2, 2];\nmatrix[0,0] = 1; matrix[0,1] = 2;\nmatrix[1,0] = 3; matrix[1,1] = 4;" },
          { label: "Jagged Array [][]", code: "int[][] jagged = new int[2][];\njagged[0] = new int[3] {1, 2, 3}; // 3 elemanlı\njagged[1] = new int[1] {4};       // 1 elemanlı" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    string[] servers = { "Alpha", "Beta", "Gamma" };\n    Array.Sort(servers);\n    Array.Reverse(servers);\n    \n    Console.WriteLine("Sıralanmış Son Sunucu: " + servers[0]);\n  }\n}`,
        quiz: [
          { q: "Satır ve sütun yapısına sahip (örn: int[,]) dizilere ne ad verilir?", a: ["Jagged Array", "Çok boyutlu dizi (Multi-dimensional)", "Dynamic Array", "List"], correct: 1, study: "Çok boyutlu diziler" },
          { q: "Her satırının uzunluğu (sütun sayısı) birbirinden farklı olabilen 'Dizilerin Dizisi' yapısına ne denir?", a: ["Jagged Array", "Matrix Array", "List Array", "Array Class"], correct: 0, study: "Jagged arrays" },
          { q: "Diziler belleğin hangi bölgesinde tutulur?", a: ["Sadece Stack", "Elemanları değer tipiyse Stack, dizi Heap", "Heap (Öbek)", "Register"], correct: 2, study: "Array sınıfı" },
          { q: "Bir dizinin boyutunu (eleman sayısını) veren property hangisidir?", a: ["Length", "Count", "Size", "Capacity"], correct: 0, study: "Array sınıfı" },
          { q: "Array sınıfı içindeki diziyi tersine çeviren statik metot hangisidir?", a: ["Turn()", "Inverse()", "Reverse()", "Sort()"], correct: 2, study: "Array sınıfı" }
        ]
      },
      {
        name: "Gelişmiş Koleksiyonlar (Collections)",
        theory: "Koleksiyonlar, dinamik boyutlu veri yapılarıdır. System.Collections.Generic (Generic koleksiyonlar: List<T>, Dictionary<K,V>, HashSet<T>, Queue, Stack) tip güvenliği sağlarken; System.Collections (ArrayList, HashTable) object tabanlıdır ve Boxing/Unboxing maliyeti yaratır. HashSet benzersiz eleman tutar, SortedList/SortedDictionary verileri eklerken anında anahtara göre sıralar.",
        interviewQuestion: {
          q: "Dictionary<TKey, TValue> içindeki veriyi aramak (Look-up) List<T>'ye göre neden çok daha hızlıdır?",
          a: "Dictionary, bellekte bir Hash Table (Karma Tablosu) algoritması kullanır. TKey'in hash kodu hesaplanır ve veri o index'e yerleştirilir. Arama işlemi O(1) sabit zamanlıdır. List<T>'de ise arama yaparken veriler baştan sona (O(n) lineer zaman) taranmak zorundadır."
        },
        examples: [
          { label: "HashSet (Benzersiz Kayıt)", code: "HashSet<int> ids = new HashSet<int>();\nids.Add(1); ids.Add(1); // İkinci 1 eklenmez\nConsole.WriteLine(ids.Count); // Çıktı: 1" },
          { label: "Queue (FIFO - İlk giren ilk çıkar)", code: "Queue<string> q = new Queue<string>();\nq.Enqueue(\"Task1\");\nq.Enqueue(\"Task2\");\nConsole.WriteLine(q.Dequeue()); // Çıktı: Task1" }
        ],
        practiceCode: `using System;\nusing System.Collections.Generic;\n\npublic class Program {\n  public static void Main() {\n    var ports = new Dictionary<string, int>();\n    ports.Add("HTTP", 80);\n    ports.Add("HTTPS", 443);\n    \n    Console.WriteLine("HTTPS Portu: " + ports["HTTPS"]);\n  }\n}`,
        quiz: [
          { q: "Aynı elemandan (kopya veri) barındırmayan, sadece benzersiz (unique) değerleri tutan koleksiyon hangisidir?", a: ["List<T>", "Queue", "HashSet", "ArrayList"], correct: 2, study: "HashSet" },
          { q: "Anahtar-Değer (Key-Value) mantığıyla çalışan ve TKey değerine göre otomatik sıralama yapan koleksiyon?", a: ["Dictionary", "SortedDictionary", "HashTable", "List"], correct: 1, study: "SortedDictionary" },
          { q: "İçerisine her tipten (object) veri alabilen, ancak Boxing/Unboxing performansı kötü olan eski koleksiyon nedir?", a: ["ArrayList", "List<T>", "HashSet", "Queue"], correct: 0, study: "ArrayList" },
          { q: "İlk Giren İlk Çıkar (FIFO) kuralıyla çalışan yapı hangisidir?", a: ["Stack", "Queue", "List", "Dictionary"], correct: 1, study: "Queue" },
          { q: "Son Giren İlk Çıkar (LIFO) kuralıyla çalışan yapı hangisidir?", a: ["Stack", "Queue", "HashSet", "Array"], correct: 0, study: "Stack" }
        ]
      },
      {
        name: "String İşlemleri, Interpolation ve StringBuilder",
        theory: "String nesneleri 'Immutable' (Değiştirilemez) referans tipleridir. Bir string birleştirildiğinde bellekte eski nesne silinmez, yeni bir nesne üretilir. Bu yüzden yoğun döngüler içindeki string birleştirme operasyonlarında (+ operatörü) performans çöküşü yaşanır. Bunun çözümü, belleği dinamik yöneten 'StringBuilder' sınıfını kullanmaktır. String formatlama için en modern yöntem $ işaretiyle başlayan 'String Interpolation' tekniğidir.",
        interviewQuestion: {
          q: "Mülakat Sorusu: Yoğun string manipülasyonu (örneğin for döngüsü ile 10.000 satır veri birleştirme) yapılan bir yerde neden 'string' yerine 'StringBuilder' tercih etmeliyiz?",
          a: "String immutable olduğu için döngünün her adımında Heap'te yeni bir bellek alanı tahsis eder (Memory Allocation) ve eski veriyi oraya kopyalar. Bu O(n^2) maliyet yaratır ve Garbage Collector'ı yorar. StringBuilder ise bellekte dinamik büyüyen bir tampon (buffer) kullanır, sadece kapasite dolduğunda belleği genişletir (Mutable yapı)."
        },
        examples: [
          { label: "StringBuilder Kullanımı", code: "using System.Text;\nStringBuilder sb = new StringBuilder();\nsb.Append(\"RCode \");\nsb.AppendLine(\"System\");\nstring sonuc = sb.ToString();" },
          { label: "String Interpolation ($)", code: "string os = \"Linux\";\nstring msg = $\"Kurulu sistem: {os}\"; // Modern formatlama" }
        ],
        practiceCode: `using System;\nusing System.Text;\n\npublic class Program {\n  public static void Main() {\n    StringBuilder sb = new StringBuilder();\n    for(int i = 0; i < 5; i++) {\n        sb.Append($"Log {i} | ");\n    }\n    Console.WriteLine(sb.ToString());\n  }\n}`,
        quiz: [
          { q: "Değiştirilemez (Immutable) olan 'string' sınıfına alternatif olarak, yüksek performanslı metin manipülasyonu sağlayan sınıf hangisidir?", a: ["StringWriter", "TextBuilder", "StringBuilder", "CharArray"], correct: 2, study: "StringBuilder" },
          { q: "Değişkenleri string metninin içine süslü parantez {} ile doğrudan yazmamızı sağlayan $ işareti özelliğine ne ad verilir?", a: ["String Casting", "String Interpolation", "String Concat", "String Format"], correct: 1, study: "String interpolation" },
          { q: "Bir string'in tüm karakterlerini BÜYÜK harfe çeviren string metodu hangisidir?", a: ["ToUpper()", "ToLower()", "Trim()", "Replace()"], correct: 0, study: "String metodları" },
          { q: "Bir string'in başındaki ve sonundaki boşlukları (space) temizleyen metot hangisidir?", a: ["Clean()", "Split()", "Substring()", "Trim()"], correct: 3, study: "String metodları" },
          { q: "Bir metin içindeki belirli bir karakteri veya kelimeyi başka bir şeyle değiştiren metot nedir?", a: ["Insert()", "Remove()", "Replace()", "IndexOf()"], correct: 2, study: "String metodları" }
        ]
      }
    ]
  },
  {
    title: "3. NESNE YÖNELİMLİ PROGRAMLAMA (OOP) KAPSAMI",
    topics: [
      {
        name: "Class, Object, Kapsülleme ve Static Üyeler",
        theory: "Class (Sınıf), bir nesnenin özelliklerini (Field/Property) ve davranışlarını (Method) tanımlayan taslaktır. Object (Nesne), bu taslaktan 'new' keywordü ile Heap'te oluşturulan canlı örnektir. 'Encapsulation' (Kapsülleme), datayı dışarıdan gizleyip kontrollü açmaktır (Get/Set property'leri ile). 'Static' üyeler nesneye değil sınıfın kendisine aittir; new'lenmeden ClassAdi.Member şeklinde erişilir ve bellekte uygulama kapanana kadar tek bir instance olarak yaşar. 'Destructor'lar (Yıkıcılar) Garbage Collector nesneyi yok ederken çalışır.",
        interviewQuestion: {
          q: "'Static' bir sınıf (static class) içinden non-static (instance) bir metoda veya değişkene erişebilir miyiz?",
          a: "Hayır. Static sınıfların örneği (instance) new keyword'ü ile oluşturulamaz. Bu nedenle içlerindeki tüm üyeler static olmak zorundadır. Static bir bağlamdan, ancak referansı bellekte olan başka bir nesne parametre olarak verilirse non-static üyelere erişilebilir."
        },
        examples: [
          { label: "Property ve Encapsulation", code: "public class User {\n  private int _age;\n  public int Age {\n    get { return _age; }\n    set { if(value >= 18) _age = value; }\n  }\n}" },
          { label: "Static Sınıf Kullanımı", code: "public static class MathHelper {\n  public static double Pi = 3.14;\n}\n// MathHelper mh = new MathHelper(); // HATA!" }
        ],
        practiceCode: `using System;\n\npublic class Database {\n  public static int ConnectionCount = 0; // Class'a ait\n  \n  public Database() {\n    ConnectionCount++;\n  }\n}\n\npublic class Program {\n  public static void Main() {\n    new Database(); new Database();\n    Console.WriteLine("Aktif Bağlantı: " + Database.ConnectionCount);\n  }\n}`,
        quiz: [
          { q: "Sınıfın verilerini dış dünyadan gizleyip 'Property'ler (get/set) aracılığıyla kontrollü erişim sağlamaya ne denir?", a: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], correct: 1, study: "Encapsulation" },
          { q: "Nesneye (instance) ait değil, doğrudan Sınıfa (Class) ait olan ve new'lenmeden kullanılan üyeler hangi keyword ile tanımlanır?", a: ["virtual", "sealed", "static", "readonly"], correct: 2, study: "Static üyeler" },
          { q: "Nesne oluşturulurken ('new' dendiği an) otomatik çalışan özel metotlara ne ad verilir?", a: ["Property", "Destructor", "Main", "Constructor"], correct: 3, study: "Constructor" },
          { q: "Nesne bellekten (Heap) Garbage Collector tarafından silinirken tetiklenen (~) işaretli metot nedir?", a: ["Constructor", "Destructor", "Finalizer", "Dispose"], correct: 1, study: "Destructor" },
          { q: "Sınıf içindeki verileri (Field) dışarıya get ve set bloklarıyla açan modern C# yapısı nedir?", a: ["Method", "Delegate", "Event", "Property"], correct: 3, study: "Property" }
        ]
      },
      {
        name: "Kalıtım (Inheritance) ve Çok Biçimlilik (Polymorphism)",
        theory: "Inheritance (Kalıtım), bir sınıfın (Derived) başka bir sınıfın (Base) field ve metotlarını miras almasıdır (Is-a ilişkisi). C#'ta çoklu kalıtım (multiple class inheritance) yoktur, bir sınıf sadece bir sınıftan türetilebilir. Polymorphism (Çok Biçimlilik) ise base sınıftaki bir metodun, türeyen sınıfta farklı bir davranış sergilemesidir. Bunun için base sınıfta metot 'virtual' işaretlenir, türeyen sınıfta 'override' ile ezilir.",
        interviewQuestion: {
          q: "Method 'Overriding' (Ezme) ile Method 'Hiding' (new keywordü ile gizleme) arasındaki fark nedir?",
          a: "Overriding (virtual/override) kullanıldığında, bellekteki nesnenin GERÇEK tipine bakılarak çalışma zamanında (Runtime) en alttaki türetilmiş metot çalıştırılır. Hiding ('new' keywordü) kullanıldığında ise derleyici, referansın tipine bakar (Compile-time) ve Base sınıftaki metodu çalıştırır."
        },
        examples: [
          { label: "Virtual ve Override", code: "class Animal {\n  public virtual void Speak() => Console.WriteLine(\"Ses\");\n}\nclass Dog : Animal {\n  public override void Speak() => Console.WriteLine(\"Hav\");\n}" }
        ],
        practiceCode: `using System;\n\npublic class Employee {\n  public virtual void Work() => Console.WriteLine("Çalışıyor...");\n}\npublic class Manager : Employee {\n  public override void Work() => Console.WriteLine("Yönetiyor...");\n}\n\npublic class Program {\n  public static void Main() {\n    Employee emp = new Manager(); // Polymorphism\n    emp.Work(); // Çıktı: Yönetiyor...\n  }\n}`,
        quiz: [
          { q: "Bir sınıfın başka bir sınıftan özelliklerini miras almasına ne denir?", a: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], correct: 2, study: "Inheritance" },
          { q: "Bir metodun alt sınıflar tarafından EZİLEBİLMESİ (değiştirilebilmesi) için Base sınıfta hangi kelime ile işaretlenmesi gerekir?", a: ["static", "sealed", "virtual", "override"], correct: 2, study: "Virtual metodlar" },
          { q: "Base sınıftaki 'virtual' bir metodu alt sınıfta ezip yeni gövde yazmak için hangi keyword kullanılır?", a: ["new", "override", "base", "this"], correct: 1, study: "Override" },
          { q: "C#'ta bir sınıf EN FAZLA kaç tane sınıftan (class) doğrudan kalıtım alabilir?", a: ["1", "2", "Sınırsız", "Arayüz (Interface) sayısı kadar"], correct: 0, study: "Inheritance" },
          { q: "Aynı isimli metodun, nesnenin asıl tipine göre farklı tepki (davranış) göstermesine ne ad verilir?", a: ["Encapsulation", "Polymorphism (Çok Biçimlilik)", "Abstraction", "Overloading"], correct: 1, study: "Polymorphism" }
        ]
      },
      {
        name: "Soyutlama (Abstract, Interface, Sealed, Partial)",
        theory: "Abstraction (Soyutlama), karmaşıklığı gizleyip sadece gerekli arayüzü sunmaktır. 'Abstract class'lar sadece kalıtım vermek için vardır, new ile instance'ı alınamaz; içinde hem gövdesi dolu hem boş (abstract) metotlar olabilir. 'Interface' (Arayüz) bir kontrattır (Can-do ilişkisi); çoklu kalıtım eksikliğini giderir (Bir sınıf birden çok interface implemente edebilir). 'Sealed class', kalıtım alınmasını yasaklar. 'Partial class', fiziksel olarak büyük bir sınıfı birden fazla .cs dosyasına bölmeye yarar.",
        interviewQuestion: {
          q: "Interface (Arayüz) ve Abstract Class arasındaki temel farklar nelerdir?",
          a: "1) Bir sınıf birden çok Interface alabilir ama sadece tek bir Abstract Sınıftan türeyebilir. 2) Abstract sınıflar state (field, değişken) tutabilir, Interface'ler tutamaz (sadece Property). 3) Abstract class 'Is-a' (O bir .. dır) ilişkisi kurar, Interface 'Can-do' (Bunu yapabilir) yeteneği belirtir."
        },
        examples: [
          { label: "Interface Kullanımı", code: "public interface ILogger {\n  void Log(string msg);\n}\npublic class FileLogger : ILogger {\n  public void Log(string msg) { /* Dosyaya yaz */ }\n}" },
          { label: "Sealed Class", code: "public sealed class SecurityCore { }\n// public class Hack : SecurityCore { } // DERLEME HATASI!" }
        ],
        practiceCode: `using System;\n\npublic abstract class Engine {\n  public abstract void Start();\n  public void Stop() => Console.WriteLine("Motor durdu.");\n}\n\npublic class V8Engine : Engine {\n  public override void Start() => Console.WriteLine("V8 Kükrüyor!");\n}\n\npublic class Program {\n  public static void Main() {\n    Engine myEngine = new V8Engine();\n    myEngine.Start();\n  }\n}`,
        quiz: [
          { q: "Instance'ı (new ile örneği) YARATILAMAYAN, sadece miras (inherit) edilmek için tasarlanan sınıf türü nedir?", a: ["Sealed Class", "Abstract Class", "Static Class", "Partial Class"], correct: 1, study: "Abstract class" },
          { q: "Bir sınıfın birden fazla yeteneğe sahip olmasını sağlayan (çoklu kalıtım benzeri) sözleşme yapısı nedir?", a: ["Interface", "Delegate", "Abstract", "Enum"], correct: 0, study: "Interface" },
          { q: "Başka bir sınıf tarafından KALITIM ALINAMAYAN, son hiyerarşi olan sınıflar hangi kelime ile işaretlenir?", a: ["static", "readonly", "private", "sealed"], correct: 3, study: "Sealed class" },
          { q: "Aynı sınıfı (class) farklı dosyalarda yazıp, derleme sırasında birleştirilmesini sağlayan yapı nedir?", a: ["Nested class", "Abstract class", "Partial class", "Sealed class"], correct: 2, study: "Partial class" },
          { q: "Bir Interface'in (C# 8.0 öncesi) içinde aşağıdakilerden hangisi BULUNAMAZ?", a: ["Gövdesi (kodu) yazılmış metot", "Metot imzası", "Property (Özellik)", "Event"], correct: 0, study: "Interface" }
        ]
      },
      {
        name: "Erişim Belirleyiciler, Struct, Enum ve Record",
        theory: "Access Modifiers (Erişim Belirleyiciler): 'public' her yerden, 'private' sadece tanımlandığı sınıftan, 'protected' miras alanlardan, 'internal' ise sadece bulunduğu proje/Assembly içinden erişilir. Struct, performansı kritik küçük veriler için Stack'te tutulan değer tipleridir (Kalıtım alamaz). Enum, sihirli sayılar yerine okunabilir sabitler tanımlar. 'Record' (C# 9.0+), veriyi salt-okunur (immutable) taşımak (DTO) için tasarlanmış, eşitlik kontrolünü referansa göre değil değere göre yapan özel sınıf türüdür.",
        interviewQuestion: {
          q: "C# 9.0 ile gelen 'Record' tipinin 'Class'tan farkı nedir?",
          a: "Record'lar özünde class (referans tipi) olsalar da, 'Value-based equality' (değer bazlı eşitlik) sunarlar. İki record nesnesinin içindeki veriler aynıysa (==) True dönerler. Class'lar ise referans bazlı eşitlik (bellek adresi kontrolü) yapar. Ayrıca Record'lar 'init-only' özellikleri ile Immutability (değiştirilemezlik) için mükemmeldir."
        },
        examples: [
          { label: "Enum Kullanımı", code: "public enum Roles { Admin = 1, User = 2 }\nRoles r = Roles.Admin;" },
          { label: "Record (C# 9.0)", code: "public record Person(string Name, int Age);\nvar p1 = new Person(\"Ronahi\", 24);\nvar p2 = new Person(\"Ronahi\", 24);\n// p1 == p2 sonucu TRUE döner." }
        ],
        practiceCode: `using System;\n\npublic enum LogLevel { Info, Warn, Error }\n\npublic struct Point {\n  public int X, Y;\n}\n\npublic class Program {\n  public static void Main() {\n    Point p = new Point { X = 10, Y = 20 };\n    Console.WriteLine($"Struct: X={p.X}, Enum: {LogLevel.Error}");\n  }\n}`,
        quiz: [
          { q: "Bir değişkene SADECE AYNI PROJE (Assembly/DLL) içerisindeki diğer sınıflardan erişilmesini istiyorsak hangi belirleyiciyi kullanırız?", a: ["public", "protected", "internal", "private"], correct: 2, study: "Internal" },
          { q: "Miras (inherit) alındığı alt sınıflardan (Derived Class) erişilebilen, ama dış dünyadan erişilemeyen belirleyici hangisidir?", a: ["private", "public", "protected", "internal"], correct: 2, study: "Protected" },
          { q: "Heap yerine Stack'te tutulan, kalıtım (inheritance) desteklemeyen hafif veri yapılarına ne ad verilir?", a: ["Class", "Interface", "Struct", "Delegate"], correct: 2, study: "Struct" },
          { q: "Haftanın günleri veya Hata Kodları gibi isimlendirilmiş tam sayı sabitlerini tanımladığımız yapı nedir?", a: ["Enum", "Record", "Tuple", "Array"], correct: 0, study: "Enum" },
          { q: "Değer bazlı eşitlik (Value-based equality) sunan ve genellikle DTO (Data Transfer Object) olarak kullanılan modern C# tipi nedir?", a: ["Class", "Struct", "Record", "Dynamic"], correct: 2, study: "Record" }
        ]
      }
    ]
  },
  {
    title: "4. HATA YÖNETİMİ, DOSYA VE GENERICS",
    topics: [
      {
        name: "Exception Handling (Hata Yönetimi)",
        theory: "Programın çalışma zamanında (Runtime) çökmesini engelleyen mimaridir. 'try' bloğunda hata fırlatma potansiyeli olan kod çalışır. 'catch' bloğu spesifik hataları (örn: DivideByZeroException) yakalayıp loglar. 'finally' bloğu, hata olsun veya olmasın her zaman çalışır ve veritabanı/dosya bağlantılarını serbest bırakır (Dispose). Geliştiriciler kendi iş kurallarına göre System.Exception sınıfından türeyen 'Custom Exception'lar oluşturabilir.",
        interviewQuestion: {
          q: "Catch bloğu içinde sadece 'throw;' yazmak ile 'throw ex;' yazmak arasındaki fark (Stack Trace açısından) nedir?",
          a: "'throw;' yazmak, orijinal hatanın Stack Trace (hata izi) bilgisini koruyarak hatayı üst katmana fırlatır. 'throw ex;' yazmak ise Stack Trace'i sıfırlar, hatanın o anki catch bloğundan çıktığını gösterir ve hatanın gerçek kaynağını bulmayı imkansızlaştırır."
        },
        examples: [
          { label: "Custom Exception", code: "public class InvalidAgeException : Exception {\n  public InvalidAgeException(string msg) : base(msg) { }\n}\n// throw new InvalidAgeException(\"Yaş 18'den küçük\");" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    try {\n      int sayi = int.Parse("RCode"); // FormatException fırlatır\n    } catch (FormatException) {\n      Console.WriteLine("Hata: Metin sayıya çevrilemedi.");\n    } finally {\n      Console.WriteLine("Bellek temizleme işlemi tamamlandı.");\n    }\n  }\n}`,
        quiz: [
          { q: "Hata yakalama mekanizmasında hata fırlatma ihtimali olan riskli kodlar hangi bloğa yazılır?", a: ["catch", "finally", "try", "using"], correct: 2, study: "Try" },
          { q: "Hata gerçekleşse de gerçekleşmese de garanti olarak çalışan ve kaynakları (Resource) temizleyen blok hangisidir?", a: ["try", "catch", "throw", "finally"], correct: 3, study: "Finally" },
          { q: "Özel bir hata sınıfı (Custom Exception) oluşturmak için hangi sınıftan miras (kalıtım) almak zorunludur?", a: ["Error", "SystemException", "Object", "Exception"], correct: 3, study: "Custom exceptions" },
          { q: "Yakalanan bir hatayı mevcut hata izini (Stack Trace) kaybetmeden üst katmana yeniden fırlatmak için ne yazılır?", a: ["throw ex;", "throw;", "return ex;", "catch throw;"], correct: 1, study: "Exception Re-throwing" },
          { q: "Kullanıcının girdiği 'harf' değerini 'int' tipine dönüştürmeye çalışırsak fırlatılacak Exception türü hangisidir?", a: ["NullReferenceException", "DivideByZeroException", "FormatException", "IndexOutOfRangeException"], correct: 2, study: "Exception Types" }
        ]
      },
      {
        name: "Dosya (File IO) ve Veri İşlemleri",
        theory: "System.IO namespace'i bilgisayar diski ile konuşmamızı sağlar. File, FileStream statik sınıfken; StreamReader/StreamWriter metin dosyalarını performanslı şekilde okur/yazar. BinaryReader/Writer byte tabanlı veriler içindir. C#'taki nesneleri dosyaya veya ağa (API) göndermek için JSON veya XML formatına dönüştürmeye 'Serialization' (Serileştirme), tam tersine metni nesneye çevirmeye 'Deserialization' denir. Modern C#'ta System.Text.Json kütüphanesi kullanılır.",
        interviewQuestion: {
          q: "IO işlemlerinde StreamReader kullanırken neden 'using' bloğu içine almalıyız?",
          a: "StreamReader, işletim sistemine (Unmanaged Resources) bağlı bir dosya kilidi (Handle) oluşturur. 'using' bloğu, işlem bitince nesnenin Dispose() metodunu otomatik çağırarak bellek sızıntılarını (Memory Leak) ve dosyanın açık kalmasını engeller."
        },
        examples: [
          { label: "JSON Serialization (System.Text.Json)", code: "using System.Text.Json;\nvar user = new { Name = \"Ronahi\", Role = \"Dev\" };\nstring json = JsonSerializer.Serialize(user);\n// Çıktı: {\"Name\":\"Ronahi\",\"Role\":\"Dev\"}" }
        ],
        practiceCode: `using System;\nusing System.IO;\n\npublic class Program {\n  public static void Main() {\n    string filePath = "log.txt";\n    File.WriteAllText(filePath, "Sistem Logu: OK");\n    \n    string data = File.ReadAllText(filePath);\n    Console.WriteLine("Dosyadan Okunan: " + data);\n  }\n}`,
        quiz: [
          { q: "Dosya işlemlerinde yönetilmeyen kaynakların otomatik olarak kapatılmasını (Dispose edilmesini) sağlayan blok hangisidir?", a: ["try", "lock", "using", "async"], correct: 2, study: "IDisposable & Using" },
          { q: "Bir C# nesnesini (örneğin Class'ı) JSON formatındaki metne dönüştürme işlemine ne ad verilir?", a: ["Deserialization", "Serialization", "Encryption", "Parsing"], correct: 1, study: "Serialization" },
          { q: "Metin dosyalarına performanslı bir şekilde satır satır veri yazmak için hangi sınıf kullanılır?", a: ["FileStream", "StreamReader", "BinaryWriter", "StreamWriter"], correct: 3, study: "StreamWriter" },
          { q: "Modern .NET Core projelerinde JSON işlemleri için en çok tercih edilen yüksek performanslı yerleşik kütüphane hangisidir?", a: ["Newtonsoft.Json", "System.Text.Json", "System.Xml", "JSON.NET"], correct: 1, study: "JSON İşlemleri" },
          { q: "Tüm dosya işlemlerini (File, Directory, Stream) barındıran C# Namespace'i hangisidir?", a: ["System.Net", "System.Data", "System.IO", "System.Text"], correct: 2, study: "File sınıfı" }
        ]
      },
      {
        name: "Generic Yapılar (<T>)",
        theory: "Generic'ler, sınıfların, metotların ve arayüzlerin (Interface) belirli bir veri tipine (int, string, User vb.) bağlı kalmadan tasarlanmasını sağlayan mimaridir. Sembol olarak genelde <T> kullanılır. Tip güvenliği (Type Safety) sağlar, hataların çalışma zamanında (Runtime) değil derleme zamanında (Compile-time) yakalanmasını garantiler. Object tipine dönüştürme (Boxing/Unboxing) işlemini engellediği için performansı devasa oranda artırır.",
        interviewQuestion: {
          q: "Generic kısıtlamaları (Generic Constraints) nedir? Örneğin 'where T : class' ne anlama gelir?",
          a: "Generic yapılara gönderilecek 'T' tipinin özelliklerini sınırlamaktır. 'where T : class' dendiğinde, bu generic sınıfa T yerine int, bool gibi Değer Tipleri gönderilemez; sadece referans tipleri (class, interface) gönderilebilir."
        },
        examples: [
          { label: "Generic Metot", code: "public void Swap<T>(ref T a, ref T b) {\n  T temp = a;\n  a = b;\n  b = temp;\n}\n// Kullanımı: Swap<int>(ref x, ref y);" },
          { label: "Generic Kısıtlama (Constraint)", code: "public class Repository<T> where T : class {\n  // Veritabanı işlemleri\n}" }
        ],
        practiceCode: `using System;\n\n// Generic Sınıf\npublic class Response<T> {\n  public bool Success { get; set; }\n  public T Data { get; set; }\n}\n\npublic class Program {\n  public static void Main() {\n    var res = new Response<string>();\n    res.Success = true;\n    res.Data = "Veri Çekildi";\n    Console.WriteLine(res.Data);\n  }\n}`,
        quiz: [
          { q: "Generic yapılarda 'Type' kelimesini temsil etmek için standart olarak hangi harf kullanılır?", a: ["A", "X", "T", "G"], correct: 2, study: "Generic Temelleri" },
          { q: "Generic kullanmanın YAZILIM MİMARİSİNDEKİ en büyük avantajı nedir?", a: ["Veritabanı bağlantısını hızlandırır", "Tip Güvenliği (Type Safety) sağlar ve Boxing maliyetini engeller", "Arayüz (UI) tasarlamayı kolaylaştırır", "Daha az dosya boyutu oluşturur"], correct: 1, study: "Generic Mimarisi" },
          { q: "Bir Generic sınıfa (<T>) sadece Referans tiplerinin (örneğin sınıflar) geçilebileceğini zorunlu kılmak için hangi kısıtlama kullanılır?", a: ["where T : struct", "where T : class", "where T : new()", "where T : IEnumerable"], correct: 1, study: "Generic Constraints" },
          { q: "Bir Generic sınıfa parametre olarak gönderilen T tipinin KESİNLİKLE boş (parametresiz) bir Constructor'a sahip olmasını zorunlu kılan kısıtlama hangisidir?", a: ["where T : class", "where T : struct", "where T : new()", "where T : base"], correct: 2, study: "Generic Constraints" },
          { q: "Repository Pattern (Veritabanı Mimarisi) oluşturulurken TEntity parametresi için hangi yapı kullanılır?", a: ["Generic Interface (IRepository<T>)", "Static Sınıf", "Struct", "Enum"], correct: 0, study: "Generic interface" }
        ]
      }
    ]
  },
  {
    title: "5. LINQ, DELEGATE VE LAMBDA",
    topics: [
      {
        name: "Delegate, Event ve Func/Action",
        theory: "Delegate (Temsilci), özünde 'Metotları işaret eden bir pointer (referans) tipidir'. Event (Olay) driven programlamanın (örneğin butona tıklanınca metodun çalışması) altyapısıdır. C#, kendi delegate'lerini tanımlamak yerine hazır 3 generic delege sunar: Action (geriye void döndüren metotlar), Func (geriye değer döndüren metotlar) ve Predicate (geriye her zaman bool döndüren metotlar). Multicast Delegate ise tek delegate'in birden fazla metodu sırayla çağırmasıdır.",
        interviewQuestion: {
          q: "Delegate ile Event arasındaki fark nedir?",
          a: "Delegate, public bir referanstır ve sınıfın dışından doğrudan çağrılabilir (Invoke) veya üzerine atama yapılabilir (=). Event ise delegate'in üzerine bir kapsülleme (encapsulation) ekler. Event'e sınıfın dışından sadece += veya -= ile metot eklenebilir, dışarıdan doğrudan invoke (tetikleme) yapılamaz."
        },
        examples: [
          { label: "Action (Geriye değer dönmez)", code: "Action<string> print = msg => Console.WriteLine(msg);\nprint(\"Hello Action\");" },
          { label: "Func (Geriye dönüş tipi var)", code: "Func<int, int, int> carpma = (x, y) => x * y;\nint sonuc = carpma(5, 4);" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    // Predicate daima bool döner (Kriter testleri için)\n    Predicate<int> isEven = num => num % 2 == 0;\n    \n    Console.WriteLine("10 Çift mi? " + isEven(10));\n  }\n}`,
        quiz: [
          { q: "Metotların bellek adresini tutan ve metotları parametre olarak aktarmamızı sağlayan C# referans tipi hangisidir?", a: ["Enum", "Interface", "Delegate", "Struct"], correct: 2, study: "Delegate" },
          { q: "Parametre alan ancak geriye DEĞER DÖNDÜRMEYEN (void) hazır C# delegate yapısı hangisidir?", a: ["Func", "Predicate", "Event", "Action"], correct: 3, study: "Action" },
          { q: "Geriye her zaman DÖNÜŞ TİPİ olan ve son generic parametresi <TResult> olan hazır delege hangisidir?", a: ["Action", "Func", "Predicate", "Event"], correct: 1, study: "Func" },
          { q: "List.FindAll() veya LINQ Where() gibi filtreleme metotlarında koşul testi için kullanılan, daima 'bool' dönen delege türü nedir?", a: ["Predicate", "Action", "Func", "Multicast"], correct: 0, study: "Predicate" },
          { q: "Bir delegate nesnesine (+ ve += operatörleriyle) birden fazla metot eklenmesine ve tek çağrıda hepsinin çalışmasına ne ad verilir?", a: ["Polymorphism", "Multicast Delegate", "Async Invoke", "Overloading"], correct: 1, study: "Multicast delegate" }
        ]
      },
      {
        name: "Lambda Expressions ve LINQ",
        theory: "Lambda (=>) ifadeleri, isimsiz metotlar (Anonymous Methods) yazmanın en kısa yoludur ('goes to' olarak okunur). LINQ (Language Integrated Query), C# kodunun içine gömülü, diziler/koleksiyonlar veya veritabanları üzerinde SQL tarzı sorgular yazmamızı sağlayan devasa bir mimaridir. İki syntax'ı vardır: Query Syntax (SQL'e benzer) ve Method Syntax (Lambda kullanır). Deferred Execution (Ertelenmiş Çalıştırma) özelliği sayesinde, sonuç .ToList() gibi bir komutla materialze edilene kadar LINQ sorgusu çalıştırılmaz.",
        interviewQuestion: {
          q: "IQueryable ile IEnumerable arasındaki fark nedir?",
          a: "IEnumerable bellekteki (RAM) veriler üzerinde sorgulama yapar; veritabanı sorgularında kullanılırsa tüm tabloyu RAM'e çeker, sonra filtreler (Büyük veri kaybı). IQueryable ise sorguyu bir 'Expression Tree' olarak tutar ve veritabanına SQL sorgusu olarak gönderir (Örn: SELECT * WHERE). Sadece filtrelenmiş küçük veri RAM'e gelir."
        },
        examples: [
          { label: "LINQ Filtering & Projection", code: "var users = new[] { new {Name=\"A\", Age=20}, new {Name=\"B\", Age=15} };\n// Yaşı 18'den büyük olanların SADECE İSİMLERİNİ (Projection) al\nvar adults = users.Where(u => u.Age > 18).Select(u => u.Name);" }
        ],
        practiceCode: `using System;\nusing System.Linq;\n\npublic class Program {\n  public static void Main() {\n    int[] scores = { 90, 75, 40, 100, 55 };\n    \n    var passed = scores.Where(s => s >= 50).OrderByDescending(s => s);\n    \n    Console.WriteLine("Geçenlerin En Yüksek Notu: " + passed.First());\n  }\n}`,
        quiz: [
          { q: "İsimsiz (Anonymous) metotlar yazmak için kullanılan '=>' operatörünün adı nedir?", a: ["Arrow", "Lambda", "Pointer", "Delegate"], correct: 1, study: "Lambda expressions" },
          { q: "LINQ'da koşula göre koleksiyondaki verileri FİLTRELEYEN (örneğin SQL'deki WHERE komutu) metot hangisidir?", a: ["Select", "OrderBy", "Where", "GroupBy"], correct: 2, study: "Filtering" },
          { q: "LINQ'da bir veri tipini başka bir veri tipine dönüştürmeye (Örn: User objesinden sadece Name string'ini çekmeye) ne denir?", a: ["Filtering", "Sorting", "Projection (Select)", "Aggregation"], correct: 2, study: "Projection" },
          { q: "Aşağıdakilerden hangisi bir LINQ Aggregation (Kümeleme/Hesaplama) metodu DEĞİLDİR?", a: ["Sum()", "Count()", "Average()", "Where()"], correct: 3, study: "Aggregation" },
          { q: "from x in list where x > 5 select x; şeklindeki yazım formatına ne ad verilir?", a: ["Method Syntax", "Query Syntax", "Lambda Syntax", "SQL Syntax"], correct: 1, study: "LINQ query syntax" }
        ]
      }
    ]
  },
  {
    title: "6. ASENKRON MİMARİ VE MULTITHREADING",
    topics: [
      {
        name: "Asenkron Programlama (Async / Await) ve Task",
        theory: "Asenkron mimari, uzun süren G/Ç (I/O) işlemlerinde (veritabanı sorgusu, API isteği, dosya okuma) ana iş parçacığının (Main Thread) kilitlenmesini (bloklanmasını) engeller. Bir metot 'async' olarak işaretlenir ve dönüş tipi olarak 'Task' veya 'Task<T>' alır. Metot içindeki uzun süren işlemin başına 'await' yazıldığında, sistem sonucu beklerken Thread'i serbest bırakır ve uygulamanın donmasını (örneğin UI'ın kitlenmesini) önler.",
        interviewQuestion: {
          q: "Task.Run() ile async/await kullanımı arasındaki fark nedir?",
          a: "Task.Run(), CPU-bound (yoğun işlemci gerektiren algoritmalar vb.) işlemler için ThreadPool'dan yeni bir Worker Thread alır ve orada çalıştırır. async/await ise I/O-bound (Ağ/Disk bekleme) işlemler içindir, yeni bir Thread yaratmaz, var olan Thread'i I/O işlemi bitene kadar başka işler yapması için serbest bırakır."
        },
        examples: [
          { label: "Asenkron Metot İmzası", code: "public async Task<int> FetchDataAsync() {\n  await Task.Delay(1000); // 1 saniye bloklamadan bekle\n  return 200;\n}" }
        ],
        practiceCode: `using System;\nusing System.Threading.Tasks;\n\npublic class Program {\n  public static async Task Main() {\n    Console.WriteLine("API İsteği başlatıldı...");\n    await Task.Delay(500); // Simülasyon\n    Console.WriteLine("Veri başarıyla çekildi.");\n  }\n}`,
        quiz: [
          { q: "Değer döndürmeyen (void) bir metodun asenkron versiyonunda dönüş tipi olarak ne kullanılmalıdır?", a: ["void", "Task", "async", "Thread"], correct: 1, study: "Task" },
          { q: "Asenkron bir operasyonun bitmesini beklerken mevcut thread'i serbest bırakan (kilitlemeyen) anahtar kelime nedir?", a: ["yield", "wait", "await", "lock"], correct: 2, study: "Await" },
          { q: "Ağır bir CPU işlemini ana iş parçacığından ayırıp arka plandaki ThreadPool'da (Worker Thread) çalıştırmak için ne kullanılır?", a: ["Task.Run()", "await", "async", "Thread.Sleep()"], correct: 0, study: "Parallel programming" },
          { q: "ASP.NET Core gibi Web API projelerinde veritabanı sorgularında (ör: ToListAsync) neden asenkron metotlar zorunludur?", a: ["Kod daha kısa olduğu için", "Sunucudaki Thread'lerin bloklanıp yeni gelen istekleri karşılayamaz hale gelmesini (Thread Starvation) önlemek için", "Hataları gizlemek için", "Güvenlik için"], correct: 1, study: "Async/Await Mimari Avantajı" },
          { q: "Asenkron bir metodun içinde .Result veya .Wait() çağırmanın en büyük tehlikesi nedir?", a: ["Uygulamayı hızlandırır", "Derleme hatası verir", "Deadlock (Ölümcül Kilitlenme) yaratabilir", "Hafızayı temizler"], correct: 2, study: "Async" }
        ]
      },
      {
        name: "Multithreading, Reflection ve Güvenlik",
        theory: "Multithreading, aynı süreç (Process) içinde birden fazla iş parçacığının (Thread) paralel çalışmasıdır. 'Parallel' sınıfı for/foreach döngülerini tüm işlemci çekirdeklerine dağıtır. 'Reflection', C# kodunun çalışma zamanında (Runtime) kendi tip bilgilerini (Class, Method, Property) inceleyebilmesini ve dynamically (dinamik) olarak metot çalıştırabilmesini sağlar. Attributes ([Obsolete] gibi) sınıflara meta veri ekler. Güvenlik tarafında ise Auth (Authentication-Kimlik Doğrulama) ve AuthZ (Authorization-Yetkilendirme) mimarileri, ayrıca Cryptography (Şifreleme/Hashing) yer alır.",
        interviewQuestion: {
          q: "Authentication ve Authorization arasındaki fark nedir?",
          a: "Authentication (Kimlik Doğrulama) kullanıcının KİM olduğunu doğrular (Giriş yapma, şifre sorma). Authorization (Yetkilendirme) ise kimliği doğrulanmış bu kullanıcının sistemde NELERE ERİŞEBİLECEĞİNİ (Admin mi, standart kullanıcı mı?) belirler."
        },
        examples: [
          { label: "Reflection ile Tip Analizi", code: "Type t = typeof(string);\nConsole.WriteLine(\"Metot Sayısı: \" + t.GetMethods().Length);" },
          { label: "Parallel For (CPU Çekirdeklerini Kullanma)", code: "using System.Threading.Tasks;\nParallel.For(0, 100, i => {\n  // Çoklu çekirdekte eşzamanlı çalışır\n});" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  // Custom Attribute tanımlaması\n  [Obsolete("Bu metot eskidi, yeni versiyonunu kullanın!")]\n  public static void OldMethod() { }\n\n  public static void Main() {\n    OldMethod(); // Derleyici uyarı verecektir.\n    Console.WriteLine("Sistem Güvenlik Analizi: Aktif");\n  }\n}`,
        quiz: [
          { q: "Bir C# sınıfının, metodunun veya properties'inin çalışma zamanında (Runtime) incelenmesini ve dinamik olarak çalıştırılmasını sağlayan mekanizma nedir?", a: ["Injection", "Reflection", "Cryptography", "Serialization"], correct: 1, study: "Reflection" },
          { q: "Sınıfların, metotların veya property'lerin üzerine köşeli parantez ([Key], [Required]) ile yazılan ve yapıya Metadata (Ek bilgi) ekleyen yapı nedir?", a: ["Attributes", "Delegates", "Events", "Generics"], correct: 0, study: "Attributes" },
          { q: "Çoklu çekirdekli (Multi-core) işlemcilerde, bir döngünün adımlarını çekirdeklere dağıtarak aynı anda işlenmesini sağlayan .NET sınıfı hangisidir?", a: ["Thread", "Task", "Parallel", "Async"], correct: 2, study: "Parallel programming" },
          { q: "Sisteme giriş yapan kullanıcının 'Admin' yetkisine sahip olup olmadığını kontrol etme işlemine ne ad verilir?", a: ["Authentication", "Authorization", "Cryptography", "Reflection"], correct: 1, study: "Authorization" },
          { q: "Kullanıcı şifrelerini veritabanında düz metin (plain-text) yerine geri döndürülemez bir algoritmaya sokarak saklamaya (SHA-256 vb.) ne ad verilir?", a: ["Hashing (Cryptography)", "Encoding", "Serialization", "Boxing"], correct: 0, study: "Cryptography" }
        ]
      }
    ]
  },
  {
    title: "7. VERİTABANI VE ENTITY FRAMEWORK (ORM)",
    topics: [
      {
        name: "ADO.NET ve Temel SQL",
        theory: "Veritabanı işlemleri .NET'te geleneksel olarak ADO.NET kullanılarak yapılır. SqlConnection ile bağlantı açılır, SqlCommand ile SQL sorguları ('SELECT', 'INSERT', 'UPDATE') gönderilir ve SqlDataReader ile veriler satır satır okunur. Güvenlik açığı olan SQL Injection'dan korunmak için veriler direkt SQL string'i içine değil, 'Parameters' nesnesi kullanılarak yollanmalıdır.",
        interviewQuestion: {
          q: "DataReader ve DataAdapter (DataSet) arasındaki mimari fark nedir?",
          a: "DataReader bağlı (Connected) bir mimaridir; veriyi ileri yönlü (forward-only) ve salt okunur okur, işlem bitene kadar veritabanı bağlantısı açık kalmak zorundadır (Çok hızlıdır). DataAdapter ise bağlantısız (Disconnected) çalışır; tüm veriyi DB'den çeker, DataSet'e (RAM'e) kopyalar ve bağlantıyı hemen kapatır."
        },
        examples: [
          { label: "ADO.NET Parametreli Sorgu", code: "using var cmd = new SqlCommand(\"SELECT * FROM Users WHERE Id = @id\", conn);\ncmd.Parameters.AddWithValue(\"@id\", 1);\nusing var reader = cmd.ExecuteReader();" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    // Veritabanı Connection String Simülasyonu\n    string connString = "Server=myServer;Database=myDB;User Id=myUser;Password=myPassword;";\n    Console.WriteLine("Bağlantı Dizesi (Connection String) Hazırlandı.");\n  }\n}`,
        quiz: [
          { q: "C#'ın veritabanları (SQL Server vb.) ile iletişim kurmasını sağlayan temel çekirdek (Low-level) kütüphanesine ne ad verilir?", a: ["Entity Framework", "ADO.NET", "LINQ", "Dapper"], correct: 1, study: "ADO.NET" },
          { q: "ADO.NET'te veritabanından dönen satırları salt-okunur (read-only) ve ileri yönlü (forward-only) olarak çok hızlı okuyan sınıf hangisidir?", a: ["DataAdapter", "DataSet", "DataReader", "DataTable"], correct: 2, study: "DataReader" },
          { q: "Kullanıcıdan alınan verilerin SQL sorgusuna doğrudan metin birleştirme (+) ile yazılması sonucu oluşan ciddi güvenlik zafiyetinin adı nedir?", a: ["SQL Formatting", "SQL Injection", "XSS", "CSRF"], correct: 1, study: "Güvenlik" },
          { q: "Veritabanı sunucusuna bağlanmak için gerekli olan adres, kullanıcı adı ve şifre bilgilerini tutan metne ne ad verilir?", a: ["Connection String", "App Settings", "Host URL", "Query String"], correct: 0, study: "SQL bağlantısı" },
          { q: "Bağlantısız (Disconnected) mimaride çalışan ve veritabanı tablolarının bellekteki (RAM) kopyasını tutan ADO.NET nesnesi nedir?", a: ["Command", "DataReader", "DataSet", "Connection"], correct: 2, study: "DataSet" }
        ]
      },
      {
        name: "Entity Framework Core (ORM)",
        theory: "Entity Framework Core (EF Core), Microsoft'un Object-Relational Mapper (ORM) aracıdır. Veritabanındaki tabloları C# Class'larına (Entity), sütunları ise Property'lere dönüştürür. Geliştirici SQL yazmak yerine LINQ kullanarak nesneler üzerinden sorgu atar, EF Core bunu arka planda optimize edilmiş SQL'e çevirir. 'DbContext' veritabanını, 'DbSet' ise tabloları temsil eder. Code-First yaklaşımında önce C# sınıfları yazılır, ardından 'Migration' araçlarıyla bu sınıflardan SQL veritabanı otomatik üretilir.",
        interviewQuestion: {
          q: "EF Core'da 'Lazy Loading' ile 'Eager Loading' (Include) arasındaki fark nedir? Neden N+1 problemi oluşur?",
          a: "Lazy Loading, ilişkili verileri (örneğin bir Yazarın Kitaplarını) sadece onlara erişildiği (kodda çağrıldığı) anda veritabanından çeker. Bu, döngü içinde kullanıldığında her adımda yeni bir SQL sorgusu atılmasına (N+1 problemi) sebep olur. Eager Loading ise .Include() metodu ile ilişkili verileri baştan, tek bir SQL JOIN sorgusu ile çekerek performansı korur."
        },
        examples: [
          { label: "DbContext Tanımlama", code: "public class AppDbContext : DbContext {\n  public DbSet<User> Users { get; set; }\n  protected override void OnConfiguring(DbContextOptionsBuilder ob) {\n    ob.UseSqlServer(\"Bağlantı\");\n  }\n}" },
          { label: "EF Core LINQ Sorgusu", code: "// SELECT * FROM Users WHERE Age > 18\nvar adults = context.Users.Where(u => u.Age > 18).ToList();" }
        ],
        practiceCode: `using System;\n\n// Code-First Entity Sınıfı\npublic class Engineer {\n  public int Id { get; set; }\n  public string TechStack { get; set; }\n}\n\npublic class Program {\n  public static void Main() {\n    Console.WriteLine("Migration Komutu: dotnet ef migrations add InitialCreate");\n    Console.WriteLine("Update Komutu: dotnet ef database update");\n  }\n}`,
        quiz: [
          { q: "Nesne Yönelimli diller (C#) ile İlişkisel Veritabanları (SQL) arasında köprü kuran sistemlere genel olarak ne ad verilir?", a: ["API", "ORM (Object-Relational Mapping)", "MVC", "JSON"], correct: 1, study: "ORM" },
          { q: "Entity Framework Core'da veritabanı bağlantısını ve tabloların konfigürasyonunu yöneten temel sınıf hangisidir?", a: ["DbSet", "DbConnection", "DbContext", "DbCommand"], correct: 2, study: "DbContext" },
          { q: "EF Core'da yazılan C# sınıflarındaki değişiklikleri analiz edip, bunları SQL tarafında tablo güncellemelerine dönüştüren sisteme ne ad verilir?", a: ["Mapping", "Migration", "Seeding", "Routing"], correct: 1, study: "Migration" },
          { q: "Önce veritabanının tasarlanıp, ardından C# sınıflarının veritabanından (Scaffold komutuyla) otomatik oluşturulduğu yaklaşıma ne denir?", a: ["Code First", "Model First", "Database First", "API First"], correct: 2, study: "Database First" },
          { q: "Bir Entity sınıfının, veritabanında bir tabloya karşılık gelmesi için DbContext içinde hangi generic özellikle belirtilmesi gerekir?", a: ["List<T>", "DbSet<T>", "IQueryable<T>", "Table<T>"], correct: 1, study: "DbSet" }
        ]
      }
    ]
  },
  {
    title: "8. ASP.NET CORE WE APİ VE MİMARİ",
    topics: [
      {
        name: "ASP.NET Core, Middleware ve Web API",
        theory: "ASP.NET Core, yüksek performanslı, çapraz platform web ve API geliştirme framework'üdür. Web API, JSON formatında haberleşen RESTful hizmetler sunar. Projenin kalbindeki 'Dependency Injection' (DI) konteyneri nesne yaşam döngülerini (Transient, Scoped, Singleton) yönetir. Gelen her HTTP isteği, Pipeline'dan (Middleware zincirinden) geçer. Örneğin İstek -> Log Middleware -> Auth Middleware -> Controller -> Yanıt şeklinde ilerler. Model Binding, HTTP'den gelen JSON verisini C# nesnesine bağlar.",
        interviewQuestion: {
          q: "Dependency Injection (DI) bağlamında Transient, Scoped ve Singleton arasındaki farklar nelerdir?",
          a: "Transient: İstenen her nesne için bellekte yeni bir instance (örnek) yaratılır. \nScoped: Aynı HTTP Request (istek) boyunca aynı instance kullanılır, istek bitince nesne ölür (Veritabanı bağlamları için idealdir). \nSingleton: Uygulama ayağa kalktığında bir kez üretilir ve uygulama kapanana kadar tüm kullanıcılar/istekler aynı instance'ı kullanır (Önbellek, Logger için idealdir)."
        },
        examples: [
          { label: "Özel Middleware (Ara Yazılım)", code: "app.Use(async (context, next) => {\n  Console.WriteLine(\"İstek Geldi\");\n  await next.Invoke(); // Sıradaki middleware'e geç\n  Console.WriteLine(\"Yanıt Döndü\");\n});" },
          { label: "Controller ve Dependency Injection", code: "public class UserController : ControllerBase {\n  private readonly IUserService _service;\n  // Constructor Injection\n  public UserController(IUserService service) { _service = service; }\n}" }
        ],
        practiceCode: `using System;\n\npublic class Program {\n  public static void Main() {\n    // Routing Simülasyonu\n    string method = "GET";\n    string route = "/api/developers";\n    \n    if(method == "GET" && route.Contains("/api")) {\n        Console.WriteLine("{ status: 200, data: ['Ronahi', 'Backend Developer'] }");\n    }\n  }\n}`,
        quiz: [
          { q: "Kullanıcıdan gelen HTTP isteğini karşılayan ve işleyen, URL'lere karşılık gelen sınıflara MVC/API mimarisinde ne ad verilir?", a: ["Model", "View", "Controller", "Service"], correct: 2, study: "MVC/API Mimarisi" },
          { q: "ASP.NET Core uygulamasında HTTP istek/yanıt döngüsünde (pipeline) araya girip işlem yapan (Örn: Hata yakalama, Yetkilendirme) yazılım parçalarına ne denir?", a: ["Routing", "Middleware", "Model Binding", "Dependency Injection"], correct: 1, study: "Middleware" },
          { q: "Aynı HTTP Request'i boyunca her talep edildiğinde AYNI NESNEYİ veren, ancak farklı isteklerde YENİ NESNE üreten DI Service yaşam döngüsü nedir?", a: ["Transient", "Singleton", "Scoped", "Static"], correct: 2, study: "Dependency Injection" },
          { q: "Client'tan (İstemciden) gelen JSON verisinin, Controller tarafında otomatik olarak bir C# sınıfına dönüştürülmesi işlemine ne ad verilir?", a: ["Routing", "Model Binding", "Validation", "Casting"], correct: 1, study: "Model Binding" },
          { q: "Controller üzerine yazılan ve hangi URL üzerinden istek alacağını belirleyen attribute ([...]) nedir?", a: ["Route", "Get", "Authorize", "Bind"], correct: 0, study: "Routing" }
        ]
      }
    ]
  },
  {
    title: "9. YAZILIM TASARIMI, TEST VE DAĞITIM",
    topics: [
      {
        name: "SOLID, Design Patterns ve Unit Test",
        theory: "Profesyonel yazılım, sürdürülebilir (Maintainable) olmalıdır. SOLID (S: Single Responsibility, O: Open/Closed, L: Liskov Substitution, I: Interface Segregation, D: Dependency Inversion) kodun kokuşmasını önleyen temel prensiplerdir. 'Repository Pattern' veritabanı işlemlerini soyutlar, 'Unit of Work' transaction'ları tek merkezden yönetir. Yazılan kodun doğruluğu 'Unit Test'ler (xUnit, NUnit) ile kanıtlanır. Test sırasında gerçek veritabanı yerine sahte objeler yaratmak için 'Mocking' (Moq framework) kullanılır.",
        interviewQuestion: {
          q: "Repository Pattern kullanmanın projeye sağladığı mimari fayda nedir?",
          a: "Repository Pattern, veri erişim katmanını (Data Access) iş mantığından (Business Logic) soyutlar. Bu sayede, yarın EF Core yerine Dapper'a veya SQL Server yerine MongoDB'ye geçmek istenirse, Controller veya Servis katmanında kod değişikliği yapılmasına gerek kalmaz. Ayrıca sahte veri (Mocking) basılarak kodun Unit Test edilmesini kolaylaştırır."
        },
        examples: [
          { label: "xUnit ile Birim Testi (Unit Testing)", code: "[Fact]\npublic void Topla_IkiSayi_DogruSonucDonmeli() {\n  // Arrange (Hazırlık)\n  var calc = new Calculator();\n  // Act (Eylem)\n  var result = calc.Topla(5, 5);\n  // Assert (Doğrulama)\n  Assert.Equal(10, result);\n}" }
        ],
        practiceCode: `using System;\n\n// SOLID: Single Responsibility Principle (Tek Sorumluluk)\n// Rapor oluşturucu SADECE rapor oluşturur, DB'ye kaydetmez.\npublic class ReportGenerator {\n  public string Generate() => "Rapor Verisi";\n}\n\npublic class ReportSaver {\n  public void Save(string data) => Console.WriteLine("Veritabanına Kaydedildi: " + data);\n}\n\npublic class Program {\n  public static void Main() {\n    var gen = new ReportGenerator();\n    var sav = new ReportSaver();\n    sav.Save(gen.Generate());\n  }\n}`,
        quiz: [
          { q: "Bir sınıfın değişmek için YALNIZCA BİR sebebi (tek bir görevi) olması gerektiğini savunan SOLID prensibi hangisidir?", a: ["Open/Closed", "Single Responsibility (SRP)", "Liskov Substitution", "Dependency Inversion"], correct: 1, study: "SOLID prensipleri" },
          { q: "Veritabanı (Data Access) işlemlerini Controller/Service katmanından soyutlayarak, veriye standart bir Interface üzerinden erişmeyi sağlayan tasarım deseni nedir?", a: ["Singleton", "Observer", "Repository Pattern", "Factory"], correct: 2, study: "Design Patterns" },
          { q: "Geliştirdiğimiz metotların beklenen sonucu verip vermediğini izole bir şekilde (bağımlılıksız) test etmeye ne ad verilir?", a: ["Integration Testing", "Unit Testing (Birim Testi)", "Load Testing", "UI Testing"], correct: 1, study: "Unit testing" },
          { q: "Unit Test yazarken, metoda parametre olarak gönderilen veritabanı veya dış API bağlantılarını taklit eden (sahte) objeler oluşturma işlemine ne ad verilir?", a: ["Mocking", "Boxing", "Casting", "Tracing"], correct: 0, study: "Mocking" },
          { q: "Projeyi geliştirme ortamından çıkartıp, çalışmaya hazır (derlenmiş ve optimize edilmiş) paket (dll, exe) haline getirme komutu nedir?", a: ["dotnet run", "dotnet build", "dotnet test", "dotnet publish"], correct: 3, study: "Publish" }
        ]
      }
    ]
  },
  {
    title: "10. FİNAL SERTİFİKASYONU",
    isFinal: true,
    topics: [
      {
        name: "Kıdemli Mühendislik Final Sınavı",
        theory: "Bu bölüm, C# ve Yazılım Mühendisliği alanındaki tüm teorik, mimari ve pratik bilginizi sınayacağınız Akademik Final Sertifikasyonudur. Başarılar dileriz.",
      questions: [
  { 
    q: "1. C# mimarisinde 'Heap' ve 'Stack' arasındaki temel fark nedir?", 
    a: [
      "Stack LIFO yapısıyla statiktir, Heap dinamik yönetim içindir.", 
      "Stack sadece referans tiplerini saklamak için tahsis edilir.", 
      "Heap bellek alanı yapısal olarak Stack'ten daha hızlı çalışır.", 
      "Stack alanındaki veriler Garbage Collector tarafından temizlenir."
    ], 
    correct: 0, 
    study: "Bellek Yönetimi" 
  },
  { 
    q: "2. C#'ta bir 'struct' ile 'class' arasındaki temel fark aşağıdakilerden hangisidir?", 
    a: [
      "Struct'lar değer tipidir (Value Type) ve Stack'te yaşar, class'lar referans tipidir ve Heap'te yaşar.", 
      "Class'lar sadece statik üyeler içerebilirken struct'lar dinamik üyeler tutar.", 
      "Struct'lar her zaman heap belleğinde saklanır ve referans kopyalaması yapar.", 
      "Struct'lar çoklu kalıtımı desteklerken class'lar kalıtımı kesinlikle desteklemez."
    ], 
    correct: 0, 
    study: "Değer ve Referans Tipleri" 
  },
  { 
    q: "3. Bir metodun 'Polymorphism' kuralları gereği alt sınıfta ezilebilmesi için base sınıfta hangi anahtar kelimeyle işaretlenmesi gerekir?", 
    a: [
      "sealed", 
      "virtual", 
      "static", 
      "private"
    ], 
    correct: 1, 
    study: "Çok Biçimlilik" 
  },
  { 
    q: "4. LINQ sorgularında 'Deferred Execution' (Ertelenmiş Çalıştırma) ne anlama gelir?", 
    a: [
      "Sorgu yazıldığı an arka planda asenkron olarak çalıştırılır.", 
      "Sorgu, .ToList() veya foreach gibi iterate edilene (tetiklenene) kadar çalışmaz.", 
      "Sorgu optimizasyon için sadece ilişkisel veritabanı sunucusunda derlenir.", 
      "Sorgunun çalışma zamanındaki yürütme önceliği çöp toplayıcıya devredilir."
    ], 
    correct: 1, 
    study: "LINQ Mimarisi" 
  },
  { 
    q: "5. IDisposable arayüzünün (ve using bloğunun) temel amacı nedir?", 
    a: [
      "Yazılan kodun derleme zamanındaki (compile-time) hızını artırmak.", 
      "Unmanaged kaynakların (Dosya, DB bağlantısı) bellekten temizlenmesini Garbage Collector'ı beklemeden manuel olarak sağlamak.", 
      "Heap üzerindeki nesneleri derinlemesine (deep-copy) klonlamak.", 
      "Sınıfın dış dünyadan kalıtım almasını engellemek ve mühürlemek."
    ], 
    correct: 1, 
    study: "Kaynak Yönetimi" 
  },
  { 
    q: "6. C#'ta 'Diamond Problem' neden kaynaklanır ve nasıl çözülür?", 
    a: [
      "Çoklu kalıtım (Multiple Inheritance) desteklenmez; bu ihtiyaç Arayüzler (Interface) kullanılarak çözülür.", 
      "Bellek sızıntısı (Memory Leak) nedeniyle oluşur; Garbage Collector ile otomatik çözülür.", 
      "İç içe döngülerin kilitlenmesi nedeniyle oluşur; break komutuyla çözülür.", 
      "Aynı namespace altında aynı isimli sınıfların çakışmasıyla oluşur; alias ile çözülür."
    ], 
    correct: 0, 
    study: "Kalıtım Mimarisi" 
  },
  { 
    q: "7. CLR (Common Language Runtime) nedir?", 
    a: [
      "Veritabanı sorgularını optimize eden bir SQL katman motorudur.", 
      ".NET uygulamasını işletim sistemi üzerinde yürüten, IL kodunu makine koduna çeviren ve belleği yöneten sanal makinedir.", 
      "Tasarım desenlerini (Design Patterns) otomatik uygulayan bir mimari araçtır.", 
      "Front-end ile back-end arasındaki veri transferini şifreleyen güvenlik protokolüdür."
    ], 
    correct: 1, 
    study: ".NET Çalışma Zamanı" 
  },
  { 
    q: "8. Boxing ve Unboxing işlemleri bellekte nerede gerçekleşir?", 
    a: [
      "Her iki işlem de sadece Stack bellek bölgesinde yürütülür.", 
      "Her iki işlem de sadece Heap bellek bölgesinde yürütülür.", 
      "Değer tipinin Heap'e kopyalanması (Boxing) ve Heap'teki değerin tekrar Stack'e alınması (Unboxing) şeklinde gerçekleşir.", 
      "İşlemci kayıtçılarında (Registers) geçici tampon veri olarak saklanır."
    ], 
    correct: 2, 
    study: "Bellek Operasyonları" 
  },
  { 
    q: "9. 'sealed' anahtar kelimesi bir sınıfa uygulandığında derleyici ne yapar?", 
    a: [
      "Sınıf içindeki metotların alt sınıflarda ezilmesini (override) zorunlu kılar.", 
      "O sınıfın kalıtım (inheritance) yoluyla miras alınmasını kesinlikle engeller.", 
      "Sınıfı dış ağlara transfer etmek için otomatik olarak JSON formatına dönüştürür.", 
      "Sınıfın sadece tek bir instance'a (Singleton) sahip olmasını garanti eder."
    ], 
    correct: 1, 
    study: "Sınıf Sınırlandırmaları" 
  },
  { 
    q: "10. Asenkron programlamada 'Deadlock' (kilitlenme) riskini ne artırır?", 
    a: [
      "Metot gövdelerinde kurallara uygun asenkron 'await' yapısının kullanılması.", 
      "Asenkron metotlar içinde .Result veya .Wait() gibi thread bloklayıcı (senkron) çağrıların kullanılması.", 
      "Arka plan görevleri için Task.Run() fonksiyonunun tercih edilmesi.", 
      "Dönüş tipi olarak asenkron yapılarda Task yerine ValueTask kullanılması."
    ], 
    correct: 1, 
    study: "Asenkron Optimizasyon" 
  },
  { 
    q: "11. Dependency Injection (DI) mimarisinde Singleton ile Scoped arasındaki fark nedir?", 
    a: [
      "İki yaşam döngüsü arasında mimari ve bellek yönetimi açısından hiçbir fark yoktur.", 
      "Singleton tüm uygulama yaşamı boyunca 1 kez oluşturulur; Scoped ise gelen her HTTP isteği (Request) için 1 kez oluşturulur.", 
      "Scoped servisler Singleton servislere göre bellekte her zaman daha uzun süre canlı kalır.", 
      "Singleton sadece static sınıfları enjekte etmek için tasarlanmış kısıtlı bir yapıdır."
    ], 
    correct: 1, 
    study: "Bağımlılık Enjeksiyonu" 
  },
  { 
    q: "12. C#'ta 'var' anahtar kelimesi kullanıldığında nesnenin tipi ne zaman belirlenir?", 
    a: [
      "Uygulama sunucu üzerinde ayağa kalkıp çalışma zamanına (Runtime) geçtiğinde.", 
      "Derleme zamanında (Compile-time) değerin atandığı anda kesin (statically typed) olarak belirlenir.", 
      "JavaScript mimarisindeki gibi tamamen dinamik ve değişken tipler (dynamic) oluşturulduğunda.", 
      "Veritabanından ilgili satır verisi mapping operasyonuyla çekildiği esnada."
    ], 
    correct: 1, 
    study: "Tip Belirleme" 
  },
  { 
    q: "13. Garbage Collector (GC) nesne silme işlemine başladığında nesnenin içindeki temizlik operasyonu için ilk olarak nesnenin hangi metodunu çağırır?", 
    a: [
      "Sınıfın içinde implemente edilmiş olan standart Dispose() metodunu.", 
      "Bellekten düşecek nesneye ait Finalizer / Destructor (~ClassName) yapısını.", 
      "Uygulamanın ana giriş noktası olan global statik Main() metodunu.", 
      "Bellek tahsisatını (Allocation) tetikleyen Init() constructor metodunu."
    ], 
    correct: 1, 
    study: "Bellek Yönetimi" 
  },
  { 
    q: "14. IEnumerable ve IQueryable koleksiyonları arasındaki temel performans farkı nedir?", 
    a: [
      "IEnumerable veri tabanı mimarisinde IQueryable yapısına göre her zaman daha optimize SQL üretir.", 
      "IEnumerable veriyi filtrelemeden önce belleğe (RAM) çeker; IQueryable ise filtreleme kodunu SQL sorgusuna çevirip veritabanında çalıştırır.", 
      "IQueryable ham verileri işlemek için IEnumerable yapısına göre RAM üzerinde daha fazla ek alan işgal eder.", 
      "IEnumerable yapısı asenkron veritabanı mimarilerinde (EF Core) kesinlikle kullanılamaz."
    ], 
    correct: 1, 
    study: "Veri Sorgulama" 
  },
  { 
    q: "15. Partial class mimarisinin yazılımdaki temel varlık amacı nedir?", 
    a: [
      "Henüz tam olarak tamamlanmamış, eksik sözdizimine sahip sınıfları derlemek.", 
      "Büyük bir sınıfı birden fazla fiziksel dosyaya (.cs) bölerek takım çalışmasını kolaylaştırmak ve auto-generated kodları manuel kodlardan ayırmak.", 
      "Sınıfın sadece tek bir metottan ve sadece statik üyelerden oluşmasını zorunlu kılmak.", 
      "Sınıf verilerinin dış dünyadan tamamen kapsüllenerek (encapsulate) gizlenmesini sağlamak."
    ], 
    correct: 1, 
    study: "Sınıf Tasarımı" 
  },
  { 
    q: "16. Extension Method (Genişletme Metodu) yazarken dikkat edilmesi gereken sözdizimi kuralı nedir?", 
    a: [
      "Metot static bir sınıfın içinde olmalı, static bir metot olmalı ve ilk parametresinde 'this' keyword'ü almalıdır.", 
      "Metot kalıtım (inheritance) yoluyla doğrudan base sınıfa yeni bir işlev eklemelidir.", 
      "Metot kesinlikle abstract bir yapıda tasarlanmalı ve virtual olarak işaretlenmelidir.", 
      "Metot sadece değer tiplerini (struct) genişletebilmeli, sınıf yapılarıyla kullanılmamalıdır."
    ], 
    correct: 0, 
    study: "Metot Genişletme" 
  },
  { 
    q: "17. 'ref' ve 'out' anahtar kelimelerinin ortak noktası ve en büyük farkı nedir?", 
    a: [
      "İkisi de nesneleri değer tipi yapar. Farkı, ref parametresinin out'a göre çok daha hızlı çalışmasıdır.", 
      "İkisi de metota değer değil referans gönderir. Ancak 'ref' için değişkenin önceden ilk değeri (init) alması zorunludur, 'out' için metodun içinde değer atanması zorunludur.", 
      "İkisi de Heap bölgesini adresler. out parametresi sadece tam sayı (int) veri tipleriyle sınırlandırılmıştır.", 
      "İkisi de sadece asenkron metotlarda veri taşımak amacıyla geliştirilmiş modern yapılardır."
    ], 
    correct: 1, 
    study: "Parametre Yönetimi" 
  },
  { 
    q: "18. C# 9.0 ile gelen 'Record' tipini klasik 'Class' tipinden ayıran ve onu DTO (Data Transfer Object) olarak mükemmel yapan özellik nedir?", 
    a: [
      "Klasik sınıflara göre işlemci çekirdeklerini otomatik olarak asenkron çalıştırması.", 
      "Value-based equality (Değer bazlı eşitlik) sunması. Yani iki record'un property değerleri aynıysa == sorgusu referanslarına bakmaksızın true döner.", 
      "Referans tipi olmasına rağmen verilerini Heap yerine doğrudan hızlı Stack bölgesinde saklaması.", 
      "Kalıtım (inheritance) hiyerarşisinde arayüzlerin (interface) yerini tamamen alabilmesi."
    ], 
    correct: 1, 
    study: "Modern Veri Tipleri" 
  },
  { 
    q: "19. SOLID prensiplerindeki 'O' (Open/Closed Principle) neyi savunur?", 
    a: [
      "Veritabanı bağlantı havuzunun (Connection Pool) sürekli olarak açık tutulması gerektiğini.", 
      "Yazılım varlıkları (sınıflar, modüller) gelişime AÇIK, var olan kodları değiştirmeye (değişikliğe) KAPALI olmalıdır.", 
      "Projenin kaynak kodlarının tüm dış kütüphanelere açık kaynak (open source) olarak sunulmasını.", 
      "Arayüz implementasyonlarının tek bir merkezden türetilip kapatılması gerektiğini."
    ], 
    correct: 1, 
    study: "SOLID Prensipleri" 
  },
  { 
    q: "20. Constructor (Yapıcı Metot) hakkında hangisi doğrudur?", 
    a: [
      "Geriye değer döndürmediği için imzasında dönüş tipi void olarak yazılmalıdır.", 
      "Sınıf instance'ı (new) yaratıldığında sadece bir kere çalışır ve dönüş tipi bildirilmez.", 
      "İstendiği zaman sınıf dışından nesne adı üzerinden manuel olarak tekrar çağrılabilir.", 
      "Sadece static olarak tasarlanmış sınıfların içinde aşırı yüklenebilir (overload)."
    ], 
    correct: 1, 
    study: "Sınıf Yapısı" 
  },
  { 
    q: "21. 'Abstract' bir sınıf ile ilgili aşağıdakilerden hangisi DOĞRUDUR?", 
    a: [
      "'new' keyword'ü ile doğrudan çalışma zamanında (Runtime) nesnesi oluşturulamaz.", 
      "İçerisinde yer alan tüm metotların gövdeleri boş (kodsuz) olmak zorundadır.", 
      "Bellek optimizasyonu açısından sadece statik ve sabit metotlar barındırabilir.", 
      "sealed anahtar kelimesiyle işaretlenerek kalıtım vermesi tamamen engellenebilir."
    ], 
    correct: 0, 
    study: "Soyutlama" 
  },
  { 
    q: "22. C#'ta bir 'interface' (arayüz) içerisinde erişim belirleyici (access modifier) belirtilmezse varsayılan (default) erişim seviyesi nedir?", 
    a: [
      "private", 
      "public", 
      "internal", 
      "protected"
    ], 
    correct: 1, 
    study: "Arayüz Standartları" 
  },
  { 
    q: "23. Entity Framework Core'da 'Code First' yaklaşımı ile veritabanında tablo değişikliklerini uygulamak için sırasıyla hangi komutlar çalıştırılır?", 
    a: [
      "dotnet build -> dotnet run", 
      "Add-Migration -> Update-Database", 
      "Create-SQL -> Run-SQL", 
      "Update-DB -> Insert-Data"
    ], 
    correct: 1, 
    study: "EF Core Operasyonları" 
  },
  { 
    q: "24. ASP.NET Core MVC/API mimarisinde Client'tan gelen isteklerin (Request) ilk karşılandığı sınıflara ne ad verilir?", 
    a: [
      "Repository", 
      "Controller", 
      "Service", 
      "Middleware"
    ], 
    correct: 1, 
    study: "Web API Mimarisi" 
  },
  { 
    q: "25. Tasarım desenlerinden 'Singleton' Pattern projenin neresinde kullanılmalıdır?", 
    a: [
      "Her yeni kullanıcı sisteme giriş yaptığında yeni bir session nesnesi üretmek amacıyla.", 
      "Sistem genelinde sadece tek bir instance'ın (örneğin Logger veya Cache nesnesi) bulunmasının zorunlu olduğu ve paylaşımlı kullanılacağı yerlerde.", 
      "Veritabanındaki her bir tabloya karşılık gelen ham data modellerini üretirken.", 
      "Asenkron ağ isteklerinde veri transfer güvenliğini ve şifrelemeyi sağlamak için."
    ], 
    correct: 1, 
    study: "Tasarım Desenleri" 
  }
]
      }
    ]
  }
];
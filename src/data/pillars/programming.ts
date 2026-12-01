import type { ConceptNode } from '../../types/atlas';

export const PROGRAMMING_NODES: ConceptNode[] = [
  {
    id: 'programming',
    parentId: 'root',
    pillarId: 'programming',
    depth: 1,
    title: {
      tr: 'Programlama & Yazılım Mühendisliği',
      en: 'Programming & Software Engineering',
    },
    shortSummary: {
      tr: 'İnsan düşüncesini okunabilir, sürdürülebilir ve makinenin anlayacağı koda dönüştürme sanatı.',
      en: 'Turning human intent into readable, maintainable code that machines can execute.',
    },
    tags: ['programming', 'yazılım', 'software engineering', 'code', 'kod'],
    intuition: {
      explanation: {
        tr: 'Tek başına 20 satırlık küçük bir komut dosyası yazmak mutfakta akşam yemeği pişirmeye benzer; hangi malzemenin nerede durduğunu aklında kolayca tutarsın. Ancak aynı yazılımı onlarca kişilik bir mühendislik ekibi yıllar boyu geliştirip büyütecekse, iş anlık bir denemeden çıkıp sağlam bir bina mühendisliğine dönüşür.\n\nProgramlamanın en büyük gerçeği şudur: Kod yalnızca bilgisayarlar için değil, onu altı ay sonra okuyup değiştirecek insanlar için yazılır. İşlemci karmakarışık ama sentaksı doğru komutları hiç şikayet etmeden çalıştırır; fakat insan zihni belirsiz isimler, aşırı uzun fonksiyonlar ve birbirine gizlice kenetlenmiş dosyalar karşısında hızla tıkanır.\n\nBu disiplin olmadan büyüyen projeler kısa sürede "dokunduğun yerden hata fışkıran" kırılgan bir yapıya dönüşür. Basit bir fiyat veya tarih kuralını güncellemek günler alır, yeni katılan geliştiriciler nereyi değiştireceklerini kestiremez ve her güncelleme kullanıcıların karşısına beklenmedik çökmelerle çıkar.\n\nBu dalda düşüncelerini okunabilir modüllere ayırmayı, farklı programlama bakış açılarını, yazılımların belleği nasıl kiralayıp temizlediğini, kaynak metnin makine komutlarına nasıl dönüştüğünü ve tüm bunları bir ekiple çatışmadan nasıl sürdüreceğini öğrenirsin.',
        en: 'Writing a 20-line script for yourself is like cooking a quick weeknight dinner: you can hold every ingredient in your head. Building a product that dozens of engineers will evolve for years is a completely different discipline—far closer to civil engineering than solo improvisation.\n\nThe biggest open secret in software is that code is written primarily for humans, not machines. A processor happily executes tangled instructions without complaint, yet human teams grind to a halt when names are vague, functions sprawl endlessly, and editing one file mysteriously breaks three unrelated screens.\n\nWithout engineering structure, growing projects decay into fragile tangles where everyone fears touching old code. Even tiny feature updates drag on for days, onboarding new teammates stalls, and releases trigger surprise outages for everyday users.\n\nThis pillar shows how to organize logic cleanly across paradigms, manage program memory safely, trace how human text becomes native machine instructions, track changes collaboratively, and protect evolving systems with automated tests.',
      },
      analogy: {
        title: { tr: 'Şehir Tesisatı & Kod', en: 'City Plumbing & Code' },
        story: {
          tr: 'Boruları üst üste karmaşık döşersen ilk gün su akar, ama bir yıl sonra tek bir musluğu tamir etmek için tüm duvarı kırman gerekir.',
          en: 'Tangled pipes still carry water on day one, but a year later fixing one leak forces you to tear down the entire wall.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Profesyonel yazılım mühendisliği, insan niyetini makine yürütmesine çevirirken birbiriyle sürekli yarışan üç temel hedefi dengeler: **Doğruluk (Correctness)**—kodun her geçerli girdide sözleşmesine sadık kalması; **Değiştirilebilirlik (Maintainability)**—aylar sonra yeni bir özelliğin mevcut kodu kırmadan eklenebilmesi; ve **Kaynak Verimliliği (Resource Efficiency)**—CPU ile belleğin israf edilmemesi. Programlama paradigmaları, tip sistemleri, bellek modelleri ve otomatik testler bu üçlüyü ayakta tutan mühendislik araçlarıdır.\n\nYazılan her kod değişikliği **Versiyon Kontrol (Git)** içinde kriptografik özetle kimliklenen değiştirilemez bir anlık görüntü (**Snapshot**) olarak doğar. Ardından bir **Derleyici (Compiler)** veya çalışma anı ortamı (**Runtime**) kaynak metni sözdizimi ağacına ayrıştırır, değişkenlerin tiplerini ya da bellek sahiplik kurallarını doğrular ve kodu işlemcinin yerel komutlarına veya ara bir sanal makine komut setine (**Bytecode**) dönüştürür.\n\nProgram çalıştırıldığında ise bellek yönetimi modelleri devreye girer: kısa ömürlü yerel veriler hızlı **Stack (Yığın)** çerçevelerinde yaşarken dinamik nesneler esnek **Heap (Öbek)** havuzunda tutulur ve ömürleri bir **Garbage Collector** (otomatik çöp toplayıcı) ya da derleme zamanı **Ownership (Sahiplik)** kurallarıyla geri kazanılır.\n\nKüçük betikler tek kişinin zihniyle ilerleyebilir, ancak kod tabanı on binlerce satırı aştığında açık modül sınırları, derleme anında hata yakalayan statik tip güvenliği ve her değişiklikte çalışan hızlı **CI (Continuous Integration — Sürekli Entegrasyon)** test hatları olmadan her yayın riskli bir kumara dönüşür. Sağlam mühendislik pratiği, sistem büyüdükçe yeni bir değişiklik yapmanın maliyetini öngörülebilir sınırlar içinde sabit tutar.',
        en: 'Production software engineering balances three competing forces when translating human intent into machine execution: **Correctness** (holding invariants across edge cases), **Maintainability** (evolving features months later without regressions), and **Resource Efficiency** (respecting CPU and RAM budgets). Language paradigms, static type systems, memory models, and automated test suites all exist to keep those three goals aligned.\n\nEvery change enters **Git** as an immutable, cryptographically hashed **Snapshot** of project state. From there, a **Compiler** or language **Runtime** parses source text into syntax trees, validates types or ownership rules ahead of time, and translates logic either straight into CPU machine instructions or into compact **Bytecode** (portable intermediate instructions run by a virtual machine).\n\nOnce running, memory lifetimes dictate speed and safety: short-lived locals live in ordered **Stack** frames, while dynamically sized objects live on the **Heap** and are reclaimed either automatically by a **Garbage Collector** or deterministically at compile time through **Ownership** rules.\n\nAd-hoc scripts survive small experiments, yet once codebases grow past tens of thousands of lines, missing module boundaries, weak types, and slow manual checks choke delivery speed. Enforcing clear interfaces alongside fast **CI (Continuous Integration)** pipelines—automated build and test checks triggered on every commit—keeps deployments reliable years into a system’s life.',
      },
      tradeoffs: {
        tr: 'Aşırı soyutlama (over-engineering) basit işi zorlaştırır; sıfır soyutlama ise spagetti koda yol açar.',
        en: 'Over-engineering slows simple changes; zero structure collapses into spaghetti code.',
      },
      pitfall: {
        tr: 'Test ve versiyon kontrol disiplini olmadan "çalışıyor, dokunma" kültürüyle ilerlemek teknik borcu (technical debt) patlatır.',
        en: 'Shipping without tests or clean version history creates compounding technical debt.',
      },
    },
    examples: [
      {
        name: 'TypeScript',
        category: 'Language',
        usage: {
          tr: 'JavaScript’e statik tip güvenliği ekleyerek büyük ekiplerde çalışma anı hatalarını derleme anında yakalar.',
          en: 'Adds static type checking over JavaScript to catch bugs at compile time in large teams.',
        },
        alternatives: [
          {
            name: 'Python',
            note: {
              tr: 'Okunması en kolay sözdizimine sahip, yapay zekâ, veri bilimi ve hızlı prototiplemenin bir numaralı dili.',
              en: 'Readable general-purpose language dominating AI/ML, scripting, and fast backend prototypes.',
            },
          },
          {
            name: 'Java / C#',
            note: {
              tr: 'Bankacılık, büyük kurumsal backend’ler ve oyun motorlarında (Unity-C#) yıllardır güvenilen güçlü tipli diller.',
              en: 'Strongly typed virtual-machine workhorses powering enterprise backends and Unity games (C#).',
            },
          },
        ],
      },
      {
        name: 'Rust',
        category: 'Systems Language',
        usage: {
          tr: 'Garbage Collector olmadan derleme anında bellek güvenliği (Ownership) sağlar.',
          en: 'Guarantees memory safety at compile time via ownership rules without a garbage collector.',
        },
        alternatives: [
          {
            name: 'C / C++',
            note: {
              tr: 'İşletim sistemleri, oyun motorları ve gömülü cihazların temelini atan ama bellek güvenliğini programcıya bırakan klasik sistem dilleri.',
              en: 'Classic systems languages powering OS kernels and game engines with manual memory control.',
            },
          },
          {
            name: 'Go / Zig',
            note: {
              tr: 'Go öğrenmesi çok kolay bulut/API diliyken, Zig C/C++’ın modern ve sade düşük seviyeli alternatifidir.',
              en: 'Go excels at simple concurrent cloud services; Zig offers a clean modern alternative to C.',
            },
          },
        ],
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'cpu-pipeline',
        relation: { tr: 'Yazılan kod makine komutlarına dönüşür', en: 'Compiled code becomes CPU instructions' },
      },
    ],
  },
  {
    id: 'paradigms',
    parentId: 'programming',
    pillarId: 'programming',
    depth: 2,
    title: {
      tr: 'Programlama Paradigmaları (OOP & FP)',
      en: 'Programming Paradigms (OOP & FP)',
    },
    shortSummary: {
      tr: 'Kodu organize etmenin farklı düşünce biçimleri: nesneler mi, saf fonksiyonlar mı?',
      en: 'Different mental models for structuring code: stateful objects vs pure functions.',
    },
    tags: ['oop', 'functional', 'fp', 'nesne yönelimli', 'fonksiyonel', 'immutability'],
    intuition: {
      explanation: {
        tr: 'Programlama dilleri ekrandaki yazım kuralları bakımından farklılaşsa da asıl büyük ayrım "bir problemi zihninde nasıl düzenlediğin"dir; bu düşünce kalıbına **Paradigma** denir. Aynı yazılım problemini kimi zaman kendi durumunu koruyan ve birbirine komutlar gönderen aktörler gibi, kimi zaman da elindeki veriyi bozmadan adım adım işleyen temiz bir üretim hattı gibi kurgularsın.\n\n**Nesne Yönelimli Programlama (OOP)**, birbiriyle ilişkili verileri ve o veriyi yöneten davranışları "Kullanıcı", "Sepet" veya "Fatura" gibi tutarlı varlıkların içinde toplar. **Fonksiyonel Programlama (FP)** ise veriyi ve işlemleri birbirinden ayrı tutar; eski veriyi yerinde değiştirmek yerine, aldığı girdilerden her seferinde aynı taze sonucu üreten bağımsız adımları zincirler.\n\nBu iki yaklaşımın sınırları karıştırıldığında, paylaşılan bir nesnenin uygulamanın tamamen ilgisiz bir köşesinde sessizce değiştirilmesi yüzünden izi sürülemeyen hatalar ortaya çıkar. Öte yandan her basit durumu katı ve derin kalıtım hiyerarşilerine zorlamak da kodu gereksiz yere ağırlaştırır.\n\nGünümüzde kullandığımız neredeyse tüm modern diller bu iki dünyayı birleştirir: React gibi kullanıcı arayüzü kütüphaneleri ekran durumunu fonksiyonel temizlikle yenilerken, sunucu tarafındaki servisler dış sistemlere bağlanırken nesne sözleşmelerinden yararlanır.',
        en: 'Programming languages vary in syntax on the surface, yet the deeper choice is the mental model you use to organize logic—your **Paradigm**. You can picture software as interacting actors carrying private state and sending each other commands, or as a clean pipeline transforming inputs step by step without side surprises.\n\n**Object-Oriented Programming (OOP)** bundles related data and behavior together into coherent entities like Users, Shopping Carts, or Invoices. **Functional Programming (FP)** keeps data separate from logic, chaining independent steps that never overwrite existing values in place and always return fresh, predictable outputs for the same inputs.\n\nWhen teams mix paradigms carelessly, one hidden mutation to a shared object from an unrelated module can corrupt distant calculations, while forcing trivial tasks into towering inheritance hierarchies buries simple logic under boilerplate.\n\nNeither mindset owns every task. Modern web frameworks, backend APIs, and data pipelines blend both—using OOP boundaries to isolate external integrations and FP transformations to keep core business rules crystal clear.',
      },
      analogy: {
        title: { tr: 'Oyuncu Kadrosu vs Fabrika Bandı', en: 'Actors vs Assembly Line' },
        story: {
          tr: 'OOP’de "Araba" nesnesi kendi hızını saklar ve `araba.hizlan()` deyince kendi iç durumunu değiştirir. FP’de ise `hizlan(araba)` fonksiyonu eski arabayı bozmaz, sana yeni hızda taze bir kopya verir.',
          en: 'In OOP, a `Car` object holds its speed and mutates itself on `car.accelerate()`. In FP, `accelerate(car)` never mutates the old car; it returns a new car snapshot.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Nesne Yönelimli Programlama (OOP)**, sık değişen iç uygulama detaylarını **Kapsülleme (Encapsulation)** ve **Polimorfizm (Polymorphism)** aracılığıyla ortak arayüz sözleşmelerinin (**Interfaces**) arkasına gizler. Bir arayüz üzerindeki metot çağrıldığında, çalışma zamanı çağrının hangi somut sınıfa gideceğini genellikle o sınıfa ait bir sanal metot işaretçi tablosu (**VTable**) üzerinden çalışma anında seçer (**Dynamic Dispatch**); böylece çağıran kodu hiç değiştirmeden yeni ödeme sağlayıcıları veya depolama sürücüleri tak-çıkar biçimde eklenebilir.\n\n**Fonksiyonel Programlama (FP)** ise **Saf Fonksiyonlar (Pure Functions)**—dış dünyayı değiştirmeyen ve aynı girdiye her zaman aynı çıktıyı veren fonksiyonlar—ile **Değişmezlik (Immutability)** kurallarına dayanır. Veriler yerinde güncellenmediği için birden fazla iş parçacığı (**Thread**) bir **Mutex** (aynı anda tek iş parçacığının girmesine izin veren kilit) beklemeye gerek kalmadan aynı veriyi güvenle okuyabilir.\n\nBüyük bir liste veya ağaç güncellenirken her şeyi sıfırdan kopyalamak pahalı olacağından, kalıcı fonksiyonel veri yapıları **Yapısal Paylaşım (Structural Sharing)** tekniğini kullanır: ağacın yalnızca değişen dalı yeni düğümlerle oluşturulur, değişmeyen tüm alt dallar eski sürümle bellekte ortak paylaşılır.\n\nÜretim mimarilerinde bu iki yaklaşım birbirini tamamlar: ödeme ağ geçidi, veritabanı istemcisi veya sistem saati gibi dış dünyaya açılan sınır katmanlarında OOP arayüzleri esnek değiştirilebilirlik sunarken, içerideki fiyat hesaplamaları, React durum azaltıcıları (**Reducers**) ve paralel veri akış hatları yan etkisiz FP boru hatlarıyla yazılarak test edilebilirlik ve güvenlik maksimuma çıkarılır.',
        en: '**Object-Oriented Programming (OOP)** hides mutable internal details behind explicit **Interfaces** using **Encapsulation** and **Polymorphism** (allowing distinct types to respond to the same contract). When code calls an interface method, the runtime typically looks up the concrete target through a **VTable** (a per-class table of function pointers) via **Dynamic Dispatch**, enabling new storage drivers or payment providers to drop in without touching callers.\n\n**Functional Programming (FP)** centers on **Pure Functions**—functions with zero hidden side effects whose output depends solely on explicit arguments—and **Immutability**. Because existing values never mutate in place, multiple concurrent **Threads** can read shared structures safely without coordinating expensive **Mutex** locks (mutual-exclusion guards protecting shared data).\n\nTo avoid copying an entire array or tree on every small edit, persistent functional structures apply **Structural Sharing**: only the modified path of nodes is freshly allocated, while all unchanged subtrees point directly to the same memory blocks as the previous snapshot.\n\nProduction architectures blend both strengths intentionally. Engineers place OOP interfaces at external system seams—payment gateways, databases, clocks—so implementations stay swappable, while keeping core pricing calculations, UI state reducers, and parallel data pipelines in pure FP style for effortless unit testing and zero hidden side effects.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tak-çıkar eklenti/sağlayıcı sınırlarında OOP arayüzleri; durum dönüşümleri, UI bileşenleri ve eşzamanlı veri boru hatlarında FP saf fonksiyonları kullan.',
          en: 'Use OOP interfaces at pluggable service boundaries and FP pure functions for data transformations, UI state, and concurrent pipelines.',
        },
        avoidWhen: {
          tr: '4-5 katlı derin OOP kalıtım (Inheritance) ağaçları kurmaktan ve basit bir yerinde döngü yeterliyken mikro-saniye kritik hot path’te sürekli yeni nesne kopyalamaktan kaçın.',
          en: 'Avoid deep multi-level OOP inheritance hierarchies (prefer composition), and avoid heavy immutable copying inside allocation-sensitive tight loops.',
        },
      },
      tradeoffs: {
        tr: 'Derin OOP kalıtım hiyerarşileri (inheritance) kırılganlaşır (Composition over Inheritance). Saf FP ise bazı performans kritik döngülerde ekstra bellek kopyalaması yapabilir.',
        en: 'Deep OOP inheritance trees become brittle (prefer composition). Pure FP can introduce allocation overhead in tight performance-critical loops.',
      },
      pitfall: {
        tr: 'Paylaşılan bir nesneyi (mutable state) birden fazla yerden habersizce değiştirmek, izi sürülemeyen yan etki (side-effect) bug’larına yol açar.',
        en: 'Mutating shared objects from multiple places causes elusive side-effect bugs.',
      },
    },
    examples: [
      {
        name: 'React',
        category: 'UI Framework',
        usage: {
          tr: 'Bileşenleri saf fonksiyonlar ve değişmez state güncellemeleri üzerine kurar (FP etkisi).',
          en: 'Models UI components as functions of immutable state (heavy FP influence).',
        },
      },
      {
        name: 'Java / C# Enterprise',
        category: 'Backend',
        usage: {
          tr: 'Arayüzler (Interfaces) ve bağımlılık enjeksiyonu (DI) ile modüler OOP servisleri kurar.',
          en: 'Builds modular services using interfaces and dependency injection.',
        },
      },
    ],
    prerequisites: ['programming'],
    crossLinks: [
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: 'Değişmezlik (Immutability) race condition riskini azaltır', en: 'Immutability prevents shared-state race conditions' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Nesne Yönelimli (OOP)', en: 'Object-Oriented (OOP)' },
      rightTitle: { tr: 'Fonksiyonel (FP)', en: 'Functional (FP)' },
      rows: [
        {
          aspect: { tr: 'Temel Birim', en: 'Core Unit' },
          left: { tr: 'Veri + Davranışı birleştiren Nesne', en: 'Objects bundling state & behavior' },
          right: { tr: 'Veriden ayrı Saf Fonksiyonlar', en: 'Pure functions separate from data' },
        },
        {
          aspect: { tr: 'Durum (State)', en: 'State Handling' },
          left: { tr: 'Genellikle yerinde değiştirilir (Mutable)', en: 'Often mutated in place' },
          right: { tr: 'Değişmez (Immutable), yeni kopya üretilir', en: 'Immutable, produces new values' },
        },
        {
          aspect: { tr: 'Güçlü Yönü', en: 'Strength' },
          left: { tr: 'Karmaşık varlık ve plugin mimarileri', en: 'Domain modeling & plugin contracts' },
          right: { tr: 'Veri dönüşüm boru hatları ve paralellik', en: 'Data pipelines, testing, concurrency' },
        },
      ],
    },
  },
  {
    id: 'memory-management',
    parentId: 'programming',
    pillarId: 'programming',
    depth: 2,
    title: {
      tr: 'Bellek Yönetimi: Stack, Heap & GC',
      en: 'Memory Management: Stack, Heap & GC',
    },
    shortSummary: {
      tr: 'Değişkenlerin RAM’de nerede yaşadığı ve işi biten belleğin nasıl temizlendiği.',
      en: 'Where variables live in RAM and how unused memory gets reclaimed.',
    },
    tags: ['stack', 'heap', 'garbage collector', 'gc', 'pointer', 'rust', 'memory leak', 'ram'],
    intuition: {
      explanation: {
        tr: 'Bilgisayarında çalışan her program, verilerini RAM içinde saklamak için birbirinden farklı iki çalışma bölgesi kullanır: **Stack (Yığın)** ve **Heap (Öbek)**. Bu iki alanın var olma sebebi, bazı verilerin ömrünün kısacık ve öngörülebilir olması, bazılarının ise büyüyüp küçülmesi ve uzun süre yaşamasıdır.\n\n**Stack**, katı ama yıldırım hızında bir alandır: bir fonksiyon çağrıldığında kendi yerel değişkenleri düzenli biçimde en üste konur ve fonksiyon bittiği anda tüm o bölüm tek hamlede silinir. **Heap** ise ömrü önceden kestirilemeyen, kullanıcı girdisine göre büyüyen büyük listeler veya fonksiyon bittikten sonra bile kullanılmaya devam eden veriler için ayrılmış esnek bir havuzdur.\n\nBu alanlar dikkatsiz yönetildiğinde iki klasik felaket yaşanır: sonsuz döngüye giren bir fonksiyon çağrısı Stack alanını taşırıp programı anında çökertir; işi bitmiş veriler Heap havuzunda biriktikçe de program giderek şişen bir **Bellek Sızıntısı (Memory Leak)** yüzünden kilitlenir.\n\nProgramlama dilleri arasındaki en belirgin karakter farkı da tam burada doğar: kimisi Heap temizliğini yazılımcıya bırakır, kimisi arka planda otomatik bir temizlikçi çalıştırır, kimisi de daha kod derlenirken katı sahiplik kurallarıyla güvenliği garanti eder.',
        en: 'Every running program borrows space in RAM using two complementary regions: the **Stack** and the **Heap**. Both exist because some variables live only for a fleeting moment inside one function call, while others must grow dynamically and stay alive across an entire user session.\n\nThe **Stack** is blazingly fast and strictly ordered: each function call places its local variables cleanly on top, and the instant that function returns, its slice clears automatically. The **Heap** is a larger, flexible pool for data whose size changes dynamically or whose lifetime outlasts the function that created it.\n\nMismanaging either region causes classic failures: runaway self-calling functions overflow the bounded Stack and crash immediately, whereas forgotten objects piling up on the Heap create a **Memory Leak** that slowly starves the machine until the OS terminates the app.\n\nHow a language handles finished Heap space defines its personality—whether cleanup rests on manual programmer discipline, runs via an automatic background collector, or is enforced strictly at compile time.',
      },
      analogy: {
        title: { tr: 'Çalışma Masası vs Depo Odası', en: 'Desk Tray vs Warehouse' },
        story: {
          tr: 'Stack elinin altındaki kağıt tepsisidir—üstten koyar, işin bitince üstten alıp atarsın. Heap ise büyük bir depodur; kutuyu koyduktan sonra yerini bir kağıda (pointer) yazarsın. İşi biten kutuyu depodan çıkarmazsan depo taşar (Memory Leak)!',
          en: 'The Stack is your desk tray—place on top, remove from top. The Heap is a warehouse where you store big boxes and keep their aisle number (pointer). Forget to remove old boxes and the warehouse overflows (Memory Leak)!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Stack** tahsisi yalnızca işlemcinin **Stack Pointer (`SP`/`RSP`)** yazmacını—yani yığının tepe noktasını tutan donanım işaretçisini—yukarı veya aşağı kaydıran tek bir makine komutudur ve nanosaniyeler sürer. Çerçeveler RAM’de art arda bitişik durduğu için işlemcinin ultra hızlı **L1/L2 Önbellekleriyle (CPU Cache)** yüksek **Uzamsal Yerellik (Spatial Locality)** yakalar; ancak işletim sistemi her iş parçacığına sınırlı bir Stack boyutu (genellikle 1–8 MB) ayırır.\n\n**Heap** tahsisleri ise `jemalloc`, `mimalloc` veya `glibc malloc` gibi bir bellek ayırıcı (**Allocator**) çağırarak serbest blok listelerinde uygun boyutlu boşluk arar ve zamanla bloklar arasında kullanılamayan küçük boşluklar bırakan **Bellek Parçalanmasına (Memory Fragmentation)** yol açabilir. Üstelik nesnelere işaretçiler üzerinden zıplayarak erişmek (**Pointer Chasing**) CPU önbelleğini sıkça ıskalar.\n\nÖmrü biten Heap bloklarını geri kazanmak için üç ana strateji kullanılır: **JVM**, **V8** ve **Go** gibi **Garbage Collection (Çöp Toplama)** motorları Stack köklerinden erişilebilen canlı nesneleri işaretleyip (**Mark**) erişilemeyenleri süpürür (**Sweep**); buna karşın **C++ RAII** (kaynak ömrünü nesnenin kapsamına bağlayan desen) ve **Rust Ownership** kapsam çıkışında derleme anında deterministik serbest bırakma komutları üretir.\n\nYüksek frekanslı finansal işlem motorları, gerçek zamanlı ses işleme ve oyun çekirdeklerinde çöp toplayıcının tüm uygulama iş parçacıklarını anlık durdurduğu **Stop-the-World** gecikme sıçramalarını (**Tail Latency**) önlemek için Stack öncelikli yapılar, **Arena / Object Pool** (önceden tek parça ayrılıp topluca sıfırlanan bellek havuzları) veya Rust/C++ tercih edilir. Standart web API’lerinde ise modern eşzamanlı GC’lerin 1 ms altı duraksamaları, %20–50 ekstra RAM karşılığında yüksek geliştirme hızı sunar.',
        en: '**Stack** allocation executes in a single CPU instruction that simply shifts the **Stack Pointer (`SP`/`RSP`)**—the hardware register tracking the top of the call stack—completing in nanoseconds with zero allocator metadata. Because stack frames sit contiguously in RAM, they align naturally with fast **L1/L2 CPU Caches** (**Spatial Locality**) and create zero fragmentation, though each OS thread caps stack memory at roughly 1–8 MB.\n\n**Heap** allocations invoke an allocator (`jemalloc`, `mimalloc`, or `glibc malloc`) to hunt through free lists for a fitting block, risking **Memory Fragmentation** (unusable scattered gaps left between live blocks) and slower **Pointer Chasing** across non-adjacent RAM addresses.\n\nRuntimes reclaim dead Heap blocks through three strategies: **Garbage-Collected** systems (**JVM**, **V8**, **Go**) trace reachable objects from Stack roots (**Mark**) and clear unreachable memory (**Sweep**), whereas **C++ RAII** (tying resource release automatically to variable scope) and **Rust Ownership** insert deterministic free instructions at compile time.\n\nIn real-time audio engines, AAA games, and low-latency trading systems, unpredictable **Stop-the-World GC pauses**—brief freezes where collector threads halt application work—ruin **Tail Latency** (the slowest 1% of requests). Engineers there rely on stack structs, **Arena / Object Pools** (pre-allocated blocks wiped all at once), or Rust/C++, while web backends gladly trade ~20–50% extra RAM headroom for sub-millisecond concurrent GCs and faster delivery.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Küçük, sabit boyutlu ve ömrü fonksiyonla sınırlı verileri daima Stack’te tut; öngörülebilir düşük gecikme gerekiyorsa GC’siz (Rust/C++) veya Arena havuzlu bellek modeli seç.',
          en: 'Keep small, short-lived data on the Stack, and choose GC-free runtimes (Rust/C++) or object arenas when predictable tail latency is mandatory.',
        },
        avoidWhen: {
          tr: 'Dev dizileri (ör. birkaç MB’lık buffer) Stack’e koymaktan (Stack Overflow) ve web/iş uygulaması prototiplerinde gereksiz yere manuel bellek yönetiminin karmaşıklığını yüklenmekten kaçın.',
          en: 'Avoid placing multi-megabyte buffers on the Stack (causes Stack Overflow), and avoid manual memory management overhead for standard CRUD web services.',
        },
      },
      tradeoffs: {
        tr: 'Manuel/Ownership bellek: maksimum hız ve öngörülebilir gecikme, daha dik öğrenme eğrisi. Garbage Collection: hızlı geliştirme ve güvenlik, %20-50 daha fazla RAM ihtiyacı.',
        en: 'Manual/Ownership: predictable latency & low memory, steeper learning curve. GC: fast development & safety, higher RAM footprint & GC pauses.',
      },
      pitfall: {
        tr: 'JS veya Java gibi GC’li dillerde bile global cache’lere veya temizlenmeyen event listener’lara referans bırakmak bellek sızıntısı (Memory Leak) oluşturur.',
        en: 'Even in GC languages, holding stale references in global maps or unremoved event listeners causes memory leaks.',
      },
    },
    examples: [
      {
        name: 'V8 (Node.js / Chrome)',
        category: 'Runtime',
        usage: {
          tr: 'Nesnelerin ömrüne göre Young/Old Generation ayıran Generational Garbage Collector kullanır.',
          en: 'Uses a Generational GC separating short-lived Young objects from Old Generation objects.',
        },
      },
      {
        name: 'Rust Borrow Checker',
        category: 'Compiler',
        usage: {
          tr: 'Her değerin tek bir sahibi (Owner) olmasını zorunlu kılarak GC olmadan bellek temizliğini derleme anında ekler.',
          en: 'Enforces single ownership at compile time to insert frees automatically with zero GC.',
        },
      },
    ],
    prerequisites: ['programming'],
    crossLinks: [
      {
        targetId: 'virtual-memory',
        relation: { tr: 'Programın gördüğü adresler OS sanal belleğidir', en: 'Stack/Heap addresses map through OS virtual memory' },
      },
      {
        targetId: 'stack-queue',
        relation: { tr: 'Çağrı yığını (Call Stack) LIFO veri yapısıdır', en: 'The Call Stack uses a LIFO stack structure' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Stack (Yığın)', en: 'Stack Memory' },
      rightTitle: { tr: 'Heap (Öbek)', en: 'Heap Memory' },
      rows: [
        {
          aspect: { tr: 'Hız', en: 'Speed' },
          left: { tr: 'Çok hızlı (tek CPU komutu)', en: 'Ultra fast (single pointer bump)' },
          right: { tr: 'Daha yavaş (boş blok arama + pointer takibi)', en: 'Slower (allocator search + pointer chasing)' },
        },
        {
          aspect: { tr: 'Boyut & Ömür', en: 'Size & Lifetime' },
          left: { tr: 'Küçük (genelde 1-8 MB), fonksiyon bitince silinir', en: 'Small (1-8 MB), auto-freed on return' },
          right: { tr: 'Büyük (RAM kadar), fonksiyon bitse de yaşar', en: 'Large (up to RAM), outlives function scope' },
        },
        {
          aspect: { tr: 'Tipik Hata', en: 'Failure Mode' },
          left: { tr: 'Stack Overflow (sonsuz özyineleme)', en: 'Stack Overflow (unbounded recursion)' },
          right: { tr: 'Memory Leak / Out-of-Memory (OOM)', en: 'Memory Leak / Out-of-Memory (OOM)' },
        },
      ],
    },
  },
  {
    id: 'compilers',
    parentId: 'programming',
    pillarId: 'programming',
    depth: 2,
    title: {
      tr: 'Derleyiciler & Yorumlayıcılar (Compilers)',
      en: 'Compilers & Interpreters',
    },
    shortSummary: {
      tr: 'İnsanın yazdığı kaynak kodun parçalara ayrılıp makine koduna çevrilme yolculuğu.',
      en: 'How human-readable source code is parsed, optimized, and turned into executable instructions.',
    },
    tags: ['compiler', 'derleyici', 'interpreter', 'ast', 'lexer', 'llvm', 'jit', 'wasm'],
    intuition: {
      explanation: {
        tr: 'İnsanlar okunabilir kelimeler, döngüler ve mantık ifadeleriyle kod yazar; fakat işlemci bu kelimelerin hiçbirini anlamaz, yalnızca kendi ikili elektrik komutlarını çalıştırır. Aradaki bu dil engelini aşan iki temel tercüman vardır: **Derleyici (Compiler)** ve **Yorumlayıcı (Interpreter)**.\n\n**Derleyici**, tüm kaynak kodunu program henüz çalışmaya başlamadan önce baştan sona inceler, yazım ve tür hatalarını erkenden yakalar, gereksiz adımları sadeleştirir ve doğrudan donanımın hızla yürüteceği tek parça bir dosya üretir. **Yorumlayıcı** ise kodu önceden bütünüyle çevirmek yerine çalışırken satır satır okuyup uygular; bu sayede bekletmeden hemen başlar ama genellikle daha yavaş çalışır.\n\nBu çeviri katmanı olmadan ya her farklı işlemci modeli için makinenin ham sayısal kodlarını elle yazmak zorunda kalırdık ya da yazdığımız küçük bir tip hatasını ancak kullanıcı uygulamayı açıp çökerttikten sonra fark ederdik.\n\nGünümüzde kullandığımız popüler dil motorlarının çoğu bu iki dünyanın en iyi yanlarını birleştirir: programı gecikmeden hemen başlatır, ardından çalışırken hangi döngülerin binlerce kez tekrar ettiğini izleyip yalnızca o sıcak kısımları yerel makine hızına çevirir.',
        en: 'Humans express ideas using readable words, loops, and symbols, yet a processor understands none of that text—it executes only raw binary machine instructions. Two translators bridge that gap: **Compilers** and **Interpreters**.\n\nA **Compiler** inspects your entire codebase before execution begins, catches syntax and type mismatches upfront, eliminates wasteful steps, and emits a fast standalone program tailored for the target chip. An **Interpreter** skips upfront translation and reads instructions step-by-step on the fly, trading peak speed for instant startup and rapid experimentation.\n\nWithout compilers and interpreters, engineers would either hand-craft brittle numeric machine codes for every new CPU family or discover simple type mistakes only after users crashed the live app.\n\nModern language engines frequently blend both approaches: start executing right away with a lightweight intermediate pass, then watch which loops repeat heavily and compile just those hot paths into full native speed.',
      },
      analogy: {
        title: { tr: 'Kitap Çevirmeni vs Simültane Tercüman', en: 'Book Translator vs Live Interpreter' },
        story: {
          tr: 'Derleyici (C++/Rust) tüm romanı önceden Türkçeye çevirip basar—okumak çok hızlıdır ama basım biraz sürer. Yorumlayıcı (Python) yanında durup her cümleyi duyduğu an çevirir—hemen başlarsın ama daha yavaştır.',
          en: 'A compiler translates the whole book before printing—slow build, blazing fast reading. An interpreter translates live sentence-by-sentence—instant start, slower execution.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern derleyiciler, kaynak dili çözen bir **Ön Uç (Frontend)** ile hedef donanıma makine kodu üreten bir **Arka Uç (Backend)** arasında temiz bir sınır çizer. İkisini birbirine **LLVM** gibi ortak bir **Ara Temsil (IR — Intermediate Representation)** bağladığında, Rust, C++ ve Swift gibi farklı diller yüzlerce ortak optimizasyon geçişini yeniden yazmadan hem **x86-64** (masaüstü/sunucu işlemcileri) hem **ARM64** (mobil ve Apple Silicon) hem de **WebAssembly** için kod üretebilir.\n\nKaynak dosya derleme hattına girdiğinde önce **Lexer (Sözcük Tarayıcı)** düz metni `let`, `x`, `=`, `5` gibi anlamlı jetonlara (**Tokens**) böler; ardından **Parser (Ayrıştırıcı)** işlem önceliğini ve blok yapısını temsil eden bir **Soyut Sözdizimi Ağacı (AST — Abstract Syntax Tree)** kurar. Anlamsal analiz değişken kapsamlarını ve tipleri doğruladıktan sonra AST ortak IR’ye indirilir.\n\nIR katmanında derleyici, programın davranışını bozmadan maliyeti düşüren optimizasyon geçişleri uygular: `2 + 3` gibi ifadeleri derlemede hesaplayan **Constant Folding**, asla ulaşılamayan kodları silen **Dead-Code Elimination** ve küçük fonksiyon çağrı yükünü yok etmek için gövdeyi doğrudan çağrı noktasına kopyalayan **Function Inlining**. Ardından en sık kullanılan değişkenleri CPU’nun hızlı **Yazmaçlarına (Registers)** atayarak ikili makine komutlarını yazar.\n\nÇalışma zamanı stratejisinde **AOT (Ahead-of-Time)** derleme (Rust, Go, C++) 1–5 ms soğuk başlangıçlı bağımsız ikili dosyalar ürettiği için CLI araçlarında ve Serverless fonksiyonlarda parlar. Buna karşılık **JIT (Just-In-Time)** sanal makineleri (JVM, V8) başlangıçta ısınma süresi ve ek RAM harcar, ancak uzun ömürlü sunucularda canlı trafik verisiyle en sıcak döngüleri dinamik olarak özelleştirebilir.',
        en: 'Production compilers split into a language-specific **Frontend** and a hardware-targeting **Backend** linked by a shared **Intermediate Representation (IR)**—a neutral, low-level code form independent of both source syntax and target CPU. Shared backends like **LLVM** allow C++, Rust, and Swift to reuse hundreds of optimization passes while emitting binaries for **x86-64**, **ARM64**, and **WebAssembly**.\n\nInside the pipeline, a **Lexer** first breaks source characters into meaningful **Tokens** (`let`, `x`, `=`, `5`), and a **Parser** organizes them into an **Abstract Syntax Tree (AST)** capturing nesting and operator precedence. After semantic analysis verifies variable scopes and static types, the compiler lowers the AST into IR.\n\nOver that IR, optimization passes streamline execution without altering behavior: **Constant Folding** evaluates `2 + 3` at compile time, **Dead-Code Elimination** strips unreachable branches, and **Function Inlining** pastes tiny helper bodies straight into call sites to skip jump overhead before **Register Allocation** assigns hot values into fast CPU registers.\n\nIn deployment strategy, **AOT (Ahead-of-Time)** compilation (Rust, Go, C++) produces standalone binaries with ~1–5 ms cold starts, ideal for CLIs and serverless functions. **JIT (Just-In-Time)** virtual machines (JVM, V8) spend warm-up CPU and extra RAM initially, yet observe live runtime types on long-running servers to specialize hot loops aggressively.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Düşük soğuk başlangıç (Cold Start), tek dosya dağıtım ve öngörülebilir CPU/RAM kullanımı gerektiğinde AOT derlenen dilleri; uzun ömürlü dinamik servislerde JIT motorlarını seç.',
          en: 'Choose AOT compilation for instant cold starts, compact CLI binaries, and tight RAM budgets; rely on JIT runtimes for long-running dynamic server workloads.',
        },
        avoidWhen: {
          tr: 'Hızlı prototipleme veya tek seferlik veri analizi betiklerinde dakikalar süren ağır C++/Rust derleme süreleriyle geliştirme döngünü yavaşlatma.',
          en: 'Avoid slow heavy AOT toolchains when iterating rapidly on one-off data scripts or early exploratory prototypes where interpreted languages shine.',
        },
      },
      tradeoffs: {
        tr: 'AOT (Ahead-of-Time) maksimum hız ve küçük çalışma zamanı verir ama farklı CPU’lar için ayrı derleme ister. JIT çalışma anı verisiyle sıcak döngüleri (hot paths) optimize eder ama ısınma süresi (warm-up) gerektirir.',
        en: 'AOT delivers instant startup and peak predictable speed per target architecture. JIT optimizes hot paths using runtime profiling but needs warm-up time and extra RAM.',
      },
      pitfall: {
        tr: 'Tip ve sınır kontrollerini sadece çalışma anına bırakmak veya derleyici uyarılarını (warnings) susturmak, üretim ortamında çöken gizli bug’lara kapı açar.',
        en: 'Ignoring compiler warnings or deferring all validation to runtime turns cheap compile-time catches into production outages.',
      },
    },
    examples: [
      {
        name: 'LLVM / Clang',
        category: 'Compiler Toolchain',
        usage: {
          tr: 'C++, Rust ve Swift gibi dillerin ortak IR optimizasyon ve makine kodu üretme altyapısıdır.',
          en: 'Shared optimizer and code-generation backend powering C++, Rust, and Swift.',
        },
      },
      {
        name: 'SWC / esbuild',
        category: 'Web Tooling',
        usage: {
          tr: 'TypeScript AST dönüşümlerini Rust/Go ile paralel çalıştırıp saniyeler içinde bundle üretir.',
          en: 'Parses and transforms TypeScript ASTs in parallel using Rust/Go for near-instant builds.',
        },
      },
    ],
    prerequisites: ['programming'],
    crossLinks: [
      {
        targetId: 'automata',
        relation: { tr: 'Lexer kelime ayrıştırmada FSM kullanır', en: 'Lexers use Finite State Machines for tokenization' },
      },
      {
        targetId: 'assembly-isa',
        relation: { tr: 'Derleyici çıktısı hedef CPU komut setidir', en: 'Compiler backend emits target ISA instructions' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'src', label: { tr: 'Kaynak Kod', en: 'Source Code' } },
        { id: 'lex', label: { tr: 'Lexer & Parser', en: 'Lexer & Parser' } },
        { id: 'ast', label: { tr: 'AST & Tip Kontrol', en: 'AST & Type Check' } },
        { id: 'ir', label: { tr: 'IR Optimizasyon', en: 'IR Optimizer' } },
        { id: 'bin', label: { tr: 'Makine Kodu', en: 'Machine Code' } },
      ],
      edges: [
        { id: 'c1', from: 'src', to: 'lex' },
        { id: 'c2', from: 'lex', to: 'ast' },
        { id: 'c3', from: 'ast', to: 'ir' },
        { id: 'c4', from: 'ir', to: 'bin' },
      ],
      steps: [
        {
          label: { tr: '1. Parçala', en: '1. Tokenize' },
          description: { tr: 'Metin `let`, `x`, `=`, `5` gibi anlamlı jetonlara (token) bölünür.', en: 'Raw text is split into meaningful tokens like `let`, `x`, `=`, `5`.' },
          activeNodeIds: ['src', 'lex'],
          activeEdgeIds: ['c1'],
        },
        {
          label: { tr: '2. Ağaç Kur & Kontrol Et', en: '2. Build AST & Verify' },
          description: { tr: 'Sözdizimi ağacı (AST) kurulur ve tip uyumsuzlukları yakalanır.', en: 'An Abstract Syntax Tree is constructed and types are verified.' },
          activeNodeIds: ['ast'],
          activeEdgeIds: ['c2'],
        },
        {
          label: { tr: '3. Sadeleştir', en: '3. Optimize IR' },
          description: { tr: 'Ölü kodlar silinir, `2 + 3` gibi sabitler derleme anında `5` yapılır.', en: 'Dead code is eliminated and constant expressions like `2 + 3` fold to `5`.' },
          activeNodeIds: ['ir'],
          activeEdgeIds: ['c3'],
        },
        {
          label: { tr: '4. İkili Dosya Üret', en: '4. Emit Binary' },
          description: { tr: 'Hedef x86/ARM işlemcinin çalıştıracağı makine komutları üretilir.', en: 'Target x86/ARM machine opcodes are emitted.' },
          activeNodeIds: ['bin'],
          activeEdgeIds: ['c4'],
        },
      ],
    },
  },
  {
    id: 'git-vcs',
    parentId: 'programming',
    pillarId: 'programming',
    depth: 2,
    title: {
      tr: 'Versiyon Kontrol (Git & DAG)',
      en: 'Version Control (Git & DAG)',
    },
    shortSummary: {
      tr: 'Kodun zaman içindeki her anlık fotoğrafını dallanabilir bir grafikte saklama sistemi.',
      en: 'Storing snapshots of code history as a branchable, content-addressed graph.',
    },
    tags: ['git', 'github', 'branch', 'merge', 'rebase', 'dag', 'version control'],
    intuition: {
      explanation: {
        tr: 'Bir projeyi geliştirirken klasörleri `proje_son.zip`, `proje_son_duzeltme.zip` diye yedeklemek birkaç gün içinde dağılır; iki geliştirici aynı dosyaya dokunduğunda ise birbirinin emeğini farkında olmadan ezer. **Git** gibi bir versiyon kontrol sistemi, projenin tüm geçmişini güvenilir bir zaman makinesi gibi kaydeder.\n\nYaptığın her anlamlı değişikliği neyin, neden değiştiğini anlatan bir notla birlikte **Kayıt Noktası (Commit)** olarak saklarsın; böylece aylar sonra bile bir satırın niçin orada olduğunu hemen görürsün. Üstelik çalışan ana ürünü hiç riske atmadan ayrı bir **Dal (Branch)** açıp yeni fikirleri özgürce deneyebilirsin.\n\nBu düzen olmadığında hem ekip içi kod birleştirmeleri kabusa döner hem de canlıya çıkan bir hatanın ne zaman eklendiğini bulmak için yüzlerce dosyayı tek tek tahminle taramak zorunda kalırsın.\n\nYeni özelliğin testlerden geçtiğinde çalışmanı ana koda güvenle geri birleştirirsin. Açık kaynak projelerden dev teknoloji şirketlerinin ortak kod depolarına kadar tüm modern yazılım ekipleri aynı anda çakışmadan üretmek için bu zaman çizelgesine güvenir.',
        en: 'Backing up folders as `project_final_v2_real.zip` falls apart the moment a second teammate edits the same project. A version control system like **Git** acts as a collaborative time machine for your entire codebase.\n\nEach meaningful milestone becomes a **Commit** capturing what changed, who made it, and why—so months later you can still see why a tricky line exists. Whenever you need to test a risky change without disturbing live users, you open an isolated **Branch** and experiment safely in parallel.\n\nWithout version control, two teammates editing the same file silently overwrite each other’s work, and tracking down which afternoon change broke a feature turns into slow, stressful guesswork.\n\nOnce verified, you merge your branch cleanly back into the main timeline. From solo weekend apps to global teams sharing massive repositories on GitHub or GitLab, modern software collaboration runs on this branchable history.',
      },
      analogy: {
        title: { tr: 'Oyundaki Kayıt Noktaları (Save Slots)', en: 'Video Game Save Checkpoints' },
        story: {
          tr: 'Boss savaşına girmeden önce yeni bir kayıt yuvası (branch) açarsın. Yanlış giderse önceki noktaya döner, başarırsan ana hikâyeye (main) geri bağlarsın.',
          en: 'Before a boss fight you fork a new save slot (branch). If things break, revert; if you win, merge progress back into the main timeline.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Git kullanıcı arayüzünde satır farkları (**Diffs**) gösterse de çekirdeğinde **İçerik Adreslemeli (Content-Addressed)** bir anahtar-değer nesne deposudur. Her dosya içeriği (`blob`), klasör dizin listesi (`tree`) ve kayıt düğümü (`commit`), kendi içeriğinin kriptografik SHA-1 veya SHA-256 özetiyle `.git/objects` altında sıkıştırılarak kimliklenir; bu yüzden geçmişteki tek bir bit bile değişse özet kimlik değişir ve sessiz veri bozulması anında yakalanır.\n\n`git commit` çalıştırıldığında o anki `tree` özetini ve bir önceki commit’in `parent` hash’ini bağlayan değişmez bir düğüm kaydedilir; böylece tüm proje tarihi geriye doğru bağlanan bir **Yönlü Döngüsüz Graf (DAG — Directed Acyclic Graph)** oluşturur. Yeni bir dal (`branch`) oluşturmak diskte klasör kopyalamaz—yalnızca ilgili commit kimliğini saklayan 41 baytlık küçücük bir işaretçi dosyasıdır (`HEAD` ise şu an hangi dalın üzerinde çalıştığını gösterir).\n\nİki dalı birleştirirken **Merge** ortak atadan gelen farkları bir araya getiren iki ebeveynli yeni bir birleşim düğümü yazıp gerçek tarihçeyi korurken; **Rebase** senin commit’lerini yama olarak söküp güncel ana dalın ucuna yeni hash kimlikleriyle yeniden uygular. Bu nedenle yalnızca kendi özel dallarında Rebase kullanılıp başkalarının paylaştığı dalların tarihi değiştirilmez.\n\nHer yerel klon tüm DAG tarihçesini kendi diskinde barındırdığı için dal değiştirme, geçmiş arama ve binlerce commit arasında hatayı başlatan değişikliği ikili aramayla `O(log n)` adımda bulan `git bisect` aracı internet olmadan milisaniyede çalışır. Milyonlarca dosya barındıran dev depolarda (**Monorepo**) disk yükünü düşürmek içinse yalnızca gerekli klasörleri indiren **Sparse Checkout** ve yalnızca son geçmişi çeken **Shallow / Partial Clone** uygulanır.',
        en: 'Although Git renders line-by-line **Diffs** for developers, its engine is a **Content-Addressed** key-value object store inside `.git/objects`. Every file snapshot (`blob`), directory listing (`tree`), and milestone (`commit`) is compressed and keyed by its cryptographic SHA-1 or SHA-256 hash—so altering even a single historical bit changes the digest and exposes corruption instantly.\n\nEach `git commit` records a `tree` hash alongside one or more `parent` commit hashes, weaving history into an immutable **Directed Acyclic Graph (DAG)**. Creating a branch never copies project folders on disk; a branch is literally a 41-byte pointer file holding one commit hash, while `HEAD` points to your currently active branch.\n\nWhen reuniting branches, **Merge** locates the common ancestor and creates a two-parent junction commit preserving parallel history, whereas **Rebase** replays your local commits as patches onto a newer base—creating clean linear logs with brand-new commit IDs, which is why shared branches must never be rebased.\n\nBecause every developer’s clone holds the full DAG locally, switching branches, reviewing logs, and running `git bisect` (which binary-searches thousands of commits in `O(log n)` steps to pinpoint a regression) run offline in milliseconds. On massive multi-team **Monorepos**, teams combine **Sparse Checkout** (checking out only needed directories) with **Partial/Shallow Clones** to avoid downloading gigabytes of unrelated history.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tek kişilik prototipten dev mühendislik ekiplerine kadar her kod tabanında ilk günden itibaren Git kullan; küçük, anlamlı commit’ler ve kısa ömürlü dallarla çalış.',
          en: 'Use Git from day one on every codebase—solo prototypes to huge teams—keeping commits small, atomic, and isolated in short-lived feature branches.',
        },
        avoidWhen: {
          tr: 'Gigabaytlarca ikili medya dosyasını (video, 3D model, eğitilmiş ML ağırlıkları) doğrudan standart Git içine koyma; bunun yerine Git LFS veya harici nesne depolama (S3/DVC) kullan.',
          en: 'Avoid committing multi-gigabyte binary assets (videos, raw datasets, ML weights) directly into standard Git history; offload them to Git LFS or object storage.',
        },
      },
      tradeoffs: {
        tr: 'Merge geçmişi olduğu gibi korur ama grafik kalabalıklaşabilir. Rebase tertemiz düz bir tarihçe üretir ama paylaşılan dallarda tarihçeyi yeniden yazdığı için tehlikelidir.',
        en: 'Merge preserves exact history at the cost of noisy graphs; Rebase creates linear history but rewrites commits—dangerous on shared branches.',
      },
      pitfall: {
        tr: '`.env` dosyalarını veya API anahtarlarını bir kez commit’lemek (sonradan silsen bile!) Git geçmişinde kalıcı iz bırakır; geçmişten temizlenmezse sızıntı devam eder.',
        en: 'Committing API keys or `.env` secrets—even if deleted in the next commit—leaves them forever in Git history.',
      },
    },
    examples: [
      {
        name: 'GitHub / GitLab',
        category: 'Collaboration',
        usage: {
          tr: 'Pull Request, kod inceleme (Code Review) ve CI/CD otomasyonlarını Git dalları etrafında yürütür.',
          en: 'Drives Pull Requests, code reviews, and CI/CD pipelines directly from Git branches.',
        },
        alternatives: [
          {
            name: 'Bitbucket / Gitea / Forgejo',
            note: {
              tr: 'Bitbucket Atlassian/Jira kullanan kurumsal ekiplerde; Gitea/Forgejo ise kendi sunucunda hafif Git barındırmak için popülerdir.',
              en: 'Bitbucket pairs with Atlassian Jira; Gitea/Forgejo offer ultra-lightweight self-hosted Git forges.',
            },
          },
          {
            name: 'Jujutsu (`jj`) / Mercurial',
            note: {
              tr: 'Git ile uyumlu çalışabilen daha ergonomik yeni nesil (`jj`) veya klasik (`hg`) alternatif versiyon kontrol araçları.',
              en: 'Alternative VCS tools—Jujutsu (`jj`) wraps Git repos with effortless rebasing; Mercurial excels at monorepos.',
            },
          },
        ],
      },
      {
        name: 'Git Bisect',
        category: 'Debugging',
        usage: {
          tr: 'Binlerce commit arasında hatayı başlatan değişikliği Binary Search ile O(log n) adımda bulur.',
          en: 'Finds the exact commit that introduced a bug across thousands of commits in O(log n) steps via binary search.',
        },
      },
    ],
    prerequisites: ['programming'],
    crossLinks: [
      {
        targetId: 'graph-theory',
        relation: { tr: 'Commit ağacı yönlü döngüsüz bir graftır (DAG)', en: 'Commit history is a Directed Acyclic Graph' },
      },
      {
        targetId: 'cryptography',
        relation: { tr: 'Her commit kriptografik hash ile imzalanır', en: 'Every Git object is content-addressed via hashing' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'c1', label: { tr: 'C1 (main)', en: 'C1 (main)' } },
        { id: 'c2', label: { tr: 'C2 (main)', en: 'C2 (main)' } },
        { id: 'feat', label: { tr: 'F1 (feature)', en: 'F1 (feature)' } },
        { id: 'merge', label: { tr: 'M1 (merge)', en: 'M1 (merge)' } },
      ],
      edges: [
        { id: 'e1', from: 'c1', to: 'c2' },
        { id: 'e2', from: 'c1', to: 'feat', label: { tr: 'branch', en: 'branch' } },
        { id: 'e3', from: 'c2', to: 'merge' },
        { id: 'e4', from: 'feat', to: 'merge', label: { tr: 'PR merge', en: 'PR merge' } },
      ],
      steps: [
        {
          label: { tr: '1. Ana Dal', en: '1. Main Branch' },
          description: { tr: 'Stabil kod C1 noktasında durur.', en: 'Stable production code sits at C1.' },
          activeNodeIds: ['c1'],
        },
        {
          label: { tr: '2. Paralel Geliştirme', en: '2. Parallel Work' },
          description: { tr: 'Ekip main’de C2’yi ilerletirken sen izole feature dalında F1’i yazarsın.', en: 'While main advances to C2, you build F1 safely on an isolated branch.' },
          activeNodeIds: ['c2', 'feat'],
          activeEdgeIds: ['e1', 'e2'],
        },
        {
          label: { tr: '3. Birleştirme (Merge)', en: '3. Merge Commit' },
          description: { tr: 'İki dal M1 düğümünde birleşir; geçmiş kaybolmaz.', en: 'Both lines join at M1 without losing either branch’s history.' },
          activeNodeIds: ['merge'],
          activeEdgeIds: ['e3', 'e4'],
        },
      ],
    },
  },
  {
    id: 'software-architecture',
    parentId: 'programming',
    pillarId: 'programming',
    depth: 2,
    title: {
      tr: 'Yazılım Mimarisi & Test (Architecture & Testing)',
      en: 'Software Architecture & Testing',
    },
    shortSummary: {
      tr: 'Kod büyürken modüller arası bağımlılığı düşük tutup davranışı otomatik testlerle doğrulama.',
      en: 'Keeping module coupling low as systems grow and verifying behavior with automated tests.',
    },
    tags: ['architecture', 'clean code', 'solid', 'unit test', 'integration test', 'ci/cd', 'modüler'],
    intuition: {
      explanation: {
        tr: 'Yeni bir uygulama yazarken ilk hafta her şey rüzgâr gibi ilerler; çünkü proje küçüktür ve hangi kodun ne iş yaptığını tek bakışta görürsün. Ama aylar geçip yeni özellikler eklendikçe, küçücük bir indirim kuralını güncellerken tamamen alakasız duran bir fatura veya profil ekranının bozulmaya başladığını fark edersin.\n\n**Yazılım Mimarisi**, bu karmaşayı kontrol altında tutmak için sistemi açık ve mantıklı sınırlarla bağımsız parçalara bölme sanatıdır. Her parça yalnızca kendi uzmanlık alanını yönetir ve diğer parçalarla belirlenmiş kapılar üzerinden haberleşir; böylece bir bileşenin iç yapısını yenilediğinde geri kalan sistem bundan hiç etkilenmeden çalışmaya devam eder.\n\n**Otomatik Testler** ise bu mimarinin güvenlik kemeridir. Bir güncelleme yaptığında "acaba eski çalışan bir yeri bozdum mu?" endişesiyle her ekranı elle tıklamak yerine, bilgisayarın saniyeler içinde tüm kritik kuralları doğrulamasını sağlarsın.\n\nTemiz sınırlar ve testler olmadan büyüyen sistemler her yayını korkulu bir törene çevirirken, sağlam bir mimariye sahip ekipler bankacılık uygulamalarından e-ticaret devlerine kadar dev ürünleri günde onlarca kez güvenle günceller.',
        en: 'During week one of a new app, shipping features feels effortless because everything fits neatly in your head. Months later, tweaking one small discount rule mysteriously breaks an unrelated invoicing or profile screen—because modules have grown secretly tangled together.\n\n**Software Architecture** tames that complexity by drawing clean boundaries between parts of a system. Each module owns one focused job and talks to neighbors only through agreed-upon doorways, so replacing an internal detail never sends shockwaves across the rest of your codebase.\n\n**Automated Testing** acts as the safety harness guarding those boundaries. Instead of clicking through every screen manually before each release to make sure nothing broke, automated checks verify your promises in seconds.\n\nWithout clear borders and tests, every release turns into a stressful gamble; with them, engineering teams ship dozens of confident updates daily across banking apps, streaming platforms, and global marketplaces.',
      },
      analogy: {
        title: { tr: 'USB Girişi ve Standart Fiş', en: 'Standard Plugs & Sockets' },
        story: {
          tr: 'Klavyen bozulduğunda bilgisayarın anakartını sökmezsin; USB fişini çekip yeni klavye takarsın. Yazılımda arayüzler (interfaces) de parçaların böyle tak-çıkar olmasını sağlar.',
          en: 'When a keyboard breaks, you don’t resolder your motherboard—you unplug USB and swap it. Clean software interfaces work the same way.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Sağlam bir yazılım mimarisi iki yapısal ölçütü dengeler: aynı iş sebebiyle birlikte değişen kodları tek bir modül içinde toplayan **Yüksek Uyum (High Cohesion)** ve modüllerin birbirinin iç veri tablosuna sızması yerine dar sözleşmeler (**Interfaces**) üzerinden konuşmasını sağlayan **Düşük Bağlılık (Low Coupling)**. Bu sınırlar sayesinde bir modül yeniden yazıldığında değişimin etki alanı (**Blast Radius**) yalnızca o modülle sınırlı kalır.\n\nDoğrulama stratejisi hız ile gerçekçilik arasındaki dengeyi kuran katmanlı **Test Piramidi** üzerine kurulur. Piramidin tabanında disk veya ağ erişimi olmadan milisaniyede çalışan yüzlerce **Birim Testi (Unit Test)** saf iş kurallarını sınar; orta katmanda gerçek veritabanı sorgularını, JSON serileştirmeyi ve API sözleşmelerini doğrulayan **Entegrasyon Testleri** yer alır; en tepede ise giriş ve ödeme gibi kritik kullanıcı akışlarını gerçek bir tarayıcıda koşturan az sayıda **E2E (End-to-End — Uçtan Uca) Test** bulunur.\n\nİyi tasarlanmış API’ler tekrar eden ağ çağrılarının çifte ödeme oluşturmasını engelleyen **Idempotency Key** (aynı anahtarla gelen yinelenen isteği tek işlem sayma) ve mevcut istemcileri kırmayan geriye dönük uyumlu sürümleme kurallarıyla korunur. Hızlı birim testlerini her commit’te 10–30 saniyede koşturan **CI (Sürekli Entegrasyon)** hatları, geliştiricilerin bozulmaları dakika içinde yakalamasını sağlar.\n\nErken ve orta ölçekli projelerde tüm modülleri tek bir dağıtım biriminde ama sıkı modül sınırlarıyla tutan **Modüler Monolit** mimarisi, operasyonel karmaşıklığı ve ağ gecikmesini sıfırda tutar; yalnızca ekip sayısı veya farklı donanım ölçekleme ihtiyacı gerçekten zorladığında ilgili modül bağımsız bir mikroservise ayrılır.',
        en: 'Healthy software architecture optimizes two structural properties: **High Cohesion** (grouping logic that changes for the same business reason inside one module) and **Low Coupling** (connecting modules through narrow **Interfaces** instead of reaching into each other’s private state). Together they shrink the **Blast Radius**—the set of files affected by any single refactor.\n\nAutomated verification balances speed and realism across the **Testing Pyramid**. At the base, hundreds of isolated **Unit Tests** exercise business logic in milliseconds without disk or network I/O. In the middle, **Integration Tests** verify real SQL queries, serialization, and service adapters. At the peak, a lean suite of **End-to-End (E2E) Tests** drives critical checkout or login flows inside a real headless browser.\n\nProduction service borders also bake in defensive contracts: **Idempotency Keys** (unique client tokens ensuring retried network calls never double-charge) and backward-compatible API schemas keep external callers safe, while fast **CI (Continuous Integration)** pipelines run unit suites on every push so regressions fail within seconds.\n\nBecause splitting systems across networks adds serialization overhead and operational toil, disciplined teams start with a **Modular Monolith**—enforcing clean internal borders inside one deployable binary—and extract independent microservices later only where organizational scale or distinct compute hardware demands it.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla geliştiricinin dokunduğu ve aylarca yaşayacak her projede temiz modül sınırları + Test Piramidi uygula; erken aşamada Modüler Monolit ile başla.',
          en: 'Apply clear module boundaries and the Testing Pyramid on any multi-month or multi-developer project, starting with a well-structured Modular Monolith.',
        },
        avoidWhen: {
          tr: '2 günlük bir hackathon veya tek seferlik prototip için 6 katmanlı soyutlama ve aşırı E2E test altyapısı kurup teslim hızını boğma.',
          en: 'Avoid forcing six architectural layers or heavy E2E harnesses onto a 48-hour hackathon prototype or disposable throwaway script.',
        },
      },
      tradeoffs: {
        tr: 'Her küçük projeye mikroservis veya aşırı katmanlı "Clean Architecture" uygulamak geliştirme hızını öldürür; önce temiz bir Modüler Monolit ile başlamak çoğu ekip için daha sağlıklıdır.',
        en: 'Forcing microservices or heavy layers on small apps destroys velocity; a well-structured Modular Monolith wins for most early systems.',
      },
      pitfall: {
        tr: 'Sadece E2E testlere güvenip birim test yazmamak yavaş ve kırılgan (flaky) CI süreçleri doğurur; tam tersi her şeyi mock’lamak ise gerçek entegrasyon hatalarını gizler.',
        en: 'Relying only on E2E tests makes CI painfully slow and flaky; mocking everything hides real integration bugs.',
      },
    },
    examples: [
      {
        name: 'Vitest / Playwright',
        category: 'Testing Stack',
        usage: {
          tr: 'Milisaniyelik birim testlerle gerçek tarayıcı E2E kontrollerini aynı CI akışında birleştirir.',
          en: 'Pairs millisecond unit/logic tests with real headless browser verification in CI.',
        },
      },
      {
        name: 'Stripe API Design',
        category: 'API Architecture',
        usage: {
          tr: 'Idempotency key ve geriye uyumlu sürümlendirme ile ödeme kopmalarını güvenli hale getirir.',
          en: 'Uses idempotency keys and backward-compatible versioning so retries never double-charge.',
        },
      },
    ],
    prerequisites: ['programming'],
    crossLinks: [
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Büyük sistemlerde gevşek bağlılık kuyruklarla sağlanır', en: 'Message queues decouple services at scale' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Birim Test (Unit Test)', en: 'Unit Test' },
      rightTitle: { tr: 'Entegrasyon & E2E Test', en: 'Integration & E2E Test' },
      rows: [
        {
          aspect: { tr: 'Kapsam', en: 'Scope' },
          left: { tr: 'Tek bir fonksiyon veya modül', en: 'Single function or isolated module' },
          right: { tr: 'DB, API ve arayüzün birlikte çalışması', en: 'Real DB, API, and UI working together' },
        },
        {
          aspect: { tr: 'Hız', en: 'Speed' },
          left: { tr: 'Milisaniyeler (~1-5 ms)', en: 'Milliseconds (~1-5 ms)' },
          right: { tr: 'Saniyeler / Dakikalar', en: 'Seconds to minutes' },
        },
        {
          aspect: { tr: 'Hata Tespiti', en: 'Failure Signal' },
          left: { tr: 'Hangi satırın bozulduğunu nokta atışı söyler', en: 'Pinpoints exact broken line/logic' },
          right: { tr: 'Gerçek kullanıcı akışının çalıştığını kanıtlar', en: 'Proves the real user flow actually works' },
        },
      ],
    },
  },
];

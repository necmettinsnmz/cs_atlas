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
        tr: 'Tek başına 20 satırlık küçük bir komut dosyası yazmak mutfakta akşam yemeği pişirmeye benzer; neyi nereye koyduğunu aklında tutabilirsin. Ancak aynı yazılımı onlarca kişilik bir ekip yıllarca değiştirecek ve büyütecekse, iş hızlıca bir şeyler denemekten çıkıp sağlam bir bina mühendisliğine dönüşür.\n\nProgramlamanın en büyük sırrı şudur: Kod yalnızca bilgisayarlar için değil, onu altı ay sonra okuyup değiştirecek insanlar için yazılır. İşlemci karmaşık ama çalışan komutları saniyede çalıştırır; fakat insan zihni dağınık, belirsiz ve birbiriyle gizlice bağlantılı parçaları anlamakta zorlanır.\n\nBu dalda düşüncelerini okunabilir parçalara ayırmayı, programların belleği nasıl kullandığını, yazdığın metinlerin makine komutlarına nasıl dönüştüğünü ve tüm bunları bir ekiple çatışmadan nasıl büyüteceğini öğrenirsin.',
        en: 'Writing a 20-line script for yourself is like cooking a quick dinner: you can keep every ingredient in your head. Building a system that dozens of engineers will evolve for years is a completely different discipline—far closer to civil engineering than improvisation.\n\nThe biggest open secret in software is that code is written primarily for humans, not machines. A processor happily executes tangled instructions, yet human teams grind to a halt when names are vague, responsibilities blur, and editing one file silently breaks three others.\n\nThis pillar shows how to structure programs clearly, reason about memory lifetimes, trace how source text becomes machine instructions, and collaborate safely as codebases grow.',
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
        tr: '**Üçlü Mühendislik Dengesi: Doğruluk, Değiştirilebilirlik ve Verimlilik (The Engineering Triad):** Profesyonel yazılım mühendisliği, insan niyetini makine yürütmesine çevirirken üç rekabetçi kuvveti dengeler: **Doğruluk (Correctness)**, **Değiştirilebilirlik (Maintainability)** ve **Kaynak Verimliliği (Resource Efficiency)**. Programlama paradigmaları, tip sistemleri, bellek modelleri ve otomatik doğrulama bu üç hedefi aynı anda korumanın araçlarıdır.\n\n**Araç Zinciri Akışı: Versiyonlamadan Çalışma Zamanına (Toolchain Pipeline: VCS to Runtime):** Her değişiklik **Versiyon Kontrol (Git)** içinde içerik-adresli bir anlık görüntü (Snapshot) olarak doğar. Ardından **Derleyici veya Çalışma Zamanı (Runtime)** kaynak kodu sözdizimi ağacına ayrıştırır, statik tipleri veya sahiplik kurallarını denetler ve hedef işlemcinin komutlarına çevirir; yürütme sırasında ise Stack, Heap, Garbage Collector veya Ownership kuralları bellek ömürlerini yönetir.\n\n**Ekip Ölçeğinde Kod Kalitesi ve Güvenli Teslimat (Team-Scale Boundaries & Verification):** Küçük betikler tek kişinin zihniyle ilerleyebilir, ancak kod tabanı on binlerce satırı aştığında açık modül sınırları, statik tip güvenliği ve hızlı CI test hatları olmadan her yayın (Deploy) riskli hale gelir. Sağlam mühendislik pratiği, sistem büyüdükçe değişiklik maliyetini sabit tutar.',
        en: '**The Engineering Triad: Correctness, Maintainability & Efficiency:** Production software engineering balances three competing forces when lowering human intent into machine execution: **Correctness**, **Maintainability**, and **Resource Efficiency**. Language paradigms, type systems, memory models, and automated test suites work together to keep all three intact.\n\n**Toolchain Pipeline: From Version Snapshots to Runtime Memory:** Every change enters **Git** as an immutable, content-addressed snapshot. A **Compiler or Runtime** then parses source text into syntax trees, validates types or ownership invariants, and emits target instructions, while Stack frames, Heap allocators, a Garbage Collector, or static lifetimes govern memory at runtime.\n\n**Team-Scale Module Boundaries & Automated Verification:** Ad-hoc scripts survive small prototypes, yet once codebases grow past tens of thousands of lines, missing module contracts, weak types, and slow manual QA choke delivery velocity. Disciplined boundaries and fast CI checks keep every deploy predictable years into a system’s life.',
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
        tr: 'Programlama dilleri yazım şekli açısından farklılaşsa da asıl büyük fark "bir problemi kafanda nasıl kurguladığın"dır; buna **Paradigma** denir. Bir yaklaşım yazılımı kendi durumunu taşıyan ve birbirine mesaj gönderen aktörler gibi düşünür, diğeri ise veriyi bozmadan adım adım işleyen temiz bir üretim hattı kurar.\n\n**Nesne Yönelimli Programlama**, ilgili veriyi ve o veriye ait davranışları tek bir varlık altında toplar. **Fonksiyonel Programlama** ise veriyi yerinden oynatmak yerine, aldığı girdilerden her seferinde taze ve öngörülebilir çıktılar üreten bağımsız adımları birbirine zincirler.\n\nBu iki bakış açısı birbirinin düşmanı değildir. Bugün kullandığımız neredeyse tüm modern diller, sınırları kurarken nesne yapılarından, veri dönüştürürken ise fonksiyonel temizlikten aynı anda yararlanır.',
        en: 'Programming languages differ on the surface, yet the deeper choice is the mental model you use to organize logic—your **Paradigm**. One style imagines software as interacting entities carrying their own state; another builds a clean pipeline that transforms data step by step without side surprises.\n\n**Object-Oriented Programming (OOP)** bundles related data and behavior inside coherent entities like users, carts, or invoices. **Functional Programming (FP)** keeps data and behavior separate, chaining independent functions that take inputs and return fresh outputs without secretly mutating older state.\n\nNeither mindset owns every problem. Most modern languages seamlessly combine OOP boundaries for external services with FP clarity for core data transformations.',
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
        tr: '**OOP Sözleşmeleri: Kapsülleme ve Dinamik Yönlendirme (OOP Contracts & Dynamic Dispatch):** OOP, değişime açık bileşenleri **Kapsülleme (Encapsulation)** ve **Polimorfizm (Polymorphism)** üzerinden soyut arayüzlerin (Interfaces) arkasına gizler. Bir arayüz metodu çağrıldığında çalışma zamanı genellikle bir sanal metot tablosu (**VTable**) üzerinden somut uygulamayı seçer (**Dynamic Dispatch**); böylece çağıran kodu düzenlemeden yeni sürücüler veya eklentiler sisteme eklenebilir.\n\n**FP Değişmezliği: Saf Fonksiyonlar ve Yapısal Paylaşım (FP Immutability & Structural Sharing):** FP, **Saf Fonksiyonlar (Pure Functions)** ve **Değişmezlik (Immutability)** ile çıktının yalnızca açık parametrelere bağlı olmasını garanti eder. Veri yerinde güncellenmediği için birden fazla iş parçacığı (Thread) kilit (**Mutex**) olmadan aynı veriyi okuyabilir; kalıcı veri yapıları ise tüm ağacı kopyalamak yerine yalnızca değişen dalları yenileyen **Yapısal Paylaşım (Structural Sharing)** tekniğini kullanır.\n\n**Hibrit Mimari: Servis Sınırlarında OOP, Veri Akışında FP (Hybrid Boundaries in Practice):** Üretim mimarilerinde ödeme ağ geçidi veya depolama adaptörü gibi dış dünyayla konuşan eklenti sınırlarında OOP arayüzleri tak-çıkar esnekliği verir. İç taraftaki durum dönüşümlerinde, UI bileşenlerinde ve paralel veri işleme hatlarında ise yan etkisiz FP boru hatları birim testlerini zahmetsiz kılar ve gizli durum bozulmalarını önler.',
        en: '**OOP Contracts & Virtual Dispatch:** OOP hides mutable internals behind explicit contracts using **Encapsulation** and **Polymorphism**. Calling an interface method resolves the concrete implementation at runtime—typically through a virtual method table (**VTable** via **Dynamic Dispatch**)—allowing new adapters or plugins to drop in without touching callers.\n\n**FP Immutability & Structural Sharing:** FP enforces **Pure Functions**, **Higher-Order Functions**, and **Immutability** so outputs depend strictly on explicit inputs. Because existing values never mutate in place, concurrent threads share reads safely without **Mutex** locks, and persistent data structures apply **Structural Sharing** to clone only modified branches instead of copying whole trees.\n\n**Hybrid Architecture: OOP Seams & FP Data Flows:** Real-world systems get the best of both worlds by placing OOP interfaces at architectural seams (payment gateways, storage drivers, clocks) while keeping core business transformations, UI state reducers, and concurrent pipelines in pure FP style for effortless testing and zero hidden side effects.',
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
        tr: 'Bilgisayarında çalışan her program, verilerini tutmak için bellekte iki farklı çalışma alanı kullanır: **Stack (Yığın)** ve **Heap (Öbek)**.\n\n**Stack**, hızlı ama katı kurallı bir alandır: bir fonksiyon çalışmaya başladığında yerel değişkenleri düzenli biçimde yerleştirilir ve fonksiyon bittiği anda hepsi tek seferde temizlenir. **Heap** ise ömrü önceden kestirilemeyen veya büyüyüp küçülebilen büyük veriler için ayrılmış esnek bir havuzdur; bir fonksiyon bitse bile oradaki veri yaşamaya devam edebilir.\n\nDiller arasındaki en büyük fark Heap’teki işi biten veriyi kimin temizleyeceğidir: kimisi sorumluluğu yazılımcıya bırakır, kimisi arka planda otomatik bir temizlikçi çalıştırır, kimisi de temizlik zamanını daha program çalışmadan katı kurallarla hesaplar.',
        en: 'Every running program borrows space in memory using two complementary regions: the **Stack** and the **Heap**.\n\nThe **Stack** is fast and strictly ordered: each function call places its local variables on top, and the instant that function finishes, its space clears automatically. The **Heap** is a larger, flexible pool for data that must grow dynamically or stay alive long after the function that created it returns.\n\nThe defining difference across programming languages is who reclaims finished Heap space: leaving cleanup to the developer, running an automatic background collector, or enforcing strict cleanup rules before the program even starts.',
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
        tr: '**Stack Çerçeveleri ve Önbellek Yerelliği (Stack Frames & Cache Locality):** **Stack** tahsisi yalnızca işlemcinin Stack Pointer yazmacını (`RSP`/`SP`) kaydırmaktan ibaret tek bir makine komutudur ve nanosaniyeler sürer. Çerçeveler bitişik bellek adreslerinde durduğu için CPU’nun **L1/L2 Önbelleğiyle** yüksek uzamsal yerellik (Spatial Locality) sağlar ve bellek parçalanması üretmez; ancak her iş parçacığının Stack boyutu sınırlıdır (genelde 1–8 MB).\n\n**Heap Tahsisi, Parçalanma ve Geri Kazanım Modelleri (Heap Allocators & Reclamation):** **Heap** tahsisleri `jemalloc`, `mimalloc` veya `glibc malloc` gibi bir bellek yöneticisi üzerinden serbest blok listeleri arar ve zamanla **Bellek Parçalanmasına (Fragmentation)** yol açabilir. Ömrü dolan blokları toplamak için **Garbage Collection** motorları (JVM, V8, Go) Stack köklerinden canlı nesneleri işaretler (**Mark**) ve erişilemeyenleri temizler (**Sweep**); buna karşın **Rust Ownership** ve **C++ RAII** kapsam çıkışında derleme anında deterministik serbest bırakma kodu üretir.\n\n**Kuyruk Gecikmesi ve Üretim Ortamında Bellek Seçimi (Tail Latency & Production Tradeoffs):** Yüksek frekanslı alım-satım (HFT), ses motorları ve oyun çekirdeklerinde GC’nin neden olduğu duraksama sıçramalarını (**Stop-the-World Tail Latency**) önlemek için Stack öncelikli veri yerleşimi, Arena / Object Pool tahsisi veya Rust/C++ seçilir. Web API’leri ve iş sistemlerinde ise modern eşzamanlı GC’lerin 1 ms altı duraksamaları, %20–50 ek RAM karşılığında yüksek geliştirici hızı sağlar.',
        en: '**Stack Frame Allocation & CPU Cache Locality:** **Stack** allocation is a single CPU instruction adjusting the Stack Pointer register (`SP`), executing in nanoseconds with zero metadata overhead. Contiguous stack frames align naturally with **L1/L2 CPU Caches** and avoid fragmentation, though each OS thread caps stack size (typically 1–8 MB).\n\n**Heap Allocators, Fragmentation & Reclamation Strategies:** **Heap** allocations call an allocator (`jemalloc`, `mimalloc`, `glibc malloc`) to locate free blocks and track sizes, risking internal and external fragmentation. For cleanup, **Garbage-Collected** runtimes (JVM, V8, Go) trace reachable objects from stack roots (**Mark**) and reclaim dead blocks (**Sweep**), whereas **C++ RAII** and **Rust Ownership** emit deterministic deallocation instructions at scope exit.\n\n**Tail Latency Budgets & Production Memory Selection:** Real-time audio, game engines, and low-latency trading avoid unpredictable **Stop-the-World GC pauses** by favoring stack structs, **Arena / Object Pools**, or Rust/C++. Conversely, web backends gladly trade ~20–50% extra RAM headroom for modern concurrent GCs (sub-1 ms pauses) and rapid iteration speed.',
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
        tr: 'İnsanlar okunabilir kelimeler ve mantık ifadeleriyle kod yazar; fakat işlemci bu kelimelerin hiçbirini anlamaz, yalnızca kendi ikili elektrik komutlarını çalıştırır. Aradaki bu dil engelini aşan iki temel tercüman vardır: **Derleyici (Compiler)** ve **Yorumlayıcı (Interpreter)**.\n\n**Derleyici**, tüm kaynak kodunu daha program çalışmaya başlamadan önce baştan sona inceler, yazım ve tür hatalarını erkenden yakalar ve doğrudan donanımın hızla yürüteceği tek parça bir dosyaya çevirir. **Yorumlayıcı** ise kodu önceden bütünüyle çevirmek yerine çalışırken adım adım okuyup uygular; bu sayede anında başlar ama genellikle daha yavaş çalışır.\n\nGünümüzde pek çok popüler dil bu iki dünyanın ortasında buluşur: kodu bekletmeden hemen başlatır, ardından program çalışırken en çok tekrar eden sıcak bölümleri hızlandırmak için yerel makine komutlarına çevirir.',
        en: 'Humans express logic using readable words and symbols, yet a processor understands none of that text—it only executes raw binary instructions. Two translators bridge this gap: **Compilers** and **Interpreters**.\n\nA **Compiler** inspects your entire program before execution, catches syntax and type errors ahead of time, simplifies wasteful steps, and outputs a fast native file. An **Interpreter** starts running right away by reading and executing instructions step-by-step on the fly, trading peak speed for instant startup and flexibility.\n\nModern language engines frequently combine both strengths: begin running immediately with lightweight translation, then upgrade the busiest loops into full native machine speed while the program runs.',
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
        tr: '**Ön Uç ve Arka Uç Ayrımı: Paylaşılan Ara Temsil (Frontend-Backend Separation & Shared IR):** Modern derleyiciler kaynak dili çözen bir **Ön Uç (Frontend)** ile hedef işlemciye kod üreten bir **Arka Uç (Backend)** arasında temiz bir sınır çizer. **LLVM** gibi ortak bir **Ara Temsil (IR — Intermediate Representation)** kullanmak sayesinde Rust, C++ ve Swift gibi farklı diller tek bir optimizasyon altyapısını paylaşarak hem x86-64 hem ARM64 için makine kodu üretebilir.\n\n**Sözcük Tarama, AST ve Optimizasyon Geçişleri (Lexing, AST Lowering & Optimization Passes):** Kaynak dosya önce **Lexer** ile jetonlara (`let`, `x`, `=`, `5`) bölünür; ardından **Parser** işlem önceliğini yansıtan bir **Soyut Sözdizimi Ağacı (AST)** kurar. Anlamsal analiz tip ve kapsam kurallarını doğruladıktan sonra ağaç IR’ye indirilir ve **Dead Code Elimination**, **Constant Folding** ve **Function Inlining** gibi optimizasyon geçişlerinden geçirilip yazmaç atamasıyla (Register Allocation) makine komutlarına dönüştürülür.\n\n**AOT Soğuk Başlangıcı vs JIT Çalışma Zamanı Profili (AOT Cold Starts vs JIT Profiling):** **AOT (Ahead-of-Time)** derleme (Go, Rust, C++) 1–5 ms içinde ayağa kalkan bağımsız ikili dosyalar ürettiği için CLI araçlarında ve Serverless ortamlarda parlar. Buna karşılık **JIT (Just-In-Time)** motorları (V8, JVM) başlangıçta ısınma süresi (Warm-up) ve ek bellek harcar ama uzun ömürlü sunucularda canlı trafik tiplerini gözlemleyerek sıcak döngüleri dinamik biçimde özelleştirebilir.',
        en: '**Frontend-Backend Separation & Shared Intermediate Representation:** Production compilers split into a language-specific **Frontend** and a hardware-targeting **Backend** joined by a common **Intermediate Representation (IR)**. Shared backends like **LLVM** let languages as diverse as C++, Rust, and Swift reuse hundreds of optimizations while targeting x86-64, ARM64, and WebAssembly.\n\n**Lexing, AST Lowering & Optimization Passes:** Source text enters a **Lexer** that emits tokens, then a **Parser** constructs an **Abstract Syntax Tree (AST)**. Semantic analysis validates types and symbol scopes before lowering the AST to IR, where optimization passes—**Constant Folding**, **Dead-Code Elimination**, **Loop Unrolling**, and **Function Inlining**—simplify code prior to register allocation and machine opcode emission.\n\n**AOT Cold Starts vs JIT Runtime Specialization:** **AOT (Ahead-of-Time)** toolchains (Rust, Go, C++) emit standalone binaries with ~1–5 ms cold starts, dominating CLIs and serverless lambdas. **JIT (Just-In-Time)** virtual machines (JVM, V8) consume warm-up CPU and extra RAM, yet leverage live runtime profiling on long-lived servers to inline and specialize hot paths aggressively.',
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
        tr: 'Bir projeyi geliştirirken klasörleri `proje_son.zip`, `proje_son_duzeltme.zip` diye yedeklemek kısa sürede dağılır; iki kişi aynı dosyaya dokunduğunda ise birbirinin emeğini farkında olmadan ezer. **Git** gibi bir versiyon kontrol sistemi, projenin tüm tarihçesini güvenilir bir zaman makinesi gibi kaydeder.\n\nYaptığın her anlamlı değişikliği açıklayıcı bir notla **Kayıt Noktası** olarak saklarsın; böylece aylar sonra bile bir satırın neden değiştiğini hemen görürsün. Üstelik ana ürünü hiç riske atmadan ayrı bir **Dal (Branch)** açıp yeni fikirleri özgürce deneyebilirsin.\n\nYeni özelliğin çalıştığından emin olduğunda çalışmanı ana koda geri birleştirirsin. Canlıya çıkan bir hata haftalar sonra fark edilirse bile tüm ekibin işini bozmadan hatalı adımı nokta atışı bulup geri alabilirsin.',
        en: 'Saving folders named `project_final_v2_real.zip` collapses the instant a second teammate edits the same code. A version control system like **Git** acts as a collaborative time machine for your entire codebase.\n\nEach milestone is recorded as a clear snapshot capturing what changed, who made it, and why. Need to test a risky rewrite without breaking what users currently depend on? You open an isolated **Branch** and experiment safely.\n\nOnce verified, you bring that work back into the main timeline. Even if a bug is discovered weeks later, version control lets you pinpoint the exact moment it entered and restore stability in seconds.',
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
        tr: '**İçerik Adreslemeli Nesne Deposu: Blob, Tree ve Commit (Content-Addressed Object Store):** Git kullanıcıya satır farkları (Diff) gösterse de çekirdeğinde **İçerik Adreslemeli (Content-Addressed)** bir anahtar-değer deposudur. Her dosya içeriği (`blob`), klasör anlık görüntüsü (`tree`) ve kayıt düğümü (`commit`), kendi içeriğinin SHA-1/SHA-256 özetiyle `.git/objects` altında sıkıştırılarak kimliklenir; bu yüzden tek bir bit bile değişse hash değişir ve bozulma anında tespit edilir.\n\n**Yönlü Döngüsüz Graf (DAG) ve 41 Baytlık Dal İşaretçileri (Commit DAG & Lightweight Refs):** `git commit` çalıştırıldığında yeni `tree` yapısını ve önceki commit’in `parent` hash’ini bağlayan bir düğüm yazılır; böylece tüm geçmiş değişmez bir **Yönlü Döngüsüz Graf (DAG)** oluşturur. Bir dal (`branch`) oluşturmak diskte klasör kopyalamaz—yalnızca ilgili commit ID’sini saklayan 41 baytlık hafif bir metin dosyasıdır (`HEAD` ise aktif dalı gösterir).\n\n**Dağıtık Klonlar, Bisect ve Monorepo Ölçekleme (Offline DAGs, Bisect & Monorepos):** Her klon tüm DAG geçmişini yerelde tuttuğu için dal değiştirme, geçmiş tarama ve `git bisect` ile `O(log n)` adımda hata yakalama ağ olmadan milisaniyede çalışır. Milyonlarca dosya barındıran dev depolarda (Monorepo) disk ve indirme süresini kontrol altında tutmak için **Sparse Checkout** ve **Partial / Shallow Clone** teknikleri uygulanır.',
        en: '**Content-Addressed Object Store: Blobs, Trees & Commits:** Although Git renders line diffs for humans, its core is a **content-addressed key-value database** inside `.git/objects`. Every file snapshot (`blob`), directory listing (`tree`), and milestone (`commit`) is keyed by its cryptographic SHA-1/SHA-256 digest—meaning any single-bit corruption changes the ID and is caught automatically.\n\n**Commit DAG History & Lightweight Branch Pointers:** Each `git commit` records a `tree` hash plus one or more `parent` commit hashes, weaving project history into an immutable **Directed Acyclic Graph (DAG)**. Opening a new branch never duplicates folders on disk; a branch is literally a 41-byte pointer file holding one commit hash, with `HEAD` tracking your active ref.\n\n**Distributed Clones, Bisect Search & Monorepo Scaling:** Because every local clone holds the DAG, branching, diffing, and `git bisect` binary-search debugging across thousands of commits run offline in milliseconds. On massive monorepos with millions of objects, teams pair **Sparse Checkout** with **Partial/Shallow Clones** to fetch only needed paths and recent history.',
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
        tr: 'Yeni bir uygulama yazarken ilk hafta her şey çok hızlı ilerler; çünkü proje küçüktür ve hangi kodun nerede olduğunu kolayca görürsün. Ama aylar geçip yeni özellikler eklendikçe, küçücük bir fiyat kuralını değiştirirken alakasız başka bir ekranın bozulmaya başladığını fark edersin.\n\n**Yazılım Mimarisi**, bu karmaşayı kontrol altına almak için sistemi net sınırlarla parçalara bölme sanatıdır. Her parça yalnızca kendi sorumluluğunu üstlenir ve diğer parçalarla belirlenmiş kapılar üzerinden haberleşir; böylece bir bileşeni yenilediğinde geri kalanı bundan habersiz çalışmaya devam eder.\n\n**Otomatik Testler** ise bu mimarinin güvenlik kemeridir. "Son değişikliğim eski çalışan özellikleri bozdu mu?" kaygısını her seferinde elle tıklayarak denemek yerine saniyeler içinde bilgisayara doğrulatırsın.',
        en: 'During week one of a new app, adding features feels effortless because everything fits in your head. Months later, tweaking a small pricing rule mysteriously breaks an unrelated checkout screen—because parts of the codebase have grown secretly tangled together.\n\n**Software Architecture** tames that growth by drawing clear borders between modules. Each piece owns one well-defined responsibility and talks to neighbors only through agreed-upon doorways, so replacing an internal detail never sends shockwaves across the rest of the system.\n\n**Automated Testing** acts as the safety harness protecting those borders. Rather than clicking through every screen manually before each release, fast automated checks prove in seconds that existing promises still hold.',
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
        tr: '**Yüksek Uyum ve Düşük Bağlılık Sınırları (High Cohesion & Low Coupling):** Sağlam bir yazılım mimarisi iki yapısal ölçütü optimize eder: birlikte değişen iş kurallarını aynı modülde tutan **Yüksek Uyum (High Cohesion)** ve modüllerin birbirinin iç veri yapılarına sızması yerine soyut sözleşmelere (**Interfaces**) dayanmasını sağlayan **Düşük Bağlılık (Low Coupling)**. Bu sınırlar, bir değişiklik yaptığında test edilmesi gereken etki alanını (Blast Radius) küçük tutar.\n\n**Test Piramidi: Birim, Entegrasyon ve Uçtan Uca Doğrulama (The Testing Pyramid):** Doğrulama stratejisi katmanlı **Test Piramidi** üzerine kurulur. Tabanda ağ veya disk G/Ç’si olmadan milisaniyede çalışan yüzlerce **Birim Testi (Unit Test)** saf iş kurallarını sınar; ortada gerçek veritabanı sorgularını, serileştirmeyi ve API sözleşmelerini doğrulayan **Entegrasyon Testleri** yer alır; tepede ise giriş ve ödeme gibi kritik kullanıcı yolculuklarını tarayıcıda koşturan az sayıda **E2E Testi** bulunur.\n\n**CI Geri Bildirim Hızı ve Evrimsel Modüler Monolit (CI Feedback Loops & Modular Monoliths):** Birim testlerini her commit’te 10–30 saniye içinde çalıştırmak geliştirici akışını korurken, sözleşme testleri geriye dönük API kırılmalarını canlıya çıkmadan yakalar. Modül sınırlarını baştan katı tutan ekipler, operasyonel karmaşayı düşük tutan bir **Modüler Monolit** ile başlayıp yalnızca gerçek ölçekleme gerektiğinde tek bir modülü mikroservise ayırabilir.',
        en: '**High Cohesion, Low Coupling & Interface Contracts:** Healthy software architecture optimizes two structural properties: **High Cohesion** (grouping logic that changes for the same reason inside one module) and **Low Coupling** (having modules communicate through narrow **Interfaces** rather than reaching into private state). Together they shrink the blast radius of every refactor.\n\n**The Testing Pyramid: Unit, Integration & E2E Layers:** Automated verification balances speed and realism across the **Testing Pyramid**. At the base, hundreds of isolated **Unit Tests** exercise domain rules in milliseconds without disk or network I/O. In the middle, **Integration Tests** verify real SQL queries, serialization, and external adapter contracts. At the top, a lean suite of **End-to-End (E2E) Tests** drives critical flows through a real browser.\n\n**Fast CI Feedback Loops & Evolving Modular Monoliths:** Running fast unit suites on every push keeps CI feedback under a minute while contract tests and idempotent API boundaries protect downstream consumers before release. Enforcing clean module seams early lets teams ship rapidly inside a **Modular Monolith** and extract separate services later only where scaling demands it.',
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

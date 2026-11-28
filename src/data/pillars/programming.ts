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
        tr: 'Tek başına 20 satırlık küçük bir komut dosyası yazmak mutfakta akşam yemeği pişirmeye benzer; neyi nereye koyduğunu aklında tutabilirsin. Ancak aynı kodu 50 kişilik bir ekip 10 yıl boyunca değiştirecek ve büyütecekse, iş yemek yapmaktan çıkarıp koca bir binanın mühendisliğine dönüşür.\n\nProgramlamanın en büyük sırrı şudur: Kod aslında bilgisayarlar için değil, onu altı ay sonra okuyup değiştirecek insanlar için yazılır. Bilgisayar karmaşık ama çalışan bir kodu saniyede çalıştırır; fakat insan zihni dağınık, belirsiz ve birbiriyle gizlice bağlantılı parçaları anlamakta zorlanır.\n\nBu dalda kodunu nasıl parçalara böleceğini, belleğin nasıl yönetildiğini, yazdığın kelimelerin makine diline nasıl çevrildiğini ve tüm bunları bir ekiple çatışmadan nasıl büyüteceğini öğrenirsin.',
        en: 'Writing a 20-line script for yourself is like cooking dinner: you can keep every ingredient in your head. Building a system that 50 engineers will evolve for ten years is a completely different discipline—more like civil engineering than quick cooking.\n\nThe biggest open secret in software is that code is written primarily for humans, not machines. A processor happily runs tangled instructions, but human developers grind to a halt when behavior is hidden, names are unclear, and changing one file silently breaks three others.\n\nThis pillar shows how to structure programs clearly, understand how memory lives and gets reclaimed, trace how source text compiles to machine instructions, and collaborate safely with version control and tests.',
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
        tr: '**Temel Mekanizma:** Yazılım mühendisliği, insan niyetini makine yürütmesine dönüştürürken üç temel boyutu dengeler: **Doğruluk (Correctness)**, **Değiştirilebilirlik (Maintainability)** ve **Kaynak Verimliliği (Efficiency)**. Bunun için programlama paradigmaları, bellek modelleri, derleyici araç zincirleri ve otomatik doğrulama süreçleri bir arada kullanılır.\n\n**Perde Arkasında Adım Adım:** Bir kod parçası yazıldığında önce **Versiyon Kontrol (Git)** geçmişine içerik-adresli bir düğüm olarak kaydedilir. Ardından **Derleyici veya Çalışma Zamanı (Runtime)** kodun sözdizimini ayrıştırır, tip ve bellek kurallarını denetler ve hedef işlemcinin komutlarına indirger. Çalışma sırasında ise seçilen bellek stratejisi (Stack, Heap, Garbage Collector veya Ownership) verilerin ömrünü yönetir.\n\n**Ölçek ve Pratik Etki:** Küçük projelerde kodun "çalışması" yeterli görünse de ekip büyüdükçe modüller arası sınırlar, statik tipler ve hızlı birim testleri olmadan geliştirme hızı hızla düşer. Sağlam mühendislik pratiği, her değişikliği güvenli ve geri alınabilir kılar.',
        en: '**Core Mechanism:** Software engineering translates human intent into reliable machine execution while balancing three forces: **Correctness**, **Maintainability**, and **Resource Efficiency**. Achieving all three relies on programming paradigms, memory models, compiler pipelines, and automated verification.\n\n**Under the Hood Step-by-Step:** Every change begins inside **Version Control (Git)** as an immutable snapshot. Next, a **Compiler or Runtime** parses source text into syntax trees, enforces type and memory rules, and emits machine instructions. At runtime, the language’s memory model—Stack frames, Heap allocators, a Garbage Collector, or compile-time Ownership—governs every allocation’s lifetime.\n\n**Scale & Practical Impact:** Early prototypes survive on ad-hoc scripts, but as codebases pass tens of thousands of lines, missing module boundaries, types, and automated tests make every deploy risky. Strong fundamentals keep change velocity steady years into a project’s life.',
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
        tr: 'Programlama dilleri farklı araçlara benzer, fakat asıl farkı belirleyen şey "bir problemi kafanda nasıl kurguladığın"dır. Buna **Paradigma** diyoruz. Kimi yazılımcı sistemi birbiriyle mesajlaşan küçük aktörler gibi düşünür, kimi ise veriyi bir üretim bandından geçirip dönüştüren saf adımlar gibi tasarlar.\n\n**Nesne Yönelimli Programlama (OOP)** dünyayı "Araba", "Kullanıcı" veya "Fatura" gibi kendi verisini ve yeteneklerini içinde taşıyan nesnelerle anlatır. **Fonksiyonel Programlama (FP)** ise elindeki veriyi yerinde değiştirmek yerine, girdi alıp tertemiz yeni bir çıktı üreten bağımsız fonksiyonları birbirine zincirler.\n\nİkisinden biri "her zaman daha iyi" değildir. Modern dillerin neredeyse tamamı (TypeScript, Rust, Python, Kotlin) bu iki yaklaşımın güçlü yanlarını bir arada kullanmana izin verir.',
        en: 'Programming languages differ in syntax, yet the deeper difference is the mental model you use to organize logic—your **Paradigm**. One style imagines software as interacting characters holding their own state; another treats software like a clean factory pipeline transforming immutable data.\n\n**Object-Oriented Programming (OOP)** groups related data and behavior together into entities like `User`, `Cart`, or `Invoice`. **Functional Programming (FP)** separates data from behavior, chaining pure functions that take inputs and return fresh outputs without secretly mutating anything behind your back.\n\nNeither paradigm wins every problem. Almost every modern language—TypeScript, Rust, Python, Scala, or C#—blends OOP structure for system boundaries with FP purity for data transformations.',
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
        tr: '**Temel Mekanizma:** **OOP**, **Kapsülleme (Encapsulation)**, **Polimorfizm (Polymorphism)** ve sözleşme arayüzleri (Interfaces) üzerinden değişebilen parçaları gizler. **FP** ise **Değişmezlik (Immutability)**, **Saf Fonksiyonlar (Pure Functions)** ve **Yüksek Mertebeli Fonksiyonlar (Higher-Order Functions)** kullanarak aynı girdiye her zaman aynı çıktıyı vermeyi garanti eder.\n\n**Perde Arkasında Adım Adım:** OOP’de bir metot çağrısı genellikle sanal tablo (VTable) üzerinden çalışma anında doğru somut sınıfa yönlendirilir (Dynamic Dispatch); bu da eklenti mimarilerini kolaylaştırır. FP’de ise veri değiştirilmediği için iki iş parçacığı (Thread) aynı veriyi kilit (Mutex) olmadan güvenle okuyabilir ve büyük yapılarda **Yapısal Paylaşım (Structural Sharing)** ile sadece değişen dallar kopyalanır.\n\n**Ölçek ve Pratik Etki:** İş kurallarının ve dış servis adaptörlerinin (ödeme sağlayıcısı, veritabanı) sınırlarında OOP arayüzleri tak-çıkar esneklik sağlar. Veri işleme hatlarında, React durum yönetiminde ve eşzamanlı hesaplamalarda ise FP yaklaşımı yan etki (Side Effect) hatalarını ve test kurulum maliyetini dramatik biçimde düşürür.',
        en: '**Core Mechanism:** **OOP** hides internal state and swaps implementations behind contracts using **Encapsulation** and **Polymorphism**. **FP** relies on **Immutability**, **Pure Functions**, and **Higher-Order Functions** so computations depend solely on their explicit arguments.\n\n**Under the Hood Step-by-Step:** In OOP, calling an interface method resolves dynamically at runtime (often via a virtual method table, or VTable), letting new plugin classes drop in without editing callers. In FP, because existing objects are never mutated in place, concurrent threads can share reads safely without locks, and persistent data structures use **Structural Sharing** to reuse unchanged branches instead of copying whole trees.\n\n**Scale & Practical Impact:** Use OOP interfaces at architectural seams—such as swapping payment gateways or storage drivers—and lean on FP pipelines for state transitions, UI rendering, and parallel data transforms where predictable, side-effect-free code makes unit testing effortless.',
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
        tr: 'Bilgisayarında çalışan her program, verilerini saklamak için çalışma belleğinde (RAM) yer kiralar. Programlama dilleri bu kiralamayı iki farklı alan üzerinden yapar: **Stack (Yığın)** ve **Heap (Öbek)**.\n\n**Stack**, hızlı ama katı kurallı bir alandır: bir fonksiyon çalışmaya başladığında yerel değişkenleri üst üste dizilir, fonksiyon bittiği anda da hepsi tek hamlede silinir. **Heap** ise ömrü önceden belli olmayan büyük veriler için serbest bir depodur; bir veriyi burada saklarsan başka fonksiyonlar da ona işaretçi (Pointer) aracılığıyla ulaşabilir.\n\nAsıl soru Heap’teki veriyi kimin temizleyeceğidir: C/C++’ta yazılımcı elle siler, Java/Go/JavaScript’te arka planda bir **Çöp Toplayıcı (Garbage Collector)** gezip kullanılmayanları temizler, Rust’ta ise derleyici daha program çalışmadan kurallarla temizlik yerini belirler.',
        en: 'Every running program rents space in RAM to hold variables, and it splits that memory into two distinct regions: the **Stack** and the **Heap**.\n\nThe **Stack** is fast and strictly ordered: each function call places its local variables on top, and the instant the function returns, they vanish automatically. The **Heap** is a larger, flexible pool for data that needs to outlive a single function call or grow dynamically.\n\nThe big design choice across languages is who cleans up the Heap. C/C++ leaves it to the programmer, Java/Go/JS run an automatic **Garbage Collector** in the background, and Rust lets the compiler schedule cleanup statically before the program ever runs.',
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
        tr: '**Temel Mekanizma:** **Stack** tahsisi yalnızca işlemcinin Stack Pointer yazmacını (Register) kaydırmaktan ibarettir ve nanosaniyeler sürer; bellek bitişik olduğu için CPU önbelleğiyle (L1/L2 Cache) mükemmel uyum içindedir. **Heap** tahsisinde ise bellek yöneticisi (Allocator — ör. `jemalloc`, `mimalloc`) boş blok listesinde uygun yer arar ve zamanla bellek parçalanması (Fragmentation) oluşabilir.\n\n**Perde Arkasında Adım Adım:** **Garbage Collection (GC)** kullanan dillerde (JVM, V8, Go) motor periyodik olarak Stack köklerinden başlayıp erişilebilir tüm nesneleri işaretler (Mark) ve erişilemeyenleri serbest bırakır (Sweep). Bu işlem sırasında kısa süreli **Duraksamalar (Stop-the-World Pauses)** yaşanabilir. **Rust** gibi dillerde ise Sahiplik (Ownership) kuralları sayesinde her değerin kapsam sonuna derleyici otomatik `free` komutu yerleştirir.\n\n**Ölçek ve Pratik Etki:** Yüksek frekanslı alım-satım (HFT), oyun motorları veya ses işleme gibi milisaniye altı gecikme (Tail Latency) isteyen yerlerde GC duraksamaları kritik sorun çıkarır; burada Stack öncelikli tasarım, Arena/Object Pool kullanımı veya Rust/C++ tercih edilir. Tipik web API’lerinde ise modern GC’lerin (ZGC, Go GC) ~1 ms altındaki duraksamaları geliştirici hızı karşılığında makul bir bedeldir.',
        en: '**Core Mechanism:** **Stack** allocation is a single CPU instruction moving the Stack Pointer—taking nanoseconds with zero fragmentation and great L1/L2 cache locality. **Heap** allocation invokes an allocator (such as `jemalloc` or `glibc malloc`) to search free blocks, manage metadata, and risk memory fragmentation.\n\n**Under the Hood Step-by-Step:** In **Garbage-Collected** runtimes (JVM, V8, Go), the collector periodically traces live objects starting from Stack roots (**Mark**) and reclaims unreachable blocks (**Sweep**), sometimes pausing app threads briefly. In **Ownership-based** or manual languages (Rust, C++), RAII and compile-time lifetimes insert deterministic deallocation right as a scope exits.\n\n**Scale & Practical Impact:** For real-time audio, game engines, or sub-millisecond trading systems, unpredictable GC tail-latency spikes matter, favoring Stack allocation, Object Pools/Arenas, or Rust/C++. For most web backends and business apps, modern concurrent GCs (often <1 ms pauses) trade a ~20–50% RAM overhead for much faster feature delivery.',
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
        tr: 'İnsanlar `if (toplam > 100)` gibi okunabilir cümlelerle kod yazar; fakat işlemci bu kelimelerin hiçbirini anlamaz, yalnızca kendi ikili (0 ve 1) makine komutlarını çalıştırır. Aradaki bu dil engelini aşan iki temel tercüman vardır: **Derleyici (Compiler)** ve **Yorumlayıcı (Interpreter)**.\n\n**Derleyici**, tüm kaynak kodunu daha program çalışmadan önce baştan sona inceler, hataları yakalar, gereksiz işlemleri sadeleştirir ve doğrudan işlemcinin anlayacağı hızlı bir dosyaya çevirir. **Yorumlayıcı** ise kodu önceden tek parça çevirmek yerine çalışırken satır satır okuyup uygular—bu sayede hemen başlatılır ama genellikle daha yavaş çalışır.\n\nBugün Java, C# ve JavaScript gibi diller iki dünyanın ortasında buluşan **JIT (Tam Zamanında Derleme)** yöntemini kullanır: kodu hızlıca başlatır, ardından en çok çalışan kısımları çalışma sırasında hızlandırır.',
        en: 'Humans write readable statements like `if (total > 100)`, yet a CPU understands none of those words—it only executes raw binary opcodes. Two translators bridge this gap: **Compilers** and **Interpreters**.\n\nA **Compiler** reads your entire program ahead of time, catches type or syntax mistakes before launch, simplifies wasteful steps, and emits a fast native binary. An **Interpreter** starts executing right away by reading and running instructions step-by-step on the fly, trading peak speed for instant startup and flexibility.\n\nModern engines behind JavaScript, Java, and C# combine both via **JIT (Just-In-Time) Compilation**: launch immediately with lightweight execution, then compile frequently run loops to native machine speed.',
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
        tr: '**Temel Mekanizma:** Derleyici boru hattı iki ana aşamaya ayrılır: kaynak dili anlayan **Ön Uç (Frontend)** ve hedef işlemciye özel makine kodu üreten **Arka Uç (Backend)**. Bu ayrım sayesinde LLVM gibi tek bir optimizasyon altyapısı hem Rust hem C++ hem Swift için x86 ve ARM işlemcilerine kod üretebilir.\n\n**Perde Arkasında Adım Adım:** Kaynak metin önce **Lexer** ile anlamlı jetonlara (`let`, `x`, `=`, `5`) ayrılır. **Parser**, bu jetonlardan hiyerarşik bir **Soyut Sözdizimi Ağacı (AST)** kurar. Ardından **Anlamsal Analiz (Semantic Check)** tip uyumsuzluklarını yakalar ve ağaç **Ara Temsile (IR — Intermediate Representation)** dönüştürülür. Optimizasyon katmanı ölü kodları siler (Dead Code Elimination) ve küçük fonksiyonları çağrıldığı yere gömer (Inlining); son olarak hedef işlemci için makine komutları yazılır.\n\n**Ölçek ve Pratik Etki:** **AOT (Ahead-of-Time)** derleme (Go, Rust, C++) 1-5 ms içinde ayağa kalkan tek bir ikili dosya verdiği için Serverless ve CLI araçlarında parlar. **JIT** motorları (V8, JVM) ise ilk saniyelerde ısınma (Warm-up) ve ek bellek harcar ama uzun süre çalışan sunucularda gerçek trafik tiplerini görerek AOT kadar, bazen daha da hızlı kod üretebilir.',
        en: '**Core Mechanism:** A compiler pipeline splits into a **Frontend** (understanding source syntax and types) and a **Backend** (optimizing and targeting hardware). Shared backends like **LLVM** let languages as different as Rust, C++, and Swift target both x86 and ARM from one common **Intermediate Representation (IR)**.\n\n**Under the Hood Step-by-Step:** First, the **Lexer** tokenizes raw text (`let`, `x`, `=`, `5`). The **Parser** builds an **Abstract Syntax Tree (AST)** representing grammar precedence. Semantic analysis verifies types and scopes, then lowers the AST into IR. Optimization passes run—such as constant folding, dead-code elimination, and function inlining—before emitting target machine opcodes.\n\n**Scale & Practical Impact:** **AOT (Ahead-of-Time)** compilation (Go, Rust) produces standalone binaries with ~1–5 ms cold starts, ideal for CLIs and serverless lambdas. **JIT** runtimes (JVM, V8) consume extra RAM and warm-up CPU, yet leverage live runtime profiling in long-lived servers to optimize hot loops dynamically.',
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
        tr: 'Bir projeyi geliştirirken dosyaları `proje_son.zip`, `proje_son_duzeltme.zip` diye yedeklemek hem yer kaplar hem de iki kişi aynı anda çalışınca birbirinin emeğini ezer. **Git** gibi bir versiyon kontrol sistemi, projenin tarihçesini bir zaman makinesi gibi kaydeder.\n\nYaptığın her anlamlı değişikliği bir **Kayıt Noktası (Commit)** olarak saklarsın; böylece aylar sonra bile "bu satırı kim, ne zaman ve hangi gerekçeyle değiştirmiş?" sorusunun cevabını saniyesinde görürsün. Üstelik ana ürünü hiç riske atmadan ayrı bir **Dal (Branch)** açıp yeni özellikler deneyebilirsin.\n\nYeni özelliğin çalıştığından emin olduğunda dalını ana koda geri birleştirirsin. Bir hata çıkarsa da tüm ekibin çalışmasını kaybetmeden tek komutla güvenli bir önceki noktaya dönebilirsin.',
        en: 'Saving folders named `project_final_v2_real.zip` breaks down the moment a second teammate edits the same file. A version control system like **Git** acts as a collaborative time machine for your codebase.\n\nEvery milestone is captured as an immutable snapshot (**Commit**), recording what changed, who changed it, and why. Need to experiment with a risky rewrite? You open an isolated **Branch** without touching the stable version users rely on.\n\nOnce tested, you merge your branch back in. If a bug slips into production weeks later, Git lets you pinpoint the exact commit that broke it and revert cleanly in seconds.',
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
        tr: '**Temel Mekanizma:** Git, yüzeyde dosya farklarını (Diff) gösterse de çekirdeğinde **İçerik Adreslemeli (Content-Addressed)** bir anahtar-değer deposudur. Her dosya içeriği (`blob`), klasör yapısı (`tree`) ve kayıt (`commit`) kendi içeriğinin kriptografik SHA-1/SHA-256 özetiyle (Hash) kimliklenir.\n\n**Perde Arkasında Adım Adım:** `git commit` çalıştırdığında Git çalışma dizinindeki yeni dosyaları sıkıştırıp nesne deposuna yazar, ardından bir önceki commit’in hash’ini ebeveyn (`parent`) olarak işaretleyen yeni bir düğüm oluşturur. Böylece tüm proje geçmişi bir **Yönlü Döngüsüz Graf (DAG — Directed Acyclic Graph)** haline gelir. Bir dal (`branch`) ise tüm klasörü kopyalamaz; yalnızca ilgili commit hash’ini tutan 41 baytlık hafif bir işaretçidir.\n\n**Ölçek ve Pratik Etki:** Git’in dağıtık yapısı sayesinde her geliştiricinin bilgisayarında tüm tarihçenin tam kopyası bulunur; ağ yokken bile dal açılır ve geçmiş taranır. Yüz binlerce commit içeren devasa depolarda (Monorepo) ise dosya bütünlüğü bozulmadan yalnızca son kısımları indiren **Shallow Clone** veya **Sparse Checkout** teknikleri kullanılır.',
        en: '**Core Mechanism:** Although Git displays line-by-line diffs, under the hood it is a **content-addressed key-value store**. Every file (`blob`), directory snapshot (`tree`), and milestone (`commit`) is keyed by the cryptographic SHA-1/SHA-256 hash of its contents.\n\n**Under the Hood Step-by-Step:** Running `git commit` compresses changed snapshots into `.git/objects` and writes a commit object pointing to its `parent` commit hash—forming an immutable **Directed Acyclic Graph (DAG)**. Creating a branch does not duplicate files on disk; a branch is simply a 41-byte file storing one commit hash (`HEAD` points to your active branch).\n\n**Scale & Practical Impact:** Because every clone holds the full DAG locally, branching, diffing, and `git bisect` binary-search debugging work offline in milliseconds. For massive monorepos with millions of files, teams combine **Sparse Checkout** and **Partial/Shallow Clones** to keep disk and clone times small.',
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
        tr: 'Yeni bir uygulama yazarken ilk hafta her şey çok hızlı ilerler; çünkü kod küçüktür ve nereye dokunacağını bilirsin. Ama aylar geçip yeni özellikler eklendikçe, küçük bir fiyat değişikliği yaparken alakasız başka bir ekranın bozulmaya başladığını görürsün.\n\n**Yazılım Mimarisi**, bu karmaşayı kontrol altına almak için kodu net sınırlarla parçalara ayırma sanatıdır. Her parça yalnızca kendi işini bilir ve dış dünyayla belirlenmiş kapılar (arayüzler) üzerinden konuşur; böylece bir parçayı yenilediğinde diğerleri etkilenmez.\n\n**Otomatik Testler** ise bu yapının güvenlik kemeridir. "Acaba son değişikliğim eski özellikleri bozdu mu?" korkusunu tek tek elle tıklamak yerine saniyeler içinde bilgisayara kontrol ettirirsin.',
        en: 'During week one of a new app, adding features feels effortless because everything fits in your head. Six months later, tweaking a discount rule mysteriously crashes the checkout page—because unrelated parts of the code have grown secretly tangled together.\n\n**Software Architecture** keeps that complexity contained by drawing clean boundaries between modules. Each component owns one clear job and talks to neighbors through well-defined contracts, so swapping a payment provider or database never ripples through the whole app.\n\n**Automated Testing** acts as the safety harness around those boundaries. Instead of manually clicking through every screen before every release, fast automated checks prove in seconds that old guarantees still hold.',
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
        tr: '**Temel Mekanizma:** Sağlam yazılım mimarisi iki ölçütle değerlendirilir: **Yüksek Uyum (High Cohesion)** — birbiriyle ilgili kodların aynı modülde toplanması — ve **Düşük Bağlılık (Low Coupling)** — modüllerin birbirinin iç detaylarına değil yalnızca soyut sözleşmelere (Interfaces) dayanması.\n\n**Perde Arkasında Adım Adım:** Doğrulama katmanında **Test Piramidi (Testing Pyramid)** yaklaşımı uygulanır. En altta ağ ve disk kullanmayan, milisaniyeler içinde koşan yüzlerce **Birim Testi (Unit Test)** iş kurallarını doğrular. Ortada gerçek veritabanı veya HTTP sözleşmelerini sınayan **Entegrasyon Testleri (Integration Tests)** yer alır. En tepede ise kritik kullanıcı yolculuklarını (ör. giriş yap + ödeme tamamla) tarayıcıda simüle eden az sayıda **Uçtan Uca (E2E) Test** bulunur.\n\n**Ölçek ve Pratik Etki:** Hızlı birim testleri CI/CD hattında geliştiriciye 10 saniyede geri bildirim verirken, sözleşme ve entegrasyon testleri gerçek API uyumsuzluklarını canlı ortama çıkmadan yakalar. Modül sınırlarını baştan temiz kuran ekipler, ileride gerekirse tek bir modülü bağımsız servise dönüştürebilir.',
        en: '**Core Mechanism:** Healthy architecture optimizes two properties: **High Cohesion** (code that changes together lives together) and **Low Coupling** (modules depend on clean contracts rather than reaching into each other’s private internals).\n\n**Under the Hood Step-by-Step:** Verification follows the **Testing Pyramid**. At the base, hundreds of isolated **Unit Tests** verify business rules in milliseconds with zero network or disk calls. In the middle, **Integration Tests** confirm SQL queries, serializers, and external adapters actually talk cleanly. At the peak, a focused suite of **End-to-End (E2E) Tests** drives real headless browsers through critical flows like signup and checkout.\n\n**Scale & Practical Impact:** Running fast unit suites on every commit keeps CI feedback under a minute, while contract tests and idempotent API boundaries prevent breaking downstream consumers in production. Clean internal boundaries also let a team start with a simple Modular Monolith and extract separate services later only where scaling demands it.',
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

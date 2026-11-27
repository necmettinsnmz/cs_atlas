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
        tr: 'Küçük bir script yazmak yemek tarifine benzer; ama 50 yazılımcının 10 yıl boyunca üzerinde çalışacağı bir sistem kurmak mimarlık gibidir. Kod bilgisayar için değil, onu okuyacak diğer insanlar için yazılır.',
        en: 'Writing a 20-line script is like cooking dinner; building a system maintained by 50 engineers for 10 years is architecture. Code is read by humans far more than by compilers.',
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
        tr: 'Paradigmalar (OOP, Fonksiyonel), bellek yaşam döngüsü, derleyici boru hatları, versiyon kontrol (Git) ve test edilebilir modüler mimari bu dalın çekirdeğidir.',
        en: 'Paradigms (OOP, Functional), memory lifetimes, compiler pipelines, version control (Git), and testable modular design form the core of this pillar.',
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
        tr: 'Paradigma, hangi dilden bağımsız olarak "problemi nasıl parçalara ayırıyorum?" sorusuna verdiğin cevaptır. OOP dünyayı birbiriyle konuşan nesneler gibi görür; Fonksiyonel Programlama (FP) ise veriyi değiştirmeden boru hattından geçiren makineler gibi görür.',
        en: 'A paradigm is how you think about structuring solutions. OOP models the world as interacting objects holding state; Functional Programming treats computation as pipelines of pure functions without mutating data.',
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
        tr: 'OOP kapsülleme (encapsulation) ve polimorfizm ile alan modellemede (domain modeling) güçlüdür. FP değişmezlik (immutability) ve yan etkisiz (pure) fonksiyonlarla eşzamanlılık (concurrency) hatalarını ve test maliyetini azaltır. Modern diller ikisini birleştirir.',
        en: 'OOP shines at domain modeling via encapsulation and polymorphism. FP eliminates shared-state concurrency bugs via immutability and pure functions. Modern languages blend both.',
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
        tr: 'Bir program çalışırken iki ayrı raf kullanır: **Stack** (çok hızlı, düzenli, fonksiyon bitince otomatik boşalan raf) ve **Heap** (büyük, esnek ama temizlenmesi gereken depo). Temizliği ya programcı elle yapar (C/C++), ya derleyici kurallarla çözer (Rust), ya da arka planda bir çöp toplayıcı (Garbage Collector — Java/Go/JS) gezer.',
        en: 'Running programs use two areas: the **Stack** (super fast, rigid, auto-cleared when a function returns) and the **Heap** (large, flexible storage that must be cleaned up manually, by compiler ownership, or by a Garbage Collector).',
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
        tr: 'Stack tahsisi sadece Stack Pointer kaydırmaktır (nanosaniyeler). Heap tahsisi allocator gerektirir ve parçalanma (fragmentation) yaratabilir. Tracing GC (Mark-and-Sweep / Generational) geliştiriciyi özgür kılar ama "Stop-the-World" gecikme sıçramaları (latency spikes) üretebilir.',
        en: 'Stack allocation is a single pointer bump (nanoseconds). Heap allocation uses an allocator and risks fragmentation. Tracing GCs free developers from manual `free()`, at the cost of extra RAM and occasional pause spikes.',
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
        tr: 'CPU `if (x > 5)` gibi İngilizce kelimelerden anlamaz, sadece `0` ve `1` bilir. Derleyici tüm kitabı (kodu) baştan sona okuyup makine diline çeviren bir tercüman gibidir; Yorumlayıcı ise satır satır anlık çeviri yapar. Modern diller (V8/JVM) ikisinin karışımı olan JIT (Just-In-Time) kullanır.',
        en: 'CPUs do not understand `if (x > 5)`—only binary opcodes. A compiler translates the whole program ahead of time into machine code; an interpreter reads and executes line by line. Modern runtimes blend both with JIT compilation.',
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
        tr: 'Klasik derleyici boru hattı: Lexer (Token üretimi) -> Parser (AST - Soyut Sözdizimi Ağacı) -> Tip Kontrolü -> Ara Temsil (IR / LLVM) -> Optimizasyon (Dead code elimination, inlining) -> Makine Kodu (x86/ARM).',
        en: 'Classic pipeline: Lexer (tokens) -> Parser (Abstract Syntax Tree) -> Semantic/Type Check -> Intermediate Representation (IR/LLVM) -> Optimization passes -> Target Machine Code.',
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
        tr: 'Bir ödev dosyasını `odev_son.docx`, `odev_son_gercek.docx` diye kopyalamak yerine Git, projenin her değişimini bir "anlık fotoğraf" (commit) olarak saklar. Ana kodu bozmadan paralel bir dal (branch) açıp deney yapabilir, sonra güvenle birleştirebilirsin.',
        en: 'Instead of saving `essay_final_v2_real.docx`, Git saves immutable snapshots (commits) of your project. You can branch off to experiment safely without breaking main, then merge back cleanly.',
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
        tr: 'Git aslında içerik adreslemeli (content-addressed) bir anahtar-değer veritabanıdır. Her dosya (blob), klasör (tree) ve commit SHA-1/SHA-256 hash’iyle kimliklenir ve commit’ler ebeveynine işaret eden bir DAG (Directed Acyclic Graph) oluşturur.',
        en: 'Under the hood, Git is a content-addressed key-value store. Blobs, trees, and commits are keyed by cryptographic hashes, forming an immutable DAG of parent pointers.',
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
        tr: 'İyi mimari, bir parçayı değiştirdiğinde sistemin alakasız başka bir yerinin kırılmamasıdır. Otomatik testler ise "Yeni özellik ekledim ama acaba eski çalışan yerleri bozdum mu?" korkusunu saniyeler içinde ortadan kaldıran güvenlik ağıdır.',
        en: 'Good architecture ensures changing one module doesn’t shatter unrelated features. Automated tests are the safety net that proves old behavior still works in seconds.',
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
        tr: 'Yüksek Uyum (High Cohesion) ve Düşük Bağlılık (Low Coupling) temel ilkedir. Test Piramidi tabanda hızlı Birim Testleri (Unit), ortada Entegrasyon Testleri, tepede ise az sayıda Uçtan Uca (E2E) tarayıcı testi bulundurur.',
        en: 'Aim for High Cohesion and Low Coupling. The Testing Pyramid pairs many fast Unit Tests at the base with Integration tests in the middle and focused E2E tests at the top.',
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

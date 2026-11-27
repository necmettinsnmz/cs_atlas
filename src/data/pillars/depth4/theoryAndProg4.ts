import type { ConceptNode } from '../../../types/atlas';

export const THEORY_AND_PROG_DEPTH4: ConceptNode[] = [
  {
    id: 'a-star-heuristics',
    parentId: 'shortest-path',
    pillarId: 'theory',
    depth: 4,
    title: {
      tr: 'A* Sezgisel Fonksiyonları (Admissible Heuristics)',
      en: 'A* Heuristics (Manhattan vs Euclidean)',
    },
    shortSummary: {
      tr: 'A* algoritmasını hem hızlı hem kesin yapan `h(n)` tahmin fonksiyonunun matematiksel sınırı.',
      en: 'Why `h(n)` must never overestimate remaining cost for A* to guarantee the true shortest path.',
    },
    tags: ['a*', 'heuristic', 'manhattan', 'euclidean', 'admissible', 'pathfinding'],
    intuition: {
      explanation: {
        tr: 'A* algoritmasında toplam skor `f(n) = g(n) + h(n)` formülüyle hesaplanır: `g(n)` şimdiye kadar yürüdüğün kesin mesafe, `h(n)` ise hedefe tahmini kalan mesafedir. Altın kural: tahminin **iyimser** olmalıdır (gerçek mesafeden asla fazla söylememelidir — **Admissible**)! Kuş uçuşu mesafe gerçek yolun asla üstüne çıkamayacağı için harika bir `h(n)`dir.',
        en: 'A* scores every node by `f(n) = g(n) + h(n)`: exact cost walked so far (`g`) plus estimated remaining cost (`h`). The golden rule is **Admissibility**: `h(n)` must stay optimistic and NEVER exceed the true remaining cost—like straight-line distance between two cities!',
      },
      analogy: {
        title: { tr: 'Kuş Uçuşu Mesafe Pusulası', en: 'As-the-Crow-Flies Compass' },
        story: {
          tr: 'Ankara’dan İzmir’e arabayla en az 580 km yol vardır; kuş uçuşu 520 km ise tahminin daima gerçek yolun altındadır. Böylece A* daha kısa yol ihtimalini asla yanlışlıkla elemez!',
          en: 'Straight-line distance is always ≤ winding highway distance, so an optimistic crow-flies guess never tricks A* into skipping the optimal road.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Izgara haritalarda 4 yön hareket için **Manhattan Distance** (`|dx| + |dy|`), serbest düzlemde **Euclidean Distance** (`sqrt(dx² + dy²)`) kullanılır. `h(n)` değerini 1.5x büyütürsen (**Weighted A***) algoritma çok hızlanır ama %100 en kısa yol garantisini kaybeder.',
        en: 'Use **Manhattan Distance** on 4-way grids, **Octile** on 8-way grids, and **Euclidean** in continuous space. Scaling `h(n)` by weight `w > 1` (**Weighted A***) trades optimality guarantees for massive speedups in large maps.',
      },
      tradeoffs: {
        tr: '`h(n) = 0` seçilirse A* doğrudan Dijkstra’ya dönüşür; `h(n)` gerçek maliyete ne kadar yakınsa (aşmadan) o kadar az düğüm ziyaret edilir.',
        en: '`h(n) = 0` degenerates into Dijkstra; closer admissible estimates prune huge swaths of the graph.',
      },
      pitfall: {
        tr: 'Çapraz yürüyebilen bir oyun haritasında `Manhattan` mesafesi kullanmak gerçek mesafeyi abartacağı için A*’ın engellerin etrafından gereksiz uzun yol seçmesine neden olur.',
        en: 'Using Manhattan distance when diagonal moves are allowed overestimates remaining cost and breaks optimality.',
      },
    },
    examples: [
      {
        name: 'Navigation & Robotics (ROS Nav2)',
        category: 'Robotics',
        usage: {
          tr: 'Otonom depo robotları engel haritalarında gerçek zamanlı rota için A* ve Hybrid A* kullanır.',
          en: 'Autonomous warehouse robots plan collision-free paths using Hybrid A*.',
        },
      },
      {
        name: 'Game Map Engines',
        category: 'Gaming',
        usage: {
          tr: 'NavMesh üçgenleri üzerinde Euclidean sezgisel mesafeyle akıcı karakter yürüyüşü hesaplar.',
          en: 'Runs A* over Navigation Meshes with Euclidean distance heuristics.',
        },
      },
    ],
    prerequisites: ['shortest-path'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'A* açık listesi en düşük `f(n)` değerini Min-Heap ile çeker', en: 'A* open set pops minimum `f(n)` via a Min-Heap' },
      },
    ],
    keyTakeaways: [
      { tr: '`f(n) = g(n) + h(n)`: gerçek maliyet + tahmini kalan yol.', en: '`f(n) = g(n) + h(n)`: actual cost so far + estimated remaining cost.' },
      { tr: 'Admissible kural: `h(n)` gerçek kalan maliyeti asla aşmamalıdır.', en: 'Admissibility: `h(n)` must never overestimate remaining cost.' },
      { tr: '4-yönlü ızgarada Manhattan, serbest uzayda Euclidean seç.', en: 'Pick Manhattan on 4-way grids, Euclidean in open space.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'A* Skor & Sezgisel Fonksiyonu', en: 'A* Scoring & Heuristics' },
      code: `const manhattan = (a: Pt, b: Pt) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const fScore = gScore[node] + manhattan(node, goal); // admissible on 4-way grid`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Manhattan (`|dx| + |dy|`)', en: 'Manhattan (`|dx| + |dy|`)' },
      rightTitle: { tr: 'Euclidean (`√(dx² + dy²)`)', en: 'Euclidean (`√(dx² + dy²)`)' },
      rows: [
        {
          aspect: { tr: 'Harita Türü', en: 'Map Geometry' },
          left: { tr: '4 yönlü kare ızgara (şehir sokakları)', en: '4-direction grid (city blocks)' },
          right: { tr: 'Serbest 2D/3D düzlem (kuş uçuşu)', en: 'Continuous space / any-angle' },
        },
        {
          aspect: { tr: 'Hız', en: 'Compute Cost' },
          left: { tr: 'Çok hızlı (sadece toplama & mutlak değer)', en: 'Karekök (`sqrt`) maliyeti var' },
          right: { tr: 'Sadece sıralama için karesi alınabilir', en: 'Slightly pricier due to `sqrt`' },
        },
      ],
    },
  },
  {
    id: 'redos-defense',
    parentId: 'regex-fsm',
    pillarId: 'theory',
    depth: 4,
    title: {
      tr: 'ReDoS Saldırısı & Lineer Regex Savunması',
      en: 'ReDoS Attacks & Linear-Time Regex',
    },
    shortSummary: {
      tr: 'İç içe tekrarlı Regex kalıplarının (`(a+)+`) tek Thread’i nasıl %100 CPU’da kilitlediği ve nasıl korunulacağı.',
      en: 'How nested quantifiers (`(a+)+`) trigger catastrophic backtracking and how DFA engines prevent it.',
    },
    tags: ['redos', 'regex', 'security', 're2', 'backtracking', 'dos'],
    intuition: {
      explanation: {
        tr: 'Backtracking tabanlı bir Regex motoruna `^(a+)+$` kalıbı ve `"aaaaaaaaaaaaaaaaaaaa!"` metni verirsen, sondaki `!` harfini görünce başarısız olur—ama hemen vazgeçmez! `"acaba ilk grubu 19 a, ikinciyi 1 a mı alsaydım?"` diyerek **2ⁿ farklı bölme kombinasyonunu** tek tek dener ve tek bir sunucuyu dakikalarca dondurur!',
        en: 'Give a backtracking engine `^(a+)+$` on `"aaaaaaaaaaaaaaaaaaaa!"`: seeing `!` fails the match, yet instead of quitting it tries every possible way to slice those `a`s—`2ⁿ` combinations—pegging 100% CPU for minutes on one 30-byte string!',
      },
      analogy: {
        title: { tr: 'Çıkmaz Sokakta Tüm Kombinasyonları Denemek', en: 'Retrying Every Possible Partition' },
        story: {
          tr: 'Kapının kilitli olduğunu gördüğün halde anahtarlığı 20 farklı sırayla tekrar denemek yerine DFA motoru tüm yolları tek geçişte paralel kontrol edip 1 saniyede "Yok" der.',
          en: 'Instead of retrying 1,000,000 combinations against a locked door, a DFA checks all possibilities in one linear pass and rejects in microseconds.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Savunma katmanları: 1) İç içe niceleyicilerden (`(a+)+`, `(a|aa)+`) kaçın; 2) Kullanıcı girdisine karşı **RE2** (Go/C++/Python `google-re2`) veya Rust `regex` gibi DFA tabanlı `O(n)` motor kullan; 3) Node/Java’da uzunluk limiti + atomic group / possessive quantifier (`a++`) veya zaman aşımı ekle.',
        en: 'Defenses: 1) Eliminate nested/ambiguous quantifiers; 2) Use linear-time DFA/Thompson-NFA engines (**Google RE2**, **Rust regex**); 3) Enforce strict max input length before regex matching.',
      },
      tradeoffs: {
        tr: 'RE2/Rust motorları ReDoS’u imkansız kılar ama Lookbehind (`(?<=...)`) ve Backreference (`\\1`) sözdizimini desteklemez.',
        en: 'RE2/Rust engines guarantee `O(n)` safety by omitting lookbehinds and backreferences.',
      },
      pitfall: {
        tr: 'Masum görünen e-posta veya URL doğrulama Regex’lerini internetten kopyalayıp uzunluk kontrolsüz `req.body` üzerinde çalıştırmak klasik bir ReDoS kapısıdır.',
        en: 'Copy-pasting complex email/URL validation regexes without input length limits exposes APIs to single-request DoS.',
      },
    },
    examples: [
      {
        name: 'Cloudflare WAF (2019 Outage Lesson)',
        category: 'Postmortem',
        usage: {
          tr: '2019’da tek bir kötü Regex kuralının tüm dünya edge sunucularında CPU’yu %100’e çıkarması sektöre ReDoS dersini öğretti.',
          en: 'A single backtracking regex caused a major global outage, accelerating adoption of linear-time engines.',
        },
      },
      {
        name: 'Node.js `re2` / Go `regexp`',
        category: 'Runtime Safety',
        usage: {
          tr: 'Go standart `regexp` paketi tasarım gereği RE2/NFA garantisiyle her zaman O(n) çalışır.',
          en: 'Go’s standard `regexp` guarantees linear time by construction.',
        },
      },
    ],
    prerequisites: ['regex-fsm'],
    crossLinks: [
      {
        targetId: 'owasp-injection-xss-csrf',
        relation: { tr: 'Girdi uzunluğu ve güvenli parser kullanımı OWASP DoS savunmasıdır', en: 'Input bounding and safe parsers defend against OWASP DoS' },
      },
    ],
    keyTakeaways: [
      { tr: 'İç içe `(a+)+` ve çakışan `(x|xy)+` kalıplarından kaçın.', en: 'Avoid nested `(a+)+` and overlapping `(x|xy)+` alternations.' },
      { tr: 'Kullanıcı girdisinde daima önce `input.length` sınırı koy.', en: 'Always enforce strict `input.length` caps before matching.' },
      { tr: 'Mümkünse RE2 / Rust `regex` gibi DFA tabanlı `O(n)` motor kullan.', en: 'Prefer linear-time engines like RE2 or Go `regexp`.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Savunmasız (`^(a+)+$`)', en: 'Vulnerable (`^(a+)+$`)' },
      rightTitle: { tr: 'Güvenli (`^a+$` veya RE2)', en: 'Safe (`^a+$` or RE2)' },
      rows: [
        {
          aspect: { tr: '30 Karakterde Adım', en: 'Steps on 30 Chars' },
          left: { tr: '1+ milyar geri izleme (Donar!)', en: '1+ billion backtracks (Hangs!)' },
          right: { tr: '30 adım (Mikrosaniye)', en: '30 steps (Microseconds)' },
        },
        {
          aspect: { tr: 'Karmaşıklık', en: 'Complexity' },
          left: { tr: 'O(2ⁿ)', en: 'O(2ⁿ)' },
          right: { tr: 'O(n)', en: 'O(n)' },
        },
      ],
    },
  },
  {
    id: 'dependency-injection-ioc',
    parentId: 'solid-patterns',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'Dependency Injection & Inversion of Control (DI / IoC)',
      en: 'Dependency Injection & Inversion of Control',
    },
    shortSummary: {
      tr: 'Bir sınıfın ihtiyacı olan veritabanı veya e-posta istemcisini kendi içinde `new`lemek yerine dışarıdan parametre olarak alması.',
      en: 'Passing dependencies (DB, mailer, clock) into modules from the outside instead of hardcoding `new`.',
    },
    tags: ['dependency injection', 'di', 'ioc', 'testing', 'mock', 'solid'],
    intuition: {
      explanation: {
        tr: 'Bir `OrderService` kendi içinde `new PostgresDB()` ve `new SendGridMailer()` oluşturursa, birim testi çalıştırırken gerçek veritabanına bağlanmadan ve gerçek müşteriye e-posta atmadan test edemezsin! **Dependency Injection**, "Ben DB’yi kendim kurmam, bana `saveOrder()` yapabilen herhangi bir nesneyi dışarıdan ver" demektir.',
        en: 'If `OrderService` hardcodes `new PostgresDB()` inside its constructor, you cannot unit test it without spinning up Postgres! **Dependency Injection** flips control: ask for an `OrderRepo` parameter from the outside so production passes Postgres while tests pass an instant in-memory fake.',
      },
      analogy: {
        title: { tr: 'Pilli Oyuncak vs Lehimli Pil', en: 'Removable Batteries vs Soldered Battery' },
        story: {
          tr: 'Pili gövdeye lehimlersen pil bitince oyuncak çöpe gider. Pil yuvası (DI) koyarsan ister şarjlı pil takarsın ister test adaptörü!',
          en: 'A battery slot lets you swap alkaline, rechargeable, or bench power effortlessly—no soldering iron required.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Constructor Injection (en temiz ve bağımlılıkları açıkça gösteren yöntem) ile yalnızca gerçek iş mantığı **In-Memory Fake**’lerle milisaniyede test edilir. Büyük kurumsal yapılarda IoC Container’lar (NestJS, Spring, ASP.NET Core) grafı otomatik çözer; TypeScript/Go’da manuel Composition Root genelde daha şeffaftır.',
        en: 'Constructor Injection keeps dependencies explicit and unlocks fast unit testing with **In-Memory Fakes**. IoC containers (Spring, NestJS, .NET) auto-wire graphs, while Go and lightweight TS often prefer an explicit Composition Root.',
      },
      tradeoffs: {
        tr: 'IoC Container’lar çok büyük projelerde kurulum kodunu azaltır ama "bu interface’i çalışma anında hangi sınıf uyguluyor?" takibini zorlaştırabilir.',
        en: 'Auto-wiring IoC containers cut boilerplate yet can obscure runtime wiring compared to explicit constructor factories.',
      },
      pitfall: {
        tr: 'Sistem saati (`Date.now()`) veya rastgelelik (`Math.random()`) bağımlılıklarını da enjekte etmezsen zaman bazlı kupon/TTL testleri rastgele kırılır (Flaky Tests).',
        en: 'Forgetting to inject `clock()` or `rng()` leads to flaky time-sensitive tests around midnight or TTL boundaries.',
      },
    },
    examples: [
      {
        name: 'Spring Boot / NestJS / .NET DI',
        category: 'Backend Frameworks',
        usage: {
          tr: 'Controller -> Service -> Repository zincirini Constructor Injection ile yönetir.',
          en: 'Wires Controller -> Service -> Repository dependencies via Constructor Injection.',
        },
      },
      {
        name: 'Go Interfaces & Composition Root',
        category: 'Minimalist DI',
        usage: {
          tr: 'Ağır framework olmadan `main.go` içinde tüm bağımlılıkları elle bağlar.',
          en: 'Accepts small interfaces and wires concrete structs explicitly inside `main.go`.',
        },
      },
    ],
    prerequisites: ['solid-patterns'],
    crossLinks: [
      {
        targetId: 'software-architecture',
        relation: { tr: 'DI, birim ve entegrasyon testlerini birbirinden ayırmanın anahtarıdır', en: 'DI is the foundation of fast isolated unit tests' },
      },
    ],
    keyTakeaways: [
      { tr: 'Modül içinde `new RealDB()` değil, parametre olarak `repo` al.', en: 'Accept `repo` via constructor/params instead of `new RealDB()` inside.' },
      { tr: 'Testlerde kırılganca mock’lamak yerine temiz In-Memory Fake kullan.', en: 'Prefer clean In-Memory Fakes over brittle deep mocks.' },
      { tr: '`Date.now()` gibi saat bağımlılıklarını da enjekte et.', en: 'Inject clocks and ID generators to avoid flaky tests.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Constructor Injection', en: 'Constructor Injection' },
      code: `class OrderService {
  constructor(private repo: OrderRepo, private now = () => Date.now()) {}
  create(userId: string) { return this.repo.save({ userId, at: this.now() }); }
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Sıkı Bağlı (`new Postgres()`)', en: 'Tightly Coupled' },
      rightTitle: { tr: 'DI (Dışarıdan Enjekte)', en: 'Dependency Injection' },
      rows: [
        {
          aspect: { tr: 'Birim Testi', en: 'Unit Testing' },
          left: { tr: 'Gerçek DB olmadan çalışmaz', en: 'Needs live DB to run' },
          right: { tr: 'In-Memory Fake ile 1 ms sürer', en: 'Runs in 1 ms with In-Memory Fake' },
        },
        {
          aspect: { tr: 'Sağlayıcı Değişimi', en: 'Swapping Vendors' },
          left: { tr: 'Servis içini editlemek gerekir', en: 'Requires editing business logic' },
          right: { tr: 'Sadece başlangıçta (main) değiştirilir', en: 'Swapped at Composition Root only' },
        },
      ],
    },
  },
  {
    id: 'v8-hidden-classes',
    parentId: 'ast-bytecode-jit',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'V8 Hidden Classes & Inline Caching (JIT Performansı)',
      en: 'V8 Hidden Classes & Inline Caching',
    },
    shortSummary: {
      tr: 'JavaScript gibi dinamik bir dilin çalışma anında C++ yapıları (struct) kadar hızlı alan okumasının sırrı.',
      en: 'How JS engines turn dynamic object property lookups into O(1) fixed-offset memory reads.',
    },
    tags: ['v8', 'hidden class', 'shape', 'inline cache', 'jit', 'javascript', 'performance'],
    intuition: {
      explanation: {
        tr: 'JavaScript’te nesneler birer sözlük gibidir; normalde `point.x` okumak her seferinde Hash Map’te `"x"` aramak demekti! V8 motoru akıllıca gizli şablonlar (**Hidden Classes / Shapes**) oluşturur: tüm `Point` nesneleri aynı sırada (`x`, sonra `y`) kurulursa V8 "Bu nesnede `x` hep 0. ofsette!" diye öğrenir (**Inline Cache**) ve doğrudan RAM adresinden C++ hızında okur!',
        en: 'In JS, objects are dynamic dictionaries—reading `point.x` naively would do a hash lookup every time! V8 invisibly assigns shared **Hidden Classes (Shapes)** to objects created in the same property order, then caches the exact RAM offset (**Inline Cache**) to read `point.x` at near-C++ speed!',
      },
      analogy: {
        title: { tr: 'Kalıplı Form vs Boş Kâğıt', en: 'Printed Form vs Random Sticky Notes' },
        story: {
          tr: 'Tüm formlarda "Ad" hep sol üst köşedeyse gözün kapalı parmağını oraya koyarsın (**Monomorphic IC**). Ama her formda "Ad" başka bir yere yazılmışsa (**Megamorphic**) tek tek okumak zorunda kalırsın!',
          en: 'If "Name" is always in the top-left box (**Monomorphic**), you read it without looking. If every form puts it in a different corner (**Megamorphic**), speed collapses!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Inline Cache (IC) durumları: **Monomorphic** (tek Shape — en hızlı), **Polymorphic** (2-4 Shape), **Megamorphic** (5+ Shape — hash fallback). Nesne alanlarını constructor’da hep aynı sırayla tanımlamak, sonradan `delete obj.prop` yapmamak (bunun yerine `obj.prop = undefined` veya `Map` kullanmak) sıcak döngüleri Monomorphic tutar.',
        en: 'IC states transition from **Monomorphic** (1 shape—fastest) -> **Polymorphic** (2–4 shapes) -> **Megamorphic** (>4 shapes—slow dictionary fallback). Initialize all properties in consistent order in constructors and avoid `delete obj.key` in hot paths.',
      },
      tradeoffs: {
        tr: 'Normal iş mantığında okunabilirlik her zaman önce gelir; ancak saniyede milyonlarca kez dönen oyun/graf/parser döngülerinde Shape tutarlılığı 5-10x fark yaratır.',
        en: 'Only optimize for Shapes in genuine hot loops (parsers, physics, rendering)—never sacrifice normal app clarity prematurely.',
      },
      pitfall: {
        tr: 'Sürekli dinamik anahtar eklenip `delete` edilen bir nesneyi sözlük gibi kullanmak V8’i "Dictionary Mode"a düşürür; dinamik sözlükler için her zaman `new Map()` kullanılmalıdır!',
        en: 'Using plain `{}` as a dynamic dictionary with `delete` triggers slow Dictionary Mode; use `new Map()` for dynamic keys!',
      },
    },
    examples: [
      {
        name: 'V8 / JavaScriptCore / SpiderMonkey',
        category: 'JS Engines',
        usage: {
          tr: 'TypeScript sınıfları alanları sabit sırada başlattığı için doğal olarak V8 Shape dostu kod üretir.',
          en: 'TypeScript classes naturally emit consistent property initialization order for V8 Shapes.',
        },
      },
      {
        name: 'High-Speed JS Parsers (Acorn / Babel)',
        category: 'Compiler Tooling',
        usage: {
          tr: 'Tüm AST düğümlerini sabit alanlarla oluşturarak milyonlarca düğümde Monomorphic IC yakalar.',
          en: 'Constructs AST nodes with fixed property shapes so visitors stay monomorphic.',
        },
      },
    ],
    prerequisites: ['ast-bytecode-jit', 'hash-tables'],
    crossLinks: [
      {
        targetId: 'cache-locality',
        relation: { tr: 'Sabit offset’li Shape nesneleri CPU cache dostudur', en: 'Fixed-offset Shapes enable predictable memory access' },
      },
    ],
    keyTakeaways: [
      { tr: 'Nesne alanlarını constructor’da her zaman aynı sırayla başlat.', en: 'Initialize object properties in the exact same order.' },
      { tr: 'Dinamik anahtar ekle/sil yapacağın yerlerde `{}` yerine `Map` kullan.', en: 'Use `Map` instead of `{}` + `delete` for dynamic dictionaries.' },
      { tr: 'Monomorphic fonksiyonlar V8’de doğrudan bellek ofsetinden okur.', en: 'Monomorphic call sites read properties at fixed memory offsets.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'obj', label: { tr: '{ x: 1, y: 2 } (Shape S1)', en: '{ x: 1, y: 2 } (Shape S1)' } },
        { id: 'ic', label: { tr: 'Inline Cache: S1 -> Offset +0', en: 'Inline Cache: S1 -> Offset +0' } },
        { id: 'fast', label: { tr: 'Doğrudan RAM Okuma (O(1))', en: 'Direct Offset Read' } },
      ],
      edges: [
        { id: 'vc1', from: 'obj', to: 'ic' },
        { id: 'vc2', from: 'ic', to: 'fast' },
      ],
      steps: [
        {
          label: { tr: '1. Ortak Şablon (Shape)', en: '1. Assign Shape' },
          description: { tr: 'Aynı sırada kurulan tüm nesneler aynı gizli Shape (`S1`) kimliğini paylaşır.', en: 'Objects built in the same field order share Hidden Class `S1`.' },
          activeNodeIds: ['obj'],
        },
        {
          label: { tr: '2. Ofseti Önbellekle', en: '2. Cache Offset' },
          description: { tr: 'V8 "S1 ise `x` hep 0. sıradadır" bilgisini Inline Cache’e kaydeder ve hash aramayı atlar.', en: 'Inline Cache remembers `S1.x` sits at offset +0, skipping dictionary lookups.' },
          activeNodeIds: ['ic', 'fast'],
          activeEdgeIds: ['vc1', 'vc2'],
        },
      ],
    },
  },
  {
    id: 'event-driven-saga',
    parentId: 'monolith-microservices',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'Dağıtık İşlemler: Saga Deseni & Outbox Pattern',
      en: 'Distributed Sagas & Transactional Outbox',
    },
    shortSummary: {
      tr: 'Mikroservislerde tek veritabanı Transaction’ı yokken "Ödeme alındı ama stok kalmadı -> Parayı iade et" akışını hatasız yönetme.',
      en: 'Coordinating multi-service workflows with compensating rollbacks (Sagas) and reliable Outbox events.',
    },
    tags: ['saga', 'outbox pattern', 'microservices', 'idempotency', 'compensation', 'kafka'],
    intuition: {
      explanation: {
        tr: 'Monolitte `BEGIN ... COMMIT` tüm tabloları geri sarar. Ama Sipariş, Ödeme ve Stok 3 ayrı mikroservisteyse ortak bir `ROLLBACK` düğmesi yoktur! **Saga Deseni**, her adım için bir **telafi (Compensating) adımı** tanımlar: "Stok yetersizse Ödeme Servisi’ne `İade Et` komutu gönder." **Transactional Outbox** ise veritabanını güncellerken mesajı aynı yerel transaction içinde `outbox` tablosuna yazar—böylece "DB yazıldı ama Kafka’ya mesaj atılırken sunucu çöktü" hatası asla yaşanmaz!',
        en: 'Microservices don’t share one `BEGIN ... ROLLBACK` transaction across separate databases. A **Saga** handles multi-step workflows via **compensating actions** ("Inventory failed -> trigger Refund"). And the **Transactional Outbox** writes the outgoing event into an `outbox` SQL table inside the exact same local transaction—guaranteeing you never commit a DB write without publishing its event!',
      },
      analogy: {
        title: { tr: 'Tatil Paketi Rezervasyonu (Saga)', en: 'Trip Booking Compensations' },
        story: {
          tr: 'Uçak biletini aldın, oteli ayırttın ama araç kiralama dolu çıktı! Tek bir "Geri Al" tuşu yoktur; bunun yerine oteli ve uçağı sırayla iptal edersin (**Compensating Action**).',
          en: 'Book flight -> book hotel -> car rental sold out! There is no global undo button—you run explicit cancellation steps for hotel and flight.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'İki Saga modeli: **Choreography** (servisler olay yayınlayıp dinler — küçük akışlar) ve **Orchestration** (Temporal/State Machine merkezi akışı yönetir — karmaşık işler). Her alıcı servis ağ tekrarlarına karşı **Idempotency Key** ile aynı mesajı 2 kez işlememelidir.',
        en: 'Two Saga styles: **Choreography** (event pub/sub) vs **Orchestration** (central state machine like Temporal). Pair Outbox relays (polling or Debezium CDC) with **Idempotent Consumers** so duplicate deliveries never double-charge.',
      },
      tradeoffs: {
        tr: '2PC (Two-Phase Commit) tüm servisleri kilitler ve erişilebilirliği düşürür; Saga yüksek erişilebilirlik verir ama ara durumlarda ("Ödeme çekildi, stok onaylanıyor") kullanıcıya geçici tutarsızlık gösterebilir.',
        en: 'Avoids blocking 2PC locks across services, trading immediate consistency for eventual consistency + compensating logic.',
      },
      pitfall: {
        tr: '`await db.save(order); await kafka.send(event);` yazmak **Dual Write** hatasıdır: ikisinin arasında sunucu çökerse DB’de sipariş oluşur ama hiçbir servis bundan haberdar olmaz!',
        en: 'Writing `db.save(); kafka.send();` without an Outbox is the **Dual-Write Bug**: crashing in between leaves permanent silent inconsistency.',
      },
    },
    examples: [
      {
        name: 'Temporal.io / AWS Step Functions',
        category: 'Saga Orchestrators',
        usage: {
          tr: 'Günlerce süren ödeme, kargo ve yeniden deneme iş akışlarını kalıcı durum makineleriyle yönetir.',
          en: 'Executes durable long-running Saga workflows with automatic retries and compensations.',
        },
      },
      {
        name: 'Debezium + PostgreSQL Outbox',
        category: 'Reliable Messaging',
        usage: {
          tr: 'Yerel `outbox` tablosuna yazılan satırları WAL üzerinden okuyup Kafka’ya sıfır kayıpla taşır.',
          en: 'Streams committed rows from the local `outbox` table straight to Kafka via WAL CDC.',
        },
      },
    ],
    prerequisites: ['monolith-microservices', 'acid-transactions'],
    crossLinks: [
      {
        targetId: 'cdc-debezium-streaming',
        relation: { tr: 'Outbox tablosu genellikle WAL + Debezium CDC ile Kafka’ya aktarılır', en: 'Outbox tables commonly publish to Kafka via WAL CDC' },
      },
    ],
    keyTakeaways: [
      { tr: 'Asla `db.save()` ardından güvensiz `kafka.send()` (Dual Write) yapma; Outbox kullan.', en: 'Never Dual-Write (`db.save()` then `kafka.send()`)—use Transactional Outbox.' },
      { tr: 'Dağıtık geri alma = Telafi (Compensating) aksiyonları + Idempotency Key.', en: 'Distributed rollback = Compensating actions + Idempotency keys.' },
      { tr: 'Karmaşık çok adımlı akışlarda Orchestrator (Temporal) izlemeyi kolaylaştırır.', en: 'Use a central Saga Orchestrator (e.g., Temporal) once flows exceed 3–4 hops.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'tx', label: { tr: '1. Local Tx (Order + Outbox)', en: '1. Local Tx (Order + Outbox)' } },
        { id: 'relay', label: { tr: '2. Relay / CDC -> Kafka', en: '2. Relay / CDC -> Broker' } },
        { id: 'pay', label: { tr: '3. Ödeme / Stok (Idempotent)', en: '3. Pay / Stock (Idempotent)' } },
        { id: 'comp', label: { tr: 'Hataysa -> İade Et (Saga)', en: 'On Fail -> Compensate' } },
      ],
      edges: [
        { id: 'sg1', from: 'tx', to: 'relay' },
        { id: 'sg2', from: 'relay', to: 'pay' },
        { id: 'sg3', from: 'pay', to: 'comp', label: { tr: 'stok yoksa', en: 'if failed' } },
      ],
      steps: [
        {
          label: { tr: '1. Atomik Outbox Yazımı', en: '1. Atomic Outbox Write' },
          description: { tr: 'Sipariş ve yayınlanacak olay tek yerel ACID transaction’da kaydedilir.', en: 'Order row and Outbox event commit together in one local ACID transaction.' },
          activeNodeIds: ['tx'],
        },
        {
          label: { tr: '2. Güvenli Yayın & İşlem', en: '2. Publish & Execute' },
          description: { tr: 'Relay olayı güvenle kuyruğa taşır; ödeme ve stok servisleri idempotent çalışır.', en: 'Relay guarantees broker delivery; downstream consumers process idempotently.' },
          activeNodeIds: ['relay', 'pay'],
          activeEdgeIds: ['sg1', 'sg2'],
        },
        {
          label: { tr: '3. Başarısızlıkta Telafi', en: '3. Compensate on Failure' },
          description: { tr: 'Sonraki adım başarısız olursa önceki adımlar için telafi (iade) olayı tetiklenir.', en: 'If a step rejects, compensating commands undo prior completed steps.' },
          activeNodeIds: ['comp'],
          activeEdgeIds: ['sg3'],
        },
      ],
    },
  },
];

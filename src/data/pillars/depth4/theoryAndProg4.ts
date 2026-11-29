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
        tr: 'Bir haritada en hızlı rotayı ararken her adım iki bilginin birleşimine dayanır: başlangıçtan şu ana dek gerçekten katettiğin yol ile hedefe daha ne kadar yol kaldığına dair öngörün. İlk parça kesin geçmişindir, ikinci parça ise aramayı doğru yöne çeviren pusulandır.\n\nPeki bu tahminin neden daima iyimser kalması gerekir? Diyelim ki hedefine gerçekte 500 metre kalmışken pusulan o noktadan kalan yolu yanlışlıkla 900 metre diye abarttı. O zaman algoritma "bu taraf çok pahalıymış" sanıp aslında en kısa olan sokağı pas geçebilir ve uzun bir yola sapabilir.\n\nTahminin gerçek kalan mesafeyi **hiçbir zaman aşmaması** kuralı bu tuzağı önler. Örneğin kuş uçuşu düz çizgi mesafesi kıvrımlı sokaklardan asla uzun olamayacağı için, arama yanlış yönleri güvenle elerken gerçek en kısa yolu bulmaktan da hiç şaşmaz.',
        en: 'Guiding a pathfinder smoothly toward a destination combines two intuitive pieces of information: the exact distance already walked from the start, and a forward guess of how much distance remains ahead. The first part is known history; the second is your guiding compass.\n\nWhy must that forward guess stay optimistic? Suppose the true remaining walk is 500 meters, yet your compass mistakenly guesses 900 meters. The search could dismiss that branch as too expensive and march right past the true shortest shortcut onto a longer detour.\n\nKeeping your estimate strictly optimistic—never larger than true remaining reality—prevents that trap. Straight-line crow-flies distance can never exceed winding streets, letting the search skip hopeless directions while still guaranteeing the optimal route.',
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
        tr: '**Harita Geometrisine Göre Mesafe Fonksiyonları: Manhattan, Octile ve Öklid (Geometry-Matched Heuristics):** A*’ın `f(n) = g(n) + h(n)` skorlamasında `h(n)` fonksiyonu haritanın izin verdiği hareket topolojisiyle eşleşmelidir. Yalnızca 4 ana yöne gidilen ızgaralarda **Manhattan Mesafesi** (`|dx| + |dy|`), çapraz hareketli 8 yönlü ızgaralarda **Octile Mesafesi**, serbest 2B/3B uzayda ise **Öklid Mesafesi** (`sqrt(dx² + dy²)`) gerçek kalan maliyetin altında kalan sıkı bir alt sınır üretir.\n\n**Kabul Edilebilirlik ve Monoton Tutarlılık Koşulu (Admissibility vs Consistency):** Bir sezgisel fonksiyonun en kısa yolu garantilemesi için **Kabul Edilebilir (Admissible)** olması (`h(n) <= true_cost(n, goal)`) yeterlidir. Ancak ek olarak **Tutarlı (Consistent / Monotonic)** koşulunu (`h(u) <= cost(u, v) + h(v)`) da sağlarsa—standart geometrik mesafeler bunu üçgen eşitsizliğiyle sağlar—A* Min-Heap’ten çıkardığı hiçbir düğümü ikinci kez yeniden açmak zorunda kalmaz.\n\n**Weighted A-Star ve Açık Küme Bellek Optimizasyonu (Weighted Search & Open-Set Pruning):** `h(n) = 0` seçimi A*’ı kör Dijkstra’ya indirgerken, `h(n)` gerçek maliyete alttan yaklaştıkça açık liste (Open Set) küçülür ve CPU/RAM yükü düşer. Robotik (ROS Nav2) ve gerçek zamanlı oyunlarda ise **Weighted A*** (`f(n) = g(n) + w · h(n)`, `w = 1.2–1.5`) tercih edilerek %5 altı sapma karşılığında düğüm genişletme sayısı 5–10 kat azaltılır.',
        en: '**Geometry-Matched Lower Bounds: Manhattan, Octile & Euclidean:** In A* scoring (`f(n) = g(n) + h(n)`), `h(n)` must match allowed movement geometry. Use **Manhattan Distance** (`|dx| + |dy|`) on 4-way grids, **Octile Distance** on 8-way grids with diagonals, and **Euclidean Distance** (`sqrt(dx² + dy²)`) on continuous 2D/3D planes or NavMeshes so `h(n)` stays a tight lower bound.\n\n**Admissibility vs Consistency (`h(u) <= c + h(v)`) Invariants:** **Admissibility** (`h(n) <= true_cost(n, goal)`) suffices to guarantee optimality when popping the goal. Standard geometric metrics also satisfy **Consistency (Monotonicity)** via the triangle inequality (`h(u) <= cost(u, v) + h(v)`), guaranteeing that every node popped from the Min-Heap already holds its final optimal `g(n)` and never requires re-expansion.\n\n**Weighted A-Star Tuning & Open-Set Memory Reduction:** Setting `h(n) = 0` collapses A* into plain Dijkstra; tighter admissible bounds shrink the Min-Heap open set dramatically. In robotics (ROS Nav2) and real-time games, **Weighted A*** (`f(n) = g(n) + w · h(n)` with `w = 1.2–1.5`) trades tiny single-digit suboptimality for 5–10x fewer node expansions.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Oyun haritaları, depo robotları ve 2B/3B uzamsal ağlarda kesin en kısa yol için geometrinle uyumlu admissible `h(n)` seç; çok büyük haritalarda hız gerekirse Weighted A* uygula.',
          en: 'Pick a geometry-matched admissible `h(n)` for exact pathfinding on grids, navmeshes, and robotics; switch to Weighted A* when large maps need faster real-time responses.',
        },
        avoidWhen: {
          tr: 'Haritada ışınlanma geçitleri (Portals) veya maliyeti mesafeyle orantısız kenarlar varsa düz Öklid/Manhattan mesafesi gerçek maliyeti aşabilir ve yanlış rota çıkarır; dikkatli ol.',
          en: 'Avoid naive Euclidean or Manhattan heuristics when portals, teleportation edges, or zero-cost shortcuts violate spatial distance lower bounds.',
        },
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
        tr: 'Kullanıcıdan gelen bir metni doğrulamak için yazdığın masum görünümlü tek satırlık bir metin kalıbının, kısa bir istekle koskoca bir sunucuyu dakikalarca kilitleyebileceğini düşündün mü? İşte bu sessiz hizmet aksatma açığına **ReDoS** adı verilir.\n\nSorun, aynı metin parçasını birden fazla farklı biçimde bölebilen belirsiz tekrar kuralları yazdığında ve motor geri dönüp tekrar deneyerek çalıştığında ortaya çıkar. Metnin sonundaki tek bir uyumsuz karakterle karşılaşan motor pes edip "uymadı" demek yerine, baştaki harfleri akla gelebilecek tüm farklı bölme kombinasyonlarıyla yeniden yeniden dener.\n\nEklenen her fazladan karakter deneme sayısını katlayarak büyütür. Bu kilitlenmeyi önlemek için ya kurallardaki belirsiz iç içe tekrarları sadeleştiririz ya da metni geri dönmeden tek geçişte okuyan güvenli motorlar kullanırız.',
        en: 'Could a seemingly harmless one-line text validation rule allow one short input string to freeze an entire server for minutes? That silent denial-of-service trap is known as **ReDoS**.\n\nIt strikes when a pattern allows many overlapping ways to slice the same repeated characters and the matcher relies on trial-and-error stepping backward. Upon hitting one mismatched symbol near the end, instead of rejecting immediately, the engine relentlessly retries every conceivable way to split the earlier characters.\n\nEach extra repeated character multiplies the wasted retries. Defending against this stall means stripping out ambiguous overlapping repetitions or choosing a matcher that reads every input cleanly in a single forward sweep.',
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
        tr: '**Felaket Geri İzlemenin Kökü: Belirsiz Niceleyiciler (Ambiguous Quantifiers & Search-Tree Explosion):** **Catastrophic Backtracking**, bir NFA kalıbının aynı alt dizeyi eşleştirmek için birden fazla yola sahip olduğu (**Ambiguous Quantifiers**: `(a+)+`, `([a-zA-Z]+)*`, çakışan `(a|aa)+` veya `\\s+.*\\s+`) durumlarda tetiklenir. Eşleşme son karakterde bozulduğunda backtracking motoru tüm ayrıştırma ağacını `O(2ⁿ)` üstel adımda tarar.\n\n**Dört Katmanlı Savunma: RE2/DFA Motorları ve Atomik Gruplama (Four-Layer Defense):** Güvenli üretim mimarisi dört adımla kurulur: 1) İç içe veya çakışan niceleyicileri düzleştir (`^a+$`). 2) **Google RE2**, **Rust `regex`** veya **Go `regexp`** gibi aktif durum kümesini tek ileri geçişte güncelleyerek `O(n)` garantisi veren **Thompson NFA / DFA** motorlarına geç. 3) JS veya Python `re` zorunluysa eşleştirme öncesinde katı `input.length` sınırı koy ve desteklenen motorlarda **Atomic Group (`(?>...)`)** ya da **Possessive Quantifier (`a++`)** ile geri izlemeyi kes. 4) CI hattında statik ReDoS tarayıcıları çalıştır.\n\n**Tek İş Parçacıklı Event Loop Etkisi ve Üretim Dersleri (Event Loop Blocking & Production Lessons):** Node.js gibi tek iş parçacıklı ortamlarda bir Regex doğrulamasının 5 saniye CPU’yu kilitlemesi, o işçi (Worker) üzerindeki binlerce diğer kullanıcının tüm isteklerini dondurur. 2019 Cloudflare küresel kesintisinin tek bir backtracking WAF Regex kuralından doğması, sektörde `O(n)` garantili RE2/Rust motorlarına geçişi hızlandırmıştır.',
        en: '**Root Cause: Ambiguous Quantifiers & Search-Tree Explosion:** **Catastrophic Backtracking** strikes whenever an NFA pattern offers multiple ways to partition the same substring—such as nested quantifiers `(a+)+`, overlapping alternations `(a|aa)+`, or multiple greedy wildcards `.*.*=`. When a trailing character fails to match, backtracking engines explore the entire `O(2ⁿ)` parse tree.\n\n**Four-Layer Defense: Linear-Time RE2/DFA, Length Caps & Atomic Groups:** Hardening spans four concrete layers: 1) Flatten ambiguous quantifiers (`^a+$`). 2) Adopt **Thompson NFA / DFA** engines such as **Google RE2**, **Go `regexp`**, or **Rust `regex`**, which track all active states in one pass for strict `O(n)` runtime. 3) When locked into backtracking engines (JS, Python `re`), enforce strict `input.length` bounds beforehand and use **Atomic Groups (`(?>...)`)** or **Possessive Quantifiers (`a++`)** where available. 4) Gate patterns in CI with static ReDoS linters.\n\n**Event-Loop Starvation & Real-World WAF Hardening:** On single-threaded event loops like Node.js, one 5-second regex stall starves every concurrent request sharing that worker. Cloudflare’s 2019 global outage—triggered by one backtracking WAF regex pegging CPUs to 100%—cemented linear-time RE2/Rust engines as the standard for untrusted traffic.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kullanıcıdan gelen her metinde (form, URL, arama, WAF kuralı) önce `length` sınırı uygula ve mümkünse RE2 / Go / Rust gibi lineer zaman garantili DFA motorları kullan.',
          en: 'Always enforce length caps plus linear-time RE2/DFA regex engines whenever matching untrusted user input, query strings, logs, or WAF rules.',
        },
        avoidWhen: {
          tr: 'İnternetten kopyalanmış karmaşık e-posta/URL/Markdown Regex’lerini denetimsiz biçimde Node.js veya Python `re` içine koymaktan kaçın; standart URL/email parser kütüphanelerini tercih et.',
          en: 'Avoid pasting complex third-party validation regexes into backtracking Node.js or Python engines without ReDoS linting; prefer standard URL or format parsers.',
        },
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
        tr: 'Bir sipariş servisi yazdığını düşün; siparişi kaydederken veritabanına yazması ve müşteriye onay e-postası göndermesi gerekiyor. Eğer bu sınıf kendi içinde doğrudan gerçek veritabanı bağlantısını ve gerçek e-posta göndericisini sıfırdan kurarsa, iş mantığın bu somut dış araçlara sıkı sıkıya kilitlenmiş olur.\n\nSorun, küçücük bir indirim kuralını test etmek istediğinde hemen kendini gösterir: bu testi çalıştırmak için bile canlı veritabanı ve gerçek e-posta ayarlarına ihtiyaç duyarsın! Yarın veritabanı sağlayıcısını değiştirmek istersen tüm iş mantığı dosyalarını tek tek açıp kurcalaman gerekir.\n\n**Dependency Injection (Bağımlılık Enjeksiyonu)** bu sorumluluğu tersine çevirir: sipariş sınıfı kendi araçlarını üretmez, "bana kaydetme ve e-posta atma işini yapabilen birer yardımcı ver" diyerek bunları dışarıdan parametre olarak alır. Böylece canlıda gerçek sistemler, testte ise anında çalışan hafif kopyalar takılır.',
        en: 'Imagine writing an order service that must save records to a database and send confirmation emails. If that class directly creates its own concrete database driver and email client inside itself, your core business logic becomes welded to those specific external tools.\n\nThe pain hits the moment you try to test a tiny discount rule: running one fast check suddenly demands a live database and real email credentials! Worse, swapping providers later forces edits deep inside core business modules.\n\n**Dependency Injection** flips that ownership around: instead of building its own tools, the order service asks to receive whatever saving and mailing helpers it needs from the outside. Production plugs in real infrastructure at startup, while tests snap in instant lightweight substitutes.',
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
        tr: '**Inversion of Control ve Enjeksiyon Biçimleri (IoC & Constructor vs Setter Injection):** **Inversion of Control (IoC)** nesne grafını oluşturma yetkisini iş modülünden dışarıya taşır; **Dependency Injection** ise bunu parametre aktarımıyla uygular. Üç form arasından **Constructor Injection**, tüm zorunlu bağımlılıkları derleme anında görünür kıldığı ve eksik başlatılmış nesne oluşumunu önlediği için Setter veya Method Injection’a kıyasla standart tercihtir.\n\n**Composition Root vs IoC Container ve Nesne Ömürleri (Composition Root vs IoC Lifetimes):** Uygulama başlangıcında tek bir **Composition Root** (`main.ts`, `main.go`) içinde somut adaptörler (`PostgresRepo`, `StripeClient`) kurulup servislere verilir. **Spring Boot**, **NestJS** ve **ASP.NET Core** gibi büyük çatılar bu bağımlılık grafını Reflection/dekoratörlerle çözen bir **IoC Container** kullanır ve nesne ömürlerini (**Singleton**, istek bazlı **Scoped**, her çağrıda yeni **Transient**) yönetir.\n\n**Belirlenimci Birim Testleri: Saat/UUID Enjeksiyonu ve In-Memory Fakes (Deterministic Testing & Fakes):** DI sayesinde birim testlerinde kırılgan derin Mocking kütüphaneleri yerine temiz **In-Memory Fake** depoları kullanılır. Ayrıca `Date.now()` (`clock`) ve `UUID` üreticilerini de parametre olarak enjekte etmek, gece yarısı geçişlerinde veya TTL süre sınırlarında rastgele patlayan **Flaky Test**’leri tamamen ortadan kaldırır; Go ve orta ölçekli TS projelerinde açık Composition Root genellikle sihirli container’lardan daha kolay izlenir.',
        en: '**Inversion of Control & Constructor vs Setter Injection:** **Inversion of Control (IoC)** moves dependency construction outside domain modules, and **Dependency Injection** realizes it via explicit passing. Among injection styles, **Constructor Injection** dominates because it enforces required dependencies at compile time and guarantees objects are never partially initialized—unlike optional Setter or Method injection.\n\n**Composition Root vs Auto-Wiring IoC Containers & Lifetimes:** At process startup, a single **Composition Root** (`main.ts`, `main.go`) instantiates concrete drivers (`PostgresRepo`, `StripeGateway`) and wires them into services. Enterprise frameworks (**Spring**, **NestJS**, **ASP.NET Core**) automate this graph using an **IoC Container** with reflection or decorators while managing object lifetimes (**Singleton**, per-request **Scoped**, and **Transient**).\n\n**Deterministic Testing: In-Memory Fakes & Clock/ID Injection:** Clean DI replaces brittle mock expectations with fast **In-Memory Fakes** implementing the same repository contract. Injecting `clock()` (`Date.now()`) and ID generators alongside I/O clients eliminates **Flaky Tests** around midnight or TTL boundaries; in Go and lean TypeScript services, an explicit Composition Root keeps wiring trivially traceable without container magic.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Veritabanı, HTTP istemcisi, saat (`now()`), rastgelelik veya dış ödeme/mail servisi kullanan her iş mantığı sınıfında Constructor Injection uygula.',
          en: 'Use Constructor Injection for any business service touching databases, HTTP APIs, system clocks, randomness, or external payment/email providers.',
        },
        avoidWhen: {
          tr: 'Basit bir Go/TS projesinde 3-4 dosya için Reflection tabanlı ağır bir IoC Container kurmaktan ve saf matematik fonksiyonlarına gereksiz container servisi sarmaktan kaçın.',
          en: 'Avoid pulling heavy reflection-based IoC containers into small Go/TS services where a 20-line Composition Root suffices, and keep pure math helpers dependency-free.',
        },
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
        tr: 'Statik dillerde bir veri yapısının hangi alanlara sahip olacağı baştan sabittir; bu sayede işlemci bir alanın bellekte tam olarak nerede durduğunu önceden bilir. JavaScript ise çok daha esnektir: çalışırken bir nesneye dilediğin alanı ekleyip çıkarabilirsin. Peki bu kadar serbest bir dil nasıl oluyor da yerleşik sistem dillerine yakın hızda çalışabiliyor?\n\nTarayıcı ve sunucu motorları bunu perde arkasında otomatik oluşturdukları gizli kalıplarla başarır; bu kalıplara **Hidden Classes (Gizli Sınıflar / Shapes)** denir. Aynı alanları aynı sırayla eklediğin tüm nesneler aynı gizli kalıba bağlanır ve motor her alanın sabit adres uzaklığını not alır.\n\nArdından **Inline Caching** devreye girer: bir fonksiyon aynı kalıptan binlerce nesne gördüğünde artık her defasında sözlükte anahtar aramaz, doğrudan sabit yerden okur. Ancak nesnelere sonradan rastgele alan ekleyip silmek bu düzeni bozar ve motoru yavaşlatır.',
        en: 'In static languages, a struct’s layout is locked before the program runs, so the CPU knows every field’s exact memory offset. JavaScript lets you attach or remove fields on any object at runtime—yet modern engines still run JS close to native speed. How?\n\nBehind the scenes, engines automatically organize objects into invisible templates called **Hidden Classes (or Shapes)**. Whenever objects receive the same properties in the exact same order, they share one common template recording where each field lives.\n\nNext comes **Inline Caching**: once a function repeatedly receives objects sharing the same template, the engine remembers that exact slot right at the call site and skips slow key lookups. Mutating fields unpredictably or deleting properties breaks that shared template and slows execution down.',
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
        tr: '**Paylaşılan Hidden Class Ağacı ve Sabit Bellek Ofsetleri (Shared Shape Trees & Fixed Offsets):** V8’de her heap nesnesi başlıkta (Header) doğrudan kendi **Hidden Class (Map/Shape)** işaretçisini taşır; alan isimleri ve bayt ofsetleri nesnede değil bu paylaşılan geçiş ağacında (Transition Tree) saklanır. Değerler ise sabit ofsetlerde sıkıştırılmış dizi gibi yan yana durduğu için hem RAM tasarrufu hem de `O(1)` doğrudan bellek erişimi elde edilir.\n\n**Inline Cache Durumları: Monomorphic, Polymorphic ve Dictionary Mode (IC States & Slow Mode):** Her `obj.x` okuma noktası gördüğü Shape’leri kendi **Inline Cache (IC)** yuvasında saklar: tek Shape görürse **Monomorphic** (tek işaretçi karşılaştırması + sabit ofset yüklemesi — en hızlı), 2–4 Shape görürse **Polymorphic** (küçük doğrusal tarama), 5+ Shape görürse **Megamorphic** (global hash tablosu araması) olur. Bir nesneden `delete obj.x` ile alan silindiğinde ise V8 o nesneyi yavaş **Dictionary Mode (Slow Properties)** yapısına düşürür.\n\n**Sıcak Döngülerde Shape Disiplini ve Dinamik Anahtarlar İçin `Map` (Hot-Loop Discipline & `new Map()`):** Saniyede milyonlarca düğüm gezen AST ayrıştırıcıları (Babel, Acorn) veya oyun döngülerinde tüm nesne alanlarını constructor’da aynı sırayla (`this.x = x; this.y = y ?? 0;`) başlatmak çağrı noktalarını Monomorphic tutarak 5–10 kat hız kazandırır. Dinamik olarak sıkça anahtar eklenip silinen sözlüklerde ise düz `{}` yerine mutlaka `new Map()` kullanılmalıdır.',
        en: '**Shared Hidden-Class Transition Trees & Fixed Byte Offsets:** Every V8 heap object carries a header pointer to a shared **Hidden Class (Map/Shape)** stored along a transition tree that holds property names and byte offsets, while actual property values sit compactly at fixed offsets. Storing metadata once per Shape saves memory and enables `O(1)` direct-offset reads.\n\n**Inline Cache Transitions: Monomorphic, Polymorphic & Dictionary Mode:** Each property call site records seen Shapes in an **Inline Cache (IC)**: 1 Shape stays **Monomorphic** (single pointer guard + direct memory load—fastest), 2–4 Shapes turn **Polymorphic** (small inline check), and >4 Shapes degrade to **Megamorphic** (global hash-table lookup). Calling `delete obj.x` drops the object into slow **Dictionary Mode**.\n\n**Hot-Loop Shape Consistency vs `new Map()` for Dynamic Keys:** In hot loops like AST visitors (Babel, Acorn) and WebGL math, initializing every field in consistent constructor order—including assigning `undefined` or `null` for optional fields—keeps call sites Monomorphic for 5–10x speedups. Whenever keys are dynamically inserted or deleted, use `new Map()` instead of mutating plain `{}` objects.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sıcak döngülerde (Parser, oyun döngüsü, veri işleme) tüm nesneleri aynı constructor/fabrika fonksiyonuyla ve aynı alan sırasıyla oluştur; TypeScript sınıfları bunu doğal olarak sağlar.',
          en: 'Construct hot-path objects consistently via classes or factory functions with fixed field order—and use `Map` for dynamic add/delete dictionaries.',
        },
        avoidWhen: {
          tr: 'Ayda bir çalışan ayar okuma kodunu Shape optimizasyonu uğruna okunaksız hale getirme; ayrıca `{}` üzerinde sıkça `delete` yapmaktan kesinlikle kaçın.',
          en: 'Do not uglify cold config-parsing code for micro-optimizations, and never treat plain `{}` objects with frequent `delete` calls as dynamic maps.',
        },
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
        tr: 'Tek bir veritabanı kullanan tek parça bir uygulamada çok adımlı işlemleri korumak kolaydır: siparişi açar, stoktan düşer ve ödemeyi alırsın; son adımda bir sorun çıkarsa tek bir geri alma komutu her şeyi tertemiz eski haline döndürür. Ancak Sipariş, Ödeme ve Stok ayrı servislere ve ayrı veritabanlarına bölündüğünde artık hepsini birden geri saran sihirli bir düğme yoktur.\n\n**Saga** yaklaşımı bu sorunu ileriye doğru telafi fikriyle çözer: eğer ödeme alındıktan sonra stok servisi "ürün tükendi" derse, zamanı geri sarmak yerine Ödeme Servisi’ne "ücreti müşteriye iade et" diyen ters bir düzeltme adımı çalıştırılır.\n\nİkinci kritik sorun ise şudur: ya siparişi kendi veritabanına kaydedip tam diğer servislere haber verecekken sunucu kapanırsa? Gönderilecek haberi de aynı veritabanı kaydının içine güvenli bir çıkış kutusu olarak eklemek, veritabanıyla mesajların birbirinden kopmasını kesin olarak önler.',
        en: 'Inside a single-database monolith, protecting multi-step workflows is simple: insert the order, deduct stock, capture payment, and if anything fails at the end, hit one universal undo button to erase partial changes. Once Orders, Payments, and Inventory live in separate services with private databases, no global undo button exists.\n\nThe **Saga** pattern handles cross-service failures by moving forward with explicit compensating steps: if Inventory reports "out of stock" after Payment succeeded, the workflow triggers an explicit "Refund Customer" step to undo the earlier commitment.\n\nEqually crucial is preventing silent message loss if a server crashes right between saving to its own database and notifying other services. Storing the outgoing announcement alongside the business record in one atomic step ensures data and events never drift apart.',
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
        tr: '**Saga Durum Modeli ve Çift Yazım Sorununu Çözen Outbox (Saga Steps & Atomic Outbox):** **Saga**, uzun süren dağıtık bir akışı her biri yerel ACID transaction’ında işlenen sıralı adımlara $(T_1, T_2, ..., T_n)$ böler ve başarısızlık anında geriye doğru tetiklenecek telafi aksiyonlarını $(C_{n-1}, ..., C_1)$ tanımlar. **Transactional Outbox** ise iş verisiyle yayınlanacak olayı aynı yerel SQL transaction’ında (`orders` + `outbox`) işleyerek veritabanı ve mesaj kuyruğu arasındaki **Dual-Write** tutarsızlığını kökünden ortadan kaldırır.\n\n**CDC Relay, Choreography vs Orchestration ve Idempotency (CDC Relay, Coordination & Idempotency):** Arka plandaki **Outbox Relay** (periyodik tarama veya **Debezium WAL CDC** akışı) `outbox` satırlarını Kafka/RabbitMQ’ya en-az-bir-kez (**At-Least-Once**) teslim eder; tekrarlı mesajlarda çifte ücret çekmemek için her tüketici servis **Idempotency Key** zorunlu kılar. Akış koordinasyonu basit 2–3 adımlı işlerde olay bazlı **Choreography**, 4+ adımlı karmaşık akışlarda ise **Temporal** veya AWS Step Functions gibi merkezi durum makineli **Orchestration** ile kurulur.\n\n**Two-Phase Commit (2PC) Yerine Nihai Tutarlılık (Availability Over 2PC Locks):** Klasik **Two-Phase Commit (2PC)** protokolü tüm katılımcı veritabanlarını ağ boyunca kilitleyerek erişilebilirliği ve verimi düşürür. Saga + Outbox her servisin kilit tutmadan yüksek erişilebilirlikle çalışmasını sağlar; karşılığında ara aşamalarda (`PAYMENT_CAPTURED -> REFUNDING`) **Nihai Tutarlılık (Eventual Consistency)** durumlarının arayüzde açıkça yönetilmesi gerekir.',
        en: '**Saga Decomposition & Eliminating Dual-Writes via Transactional Outbox:** A **Saga** decomposes a distributed workflow into local ACID steps $(T_1, T_2, ..., T_n)$ paired with backward **compensating actions** $(C_{n-1}, ..., C_1)$ when downstream steps reject. The **Transactional Outbox** commits business rows and outgoing event records atomically inside the same local SQL transaction (`orders` + `outbox`), eliminating the **Dual-Write Bug**.\n\n**WAL CDC Relays, Choreography vs Orchestration & Idempotent Consumers:** A background **Relay** (polling worker or **Debezium WAL CDC**) streams committed outbox entries to Kafka with **At-Least-Once** delivery, while consumers enforce **Idempotency Keys** so redeliveries never double-charge. Small 2–3 hop flows work well with decentralized **Choreography**, whereas complex workflows favor centralized **Orchestration** via durable state machines like **Temporal**.\n\n**Trading Blocking 2PC Locks for Eventual Consistency:** Unlike **Two-Phase Commit (2PC)**, which holds distributed database locks across network round-trips and stalls under partitions, Saga + Outbox preserve service autonomy and high availability—trading strict cross-service isolation for **Eventual Consistency** and explicit intermediate states (`PAYMENT_CAPTURED -> REFUNDING`).',
      },
      whenToUse: {
        useWhen: {
          tr: 'Ayrı veritabanlarına sahip 2+ mikroservis veya dış ödeme/kargo API’si arasında tutarlı çok adımlı iş akışı yürütürken Outbox + Idempotent Saga kullan.',
          en: 'Use Transactional Outbox plus Idempotent Sagas whenever coordinating multi-step workflows across separate microservice databases or external payment/shipping APIs.',
        },
        avoidWhen: {
          tr: 'Veriler zaten aynı tek veritabanı içindeyse dağıtık Saga karmaşıklığı ekleme; doğrudan tek yerel SQL `BEGIN ... COMMIT` transaction’ı kullan.',
          en: 'Never introduce distributed Sagas or Outbox relays when all affected tables live in the same database—use a single local ACID SQL transaction instead.',
        },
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

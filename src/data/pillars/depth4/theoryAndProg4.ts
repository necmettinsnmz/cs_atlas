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
        tr: 'A* algoritmasının her adımda hangi yola sapacağına karar vermek için iki bilgiyi topladığını hatırla: `f(n) = g(n) + h(n)`. Burada `g(n)`, başlangıçtan şu ana kadar gerçekten yürüdüğün kesin mesafedir; `h(n)` ise hedefe daha ne kadar yol kaldığına dair tahminin.\n\nBu tahminin neden "iyimser" olması gerekir? Diyelim ki gerçekte 500 metre yolun kalmış ama senin pusulan yanlışlıkla "buradan 900 metre sürer" diye abarttı. O zaman A*, "bu yol çok pahalı" deyip aslında en kısa olan rotayı pas geçebilir ve uzun bir yolu seçebilir!\n\nİşte tahminin gerçek kalan mesafeyi **asla aşmamasına** **Admissible (Kabul Edilebilir)** kuralı denir. Kuş uçuşu düz çizgi mesafesi gerçek kıvrımlı yoldan asla uzun olamayacağı için A*’ın hem çok hızlı çalışmasını hem de kesin en kısa yolu bulmasını garanti eder.',
        en: 'Remember how A* scores every candidate step: `f(n) = g(n) + h(n)`. Here `g(n)` is the exact cost you have already walked from the start, and `h(n)` is your heuristic estimate of the remaining distance to the goal.\n\nWhy must that estimate stay optimistic? Suppose the true remaining path is 500 meters, yet your heuristic mistakenly guesses 900 meters. A* could think that branch looks too expensive and skip right past the actual shortest path!\n\nThis safety rule is called **Admissibility**: `h(n)` must NEVER overestimate the true remaining cost. Straight-line crow-flies distance is never longer than winding streets, which is why an admissible heuristic lets A* skip hopeless directions while still guaranteeing the true shortest route.',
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
        tr: '**Temel Mekanizma:** Sezgisel fonksiyon `h(n)` geometrik hareket kurallarına göre seçilir. Yalnızca yukarı/aşağı/sağa/sola gidilen 4 yönlü ızgara haritalarda **Manhattan Mesafesi** (`|dx| + |dy|`), 8 yönlü çapraz hareketli ızgaralarda **Octile Mesafesi**, serbest 2B/3B uzayda ise **Öklid (Euclidean) Mesafesi** (`sqrt(dx² + dy²)`) kabul edilebilir alt sınır verir.\n\n**Perde Arkasında Adım Adım:** Bir sezgisel fonksiyon **Tutarlı (Consistent / Monotonic)** ise—yani her komşuya geçerken `h(u) <= cost(u, v) + h(v)` eşitsizliğini sağlıyorsa—A* her düğümü Min-Heap’ten en fazla bir kez çıkarır ve yeniden açmaya gerek duymaz. Hız için karekök (`sqrt`) maliyetinden kaçınmak veya çok büyük haritalarda daha az düğüm gezmek istediğinde **Weighted A*** (`f(n) = g(n) + w * h(n)`, `w > 1`) kullanılır.\n\n**Ölçek ve Pratik Etki:** `h(n) = 0` seçildiğinde A* doğrudan Dijkstra’ya dönüşür; `h(n)` gerçek maliyete alttan ne kadar yaklaşırsa açık liste (Open Set) o kadar küçülür ve bellek/CPU tüketimi dramatik biçimde düşer. `w = 1.5` seçilen Weighted A* ise robotik ve gerçek zamanlı oyunlarda %5-10 sapma karşılığında 10 kat daha hızlı rota üretebilir.',
        en: '**Core Mechanism:** Your heuristic `h(n)` must match the allowed movement geometry. Use **Manhattan Distance** (`|dx| + |dy|`) on 4-way grids, **Octile Distance** on 8-way grids with diagonals, and **Euclidean Distance** (`sqrt(dx² + dy²)`) in continuous 2D/3D space so `h(n)` stays an optimistic lower bound.\n\n**Under the Hood Step-by-Step:** Beyond admissibility, standard geometric distances satisfy **Consistency (Monotonicity)**: `h(u) <= cost(u, v) + h(v)` across every edge. When consistent, the first time A* pops any node from its Min-Heap, that path is already optimal—no node ever needs to be re-expanded. In massive maps, **Weighted A*** (`f(n) = g(n) + w * h(n)` with `w > 1`) pulls search aggressively toward the goal.\n\n**Scale & Practical Impact:** Setting `h(n) = 0` collapses A* into plain Dijkstra; tighter admissible lower bounds drastically shrink the Min-Heap open set and memory footprint. In robotics (ROS Nav2) and real-time games, tuning `w = 1.2–1.5` often cuts node expansions by 5–10x while keeping paths within a few percent of optimal.',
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
        tr: 'Kullanıcıdan gelen bir metni kontrol etmek için yazdığın masum görünümlü bir Regex kalıbının, tek bir 30 karakterlik istekle bütün sunucuyu dakikalarca dondurabileceğini duymuş muydun? Buna **ReDoS (Regular Expression Denial of Service)** saldırısı denir.\n\nSorun şu senaryoda ortaya çıkar: `^(a+)+$` gibi iç içe tekrar kuralları yazdığında ve motor geri izlemeli (**Backtracking**) çalışıyorsa, metnin sonundaki uyumsuz bir `!` işaretini gördüğü an durmaz. "Acaba 20 tane `a`’yı 19+1 diye bölsem uyar mı? Peki 18+2 diye bölsem? Ya 10+5+5?" diyerek akıl almaz sayıda bölme kombinasyonunu tek tek dener.\n\nHer ekstra karakter deneme sayısını ikiye katlar (`2ⁿ`). Savunmak için ya kalıptaki bu belirsiz iç içe tekrarları kaldırırız ya da her karakteri tek bir geçişte okuyup bitiren **Lineer (DFA) Regex Motorları** kullanırız.',
        en: 'Did you know a seemingly innocent validation regex can let a single 30-character request freeze an entire API server for minutes? This vulnerability is called **ReDoS (Regular Expression Denial of Service)**.\n\nIt strikes when a **Backtracking** regex engine evaluates ambiguous nested repetitions like `^(a+)+$` against a near-match string ending in `!`. Seeing the `!` fail at the end, the engine refuses to quit—it steps backward and retries every possible way to slice those `a`s (19+1, 18+2, 18+1+1…), exploding across `2ⁿ` combinations.\n\nEach extra `a` doubles the runtime. Defending against ReDoS means either removing ambiguous nested quantifiers or switching to linear-time **DFA / Thompson NFA** engines that scan every input in one fast forward pass.',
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
        tr: '**Temel Mekanizma:** **Catastrophic Backtracking**, bir NFA kalıbında aynı alt dizeyi eşleştirmenin birden fazla yolunun bulunduğu (**Ambiguous Quantifiers**: `(a+)+`, `([a-zA-Z]+)*`, `(a|aa)+` veya çakışan `\\s+.*\\s+`) durumlarda ortaya çıkar. Eşleşme başarısız olduğunda motor tüm olası ayrıştırma ağacını (Search Tree) üstel `O(2ⁿ)` zamanda tarar.\n\n**Perde Arkasında Adım Adım:** Savunma dört katmandan oluşur: 1) İç içe veya çakışan niceleyicileri sadeleştir (`^a+$`). 2) Mümkünse **Google RE2** (`re2` paketi), **Rust `regex`** veya **Go `regexp`** gibi **Thompson NFA / DFA** motorlarına geç—bu motorlar aktif durum kümesini tek geçişte güncellediği için çalışma süresi her girdi için `O(n)` garantilidir. 3) JS/Python gibi backtracking motorlarında kalmak zorundaysan önce katı `input.length` sınırı uygula ve desteklenen yerlerde **Atomic Grouping (`(?>...)`)** / **Possessive Quantifier (`a++`)** ile geri izlemeyi kilitle.\n\n**Ölçek ve Pratik Etki:** Node.js gibi tek iş parçacıklı (Single-Threaded Event Loop) ortamlarda bir Regex’in 5 saniye CPU’yu kilitlemesi, o sırada gelen diğer tüm binlerce kullanıcının isteğini de dondurur. 2019’da Cloudflare’in küresel kesintisi tam da tek bir backtracking WAF Regex kuralının tüm CPU çekirdeklerini %100’e çıkarmasından kaynaklanmıştır; bu olaydan sonra sektörde lineer RE2/Rust motorlarına geçiş hızlanmıştır.',
        en: '**Core Mechanism:** **Catastrophic Backtracking** occurs whenever an NFA pattern has multiple ways to match the same substring—such as nested quantifiers `(a+)+`, overlapping alternations `(a|aa)+`, or greedy wildcards `.*.*=`—causing `O(2ⁿ)` search tree exploration on mismatch.\n\n**Under the Hood Step-by-Step:** Hardening spans four defenses: 1) Flatten nested quantifiers (`^a+$`). 2) Switch to **Thompson NFA / DFA** engines such as **Google RE2**, **Go `regexp`**, or **Rust `regex`**, which simulate all state transitions in parallel in strict `O(n)` time. 3) Where backtracking engines (JS, Python `re`) are unavoidable, enforce strict `input.length` caps before matching and use **Atomic Groups (`(?>...)`)** or **Possessive Quantifiers (`a++`)** where supported. 4) Lint patterns in CI using static ReDoS analyzers.\n\n**Scale & Practical Impact:** On single-threaded event loops like Node.js, one 3-second regex stall freezes every concurrent user request on that worker. Notably, Cloudflare’s 2019 global outage stemmed from a single backtracking WAF regex pegging CPU to 100%, accelerating industry-wide migration to linear-time RE2/Rust regex engines.',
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
        tr: 'Bir `OrderService` sınıfı yazdığını düşün; sipariş oluştururken veritabanına kayıt atması ve kullanıcıya e-posta göndermesi gerekiyor. Eğer `OrderService` kendi içinde doğrudan `new PostgresDB()` ve `new SendGridMailer()` yaratırsa, bu iki araca sıkı sıkıya kilitlenmiş olur.\n\nSorun şu: yalnızca indirim hesaplama mantığını test etmek istediğinde bile bilgisayarında gerçek bir Postgres veritabanı çalıştırman ve gerçek e-posta sunucusuna bağlanman gerekir! Yarın Postgres yerine başka bir depo kullanmak istesen tüm iş mantığı dosyalarını düzenlemek zorunda kalırsın.\n\n**Dependency Injection (Bağımlılık Enjeksiyonu)** kontrolü tersine çevirir (**Inversion of Control**): `OrderService`, "Ben DB’yi kendim kurmam, bana `save()` yapabilen herhangi bir nesneyi dışarıdan parametre olarak ver" der. Böylece canlıda gerçek veritabanını, testte ise 1 milisaniyede çalışan sahte bellek içi sürümü takabilirsin.',
        en: 'Imagine writing an `OrderService` that saves orders to Postgres and sends emails via SendGrid. If `OrderService` creates `new PostgresDB()` and `new SendGridMailer()` right inside its constructor, it becomes welded to those concrete tools.\n\nThe headache hits when you try to write a simple unit test for discount math: you suddenly need a live database and real email credentials just to run one test! Worse, swapping providers later forces edits deep inside core business logic.\n\n**Dependency Injection (DI)** flips that control (**Inversion of Control**): `OrderService` simply asks for an abstract `OrderRepo` and `Mailer` in its constructor. Production plugs in real Postgres and SendGrid at startup, while unit tests plug in an instant in-memory fake.',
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
        tr: '**Temel Mekanizma:** **Inversion of Control (IoC)** bir modülün kendi bağımlılıklarını yaratma sorumluluğunu dış bir birleştiriciye devretmesi ilkesidir; **Dependency Injection (DI)** ise bu ilkeyi gerçekleştirmenin en temiz yoludur. Üç formu vardır—**Constructor Injection** (bağımlılıkları kurucuda zorunlu kıldığı için en güvenlisi), Setter Injection ve Method Injection.\n\n**Perde Arkasında Adım Adım:** Uygulama başlatılırken tek bir giriş noktasında (**Composition Root**, ör. `main.ts` / `main.go`) tüm somut adaptörler (`PostgresRepo`, `RealClock`, `StripeClient`) oluşturulur ve iş servislerinin kurucularına geçirilir. Büyük kurumsal çatılarda (**Spring Boot**, **NestJS**, **ASP.NET Core**) bir **IoC Container** bağımlılık grafını Reflection veya dekoratörlerle otomatik çözer ve nesne ömürlerini (Singleton, Request-Scoped, Transient) yönetir.\n\n**Ölçek ve Pratik Etki:** DI, birim testlerinde ağ/disk I/O’sunu kırılgan Mocking kütüphaneleri yerine basit **In-Memory Fake** sınıflarla değiştirmeyi sağlar; üstelik `Date.now()` ve `UUID` üreticilerini de enjekte ederek gece yarısı veya TTL sınırlarında patlayan **Flaky Test**’leri tamamen önler. Go ve hafif TypeScript projelerinde ise gizli sihirli container’lar yerine açık Composition Root tercih etmek hata ayıklamayı çok kolaylaştırır.',
        en: '**Core Mechanism:** **Inversion of Control (IoC)** delegates dependency creation outside the business module; **Dependency Injection (DI)** implements it by passing dependencies in as parameters. Among its forms, **Constructor Injection** is preferred because it makes required dependencies explicit and guarantees the object is never half-initialized.\n\n**Under the Hood Step-by-Step:** At startup, a single **Composition Root** (`main.ts` or `main.go`) constructs concrete adapters (`PostgresRepo`, `SystemClock`, `StripeGateway`) and wires them into service constructors. Large frameworks (**Spring**, **NestJS**, **ASP.NET Core**) automate this graph using an **IoC Container** that resolves types and manages lifetimes (Singleton, Scoped per-request, Transient).\n\n**Scale & Practical Impact:** Injecting repositories, clocks (`now()`), and ID generators unlocks fast deterministic unit tests using clean **In-Memory Fakes** instead of brittle deep mocks—eliminating midnight or TTL-boundary flaky tests. In smaller TypeScript or Go codebases, an explicit Composition Root beats magic auto-wiring containers because every dependency path remains trivially traceable.',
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
        tr: 'C++ veya Rust gibi dillerde bir nesnenin hangi alanlara sahip olacağı derleme anında sabittir; bu yüzden işlemci `point.x` verisinin bellekte tam olarak nerede durduğunu bilir. JavaScript ise çok daha serbesttir: bir nesneye çalışma sırasında istediğin yeni alanı ekleyebilir veya silebilirsin. Peki bu kadar özgür bir dil nasıl oluyor da C++ hızına yakın çalışabiliyor?\n\nV8 motoru (Chrome ve Node.js’in kalbi) bunun için perde arkasında akıllıca gizli şablonlar üretir; bunlara **Hidden Classes (Gizli Sınıflar / Shapes)** denir. Aynı sırayla oluşturduğun tüm `Point` nesneleri (`{ x, y }`) aynı gizli şablona bağlanır ve V8 "bu şablonda `x` her zaman başlangıçtan 0 adım ileride!" diye not alır.\n\nSonra **Inline Caching (Satır İçi Önbellekleme)** devreye girer: bir fonksiyonu aynı şablona sahip binlerce nesneyle çağırdığında V8 artık sözlük araması yapmaz, doğrudan bellek adresinden okur! Ancak nesnelere sonradan farklı sıralarda alan ekleyip silersen bu düzen bozulur ve motor yavaşlar.',
        en: 'In static languages like C++ or Rust, every struct’s memory layout is fixed at compile time, so the CPU knows the exact byte offset of `point.x`. JavaScript lets you attach or delete properties on objects anytime at runtime—yet V8 (powering Chrome and Node.js) still runs JS nearly as fast as native structs. How?\n\nBehind the scenes, V8 builds invisible templates called **Hidden Classes (or Shapes)**. Whenever objects are created with the same properties in the exact same order (`{ x, y }`), they automatically share one Shape that records "`x` lives at offset +0, `y` lives at offset +1."\n\nNext comes **Inline Caching (IC)**: once a function keeps seeing the same Shape, V8 remembers that exact byte offset right at the call site and skips slow dictionary lookups. Dynamically adding fields out of order or using `delete` shatters that Shape and forces slow fallback paths.',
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
        tr: '**Temel Mekanizma:** V8 her nesnenin başında o nesnenin **Hidden Class (Map/Shape)** işaretçisini saklar; özellik isimleri nesnenin içinde değil bu paylaşılan Shape ağacında tutulur. Nesne üzerindeki ham değerler ise sıkı bir dizi gibi yan yana bellek ofsetlerinde saklanır, böylece hem RAM tasarrufu hem de sabit ofset okuması sağlanır.\n\n**Perde Arkasında Adım Adım:** `obj.x` ifadesi her çalıştığında çağrı noktası (Call Site) gördüğü Shape’leri önbellekler. Yalnızca 1 Shape görürse **Monomorphic IC** (tek işaretçi karşılaştırması + doğrudan bellek okuması — en hızlı), 2-4 Shape görürse **Polymorphic IC** (küçük doğrusal tarama), 5 ve üzeri farklı Shape görürse **Megamorphic IC** (global Hash tablosu araması) durumuna geçer. Eğer bir nesneye `delete obj.x` uygulanırsa V8 o nesneyi yavaş **Dictionary Mode (Slow Properties)** yapısına düşürür.\n\n**Ölçek ve Pratik Etki:** Saniyede milyonlarca düğüm gezen AST ayrıştırıcıları (Babel, Acorn), 3B oyun motorları veya veri dönüştürücülerde tüm alanları constructor’da aynı sırayla (`this.x = x; this.y = y;`) başlatmak ve opsiyonel alanlara `undefined` atamak fonksiyonları Monomorphic tutarak 5–10 kat hız kazandırır. Dinamik anahtar-değer ekle/sil işleri için ise düz `{}` yerine her zaman `new Map()` kullanılmalıdır.',
        en: '**Core Mechanism:** Each V8 heap object stores a header pointer to a shared **Hidden Class (Map/Shape)** containing property names and byte offsets, while actual property values sit compactly at those fixed offsets. Transitions between Shapes form a shared tree as properties are added in order.\n\n**Under the Hood Step-by-Step:** Every `obj.x` lookup caches seen Shapes in an **Inline Cache (IC)**. Seeing 1 Shape stays **Monomorphic** (single pointer guard + direct offset load—fastest); 2–4 Shapes becomes **Polymorphic** (small linear check); >4 Shapes degrades to **Megamorphic** (global hash table fallback). Calling `delete obj.x` kicks the object into slow **Dictionary Mode**.\n\n**Scale & Practical Impact:** In hot loops like AST visitors (Babel/Acorn), parsers, or WebGL math, initializing every field in consistent constructor order (assigning `undefined` or `null` for optional fields instead of omitting them) keeps call sites Monomorphic for 5–10x speedups. Whenever keys are added and removed dynamically, always use `new Map()` rather than mutating plain `{}` objects.',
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
        tr: 'Tek bir veritabanı kullanan monolit bir uygulamada işlem çok kolaydır: `BEGIN` dersin, siparişi yazar, stoktan düşer ve ödemeyi kaydedersin; son adımda bir hata çıkarsa tek bir `ROLLBACK` komutu her şeyi tertemiz eski haline döndürür. Ancak Sipariş, Ödeme ve Stok ayrı mikroservislere ve ayrı veritabanlarına bölündüğünde artık hepsini birden geri saran sihirli bir `ROLLBACK` düğmesi yoktur.\n\n**Saga Deseni**, bu sorunu adım adım telafi (**Compensating Action**) fikriyle çözer: eğer ödeme alındıktan sonra stok servisi "ürün bitti" derse, Ödeme Servisi’ne "parayı müşteriye geri yatır" komutu gönderilir. Yani zamanı geri sarmak yerine hatayı düzelten ters bir işlem çalıştırılır.\n\nPeki ya sipariş veritabanına yazıldıktan hemen sonra, Kafka’ya mesaj gönderilmeden elektrik kesilirse? İşte **Transactional Outbox** bunu önler: gönderilecek olayı da aynı yerel veritabanı işleminin içinde `outbox` tablosuna yazarsın; böylece "veritabanı güncellendi ama mesaj kayboldu" ikilemi asla yaşanmaz.',
        en: 'Inside a single-database monolith, multi-step safety is simple: open `BEGIN`, insert the order, charge the payment, deduct stock, and if anything fails, one `ROLLBACK` erases the partial mess. Once Orders, Payments, and Inventory live in separate microservices with private databases, there is no global `ROLLBACK` button.\n\nThe **Saga Pattern** solves multi-service workflows with explicit **compensating actions**: if Inventory reports "out of stock" after Payment succeeded, the workflow triggers an explicit "Refund Payment" step to undo the earlier commitment forward in time.\n\nJust as critical is the **Transactional Outbox**: instead of saving to your DB and then separately calling Kafka (where a crash in between loses the event), you write the outgoing event into an `outbox` SQL table inside the *exact same* local transaction—guaranteeing zero lost messages.',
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
        tr: '**Temel Mekanizma:** **Saga**, uzun süren dağıtık bir iş akışını her biri kendi yerel ACID transaction’ında işlenen sıralı alt adımlara $(T_1, T_2, ..., T_n)$ böler ve başarısızlık anında geriye doğru çalıştırılacak telafi adımları $(C_{n-1}, ..., C_1)$ tanımlar. **Transactional Outbox** ise iş verisiyle yayınlanacak olayı tek yerel veritabanı işleminde birleştirerek **Dual-Write (Çift Yazım)** tutarsızlığını ortadan kaldırır.\n\n**Perde Arkasında Adım Adım:** Bir sipariş geldiğinde Sipariş Servisi tek transaction içinde hem `orders` tablosunu hem `outbox` tablosunu günceller. Arka planda çalışan bir **Outbox Relay** (periyodik sorgu veya **Debezium WAL CDC**) `outbox` satırlarını okuyup Kafka/RabbitMQ’ya en-az-bir-kez (**At-Least-Once**) teslim eder. Saga yönetimi iki biçimde kurulur: **Choreography** (servislerin olay yayınlayıp birbirini dinlemesi) ve **Orchestration** (Temporal veya Step Functions gibi merkezi bir durum makinesinin sıradaki adımı ve telafiyi yönetmesi). Mesajlar ağda tekrar edebileceği için her tüketici servis **Idempotency Key** ile aynı komutu iki kez uygulamamalıdır.\n\n**Ölçek ve Pratik Etki:** Klasik **Two-Phase Commit (2PC)** tüm veritabanlarını ağ üzerinden kilitleyerek erişilebilirliği ve hızı öldürürken, Saga + Outbox her servisin yüksek erişilebilirlikle çalışmasını sağlar. Buna karşılık ara aşamalarda ("Ödeme çekildi, stok onaylanıyor") kullanıcıya geçici nihai tutarlılık (**Eventual Consistency**) durumlarının açıkça gösterilmesi gerekir.',
        en: '**Core Mechanism:** A **Saga** breaks a distributed workflow into local ACID steps $(T_1, T_2, ..., T_n)$ paired with explicit backward **compensating actions** $(C_{n-1}, ..., C_1)$ when a later step fails. The **Transactional Outbox** eliminates the **Dual-Write Bug** by committing business rows and outgoing event records atomically inside the same local database transaction.\n\n**Under the Hood Step-by-Step:** First, the Order service writes both `orders` and `outbox` in one local commit. Next, a background **Relay**—either polling or streaming Postgres Write-Ahead Logs via **Debezium CDC**—publishes outbox events to Kafka with **At-Least-Once** delivery. Coordination uses either **Choreography** (decentralized event pub/sub for 2–3 hops) or **Orchestration** (a durable state machine like **Temporal** driving commands and compensations for complex flows). Because relays can redeliver on retries, every downstream consumer enforces **Idempotency Keys** to avoid double-charging.\n\n**Scale & Practical Impact:** Unlike blocking **Two-Phase Commit (2PC)** locks that stall across network partitions, Saga + Outbox keep services decoupled and highly available at scale—trading immediate cross-service atomicity for **Eventual Consistency** and explicit intermediate states (such as `PAYMENT_CAPTURED` -> `REFUNDING`).',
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

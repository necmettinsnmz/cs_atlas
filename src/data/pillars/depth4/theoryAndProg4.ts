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
        tr: 'Bir haritada en hızlı rotayı ararken her adım iki bilginin birleşimine dayanır: başlangıçtan şu ana dek gerçekten katettiğin yol ile hedefine daha ne kadar yol kaldığına dair öngörün. İlk parça kesinleşmiş geçmişindir, ikinci parça ise aramayı doğru yöne çeviren akıllı pusulandır.\n\nPeki bu ileriye dönük tahminin neden her zaman iyimser kalması gerekir? Diyelim ki hedefine gerçekte 500 metre kalmışken pusulan o noktadan kalan yolu yanlışlıkla 900 metre diye abarttı. O zaman arama "bu sokak çok pahalıya patlıyor" sanıp aslında en kısa olan kestirmeyi pas geçebilir ve seni daha uzun bir yola sokabilir.\n\nTahminin gerçek kalan mesafeyi **hiçbir zaman aşmaması** kuralı bu hatayı kökten önler. Örneğin iki nokta arasındaki kuş uçuşu düz çizgi mesafesi kıvrımlı sokaklardan asla uzun olamayacağı için, arama umutsuz yönleri güvenle elerken gerçek en kısa yolu bulmaktan da hiç şaşmaz.\n\nOyunlardaki karakter yönlendirmesinden otonom depo robotlarının engelsiz yürüyüşüne ve harita uygulamalarının akıllı rota daraltmasına kadar her hızlı yol bulma motoru bu iyimserlik sınırına güvenir.',
        en: 'Guiding a pathfinder cleanly toward a destination blends two simple pieces of information: the exact distance already walked from the start, and a forward estimate of how much distance remains ahead. The first piece is known history; the second is the guiding compass that keeps the search aimed.\n\nWhy must that forward guess always stay optimistic? Suppose the real walk remaining from a corner is 500 meters, yet your compass mistakenly overestimates it as 900 meters. The search can dismiss that corner as too expensive and march right past the true shortest shortcut onto a longer detour.\n\nKeeping the estimate strictly optimistic—never exceeding true remaining reality—eliminates that mistake completely. Because a straight crow-flies line can never be longer than winding city streets, the search skips hopeless backward detours while still guaranteeing the genuine shortest route.\n\nFrom NPC navigation in video games and autonomous warehouse robots dodging shelves to smart map routing engines, every fast A* pathfinder depends on matching its compass to the real geometry of the map.',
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
        tr: 'A* algoritmasının `f(n) = g(n) + h(n)` öncelik skorlamasında (`g(n)` başlangıçtan gerçek maliyet, `h(n)` hedefe tahmini kalan maliyet), `h(n)` fonksiyonu haritanın izin verdiği hareket geometrisiyle birebir eşleşmelidir. Yalnızca yatay ve dikey 4 ana yöne gidilebilen ızgaralarda **Manhattan Mesafesi** (`|dx| + |dy|`), çapraz hareketin serbest olduğu 8 yönlü ızgaralarda **Octile Mesafesi**, herhangi bir açıyla yürünülebilen sürekli 2B/3B uzaylarda veya oyun motorlarındaki **NavMesh** (yürünebilir alanı çokgenlere bölen harita ağı) yüzeylerinde ise **Öklid Mesafesi** (`sqrt(dx² + dy²)`) sıkı bir alt sınır üretir.\n\nBir sezgisel fonksiyonun kesin en kısa yolu garantilemesi için **Kabul Edilebilir (Admissible)** olması (`h(n) ≤ true_cost(n, goal)`) yeterlidir. Ancak ek olarak üçgen eşitsizliğine dayalı **Tutarlılık (Consistency / Monotonicity)** koşulunu (`h(u) ≤ cost(u, v) + h(v)`) da sağlarsa—standart geometrik mesafeler bunu doğal olarak sağlar—A* **Min-Heap** (en düşük maliyetli adayı çıkaran öncelik kuyruğu) içinden çıkardığı hiçbir düğümü ileride daha kısa bir yol bulundu diye ikinci kez yeniden açmak zorunda kalmaz.\n\n`h(n) = 0` seçildiğinde A* tüm yönlere körlemesine yayılan Dijkstra’ya indirgenirken, `h(n)` gerçek kalan maliyete alttan yaklaştıkça açık liste (**Open Set**) dramatik biçimde küçülür ve hem CPU hem RAM yükü düşer. Hatta haritada mesafe karşılaştırması dışında yalnızca sıralama yapılıyorsa pahalı karekök (`sqrt`) hesabından kaçınmak bile performans kazandırabilir.\n\nOtonom robotik (**ROS Nav2** gibi robot navigasyon yığınları) ve gerçek zamanlı oyunlarda mutlak en kısa yol yerine kare hızı kritik olduğunda ise **Weighted A*** (`f(n) = g(n) + w · h(n)`, genellikle `w = 1.2–1.5`) tercih edilir. Ağırlığı biraz büyütmek %5 altı yol uzaması karşılığında ziyaret edilen düğüm sayısını 5–10 kat azaltarak milisaniye bütçesini korur.',
        en: 'In A* scoring (`f(n) = g(n) + h(n)`), where `g(n)` is true cost traveled and `h(n)` estimates remaining cost, `h(n)` must match the movement geometry of the map. Use **Manhattan Distance** (`|dx| + |dy|`) on 4-way city grids, **Octile Distance** on 8-way grids allowing diagonals, and **Euclidean Distance** (`sqrt(dx² + dy²)`) on continuous 2D/3D planes or **NavMeshes** (polygon meshes defining walkable terrain) so `h(n)` remains a valid lower bound.\n\nFor A* to guarantee an exact shortest route, `h(n)` only needs **Admissibility** (`h(n) ≤ true_cost(n, goal)`). When `h(n)` also obeys **Consistency (Monotonicity)** (`h(u) ≤ cost(u, v) + h(v)`, a triangle-inequality invariant satisfied automatically by standard spatial distances), every vertex popped from the **Min-Heap** (priority queue surfacing the lowest-cost node) already holds its final optimal `g(n)` and never needs costly re-expansion.\n\nSetting `h(n) = 0` collapses A* straight back into blind Dijkstra, whereas tighter admissible estimates prune irrelevant map quadrants, keeping the open frontier set small in RAM and cutting CPU cycles.\n\nIn real-time games and autonomous robotics stacks like **ROS Nav2**, teams often trade strict perfection for speed using **Weighted A*** (`f(n) = g(n) + w · h(n)` with `w = 1.2–1.5`). Scaling the heuristic slightly beyond admissible bounds can accept single-digit-percent longer paths in exchange for 5–10× fewer expanded nodes inside tight frame-time budgets.',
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
        tr: 'Kullanıcıdan gelen bir form metnini veya URL adresini doğrulamak için yazdığın masum görünümlü tek satırlık bir düzenli ifade (**Regex**) kalıbının, yalnızca otuz karakterlik özel bir girdiyle koskoca bir sunucuyu dakikalarca kilitleyebileceğini düşündün mü? İşte bu sessiz hizmet aksatma güvenlik açığına **ReDoS (Regular Expression Denial of Service)** denir.\n\nSorun, aynı metin parçasını birden fazla farklı biçimde bölebilen belirsiz tekrar kuralları yazdığında ve eşleştirme motoru "deneme-yanılma ile geri dönerek" çalıştığında patlak verir. Motor metnin sonundaki tek bir uyumsuz harfe çarptığında hemen pes edip "uymuyor" demek yerine, baştaki harfleri akla gelebilecek tüm farklı gruplama kombinasyonlarıyla yeniden yeniden dener.\n\nEklenen her bir fazladan karakter, denenmesi gereken yolların sayısını ikiye katlayarak büyütür. Özellikle tek bir işçi döngüsü üzerinden binlerce kullanıcıya aynı anda yanıt veren sunucularda, bir kullanıcının tetiklediği birkaç saniyelik bu kilitlenme tüm diğer kullanıcıların ekranlarını dondurur.\n\nBu tuzağı engellemek için ya kalıptaki belirsiz iç içe tekrarları sadeleştirip metin uzunluğuna sınır koyarız, ya da metni hiç geri dönmeden tek ileri geçişte tarayan güvenli motorlar kullanırız—nitekim büyük bulut güvenlik duvarları da bu ilkelerle korunur.',
        en: 'Could an innocent one-line text-validation rule let a single 30-character request freeze an entire web server for minutes? That silent denial-of-service vulnerability is called **ReDoS (Regular Expression Denial of Service)**.\n\nThe trap opens when a pattern offers overlapping ways to group repeated characters and the engine relies on trial-and-error rewinding. Upon hitting one mismatched symbol near the end of a string, instead of rejecting immediately, the engine relentlessly rewinds and retries every conceivable split of the earlier characters.\n\nEach extra repeated character doubles the wasted retries. Worse, on runtimes where one event loop serves thousands of users concurrently, one malicious request pegging the CPU freezes every other active visitor’s session.\n\nDefending against ReDoS requires stripping ambiguous nested repetitions, capping input length before matching, or switching to modern linear-time regex engines that scan every string once without ever stepping backward—the exact lesson global cloud firewalls learned the hard way.',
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
        tr: '**Catastrophic Backtracking (Felaket Geri İzleme)**, JavaScript, Python `re` veya PCRE gibi geri izlemeli bir **NFA** motoruna aynı alt dizeyi birden fazla yolla eşleştirebilen belirsiz niceleyiciler (**Ambiguous Quantifiers**) verildiğinde tetiklenir. En bilinen örnekler iç içe tekrarlar (`(a+)+`, `([a-zA-Z]+)*`), çakışan seçenekler (`(a|aa)+`) ve aynı satırda birden fazla açgözlü joker (`.*.*=`) kullanımıdır; eşleşme sonda bozulduğunda motor tüm ayrıştırma ağacını `O(2ⁿ)` üstel adımda tarar.\n\nGüvenli üretim mimarisi dört katmanlı savunma kurar: ilk olarak iç içe tekrarları tek katmana düzleştir (`^a+$`). İkinci olarak **Google RE2**, **Rust `regex`** veya **Go `regexp`** gibi aktif tüm durumları metin boyunca tek ileri geçişte güncelleyerek `O(n)` doğrusal zaman garantisi veren **Thompson NFA / DFA** motorlarına geç.\n\nÜçüncü olarak, tarayıcı veya Node.js/Python `re` gibi geri izlemeli bir çalışma zamanı zorunluysa eşleştirmeden önce mutlaka katı `input.length` üst sınırı koy ve desteklenen motorlarda başarılı bölümü geri sarmaya kilitleyen **Atomic Group (`(?>...)`)** ya da **Possessive Quantifier (`a++`)** kullan. Dördüncü olarak da CI (Sürekli Entegrasyon) hattında statik ReDoS tarayıcıları çalıştırarak riskli kalıpları canlıya çıkmadan engelle.\n\nNode.js gibi tek iş parçacıklı **Event Loop** (tüm gelen istekleri tek bir ana kuyrukta sırayla işleyen döngü) mimarilerinde tek bir Regex’in CPU’yu 5 saniye kilitlemesi, o sunucu sürecindeki binlerce kullanıcının tüm API yanıtlarını durdurur. 2019 yılında Cloudflare’in küresel ağında tek bir kötü yazılmış **WAF (Web Application Firewall)** Regex kuralının tüm kenar sunucularını %100 CPU’ya çıkarıp kesintiye yol açması, sektörde `O(n)` garantili RE2/Rust motorlarını standart haline getirmiştir.',
        en: '**Catastrophic Backtracking** occurs when a backtracking **NFA** engine (such as JavaScript, Python `re`, Java, or PCRE) evaluates a pattern with **Ambiguous Quantifiers** offering multiple ways to slice the same characters. Classic offenders include nested quantifiers (`(a+)+`, `([a-zA-Z]+)*`), overlapping alternations (`(a|aa)+`), and adjacent greedy wildcards (`.*.*=`); when a final character fails, the engine explores `O(2ⁿ)` combinations.\n\nResilient production engineering stacks four layers of defense. First, flatten redundant quantifiers (`^a+$`). Second, switch untrusted matching to **Thompson NFA / DFA** engines—**Google RE2**, **Go `regexp`**, or **Rust `regex`**—which track all active automaton states in one forward pass for strict `O(n)` worst-case runtime.\n\nThird, whenever locked into a backtracking engine (browsers, Node.js, Python), enforce strict `input.length` caps beforehand and use **Atomic Groups (`(?>...)`)** or **Possessive Quantifiers (`a++`)** where supported—syntax modifiers that forbid the engine from unwinding once a group matches. Fourth, run static ReDoS linters in CI pipelines to reject dangerous patterns automatically.\n\nOn single-threaded **Event Loops** like Node.js (where one main thread multiplexes thousands of open HTTP connections), a 5-second regex stall starves every user sharing that worker. Cloudflare’s 2019 global outage—caused by one backtracking **WAF (Web Application Firewall)** regex pinning edge CPUs to 100%—cemented linear-time RE2/Rust engines as industry standard.',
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
        tr: 'Bir sipariş servisi yazdığını düşün; siparişi onaylarken veritabanına kayıt atması ve müşteriye bilgi e-postası göndermesi gerekiyor. Eğer bu sınıf kendi içinde doğrudan gerçek veritabanı bağlantısını ve canlı e-posta istemcisini `new` diyerek kendisi kurarsa, çekirdek iş mantığın bu dış araçlara kopmaz biçimde kaynaklanmış olur.\n\nSıkıntı, ufacık bir indirim kuralını test etmek istediğinde hemen patlak verir: hızlı bir test çalıştırmak için bile canlı bir veritabanına ve gerçek posta ayarlarına ihtiyaç duyarsın! Yarın veritabanını veya ödeme sağlayıcını değiştirmek istediğinde ise tüm iş mantığı dosyalarını tek tek açıp kurcalaman gerekir.\n\n**Dependency Injection (Bağımlılık Enjeksiyonu)** bu kontrolü tersine çevirir: sipariş sınıfı kendi araçlarını üretmez, "bana kayıt yapabilen ve mesaj gönderebilen birer yardımcı ver" diyerek ihtiyaç duyduğu parçaları dışarıdan parametre olarak kabul eder.\n\nBu basit yer değiştirme sayesinde canlı sunucuda gerçek veritabanı ve ödeme ağ geçidi bağlanırken, test ortamında milisaniyede çalışan hafif bellek içi kopyalar ve sabitlenmiş saatler takılır; kurumsal backend çatılarından sade Go servislerine kadar temiz test edilebilir kodun anahtarı budur.',
        en: 'Imagine writing an order service that must save records to a database and send confirmation emails. If that class directly instantiates its own concrete database driver and live email client using `new` inside its body, your core business logic gets welded straight to those external tools.\n\nThe friction hits the second you try to test one tiny discount rule: running a quick check suddenly requires a live database and real email credentials! Worse, swapping storage vendors or payment gateways later forces edits deep inside core business modules.\n\n**Dependency Injection (DI)** flips that control around: instead of building its own tools, the order service asks to receive whatever saving and mailing helpers it needs from the outside via parameters.\n\nThat small shift transforms development: production wires real databases and payment gateways at startup, while unit tests snap in instant in-memory substitutes and frozen clocks—making clean, deterministic testing effortless from enterprise backends to lean Go services.',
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
        tr: '**Inversion of Control (IoC — Kontrolün Tersine Çevrilmesi)** ilkesi, bağımlı olunan nesneleri oluşturma ve bağlama yetkisini iş modülünün içinden alıp dışarıdaki bir başlatıcıya taşır; **Dependency Injection (DI)** bu ilkeyi bağımlılıkları parametre olarak aktararak uygular. Üç yaygın enjeksiyon biçimi arasında **Constructor Injection** (bağımlılıkları sınıfın kurucu metodunda zorunlu kılmak), eksik başlatılmış nesne oluşmasını imkansız kıldığı ve sınıfın tüm dış gereksinimlerini tek bakışta görünür yaptığı için opsiyonel Setter veya Method Injection’a kıyasla endüstri standardıdır.\n\nSomut sınıfların birbirine bağlanması iki yoldan yapılır: hafif projelerde (örneğin Go veya yalın TypeScript servisleri) uygulama giriş noktasında (`main.ts`, `main.go`) tek bir **Composition Root** dosyası tüm adaptörleri (`PostgresRepo`, `StripeClient`) elle kurup servislere geçirir. **Spring Boot**, **NestJS** ve **ASP.NET Core** gibi büyük kurumsal çatılarda ise bir **IoC Container** sınıf kurucularındaki tipleri çalışma anı incelemesi (**Reflection**) veya dekoratörlerle okuyup nesne grafını otomatik bağlar.\n\nBir IoC Container aynı zamanda nesnelerin yaşam ömürlerini (**Lifetimes**) yönetir: tüm uygulama boyunca tek kopya tutulan **Singleton** (ör. veritabanı bağlantı havuzu), yalnızca tek bir HTTP isteği süresince yaşayan **Scoped** ve her enjekte edildiğinde sıfırdan oluşturulan **Transient** nesneler bellek ve durum sızıntısını önlemek için dikkatle seçilir.\n\nDoğru DI disiplini birim testlerinde kırılgan Mocking çerçeveleri yerine gerçek arayüzü uygulayan temiz **In-Memory Fake** depolarının kullanılmasını sağlar. Ayrıca `Date.now()` (`clock`) ve rastgele `UUID` üreticilerini de parametre olarak enjekte etmek, gece yarısı saat geçişlerinde veya kupon TTL (geçerlilik süresi) sınırlarında rastgele kırılan **Flaky Tests** (bazen geçip bazen kalan güvenilmez testler) sorununu tamamen bitirir.',
        en: '**Inversion of Control (IoC)** shifts the responsibility for creating and wiring dependencies out of domain classes and into an external assembler, while **Dependency Injection (DI)** implements it by passing dependencies in explicitly. Among injection styles, **Constructor Injection**—requiring dependencies right in the constructor signature—beats optional Setter or Method injection because it guarantees objects can never exist half-initialized and surfaces every collaborator immediately.\n\nTeams wire object graphs in two ways. In lean Go or TypeScript codebases, a single **Composition Root** (`main.ts`, `main.go`) at startup manually instantiates concrete drivers (`PostgresRepo`, `StripeGateway`) and passes them into services. In large frameworks (**Spring Boot**, **NestJS**, **ASP.NET Core**), an automated **IoC Container** inspects constructor types via **Reflection** (runtime type inspection) or decorators to assemble the dependency graph automatically.\n\nContainers also control object **Lifetimes**: **Singleton** (one shared instance per process, such as a DB pool), **Scoped** (one instance created per incoming HTTP request), and **Transient** (a fresh instance every time requested)—preventing shared-state leaks across concurrent requests.\n\nClean DI replaces brittle mock-verification assertions with fast **In-Memory Fakes** implementing the same repository interface. Injecting `clock()` (`Date.now()`) and ID generators alongside network clients also eliminates **Flaky Tests**—tests that pass or fail randomly around midnight rollovers or cache TTL expirations—while explicit Composition Roots avoid container debugging guesswork in smaller codebases.',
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
        tr: 'C++ veya Rust gibi statik dillerde bir veri yapısının hangi alanlara sahip olacağı program çalışmadan önce kilitlenir; bu sayede işlemci bir alanın bellekteki tam yerini sabit bir adres uzaklığı olarak bilir. JavaScript ise son derece esnektir: çalışırken herhangi bir nesneye dilediğin yeni alanı ekleyebilir veya silebilirsin. Peki bu kadar serbest bir dil nasıl oluyor da yerleşik dillerin hızına yaklaşabiliyor?\n\nChrome ve Node.js’i çalıştıran V8 gibi motorlar bunu perde arkasında otomatik oluşturdukları gizli kalıplarla başarır; bunlara **Hidden Classes (Gizli Sınıflar / Shapes)** denir. Aynı alanları her zaman aynı sırayla eklediğin nesneler ortak bir gizli kalıba bağlanır ve motor her alanın bellekte hangi rafta durduğunu o kalıba not eder.\n\nArdından **Inline Caching** devreye girer: bir fonksiyon arka arkaya aynı kalıba sahip nesneler aldığında, motor artık her defasında sözlükte anahtar adı aramaz, doğrudan not ettiği raftan veriyi tek hamlede okur.\n\nFakat aynı nesnelere sonradan rastgele farklı sırayla alan eklemek veya alan silmek bu ortak kalıbı kırar; motor hızlı raf erişimini bırakıp yavaş sözlük aramasına düşer—özellikle oyun motorları, veri ayrıştırıcılar ve tarayıcı animasyon döngüleri bu yüzden tutarlı nesne şekilleriyle yazılır.',
        en: 'In static languages like C++ or Rust, a struct’s memory layout is locked at compile time, so the CPU knows every field’s exact byte offset beforehand. JavaScript lets you attach or remove properties on any object dynamically at runtime—yet modern engines still run JS close to native speed. How?\n\nEngines powering Chrome and Node.js (like V8) accomplish this behind the scenes using invisible templates called **Hidden Classes (or Shapes)**. Whenever you construct objects with the exact same properties in the exact same order, the engine groups them under one shared template recording where each field lives.\n\nNext comes **Inline Caching**: once a function repeatedly sees objects sharing the same template, it caches that exact slot right at the call site and skips slow dictionary key searches completely.\n\nAdding fields in inconsistent order or deleting properties dynamically shatters those shared templates, forcing the engine back down to slow hash lookups—which is why TypeScript parsers, WebGL renderers, and hot game loops keep object shapes completely consistent.',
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
        tr: 'V8 motorunda her heap nesnesi, kendi başlığında doğrudan bir **Hidden Class (V8 içinde Map veya Shape olarak adlandırılır)** işaretçisi taşır. Özellik isimleri ve bayt uzaklıkları (**Offsets**) her nesnenin içinde ayrı ayrı tekrarlanmak yerine, özellik eklendikçe dallanan paylaşılan bir **Geçiş Ağacında (Transition Tree)** tutulur; nesnenin kendisi ise yalnızca değerleri bitişik yuvalarda saklar. Bu yerleşim hem RAM tasarrufu sağlar hem de alan okumasını `O(1)` sabit uzaklıklı bellek erişimine indirir.\n\nHer özellik erişim noktası (`obj.x`) karşılaştığı Shape’leri kendi **Inline Cache (IC)** yuvasında hatırlar ve duruma göre hız değiştirir. Çağrı noktası yalnızca 1 Shape görürse **Monomorphic** durumda kalır (tek bir işaretçi karşılaştırması ve doğrudan bellek yüklemesi — en hızlı mod). 2 ila 4 farklı Shape görürse küçük doğrusal bir kontrol yapan **Polymorphic** moda, 5 veya daha fazla Shape gördüğünde ise küresel hash aramasına düşen yavaş **Megamorphic** moda geçer.\n\nÜstelik bir nesneden `delete obj.x` komutuyla alan silindiğinde şekil geçiş ağacı bozulduğu için V8 o nesneyi tamamen yavaş bir iç hash tablosu olan **Dictionary Mode (Slow Properties)** yapısına düşürür; bu modda artık sabit bellek ofsetiyle hızlı okuma yapılamaz.\n\nBu nedenle **Babel** ve **Acorn** gibi saniyede milyonlarca AST düğümü işleyen ayrıştırıcılar ile oyun/fizik döngüleri tüm nesne alanlarını constructor içinde her zaman aynı sırayla (`this.x = x; this.y = y ?? null;`) başlatarak çağrı noktalarını **Monomorphic** tutar ve 5–10 kat hız kazanır. Dinamik olarak sıkça anahtar eklenip silinen sözlüklerde ise düz `{}` nesnesi yerine mutlaka `new Map()` kullanılmalıdır.',
        en: 'Inside V8, every heap object carries a header pointer to a shared **Hidden Class (internally called a Map or Shape)**. Property names and byte **Offsets** live once along a shared **Transition Tree** (which links shapes as properties are added in order) rather than duplicating keys inside every instance, while objects themselves hold only raw values at compact consecutive slots—saving memory and enabling `O(1)` direct-offset loads.\n\nEvery property call site (`obj.x`) caches seen Shapes inside a local **Inline Cache (IC)**. Seeing only 1 Shape keeps the site **Monomorphic** (a single pointer guard plus direct memory load—peak speed); seeing 2–4 Shapes transitions to **Polymorphic** (a small inline check list); seeing 5 or more degrades to **Megamorphic** (falling back to a slow global lookup table).\n\nCalling `delete obj.x` breaks the transition chain outright, forcing V8 to convert that instance into **Dictionary Mode (Slow Properties)**—an internal hash map that forfeits fixed-offset reads permanently for that object.\n\nFor genuine hot loops like **Babel**/**Acorn** AST visitors or WebGL math, initializing every field in fixed constructor order—explicitly assigning `null` or `undefined` to optional fields upfront—keeps call sites **Monomorphic** for 5–10× speedups. Whenever an application genuinely needs a dynamic key-value dictionary with frequent insertions and deletions, use `new Map()` rather than mutating plain `{}` objects.',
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
        tr: 'Tek bir veritabanı kullanan monolitik bir uygulamada çok adımlı bir siparişi korumak kolaydır: siparişi oluşturur, stoktan düşer ve ödemeyi çekersin; en son adımda bir aksilik çıkarsa tek bir geri alma komutu her şeyi temizce eski haline döndürür. Ancak Sipariş, Ödeme ve Stok ayrı mikroservislere ve kendi bağımsız veritabanlarına bölündüğünde artık hepsini birden geri saran tek bir sihirli düğme kalmaz.\n\n**Saga** deseni bu çok servisli koordinasyonu ileriye doğru telafi fikriyle çözer: eğer ödeme alındıktan sonra stok servisi "ürün bitti" derse, zamanı geri sarmak yerine Ödeme Servisi’ne "çekilen tutarı müşteriye iade et" diyen açık bir ters düzeltme adımı çalıştırılır.\n\nİkinci büyük tehlike ise veritabanı ile mesaj kuyruğunun birbirinden kopmasıdır: ya siparişi kendi veritabanına kaydedip tam Kafka veya RabbitMQ’ya haber verecekken sunucunun elektriği kesilirse? Sipariş kaydolur ama diğer servislerin hiçbir zaman haberi olmaz.\n\n**Transactional Outbox** deseni, gönderilecek haberi de aynı veritabanı kaydının yanındaki bir "çıkış kutusu" tablosuna tek hamlede yazarak bu kopmayı imkansız kılar; e-ticaret ödemelerinden bankacılık transferlerine ve uçak-otel paket rezervasyonlarına kadar tüm güvenilir mikroservis akışları bu ikiliye dayanır.',
        en: 'Inside a single-database monolith, protecting a multi-step checkout is straightforward: insert the order, deduct inventory, capture payment, and if the final step fails, one universal undo command rolls everything back cleanly. Once Orders, Payments, and Inventory live in separate microservices with private databases, no global undo button exists.\n\nThe **Saga** pattern handles failures across independent services by moving forward with explicit **compensating actions**: if Inventory reports "sold out" right after Payment succeeded, the system runs an explicit "Issue Refund" command rather than trying to freeze or rewind multiple remote databases.\n\nA second silent danger lurks between saving local state and notifying neighbors: what if your server crashes in the split second between writing an order to its database and publishing an event to a message broker? The order exists, yet shipping never hears about it.\n\nThe **Transactional Outbox** prevents that split by storing the outgoing announcement alongside the business record inside the very same local save—powering reliable e-commerce checkouts, banking transfers, and travel-booking pipelines worldwide.',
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
        tr: '**Saga**, uzun süren dağıtık bir iş akışını her biri kendi servisinin yerel **ACID** transaction’ında işlenen sıralı adımlara `(T1, T2, …, Tn)` böler ve herhangi bir adım reddedildiğinde önceki başarılı adımları tersine çevirecek **Telafi Aksiyonlarını (Compensating Actions)** `(C(n-1), …, C1)` tanımlar. **Transactional Outbox** deseni ise iş satırıyla (`orders`) yayınlanacak olayı (`outbox`) aynı yerel SQL `BEGIN … COMMIT` işlemi içinde birlikte kaydederek, veritabanına yazıp mesaj kuyruğuna gönderemeden çökme riskini doğuran **Dual-Write Hatasını** kökten ortadan kaldırır.\n\nArka planda çalışan bir **Outbox Relay** (tabloyu düzenli tarayan işçi ya da PostgreSQL **WAL CDC**—veritabanının yazma öncesi günlüğünü canlı akışa dönüştüren **Debezium** gibi Change Data Capture okuyucuları), işlenmiş `outbox` kayıtlarını Kafka veya RabbitMQ’ya en-az-bir-kez (**At-Least-Once**) teslim eder. Ağ kopmalarında aynı mesaj ikinci kez gelebileceği için her tüketici servis aynı isteği tekrar işlese bile sonucu değiştirmeyen **Idempotency Key** (benzersiz işlem anahtarı kontrolü) uygulamak zorundadır.\n\nSaga koordinasyonu iki modelle kurulur: 2–3 adımlı yalın akışlarda her servisin yalnızca yayımlanan olaylara tepki verdiği merkezsiz **Choreography** yeterliyken, 4+ adımlı karmaşık ve zaman aşımına duyarlı akışlarda durumu ve geri denemeleri tek yerden yöneten **Temporal** veya AWS Step Functions tabanlı merkezi **Orchestration** tercih edilir.\n\nTüm katılımcı veritabanlarını ağ boyunca kilitleyerek erişilebilirliği düşüren klasik **Two-Phase Commit (2PC)** protokolünün aksine, Saga + Outbox her mikroservise kilit tutmadan yüksek erişilebilirlik verir; karşılığında ise kullanıcı arayüzünde ara durumların (`PAYMENT_CAPTURED → REFUNDING`) açıkça yönetildiği **Nihai Tutarlılık (Eventual Consistency)** tasarımı gerektirir.',
        en: 'A **Saga** decomposes a cross-service workflow into local **ACID** steps `(T1, T2, …, Tn)` paired with backward **Compensating Actions** `(C(n-1), …, C1)` triggered whenever a downstream step fails. Alongside it, the **Transactional Outbox** commits both the business row (`orders`) and its outgoing event record (`outbox`) inside the exact same local SQL `BEGIN … COMMIT` transaction—eliminating the **Dual-Write Bug** where a crash between `db.save()` and `kafka.send()` drops events silently.\n\nA background **Outbox Relay**—either a polling worker or a **WAL CDC** (**Change Data Capture** via tools like **Debezium**, streaming committed rows straight from PostgreSQL’s Write-Ahead Log)—publishes queued outbox records to Kafka or RabbitMQ with **At-Least-Once** delivery. Because broker retries can deliver duplicates, every downstream consumer enforces an **Idempotency Key** (recording processed request IDs) so redelivery never charges or ships twice.\n\nTeams coordinate Sagas in two styles: small 2–3 step flows often use decentralized **Choreography** where each service reacts independently to domain events, whereas complex 4+ step workflows with timeouts rely on centralized **Orchestration** using durable state-machine engines like **Temporal** or AWS Step Functions.\n\nUnlike blocking **Two-Phase Commit (2PC)**—which holds locks across remote databases over network round-trips and stalls during partitions—Saga + Outbox preserve service autonomy and high availability, trading strict cross-service isolation for **Eventual Consistency** and explicit intermediate UI states (`PAYMENT_CAPTURED → REFUNDING`).',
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

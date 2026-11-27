import type { ConceptNode } from '../../../types/atlas';

export const THEORY_AND_PROG_DEPTH3: ConceptNode[] = [
  // ================= THEORY (5) =================
  {
    id: 'boolean-algebra',
    parentId: 'discrete-math',
    pillarId: 'theory',
    depth: 3,
    title: {
      tr: 'Boolean Cebri & Doğruluk Tabloları (Boolean Algebra)',
      en: 'Boolean Algebra & Truth Tables',
    },
    shortSummary: {
      tr: '`AND`, `OR`, `NOT`, `XOR` kurallarıyla karmaşık koşulları sadeleştirme matematiği.',
      en: 'Simplifying complex logical conditions with `AND`, `OR`, `NOT`, and `XOR` rules.',
    },
    tags: ['boolean', 'truth table', 'de morgan', 'xor', 'mantık'],
    intuition: {
      explanation: {
        tr: 'Bir kapıyı açmak için "ya anahtarın olacak YA DA şifreyi bileceksin" gibi günlük kuralların tamamı sadece 4 işlemle ifade edilir: VE (`AND`), VEYA (`OR`), DEĞİL (`NOT`) ve ÖZEL VEYA (`XOR` — ikisinden tam biri).',
        en: 'Rules like "you enter if you have a key OR know the PIN" boil down to four building blocks: `AND`, `OR`, `NOT`, and `XOR` (exclusively one or the other).',
      },
      analogy: {
        title: { tr: 'Çift Kilitli Kasa vs İki Anahtarlı Kapı', en: 'Two-Key Safe vs Dual-Switch Hallway' },
        story: {
          tr: 'Nükleer fırlatma düğmesi `AND` kapısıdır: iki subay aynı anda çevirmeden çalışmaz. Koridor ışığındaki iki vaviyen anahtar ise `XOR` gibidir: birinin konumunu değiştirince ışık tersine döner.',
          en: 'A two-key vault is an `AND` gate: both must turn together. Dual hallway light switches behave like `XOR`: flipping either changes the light state.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'De Morgan Yasaları (`!(A && B) === !A || !B`), kısa devre değerlendirme (Short-Circuiting) ve `XOR`’un bit çevirme/şifreleme özellikleri hem çip tasarımında hem `if` koşullarının sadeleştirilmesinde kullanılır.',
        en: 'De Morgan laws (`!(A && B) === !A || !B`), short-circuit evaluation, and `XOR` properties (`x ^ x = 0`) power both silicon gate minimization and clean conditional code.',
      },
      tradeoffs: {
        tr: 'Kısa devre (`a && a.b()`) null kontrolünde güvenlidir ama sağ tarafta yan etkili fonksiyon çağırmak sürpriz hatalar doğurur.',
        en: 'Short-circuiting guards null checks safely, but placing side effects on the right-hand side skips execution unexpectedly.',
      },
      pitfall: {
        tr: 'Bitwise `&` / `|` ile mantıksal `&&` / `||` operatörlerini karıştırmak sayılar üzerinde beklenmedik maskeleme bug’ları üretir.',
        en: 'Confusing bitwise `&` / `|` with logical `&&` / `||` causes subtle masking bugs.',
      },
    },
    examples: [
      {
        name: 'SQL WHERE Optimization',
        category: 'Databases',
        usage: {
          tr: 'Sorgu planlayıcıları Boolean kurallarıyla çelişkili veya gereksiz filtreleri eler.',
          en: 'Query optimizers apply boolean identities to prune redundant `WHERE` clauses.',
        },
      },
      {
        name: 'XOR Swap & RAID Parity',
        category: 'Storage',
        usage: {
          tr: 'Disk arızasında kayıp baytları geri kurtarmak için XOR parite blokları hesaplanır.',
          en: 'RAID arrays compute `XOR` parity blocks to rebuild lost drives cleanly.',
        },
      },
    ],
    prerequisites: ['discrete-math'],
    crossLinks: [
      {
        targetId: 'digital-logic',
        relation: { tr: 'Her Boolean kuralı silikon mantık kapısına dönüşür', en: 'Every boolean rule maps to physical logic gates' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'OR (En az biri 1)', en: 'OR (At least one 1)' },
      rightTitle: { tr: 'XOR (Tam olarak biri 1)', en: 'XOR (Exactly one 1)' },
      rows: [
        {
          aspect: { tr: '0 ve 0', en: '0 and 0' },
          left: { tr: '0', en: '0' },
          right: { tr: '0', en: '0' },
        },
        {
          aspect: { tr: '1 ve 0', en: '1 and 0' },
          left: { tr: '1', en: '1' },
          right: { tr: '1', en: '1' },
        },
        {
          aspect: { tr: '1 ve 1', en: '1 and 1' },
          left: { tr: '1 (ikisi de olur)', en: '1 (both allowed)' },
          right: { tr: '0 (ikisi aynı olamaz)', en: '0 (must differ)' },
        },
      ],
    },
  },
  {
    id: 'bfs-dfs',
    parentId: 'graph-theory',
    pillarId: 'theory',
    depth: 3,
    title: {
      tr: 'BFS & DFS (Graf Gezinme Algoritmaları)',
      en: 'BFS & DFS (Graph Traversal)',
    },
    shortSummary: {
      tr: 'Bir labirenti katman katman genişleyerek (BFS) veya sonuna kadar dalıp geri dönerek (DFS) keşfetme.',
      en: 'Exploring graphs ring-by-ring (BFS) vs diving deep down one path before backtracking (DFS).',
    },
    tags: ['bfs', 'dfs', 'breadth first', 'depth first', 'queue', 'stack', 'graf'],
    intuition: {
      explanation: {
        tr: '**BFS (Genişlik Öncelikli)** göle taş atınca yayılan dalgalar gibidir: önce 1 adım ötedeki tüm komşulara, sonra 2 adım ötedekilere bakar. **DFS (Derinlik Öncelikli)** ise bir labirentte sağ elini duvara koyup çıkmaza kadar yürümek, sonra geri dönüp başka koridor denemektir.',
        en: '**BFS** spreads like ripples on water: inspect everyone 1 hop away, then 2 hops away. **DFS** dives all the way down one corridor until hitting a dead end, then backtracks.',
      },
      analogy: {
        title: { tr: 'LinkedIn Bağlantısı vs Labirent Kaşifi', en: 'Social Degrees vs Maze Runner' },
        story: {
          tr: 'Bir arkadaşa en az kaç kişi üzerinden ulaştığını bulmak **BFS** (önce 1. derece, sonra 2. derece); bir klasörün en derin alt klasörüne kadar inip dosya aramak **DFS**’tir.',
          en: 'Finding "2nd-degree connections" is **BFS**; diving down nested folders to delete a directory tree is **DFS**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'BFS FIFO **Queue** kullanır ve ağırlıksız graflarda en kısa yolu garanti eder. DFS **Stack** (veya özyineleme) kullanır; döngü tespiti, topolojik sıralama ve bağlı bileşen bulmada idealdir. Her ikisi de `O(V + E)` zamanda çalışır.',
        en: 'BFS uses a FIFO **Queue** and guarantees shortest paths in unweighted graphs. DFS uses a **Stack** (or recursion) for cycle detection and topological sorting. Both run in `O(V + E)`.',
      },
      complexityOrMetrics: {
        tr: 'Zaman: O(V + E) | Bellek: BFS O(genişlik), DFS O(derinlik)',
        en: 'Time: O(V + E) | Space: BFS O(width), DFS O(depth)',
      },
      tradeoffs: {
        tr: 'Çok geniş dallanan bir ağaçta BFS kuyruğu RAM’i şişirebilir; çok derin bir zincirde ise özyinelemeli DFS Call Stack’i taşırabilir.',
        en: 'BFS queues blow up memory on wide graphs; recursive DFS overflows the call stack on ultra-deep chains.',
      },
      pitfall: {
        tr: 'BFS’te düğümü kuyruktan **çıkarırken** değil, kuyruğa **eklerken** `visited` işaretlemezsen aynı düğüm kuyruğa onlarca kez girer!',
        en: 'Marking nodes `visited` on dequeue instead of enqueue causes duplicate queue insertions and exponential blowups.',
      },
    },
    examples: [
      {
        name: 'Web Crawlers',
        category: 'Search Engines',
        usage: {
          tr: 'Başlangıç sayfasından çıkan linkleri BFS kuyruğuyla katman katman tarar.',
          en: 'Discovers pages outward from seed URLs using distributed BFS frontier queues.',
        },
      },
      {
        name: 'Garbage Collector Reachability',
        category: 'Runtimes',
        usage: {
          tr: 'Kök nesneden ulaşılabilen tüm canlı nesneleri DFS/BFS ile işaretler.',
          en: 'Traces live objects from GC roots via graph traversal.',
        },
      },
    ],
    prerequisites: ['graph-theory', 'stack-queue'],
    crossLinks: [
      {
        targetId: 'stack-queue',
        relation: { tr: 'BFS Queue, DFS ise Stack veri yapısını kullanır', en: 'BFS relies on Queues while DFS relies on Stacks' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'BFS (Queue — Katman Katman)', en: 'BFS (Queue — Level Order)' },
      rightTitle: { tr: 'DFS (Stack — Derine Dal)', en: 'DFS (Stack — Backtracking)' },
      rows: [
        {
          aspect: { tr: 'Veri Yapısı', en: 'Data Structure' },
          left: { tr: 'FIFO Queue (Kuyruk)', en: 'FIFO Queue' },
          right: { tr: 'LIFO Stack / Özyineleme', en: 'LIFO Stack / Recursion' },
        },
        {
          aspect: { tr: 'En Kısa Yol (Ağırlıksız)', en: 'Shortest Path (Unweighted)' },
          left: { tr: 'Evet, ilk bulduğu en kısadır', en: 'Yes, guaranteed minimum hops' },
          right: { tr: 'Hayır, uzun yoldan ulaşabilir', en: 'No, may hit target via detour' },
        },
        {
          aspect: { tr: 'İdeal Görev', en: 'Best For' },
          left: { tr: 'En az aktarma, yakın komşular', en: 'Minimum hops, peer discovery' },
          right: { tr: 'Labirent, döngü bulma, topolojik sıra', en: 'Cycle detection, topological sort' },
        },
      ],
    },
  },
  {
    id: 'shortest-path',
    parentId: 'graph-theory',
    pillarId: 'theory',
    depth: 3,
    title: {
      tr: 'En Kısa Yol (Dijkstra & A* Algoritması)',
      en: 'Shortest Path (Dijkstra & A*)',
    },
    shortSummary: {
      tr: 'Yol süreleri veya maliyetleri farklı olduğunda en ucuz rotayı bulan navigasyon algoritmaları.',
      en: 'Finding the cheapest weighted route using Dijkstra’s algorithm and A* heuristics.',
    },
    tags: ['dijkstra', 'a*', 'shortest path', 'navigation', 'priority queue', 'heuristic'],
    intuition: {
      explanation: {
        tr: 'Bazı yollar kısadır ama çok trafiklidir! **Dijkstra**, her kavşakta "şu ana kadar toplam süresi en az olan yolu" seçerek ilerler. **A* (A-Star)** ise buna bir pusula ekler: "Hedef kuzeydoğuda, o zaman güneydeki sokakları boşuna tarama!" diyerek çok daha hızlı varır.',
        en: 'Fewer roads isn’t always faster if traffic is jammed! **Dijkstra** always expands the cheapest path discovered so far. **A*** adds a compass heuristic ("target is northeast, prioritize routes heading northeast") to reach the goal dramatically faster.',
      },
      analogy: {
        title: { tr: 'Körlemesine Su Yayılması vs Pusulalı Yürüyüş', en: 'Flooding Water vs Guided Compass' },
        story: {
          tr: 'Dijkstra suyu her yöne eşit hızda yayar; hedefe değdiği an durur. A* ise hedefe doğru yokuş aşağı akan bir dere gibidir—ters yöne gereksiz su akıtmaz.',
          en: 'Dijkstra pours water evenly in all directions until it touches the goal. A* aims a focused stream toward the destination using estimated distance.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Dijkstra Min-Heap (Priority Queue) ile `O((V+E) log V)` hızında çalışır ancak **negatif kenar ağırlıklarını** desteklemez (orada Bellman-Ford gerekir). A*, `f(n) = g(n) + h(n)` formülünde kabul edilebilir (admissible — asla abartmayan) bir `h(n)` tahmin fonksiyonu kullandığında en kısa yolu garanti eder.',
        en: 'Dijkstra with a Binary Min-Heap runs in `O((V+E) log V)` for non-negative weights (negative edges need Bellman-Ford). A* uses `f(n) = g(n) + h(n)` and stays optimal whenever heuristic `h(n)` never overestimates.',
      },
      complexityOrMetrics: {
        tr: 'Dijkstra (Min-Heap): O((V + E) log V)',
        en: 'Dijkstra (Min-Heap): O((V + E) log V)',
      },
      tradeoffs: {
        tr: 'A* tek bir hedefe giderken Dijkstra’dan kat kat az düğüm gezer; ancak 1 noktadan tüm diğer şehirlere mesafe tablosu çıkaracaksan Dijkstra gerekir.',
        en: 'A* slashes explored nodes for point-to-point routes; Dijkstra wins when computing distances to all reachable nodes.',
      },
      pitfall: {
        tr: 'A* tahmin fonksiyonu `h(n)` gerçek kalan mesafeden büyük tahmin yaparsa (non-admissible) algoritma hızlı biter ama **en kısa olmayan** yanlış bir rota döner!',
        en: 'An overestimating heuristic (`h(n) > true cost`) makes A* fast but silently returns suboptimal paths.',
      },
    },
    examples: [
      {
        name: 'OSPF Internet Routing',
        category: 'Networking',
        usage: {
          tr: 'Ağ yönlendiricileri paketlerin geçeceği en düşük gecikmeli omurgayı Dijkstra (SPF) ile seçer.',
          en: 'Core routers compute lowest-cost network paths using Dijkstra’s Shortest Path First.',
        },
      },
      {
        name: 'Game AI Pathfinding',
        category: 'Game Engines',
        usage: {
          tr: 'Oyun karakterleri haritadaki engellerin etrafından A* kullanarak yürür.',
          en: 'NPCs navigate obstacle grids cleanly in real time using A*.',
        },
      },
    ],
    prerequisites: ['bfs-dfs', 'trees-heaps'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'Dijkstra sıradaki en yakın düğümü Min-Heap ile seçer', en: 'Dijkstra extracts the next minimum-cost node from a Min-Heap' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'pq', label: { tr: 'Min-Heap (En ucuz yol)', en: 'Min-Heap (Lowest Cost)' } },
        { id: 'relax', label: { tr: 'Komşuları Güncelle (Relax)', en: 'Relax Neighbors' } },
        { id: 'goal', label: { tr: 'Hedefe Ulaşıldı', en: 'Target Reached' } },
      ],
      edges: [
        { id: 'sp1', from: 'pq', to: 'relax' },
        { id: 'sp2', from: 'relax', to: 'pq', label: { tr: 'daha kısa yol varsa ekle', en: 'push improved cost' } },
        { id: 'sp3', from: 'pq', to: 'goal' },
      ],
      steps: [
        {
          label: { tr: '1. En Ucuz Adayı Çek', en: '1. Pop Minimum Node' },
          description: { tr: 'Priority Queue başlangıçtan maliyeti en düşük düğümü verir (A* ise +tahmin ekler).', en: 'Pop the node with minimum accumulated cost (+ heuristic in A*).' },
          activeNodeIds: ['pq'],
        },
        {
          label: { tr: '2. Kenarları Gevşet (Relax)', en: '2. Relax Edges' },
          description: { tr: 'Bu düğüm üzerinden komşuya gitmek eskisinden ucuzsa yeni mesafe güncellenir.', en: 'If passing through this node beats a neighbor’s previous cost, update it.' },
          activeNodeIds: ['relax'],
          activeEdgeIds: ['sp1', 'sp2'],
        },
        {
          label: { tr: '3. Hedef Garanti', en: '3. Optimal Target' },
          description: { tr: 'Hedef düğüm kuyruktan çekildiği an en kısa rota matematiksel olarak kesindir.', en: 'Once the goal pops from the heap, the shortest path is guaranteed.' },
          activeNodeIds: ['goal'],
          activeEdgeIds: ['sp3'],
        },
      ],
    },
  },
  {
    id: 'regex-fsm',
    parentId: 'automata',
    pillarId: 'theory',
    depth: 3,
    title: {
      tr: 'Düzenli İfadeler (Regex & NFA/DFA)',
      en: 'Regular Expressions (Regex & NFA/DFA)',
    },
    shortSummary: {
      tr: 'E-posta, telefon veya log satırlarındaki metin kalıplarını otomata motorlarıyla saniyede tarama.',
      en: 'Pattern-matching strings at speed using NFA and DFA state machine engines.',
    },
    tags: ['regex', 'nfa', 'dfa', 'redos', 'pattern matching', 'parsing'],
    intuition: {
      explanation: {
        tr: '`^[a-z0-9]+@` gibi gizemli görünen bir **Regex** aslında metni karakter karakter okuyup doğru kalıba uyuyor mu diye kontrol eden minik bir **Durum Makinesidir (FSM)**.',
        en: 'Cryptic patterns like `^[a-z0-9]+@` compile behind the scenes into a tiny **Finite State Machine** that consumes characters one by one to accept or reject strings.',
      },
      analogy: {
        title: { tr: 'Havalimanı Pasaport Kontrol Hattı', en: 'Checkpoint Gate Sequence' },
        story: {
          tr: 'Önce "en az 1 harf", sonra "`@` işareti", sonra "nokta ve uzantı" kapısından geçersin; herhangi bir kapı kuralı bozulursa giriş reddedilir.',
          en: 'First pass the "letters" gate, then "`@`", then "domain dot"—fail any gate and the match rejects immediately.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Regex motorları ikiye ayrılır: **DFA** (RE2, Rust `regex`) geri izleme yapmaz ve her zaman `O(n)` doğrusal sürede biter; **Backtracking NFA** (JS, Python `re`, PCRE) lookahead gibi ekstra özellikler sunar ama kötü yazılmış iç içe tekrarlarda (`(a+)+`) üstel `O(2ⁿ)` zaman harcar.',
        en: 'Engines split into **DFA** (RE2, Rust `regex`—guaranteed `O(n)` linear scan) vs **Backtracking NFA** (JS, Python—supports backreferences, yet risks exponential `O(2ⁿ)` catastrophic backtracking).',
      },
      tradeoffs: {
        tr: 'Backtracking motorları zengin ifade gücü verir ama **ReDoS** (Regex DoS) güvenlik açığına kapı açar.',
        en: 'Backtracking engines give lookarounds/backreferences at the cost of **ReDoS** vulnerability.',
      },
      pitfall: {
        tr: 'Kullanıcıdan gelen uzun metni iç içe `([a-zA-Z]+)*` gibi bir Regex ile doğrulamak, tek bir zararlı istekle sunucunun tek thread’ini %100 CPU’da kilitleyebilir (**ReDoS**)!',
        en: 'Validating untrusted input with nested quantifiers like `(a+)+` allows a 30-char payload to freeze a Node/Python server via **ReDoS**.',
      },
    },
    examples: [
      {
        name: 'Google RE2 / Rust regex',
        category: 'Safe Engines',
        usage: {
          tr: 'Log filtreleme ve WAF güvenlik kurallarında ReDoS’a karşı O(n) DFA garantisi verir.',
          en: 'Guarantees linear-time matching in log pipelines and cloud WAFs.',
        },
      },
      {
        name: 'grep / ripgrep',
        category: 'CLI Search',
        usage: {
          tr: 'Milyonlarca satır kodda SIMD + DFA otomata ile milisaniyede arama yapar.',
          en: 'Searches gigabytes of source code in milliseconds combining SIMD and DFA.',
        },
      },
    ],
    prerequisites: ['automata'],
    crossLinks: [
      {
        targetId: 'ast-bytecode-jit',
        relation: { tr: 'Derleyici lexer’ı kaynak kodu regex kurallarıyla token’lara böler', en: 'Compiler lexers tokenize source using regex automata' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'DFA Motoru (RE2 / Rust)', en: 'DFA Engine (RE2 / Rust)' },
      rightTitle: { tr: 'Backtracking NFA (JS / Python)', en: 'Backtracking NFA (JS / Python)' },
      rows: [
        {
          aspect: { tr: 'En Kötü Süre', en: 'Worst-Case Time' },
          left: { tr: 'Her zaman O(n) doğrusal', en: 'Always O(n) linear' },
          right: { tr: 'O(2ⁿ) — ReDoS riski!', en: 'O(2ⁿ) — ReDoS risk!' },
        },
        {
          aspect: { tr: 'Geri Referans (Backref)', en: 'Backreferences' },
          left: { tr: 'Desteklemez (saf düzenli dil)', en: 'No (pure regular languages)' },
          right: { tr: 'Destekler (`\\1`, lookbehind)', en: 'Supported (`\\1`, lookbehind)' },
        },
      ],
    },
  },
  {
    id: 'turing-halting',
    parentId: 'computability',
    pillarId: 'theory',
    depth: 3,
    title: {
      tr: 'Turing Makinesi & Durma Problemi (Halting Problem)',
      en: 'Turing Machines & The Halting Problem',
    },
    shortSummary: {
      tr: 'Evrensel bilgisayar fikrinin doğuşu ve "her programın donup donmayacağını çözen kodun" imkansızlığı.',
      en: 'The mathematical blueprint of general computers and why a universal bug-finder is impossible.',
    },
    tags: ['turing machine', 'halting problem', 'undecidable', 'church-turing', 'alan turing'],
    intuition: {
      explanation: {
        tr: 'Alan Turing 1936’da şunu sordu: "Sonsuz uzunlukta bir kâğıt şerit, bir okuma/yazma kafası ve basit kurallar listesiyle dünyadaki her hesap yapılabilir mi?" Cevap **Evet!** Bugünkü en güçlü süper bilgisayar bile teorik olarak bu basit makinenin yapabildiklerinden fazlasını yapamaz. Ama şaşırtıcı sınır şu: **Başka bir programın sonsuz döngüye girip girmeyeceğini her zaman kesin bilen bir program yazmak imkansızdır!**',
        en: 'In 1936 Alan Turing showed that a simple tape, read/write head, and state table can compute anything any modern supercomputer can. Yet he proved a shocking limit: **no algorithm can ever decide for every arbitrary program whether it loops forever or halts.**',
      },
      analogy: {
        title: { tr: 'Yalancı Paradoksu ("Bu cümle yanlıştır")', en: 'The Liar Paradox in Code' },
        story: {
          tr: 'Eğer "her kodun durup durmadığını bilen" bir `DururMu(kod)` aracı olsaydı, içine "Eğer `DururMu(ben)` EVET derse sonsuz döngüye gir!" yazardık—araç kendi cevabıyla çelişkiye düşerdi!',
          en: 'If a universal `DoesItHalt(prog)` oracle existed, we could write a program that runs `DoesItHalt(itself)` and does the *opposite*—an instant logical contradiction!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir dilin **Turing-Complete** olması (Python, C++, JS, hatta PowerPoint animasyonları!) sonsuz şerit varsayımı altında her hesaplanabilir fonksiyonu çalıştırabileceği anlamına gelir. Halting Problem yüzünden statik kod analizörleri (ESLint, TypeScript) muhafazakâr yaklaşımlar kullanır: kesin çözemeyeceği yerlerde uyarı verir.',
        en: '**Turing-Completeness** means a language can simulate any Turing Machine. Because halting and exact runtime semantics are undecidable (Rice’s Theorem), static analyzers and type checkers rely on sound approximations rather than perfection.',
      },
      tradeoffs: {
        tr: 'Regex veya SQL (recursive CTE olmadan) kasten Turing-Complete değildir; çünkü programların mutlaka sonlanacağını garanti etmek bazen tam programlama gücünden daha değerlidir.',
        en: 'Deliberately non-Turing-complete languages (like pure Regex or eBPF verifier limits) guarantee termination and safety.',
      },
      pitfall: {
        tr: 'Akıllı sözleşmelerde (Ethereum EVM) veya eBPF kernel script’lerinde sonsuz döngü sunucuyu kilitler; bu yüzden Gas limiti veya sabit döngü sınırı konur.',
        en: 'Allowing arbitrary Turing-complete loops in kernel hooks or smart contracts risks infinite hangs—solved via eBPF verification or Gas limits.',
      },
    },
    examples: [
      {
        name: 'Linux eBPF Verifier',
        category: 'Kernel Safety',
        usage: {
          tr: 'Çekirdeğe yüklenen programın sonsuz döngüye girmeyeceğini statik olarak kanıtlayamazsa yüklemeyi reddeder.',
          en: 'Rejects kernel hooks unless it can statically prove bounded termination.',
        },
      },
      {
        name: 'TypeScript Type Checker',
        category: 'Developer Tools',
        usage: {
          tr: 'Tip sistemi Turing-Complete olsa da derleyici sonsuza dek takılmasın diye özyineleme derinlik limiti koyar.',
          en: 'Caps recursive type instantiation depth so type-checking always terminates.',
        },
      },
    ],
    prerequisites: ['computability'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: 'eBPF doğrulayıcısı Kernel güvenliği için sonlanma şartı arar', en: 'Linux eBPF enforces halting bounds inside the kernel' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'tape', label: { tr: 'Sonsuz Şerit (0 / 1)', en: 'Tape (0 / 1 Cells)' } },
        { id: 'head', label: { tr: 'Oku / Yaz Kafası', en: 'Read / Write Head' } },
        { id: 'table', label: { tr: 'Durum Tablosu', en: 'State Table' } },
      ],
      edges: [
        { id: 'tm1', from: 'tape', to: 'head', label: { tr: 'sembol oku', en: 'read symbol' } },
        { id: 'tm2', from: 'head', to: 'table', label: { tr: 'kural seç', en: 'lookup rule' } },
        { id: 'tm3', from: 'table', to: 'tape', label: { tr: 'yaz & kaydır (L/R)', en: 'write & move L/R' } },
      ],
      steps: [
        {
          label: { tr: '1. Hücreyi Oku', en: '1. Read Cell' },
          description: { tr: 'Kafa şerit üzerindeki mevcut sembolü okur.', en: 'Head reads the symbol at the current tape cell.' },
          activeNodeIds: ['tape', 'head'],
          activeEdgeIds: ['tm1'],
        },
        {
          label: { tr: '2. Kurala Bak', en: '2. Transition Rule' },
          description: { tr: 'Mevcut durum + okunan sembole göre ne yazılacağına ve sola mı sağa mı gidileceğine bakılır.', en: 'Transition table determines new symbol, next state, and Left/Right step.' },
          activeNodeIds: ['table'],
          activeEdgeIds: ['tm2'],
        },
        {
          label: { tr: '3. Yaz & İlerle', en: '3. Write & Move' },
          description: { tr: 'Yeni değer yazılır, kafa 1 adım kayar; `HALT` durumuna gelirse durur.', en: 'Writes symbol, moves 1 cell, and repeats until reaching `HALT`.' },
          activeNodeIds: ['tape'],
          activeEdgeIds: ['tm3'],
        },
      ],
    },
  },

  // ================= PROGRAMMING (6) =================
  {
    id: 'solid-patterns',
    parentId: 'paradigms',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'SOLID İlkeleri & Tasarım Desenleri (Design Patterns)',
      en: 'SOLID Principles & Design Patterns',
    },
    shortSummary: {
      tr: 'Kodu değişime açık ama bozulmaya kapalı tutan temiz modül kuralları ve tekrar eden çözüm kalıpları.',
      en: 'Reusable structural blueprints keeping code adaptable without fragile rewrites.',
    },
    tags: ['solid', 'design patterns', 'dependency injection', 'strategy', 'observer', 'clean code'],
    intuition: {
      explanation: {
        tr: '**SOLID** ve **Tasarım Desenleri**, yıllar boyu aynı duvarlara çarpan yazılımcıların çıkardığı pratik derslerdir: "Bir sınıfa 10 farklı iş yükleme (**Single Responsibility**); yeni ödeme yöntemi ekleyince eski ödeme kodunu değiştirme, yeni bir eklenti gibi tak (**Open/Closed & Strategy**)."',
        en: '**SOLID** and **Design Patterns** capture hard-won engineering wisdom: "Give each module one clear job (**Single Responsibility**); add new payment providers by plugging in an extension instead of rewriting core checkout code (**Open/Closed & Strategy**)."',
      },
      analogy: {
        title: { tr: 'Evrensel Priz Adaptörü (Dependency Inversion)', en: 'Wall Outlet Standard (Dependency Inversion)' },
        story: {
          tr: 'Lambayı duvardaki kablolara lehimlemezsin; priz arayüzüne (Interface) bağlarsın. Yarın lambayı söküp vantilatör taksan bile duvar tesisatına dokunmazsın!',
          en: 'You don’t solder a lamp directly into wall wiring—both obey a standard socket interface so swapping devices never breaks the wall.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'En pratik 3 desen: **Strategy** (değiştirilebilir algoritmalar, ör. kargo/vergi hesaplama), **Observer / Pub-Sub** (olay tabanlı tepki, React/DOM event’leri), **Factory / Dependency Injection** (testlerde gerçek DB yerine sahte mock bağlayabilme).',
        en: 'Highest-ROI patterns in daily engineering: **Strategy** (swappable policies), **Observer / Pub-Sub** (event listeners), and **Dependency Injection** (decoupling concrete DB/HTTP clients for easy unit testing).',
      },
      tradeoffs: {
        tr: 'Tek bir yerde kullanılacak basit bir fonksiyon için 4 interface ve `AbstractFactoryProvider` yazmak kodu geliştirmez, okunmaz hale getirir (**YAGNI**).',
        en: 'Adding 4 interfaces and `AbstractFactoryProvider` around a single-use helper creates needless boilerplate (**YAGNI**).',
      },
      pitfall: {
        tr: 'Her yere `Singleton` global nesne koymak, testlerin birbirini kirletmesine ve gizli bağımlılıklara yol açar.',
        en: 'Overusing global `Singleton` state leaks mutations across unit tests and hides coupling.',
      },
    },
    examples: [
      {
        name: 'Passport.js / Auth Strategies',
        category: 'Strategy Pattern',
        usage: {
          tr: 'Google, GitHub ve e-posta girişlerini aynı arayüz altında tak-çıkar stratejiler olarak çalıştırır.',
          en: 'Plugs Google, GitHub, and local password auth behind one uniform Strategy interface.',
        },
      },
      {
        name: 'DOM Events & RxJS',
        category: 'Observer Pattern',
        usage: {
          tr: 'Bir olay yayınlandığında abone olan tüm bileşenleri gevşek bağlı şekilde tetikler.',
          en: 'Notifies subscribed listeners asynchronously without tight coupling.',
        },
      },
    ],
    prerequisites: ['paradigms'],
    crossLinks: [
      {
        targetId: 'software-architecture',
        relation: { tr: 'Düşük bağlılık test edilebilir mimarinin temelidir', en: 'Dependency Inversion enables modular testable architecture' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'svc', label: { tr: 'Ödeme Servisi', en: 'Checkout Service' } },
        { id: 'iface', label: { tr: 'IPaymentGateway (Arayüz)', en: 'IPaymentGateway (Contract)' } },
        { id: 'stripe', label: { tr: 'Stripe / İyzico', en: 'Stripe / Adyen' } },
        { id: 'mock', label: { tr: 'Test Mock’u', en: 'In-Memory Test Mock' } },
      ],
      edges: [
        { id: 'so1', from: 'svc', to: 'iface' },
        { id: 'so2', from: 'iface', to: 'stripe', label: { tr: 'prod', en: 'prod' } },
        { id: 'so3', from: 'iface', to: 'mock', label: { tr: 'test', en: 'test' } },
      ],
      steps: [
        {
          label: { tr: '1. Soyuta Dayan', en: '1. Depend on Contract' },
          description: { tr: 'Checkout servisi doğrudan Stripe’ı değil, sadece `pay()` sözleşmesini tanır.', en: 'Checkout depends only on `IPaymentGateway`, never a concrete vendor.' },
          activeNodeIds: ['svc', 'iface'],
          activeEdgeIds: ['so1'],
        },
        {
          label: { tr: '2. Canlıda Gerçek Sağlayıcı', en: '2. Plug Real Vendor' },
          description: { tr: 'Canlı ortamda Stripe veya İyzico enjekte edilir; servis kodu değişmez.', en: 'Production injects Stripe/Adyen without touching checkout code.' },
          activeNodeIds: ['stripe'],
          activeEdgeIds: ['so2'],
        },
        {
          label: { tr: '3. Testte Sıfır Maliyet', en: '3. Swap Mock in Tests' },
          description: { tr: 'Birim testlerde kredi kartı çekmeden anında Test Mock’u bağlanır.', en: 'Unit tests swap in a fast in-memory mock with zero network calls.' },
          activeNodeIds: ['mock'],
          activeEdgeIds: ['so3'],
        },
      ],
    },
  },
  {
    id: 'garbage-collection',
    parentId: 'memory-management',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'Çöp Toplama Algoritmaları (Mark & Sweep, Generational GC)',
      en: 'Garbage Collection (Mark-Sweep & Generational GC)',
    },
    shortSummary: {
      tr: 'Java, Go, Python ve JS’in kullanılmayan Heap nesnelerini otomatik nasıl bulup temizlediği.',
      en: 'How runtimes like JVM, V8, and Go automatically find and reclaim unreachable Heap objects.',
    },
    tags: ['gc', 'garbage collection', 'mark and sweep', 'reference counting', 'v8', 'jvm', 'go'],
    intuition: {
      explanation: {
        tr: 'Programın oluşturduğu nesneleri tek tek elle silmezsen bir temizlik görevlisi devreye girer: **Mark-and-Sweep**. Önce masadaki aktif köklerden (Stack değişkenleri) başlayıp dokunabildiği her nesneyi "Canlı!" diye işaretler (**Mark**); sonra işaretlenmeyen tüm sahipsiz nesneleri çöpe atar (**Sweep**).',
        en: 'When you don’t manually `free()` objects, a collector runs **Mark-and-Sweep**: starting from active Stack roots, it walks every pointer to **Mark** reachable objects alive, then **Sweeps** away everything unmarked.',
      },
      analogy: {
        title: { tr: 'Masadaki İplerle Bağlı Eşyalar', en: 'Strings Tied to Your Desk' },
        story: {
          tr: 'Odanın ortasında duran iplerin ucu elindeyse o eşya hâlâ kullanılıyor demektir. İpi kopmuş, köşede unutulmuş her kutu gece temizlikçi (GC) tarafından toplanır.',
          en: 'Any box still connected by a string back to your desk stays; any disconnected pile in the corner gets cleared out during cleanup.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Reference Counting** (Python CPython, Swift ARC) anlık temizler ama **döngüsel referanslarda** (A <-> B birbirini tutuyor) sızıntı yapar; bu yüzden ek döngü dedektörü gerekir. **Generational GC** (V8, JVM) ise "nesnelerin %90’ı gençken ölür" gözlemiyle Young Generation’ı çok sık ve hızlı temizler.',
        en: '**Reference Counting** (Swift ARC, Python) frees immediately yet leaks cycles (`A <-> B`) without cycle detection. **Generational Tracing GC** (JVM, V8) exploits the weak generational hypothesis—most objects die young—scanning small nursery spaces cheaply.',
      },
      tradeoffs: {
        tr: 'Düşük duraksamalı modern GC’ler (Go, ZGC) işin çoğunu uygulama thread’leriyle eşzamanlı yapar ama %15-30 ekstra CPU ve bellek payı ister.',
        en: 'Concurrent low-pause collectors (Go, JVM ZGC) keep pauses under 1 ms at the cost of extra background CPU and RAM headroom.',
      },
      pitfall: {
        tr: 'Sadece referansını koparmayı unuttuğun global bir `Map` veya önbellek, GC’nin "bu hâlâ erişilebilir!" sanıp belleği asla boşaltmamasına yol açar.',
        en: 'Leaving stale entries in a global cache keeps them reachable from GC roots—causing memory leaks even with a Garbage Collector.',
      },
    },
    examples: [
      {
        name: 'V8 Orinoco / JVM G1 & ZGC',
        category: 'Managed Runtimes',
        usage: {
          tr: 'Milisaniye altı duraksamalarla sunucu ve tarayıcı uygulamalarını akıcı tutar.',
          en: 'Keeps GC pauses sub-millisecond in large Node.js and Java services.',
        },
      },
      {
        name: 'Swift ARC (Automatic Reference Counting)',
        category: 'Mobile Runtimes',
        usage: {
          tr: 'iOS uygulamalarında tracing GC duraksaması olmasın diye derleme anında retain/release ekler (`weak` referansla döngü kırılır).',
          en: 'Inserts compile-time retain/release calls on iOS; uses `weak` refs to break cycles.',
        },
      },
    ],
    prerequisites: ['memory-management', 'bfs-dfs'],
    crossLinks: [
      {
        targetId: 'bfs-dfs',
        relation: { tr: 'Tracing GC canlı nesneleri bulmak için graf taraması (DFS/BFS) yapar', en: 'Tracing GC traverses object graphs via reachability search' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Reference Counting (Swift / Python)', en: 'Reference Counting (ARC / Python)' },
      rightTitle: { tr: 'Tracing Mark-Sweep (JS / Java / Go)', en: 'Tracing Mark-Sweep (V8 / JVM / Go)' },
      rows: [
        {
          aspect: { tr: 'Temizlik Zamanı', en: 'When Freed' },
          left: { tr: 'Sayaç 0 olduğu an (deterministik)', en: 'Immediately at count == 0' },
          right: { tr: 'Periyodik GC döngülerinde toplu', en: 'Periodically in GC cycles' },
        },
        {
          aspect: { tr: 'Döngüsel Referans', en: 'Cycles (`A <-> B`)' },
          left: { tr: '`weak` yoksa sızıntı yapar', en: 'Leaks unless broken with `weak`' },
          right: { tr: 'Kökten erişilemiyorsa otomatik temizler', en: 'Collected automatically if unreachable' },
        },
      ],
    },
  },
  {
    id: 'rust-ownership',
    parentId: 'memory-management',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'Sahiplik & Ödünç Alma (Rust Ownership & Lifetimes)',
      en: 'Ownership & Borrowing (Zero-Cost Safety)',
    },
    shortSummary: {
      tr: 'Ne manuel `free()` hatası ne de Garbage Collector duraksaması: belleği derleme anında kurallarla yönetme.',
      en: 'Achieving memory safety at compile time without manual `free()` bugs or a Garbage Collector.',
    },
    tags: ['rust', 'ownership', 'borrow checker', 'lifetime', 'raii', 'memory safety'],
    intuition: {
      explanation: {
        tr: 'C++ hız verir ama yanlışlıkla aynı belleği iki kez silip (Double Free) sistemi çökertebilirsin; Java güvenlidir ama GC gerektirir. **Rust** üçüncü bir yol buldu: "Her verinin tek bir **Sahibi (Owner)** vardır; sahip kapsam dışına çıktığı saniye bellek otomatik silinir. Veriyi başkasına göstereceksen ya sınırsız **Salt Okunur Ödünç (`&T`)** verirsin ya da tek bir **Değiştirilebilir Ödünç (`&mut T`)**!"',
        en: 'C++ is fast yet risks Use-After-Free bugs; Java is safe yet needs a GC. **Rust** enforces three compile-time rules: every value has one **Owner** (auto-freed when scope ends), and you can lend either many **shared readers (`&T`)** OR one **exclusive writer (`&mut T`)**—never both at once!',
      },
      analogy: {
        title: { tr: 'Kütüphane Kitabı Kuralı', en: 'Library Book Checkout Rules' },
        story: {
          tr: 'Bir kitabı 10 öğrenci aynı anda **okuyabilir** (`&T`). Ama biri kitaba kalemle not yazacaksa (**`&mut T`**), kimse okurken sayfa değişmesin diye kitabı sadece tek kişiye ödünç veririz!',
          en: 'Ten readers can inspect a book simultaneously (`&T`). If someone wants to edit the pages (`&mut T`), they must hold exclusive access so readers never see torn pages!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'RAII (Resource Acquisition Is Initialization) + Move Semantics + **Borrow Checker** kuralları, Null Pointer ve Data Race hatalarının neredeyse tamamını çalışma anına bile çıkmadan derleyicide yakalar.',
        en: 'RAII + Move Semantics + the **Borrow Checker** eliminate use-after-free, dangling pointers, and data races statically before a binary ever runs.',
      },
      tradeoffs: {
        tr: 'Çalışma anında sıfır GC maliyeti ve C hızı verir; ancak döngülü graf yapıları yazmak veya ilk aylarda Borrow Checker ile anlaşmak geliştirme süresini uzatabilir.',
        en: 'Zero runtime GC cost and predictable latency, traded against a steeper learning curve and extra design effort for cyclic graphs.',
      },
      pitfall: {
        tr: 'Her hatada Borrow Checker’ı susturmak için refleks olarak `.clone()` basmak çalışır ama Rust’ın sıfır-kopya performans avantajını elden bırakır.',
        en: 'Sprinkling `.clone()` everywhere to appease the borrow checker compiles cleanly yet throws away zero-copy performance.',
      },
    },
    examples: [
      {
        name: 'Linux Kernel Rust Modules / Cloudflare Pingora',
        category: 'Systems & Infrastructure',
        usage: {
          tr: 'Bellek güvenliği açıklarının %70’ini oluşturan C/C++ bellek hatalarını ortadan kaldırmak için kullanılır.',
          en: 'Replaces legacy C/C++ network proxies and kernel drivers to eliminate memory corruption CVEs.',
        },
      },
      {
        name: 'Ruff / uv / SWC',
        category: 'Developer Tooling',
        usage: {
          tr: 'Python ve JS geliştirici araçlarını Rust ile yazarak 10-100x hız artışı sağlar.',
          en: 'Rewrites Python/JS linters and bundlers in Rust for 10–100x speedups.',
        },
      },
    ],
    prerequisites: ['memory-management'],
    crossLinks: [
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: 'Tek yazar (`&mut T`) kuralı Data Race’i derleme anında engeller', en: 'Exclusive mutable borrowing prevents data races at compile time' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'C / C++ (Manuel / RAII)', en: 'C / C++ (Manual)' },
      rightTitle: { tr: 'Rust (Ownership + Borrow Checker)', en: 'Rust (Compile-Time Ownership)' },
      rows: [
        {
          aspect: { tr: 'Çalışma Anı Maliyeti', en: 'Runtime Cost' },
          left: { tr: 'Sıfır (GC yok)', en: 'Zero (no GC)' },
          right: { tr: 'Sıfır (GC yok)', en: 'Zero (no GC)' },
        },
        {
          aspect: { tr: 'Use-After-Free / Data Race', en: 'Memory Safety' },
          left: { tr: 'Geliştirici dikkati gerekir (UB riski)', en: 'Developer responsibility (UB risk)' },
          right: { tr: 'Derleyici tarafından yasaklanır', en: 'Rejected by compiler before running' },
        },
      ],
    },
  },
  {
    id: 'ast-bytecode-jit',
    parentId: 'compilers',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'AST, Bytecode & JIT Derleme',
      en: 'AST, Bytecode & JIT Compilation',
    },
    shortSummary: {
      tr: 'Kaynak kodun ağaca (AST) dönüşmesi ve JVM / V8 gibi motorların sıcak kodu çalışırken makine koduna çevirmesi.',
      en: 'Parsing source into an Abstract Syntax Tree and compiling hot bytecode live via JIT.',
    },
    tags: ['ast', 'bytecode', 'jit', 'v8', 'jvm', 'wasm', 'parser'],
    intuition: {
      explanation: {
        tr: '`2 + 3 * 4` yazdığında bilgisayar soldan sağa düz metin okumaz; çarpmanın öncelikli olduğunu gösteren bir **Sözdizimi Ağacı (AST)** kurar. JavaScript (V8) ve Java (JVM) ise önce hızlıca **Bytecode** çalıştırır; aynı döngünün 10.000 kez tekrarlandığını görünce (**Hot Path**) o kısmı anında saf makine koduna çevirir (**JIT — Tam Zamanında Derleme**).',
        en: 'For `2 + 3 * 4`, computers build a tree (**AST**) showing multiplication binds tighter than addition. Modern engines (V8, JVM) start running compact **Bytecode** fast, spot hot loops running thousands of times, and **JIT-compile** just those hot paths into native CPU instructions.',
      },
      analogy: {
        title: { tr: 'Sık Gidilen Yolu Asfaltlamak', en: 'Paving the Most-Walked Path' },
        story: {
          tr: 'Tüm şehri tek günde asfaltlamak (AOT) yerine önce patika yollarda (Bytecode) yürürsün; hangi yoldan günde 1000 kişi geçiyorsa hemen o yolu otobana (JIT makine kodu) çevirirsin!',
          en: 'Instead of paving every trail on day one, start walking dirt paths (bytecode) and pave only the busy commuter highways (JIT) as traffic reveals them!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'V8’de Ignition yorumlayıcısı bytecode üretir; TurboFan/Maglev çalışma anı tiplerini (Inline Caching) gözlemleyip spekülatif makine kodu üretir. Tip beklenmedik biçimde değişirse "Deoptimization" ile bytecode’a geri düşer.',
        en: 'V8 runs Ignition bytecode while profiling types via Inline Caches, then Maglev/TurboFan JIT-compiles hot functions speculatively—deoptimizing back to bytecode if types mutate unexpectedly.',
      },
      tradeoffs: {
        tr: 'JIT çalışma anı profil bilgisiyle C++’a yakın hız yakalar ama ısınma süresi ve ekstra RAM harcar; CLI araçları ve Serverless fonksiyonlar bu yüzden genelde AOT (Go/Rust) tercih eder.',
        en: 'JIT shines in long-running servers/browsers after warm-up; short-lived CLIs and lambdas favor AOT binaries (Go/Rust).',
      },
      pitfall: {
        tr: 'JS’te aynı nesneye çalışma anında farklı şekillerde (farklı property sırası veya tipi) alan eklemek Hidden Class’ı bozup JIT optimizasyonunu devre dışı bırakır.',
        en: 'Mutating object shapes dynamically in JS defeats V8 Hidden Classes and triggers JIT deoptimizations.',
      },
    },
    examples: [
      {
        name: 'V8 (Chrome / Node.js)',
        category: 'JS Engine',
        usage: {
          tr: 'Ignition + TurboFan katmanlı JIT ile dinamik JavaScript’i yüksek hızda koşturur.',
          en: 'Tiers from Ignition bytecode up to TurboFan optimized machine code.',
        },
      },
      {
        name: 'Babel / TypeScript / ESLint',
        category: 'AST Tooling',
        usage: {
          tr: 'Kod biçimlendirme, lint kuralları ve JSX dönüşümlerinin tamamı AST üzerinde ağaç gezintisiyle yapılır.',
          en: 'Lints, formats, and transpiles JSX/TS by walking and transforming the AST.',
        },
      },
    ],
    prerequisites: ['compilers', 'trees-heaps'],
    crossLinks: [
      {
        targetId: 'regex-fsm',
        relation: { tr: 'Lexer token’ları ayırıp Parser’a AST kurdurur', en: 'Regex lexers feed token streams to the AST parser' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'ast', label: { tr: 'AST Ağacı', en: 'AST Tree' } },
        { id: 'bc', label: { tr: 'Bytecode Yorumlayıcı', en: 'Bytecode Interpreter' } },
        { id: 'prof', label: { tr: 'Hot Path Profili', en: 'Hot Path Profiler' } },
        { id: 'jit', label: { tr: 'JIT Makine Kodu', en: 'JIT Machine Code' } },
      ],
      edges: [
        { id: 'j1', from: 'ast', to: 'bc' },
        { id: 'j2', from: 'bc', to: 'prof' },
        { id: 'j3', from: 'prof', to: 'jit', label: { tr: 'sık çağrılırsa', en: 'if hot' } },
      ],
      steps: [
        {
          label: { tr: '1. Hızlı Başlangıç', en: '1. Fast Startup' },
          description: { tr: 'AST hızlıca Bytecode’a döner ve kod beklemeden çalışmaya başlar.', en: 'AST compiles quickly to Bytecode so execution begins immediately.' },
          activeNodeIds: ['ast', 'bc'],
          activeEdgeIds: ['j1'],
        },
        {
          label: { tr: '2. Sıcak Nokta Tespiti', en: '2. Profile Hot Loops' },
          description: { tr: 'Motor hangi fonksiyonların binlerce kez döndüğünü ve hangi tipleri aldığını izler.', en: 'Profiler records loop counts and observed variable types.' },
          activeNodeIds: ['prof'],
          activeEdgeIds: ['j2'],
        },
        {
          label: { tr: '3. Native Hız', en: '3. Native Machine Code' },
          description: { tr: 'Sıcak fonksiyon doğrudan CPU’nun yerel makine koduna derlenir.', en: 'Hot functions compile into native CPU code for peak speed.' },
          activeNodeIds: ['jit'],
          activeEdgeIds: ['j3'],
        },
      ],
    },
  },
  {
    id: 'git-internals',
    parentId: 'git-vcs',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'Git İç Yapısı: Merge vs Rebase & Commit DAG',
      en: 'Git Internals: Merge vs Rebase & DAG',
    },
    shortSummary: {
      tr: 'Git dallarının sadece birer pointer olması ve Merge ile Rebase arasındaki kritik tarihçe farkı.',
      en: 'How Git branches are lightweight pointers and how Merge vs Rebase reshape the commit DAG.',
    },
    tags: ['git', 'merge', 'rebase', 'head', 'dag', 'cherry-pick', 'commit'],
    intuition: {
      explanation: {
        tr: 'Bir dal (branch) açtığında Git tüm dosyalarını kopyalamaz! `main` veya `feature` dediğimiz şey sadece tek bir commit’in kimliğine işaret eden 41 baytlık bir yapışkan nottur (`HEAD` ise şu an hangi notun üstünde durduğunu gösterir). **Merge** iki yolu yeni bir birleştirme düğümüyle bağlar; **Rebase** ise senin yaptığın commit’leri söküp `main`’in en ucuna yeniden yazar.',
        en: 'Creating a branch does NOT copy your folder—a branch is just a 41-byte sticky note pointing to one commit (`HEAD` points to your active branch). **Merge** ties two branches together with a new merge commit; **Rebase** replays your commits cleanly onto the tip of `main`.',
      },
      analogy: {
        title: { tr: 'İki Şeritli Yol Kavşağı vs Şeridi İleri Taşımak', en: 'Highway Merge vs Moving the Starting Line' },
        story: {
          tr: '**Merge** "Burada ayrıldık, burada buluştuk" diye haritaya kavşak çizer—gerçek tarihçeyi saklar. **Rebase** ise "Ben sanki çalışmaya bugünkü güncel main’den başlamışım gibi temiz çiz" der!',
          en: '**Merge** draws the real fork and junction on the map. **Rebase** rewrites history to look like you started fresh from today’s latest `main`!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Her commit üst ebeveyninin SHA hash’ini içerdiği için `Rebase` commit içerikleri aynı görünse bile **yeni commit hash’leri** üretir. Bu yüzden altın kural: **Başkalarının da çalıştığı ortak bir dalı asla Rebase etme!** (Kendi yerel feature dalında `rebase` harikadır).',
        en: 'Because commit hashes depend on parent hashes, `git rebase` creates **brand-new commit IDs**. Golden rule: never rebase shared public branches (e.g. `main`), only your private feature branches before merging.',
      },
      tradeoffs: {
        tr: 'Merge sıfır tarihçe bozma riski taşır; Rebase ise tertemiz düz bir çizgi üretip `git bisect` ve log okumayı kolaylaştırır.',
        en: 'Merge preserves exact collaboration history safely; Rebase gives a clean linear history ideal for `git bisect`.',
      },
      pitfall: {
        tr: 'Paylaşılan bir dalı rebase edip `git push --force` atmak ekip arkadaşlarının commit geçmişini çakıştırır (en azından `--force-with-lease` kullanılmalıdır).',
        en: 'Force-pushing a rebased shared branch breaks teammates’ local branches—never rebase shared history, or use `--force-with-lease` on private PRs.',
      },
    },
    examples: [
      {
        name: 'GitHub Squash & Merge',
        category: 'Team Workflow',
        usage: {
          tr: 'Dağınık 15 geliştirme commit’ini `main` dalına tek bir temiz özellik commit’i olarak ekler.',
          en: 'Collapses messy WIP commits into one clean feature commit on `main`.',
        },
      },
      {
        name: 'Git Reflog',
        category: 'Disaster Recovery',
        usage: {
          tr: 'Yanlışlıkla reset veya rebase ettiğin eski commit’lerin yerini 30+ gün boyunca kurtarır.',
          en: 'Tracks every local `HEAD` movement so botched rebases can always be recovered.',
        },
      },
    ],
    prerequisites: ['git-vcs'],
    crossLinks: [
      {
        targetId: 'cryptography',
        relation: { tr: 'Commit hash’leri içerik bütünlüğü için SHA-1/SHA-256 kullanır', en: 'Commit IDs are cryptographic content hashes' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'git-dag',
    },
  },
  {
    id: 'monolith-microservices',
    parentId: 'software-architecture',
    pillarId: 'programming',
    depth: 3,
    title: {
      tr: 'Modüler Monolit vs Mikroservisler',
      en: 'Modular Monolith vs Microservices',
    },
    shortSummary: {
      tr: 'Tek bir derli toplu uygulama mı, yoksa ağ üzerinden konuşan onlarca bağımsız servis mi?',
      en: 'Single deployable codebase vs independently deployed network services.',
    },
    tags: ['monolith', 'microservices', 'architecture', 'scaling', 'conway', 'modüler'],
    intuition: {
      explanation: {
        tr: 'Başlarken bütün kodu tek bir düzenli mutfakta (**Modüler Monolit**) pişirmek hızlıdır: her şey aynı bellektedir, fonksiyon çağırmak nanosaniye sürer. Yüzlerce yazılımcı aynı mutfağa sığmaz hale gelince farklı ekipleri bağımsız mutfaklara (**Mikroservisler**) ayırırsın—ama artık yemeklerin binalar arası kuryeyle (ağ çağrısı) gitmesi gerekir!',
        en: 'Cooking everything inside one well-organized kitchen (**Modular Monolith**) is fast and simple: function calls happen in memory in nanoseconds. Once hundreds of chefs collide in one kitchen, splitting into separate kitchens (**Microservices**) lets teams deploy independently—at the price of courier trips (network calls) between buildings.',
      },
      analogy: {
        title: { tr: 'Tek Büyük Mağaza vs Ayrı Kargo Şubeleri', en: 'One Department Store vs Separate Warehouses' },
        story: {
          tr: '3 kişilik bir girişim için 12 ayrı mikroservis kurmak, 3 kişilik dükkân için 12 ayrı muhasebe ve kargo şirketi kurmaya benzer.',
          en: 'Building 12 microservices for a 4-person startup is like renting 12 separate warehouses before selling your first item.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Mikroservisler teknik ölçek kadar **Conway Yasası** (ekip bağımsızlığı) ve bağımsız deploy ihtiyacı içindir. Ancak tek makine ACID transaction’larını kaybettiğin için Saga deseni, dağıtık izleme (OpenTelemetry) ve ağ gecikmesi maliyetini üstlenirsin.',
        en: 'Microservices solve organizational/deployment independence (Conway’s Law) and heterogeneous scaling—not small-team code cleanliness. They introduce network latency, distributed tracing, and eventual consistency (Sagas).',
      },
      tradeoffs: {
        tr: 'Modüler Monolit: basit debug, tek DB transaction, sıfır ağ serileştirme maliyeti. Mikroservisler: bağımsız deploy/ölçekleme, izole arıza, ama yüksek DevOps ve ağ karmaşıklığı.',
        en: 'Modular Monolith: easy debugging, single ACID DB, zero network hop overhead. Microservices: independent scaling & deploys, high operational overhead.',
      },
      pitfall: {
        tr: 'Tüm servislerin yine aynı tek veritabanına bağlandığı "Dağıtık Monolit" kurmak—hem monolitin bağımlılık derdini hem mikroservislerin ağ yavaşlığını aynı anda yaşarsın!',
        en: 'Building a "Distributed Monolith" where microservices share one database—getting the worst of both worlds.',
      },
    },
    examples: [
      {
        name: 'Shopify (Modular Monolith)',
        category: 'E-Commerce Scale',
        usage: {
          tr: 'Dünyanın en büyük e-ticaret altyapılarından birini temiz modül sınırlarıyla devasa bir Modüler Monolit olarak yönetir.',
          en: 'Powers massive Black Friday scale inside a strictly boundary-enforced Modular Monolith.',
        },
      },
      {
        name: 'Netflix / Uber',
        category: 'Microservices',
        usage: {
          tr: 'Binlerce mühendisin birbirini beklemeden günde binlerce deploy atabilmesi için servis mimarisi kullanır.',
          en: 'Separates billing, streaming, and dispatch across hundreds of autonomous teams.',
        },
      },
    ],
    prerequisites: ['software-architecture', 'load-balancing-queues'],
    crossLinks: [
      {
        targetId: 'distributed-cap',
        relation: { tr: 'Mikroservisler arası iletişim dağıtık sistem kurallarına tabidir', en: 'Cross-service calls inherit distributed consistency challenges' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Modüler Monolit', en: 'Modular Monolith' },
      rightTitle: { tr: 'Mikroservisler', en: 'Microservices' },
      rows: [
        {
          aspect: { tr: 'Modüller Arası Çağrı', en: 'Module Calls' },
          left: { tr: 'Bellek içi fonksiyon (~nanosaniye)', en: 'In-process function (~ns)' },
          right: { tr: 'HTTP / gRPC / Queue (~milisaniye)', en: 'Network HTTP / gRPC (~ms)' },
        },
        {
          aspect: { tr: 'Veri Tutarlılığı', en: 'Consistency' },
          left: { tr: 'Tek ACID Transaction yeterli', en: 'Single ACID DB transaction' },
          right: { tr: 'Dağıtık Saga / Eventual Consistency', en: 'Distributed Sagas / Eventual' },
        },
        {
          aspect: { tr: 'Ne Zaman Tercih Edilmeli?', en: 'Best Fit' },
          left: { tr: 'Küçük/orta ekipler, yeni projeler (%90 durum)', en: 'Startups & most teams (90% of apps)' },
          right: { tr: 'Büyük organizasyonlar, ayrı ölçeklenen iş yükleri', en: 'Large multi-team orgs, isolated scaling needs' },
        },
      ],
    },
  },
];

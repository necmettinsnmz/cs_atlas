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
        tr: 'Günlük hayatta kararlarımızı neredeyse her zaman basit koşullara bağlarız: "Yağmur yağıyorsa VE şemsiyen yoksa ıslanırsın" ya da "Kapı kartla VEYA şifreyle açılır." Bilgisayarların içindeki milyarlarca karar da aslında dört temel mantık yapı taşından kuruludur: ikisinin birden doğru olmasını isteyen `AND`, en az birinin yettiği `OR`, durumu tersine çeviren `NOT` ve yalnızca tek birinin doğru olmasını şart koşan `XOR`.\n\nKurallar üst üste bindikçe insan zihni kolayca yanılır; özellikle "hem yönetici değil hem de hesabı pasif değil" gibi olumsuz ifadeleri tersine çevirmek sık sık mantık hatalarına yol açar. **Boolean Cebri** ve **Doğruluk Tabloları**, bu kuralları hatasız sadeleştirmenin ve her doğru-yanlış ihtimalini eksiksiz sınamanın sistemli yoludur.\n\nBu sadeleştirmeler sayesinde hem yazdığın koşul blokları okunaklı ve hatasız kalır hem de işlemci içindeki fiziksel devreler daha az enerji tüketerek aynı işi yapar.',
        en: 'Everyday decisions follow simple true-or-false logic: "If it is raining AND you forgot an umbrella, you get wet," or "The door opens with a badge OR a PIN." Inside a computer, billions of micro-decisions are built from four basic building blocks: `AND`, `OR`, `NOT`, and `XOR` (strictly one or the other, not both).\n\nOnce conditions pile up—especially when negating rules like "neither suspended nor unverified"—human intuition slips easily. **Boolean Algebra** and **Truth Tables** give you reliable rules to simplify tangled conditions and check every possible true/false combination without blind spots.\n\nApplying these rules makes conditional code cleaner and bug-free while allowing hardware designers to shrink physical circuits so chips run faster and cooler.',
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
        tr: '**De Morgan Yasaları ve Cebirsel Özdeşlikler (De Morgan’s Laws & Algebraic Identities):** İki elemanlı `{0, 1}` kümesi üzerinde çalışan Boolean cebrinde **De Morgan Yasaları** (`!(A && B) === !A || !B` ve `!(A || B) === !A && !B`), dağıtma ve soğurma (Absorption: `A || (A && B) === A`) özdeşlikleri karmaşık koşul ağaçlarını mantıksal olarak eşdeğer en kısa forma indirger. Bu dönüşümler, yetkilendirme korumalarındaki tersleme hatalarını önler.\n\n**Kısa Devre Değerlendirme ve Bit Düzeyi XOR Özellikleri (Short-Circuit Evaluation & Bitwise XOR):** Derleyiciler ve çalışma zamanları `&&` ile `||` operatörlerinde **Kısa Devre Değerlendirme (Short-Circuit Evaluation)** uygular: `user && user.isActive` ifadesinde `user` yanlışsa sağ taraf hiç değerlendirilmez. Bit düzeyinde ise `XOR` işlemi kendi kendisinin tersidir (`x ^ x = 0` ve `(x ^ y) ^ y = x`); bu cebirsel özellik RAID-5/6 disk paritesiyle kayıp blokları geri hesaplamada ve düşük seviyeli maskelemede kullanılır.\n\n**Sorgu İyileştiricileri ve Devre Sentezi (SQL Predicate Pruning & Logic Synthesis):** Veritabanı sorgu iyileştiricileri (Query Optimizer), `WHERE` koşullarını Boolean kurallarıyla yeniden yazarak çelişkili (`x > 5 AND x < 3`) veya gereksiz dalları diske dokunmadan eler. Donanım tasarım araçları ise Karnaugh Haritaları ve Quine-McCluskey algoritmalarıyla milyonlarca mantık kapısını minimize ederek silikon alanını ve güç tüketimini azaltır.',
        en: '**De Morgan’s Laws & Boolean Simplification Identities:** Operating over `{0, 1}`, Boolean algebra relies on **De Morgan’s Laws** (`!(A && B) === !A || !B`, `!(A || B) === !A && !B`), distribution, and absorption (`A || (A && B) === A`) to rewrite verbose condition trees into minimal equivalent predicates—eliminating negation bugs in access control guards.\n\n**Short-Circuit Evaluation & Bitwise XOR Properties:** Language runtimes evaluate `&&` and `||` using **Short-Circuit Evaluation**, skipping the right-hand operand once the left already fixes the result (e.g., guarding `user && user.isActive`). At the bit level, `XOR` acts as its own inverse (`x ^ x = 0`, `(x ^ y) ^ y = x`), enabling RAID-5/6 parity blocks to reconstruct failed drives and checksums to validate payloads cleanly.\n\n**SQL Predicate Pruning & Hardware Logic Synthesis:** Relational query optimizers apply Boolean identities to fold constants and prune contradictory `WHERE` branches before scanning any B-Tree index. In chip design, synthesis tools run Karnaugh-map and Quine-McCluskey minimization to strip redundant logic gates from millions of transistors.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çoklu yetkilendirme kontrolleri, SQL filtre sadeleştirme, bit bayrakları (Bitmask) ve RAID/parite bütünlük hesaplarında Boolean cebri ve doğruluk tablosu kullan.',
          en: 'Use Boolean identities and truth tables when simplifying multi-condition auth guards, SQL predicates, bitmask flags, or XOR parity checks.',
        },
        avoidWhen: {
          tr: '4+ koşulun iç içe girdiği iş kurallarında tek satırlık zekice ama okunmaz Boolean bilmeceleri yazma; bunun yerine açıklayıcı ara değişkenler veya erken dönüş (`early return`) kullan.',
          en: 'Avoid cramming four or more negated conditions into a clever one-liner; split them into named intermediate booleans or early-return guard clauses.',
        },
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
        tr: 'Bir haritada ya da bağlantılar ağında aradığın noktayı bulmanın birbirinden tamamen farklı iki stratejisi vardır. **BFS (Genişlik Öncelikli Arama)**, durgun suya atılan taşın oluşturduğu halkalar gibi yayılır: önce senden 1 adım ötedeki tüm komşuları, ardından 2 adım ötedekileri, sonra 3 adım ötedekileri sırayla yoklar.\n\n**DFS (Derinlik Öncelikli Arama)** ise tam tersi bir cesaretle ilerler: seçtiği ilk koridordan hiç sapmadan bir çıkmaza çarpana kadar sonuna dek yürür. Çıkmaza geldiğinde yalnızca bir önceki yol ayrımına geri adım atar ve denemediği yan koridora dalar.\n\nBu iki farklı gezinme ritmini tanıdığında, "en az aktarmayla hedefe nasıl ulaşırım?" sorusunu dalga dalga yayılan BFS ile, "bu bağlantılar içinde bir kısır döngü var mı?" sorusunu ise derine inen DFS ile kolayca çözersin.',
        en: 'When exploring an unfamiliar network of connections, two classic search rhythms stand out. **BFS (Breadth-First Search)** spreads outward like ripples across a pond: visit everyone 1 hop away first, then everyone 2 hops away, then 3 hops away.\n\n**DFS (Depth-First Search)** takes the opposite approach: pick one corridor and march straight ahead until hitting a dead end, step back just far enough to reach the last fork, and dive down the next unexplored branch.\n\nRecognizing which rhythm matches your question turns tricky graph tasks—finding minimum-hop paths with BFS or checking nested structures and circular chains with DFS—into clean, predictable logic.',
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
        tr: '**Sınır Veri Yapısı: FIFO Queue vs LIFO Stack (Frontier Data Structures):** Hem BFS hem DFS erişilebilir $V$ düğüm ve $E$ kenarı `O(V + E)` doğrusal sürede tarar; aralarındaki tek yapısal fark sıradaki adayları tutan sınır (Frontier) veri yapısıdır. **BFS** ilk giren ilk çıkar (**FIFO Queue**) kuyruğu kullanırken, **DFS** son giren ilk çıkar (**LIFO Stack** veya çağrı yığını özyinelemesi) üzerine kuruludur.\n\n**Katmanlı En Kısa Yol, Döngü Tespiti ve Topolojik Sıra (Shortest Hops, Cycles & Topological Sort):** BFS’te düğüm kuyruktan çıkarılırken değil **eklenirken** `visited` işaretlenir; bu sayede ağırlıksız graflarda hedefe ilk erişilen yolun en az kenar sayısına sahip olması garanti edilir. DFS’te ise aktif çağrı yolu (`visiting` / gri durum) takip edilerek yönlü graflarda **Döngü Tespiti (Cycle Detection)** ve çıkış sırasını ters çevirerek **Topolojik Sıralama (Topological Sort)** elde edilir.\n\n**Bellek Sınırları: Geniş Kuyruklar vs Çağrı Yığını Taşması (Memory Bounds & Iterative DFS):** Dallanma faktörü yüksek sosyal ağlarda veya web tarayıcılarında BFS kuyruğu bellekte milyonlarca düğüm biriktirip `O(genişlik)` RAM tüketir. Buna karşın 50.000+ düğümlük derin zincirlerde özyinelemeli (Recursive) DFS çağrı yığınını (Call Stack) taşırabileceğinden üretim sistemleri DFS’i genellikle açık bir dizi yığınıyla yinelemeli (Iterative) yazar.',
        en: '**Frontier Mechanics: FIFO Queue vs LIFO Stack:** Both BFS and DFS traverse all reachable vertices and edges in `O(V + E)` time; their entire behavioral split comes from the frontier container. **BFS** pops from a **FIFO Queue**, while **DFS** pops from a **LIFO Stack** (either explicitly or via function recursion).\n\n**Unweighted Shortest Hops, Cycle Detection & Topological Sort:** In BFS, nodes must be marked `visited` upon **enqueue** (not dequeue) to prevent duplicate insertions and guarantee minimum hop count on unweighted graphs. In DFS, tracking active recursion-stack ancestors (`visiting` vs `visited`) detects directed cycles cleanly, and recording post-order exit times yields **Topological Sorting** on DAGs.\n\n**Memory Footprints: Wide Frontiers vs Call-Stack Overflow:** On wide graphs with high branching factors like social networks or web crawls, BFS frontier queues grow to `O(width)` and can exhaust gigabytes of RAM. Conversely, on deep chains exceeding tens of thousands of hops, recursive DFS risks blowing the OS call stack—so production graph engines implement DFS iteratively with an explicit heap-allocated stack.',
      },
      complexityOrMetrics: {
        tr: 'Zaman: O(V + E) | Bellek: BFS O(genişlik), DFS O(derinlik)',
        en: 'Time: O(V + E) | Space: BFS O(width), DFS O(depth)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Ağırlıksız en kısa yol veya en yakın komşu keşfi için BFS; döngü tespiti, topolojik sıralama (build/paket sırası) ve tam yol arama için DFS kullan.',
          en: 'Choose BFS for unweighted shortest paths or nearest-neighbor search; choose DFS for cycle detection, topological sorting, and exhaustive path backtracking.',
        },
        avoidWhen: {
          tr: 'Kenarların farklı maliyetleri (yol süresi, ücret) varsa BFS en kısa yolu bulamaz; Dijkstra/A* kullan. Çok derin graflarda ise özyinelemeli (Recursive) DFS yerine döngülü Stack kullan.',
          en: 'Do not use plain BFS when edges have varying weights (use Dijkstra/A*), and avoid recursive DFS on graphs deep enough to blow the call stack.',
        },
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
        tr: 'İki nokta arasında bazen yalnızca 1 aktarmalı kısa bir rota vardır ama o cadde yoğun trafik yüzünden 40 dakika sürer; buna karşın 3 caddeli başka bir yol 12 dakikada biter. Bağlantıların farklı süre, mesafe veya ücret taşıdığı haritalarda yalnızca adım saymak işe yaramaz.\n\n**Dijkstra Algoritması**, her adımda başlangıçtan beri **toplam maliyeti en düşük** olan noktayı seçip oradan komşularına bakar. Böylece bir kavşağa ilk kez gerçekten en ucuz rotadan ulaştığından emin olarak yavaş yavaş dışa doğru yayılır.\n\n**A* (A-Star)** ise bu körlemesine yayılmaya akıllı bir yön duygusu ekler: hedefin hangi yönde olduğunu ve yaklaşık ne kadar uzak kaldığını hesaba katarak ters yöndeki sokaklarla vakit kaybetmeden doğrudan hedefe odaklanır.',
        en: 'A two-street shortcut is useless if both streets are gridlocked, while a four-highway route might take half the time. Once connections carry real weights like travel duration, distance, or network latency, simply counting hops stops finding the true fastest path.\n\n**Dijkstra’s Algorithm** solves this by always expanding from whichever unreached point currently holds the smallest total cost from the start—gradually locking in guaranteed cheapest paths outward.\n\n**A* (A-Star)** sharpens Dijkstra with an intuitive sense of direction: alongside the cost already traveled, it factors in an optimistic estimate of remaining distance to the destination so search avoids wasting effort in the opposite direction.',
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
        tr: '**Öncelik Kuyruğu ve Kenar Gevşetme Mekaniği (Min-Heap Priority & Edge Relaxation):** Negatif kenar ağırlığı içermeyen (`w >= 0`) graflarda **Dijkstra**, en düşük maliyetli sınır düğümünü çekmek için bir **Min-Heap (Priority Queue)** kullanır. Kuyruktan `u` düğümü çekildiğinde her komşu `v` için **Kenar Gevşetme (Edge Relaxation)** uygulanır: `dist[u] + weight(u, v) < dist[v]` ise mesafe güncellenir ve `v` kuyruğa atılır; ikili yığınla toplam karmaşıklık `O((V + E) log V)` olur.\n\n**A-Star Skor Fonksiyonu ve Kabul Edilebilir Sezgisel Sınır (`f = g + h` & Admissibility):** **A***, öncelik skorunu `f(n) = g(n) + h(n)` olarak hesaplar; burada `g(n)` başlangıçtan itibaren gerçek maliyet, `h(n)` ise hedefe tahmini kalan maliyettir. `h(n)` gerçek kalan maliyeti hiçbir zaman aşmazsa (**Admissible Heuristic**, örneğin düzlemde Öklid mesafesi), hedef düğüm Min-Heap’ten çekildiği anda bulunan yolun en kısa olduğu matematiksel olarak kesindir.\n\n**Ölçekleme ve Negatif Ağırlıklar: Bidirectional A-Star ve Bellman-Ford (Scaling & Negative Weights):** Kıta ölçeğindeki milyonlarca kavşaklı yol ağlarında düz A* bile çok fazla düğüm açabilir; bu nedenle navigasyon motorları **Çift Yönlü Arama (Bidirectional Search)** veya önceden hesaplanmış **Contraction Hierarchies** kısayollarını kullanır. Graf negatif ağırlıklı kenarlar içeriyorsa (ör. finansal arbitraj) Dijkstra varsayımı çöker ve `O(V · E)` maliyetli **Bellman-Ford** algoritması gerekir.',
        en: '**Min-Heap Priority Queue & Edge Relaxation:** On graphs with non-negative weights (`w >= 0`), **Dijkstra** stores candidate frontier nodes in a **Min-Heap (Priority Queue)**. Popping the lowest-cost node `u` triggers **Edge Relaxation** across each neighbor `v`: whenever `dist[u] + weight(u, v) < dist[v]`, `dist[v]` updates and `v` enters the heap—running in `O((V + E) log V)` time with a binary heap.\n\n**A-Star Scoring (`f = g + h`) & Admissible Heuristics:** **A*** orders the Min-Heap by `f(n) = g(n) + h(n)`, summing exact accumulated cost `g(n)` with heuristic estimate `h(n)`. As long as `h(n)` is **Admissible** (never overestimates true remaining cost, such as straight-line Euclidean distance), popping the goal vertex guarantees an exact global optimum.\n\n**Road-Network Scaling & Negative-Weight Bellman-Ford:** Continent-scale maps with tens of millions of intersections overwhelm plain A*, so routing engines combine **Bidirectional Search** with precomputed **Contraction Hierarchies** shortcuts. Whenever edges carry negative weights (such as currency arbitrage), Dijkstra’s greedy lock-in fails and **Bellman-Ford** (`O(V · E)`) is required.',
      },
      complexityOrMetrics: {
        tr: 'Dijkstra (Min-Heap): O((V + E) log V)',
        en: 'Dijkstra (Min-Heap): O((V + E) log V)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tek bir kaynaktan tek bir hedefe harita/oyun ızgarasında rota bulurken A*; bir merkezden tüm diğer düğümlere en kısa yol ağacı çıkarırken Dijkstra kullan.',
          en: 'Use A* for point-to-point navigation with a spatial heuristic, and use Dijkstra when computing shortest paths from one source to many destinations.',
        },
        avoidWhen: {
          tr: 'Graf ağırlıksızsa gereksiz Heap maliyeti ödememek için BFS seç; graf negatif ağırlıklı kenarlar içeriyorsa Dijkstra yerine Bellman-Ford kullan.',
          en: 'Skip Dijkstra/A* heap overhead on unweighted graphs (use BFS), and never run either on negative-weight edges (use Bellman-Ford).',
        },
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
        tr: 'Bir metnin geçerli bir e-posta adresi olup olmadığını ya da binlerce satırlık sunucu kaydı içinde tarih kalıbı geçip geçmediğini el yordamıyla döngüler yazarak denetlemek hem yorucu hem de hata doludur. **Düzenli İfadeler (Regex)**, "önce harfler gelsin, sonra `@` işareti, sonra nokta" gibi metin kurallarını tek bir özlü kalıba sığdırır.\n\nSen bu kısa kalıbı yazdığında sistem bunu sihirle eşleştirmez; arka planda harf harf ilerleyen minik bir **Durum Makinesine** çevirir. Gelen her karakter makineyi bir sonraki onay aşamasına taşır; kurala uymayan ilk karakterde eşleşme hemen reddedilir.\n\nBu sayede hem formlarda anlık doğrulama yapılır hem de arama araçları devasa metin dosyalarını saniyeler içinde tarar—fakat yanlış yazılmış bir kalıbın motoru nasıl yavaşlatabileceğini de bilmek gerekir.',
        en: 'Validating email shapes or extracting timestamps from sprawling log files with hand-rolled loops quickly grows fragile and verbose. **Regular Expressions (Regex)** pack text-matching rules into one compact pattern.\n\nWhen you write a pattern, the runtime does not guess magically—it compiles your rule into a tiny **State Machine** that inspects characters one by one. Each matching character advances the machine toward acceptance, while any mismatch rejects on the spot.\n\nThat underlying state-machine model explains both how search tools scan gigabytes in seconds and why poorly structured patterns can occasionally bog down an engine.',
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
        tr: '**NFA vs DFA Motor Mimarileri (Nondeterministic vs Deterministic Finite Automata):** Her düzenli ifade önce bir **Belirsiz Sonlu Otomata (NFA)** olarak derlenir ve kuramsal olarak eşdeğer bir **Belirli Sonlu Otomata’ya (DFA)** dönüştürülebilir. Üretim dünyasındaki kütüphaneler iki kampa ayrılır: **DFA / Thompson NFA** motorları (Google RE2, Rust `regex`, Go `regexp`) ve **Backtracking NFA** motorları (JavaScript, Python `re`, Java, PCRE).\n\n**Thompson Paralel Simülasyonu vs Geri İzleme (Thompson NFA vs Backtracking Unwind):** Bir **Thompson NFA / DFA** motoru girdi metnini soldan sağa okurken aynı anda aktif olabilecek tüm durumların kümesini paralel takip eder; asla geri dönmediği için çalışma süresi her zaman `O(n)` doğrusaldır. Buna karşın **Backtracking NFA** motorları tek bir dallanmayı dener ve ileride eşleşme bozulursa önceki seçim noktasına geri sarıp alternatif bölme yollarını tek tek dener.\n\n**ReDoS Kırılganlığı ve Üretim Motoru Seçimi (ReDoS Risk & Engine Choice):** Backtracking motorları `\\1` geri referansları (Backreferences) ve lookbehind (`(?<=...)`) gibi zengin özellikler sunar; fakat `(a+)+` gibi belirsiz tekrarlı kalıplar kötü niyetli 30 karakterlik bir girdiyle `O(2ⁿ)` adıma çıkıp tek thread’li sunucuları kilitleyebilir (**ReDoS**). Güvenilmeyen kullanıcı girdisi tarayan WAF ve log hatlarında bu yüzden `O(n)` garantili RE2/Rust motorları seçilir.',
        en: '**NFA vs DFA Engine Architectures:** Every regular expression compiles first into a **Nondeterministic Finite Automaton (NFA)**, which can be simulated or converted into a **Deterministic Finite Automaton (DFA)**. Production libraries fall into two camps: **DFA / Thompson NFA** engines (Google RE2, Rust `regex`, Go `regexp`) and **Backtracking NFA** engines (JavaScript, Python `re`, Java, PCRE).\n\n**Thompson Parallel State Tracking vs Backtracking Unwind:** A Thompson NFA or DFA advances the entire set of active states in lockstep as each input character arrives, never stepping backward—guaranteeing strict `O(n)` linear time. A Backtracking NFA instead pursues one greedy branch and, upon hitting a mismatch, unwinds to prior decision points to retry alternative splits.\n\n**Catastrophic Backtracking (ReDoS) & Production Engine Choice:** Backtracking unlocks conveniences like backreferences (`\\1`) and lookbehinds (`(?<=...)`), yet ambiguous nested quantifiers like `(a+)+` can trigger `O(2ⁿ)` catastrophic backtracking (**ReDoS**), freezing a Node.js worker with a 30-byte payload. Log pipelines and WAFs matching untrusted strings choose DFA/RE2 engines to guarantee `O(n)` safety.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sabit kalıplı metin ayrıştırma (Lexer token’ları, log filtreleme, format kontrolü) için kullan; güvenilmeyen kullanıcı girdisinde mümkünse RE2/DFA motoru seç.',
          en: 'Use Regex for flat lexical scanning, log filtering, and format checks—preferring linear-time RE2/DFA engines whenever matching untrusted user input.',
        },
        avoidWhen: {
          tr: 'HTML, XML veya JSON gibi iç içe parantez/etiket açıp kapatan yapıları Regex ile ayrıştırmaya çalışma (düzenli diller iç içe sayma yapamaz); gerçek bir Parser kullan.',
          en: 'Never use Regex to parse nested grammars like HTML, XML, or JSON (regular languages cannot count arbitrary nesting); use a proper parser.',
        },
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
        tr: 'Alan Turing 1936’da, daha ortada tek bir elektronik bilgisayar yokken çarpıcı bir düşünce deneyi kurdu: Sonsuz uzunlukta bir şerit, üzerine sembol okuyup yazabilen bir kafa ve basit bir kurallar tablosuyla evrendeki her algoritmik hesap yapılabilir mi? Cevap evetti—bugünkü en güçlü süper bilgisayar bile temel hesaplama gücü bakımından bu sade makinenin sınırlarını aşamaz.\n\nFakat Turing aynı modelle bilgisayar biliminin en şaşırtıcı duvarını da kanıtladı: Başka herhangi bir programın koduna bakıp "Bu program bir gün mutlaka durur mu, yoksa sonsuza kadar takılı kalır mı?" sorusunu her durumda doğru yanıtlayan evrensel bir kontrol aracı asla yazılamaz.\n\nBu sınır geçici bir donanım eksiği değil, mantığın değişmez bir yasasıdır. Kod editörlerinin veya güvenlik tarayıcılarının bazen muhafazakâr uyarılar vermesi ve sistemlerin çalışma süresi sınırları koyması tam da bu yüzdendir.',
        en: 'Back in 1936—before electronic computers even existed—Alan Turing imagined a minimalist machine: an endless paper tape, a read/write head, and a compact table of rules. Surprisingly, this blueprint can carry out every algorithmic calculation possible on today’s fastest supercomputers.\n\nYet Turing also used that model to prove a permanent logical wall: it is mathematically impossible to build one universal checker that inspects *any* arbitrary program and always predicts with 100% certainty whether it will eventually finish or loop forever.\n\nThis limitation is not a missing hardware feature—it is a fundamental boundary of logic. It explains why compilers and analyzers must sometimes stay conservative, and why platforms enforce strict execution limits.',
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
        tr: '**Turing-Bütünlük ve Church-Turing Tezi (Turing Completeness & Church-Turing Thesis):** Bir dilin veya komut kümesinin **Turing-Complete** olması, sınırsız bellek altında koşullu dallanma, keyfi döngü/özyineleme ve bellek yazma sağlayarak herhangi bir Turing Makinesi’ni taklit edebilmesi demektir. **Church-Turing Tezi** ise algoritmayla hesaplanabilen her fonksiyonun bir Turing Makinesi ile hesaplanabileceğini ortaya koyar.\n\n**Köşegenleştirme, Rice Teoremi ve Statik Analiz Sınırları (Diagonalization, Rice’s Theorem & Soundness):** Halting Problem’in köşegenleştirme (Diagonalization) ispatı, **Rice Teoremi** yoluyla çalışma anı davranışına dair tüm genel anlamsal soruları ("bu kod asla null hatası vermez mi?", "iki fonksiyon her girdide eşit mi?") **Karar Verilemez (Undecidable)** kılar. Bu yüzden TypeScript ve Rust gibi statik denetleyiciler **Sound Approximation** benimser: kesin emin olamadıkları belirsiz durumlarda hatalı kodu kaçırmaktansa güvenli tarafta kalıp reddederler.\n\n**Güvenilmeyen Kodlarda Zorunlu Sonlanma: eBPF Verifier ve EVM Gas (Bounded Execution in Practice):** Çekirdek içi eklentilerde veya blokzincirde sonsuz döngü tüm altyapıyı kilitleyebileceği için diller kasıtlı olarak sınırlandırılır. **Linux eBPF Verifier**, döngü üst sınırlarını statik olarak kanıtlayamadığı programları çekirdeğe yüklemez; **Ethereum EVM** ise her komuttan **Gas** düşerek yakıt bittiğinde yürütmeyi durdurur, TypeScript ise tip çözümleme özyineleme derinliğini sınırlar.',
        en: '**Turing Completeness & the Church-Turing Thesis:** A language or ISA is **Turing-Complete** when—assuming unbounded memory—it provides conditional branching, arbitrary looping or recursion, and memory mutation capable of simulating any Turing Machine. The **Church-Turing Thesis** captures that every intuitive algorithmic computation matches what a Turing Machine can compute.\n\n**Diagonalization, Rice’s Theorem & Sound Static Approximations:** Extending Cantor’s diagonalization proof, **Rice’s Theorem** shows that every non-trivial semantic property of arbitrary runtime behavior—such as "can this function ever throw?" or "are two programs equivalent?"—is **Undecidable**. Consequently, static type systems like Rust and TypeScript choose **Soundness**: whenever safety cannot be proven statically, they conservatively reject the code.\n\n**Enforcing Termination in Production: eBPF Verifier & EVM Gas:** Running untrusted logic in OS kernels or decentralized ledgers cannot rely on halting prediction. **Linux eBPF** strips unbounded loops so its static verifier proves termination before load; **Ethereum EVM** meters every opcode with **Gas** to halt runaway execution; and compilers cap recursive type-instantiation depth.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Genel amaçlı uygulama mantığı için Turing-Complete diller kullan; ancak eklenti, kural motoru veya çekirdek kancası (eBPF) gibi güvenli/garantili sonlanma gereken yerlerde kısıtlı diller seç.',
          en: 'Use Turing-complete languages for general software, and deliberately pick restricted non-Turing-complete DSLs or bounded sandboxes (eBPF, Gas, SQL filters) when guaranteed termination is critical.',
        },
        avoidWhen: {
          tr: 'Yapılandırma dosyalarına (Config) veya kullanıcı filtre kurallarına tam Turing-Complete betik motoru gömmekten kaçın; bir sonsuz döngü tüm servisi kilitleyebilir.',
          en: 'Avoid embedding unrestricted Turing-complete scripting inside config files or user filter rules where a single infinite loop can bring down the service.',
        },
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
        tr: 'Bir projeye başlarken ödeme alma, stok düşme, fatura kesme ve e-posta gönderme işlerinin hepsini tek bir büyük fonksiyonun içine yazmak ilk gün çok hızlı görünür. Ancak ürün büyüyüp yeni bir ödeme yöntemi eklemek istediğinde, o dev bloğun içindeki dallanmaları değiştirirken fatura veya stok kısmını bozmak işten bile değildir.\n\n**SOLID İlkeleri** ve **Tasarım Desenleri**, yazılımcıların yıllar boyunca aynı acılardan çıkarıp adlandırdığı pratik düzen kurallarıdır. Her parçaya tek bir net görev vermek, yeni bir seçenek eklerken eski çalışan çekirdeği kurcalamadan yeni parçayı dışarıdan takabilmek ve somut araçlara doğrudan yapışmak yerine ortak sözleşmelere dayanmak bu yaklaşımın özünü oluşturur.\n\nBu kuralları katı birer dogma gibi değil, kodu korkusuzca değiştirip kolayca test edebilmeni sağlayan yardımcılar olarak gördüğünde yazılımın ömrü katlanır.',
        en: 'When building an early prototype, stuffing payment charging, inventory updates, invoicing, and emailing into one giant function feels fast. Months later, adding a second payment provider means opening that tangled block and risking broken invoices or emails with every edit.\n\n**SOLID Principles** and **Design Patterns** distill decades of hard-won engineering remedies for that exact pain. Give each module one focused responsibility, support new variants by plugging in fresh modules instead of hacking tested core logic, and talk through stable contracts rather than hardcoding specific vendors.\n\nApplied pragmatically rather than dogmatically, these patterns let teams ship new capabilities safely while keeping tests fast and isolated.',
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
        tr: '**SOLID Beşlisi: Sorumluluk, Genişleme ve Sözleşme Disiplini (The Five SOLID Invariants):** **S**ingle Responsibility (tek bir değişim ekseni), **O**pen/Closed (mevcut kodu değiştirmeden yeni uygulamalarla genişleme), **L**iskov Substitution (alt türlerin üst türün ön/son koşullarını bozmadan yerine geçebilmesi), **I**nterface Segregation (şişkin tek arayüz yerine dar odaklı sözleşmeler) ve **D**ependency Inversion (iş politikasının somut G/Ç sürücülerine değil soyutlamalara bağımlı olması) büyük kod tabanlarında bağımlılık yönünü kontrol altında tutar.\n\n**Üretimde Üç Temel Desen: Strategy, Observer ve Factory/DI (High-Leverage Patterns):** Günlük sistemlerde en yüksek getiriyi üç desen üretir: **Strategy Pattern**, vergi hesabı veya OAuth sağlayıcısı gibi değişebilen algoritmaları aynı `verify()` / `pay()` sözleşmesi arkasına alır. **Observer / Pub-Sub**, olay üreticilerini kendisini dinleyen yan servislerden koparır. **Factory & Dependency Injection** ise somut nesne kurulumunu başlangıç katmanına taşıyarak birim testlerinde anında bellek içi sahteler (In-Memory Fakes) kullanılmasını sağlar.\n\n**Değişim Eksenleri ve Aşırı Mühendislikten Kaçınma (Axes of Change & Avoiding YAGNI Bloat):** Temiz SOLID sınırları bir modül değiştiğinde etkilenecek dosya sayısını ve test süresini daraltır. Tersine, yalnızca tek bir somut uygulaması bulunan her yardımcı işlevin önüne spekülatif olarak `IService` ve `AbstractFactoryProvider` katmanları eklemek okunabilirliği yok eder; desenler yalnızca gerçek değişim eksenleri veya G/Ç izolasyonu gerektiğinde uygulanmalıdır.',
        en: '**The Five SOLID Invariants: Cohesion, Extension & Contracts:** **S**ingle Responsibility (one cohesive axis of change), **O**pen/Closed (extend behavior with new implementations without editing tested core code), **L**iskov Substitution (subtypes preserve parent contracts), **I**nterface Segregation (lean, client-specific interfaces), and **D**ependency Inversion (domain policy depends on abstractions rather than concrete I/O drivers) control dependency direction across large codebases.\n\n**High-Leverage Patterns: Strategy, Observer & Factory/DI:** Three patterns deliver most real-world maintainability gains. **Strategy** hides swappable algorithms (OAuth providers, shipping calculators) behind one uniform call. **Observer / Pub-Sub** decouples domain event emitters from downstream listeners. **Factory & Dependency Injection** push concrete instantiation to startup so unit tests inject instant in-memory fakes.\n\n**Designing Around Axes of Change Without YAGNI Bloat:** Proper seams shrink refactor blast radius and keep test suites fast. Conversely, wrapping single-implementation utilities in speculative `AbstractFactoryProvider` layers destroys readability—apply patterns strictly along genuine axes of variation or I/O test boundaries.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla sağlayıcı/algoritma seçeneği (ödeme, bildirim, depolama) veya birim testlerinde dış bağımlılıkları ayırma ihtiyacı olduğunda Strategy ve Dependency Inversion uygula.',
          en: 'Apply Strategy and Dependency Inversion whenever swapping providers (payments, storage, auth) or isolating external I/O during unit testing.',
        },
        avoidWhen: {
          tr: 'Tek bir sabit hesaplama yapan küçük modüller için spekülatif olarak 3-4 soyut arayüz ve fabrika katmanı kurma (**YAGNI** — You Aren’t Gonna Need It).',
          en: 'Avoid adding speculative interfaces, factories, and visitor hierarchies around simple logic that only has one implementation (**YAGNI**).',
        },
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
        tr: 'Birçok modern dilde kod yazarken yeni listeler ve nesneler oluştururuz ama işimiz bittiğinde onları silmek için tek satır temizlik kodu yazmayız. Yine de bilgisayarın belleği saniyeler içinde dolup taşmaz; çünkü arka planda kullanılmayan verileri sessizce toplayan görünmez bir **Çöp Toplayıcı (Garbage Collector)** çalışır.\n\nBu temizlikçi neyin hâlâ gerekli, neyin çöp olduğuna iki ana fikirle karar verir. İlk yöntemde her nesnenin üzerinde "beni şu an kaç yer tutuyor?" sayacı durur; son kullanıcı elini çektiği an nesne silinir. İkinci yöntemde ise temizlikçi aktif değişkenlerden yola çıkar, zincirleme ulaşabildiği tüm canlı verileri işaretler ve kimsenin erişemediği başıboş kalan her şeyi süpürür.\n\nBu otomatik düzen, yanlış belleği erken silip programı çökertme riskini ortadan kaldırır; karşılığında ise biraz ekstra bellek payı ve temizlik sırasında kısa arka plan çalışması ister.',
        en: 'In many modern languages, you allocate lists and objects freely without writing a single line of cleanup code when you finish. Why doesn’t memory overflow in seconds? An invisible runtime **Garbage Collector** quietly tracks down and reclaims data your program can no longer use.\n\nCollectors distinguish live data from trash using two intuitive strategies. One attaches a counter to every item tracking how many references point to it, deleting it the instant the count hits zero. The other starts from active working variables, traces every reachable link, and sweeps away everything disconnected.\n\nAutomated collection removes dangerous manual-free bugs and dangling crashes, trading a modest slice of extra RAM and brief background work for safer, faster development.',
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
        tr: '**Referans Sayma ve Döngüsel Referans Sorunu (Reference Counting & Reference Cycles):** **Reference Counting** (Swift ARC, CPython birincil katmanı) her atamada sayaç güncelleyerek ömrü biten nesneyi anında serbest bırakır; ancak `A -> B -> A` biçimindeki **Döngüsel Referansları (Reference Cycles)** tek başına toplayamaz (Swift `weak` referanslarla, CPython ek bir döngü tarayıcısıyla bunu çözer). **Tracing GC** (JVM, V8, Go) ise GC köklerinden ulaşılabilirlik grafını gezerek döngüleri de otomatik temizler.\n\n**Zayıf Kuşak Hipotezi: Young ve Old Generation Süpürmesi (Weak Generational Hypothesis):** Modern Tracing motorları **Zayıf Kuşak Hipotezi’ne** dayanır: ayrılan nesnelerin ~%90’ı oluşturulduktan hemen sonra ölür. Bu yüzden Heap küçük bir **Young Generation (Nursery)** ve büyük bir **Old Generation** alanına bölünür; Minor GC yalnızca küçük Young alanını tarar, hayatta kalan az sayıdaki nesneyi bitişik yeni bloğa kopyalar (Compacting Scavenge) ve eski alanı tek seferde boşaltır.\n\n**Üç Renkli Eşzamanlı İşaretleme ve Kuyruk Gecikmesi (Tri-Color Concurrent GC & Tail Latency):** Eski toplayıcılar tüm uygulama thread’lerini durdurup (**Stop-the-World**) 10–200 ms süren duraksamalar yaratırdı. Günümüzde **Tri-Color Concurrent Marking** (Go GC, JVM ZGC, V8 Orinoco) algoritmaları işaretleme ve sıkıştırmayı uygulama çalışırken Write Barrier korumasıyla paralel yürüterek duraksamaları 1 ms altına çeker; karşılığında %15–30 arka plan CPU payı ve yeterli boş Heap headroom’u gerektirir.',
        en: '**Reference Counting & the Reference Cycle Gap:** **Reference Counting** (Swift ARC, CPython’s primary layer) adjusts per-object counts on every assignment for deterministic immediate deallocation, yet cannot reclaim **reference cycles** (`A <-> B`) alone—requiring `weak` pointers in Swift or a backup cycle collector in CPython. **Tracing GC** (V8, JVM, Go) traverses reachability from Stack and global roots, naturally reclaiming unreachable cycles.\n\n**Weak Generational Hypothesis: Nursery Copying & Promotion:** High-throughput tracing runtimes exploit the **Weak Generational Hypothesis**: roughly 90% of allocated objects die almost immediately. Splitting the Heap into a small **Young Generation** and a large **Old Generation** lets frequent Minor GCs copy just the tiny surviving subset into contiguous memory and wipe the entire nursery cleanly in milliseconds, promoting long-lived objects to Old space.\n\n**Tri-Color Concurrent Marking & Sub-Millisecond Pause Tuning:** Legacy stop-the-world collectors froze app threads for 10–200 ms per sweep. Modern **Tri-Color Concurrent Collectors** (Go, JVM ZGC, V8 Orinoco) mark and compact concurrently alongside app threads using write barriers, shrinking pauses under ~1 ms while trading ~15–30% extra background CPU and heap memory headroom.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Genel web backend’leri, masaüstü/mobil uygulamalar ve hızlı ürün geliştirme süreçlerinde GC’li diller (JS/TS, Go, Java, C#) kullan; büyük belleklerde sunucu gecikmesini ölçerek Heap boyutunu ayarla.',
          en: 'Use GC-managed runtimes for web backends, business services, and UI apps where developer velocity and memory safety outweigh tiny pause budgets; tune heap headroom from latency metrics.',
        },
        avoidWhen: {
          tr: 'Gömülü mikrodenetleyicilerde (KB düzeyinde RAM), çekirdek sürücülerinde veya mikro-saniye garantili gerçek zamanlı ses/oyun döngülerinde GC yerine manuel/Ownership bellek modeli seç.',
          en: 'Avoid Garbage Collection in kilobyte-constrained firmware, OS kernels, or hard real-time audio/trading loops where microsecond jitter cannot be tolerated.',
        },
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
        tr: 'Sistem programlamada yıllardır iki seçenek arasında sıkışıp kalırdık: Ya elle bellek yönetimiyle son sürat hız alıp yanlışlıkla silinmiş bir adrese dokunarak güvenlik açığı üretirsin, ya da arka planda otomatik çöp toplayıcı çalıştırıp biraz hız ve bellekten vazgeçersin.\n\n**Rust**, üçüncü bir çıkış yolu sunar: **Sahiplik (Ownership)** ve **Ödünç Alma (Borrowing)**. Bellekteki her verinin yalnızca tek bir sahibi vardır; o sahip görevini bitirip kapsamdan çıktığı anda veri gecikmesiz silinir. Veriyi kopyalamadan başka bir fonksiyona göstermek istediğinde ise onu geçici olarak ödünç verirsin.\n\nÖdünç verirken tek bir katı kural işler: aynı anda ya istediğin kadar kişi yalnızca **okuyabilir**, ya da yalnızca **tek bir kişi değiştirebilir**. Böylece iki kod parçasının aynı anda aynı veriyi bozması daha program çalışmadan engellenir.',
        en: 'For decades, systems programming forced an uncomfortable trade-off: manage memory manually for raw speed and risk dangerous corruption bugs, or rely on an automatic collector and accept extra RAM overhead and pause jitter.\n\n**Rust** opens a third path built on **Ownership** and **Borrowing**. Every value in memory belongs to one clear owner, and the instant that owner finishes its scope, the value is cleaned up deterministically—with zero runtime collector.\n\nWhen another function needs temporary access without taking over, you lend it under one strict rule: allow either **any number of simultaneous readers** OR **one exclusive writer**, never both at the same moment—blocking data collisions before your code ever runs.',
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
        tr: '**RAII ve Move Semantiğiyle Çift Serbest Bırakmayı Önleme (RAII & Move Semantics):** Rust, **RAII (Resource Acquisition Is Initialization)** ve varsayılan **Move Semantics** modelini birleştirir. Heap verisi tutan bir değeri başka değişkene atadığında işaretçi kopyalanmaz, sahiplik taşınır (Move) ve eski bağlama derleme anında geçersiz kılınır; bu sayede aynı bloğun iki kez silinmesi (**Double Free**) yapısal olarak imkansızlaşır.\n\n**Ödünç Denetleyicisi: Yaşam Süreleri ve Aliasing Kuralı (Borrow Checker, Lifetimes & Aliasing XOR Mutability):** Derleyici her referans için **Yaşam Süresi (Lifetime — `’a`)** çıkarımı yaparak iki değişmezi statik olarak kanıtlar: 1) hiçbir referans işaret ettiği değerden uzun yaşayamaz (sıfır **Dangling Pointer** / Use-After-Free); 2) aynı anda hem değişken referans (`&mut T`) hem başka bir `&T` veya `&mut T` var olamaz (**Aliasing XOR Mutability** — sıfır **Data Race**).\n\n**Sıfır Maliyetli Soyutlama ve Güvenlik Açığı Azaltımı (Zero-Cost Abstraction & Systems Impact):** Tüm sahiplik ve yaşam süresi doğrulamaları derleme aşamasında bittiği için üretilen ikili dosyada ek sayaç veya GC duraksaması yer almaz. Microsoft ve Google verilerine göre büyük C/C++ sistemlerindeki yüksek riskli güvenlik açıklarının ~%70’i bellek bozulmasından doğar; Rust bu hata sınıfını derlemede durdurduğu için Linux çekirdek sürücüleri, Cloudflare Pingora ve `uv`/`ruff` gibi araçlarda C hızıyla güvenlik sağlar.',
        en: '**RAII & Move Semantics Eliminating Double-Free:** Rust pairs deterministic **RAII (Resource Acquisition Is Initialization)** destructors with default **Move Semantics**. Assigning a heap-owning value transfers ownership rather than duplicating raw pointers—invalidating the previous binding at compile time so **Double-Free** bugs become impossible.\n\n**Borrow Checker: Lifetime Inference & Aliasing XOR Mutability:** During compilation, the **Borrow Checker** infers **Lifetimes (`’a`)** across every reference to prove two invariants statically: no reference can outlive its referent (preventing **Use-After-Free**), and mutable aliasing is forbidden—an active `&mut T` cannot coexist with any `&T` or second `&mut T`, eliminating **Data Races** across threads.\n\n**Zero-Cost Compilation & Eliminating Memory Safety CVEs:** Because all ownership and lifetime checks resolve before code generation, binaries carry zero runtime reference-counting or GC overhead. Industry audits from Microsoft and Google attribute ~70% of severe C/C++ security CVEs to memory corruption; blocking that entire bug class at compile time enables C-level speed in Linux kernel drivers, Cloudflare’s Pingora proxy, and tools like `uv` and `ruff`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sistem yazılımları, ağ vekilleri (Proxy), derleyici/CLI araçları, WebAssembly modülleri ve hem C++ hızı hem sıfır bellek açığı isteyen backend servislerinde Rust seç.',
          en: 'Choose Rust for systems programming, network proxies, high-speed CLIs/tooling, WebAssembly modules, and latency-critical services needing C-level speed with memory safety.',
        },
        avoidWhen: {
          tr: 'Hızla değişen erken aşama CRUD ürünlerinde, yoğun döngülü (Cyclic) bellek grafı isteyen prototiplerde veya ekibin derleme süresi/Borrow Checker öğrenme maliyetini karşılayamayacağı kısa işlerde kaçın.',
          en: 'Avoid Rust for rapid early-stage CRUD prototypes, heavily cyclic graph structures where shared ownership (`Rc`/`RefCell`) adds friction, or teams needing instant iteration.',
        },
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
        tr: 'Ekrana `2 + 3 * 4` yazdığında bilgisayar bunu soldan sağa düz bir yazı satırı gibi okumaz; çarpmanın toplamadan önce yapılması gerektiğini açıkça gösteren dallı bir **Soyut Sözdizimi Ağacı (AST)** kurar. Kod biçimlendiriciler, hata yakalayıcılar ve dil motorları kodunu anlamak için hep bu ağaç yapısının üzerinde gezinir.\n\nPeki JavaScript veya Java gibi diller, tüm projeyi önceden yerel makine dosyasına çevirmeden nasıl bu kadar seri çalışır? Burada **Bytecode** ve **Tam Zamanında Derleme (JIT)** yaklaşımı devreye girer: motor kodu önce hemen başlatılabilen sıkıştırılmış bir ara koda dönüştürüp çalıştırmaya başlar.\n\nProgram çalışırken motor arka planda hangi döngülerin binlerce kez döndüğünü sessizce izler. Yalnızca o yoğun kullanılan sıcak yolları çalışırken doğrudan işlemci diline çevirir; böylece beklemeden başlama ile yüksek hızı tek potada birleştirir.',
        en: 'When you type `2 + 3 * 4`, a language engine does not read it left-to-right as flat characters; it builds a structured tree (**Abstract Syntax Tree — AST**) encoding that multiplication binds tighter than addition. Formatters, linters, and translators all inspect your code by walking this tree.\n\nSo how do dynamic or virtual-machine languages run swiftly without waiting to compile a full native binary upfront? They turn that tree into compact **Bytecode** so execution can begin immediately.\n\nAs the program runs, an internal profiler watches which loops repeat thousands of times (**Hot Paths**). **JIT (Just-In-Time)** compilation translates just those busy paths into raw CPU instructions on the fly, blending rapid startup with high steady-state speed.',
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
        tr: '**Katmanlı Yürütme Hattı: AST’den Bytecode’a (Tiered Pipeline: AST to Bytecode):** Çok katmanlı sanal makineler hızlı başlangıç ile yüksek yürütme hızını kademeli olarak birleştirir. Kaynak metin önce **AST**’ye ayrıştırılır, ardından stack (JVM) veya register (V8 Ignition) tabanlı kompakt **Bytecode** üretilir ve fonksiyonların çağrı sıklığına göre **Baseline JIT** ile **Optimizing JIT** katmanlarına terfi ettirilir.\n\n**Spekülatif JIT Optimizasyonu ve Deoptimization (Speculative JIT & Deoptimization Bailouts):** V8’de **Ignition** yorumlayıcısı Bytecode çalıştırırken her çağrı noktasında **Inline Cache (IC)** üzerinden gözlenen tipleri ve nesne şekillerini kaydeder. Fonksiyon ısındığında **Maglev** ve **TurboFan** derleyicileri "bu alana hep aynı şekilli sayılar geliyor" varsayımıyla (**Speculative Optimization**) makine kodu üretir; sonradan beklenmedik bir tip gelirse motor çökmeden **Deoptimization (Bailout)** yaparak Bytecode katmanına geri döner.\n\n**Isınma Maliyeti: Uzun Ömürlü Sunucular vs Soğuk Başlangıçlı CLI/Serverless (Warm-Up vs Cold-Start):** Uzun yaşayan web sunucuları ve tarayıcılar birkaç saniye içinde ısındığı için JIT canlı profil verisiyle agresif inlining yapıp C++’a yakın hıza çıkar. Kısa ömürlü CLI araçları ve Serverless fonksiyonlar ise JIT ısınamadan kapandığı için Go/Rust gibi AOT ikili dosyaları ya da önceden ısıtılmış V8 Heap Snapshot’ları tercih eder.',
        en: '**Tiered Execution Pipeline: From AST to Compact Bytecode:** Multi-tier virtual machines reconcile fast launch and peak throughput by escalating hot functions across tiers. Source parses into an **AST**, compiles rapidly into stack-based (JVM) or register-based (V8 **Ignition**) **Bytecode**, and promotes hot loops through **Baseline** and **Optimizing JIT** compilers.\n\n**Speculative JIT Compilation & Deoptimization Bailouts:** As V8’s Ignition interprets bytecode, **Inline Caches** log observed argument types and object shapes. Once a loop heats up, **Maglev** and **TurboFan** emit **speculative** native machine code assuming those shapes persist. If an unexpected type arrives later, a **Deoptimization (Bailout)** safely falls back to bytecode.\n\n**JIT Warm-Up Gains vs AOT Cold-Start Workloads:** Long-lived API servers and browsers amortize JIT RAM and warm-up CPU within seconds, unlocking profile-guided specialization that rivals static binaries. Short-lived CLIs and cold-start serverless workers finish before warm-up completes—favoring AOT binaries (Go/Rust) or pre-warmed heap snapshots.',
      },
      whenToUse: {
        useWhen: {
          tr: 'AST dönüşümlerini linter/transpiler araçları geliştirirken; JIT çalışma zamanlarını ise uzun süre yaşayan web sunucuları, tarayıcılar ve dinamik eklenti platformlarında kullan.',
          en: 'Work with ASTs when building linters, codemods, or transpilers; lean on tiered JIT runtimes for browsers and long-lived server processes.',
        },
        avoidWhen: {
          tr: 'Sık çalışan sıcak döngülerde nesnelere çalışma anında rastgele yeni alanlar ekleyip silmekten kaçın (JIT’in spekülatif varsayımlarını bozup Deoptimization’a düşürür).',
          en: 'Avoid mutating object shapes or passing wildly mixed types into hot loops—it invalidates speculative JIT assumptions and triggers costly deoptimizations.',
        },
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
        tr: 'Birçok kişi Git’te yeni bir dal açtığında bilgisayarın tüm proje klasörünü baştan kopyaladığını sanır. Oysa Git’te bir dal yalnızca belirli bir kayıt noktasının üzerine yapıştırılmış küçük bir isim etiketidir; `HEAD` ise o an hangi etiketin üzerinde çalıştığını gösteren yer imidir.\n\nEkip arkadaşların ana dalda ilerlerken sen kendi dalında işini bitirdin; şimdi iki yolu birleştirmenin iki farklı felsefesi vardır. **Merge**, iki dalın ucunu yeni bir buluşma noktasıyla birbirine bağlar ve "tam olarak ne zaman ayrılıp nerede buluştuk?" tarihçesini bozmadan saklar.\n\n**Rebase** ise senin adımlarını yerinden söküp ana dalın en güncel ucuna sırayla yeniden uygular. Böylece proje geçmişi sanki herkes tek bir düz çizgide sırayla çalışmış gibi tertemiz görünür—fakat kayıtların kimliği değiştiği için başkalarının da kullandığı dallarda dikkat ister.',
        en: 'Many developers picture creating a Git branch as duplicating the entire project folder. In truth, a branch is just a tiny movable label pointing to one snapshot, and `HEAD` simply marks which label you currently have active.\n\nWhen teammates move the main line forward while you finish work on a feature branch, you have two ways to reunite them. **Merge** creates a new junction tying both paths together, preserving the authentic timeline of parallel work.\n\n**Rebase** lifts your feature edits off their old starting point and replays them cleanly onto the latest main tip. History looks like a crisp straight line—yet because replaying creates fresh milestone identities, it must never be used carelessly on shared branches.',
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
        tr: '**Üstveri Hash Bağımlılığı ve Ebeveyn Zinciri (Commit Identity & Parent Hash Coupling):** Git’te her commit hash’i yalnızca dosya ağacının (`tree`) değil, aynı zamanda **ebeveyn commit hash’lerinin (`parent`)**, yazarın ve zaman damgasının kriptografik SHA özetinden hesaplanır. Bu nedenle kod değişikliği tek bayt bile farklı olmasa, bir commit’in ebeveynini değiştirmek yepyeni bir Commit ID üretir.\n\n**3 Yollu Birleştirme vs Yama Yeniden Uygulama (3-Way Merge vs Patch Replay Rebase):** `git merge` çalıştırıldığında Git iki dalın ortak atasını (**Merge Base**) tespit eder, üç yollu fark (**3-Way Merge**) hesaplar ve iki `parent` hash’i birden taşıyan bir Merge Commit yazarak **DAG**’ı birleştirir. `git rebase main` ise ortak atadan sonraki senin commit’lerini sırayla diff yaması olarak çıkarır, `main` ucuna geçer ve her yamayı yeniden uygulayarak yeni commit düğümleri oluşturur.\n\n**Paylaşılan Dal Güvenliği: `--force-with-lease` ve `reflog` (Safe History Rewriting & Recovery):** Başkalarının üzerine çalışma inşa ettiği paylaşılmış dalları rebase etmek yerel geçmişleri koparıp çift çakışma doğurur. Güvenli iş akışı şudur: yalnızca özel PR dallarını `rebase` ile güncelle, `main`’e alırken **Merge** veya **Squash & Merge** uygula; rebased PR dalını iterken başkasının yeni commit’ini ezmemek için `--force` yerine `--force-with-lease` kullan ve hatalı işlemlerde yerel `git reflog` ile eski `HEAD` konumuna dön.',
        en: '**Commit Identity & Parent-Hash Coupling:** Every Git commit ID is a cryptographic SHA digest computed over its directory `tree`, author metadata, timestamp, and **parent commit hashes**. Because parent IDs are baked directly into a commit’s identity, moving a commit onto a new base inevitably mints a brand-new SHA hash even when file contents stay identical.\n\n**3-Way Merge Base vs Linear Patch-Replay Rebase:** Running `git merge` locates the **Merge Base** (nearest common ancestor), executes a **3-Way Merge**, and creates one junction commit referencing both parent tips in the **DAG**. Running `git rebase main` extracts each local commit since the merge base as a patch, resets the branch pointer to the tip of `main`, and reapplies patches sequentially as new commit objects.\n\n**Shared Branch Safety: `--force-with-lease` & `git reflog`:** Rewriting commits that teammates already pulled diverges histories and duplicates conflict resolution. Keep rebasing strictly on private feature branches, land PRs onto `main` via Merge or Squash-and-Merge, push rebased branches with `--force-with-lease` (never bare `--force`) to avoid overwriting remote commits, and rely on local `git reflog` to recover from botched history rewrites.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kendi yerel/özel PR dalını güncel `main` üzerine temizce taşımak ve `git bisect` dostu doğrusal bir geçmiş tutmak istediğinde Rebase; kalıcı dalları birleştirirken Merge kullan.',
          en: 'Use Rebase to keep private feature branches cleanly stacked on latest `main` for linear history and easy `git bisect`; use Merge for integrating shared long-lived branches.',
        },
        avoidWhen: {
          tr: 'Ekip arkadaşlarının üzerine yeni commit attığı paylaşılan dalları asla Rebase etme; geçmiş yeniden yazıldığı için yerel repolar çatışmaya düşer.',
          en: 'Never rebase commits already pushed to a branch that teammates actively base work on; rewriting shared commit IDs breaks everyone’s history.',
        },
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
        tr: 'Bir yazılım ürününe başlarken Kullanıcı, Sipariş ve Ödeme gibi tüm alanları tek bir uygulamanın içinde ama düzenli klasör sınırlarıyla tutmak (**Modüler Monolit**) hayatı olağanüstü kolaylaştırır. Parçalar aynı bellekte çalıştığı için birbirlerini anında çağırır ve veriyi tek seferde güvenle günceller.\n\nAncak şirket büyüyüp onlarca ekip aynı kod üzerinde günde yüzlerce değişiklik yapmaya başladığında, tek bir ortak yayın takvimini beklemek herkesi yavaşlatabilir ya da ağır video işleyen bir bölümün diğerlerinden farklı sunuculara ihtiyacı doğabilir. Sistemi ağ üzerinden haberleşen bağımsız parçalara ayırmak (**Mikroservisler**) ekiplere ayrı yayın ve ölçeklenme özgürlüğü verir.\n\nNe var ki bu özgürlük ücretsiz değildir: eskiden program içinde anında biten bir çağrı artık ağdan geçebilen, gecikebilen veya yarı yolda kesilebilen bir mesaja dönüşür. Bu nedenle projelerin çoğunda önce temiz bir Modüler Monolit kurup yalnızca gerçek ihtiyaç doğduğunda bölmek en sağlıklı yoldur.',
        en: 'When launching a software product, keeping modules like Users, Orders, and Billing inside one deployable app with disciplined internal borders (**Modular Monolith**) keeps development fast and reliable. Modules call one another inside shared memory and update data in one clean step.\n\nEventually, if an organization expands to dozens of teams shipping daily, coordinating one shared release train can create bottlenecks—or a heavy video-processing module may need completely different hardware from checkout. Splitting into independent **Microservices** lets teams release and scale on their own schedules.\n\nYet that independence carries a steep price: fast in-memory function calls turn into network trips that can stall, fail partway, or arrive out of order. Most teams move fastest by starting with a Modular Monolith and extracting services only where real growth proves it.',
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
        tr: '**Dağıtım ve Veri Sınırı: Modüler Monolit vs Database-per-Service (Deployment & Data Boundaries):** **Modüler Monolit**, tek bir derlenmiş dağıtım birimi içinde katı modül arayüzleri ve yerel ACID `BEGIN ... COMMIT` işlemleriyle çalışır. **Mikroservisler** ise her iş alanını (Bounded Context) kendi bağımsız süreci, CI/CD hattı ve dışarıdan doğrudan `JOIN` atılamayan **kendi özel veritabanıyla (Database-per-Service)** ayırır.\n\n**Ağ Gecikmesi, Kısmi Arıza ve Dağıtık Dayanıklılık Desenleri (Network Tax & Resilience Patterns):** Monolit içi bir modül çağrısı ~10–100 nanosaniyede biterken mikroservisler arası HTTP/gRPC sıçraması serileştirme, TLS ve ağ yönlendirmesiyle ~1–10 ms (yaklaşık 10.000 kat daha yavaş) sürer. Üstelik kısmi arızaların tüm sistemi devirmemesi için **Circuit Breaker**, **Exponential Backoff Retry**, çok adımlı tutarlılık için **Saga / Outbox** ve hata takibi için **OpenTelemetry Dağıtık İzleme** zorunlu hale gelir.\n\n**Conway Yasası, Asimetrik Ölçekleme ve Dağıtık Monolit Tuzağı (Conway’s Law & Distributed Monolith Trap):** Mikroservisler ham kod hızını artırmaz; **Conway Yasası** uyarınca büyük organizasyonların birbirini bloke etmeden yayın yapmasını ve GPU yoğun ML servisi ile hafif API’nin ayrı ölçeklenmesini sağlar. Veritabanını ayırmadan yalnızca servisleri ayrı konteynerlere bölmek ise iki mimarinin de en kötü yanlarını birleştiren bir **Dağıtık Monolit** yaratır.',
        en: '**Deployment & Data Boundaries: Modular Monolith vs Database-per-Service:** A **Modular Monolith** enforces module contracts inside one deployable binary backed by local ACID transactions. **Microservices** isolate each Bounded Context into its own process, independent CI/CD pipeline, and private **Database-per-Service** where cross-service SQL joins are forbidden.\n\n**Network Latency Tax, Partial Failure & Distributed Resilience:** In-process calls take ~10–100 nanoseconds, whereas cross-service HTTP/gRPC hops add serialization, TLS, and load-balancer latency (~1–10 milliseconds) plus partial-failure modes. Reliable microservice meshes therefore require **Circuit Breakers**, **Exponential Backoff Retries**, **Saga/Outbox** compensations, and **OpenTelemetry Distributed Tracing**.\n\n**Conway’s Law, Asymmetric Scaling & the Distributed Monolith Trap:** Microservices solve organizational scaling (**Conway’s Law**—letting autonomous teams ship independently) and asymmetric hardware sizing (isolating GPU workers from light CRUD APIs). Splitting services into containers while still sharing one database creates a **Distributed Monolith** that suffers both network fragility and tight schema coupling.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Başlangıçta ve küçük/orta ekiplerde (%90 senaryo) Modüler Monolit kullan; yalnızca ekip sayısı çok büyüdüğünde veya belirli bir modülün CPU/GPU/deploy döngüsü tamamen ayrıştığında Mikroservise böl.',
          en: 'Start with a Modular Monolith for startups and small-to-mid teams; extract Microservices only when team autonomy or distinct compute/scaling profiles clearly demand isolation.',
        },
        avoidWhen: {
          tr: 'Veritabanını bölemeden yalnızca kodu ayrı konteynerlere dağıtıp "Dağıtık Monolit" kurmaktan kaçın; tek DB’ye bağlı servisler iki mimarinin de tüm dezavantajlarını birleştirir.',
          en: 'Avoid building a "Distributed Monolith" where separate services still share and join against the same database—it combines network fragility with tight schema coupling.',
        },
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

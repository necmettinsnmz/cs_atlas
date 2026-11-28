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
        tr: 'Günlük hayatta kararlarımızı neredeyse her zaman basit kurallara bağlarız: "Yağmur yağıyorsa VE şemsiyen yoksa ıslanırsın" ya da "Kapı kartla VEYA şifreyle açılır." Bilgisayarların içindeki milyarlarca karar da aslında yalnızca dört temel mantık işleminden kuruludur: `AND` (VE), `OR` (VEYA), `NOT` (DEĞİL) ve `XOR` (ÖZEL VEYA — ikisinden yalnızca biri).\n\nKarmaşık kurallar büyüdükçe insan gözü bunları kolayca karıştırır; örneğin "hem yönetici değil hem de hesabı pasif değil" gibi olumsuz cümleleri tersine çevirmek sık sık hata yaptırır. **Boolean Cebri** ve **Doğruluk Tabloları (Truth Tables)**, bu kuralları hatasız sadeleştirmenin ve her olası durumu tek tek kontrol etmenin matematiksel yoludur.\n\nBu sadeleştirmeler sayesinde hem yazdığın `if` blokları okunaklı hale gelir hem de işlemcinin içindeki mantık devreleri daha az enerji ve daha az transistörle aynı işi yapar.',
        en: 'Most everyday decisions follow simple logic rules: "If it is raining AND you forgot an umbrella, you get wet," or "The door opens with a badge OR a PIN." Inside a computer, billions of decisions are built out of just four basic operations: `AND`, `OR`, `NOT`, and `XOR` (exclusively one or the other).\n\nAs conditions stack up, human intuition slips easily—especially when negating rules like "neither suspended nor unverified." **Boolean Algebra** and **Truth Tables** give you exact algebraic rules to simplify tangled conditions and verify every true/false combination without blind spots.\n\nMastering these rules makes your `if` statements cleaner and bug-free while letting chip designers shrink physical logic circuits so processors run faster and cooler.',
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
        tr: '**Temel Mekanizma:** Boolean cebri, değerlerin yalnızca `{0, 1}` (False/True) olduğu iki elemanlı bir cebirsel yapıdır. **De Morgan Yasaları** (`!(A && B) === !A || !B` ve `!(A || B) === !A && !B`), dağıtma kuralları ve soğurma (Absorption) özdeşlikleri karmaşık mantık ağaçlarını eşdeğer fakat çok daha kısa formlara indirger.\n\n**Perde Arkasında Adım Adım:** Programlama dilleri `&&` ve `||` operatörlerinde **Kısa Devre Değerlendirme (Short-Circuit Evaluation)** uygular: `a && a.save()` ifadesinde `a` yanlışsa sağ taraf hiç çalıştırılmaz. Donanım ve disk sistemlerinde ise **XOR** işlemi `x ^ x = 0` ve `(x ^ y) ^ y = x` özelliği sayesinde bir kayıp diski diğer disklerden geri hesaplamak (RAID-5/6 parite) veya tek seferlik maskeleme yapmak için kullanılır.\n\n**Ölçek ve Pratik Etki:** Veritabanı sorgu iyileştiricileri (Query Optimizer), `WHERE` koşullarını Boolean kurallarıyla sadeleştirip çelişkili dalları daha disk okumadan eler. Donanım sentez araçları ise Karnaugh Haritaları ve Quine-McCluskey algoritmalarıyla milyonlarca mantık kapısını minimize ederek çip alanını küçültür.',
        en: '**Core Mechanism:** Boolean algebra operates over the two-value set `{0, 1}` using conjunction (`AND`), disjunction (`OR`), and negation (`NOT`). Identities such as **De Morgan’s Laws** (`!(A && B) === !A || !B`) and distribution laws rewrite tangled conditions into simpler equivalent forms.\n\n**Under the Hood Step-by-Step:** Most languages apply **Short-Circuit Evaluation** for `&&` and `||`, skipping the right-hand expression whenever the left side already settles the outcome (for instance, guarding `user && user.isActive`). At the bit level, `XOR` satisfies `x ^ x = 0` and `x ^ 0 = x`, allowing RAID storage arrays and error-correcting codes to reconstruct lost data blocks cleanly.\n\n**Scale & Practical Impact:** SQL query optimizers rewrite `WHERE` predicates with boolean identities to prune dead branches before touching indexes, while silicon synthesis tools use Boolean minimization to shave redundant logic gates off billions of transistors.',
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
        tr: 'Bir haritada veya arkadaşlık ağında aradığın bir noktaya ulaşmanın iki tamamen farklı yolu vardır. **BFS (Genişlik Öncelikli Arama)**, durgun suya taş attığında yayılan halkalar gibi çalışır: önce senden 1 adım ötedeki herkesi, sonra 2 adım ötedekileri, ardından 3 adım ötedekileri tek tek yoklar.\n\n**DFS (Derinlik Öncelikli Arama)** ise tam tersidir: önüne çıkan ilk koridora girer ve bir çıkmaza çarpana kadar durmadan ilerler. Çıkmaza geldiğinde bir adım geri çekilir ve denemediği yan koridora sapar.\n\nBu iki basit yaklaşım sayesinde "en az aktarmayla hedefe nasıl varırım?" sorusunu BFS ile, "bu klasörün veya bağımlılık zincirinin içinde döngü var mı?" sorusunu da DFS ile kolayca çözebilirsin.',
        en: 'When searching for something across a network of connections, there are two classic strategies. **BFS (Breadth-First Search)** expands outward like ripples on a pond: check everyone 1 step away first, then everyone 2 steps away, then 3 steps away.\n\n**DFS (Depth-First Search)** takes the bold opposite route: pick the first corridor, march all the way until you hit a dead end, step back to the last fork, and try the next unexplored hallway.\n\nKnowing which strategy fits turns tricky traversal tasks—like finding minimum-hop connections (BFS) or checking nested folders and cycle dependencies (DFS)—into clean, reliable code.',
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
        tr: '**Temel Mekanizma:** Hem BFS hem DFS bir grafın tüm erişilebilir $V$ düğümlerini ve $E$ kenarlarını `O(V + E)` doğrusal zamanda gezer; ikisi arasındaki fark yalnızca sıradaki düğümü tutan veri yapısından gelir. **BFS** ilk giren ilk çıkar (**FIFO Queue**) kuyruğu, **DFS** ise son giren ilk çıkar (**LIFO Stack** veya çağrı yığını özyinelemesi) kullanır.\n\n**Perde Arkasında Adım Adım:** BFS’te başlangıç düğümü kuyruğa alınır ve hemen `visited` kümesine eklenir; her adımda kuyruğun önünden bir düğüm çekilir ve henüz ziyaret edilmemiş tüm komşuları kuyruğun arkasına eklenir. Bu katmanlı sıra, ağırlıksız graflarda hedefe ilk ulaşılan yolun **en az kenar sayısına sahip (en kısa)** olmasını matematiksel olarak garanti eder. DFS’te ise bir düğümün komşuları bitmeden geri dönülmediği için giriş/çıkış zaman damgalarıyla **Döngü Tespiti (Cycle Detection)** ve **Topolojik Sıralama (Topological Sort)** yapılabilir.\n\n**Ölçek ve Pratik Etki:** Dallanma faktörü yüksek geniş graflarda (ör. sosyal ağlarda 3. derece arkadaşlar) BFS kuyruğu bellekte milyonlarca düğüm biriktirebilir; buna karşılık 100.000 düğümlük derin bir zincirde özyinelemeli DFS çağrı yığınını (Call Stack) taşırabilir, bu yüzden üretim kodunda genellikle açık `Stack` dizisiyle yinelemeli (Iterative) DFS tercih edilir.',
        en: '**Core Mechanism:** Both BFS and DFS visit every reachable vertex and edge in `O(V + E)` linear time; their entire behavioral difference comes from the frontier data structure. **BFS** uses a **FIFO Queue**, whereas **DFS** uses a **LIFO Stack** (either explicitly or via the function call stack).\n\n**Under the Hood Step-by-Step:** In BFS, you enqueue the root, mark it `visited` immediately upon enqueuing, and repeatedly pop from the front to inspect unvisited neighbors—guaranteeing shortest hop counts on unweighted graphs. In DFS, diving recursively down each branch lets you track active ancestors to detect cycles cleanly or output a **Topological Sort** on DAGs.\n\n**Scale & Practical Impact:** On wide graphs with high branching factors (like social networks), BFS frontier queues can consume gigabytes of RAM, whereas on deep paths of 50,000+ nodes, recursive DFS risks a Stack Overflow—so production systems often write DFS iteratively with an explicit array stack.',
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
        tr: 'İki durak arasında bazen 1 aktarmalı kısa bir rota vardır ama o yol trafik yüzünden 40 dakika sürer; buna karşın 3 duraklı başka bir yol 12 dakikada biter. Kenarların farklı süre veya maliyet taşıdığı bu haritalarda BFS tek başına yetmez.\n\n**Dijkstra Algoritması**, her adımda başlangıçtan itibaren **toplam maliyeti en düşük olan** noktayı seçip oradan komşulara bakar. Böylece bir kavşağa ilk kez gerçekten en ucuz yoldan ulaştığından emin olur.\n\n**A* (A-Star)** ise Dijkstra’ya akıllı bir pusula ekler: "Hedef kuzeydoğuda olduğuna göre, güneye doğru giden sokakları incelemekle vakit kaybetme!" Bu tahmin sayesinde hedefe aynı kesinlikte ama kat kat daha az noktayı gezerek ulaşır.',
        en: 'A two-road shortcut is useless if both streets are gridlocked, while a four-highway detour might take half the time. Once connections carry weights like distance, latency, or travel time, hop-counting BFS stops finding the true fastest path.\n\n**Dijkstra’s Algorithm** solves this by always expanding the unvisited node with the smallest accumulated cost from the start—gradually locking in guaranteed cheapest paths outward.\n\n**A* (A-Star)** upgrades Dijkstra with a built-in compass: alongside the cost traveled so far, it adds an optimistic estimate of the remaining distance to the goal, steering search directly toward the target instead of wasting effort in the wrong direction.',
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
        tr: '**Temel Mekanizma:** **Dijkstra**, kenar ağırlıkları negatif olmayan (`w >= 0`) graflarda her düğümün en iyi bilinen mesafesini tutar ve bir **Öncelik Kuyruğu (Min-Heap)** kullanarak her adımda en ucuz düğümü çeker. **A*** ise öncelik skorunu `f(n) = g(n) + h(n)` olarak hesaplar; burada `g(n)` gerçek katedilen maliyet, `h(n)` ise hedefe tahmini kalan maliyettir (Heuristic).\n\n**Perde Arkasında Adım Adım:** Kuyruktan en düşük maliyetli `u` düğümü çekildiğinde, komşu `v` düğümlerine giden kenarlar **Gevşetilir (Edge Relaxation)**: eğer `dist[u] + weight(u, v) < dist[v]` ise `dist[v]` güncellenir ve `v` kuyruğa eklenir. A* algoritmasında `h(n)` gerçek kalan mesafeyi asla aşmazsa (**Admissible Heuristic** — ör. kuş uçuşu mesafe), hedef düğüm kuyruktan çekildiği anda bulunan yolun en kısa olduğu matematiksel olarak kesindir.\n\n**Ölçek ve Pratik Etki:** Binary Min-Heap ile Dijkstra `O((V + E) log V)` zamanda çalışır. Kıta ölçeğindeki yol haritalarında (milyonlarca kavşak) A* tek başına bile yavaş kalabileceği için navigasyon motorları A*’ı **Çift Yönlü Arama (Bidirectional Search)** veya önceden hesaplanmış **Contraction Hierarchies** kısayollarıyla birleştirir. Negatif kenar ağırlıkları varsa (ör. finansal arbitraj) Dijkstra bozulur ve `O(V * E)` maliyetli **Bellman-Ford** gerekir.',
        en: '**Core Mechanism:** On graphs with non-negative edge weights (`w >= 0`), **Dijkstra** uses a **Min-Heap (Priority Queue)** to pop the lowest-cost frontier vertex at each step. **A*** modifies the heap priority to `f(n) = g(n) + h(n)`, summing exact distance traveled `g(n)` with a goal-directed heuristic `h(n)`.\n\n**Under the Hood Step-by-Step:** Whenever node `u` is popped from the heap, each outgoing edge `(u, v)` is **relaxed**: if `dist[u] + weight(u, v) < dist[v]`, we record the cheaper path and push `v` into the heap. In A*, as long as `h(n)` never overestimates the true remaining cost (**Admissible**), popping the goal guarantees global optimality.\n\n**Scale & Practical Impact:** With a binary heap, Dijkstra runs in `O((V + E) log V)`. Because continent-scale road networks have tens of millions of intersections, routing engines accelerate A* using **Bidirectional Search** or precomputed **Contraction Hierarchies**. If edges can hold negative weights (such as currency arbitrage), Dijkstra fails and you must use **Bellman-Ford** (`O(V * E)`).',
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
        tr: 'Bir metnin geçerli bir e-posta adresi olup olmadığını veya binlerce satırlık sunucu kaydının içinde tarih saat kalıbı geçip geçmediğini `if` bloklarıyla tek tek kontrol etmek tam bir eziyettir. **Düzenli İfadeler (Regex)**, "en az bir harf, sonra `@`, sonra nokta" gibi metin kurallarını tek bir kısa kalıba sığdırır.\n\nSen `^[a-z0-9]+@` gibi bir ifade yazdığında bilgisayar bunu sihirli bir biçimde tahmin etmez; arka planda o kalıbı karakter karakter okuyan minik bir **Durum Makinesine (FSM)** dönüştürür. Her gelen harf makineyi bir sonraki aşamaya taşır; kurala uymayan ilk karakterde makine durup reddeder.\n\nBu sayede hem kullanıcı formlarında anında doğrulama yaparsın hem de dev kod tabanlarında saniyeler içinde arama yapan araçları anlayabilirsin.',
        en: 'Checking whether a string is a valid email or pulling timestamps out of giant log files using manual `if` loops quickly becomes messy and error-prone. **Regular Expressions (Regex)** compress text-matching rules into a compact pattern.\n\nWhen you write a pattern like `^[a-z0-9]+@`, the runtime compiles it behind the scenes into a tiny **Finite State Machine** that consumes your string one character at a time. Each matching character advances the machine toward an accepting state, while any rule violation rejects immediately.\n\nThat underlying state-machine engine explains both why tools like `grep` can scan gigabytes in seconds and why poorly written patterns can occasionally stall a server.',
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
        tr: '**Temel Mekanizma:** Her düzenli ifade teorik olarak bir **Belirsiz Sonlu Otomata (NFA — Nondeterministic Finite Automaton)** ile temsil edilir ve istenirse eşdeğer bir **Belirli Sonlu Otomata’ya (DFA — Deterministic Finite Automaton)** dönüştürülebilir. İki motor ailesi burada iki farklı yol izler: **DFA / Thompson NFA** motorları (Google RE2, Rust `regex`, Go `regexp`) ve **Backtracking NFA** motorları (JavaScript, Python `re`, Java, PCRE).\n\n**Perde Arkasında Adım Adım:** Bir **DFA** motoru aynı anda aktif olabilecek tüm olası durumları paralel takip eder; geri dönüp (Backtrack) tekrar deneme yapmadığı için her karakter tam olarak bir kez okunur ve süre daima `O(n)` doğrusal kalır. Buna karşın **Backtracking NFA** motorları tek bir yolu dener, başarısız olursa bir önceki dallanma noktasına geri dönüp başka bölme kombinasyonları dener.\n\n**Ölçek ve Pratik Etki:** Backtracking motorları `\\1` (Backreference) ve `(?<=...)` (Lookbehind) gibi güçlü sözdizimleri sunsa da `(a+)+` gibi belirsiz tekrarlar içeren bir kalıp, kötü niyetli 30 karakterlik bir girdiyle `O(2ⁿ)` adıma çıkıp tek iş parçacıklı sunucuyu tamamen kilitleyebilir (**ReDoS**). Güvenlik duvarları ve yüksek trafikli API’lerde bu yüzden doğrusal zaman garantili DFA motorları tercih edilir.',
        en: '**Core Mechanism:** Every regular expression translates into a **Nondeterministic Finite Automaton (NFA)**, which can also be simulated or converted into a **Deterministic Finite Automaton (DFA)**. Production regex libraries fall into two camps: linear-time **DFA / Thompson NFA** engines (Google RE2, Rust `regex`, Go `regexp`) and **Backtracking NFA** engines (JavaScript, Python `re`, PCRE).\n\n**Under the Hood Step-by-Step:** A DFA / Thompson NFA tracks the set of all active states simultaneously in a single forward pass—never stepping backward—guaranteeing `O(n)` worst-case runtime regardless of input. A Backtracking NFA instead tries one match branch greedily and, if it fails later in the string, unwinds to previous choice points to retry alternative splits.\n\n**Scale & Practical Impact:** Backtracking unlocks conveniences like lookbehinds and backreferences (`\\1`), yet nested quantifiers like `(a+)+` can trigger `O(2ⁿ)` catastrophic backtracking (**ReDoS**), allowing a 30-byte payload to freeze a Node.js event loop. High-throughput log pipelines and WAFs rely on DFA engines to eliminate ReDoS risk.',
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
        tr: 'Alan Turing 1936’da, daha ortada tek bir elektronik bilgisayar bile yokken çarpıcı bir düşünce deneyi kurdu: Sonsuz uzunlukta bir kâğıt şerit, şeridi okuyup yazabilen bir kafa ve basit bir kurallar tablosuyla evrendeki her matematiksel hesap yapılabilir mi? Cevap **Evet!** Bugünkü en hızlı süper bilgisayar bile temel hesaplama gücü açısından bu hayali makineden daha fazlasını yapamaz.\n\nAncak Turing bu modelle birlikte bilgisayar biliminin en büyük sınırını da kanıtladı: **Durma Problemi (Halting Problem)**. Başka herhangi bir programın kodunu okuyup "Bu kod sonsuz döngüye girer mi yoksa bir gün durur mu?" sorusunu her durumda %100 doğru yanıtlayan evrensel bir program yazmak matematiksel olarak imkansızdır.\n\nBu yüzden kod editörlerin veya derleyicilerin seni her mantık hatasından otomatik kurtaramaz; belirli noktalarda muhafazakâr uyarılar verip sınırı yazılımcıya bırakmak zorundadır.',
        en: 'Back in 1936—before electronic computers even existed—Alan Turing imagined a minimalist machine: an infinitely long paper tape, a read/write head, and a simple table of rules. Surprisingly, this **Turing Machine** can compute anything that today’s fastest supercomputers can compute.\n\nYet Turing also used this blueprint to prove a permanent boundary known as the **Halting Problem**: it is mathematically impossible to write one universal analyzer that inspects *any* arbitrary program and always predicts with 100% accuracy whether it will finish or loop forever.\n\nThat limitation is not a temporary hardware flaw—it is a fundamental law of logic. It explains why linters, compilers, and security scanners must sometimes be conservative or set strict time limits instead of guaranteeing perfect static foresight.',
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
        tr: '**Temel Mekanizma:** Bir programlama dilinin veya sistemin **Turing-Complete** olması, sınırsız bellek varsayımı altında herhangi bir Turing Makinesi’ni taklit edebilecek kadar ifade gücüne (koşullu dallanma + keyfi döngü/özyineleme + bellek yazma) sahip olması demektir. **Church-Turing Tezi**, sezgisel olarak "algoritmayla hesaplanabilen" her şeyin bir Turing Makinesi ile hesaplanabileceğini ifade eder.\n\n**Perde Arkasında Adım Adım:** Halting Problem’in köşegenleştirme (Diagonalization) kanıtı yalnızca durmayı değil, **Rice Teoremi** aracılığıyla programların çalışma anı davranışına dair neredeyse tüm genel soruları (ör. "Bu kod asla Null hatası vermez mi?", "Bu iki program her girdide aynı çıktıyı üretir mi?") **Karar Verilemez (Undecidable)** kılar. Bu yüzden TypeScript veya Rust gibi statik tip denetleyicileri tam karar veremeyecekleri güvenli belirsizliklerde bile kodu reddeder (**Sound Approximation**).\n\n**Ölçek ve Pratik Etki:** Dışarıdan gelen kodları çekirdek içinde veya blokzincirde çalıştırırken sonsuz döngü sistemi kilitleyebilir. Bu riski aşmak için **Linux eBPF Verifier** döngü sınırlarını statik olarak kanıtlayamadığı kodları yüklemez; **Ethereum EVM** her komuta "Gas" ücreti keserek yakıt bitince yürütmeyi zorla durdurur; TypeScript derleyicisi ise tip çözümlemede derinlik sınırı uygular.',
        en: '**Core Mechanism:** A language or instruction set is **Turing-Complete** if, given unbounded memory, it can simulate any Turing Machine (requiring conditional branching and arbitrary loops or recursion). By the **Church-Turing Thesis**, any function computable by an algorithm is computable by a Turing Machine.\n\n**Under the Hood Step-by-Step:** Via Cantor’s diagonalization argument, the Halting Problem extends via **Rice’s Theorem** to show that virtually any non-trivial question about what an arbitrary program does at runtime—such as "can this line ever throw?" or "are these two functions identical on all inputs?"—is **undecidable**. Static analyzers and type checkers therefore enforce conservative sound rules, preferring occasional false alarms over letting unsafe code slip past.\n\n**Scale & Practical Impact:** Running untrusted user logic inside OS kernels or blockchains cannot rely on halting prediction. Instead, **Linux eBPF** restricts programs so its verifier can prove termination statically, **Ethereum EVM** charges per-opcode **Gas** to force termination when funds run dry, and compilers cap recursive type-instantiation depth.',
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
        tr: 'Bir projeye başlarken "ödeme al, stok düş, fatura kes, e-posta at" gibi tüm işleri tek bir dev fonksiyonun içine yazmak başta kolay görünür. Ama müşteri "artık kredi kartı yanında cüzdanla da ödeme yapılsın" dediğinde, o dev fonksiyonun içine girip her `if/else` satırını kurcalarken başka bir yeri kırmak çok kolaydır.\n\n**SOLID İlkeleri** ve **Tasarım Desenleri (Design Patterns)**, yazılımcıların yıllar içinde aynı hatalardan çıkardığı pratik kurallardır. Her modüle yalnızca tek bir sorumluluk ver (**Single Responsibility**), yeni bir ödeme yöntemi eklemek istediğinde eski kodu bozmak yerine yeni bir eklenti gibi tak (**Open/Closed**) ve dış servislere doğrudan bağlanmak yerine ortak bir sözleşmeye dayan (**Dependency Inversion**).\n\nBu kuralları birer dogma gibi değil, kodu korkmadan değiştirebilmeni sağlayan pratik araçlar olarak kullandığında hem yeni özellik eklemek hızlanır hem de test yazmak zahmetsizleşir.',
        en: 'When building an early prototype, stuffing payment charging, inventory updates, invoicing, and emailing into one giant function feels fast. Months later, when the business asks to add a second payment provider, touching that giant function risks breaking invoices and emails at the same time.\n\n**SOLID Principles** and **Design Patterns** capture decades of hard-won solutions to this exact pain. Give every module one clear reason to change (**Single Responsibility**), support new variants by plugging in fresh extensions instead of hacking core logic (**Open/Closed**), and talk through abstract contracts instead of hardcoding specific vendors (**Dependency Inversion**).\n\nUsed pragmatically rather than dogmatically, these patterns let teams add features confidently and swap real databases or APIs with instant test doubles.',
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
        tr: '**Temel Mekanizma:** **SOLID** beş modülerlik kuralının kısaltmasıdır: **S**ingle Responsibility (tek değişim nedeni), **O**pen/Closed (genişlemeye açık, mevcut kodu bozmaya kapalı), **L**iskov Substitution (alt türlerin üst türün sözleşmesini bozmadan yerine geçebilmesi), **I**nterface Segregation (şişkin tek arayüz yerine küçük odaklı arayüzler) ve **D**ependency Inversion (yüksek seviyeli iş mantığının alt seviye sürücülere değil soyut arayüzlere bağlanması).\n\n**Perde Arkasında Adım Adım:** Günlük sistemlerde en yüksek getiriyi üç tasarım deseni sağlar: **Strategy Pattern**, kargo ücreti veya kimlik doğrulama gibi değişebilen algoritmaları aynı arayüz arkasına alır (`auth.verify()`). **Observer / Pub-Sub**, bir olay gerçekleştiğinde (ör. sipariş onaylandı) birbirini tanımayan dinleyicileri gevşek bağlı biçimde tetikler. **Factory & Dependency Injection** ise nesne oluşturma ayrıntısını iş mantığından ayırarak testlerde gerçek Postgres yerine bellek içi sahte (In-Memory Fake) geçebilmeni sağlar.\n\n**Ölçek ve Pratik Etki:** İyi uygulanmış SOLID sınırları, bir modül değiştiğinde yeniden derlenecek veya test edilecek alanı daraltır. Tersine, yalnızca tek bir somut sınıfı olan her yardımcı işlevin önüne gereksiz `IService` ve `AbstractFactory` eklemek kodu okunmazlaştırır; desenler yalnızca gerçekten değişen eksenler (Axes of Change) için seçilmelidir.',
        en: '**Core Mechanism:** **SOLID** summarizes five modularity guidelines: **S**ingle Responsibility (one cohesive reason to change), **O**pen/Closed (extend via new implementations without modifying tested core code), **L**iskov Substitution (subtypes honor parent invariants), **I**nterface Segregation (small focused contracts over bloated interfaces), and **D**ependency Inversion (business policy depends on abstractions, not concrete I/O drivers).\n\n**Under the Hood Step-by-Step:** Three classic patterns carry most real-world value. **Strategy** encapsulates interchangeable algorithms (tax rules, OAuth providers) behind one uniform call. **Observer / Pub-Sub** broadcasts domain events so producers stay decoupled from downstream subscribers. **Factory & Dependency Injection** move concrete object wiring to startup so tests inject fast in-memory fakes.\n\n**Scale & Practical Impact:** Applying these seams along real axes of change shrinks blast radius during refactors and keeps unit tests fast. Conversely, wrapping single-implementation helpers in `AbstractFactoryProvider` layers hurts readability—apply patterns only where real variation or test isolation demands them.',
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
        tr: 'JavaScript, Python, Java veya Go ile kod yazarken yeni bir liste ya da kullanıcı nesnesi oluşturursun ama işi bitince onu belleğinden silmek için tek satır komut yazmazsın. Peki kullanılmayan binlerce nesne birikip bilgisayarın belleğini (RAM) neden doldurmuyor? Çünkü arka planda görünmez bir temizlikçi çalışıyor: **Çöp Toplayıcı (Garbage Collector — GC)**.\n\nBu temizlikçi neyin çöp olduğuna nasıl karar verir? İki yaygın yöntem vardır. İlki **Referans Sayma (Reference Counting)**: her nesnenin üstünde "beni şu an kaç yer kullanıyor?" sayacı tutulur, sayaç sıfıra indiği an nesne silinir. İkincisi **İşaretle ve Süpür (Mark-and-Sweep)**: temizlikçi elinde aktif değişkenlerin listesiyle yola çıkar, bu değişkenlerden zincirleme ulaşabildiği her canlı nesneyi işaretler; geri kalan sahipsiz her şeyi çöpe atar.\n\nBu sayede yanlış belleği erken silme veya uygulamayı çökertme riskinden kurtulursun; karşılığında ise biraz daha fazla RAM ve temizlik sırasında çok kısa duraksamalar ödersin.',
        en: 'When writing JavaScript, Python, Java, or Go, you create objects and arrays freely without ever writing a `free()` call when you are done. Why doesn’t RAM fill up instantly? An invisible runtime janitor—the **Garbage Collector (GC)**—finds and reclaims memory you can no longer reach.\n\nCleaners decide what is trash in two main ways. **Reference Counting** tracks how many variables point to an object and deletes it the instant that count hits zero. **Mark-and-Sweep** starts from active Stack variables, traces every reachable link to mark live objects, and sweeps away everything left unmarked.\n\nAutomatic GC eliminates dangling-pointer crashes and manual cleanup bugs, trading a modest slice of extra RAM and occasional brief collector work for much safer, faster development.',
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
        tr: '**Temel Mekanizma:** **Reference Counting** (Swift ARC, CPython) her atamada nesne sayacını artırıp azaltır; bellek anında iade edilir fakat `A -> B -> A` biçimindeki **Döngüsel Referansları (Reference Cycles)** tek başına çözemez (CPython bunun için ek bir döngü toplayıcı, Swift ise `weak` anahtar sözcüğü kullanır). **Tracing GC** (JVM, V8, Go) ise ulaşılabilirlik (Reachability) grafını gezerek döngüleri de otomatik toplar.\n\n**Perde Arkasında Adım Adım:** Modern Tracing motorları **Zayıf Kuşak Hipotezi’ne (Weak Generational Hypothesis)** dayanır: "Oluşturulan nesnelerin %85-95’i çok kısa ömürlüdür." Bu yüzden bellek **Young Generation (Nursery)** ve **Old Generation** olarak bölünür. Young alanı dolduğunda toplayıcı hayatta kalan az sayıdaki nesneyi bitişik yeni bir alana kopyalar (Scavenge / Minor GC) ve eski alanın tamamını tek hamlede sıfırlar. Uzun yaşayan nesneler ise Old kuşağına terfi ettirilir.\n\n**Ölçek ve Pratik Etki:** Klasik toplayıcılar tüm uygulama iş parçacıklarını durdurup (**Stop-the-World**) tarama yaparken gecikme sıçramalarına (10–200 ms) neden olurdu. Günümüzdeki **Tri-Color Concurrent Marking** (Go GC, JVM ZGC, V8 Orinoco) algoritmaları işaretlemeyi uygulama çalışırken arka planda paralel yürüterek duraksamaları 1 milisaniyenin altına indirir; ancak bunun bedeli olarak yaklaşık %15-30 ek CPU ve yeterli boş RAM payı (Heap Headroom) gerekir.',
        en: '**Core Mechanism:** **Reference Counting** (Swift ARC, CPython) increments and decrements per-object counts deterministically, freeing immediately at zero—yet leaks **reference cycles** (`A <-> B`) unless paired with `weak` references or a backup cycle detector. **Tracing GC** (V8, JVM, Go) traverses the object reachability graph from roots, reclaiming cycles naturally.\n\n**Under the Hood Step-by-Step:** High-throughput collectors exploit the **Weak Generational Hypothesis**: roughly 90% of objects die shortly after creation. Runtimes split the Heap into a small **Young Generation** and a larger **Old Generation**. Minor collections run frequently on the small nursery, copying the few surviving objects into contiguous memory and wiping the nursery clean in milliseconds, while long-lived objects promote to Old space.\n\n**Scale & Practical Impact:** Early stop-the-world collectors paused all app threads for tens or hundreds of milliseconds during sweeps. Modern **Tri-Color Concurrent Collectors** (Go, JVM ZGC, V8 Orinoco) trace and compact concurrently alongside app threads to hold pauses under ~1 ms, trading ~15–30% extra background CPU and RAM headroom for smooth tail latency.',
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
        tr: 'Sistem programlamada yıllardır iki seçenek arasında sıkışıp kalırdık: Ya C/C++ gibi son sürat hız alıp belleği elle yönetirken yanlışlıkla silinmiş bir adresi okuyarak güvenlik açığı üretirsin, ya da Java/Go gibi bir Çöp Toplayıcı (GC) kullanıp hız ve bellekten biraz taviz verirsin.\n\n**Rust**, üçüncü ve dahiyane bir yol sundu: **Sahiplik (Ownership)** ve **Ödünç Alma (Borrowing)**. Kuralı oldukça basittir: bellekteki her verinin yalnızca tek bir **Sahibi** vardır ve bu sahip görevini bitirip kapsamdan çıktığı an veri otomatik silinir. Veriyi kopyalamadan başka bir fonksiyona göstermek istersen ona **Ödünç** verirsin.\n\nAncak ödünç verirken katı bir trafik kuralı işler: aynı anda ya istediğin kadar kişi yalnızca **okuyabilir (`&T`)**, ya da yalnızca **tek bir kişi değiştirebilir (`&mut T`)**. Böylece program daha çalışmaya başlamadan iki yerin aynı anda veriyi bozması imkansız hale gelir.',
        en: 'For decades, systems programming forced a tough choice: use C/C++ for raw speed and risk devastating Use-After-Free or Data Race bugs, or adopt a Garbage Collector like Java/Go and accept extra RAM overhead and pause jitter.\n\n**Rust** introduced a third path: **Ownership** and **Borrowing** checked entirely at compile time. Every value in memory has exactly one **Owner**, and the instant that owner leaves scope, its memory is freed deterministically—with zero runtime GC.\n\nWhen another function needs access without taking ownership, you lend a reference under one strict rule: allow either **any number of shared readers (`&T`)** OR **one exclusive mutable writer (`&mut T`)**, never both at the same moment.',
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
        tr: '**Temel Mekanizma:** Rust’ın bellek modeli **RAII (Resource Acquisition Is Initialization)**, **Move Semantics** ve derleyicinin **Ödünç Denetleyicisi (Borrow Checker)** üzerine kuruludur. Bir değeri başka bir değişkene atadığında kopyalama yerine sahiplik aktarılır (**Move**); böylece eski değişken üzerinden artık o belleğe erişilemez ve **Double Free** hatası yapısal olarak ortadan kalkar.\n\n**Perde Arkasında Adım Adım:** Derleyici her referans için bir **Yaşam Süresi (Lifetime — `’a`)** çıkarımı yapar ve iki garantiyi matematiksel olarak kanıtlar: 1) Hiçbir referans, işaret ettiği veriden daha uzun yaşayamaz (sıfır **Dangling Pointer**); 2) Aynı bellek adresine aynı anda hem yazan hem okuyan iki referans var olamaz (sıfır **Data Race**). Bu denetimler tamamen derleme aşamasında bittiği için üretilen makine kodunda ek sayaç veya GC maliyeti yoktur (**Zero-Cost Abstraction**).\n\n**Ölçek ve Pratik Etki:** Büyük C/C++ kod tabanlarında (Chrome, Windows, Android) kritik güvenlik açıklarının yaklaşık %70’i bellek güvenliği hatalarından kaynaklanır. Rust bu sınıfı derleme anında kapattığı için Linux çekirdeği, Cloudflare Pingora vekil sunucuları ve Ruff/uv gibi yüksek hızlı geliştirici araçları C/C++ hızında ama güvenli biçimde yazılabilmektedir.',
        en: '**Core Mechanism:** Rust combines **RAII (Resource Acquisition Is Initialization)**, **Move Semantics**, and a static **Borrow Checker**. Assigning a heap-owning value moves ownership instead of copying pointers—invalidating the old binding at compile time so Double-Free becomes impossible.\n\n**Under the Hood Step-by-Step:** During compilation, the Borrow Checker infers **Lifetimes** for every reference to prove two invariants: no reference outlives the value it points to (preventing dangling pointers), and mutable aliasing is forbidden (`&mut T` cannot coexist with any other `&T` or `&mut T`), eliminating data races statically. Once verified, all checks vanish—yielding native machine code with zero runtime GC overhead.\n\n**Scale & Practical Impact:** Studies from Microsoft, Google, and Mozilla show roughly 70% of high-severity security CVEs in large C/C++ codebases stem from memory safety bugs. By blocking those bugs before a binary runs, Rust powers production infrastructure like Linux kernel drivers, Cloudflare’s Pingora proxy, and ultra-fast developer tools like `uv` and `ruff`.',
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
        tr: 'Ekrana `2 + 3 * 4` yazdığında bilgisayar bunu soldan sağa düz bir yazı gibi okumaz; çarpmanın toplamadan önce yapılması gerektiğini anlayan dallı bir **Soyut Sözdizimi Ağacı (AST)** kurar. Kodun yapısını anlamanın ilk adımı da budur—hatta kod biçimlendiriciler ve hata denetleyiciler de bu ağaç üzerinde gezer.\n\nPeki JavaScript veya Java gibi diller, önceden tamamen derlenmeden nasıl bu kadar hızlı çalışır? Burada **Bytecode** ve **JIT (Just-In-Time — Tam Zamanında Derleme)** devreye girer. Motor, kodu önce hızlıca başlatılabilen kompakt bir ara koda (Bytecode) çevirip çalıştırmaya başlar.\n\nProgram çalışırken motor gizlice izler: "Şu döngü 10.000 kez çalıştı ve hep tam sayı alıyor!" Bunu fark ettiği an yalnızca o sıcak kısmı (**Hot Path**) anında işlemcinin kendi makine diline derler; böylece hem hızlı başlangıç hem de yüksek hız aynı anda elde edilir.',
        en: 'When you write `2 + 3 * 4`, a computer does not read it left-to-right as flat text; it builds a tree (**Abstract Syntax Tree — AST**) showing that multiplication binds tighter than addition. Linters, formatters, and compilers all analyze your code by walking this tree.\n\nSo how do dynamic languages like JavaScript or Python—and managed platforms like Java—run fast without compiling a full native binary upfront? They rely on **Bytecode** and **JIT (Just-In-Time) Compilation**: convert the AST into compact bytecode to start executing right away.\n\nAs the program runs, a profiler watches which loops execute thousands of times (**Hot Paths**). The JIT compiler translates just those busy functions on the fly into raw CPU instructions, giving you fast startup plus near-native steady-state speed.',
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
        tr: '**Temel Mekanizma:** Çok katmanlı (Tiered) sanal makineler hızlı başlangıç ile en yüksek yürütme hızı arasındaki çelişkiyi kademeli derlemeyle çözer. Kaynak kod önce **AST**’ye ayrıştırılır, ardından stack veya register tabanlı kompakt **Bytecode** üretilir ve çalışma anı profiline göre **Baseline JIT** ve **Optimizing JIT** katmanlarına yükseltilir.\n\n**Perde Arkasında Adım Adım:** Örneğin V8 motorunda kod ilk olarak **Ignition** yorumlayıcısında Bytecode olarak çalışır ve her fonksiyon çağrısında **Inline Cache (IC)** üzerinden gözlemlenen veri tipleri kaydedilir. Bir fonksiyon ısındığında **Maglev** veya **TurboFan** derleyicisi, "buraya hep `{ x, y }` şekilli sayı nesneleri geliyor" varsayımıyla (**Speculative Optimization**) makine kodu üretir. Eğer sonradan o fonksiyona beklenmedik bir metin veya farklı şekilli nesne gelirse, motor **Deoptimization (Bailout)** yaparak güvenle Bytecode’a geri düşer.\n\n**Ölçek ve Pratik Etki:** Uzun süre açık kalan sunucular ve tarayıcılar birkaç saniye içinde ısındığı için JIT profil bilgisiyle bazen statik AOT derlemenin bile yakalayamayacağı özelleşmiş optimizasyonlar yapabilir. Buna karşın kısa ömürlü CLI komutları veya Serverless fonksiyonlar JIT ısınmasına fırsat bulamadan bittiği için Go/Rust gibi AOT ikili dosyaları ya da önceden Bytecode/Snapshot ısıtan V8/JVM teknikleri daha uygundur.',
        en: '**Core Mechanism:** Tiered virtual machines bridge fast startup and peak execution speed by escalating code through compilation tiers. Source code parses into an **AST**, lowers into compact register- or stack-based **Bytecode**, and promotes hot paths into **Baseline** and **Optimizing JIT** compilers.\n\n**Under the Hood Step-by-Step:** In V8, **Ignition** executes bytecode immediately while recording observed argument types and object shapes via **Inline Caches**. Once a loop crosses a call threshold, **Maglev** and **TurboFan** emit **speculative** native machine code assuming those observed types keep holding. If an unexpected type arrives later, V8 safely triggers **Deoptimization**, jumping back to bytecode without crashing.\n\n**Scale & Practical Impact:** In long-lived APIs and browsers, runtime type feedback enables aggressive inlining and specialization that rivals AOT speed. However, JIT engines pay memory and warm-up CPU costs—meaning short-lived CLI tools and cold-start serverless functions generally perform better with AOT binaries (Go/Rust) or pre-warmed heap snapshots.',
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
        tr: 'Birçok kişi Git’te yeni bir dal (`git branch yeni-ozellik`) açtığında bilgisayarın tüm proje klasörünü kopyaladığını sanır. Oysa Git’te bir dal sadece tek bir kayıt noktasının (Commit) üzerine yapıştırılmış küçük bir isim etiketidir; `HEAD` ise o an hangi etiketin üstünde durduğunu gösteren yer imidir.\n\nEkip arkadaşların `main` dalında ilerlerken sen kendi dalında işini bitirdin; şimdi iki yolu birleştirmenin iki farklı yolu vardır. **Merge**, iki dalın ucunu yeni bir birleştirme düğümüyle birbirine bağlar ve "kim, ne zaman ayrıldı ve nerede buluştu?" tarihçesini olduğu gibi saklar.\n\n**Rebase** ise senin yaptığın değişiklikleri yerinden söküp `main`’in en güncel ucuna sırayla yeniden uygular. Böylece proje geçmişi sanki her şey tek bir düz çizgide yapılmış gibi tertemiz görünür—fakat geçmişi yeniden yazdığı için dikkatli kullanılmalıdır.',
        en: 'Many developers assume running `git branch feature` copies the entire project folder. In reality, a Git branch is just a tiny 41-byte sticky note pointing to one commit, and `HEAD` simply tracks which sticky note you currently have checked out.\n\nWhen teammates advance `main` while you work on `feature`, you have two ways to reunite them. **Merge** creates a new junction commit tying both branches together, preserving the exact timeline of parallel work.\n\n**Rebase** lifts your feature commits off their old base and replays them cleanly on top of the latest `main`. History reads like a crisp straight line—yet because replaying creates brand-new commit IDs, rebasing requires care on shared branches.',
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
        tr: '**Temel Mekanizma:** Git’te her commit yalnızca dosya ağacının (`tree`) değil, aynı zamanda **ebeveyn commit hash’lerinin (`parent`)** de kriptografik SHA özetiyle kimliklenir. Dolayısıyla bir commit’in içeriği tek harf değişmese bile ebeveyni değiştiğinde kimliği (Commit ID) tamamen değişir.\n\n**Perde Arkasında Adım Adım:** `git merge` çalıştırdığında Git iki dalın ortak atasını (**Merge Base**) bulur, üç yollu fark (3-Way Merge) uygular ve iki ebeveyni birden gösteren yeni bir Merge Commit oluşturarak **DAG**’ı birleştirir. `git rebase main` ise ortak atadan sonraki senin commit’lerini yama (Diff) olarak çıkarır, `main` ucuna gider ve bunları tek tek yeniden uygulayarak yepyeni hash’lere sahip yeni commit düğümleri üretir.\n\n**Ölçek ve Pratik Etki:** Paylaşılmış bir dalı (`main` veya ortak PR dalı) rebase edersen senin lokalindeki hash’ler ekip arkadaşlarınınkilerden kopar ve geçmiş çatışır. Bu nedenle altın kural şudur: Yalnızca kendi özel feature dallarını paylaşmadan önce `rebase` ile güncelle; ana dallara birleştirirken **Merge** veya **Squash & Merge** kullan, zorunlu itme gerektiğinde ise başkasının yeni commit’ini ezmemek için `--force` yerine `--force-with-lease` kullan.',
        en: '**Core Mechanism:** Every Git commit hash is computed from both its directory snapshot (`tree`) and its **parent commit IDs**. Because parent hashes are baked into the child’s identity, changing a commit’s base automatically produces brand-new commit hashes.\n\n**Under the Hood Step-by-Step:** `git merge` locates the **Merge Base** (common ancestor), runs a 3-way merge of changes, and writes a new commit listing two parents in the **DAG**. By contrast, `git rebase main` extracts each of your commits since the merge base as patches, resets to the tip of `main`, and reapplies them one-by-one—minting new commit objects with new SHA IDs.\n\n**Scale & Practical Impact:** Rebasing commits that teammates already pulled diverges local histories and causes painful duplicate conflicts. Follow the golden rule: rebase only your private feature branches to stay up to date, use Merge or Squash-and-Merge when landing PRs onto `main`, and if updating a private PR branch after a rebase, always use `git push --force-with-lease` (never bare `--force`), with `git reflog` as your local safety net.',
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
        tr: 'Bir yazılım ürününe başlarken bütün özellikleri (Kullanıcı, Sipariş, Ödeme) tek bir uygulamanın içinde ama ayrı klasör ve kurallarla tutmak (**Modüler Monolit**) işleri çok kolaylaştırır. Tüm parçalar aynı bilgisayarda çalıştığı için bir modül diğerini çağırdığında işlem nanosaniyeler içinde biter ve hepsi aynı veritabanı işleminde güvenle güncellenir.\n\nAncak şirket büyüyüp yüzlerce yazılımcı aynı kod tabanında çalışmaya başladığında, ödeme ekibinin küçücük bir hatası tüm uygulamanın yayına çıkışını engelleyebilir. İşte burada sistemi ağ üzerinden konuşan bağımsız uygulamalara bölme fikri (**Mikroservisler**) devreye girer.\n\nNe var ki mikroservisler bedava değildir: eskiden bellek içi tek bir fonksiyon çağrısı olan işlem artık ağdan giden, gecikebilen veya yarı yolda kesilebilen bir kurye yolculuğuna dönüşür. Bu yüzden çoğu proje için doğru yol önce temiz bir Modüler Monolit kurmak, gerçekten gerektiğinde parçalamaktır.',
        en: 'When starting a software product, keeping modules like Users, Orders, and Billing inside one deployable app with clean internal boundaries (**Modular Monolith**) makes life dramatically simpler. Modules talk in nanoseconds inside the same memory space and share reliable database transactions.\n\nEventually, if an organization grows to dozens of teams pushing code daily, coordinating one shared release train can slow everyone down—or one heavy video-encoding module might need different servers from checkout. Splitting into **Microservices** lets teams deploy and scale independently.\n\nYet that freedom carries a steep tax: fast in-memory calls become unreliable network trips across HTTP, gRPC, or queues, and simple rollbacks require distributed coordination. Most teams move fastest by starting with a Modular Monolith and extracting services only where real bottlenecks prove it.',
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
        tr: '**Temel Mekanizma:** **Modüler Monolit**, tek bir dağıtım birimi (Deployable Artifact) içinde katı modül sınırları ve açık arayüzlerle çalışır; **Mikroservisler** ise her iş alanını (Bounded Context) kendi bağımsız süreci, dağıtım hattı ve **kendi özel veritabanıyla (Database-per-Service)** ayırır.\n\n**Perde Arkasında Adım Adım:** Monolitte bir sipariş akışı tek bir yerel ACID `BEGIN ... COMMIT` işlemiyle korunur ve modüller arası çağrı ~10–100 nanosaniyedir. Mikroservislerde ise her ağ sıçraması serileştirme, TLS ve yönlendirme nedeniyle ~1–10 milisaniye (10.000 kat daha yavaş) ekler; dahası servislerden biri yanıt vermezse diğerlerini devirmemesi için **Circuit Breaker**, **Retry with Backoff**, **Saga / Outbox** ve **OpenTelemetry Dağıtık İzleme (Distributed Tracing)** gerekir.\n\n**Ölçek ve Pratik Etki:** Mikroservisler aslında performans optimizasyonu değil, **Conway Yasası** gereği birbirinden bağımsız yayın yapmak isteyen büyük organizasyonların ve çok farklı donanım ihtiyacı olan iş yüklerinin (ör. GPU ağırlıklı ML servisi ile hafif CRUD API’nin ayrılması) aracıdır. Küçük ekiplerde mikroservise erken geçmek, özellik hızını düşüren ağır bir operasyonel yük yaratır.',
        en: '**Core Mechanism:** A **Modular Monolith** enforces strict module boundaries inside one deployable binary sharing one database, whereas **Microservices** split each Bounded Context into its own process, release pipeline, and private **Database-per-Service**.\n\n**Under the Hood Step-by-Step:** Inside a monolith, cross-module calls take ~10–100 nanoseconds and multi-table updates stay safe inside one ACID transaction. Across microservices, each call crosses the network (serialization, TLS, load balancing—taking ~1–10 milliseconds) and can partially fail, requiring **Circuit Breakers**, **Exponential Backoff Retries**, **Saga/Outbox** workflows, and **Distributed Tracing (OpenTelemetry)** to debug.\n\n**Scale & Practical Impact:** Microservices solve organizational scaling (**Conway’s Law**—letting large teams deploy without stepping on each other) and asymmetric resource scaling (isolating GPU video workers from checkout APIs). Adopting them prematurely in a small team adds heavy DevOps and distributed-consistency drag without proportional benefit.',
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

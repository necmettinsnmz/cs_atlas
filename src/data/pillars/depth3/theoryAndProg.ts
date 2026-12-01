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
        tr: 'Günlük hayatımızdaki kararların çoğu aslında basit evet-hayır koşullarına dayanır: "Yağmur yağıyorsa VE yanında şemsiye yoksa ıslanırsın" ya da "Bina kapısı kartla VEYA şifreyle açılır." Bilgisayarların içindeki milyarlarca anlık karar da yalnızca dört temel mantık kapısından örülür: her iki şartın birden sağlanmasını isteyen `AND`, en az birinin yettiği `OR`, sonucu tersine çeviren `NOT` ve yalnızca tek birinin doğru olmasını şart koşan `XOR`.\n\nKoşullar birbiri içine geçtikçe insan zihni kolayca yanılır. Özellikle "kullanıcı hem engelli değil hem de deneme süresi bitmiş değil" gibi birden fazla olumsuzluğu birleştirip tersine çevirmek zorunda kaldığımızda, sezgisel tahminler çoğu zaman yanlış kapıyı açar.\n\n**Boolean Cebri** ve **Doğruluk Tabloları**, bu karmaşık kuralları hatasız sadeleştirmenin ve her doğru-yanlış kombinasyonunu kör nokta bırakmadan sınamanın şaşmaz yöntemidir. Doğruluk tablosu, tüm olası girdileri satır satır yazarak hangi durumda ne olacağını kesinleştirir.\n\nBu kurallar uygulandığında yalnızca kullanıcı yetkilendirme ekranları ve arama filtreleri hatasız kalmaz; aynı zamanda işlemcilerin içindeki fiziksel silikon devreler daha az parçayla aynı hesabı yaparak daha hızlı ve daha serin çalışır.',
        en: 'Everyday choices run on straightforward true-or-false rules: "If it is raining AND you forgot an umbrella, you get wet," or "The front door unlocks with a badge OR a PIN." Inside any computer, billions of micro-decisions are built from just four logical operators: `AND` (both must hold), `OR` (at least one holds), `NOT` (flips true and false), and `XOR` (strictly one differs).\n\nOnce conditions stack together—especially when negating rules like "neither suspended nor unverified"—human intuition misfires surprisingly often. Flipping `AND` and `OR` incorrectly during negation is one of the oldest sources of broken filters and leaky permission checks.\n\n**Boolean Algebra** and **Truth Tables** eliminate guesswork. Algebraic rules simplify tangled conditions cleanly, while a truth table lists every possible true/false combination row by row so no corner case hides unseen.\n\nKeeping boolean logic crisp makes conditional code readable and reliable while allowing hardware designers to shrink physical chip circuits so processors compute faster and cooler.',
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
        tr: 'Yalnızca `{0, 1}` kümesi üzerinde tanımlı **Boolean Cebri**, karmaşık koşul ağaçlarını mantıksal olarak eşdeğer en sade biçime indirmek için bir dizi cebirsel özdeşlik sunar. Bunların başında olumsuzlanmış bileşik ifadeleri açan **De Morgan Yasaları** (`!(A && B) === !A || !B` ve `!(A || B) === !A && !B`) ile gereksiz tekrarları temizleyen **Dağıtma (Distribution)** ve **Soğurma (Absorption: `A || (A && B) === A`)** kuralları gelir; bu sadeleştirmeler yetkilendirme korumalarındaki sessiz mantık açıklarını ortadan kaldırır.\n\nProgramlama dilleri ve çalışma zamanları `&&` ile `||` operatörlerini yürütürken **Kısa Devre Değerlendirme (Short-Circuit Evaluation)** uygular: sol taraf sonucu kesinleştirdiğinde sağ taraf hiç çalıştırılmaz. Bu sayede `user && user.isActive` gibi bir ifade `user` boşken güvenli kalır; ancak sağ tarafa yan etkili (veritabanı yazma veya sayaç artırma gibi) bir fonksiyon koymak bazen atlanacağı için tehlikelidir.\n\nBit düzeyinde çalışan **Bitwise Operatörler (`&`, `|`, `^`)** tek bir tam sayının içindeki her biti bağımsız bir ayar bayrağı (**Bitmask**) gibi yönetir. Özellikle `XOR` (`^`) işlemi kendi kendisinin tersi olmasıyla (`x ^ x = 0` ve `(x ^ y) ^ y = x`) öne çıkar; bu cebirsel özellik sayesinde **RAID-5/6** disk dizileri arızalanan bir diskin kayıp verilerini diğer disklerin parite baytlarından geri hesaplar.\n\nVeritabanı ve donanım mühendisliğinde bu kurallar doğrudan hız ve maliyete dönüşür: SQL **Sorgu İyileştiricileri (Query Optimizers)** çelişkili `WHERE` dallarını (`x > 5 AND x < 3`) diske dokunmadan elerken, silikon çip sentez araçları **Karnaugh Haritaları** (bit kombinasyonlarını görsel gruplayarak sadeleştiren tablo) ile milyonlarca gereksiz transistörü silip enerji tüketimini düşürür.',
        en: 'Operating over the two-value domain `{0, 1}`, **Boolean Algebra** relies on strict identities to collapse sprawling condition trees into minimal equivalents. Foremost are **De Morgan’s Laws** (`!(A && B) === !A || !B` and `!(A || B) === !A && !B`), alongside **Distribution** and **Absorption** (`A || (A && B) === A`)—transforming error-prone negated access guards into crystal-clear rules.\n\nAt runtime, most languages evaluate logical `&&` and `||` using **Short-Circuit Evaluation**: the instant the left operand fixes the final outcome, the right side is skipped entirely. That makes guards like `user && user.isActive` safe when `user` is null, though placing side-effecting function calls on the right risks silent skips.\n\nAt the binary level, **Bitwise Operators (`&`, `|`, `^`)** pack dozens of independent switches inside one compact integer (**Bitmask**). In particular, bitwise `XOR` (`^`) is its own mathematical inverse (`x ^ x = 0`, `(x ^ y) ^ y = x`), allowing **RAID-5/6** multi-drive storage arrays to compute parity blocks and mathematically reconstruct lost bytes whenever a physical disk dies.\n\nBoth database engines and chip compilers rely on these identities automatically. Relational **Query Optimizers** fold constants and prune contradictory `WHERE` clauses (`x > 5 AND x < 3`) before touching any disk index, while hardware synthesis tools apply **Karnaugh Maps** (grid tables that group adjacent minterms visually) and Quine-McCluskey minimization to strip redundant transistors from silicon layouts.',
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
        tr: 'Bir bağlantı ağının içinde aradığın hedefi bulmanın ya da tüm noktaları gezmenin birbirinden tamamen farklı iki stratejisi vardır. **BFS (Genişlik Öncelikli Arama)**, durgun bir suya taş attığında genişleyen halkalar gibi çalışır: önce senden 1 adım ötedeki tüm komşuları ziyaret eder, ancak hepsi bittikten sonra 2 adım ötedekilere, ardından 3 adım ötedekilere geçer.\n\n**DFS (Derinlik Öncelikli Arama)** ise tam tersi bir cesaretle yürür: seçtiği ilk koridordan hiç sapmadan bir çıkmaza çarpana kadar sonuna dek ilerler. Çıkmaza ulaştığında yalnızca bir önceki yol ayrımına geri adım atar ve henüz denemediği yan koridora dalar.\n\nYanlış strateji seçildiğinde ya hedef hemen yanındayken gereksiz yere derin bir labirente saplanırsın, ya da "en az aktarmalı yol" ararken uzun dolambaçlı bir rotayı ilk çözüm sanırsın. Ayrıca ziyaret ettiğin yerleri işaretlemeyi unutursan döngülü bağlantılarda programın sonsuza kadar aynı turu atar.\n\nBu iki gezinme ritmi günlük yazılımlarda sürekli karşımıza çıkar: sosyal ağlarda "2. derece bağlantıları" bulmak ve arama motorlarının web sitelerini katman katman taraması BFS ile, klasör ağaçlarını silmek ve yazılım paketlerindeki kurulum sırasını çözmek DFS ile yapılır.',
        en: 'Exploring an unfamiliar network of connections comes down to two classic rhythms. **BFS (Breadth-First Search)** spreads outward like ripples across a pond: visit every neighbor 1 hop away first, then everyone 2 hops away, then 3 hops away—never skipping ahead until the current ring finishes.\n\n**DFS (Depth-First Search)** takes the opposite gamble: pick one corridor and march straight ahead until hitting a dead end, step back just far enough to reach the last fork, and dive down the next unexplored branch.\n\nPicking the wrong rhythm wastes huge effort: diving straight down with DFS can find a winding detour while missing a target sitting one step away, whereas forgetting to record visited stops lets circular connections trap either search forever.\n\nBoth patterns power everyday software quietly: social apps computing "2nd-degree connections" and web crawlers discovering pages layer-by-layer run on BFS, while deleting nested folder trees, checking maze reachability, and resolving package build orders rely on DFS.',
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
        tr: 'Hem BFS hem DFS erişilebilir `V` düğüm ve `E` kenarın tamamını `O(V + E)` doğrusal zamanda gezer; davranışlarını tamamen değiştiren tek yapısal unsur keşfedilecek adayları bekleten sınır (**Frontier**) veri yapısıdır. **BFS**, ilk eklenen adayı ilk çıkaran **FIFO Queue (Kuyruk)** kullandığı için düğümleri başlangıca olan kenar sayısına göre katman katman işler; **DFS** ise son eklenen adayı ilk çıkaran **LIFO Stack (Yığın)** veya fonksiyon özyinelemesi (**Recursion**) ile bir yolu sonuna kadar sürer.\n\nBFS uygulamasında kritik kural, düğümlerin kuyruktan çıkarılırken değil **kuyruğa eklenirken** `visited` olarak işaretlenmesidir; aksi halde birden fazla komşusu olan düğümler kuyruğa onlarca kez eklenip belleği şişirir. Düğümler mesafeye göre işlendiği için ağırlıksız bir grafta hedefe ilk ulaşıldığı an en az kenar sayısına sahip en kısa yol garantilenir.\n\nDFS ise yalnızca erişilebilirlik kontrolü yapmaz, üç durumlu renk işaretlemesiyle (**Unvisited / Visiting / Visited**) şu an aktif gezilen atalara geri dönen kenarları yakalayarak yönlü graflarda **Döngü Tespiti (Cycle Detection)** yapar. Ayrıca bir düğümün tüm komşuları bittikten sonraki çıkış sırasını (**Post-Order**) tersine çevirerek döngüsüz yönlü graflar için **Topolojik Sıralama (Topological Sort)** üretir.\n\nÜretim ölçeğinde bellek sınırları seçimde belirleyicidir: dallanma faktörü yüksek sosyal ağlarda veya web tarayıcılarında BFS kuyruğu bellekte `O(genişlik)` yani milyonlarca düğüm biriktirip RAM’i doldurabilir. Buna karşın 50.000+ düğümlük derin zincirlerde özyinelemeli DFS programın çağrı yığınını (**Call Stack Overflow**) taşırabileceği için yüksek ölçekli motorlar DFS’i heap üzerinde açık bir dizi yığınıyla yinelemeli (**Iterative**) yazar.',
        en: 'Both BFS and DFS examine every reachable vertex and edge in `O(V + E)` linear time; their completely different exploration orders stem solely from the frontier container holding discovered candidates. **BFS** pulls from a **FIFO Queue** (First-In, First-Out), ensuring every node at distance `d` finishes before any at `d + 1`; **DFS** pulls from a **LIFO Stack** (Last-In, First-Out) or function call recursion to plunge down one branch until forced to backtrack.\n\nA crucial invariant in BFS is marking vertices `visited` the moment they are **enqueued**, never when dequeued. Deferring that mark allows shared neighbors to enter the queue dozens of times and inflate runtime needlessly. Because BFS expands strictly by hop distance, the first path reaching any node on an unweighted graph is guaranteed minimal.\n\nDFS unlocks deeper structural insights via three-state tracking (**Unvisited**, **Visiting** on the active stack, and **Visited**): encountering a **Visiting** ancestor instantly flags a directed cycle (**Cycle Detection**). Recording nodes as DFS finishes them (**Post-Order**) and reversing the list yields a valid **Topological Sort** for dependency DAGs.\n\nAt production scale, memory bounds dominate implementation choices. On wide, high-fanout graphs like social networks or web crawls, a BFS frontier queue grows as `O(width)` and can demand gigabytes of RAM. Conversely, on deep chains stretching tens of thousands of links, recursive DFS risks blowing the OS call stack (**Stack Overflow**), so resilient graph engines write DFS iteratively using an explicit heap-allocated array stack.',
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
        tr: 'İki nokta arasında bazen yalnızca 1 duraklı kısa bir sokak rotası vardır ama yoğun trafik yüzünden 40 dakika sürer; buna karşın 4 bulvarlı başka bir rota 12 dakikada biter. Bağlantıların farklı süre, mesafe, gecikme veya ücret taşıdığı ağırlıklı haritalarda yalnızca adım saymak artık en iyi yolu vermez.\n\n**Dijkstra Algoritması**, her adımda başlangıçtan bu yana **toplam maliyeti en düşük** olan keşfedilmemiş kavşağı seçerek ilerler. Pahalı yolları bekletip hep en ucuz uçtan genişlediği için, bir noktaya ilk kez gerçekten en düşük maliyetli yoldan ulaştığını kesinleştirir.\n\n**A* (A-Star)** ise bu her yöne eşit yayılan aramaya akıllı bir yön duygusu katar: şimdiye dek harcanan gerçek maliyetin yanına, hedefe daha ne kadar yol kaldığına dair iyimser bir tahmin ekler. Böylece hedefin tersi yöndeki binlerce sokağı taramakla vakit kaybetmeden doğrudan hedefe doğru odaklanır.\n\nBu iki algoritma olmasaydı navigasyon uygulamaları sürücüleri en dar ara sokaklara sokar ya da rota hesaplamak saniyeler sürerdi; bugün harita servislerinden internet omurga yönlendiricilerine ve oyun içi karakter yürüyüşlerine kadar her yerde en kısa yol aramaları bu iki fikirle çalışır.',
        en: 'A two-street route is terrible if both streets are gridlocked for 40 minutes, whereas a four-highway path might take only 12 minutes. Once connections carry real weights—travel duration, network latency, or toll fees—simply counting hops fails to find the best path.\n\n**Dijkstra’s Algorithm** solves weighted maps by always advancing from whichever unreached intersection currently holds the lowest total cost from the start. Because it holds back expensive detours and expands strictly from the cheapest frontier, the first time it locks onto any node it has proven the cheapest possible route.\n\n**A* (A-Star)** upgrades Dijkstra with a guiding compass: alongside the real distance walked so far, it adds an optimistic estimate of remaining distance toward the destination. Instead of wasting time inspecting streets pointing backward, search narrows sharply toward the target.\n\nWithout weighted shortest-path search, GPS apps would trap drivers on slow side streets or stall for seconds calculating routes; today these algorithms steer turn-by-turn navigation, internet backbone routers, and real-time game characters.',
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
        tr: 'Negatif ağırlıklı kenar içermeyen (`w ≥ 0`) graflarda **Dijkstra**, sıradaki en küçük maliyetli sınır düğümünü `O(log V)` sürede çekmek için bir **Min-Heap (Öncelik Kuyruğu — Priority Queue)** kullanır. Kuyruktan en ucuz `u` düğümü çekildiğinde her komşusu `v` için **Kenar Gevşetme (Edge Relaxation)** uygulanır: eğer `u` üzerinden geçmek `v` için bilinen eski maliyetten ucuzsa (`dist[u] + weight(u, v) < dist[v]`), `dist[v]` güncellenir ve `v` kuyruğa eklenir; ikili yığınla toplam çalışma süresi `O((V + E) log V)` olur.\n\n**A*** aynı Min-Heap mekanizmasını kullanır ama öncelik skorunu `f(n) = g(n) + h(n)` olarak sıralar; burada `g(n)` başlangıçtan itibaren harcanan gerçek maliyet, `h(n)` ise hedefe tahmini kalan maliyettir. Tahmin fonksiyonu `h(n)` gerçek kalan maliyeti hiçbir zaman aşmazsa (**Admissible Heuristic**—örneğin haritada kuş uçuşu Öklid mesafesi), hedef düğüm kuyruktan çekildiği anda bulunan yolun mutlak en kısa yol olduğu matematiksel olarak kesindir.\n\nKıta ölçeğindeki on milyonlarca kavşaklı yol ağlarında düz A* bile çok fazla bellek ve zaman harcayabilir. Bu yüzden Google Maps veya OSRM gibi yönlendirme motorları aramayı hem başlangıçtan hem hedeften aynı anda başlatan **Çift Yönlü Arama (Bidirectional Search)** ile harita düğümlerini önceden kısayollara özetleyen **Contraction Hierarchies** tekniğini birleştirir.\n\nEğer graf borç ilişkileri veya finansal arbitraj gibi **negatif ağırlıklı kenarlar** içeriyorsa Dijkstra’nın "en ucuz çıkan düğüm asla daha ucuz olamaz" varsayımı çöker. Bu durumda tüm kenarları `V - 1` tur boyunca gevşeten `O(V · E)` maliyetli **Bellman-Ford** algoritması devreye girer ve negatif maliyetli sonsuz döngüleri de tespit edebilir.',
        en: 'On graphs with non-negative edge weights (`w ≥ 0`), **Dijkstra** uses a **Min-Heap (Priority Queue)**—a tree-shaped structure that always surfaces the smallest element in `O(log V)` time. Each time the lowest-cost node `u` pops from the heap, the algorithm performs **Edge Relaxation** on every neighbor `v`: if `dist[u] + weight(u, v) < dist[v]`, `dist[v]` updates and `v` is pushed into the heap, yielding `O((V + E) log V)` runtime with a binary heap.\n\n**A*** runs the exact same relaxation loop, ordering its Min-Heap by `f(n) = g(n) + h(n)`, where `g(n)` is true cost traveled so far and `h(n)` estimates remaining distance to the target. Provided `h(n)` is **Admissible** (it never overestimates true remaining cost, such as straight-line Euclidean distance on a map), popping the goal guarantees an exact shortest path.\n\nOn continent-wide road graphs with tens of millions of intersections, plain A* still explores too many nodes for millisecond budgets. Production routers like OSRM pair **Bidirectional Search** (expanding simultaneously from origin and destination) with **Contraction Hierarchies**—precomputing highway shortcut edges offline so live queries inspect only hundreds of nodes.\n\nFinally, whenever edges carry **negative weights** (such as currency arbitrage or penalty adjustments), Dijkstra’s greedy lock-in fails because a later negative edge could shrink an already-popped path. In that regime, engineers switch to **Bellman-Ford** (`O(V · E)`), which relaxes all edges repeatedly and also detects negative-weight cycles.',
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
        tr: 'Bir metnin geçerli bir e-posta adresi olup olmadığını ya da binlerce satırlık sunucu kaydı içinde belirli bir tarih kalıbı geçip geçmediğini el yordamıyla iç içe döngüler yazarak denetlemek hem yorucu hem de hatalara son derece açıktır. **Düzenli İfadeler (Regex)**, "önce harfler gelsin, ardından `@` işareti, sonra nokta ve uzantı" gibi metin kurallarını tek bir özlü şablona sığdırır.\n\nSen bu kısa kalıbı yazdığında sistem kelimeleri tahminle eşleştirmez; arka planda harf harf ilerleyen küçücük bir **Durum Makinesine** dönüştürür. Gelen her yeni karakter makineyi bir sonraki onay aşamasına geçirir; kurala uymayan ilk karakterde eşleşme anında kesilir veya başka bir yol denenir.\n\nAncak Regex iki önemli sınır taşır: ilki, iç içe parantezler veya açılıp kapanan HTML etiketleri gibi derinlik saymayı gerektiren metinleri çözememesidir; ikincisi ise bazı kalıpların aynı metni bölmenin binlerce farklı yolunu deneyerek sunucuyu tek bir istekle kilitleyebilmesidir.\n\nDoğru kullanıldığında Regex, form doğrulamalarından kod editörlerindeki "bul ve değiştir" araçlarına, derleyici kelime tarayıcılarından sunucu günlüklerini saniyede süzen `grep` komutlarına kadar her yerde vazgeçilmez bir hız kazandırır.',
        en: 'Checking whether a string looks like an email address or pulling timestamps out of massive server logs with hand-coded loops quickly grows brittle and error-prone. **Regular Expressions (Regex)** pack text-matching rules—like "letters, then `@`, then a domain and dot"—into one compact pattern.\n\nWhen you submit a pattern, the runtime does not search by guesswork; it compiles your pattern into a miniature **State Machine**. As characters stream in one by one, each valid symbol advances the machine toward an accepting stage, while mismatches either reject immediately or try an alternate branch.\n\nYet Regex carries two sharp edges: it cannot count arbitrary nesting such as balanced HTML tags or deeply nested JSON braces, and poorly structured patterns can trick certain engines into testing millions of overlapping splits until a server locks up.\n\nUsed in the right lane, Regex quietly drives instant form checks, code-editor find-and-replace, compiler tokenizers, and command-line tools like `grep` scanning gigabytes of text in seconds.',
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
        tr: 'Her düzenli ifade derlendiğinde ilk olarak bir **Belirsiz Sonlu Otomata’ya (NFA — Nondeterministic Finite Automaton)** dönüşür; kuramsal olarak aynı dili tanıyan her NFA, durum kombinasyonları birleştirilerek bir **Belirli Sonlu Otomata’ya (DFA — Deterministic Finite Automaton)** çevrilebilir. Üretim kütüphaneleri bu otomatanın nasıl çalıştırıldığına göre iki kampa ayrılır: **Thompson NFA / DFA** motorları (**Google RE2**, **Rust `regex`**, **Go `regexp`**) ve **Backtracking NFA (Geri İzlemeli)** motorlar (JavaScript, Python `re`, Java, PCRE).\n\nBir **Thompson NFA veya DFA** motoru girdi metnini soldan sağa tek geçişte okurken aynı anda aktif olabilecek tüm olası durumların kümesini paralel olarak ilerletir. Karakter okundukça geriye hiç dönmediği için metin uzunluğu `n` iken çalışma süresi daima `O(n)` doğrusaldır.\n\nBuna karşın **Backtracking NFA** motorları olası dallanmalardan yalnızca birini seçip ilerler ve ileride eşleşme bozulduğunda önceki karar noktasına geri sarıp alternatif bölme yollarını tek tek dener. Bu geri sarma yeteneği `\\1` **Backreference** (daha önce yakalanan grubu aynen tekrar eşleştirme) ve **Lookbehind (`(?<=...)`)** gibi gelişmiş kuralları desteklemesini sağlar.\n\nNe var ki Backtracking motorlarında `(a+)+` veya `(x|xy)+` gibi aynı alt dizeyi birden fazla yolla bölebilen belirsiz niceleyiciler, kötü niyetli 30 karakterlik bir girdiyle `O(2ⁿ)` adımda **Catastrophic Backtracking (ReDoS)** tetikleyip tek iş parçacıklı bir Node.js sunucusunu %100 CPU’da dondurabilir. Bu nedenle güvenilmeyen kullanıcı girdisi veya web güvenlik duvarı (**WAF**) kuralları işleyen hatlarda `O(n)` garantili RE2/Rust motorları ve katı girdi uzunluk sınırları tercih edilir.',
        en: 'Every regex compiles first into a **Nondeterministic Finite Automaton (NFA)**—a state graph where one character can transition to multiple candidate states—and can always be converted into an equivalent **Deterministic Finite Automaton (DFA)** with one unambiguous transition per symbol. Production engines split into two families based on how they execute that machine: **Thompson NFA / DFA** engines (**Google RE2**, **Rust `regex`**, **Go `regexp`**) versus **Backtracking NFA** engines (JavaScript, Python `re`, Java, PCRE).\n\nA **Thompson NFA or DFA** scans input left-to-right once while advancing the entire set of simultaneously active states in lockstep. Because it never steps backward to retry old characters, runtime stays strictly `O(n)` linear in input length.\n\nA **Backtracking NFA** instead picks one greedy branch, marches forward, and—whenever a later mismatch hits—rewinds to prior split points to test every alternate partitioning. That unwinding mechanism enables conveniences like **Backreferences (`\\1`, matching the exact text captured earlier)** and **Lookbehinds (`(?<=...)`)** that pure finite automata cannot express.\n\nHowever, ambiguous nested quantifiers like `(a+)+` or overlapping alternations like `(x|xy)+` allow a 30-character adversarial payload to force `O(2ⁿ)` retries (**Catastrophic Backtracking / ReDoS**), pinning a single-threaded Node.js worker at 100% CPU. Whenever matching untrusted input in APIs, log pipelines, or **WAF** (Web Application Firewall) rules, engineers enforce length caps and linear-time RE2/Rust engines.',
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
        tr: 'Alan Turing 1936’da, daha ortada tek bir elektronik bilgisayar yokken çarpıcı bir düşünce deneyi kurdu: Sonsuz uzunlukta kareli bir şerit, üzerine sembol okuyup yazabilen hareketli bir kafa ve basit bir kurallar tablosuyla evrendeki her algoritmik hesap yapılabilir mi? Cevap evetti—bugünkü en güçlü süper bilgisayar bile temel hesaplama gücü bakımından bu sade makinenin sınırlarını aşamaz.\n\nFakat Turing aynı modelle bilgisayar biliminin en şaşırtıcı duvarını da kanıtladı: Başka herhangi bir programın koduna bakıp "Bu program bir gün mutlaka durur mu, yoksa sonsuz döngüde takılı kalır mı?" sorusunu **her durumda** doğru yanıtlayan evrensel bir kontrol aracı asla yazılamaz.\n\nEğer böyle bir araç yazılabilseydi, kendi verdiği "durur" veya "sonsuza kadar çalışır" cevabının tam tersini yapan bir tuzak programla kendi kendini çelişkiye düşürürdü. Dolayısıyla bu imkansızlık daha hızlı işlemciyle aşılacak geçici bir engel değil, mantığın değişmez bir yasasıdır.\n\nKod editörlerindeki tip denetleyicilerin bazen güvenli görünse bile belirsiz kodları reddetmesi, işletim sistemlerinin çekirdek eklentilerine katı döngü sınırları koyması ve blokzincir ağlarının her işleme çalışma yakıtı limiti eklemesi tam olarak bu evrensel sınırdan doğar.',
        en: 'In 1936—before electronic computers even existed—Alan Turing imagined a deceptively simple machine: an endless paper tape of squares, a read/write head, and a compact table of rules. Remarkably, this minimalist blueprint can perform every algorithmic computation possible on today’s fastest supercomputers.\n\nYet Turing also used that model to prove a permanent logical wall known as the **Halting Problem**: it is mathematically impossible to build one universal program that inspects *any* arbitrary piece of code and predicts with 100% accuracy whether it will eventually stop or run forever in an infinite loop.\n\nIf such an all-knowing checker existed, anyone could write a tiny paradox program that asks the checker what it will do and deliberately does the opposite—forcing an unbreakable contradiction. This is not a hardware shortcoming waiting for faster chips; it is a permanent boundary of logic.\n\nThat boundary directly shapes real tools: it is why type checkers conservatively reject ambiguous programs, why OS kernels restrict arbitrary loops in user-supplied hooks, and why blockchain networks meter every instruction with strict execution limits.',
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
        tr: 'Bir programlama dilinin veya işlemci komut kümesinin (**ISA**) **Turing-Complete** olması, sınırsız bellek varsayımı altında koşullu dallanma, keyfi döngü veya özyineleme ve bellek yazma sağlayarak herhangi bir Turing Makinesi’ni birebir taklit edebilmesi demektir. **Church-Turing Tezi** ise sezgisel olarak "algoritmayla hesaplanabilir" dediğimiz her fonksiyonun tam olarak bir Turing Makinesi tarafından hesaplanabilenlerle örtüştüğünü ifade eder.\n\nTuring’in Halting Problem için kullandığı **Köşegenleştirme (Diagonalization)** ispatı, **Rice Teoremi** aracılığıyla çok daha geniş bir sonuca uzanır: bir programın çalışma zamanındaki davranışına dair önemsiz olmayan her genel anlamsal soru ("bu fonksiyon asla çökmez mi?", "iki farklı fonksiyon her girdide aynı çıktıyı verir mi?") **Karar Verilemezdir (Undecidable)**.\n\nBu imkansızlık yüzünden Rust veya TypeScript gibi statik analiz ve tip denetleyicileri **Soundness (Sağlamlık)** yaklaşımını benimser: genel olarak tüm güvenli programları eksiksiz kabul edemeyecekleri için, doğruluğunu statik kurallarla kesin kanıtlayamadıkları belirsiz kodları güvenli tarafta kalıp reddederler.\n\nGüvenilmeyen üçüncü taraf kodlarını çalıştıran çekirdek veya dağıtık platformlar ise sonlanma garantisi için dilleri kasten Turing-Complete olmaktan çıkarır ya da bütçelerle sınırlar. **Linux eBPF Verifier**, işletim sistemi çekirdeğine yüklenen ağ kancalarının sonlanacağını statik olarak kanıtlayamazsa yüklemeyi reddeder; **Ethereum EVM** her komuttan **Gas** yakıtı düşerek yakıt bittiğinde işlemi keser; TypeScript derleyicisi de özyinelemeli tip çözümleme derinliğini sabit bir üst sınıra bağlar.',
        en: 'A language or instruction set (**ISA**) is **Turing-Complete** when—assuming unbounded memory—it supports conditional branching, arbitrary loops or recursion, and memory mutation capable of simulating any Turing Machine. The **Church-Turing Thesis** states that everything intuitively computable by an algorithm coincides exactly with what a Turing Machine can compute.\n\nExtending Turing’s **Diagonalization** proof, **Rice’s Theorem** shows a sweeping consequence: *any* non-trivial semantic question about arbitrary runtime behavior—such as "can this function ever throw a null error?" or "do two functions return identical outputs on all inputs?"—is **Undecidable** for general programs.\n\nBecause perfection is impossible, static analyzers and type checkers like Rust and TypeScript choose **Soundness**: rather than risking silent memory corruption or crashes, they restrict analysis to decidable rules and conservatively reject ambiguous programs whose safety cannot be proven ahead of time.\n\nSystems hosting untrusted code inside sensitive environments take termination even further by stripping Turing-completeness or metering execution. The **Linux eBPF Verifier** (which validates safe kernel extensions) refuses to load hooks unless it statically proves every loop terminates; **Ethereum’s EVM** deducts **Gas** per opcode to halt runaway smart contracts; and compilers like TypeScript enforce hard recursion-depth caps during type checking.',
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
        tr: 'Bir projeye başlarken ödeme alma, stok düşme, fatura kesme ve bilgilendirme gönderme işlerinin hepsini tek bir büyük bloğun içine yazmak ilk gün çok hızlı görünür. Ancak ürün büyüyüp yeni bir ödeme yöntemi eklemek istediğinde, o dev kod bloğunun içindeki `if-else` dallarını kurcalarken fatura veya stok mantığını kazara bozmak işten bile değildir.\n\n**SOLID İlkeleri** ve **Tasarım Desenleri (Design Patterns)**, yazılımcıların yıllar boyunca aynı bakım sancılarından süzüp adlandırdığı pratik düzen kurallarıdır. Her parçaya tek bir net sorumluluk vermek, yeni bir davranış eklerken eski çalışan çekirdeği değiştirmeden yeni parçayı dışarıdan takabilmek ve somut araçlara doğrudan yapışmak yerine ortak sözleşmelere dayanmak bu yaklaşımın temelini oluşturur.\n\nBu kurallar gözetilmediğinde her küçük özellik isteği tüm dosyaların yeniden açıldığı korkulu bir ameliyata dönüşür; diğer yandan tek satırlık basit bir yardımcı işlevi gereksiz on katmanlık kalıplara boğmak da okunabilirliği ve hızı aynı ölçüde öldürür.\n\nPragmatik biçimde uygulandığında ise bu desenler kimlik doğrulama sağlayıcılarını kolayca değiştirmeyi, kullanıcı arayüzü olaylarını birbirinden bağımsız bildirmeyi ve iş mantığını saniyeler içinde test etmeyi sağlar.',
        en: 'Early in a prototype, cramming payment charging, inventory updates, invoicing, and confirmation emails into one big function feels fast. Months later, adding a second payment provider means slicing open that tangled block and risking broken invoices or stock counts with every change.\n\n**SOLID Principles** and **Design Patterns** capture decades of hard-won remedies for that exact pain. Give every module one cohesive job, support new behavior by plugging in new components instead of hacking tested core logic, and talk through stable contracts rather than hardcoding specific external vendors.\n\nIgnore these principles and every tiny feature request triggers risky edits across dozens of files; apply them blindly to trivial one-off helpers, however, and you bury simple code under needless ceremony.\n\nUsed pragmatically along real axes of change, these patterns let teams swap login or payment providers smoothly, broadcast UI events cleanly without tangled coupling, and run unit tests in milliseconds.',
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
        tr: '**SOLID** kısaltması büyük kod tabanlarında bağımlılık yönünü sağlıklı tutan beş yapısal değişmezi özetler: **S**ingle Responsibility (her modülün yalnızca tek bir değişim eksenine sahip olması), **O**pen/Closed (mevcut çalışan çekirdeği düzenlemeden yeni uygulamalarla davranış genişletme), **L**iskov Substitution (alt türlerin üst türün ön ve son koşullarını bozmadan yerine geçebilmesi), **I**nterface Segregation (tüm metotları zorlayan şişkin arayüzler yerine dar ve odaklı sözleşmeler) ve **D**ependency Inversion (çekirdek iş politikasının somut veritabanı veya ağ sürücülerine değil soyut arayüzlere dayanması).\n\nGünlük sistem mimarilerinde en yüksek kaldıraçlı üç tasarım deseni özellikle öne çıkar. **Strategy Pattern**, vergi hesaplama kuralları veya Google/GitHub **OAuth** giriş sağlayıcıları gibi değişebilen algoritmaları aynı `pay()` ya da `verify()` sözleşmesinin arkasına alır; böylece ana akışta büyüyen `switch` blokları ortadan kalkar.\n\n**Observer / Pub-Sub (Yayıncı-Abone)** deseni, olay üreten modülü kendisini dinleyen analiz, bildirim ve e-posta tüketicilerinden gevşek biçimde ayırır. **Factory & Dependency Injection** ise somut veritabanı veya HTTP istemcilerinin oluşturulmasını uygulama başlangıcına taşıyarak birim testlerinde gerçek ağ çağrıları yerine bellek içi hızlı sahteler (**In-Memory Fakes**) enjekte edilmesini mümkün kılar.\n\nBu sınırlar doğru kurulduğunda bir sağlayıcı değişiminde dokunulacak dosya sayısı minimumda kalır. Ancak tek bir somut uygulaması olan basit bir yardımcı fonksiyonu spekülatif olarak `AbstractFactoryProvider` ve onlarca `IService` katmanıyla sarmak (**YAGNI — You Aren’t Gonna Need It** ihlali) kodu geliştirmez, yalnızca okunmayı zorlaştırır; desenler yalnızca gerçek değişim eksenlerinde veya G/Ç test sınırlarında uygulanmalıdır.',
        en: 'The **SOLID** acronym summarizes five structural invariants that keep dependency graphs healthy at scale: **S**ingle Responsibility (each module owns one cohesive axis of change), **O**pen/Closed (extend behavior with new implementations rather than editing tested core code), **L**iskov Substitution (subtypes preserve parent invariants without surprise exceptions), **I**nterface Segregation (small, client-focused interfaces instead of bloated catch-alls), and **D**ependency Inversion (domain policy depends on abstract interfaces rather than concrete database or network drivers).\n\nIn day-to-day production systems, three design patterns deliver the highest return. **Strategy** hides interchangeable algorithms—such as shipping calculators or **OAuth** login providers—behind one uniform `pay()` or `verify()` interface, eliminating sprawling `switch` chains.\n\n**Observer / Pub-Sub** decouples domain event producers from downstream listeners like analytics or email dispatchers. **Factory & Dependency Injection** move concrete object creation out to process startup, letting unit tests swap in fast **In-Memory Fakes** instead of hitting live networks or databases.\n\nClean seams shrink refactor blast radius dramatically. Yet wrapping a single-implementation helper inside speculative `AbstractFactoryProvider` layers violates **YAGNI (You Aren’t Gonna Need It)** and hurts clarity—apply patterns strictly along real axes of variation or external I/O boundaries.',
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
        tr: 'Modern dillerin çoğunda kod yazarken yüzlerce liste, metin ve nesne oluştururuz ama işimiz bittiğinde onları bellekten silmek için tek satır temizlik kodu yazmayız. Yine de çalışan uygulamanın belleği birkaç saniyede dolup taşmaz; çünkü arka planda kullanılmayan verileri sessizce toplayan bir **Çöp Toplayıcı (Garbage Collector)** görev başındadır.\n\nBu temizlikçi hangi verinin hâlâ canlı, hangisinin artık çöp olduğuna iki ana fikirle karar verir. İlk yaklaşımda her nesnenin üstünde "beni şu an kaç farklı yer tutuyor?" sayacı durur; son kullanıcı bağlantısını kestiği anda nesne anında silinir. İkinci yaklaşımda ise aktif çalışma değişkenlerinden yola çıkılır, zincirleme ulaşılabilen tüm canlı veriler işaretlenir ve kimsenin erişemediği başıboş kalan her şey süpürülür.\n\nOtomatik toplama olmasaydı ya yazılımcılar yanlışlıkla hâlâ kullanılan bir veriyi erken silip programı çökertirdi ya da unutulan nesneler RAM’i tıkardı. Öte yandan, bu otomatik temizliğin de bir sınırı vardır: bir nesneyi küresel bir listeye veya önbelleğe bağlı unutursan temizlikçi onu hâlâ gerekli sanır ve bellek yine sızar.\n\nBugün web tarayıcılarındaki JavaScript motorlarından kurumsal Java servislerine, Go bulut API’lerinden Python veri işleme araçlarına kadar günlük kullandığımız yazılımların büyük bölümü geliştiriciye güvenli ve hızlı üretim alanı açmak için bu görünmez temizlikçiye güvenir.',
        en: 'In most modern languages, you freely allocate lists, strings, and objects without writing a single line of cleanup code when finished. Why doesn’t your app burn through RAM in seconds? Because an invisible **Garbage Collector** quietly tracks down and reclaims data your program can no longer reach.\n\nCollectors tell live data from trash using two intuitive ideas. One keeps a live count on every item noting how many places point to it, deleting it the instant that count drops to zero. The other starts from your active working variables, follows every reachable chain of links, and sweeps away whatever sits stranded.\n\nWithout automatic collection, developers routinely crash apps by freeing memory too early or leak RAM by forgetting a cleanup call. Yet collectors are not mind-readers: if you accidentally leave finished items pinned inside a global cache or unremoved listener, the collector assumes you still want them.\n\nFrom browser JavaScript engines and mobile apps to Go microservices and enterprise Java backends, most everyday software relies on this silent guardian so teams can build features safely instead of policing pointers.',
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
        tr: 'Otomatik bellek temizliği iki temel algoritma ailesine ayrılır: **Referans Sayma (Reference Counting)** ve **İzlemeli Çöp Toplama (Tracing GC)**. Swift **ARC (Automatic Reference Counting)** ve CPython’ın birincil katmanı her referans atamasında sayacı günceller ve sayaç sıfıra indiğinde nesneyi deterministik biçimde hemen siler; ancak `A → B → A` şeklinde birbirini gösteren **Döngüsel Referanslarda (Reference Cycles)** sayaçlar asla sıfırlanmaz. Bu nedenle Swift zayıf işaretçi (`weak`), CPython ise yedek bir döngü tarayıcısı kullanırken; **JVM**, **V8** ve **Go** gibi Tracing GC motorları **GC Köklerinden (GC Roots)**—yani aktif çağrı yığını ve global değişkenlerden—erişilebilirlik grafını tarayarak ulaşılamayan döngüleri de otomatik toplar.\n\nYüksek verimli Tracing GC’ler **Zayıf Kuşak Hipotezi’ne (Weak Generational Hypothesis)** dayanır: programda ayrılan nesnelerin yaklaşık %90’ı oluşturulduktan çok kısa süre sonra ömrünü tamamlar. Bu gözlemden hareketle Heap küçük bir **Young Generation (Genç Kuşak / Nursery)** ile büyük bir **Old Generation (Yaşlı Kuşak)** bölgesine bölünür.\n\nSık çalışan **Minor GC** yalnızca küçük Young alanını tarar, hayatta kalan az sayıdaki canlı nesneyi bitişik yeni bir alana kopyalayarak bellek parçalanmasını da giderir (**Compacting Scavenge**) ve tüm eski alanı tek hamlede sıfırlar; yalnızca birkaç tur hayatta kalabilen uzun ömürlü nesneler Old Generation’a terfi ettirilir.\n\nEski toplayıcılar işaretleme sırasında tüm uygulama iş parçacıklarını durdurduğu (**Stop-the-World**) için 10–200 ms’lik takılmalar yaratırdı. Günümüzde Go GC, JVM **ZGC** ve V8 **Orinoco** gibi motorlar, nesneleri Beyaz-Gri-Siyah diye sınıflandıran **Üç Renkli Eşzamanlı İşaretleme (Tri-Color Concurrent Marking)** ve uygulama işaretçileri değiştirirken küçük **Write Barrier** kancaları kullanarak temizliği uygulamayla paralel yürütür; böylece duraksamaları 1 ms altına indirirken karşılığında %15–30 ek CPU ve yeterli boş Heap alanı (**Headroom**) ister.',
        en: 'Automatic reclamation splits into two foundational families: **Reference Counting** and **Tracing GC**. **Swift ARC** and CPython’s primary layer adjust an object’s reference count on every assignment and free it deterministically the moment the count reaches zero. Their blind spot is **Reference Cycles** (`A → B → A`), where mutual counts stay above zero forever—requiring `weak` pointers in Swift or a secondary cycle detector in CPython—whereas **Tracing GCs** (**JVM**, **V8**, **Go**) trace reachability from **GC Roots** (active stack frames and globals) so unreachable cycles are swept automatically.\n\nHigh-throughput tracing runtimes exploit the **Weak Generational Hypothesis**: roughly 90% of newly allocated objects die almost immediately. Runtimes divide the Heap into a small **Young Generation (Nursery)** and a large **Old Generation**.\n\nFrequent **Minor GCs** inspect only the tiny Young space, copying the few surviving objects into one contiguous block—eliminating memory fragmentation (**Compacting Scavenge**)—and resetting the nursery instantly. Only long-lived objects surviving multiple sweeps promote into Old space.\n\nLegacy collectors halted every application thread (**Stop-the-World**) for 10–200 ms per cycle. Modern engines like Go’s GC, JVM **ZGC**, and V8 **Orinoco** execute **Tri-Color Concurrent Marking** (tracking unvisited, queued, and scanned objects alongside lightweight **Write Barriers**—tiny interceptors triggered when app code updates pointers) concurrently with running threads, shrinking pauses under 1 ms in exchange for ~15–30% background CPU and comfortable Heap **Headroom**.',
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
        tr: 'Sistem programlamada yıllardır iki seçenek arasında zorunlu bir takas vardı: Ya C/C++ gibi dillerde belleği elle yönetip tam hız alır ama tek bir dalgınlıkta silinmiş bir alana dokunarak ciddi güvenlik açıklarına yol açarsın; ya da Java ve Go gibi dillerde otomatik çöp toplayıcı çalıştırıp fazladan bellek payını ve arka plan duraksamalarını kabullenirsin.\n\n**Rust**, ikilem yerine üçüncü bir yol açar: **Sahiplik (Ownership)** ve **Ödünç Alma (Borrowing)**. Bellekte oluşturulan her verinin her an yalnızca **tek bir sahibi** vardır; o sahip tanımlandığı bloğun sonuna geldiğinde veri ne zaman silineceği tartışmasız biçimde hemen temizlenir.\n\nElbette her seferinde veriyi kopyalamak istemezsin; başka bir fonksiyonun da aynı veriye geçici olarak bakması gerektiğinde onu **ödünç verirsin**. İşte buradaki tek altın kural bütün güvenliği sağlar: aynı anda ya istediğin kadar kişi yalnızca **okuyabilir**, ya da yalnızca **tek bir kişi değiştirebilir**—ikisi asla aynı anda olamaz.\n\nBu kural sayesinde birden fazla işlem parçasının aynı anda aynı belleği bozması veya artık silinmiş bir adresi okumaya çalışması daha program çalıştırılmadan derleme anında yakalanır; bu yüzden Linux çekirdeğinden yüksek hızlı geliştirici araçlarına ve bulut yönlendiricilerine kadar kritik yazılımlarda hızla standart haline gelmektedir.',
        en: 'For decades, systems programming forced an uncomfortable trade-off: manage memory manually in C or C++ for bare-metal speed while risking catastrophic corruption bugs, or lean on a Garbage Collector in Java or Go and pay extra RAM and background pause overhead.\n\n**Rust** opens a third path built on **Ownership** and **Borrowing**. Every value allocated in memory belongs to **exactly one owner** at any moment, and the instant that owner leaves its scope, the value is cleaned up deterministically—with zero runtime collector.\n\nCopying huge structures everywhere would be slow, so when another function needs temporary access, you lend a reference instead. One strict rule protects everything: allow **any number of simultaneous readers** OR **one exclusive writer**, never both at the same time.\n\nBecause the compiler enforces these rules before your program ever runs, dangling reads and multi-threaded data collisions are caught at build time—making Rust a go-to choice for OS kernels, cloud network proxies, WebAssembly modules, and ultra-fast developer tools.',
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
        tr: 'Rust bellek güvenliğini çalışma zamanı maliyeti olmadan sağlamak için **RAII (Resource Acquisition Is Initialization)**—kaynakların serbest bırakılmasını otomatik olarak değişkenin kapsam sonuna bağlayan desen—ile varsayılan **Move Semantiğini (Move Semantics)** birleştirir. Heap belleği tutan bir `String` veya `Vec` değerini başka bir değişkene aktardığında ham işaretçi kopyalanmaz; sahiplik yeni değişkene taşınır ve eski değişken derleme anında geçersiz sayılır. Böylece iki farklı değişkenin aynı bellek bloğunu iki kez serbest bırakmaya çalışması (**Double Free**) yapısal olarak imkansız hale gelir.\n\nVeriyi taşımadan geçici referanslarla paylaşmak istediğinde derleyicinin **Ödünç Denetleyicisi (Borrow Checker)** devreye girer ve her referans için **Yaşam Süresi (Lifetime — `’a`)** çıkarımı yaparak iki değişmezi matematiksel olarak doğrular. İlk değişmez şudur: hiçbir referans işaret ettiği verinin sahibinden daha uzun yaşayamaz; bu kural serbest bırakılmış bir belleği okumaya çalışan **Use-After-Free (Dangling Pointer)** hatalarını kökten engeller.\n\nİkinci değişmez ise **Aliasing XOR Mutability** ilkesidir: aynı bellek bölgesine aynı anda birden fazla okunabilir paylaşım (`&T`) açılabilir, fakat değiştirilebilir özel bir referans (`&mut T`) aktifken o veriye başka hiçbir `&T` veya ikinci bir `&mut T` erişemez. İki iş parçacığının aynı adrese senkronizasyonsuz yazarak veriyi bozduğu **Data Race** hataları da bu sayede derleme aşamasında reddedilir.\n\nTüm bu kurallar derleme anında çözülüp ikili dosyaya sıradan makine komutları olarak yazıldığı için çalışma anında ne referans sayacı ne de GC duraksaması bulunur. Microsoft ve Google güvenlik denetimlerinin büyük C/C++ sistemlerindeki kritik güvenlik açıklarının ~%70’ini bellek bozulmasına bağlaması, Rust’ın Linux çekirdek sürücüleri, Cloudflare **Pingora** ağ vekili ve `uv`/`ruff` gibi araçlarda neden hızla benimsendiğini açıklar.',
        en: 'Rust achieves compile-time memory safety with zero runtime collector by pairing **RAII (Resource Acquisition Is Initialization)**—tying memory and file cleanup automatically to scope exit—with default **Move Semantics**. Assigning a heap-owning value like a `String` or `Vec` to another variable does not copy pointers; ownership transfers cleanly while the original binding is invalidated at compile time, making **Double-Free** bugs structurally impossible.\n\nWhen code lends temporary references without transferring ownership, the compiler’s **Borrow Checker** infers **Lifetimes (`’a`)**—compile-time tags bounding how long each reference remains valid—and proves two strict invariants. First, no reference may outlive the owner it points to, completely eliminating **Use-After-Free (Dangling Pointer)** crashes.\n\nSecond, Rust enforces **Aliasing XOR Mutability**: a value may have many simultaneous shared read references (`&T`) OR one exclusive mutable reference (`&mut T`), never both at once. That single rule eliminates **Data Races**—unsynchronized concurrent writes that silently corrupt shared memory—across threads before a binary ever runs.\n\nBecause every ownership and lifetime check resolves before code generation, compiled Rust binaries execute bare-metal machine code free of reference-counting overhead or GC pauses. With Microsoft and Google security audits attributing roughly 70% of severe C/C++ vulnerabilities to memory safety bugs, eliminating that entire class at compile time explains Rust’s adoption in Linux kernel modules, Cloudflare’s **Pingora** proxy, and fast developer tools like `uv` and `ruff`.',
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
        tr: 'Ekrana `2 + 3 * 4` gibi bir ifade yazdığında dil motoru bunu soldan sağa düz bir yazı dizisi olarak okumaz; önce çarpmanın toplamadan önce yapılacağını açıkça gösteren dallı bir ağaç yapısı kurar. **Soyut Sözdizimi Ağacı (AST)** adı verilen bu yapı kodunun gerçek anlam iskeletidir; kod biçimlendiriciler, hata tarayıcılar ve dönüştürücüler hep bu ağacı dolaşır.\n\nPeki tarayıcıdaki JavaScript ya da sunucudaki Java gibi diller, tüm projeyi daha en baştan yavaşça yerel makine koduna derlemeden nasıl bu kadar seri çalışır? Burada **Bytecode** devreye girer: motor kod ağacını önce hızlıca başlatılabilen sıkıştırılmış bir ara komut dizisine çevirir ve beklemeden yürütmeye geçer.\n\nProgram çalışırken motor arka planda hangi döngülerin ve fonksiyonların binlerce kez çağrıldığını sessizce izler. **Tam Zamanında Derleme (JIT)** yaklaşımıyla yalnızca o yoğun kullanılan "sıcak" parçaları program çalışırken yerel işlemci diline çevirip tam hıza çıkarır.\n\nBu katmanlı akış olmasaydı ya her web sayfasını açtığında saniyelerce derleme beklerdik ya da dinamik diller hep yavaş kalırdı; bugün Chrome’dan Node.js’e, Python ve JVM araçlarından kod editörlerine kadar modern geliştirme araçları bu mekanizmaya yaslanır.',
        en: 'When you write `2 + 3 * 4`, a language engine does not scan it left-to-right like flat prose; it builds a branching **Abstract Syntax Tree (AST)** encoding that multiplication binds tighter than addition. That tree is your code’s true skeleton—and formatters, linters, and transpilers all operate by walking it.\n\nSo how do dynamic or virtual-machine languages launch fast without compiling a massive native executable upfront? They compile that tree rapidly into compact **Bytecode**, letting execution start immediately rather than stalling at startup.\n\nWhile the program runs, a built-in profiler watches which functions and loops repeat thousands of times (**Hot Paths**). **Just-In-Time (JIT)** compilation then translates just those busy paths into raw CPU instructions on the fly, unlocking native-like speed where it actually matters.\n\nWithout this tiered pipeline, web pages would either pause to compile before opening or crawl through slow interpretation—instead, ASTs, bytecode, and JIT power browsers, Node.js, the JVM, and modern editor tooling every day.',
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
        tr: 'Çok katmanlı sanal makineler hızlı başlangıç ile yüksek steady-state hızını kademeli olarak birleştirir. Kaynak dosya önce **AST** ağacına ayrıştırılır (Babel, TypeScript ve ESLint gibi araçlar da kod dönüşümlerini bu ağaç üzerinde yapar), ardından JVM’de yığın tabanlı veya V8’in **Ignition** yorumlayıcısında yazmaç tabanlı kompakt **Bytecode** üretilir. Fonksiyonların çağrı sıklığı arttıkça kod sırasıyla hızlı derleyen **Baseline JIT** ve agresif optimize eden **Optimizing JIT** katmanlarına terfi eder.\n\nV8’de **Ignition** yorumlayıcısı Bytecode çalıştırırken her özellik okuma ve çağrı noktasında **Inline Cache (IC)** yapıları üzerinden gelen değerlerin tiplerini ve nesne şekillerini (**Hidden Classes**) kaydeder. Bir döngü yeterince ısındığında **Maglev** ve **TurboFan** gibi optimize edici JIT derleyicileri, "bu değişkene şimdiye kadar hep aynı şekilli tam sayılar geldi" varsayımıyla (**Speculative Optimization**) son derece hızlı makine kodu üretir.\n\nDinamik dillerde varsayımlar sonradan bozulabilir—örneğin binlerce kez tam sayı alan bir fonksiyona aniden bir metin veya farklı şekilli bir nesne gelebilir. Bu durumda motor çökmez; anında **Deoptimization (Bailout)** mekanizmasını tetikleyerek makine kodunu bırakıp güvenli biçimde Bytecode yorumlayıcısına geri döner. Bu geri dönüş sıklaşırsa performans ciddi ölçüde düşer.\n\nBu nedenle **JIT** motorları birkaç saniyelik ısınma (**Warm-Up**) süresini ve ekstra bellek maliyetini rahatça eriten uzun ömürlü web sunucularında ve tarayıcılarda C++’a yaklaşan hızlar yakalar; buna karşın milisaniyede açılıp kapanan CLI araçları ve **Serverless** fonksiyonlar ısınma şansı bulamadığı için Go/Rust gibi **AOT** ikili dosyaları ya da önceden hazırlanmış V8 Heap Snapshot’larını tercih eder.',
        en: 'Tiered virtual machines bridge instant startup and peak throughput across escalating execution layers. Source code parses into an **AST** (the same tree walked by Babel, ESLint, and TypeScript), compiles rapidly into compact **Bytecode**—stack-based on the JVM or register-based in V8’s **Ignition** interpreter—and escalates hot functions upward into a fast **Baseline JIT** and then an aggressive **Optimizing JIT**.\n\nWhile Ignition interprets bytecode, **Inline Caches (ICs)** attached to property reads and calls record observed argument types and object shapes (**Hidden Classes**). Once a loop runs thousands of times, V8’s **Maglev** and **TurboFan** compilers emit **Speculative Optimization**—tight native machine code built on the assumption that those same types and shapes will keep arriving.\n\nBecause dynamic languages offer no compile-time promise, an unexpected string or mutated object shape may arrive later. When that happens, a safety guard triggers **Deoptimization (Bailout)**, discarding the specialized native code and seamlessly falling back to bytecode without crashing—though frequent bailouts cripple hot-loop speed.\n\nLong-lived API servers and browsers amortize JIT warm-up CPU and extra RAM within seconds, letting live profile-guided specialization rival static binaries. By contrast, short-lived CLIs and cold-start **Serverless** functions exit before JIT warm-up finishes, explaining why they favor AOT binaries (Go/Rust) or pre-initialized V8 heap snapshots.',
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
        tr: 'Birçok geliştirici Git’te yeni bir dal (`branch`) açtığında bilgisayarın tüm proje klasörünü baştan kopyaladığını sanır. Oysa Git’te bir dal yalnızca belirli bir kayıt noktasının üzerine yapıştırılmış hafif bir isim etiketidir; `HEAD` ise o an hangi etiketin üzerinde çalıştığını gösteren yer imidir. Bu yüzden yüzlerce dalı olan bir projede bile dal değiştirmek saniyenin onda birinde gerçekleşir.\n\nEkip arkadaşların ana dalda ilerlerken sen kendi özellik dalında işini tamamladın; şimdi ayrılmış iki yolu yeniden birleştirmenin iki farklı felsefesi vardır. **Merge**, iki dalın ucunu yeni bir buluşma noktasıyla birbirine bağlar ve "ekip şu tarihte ayrıldı, bu tarihte buluştu" şeklindeki gerçek tarihçeyi hiç değiştirmeden saklar.\n\n**Rebase** ise senin yaptığın adımları eski temelinden söküp ana dalın en güncel ucuna sırayla yeniden uygular. Böylece proje geçmişi sanki herkes tek bir düz çizgide sırayla çalışmış gibi tertemiz ve okunaklı görünür—fakat kayıtların kimlikleri değiştiği için başkalarının da üstünde çalıştığı paylaşılan dallarda dikkatsizce kullanılırsa ekip arkadaşlarının geçmişiyle çatışır.\n\nBu iç yapıyı bilmek, bir ekibin Pull Request incelemelerini temiz tutmasından yanlışlıkla silinen çalışmaların yerel geçmişten kurtarılmasına ve `git bisect` ile hatalı güncellemenin saniyeler içinde bulunmasına kadar günlük iş akışını tamamen değiştirir.',
        en: 'Many developers imagine creating a Git branch duplicates the entire project folder behind the scenes. In reality, a branch is just a tiny movable label pointing to one recorded snapshot, and `HEAD` simply marks whichever label you have checked out—which is why switching branches across huge projects finishes in a split second.\n\nWhen teammates move the main line forward while you finish work on a feature branch, two philosophies reunite the paths. **Merge** creates a new junction tying both branch tips together, preserving the authentic branching timeline of parallel work.\n\n**Rebase** lifts your feature commits off their old starting point and replays them cleanly onto the newest main tip. History becomes a crisp straight line that is effortless to read—yet because replaying mints brand-new milestone identities, rebasing a branch teammates already pulled creates painful history splits.\n\nUnderstanding how these pointers work transforms daily collaboration: teams keep Pull Requests tidy, pinpoint bugs quickly along clean logs, and recover lost work confidently even after a messy reset.',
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
        tr: 'Git’te her commit kimliği (**SHA-1 / SHA-256 Hash**), yalnızca o andaki klasör ve dosya ağacının (`tree`) değil, aynı zamanda **ebeveyn commit kimliklerinin (`parent`)**, yazar bilgisinin ve zaman damgasının kriptografik özetinden üretilir. Ebeveyn hash’i kimliğin ayrılmaz parçası olduğu için, dosya içerikleri tek bayt bile değişmese bir commit’i farklı bir temel commit’in üzerine taşımak mutlaka yepyeni bir Commit ID doğurur.\n\n`git merge` çalıştırıldığında Git **DAG (Yönlü Döngüsüz Graf)** üzerinde iki dalın en yakın ortak atasını (**Merge Base**) bulur, üç noktalı fark birleştirmesi (**3-Way Merge**) yapar ve iki `parent` hash’ini birden referans alan bir Merge Commit ile dalları yeniden bağlar. Buna karşın `git rebase main` komutu, ortak atadan sonraki senin yerel commit’lerini tek tek diff yamalarına dönüştürür, dal işaretçisini `main` ucuna taşır ve her yamayı sırayla uygulayarak yeni düğümler oluşturur.\n\nBaşkalarının üzerine yeni iş eklediği paylaşılan bir dalı rebase ettiğinde eski commit kimlikleri yok olup yenileri oluşur; ekip arkadaşların `git pull` yaptığında aynı değişiklikleri çifte çakışma olarak yeniden çözmek zorunda kalır. Bu yüzden güvenli ekip kuralı nettir: yalnızca kendi özel özellik dallarını `rebase` ile güncelle, `main` dalına alırken **Merge** veya tek commit’e sıkıştıran **Squash & Merge** kullan.\n\nYeniden yazılmış kendi PR dalını uzak sunucuya iterken de körü körüne `git push --force` kullanmak yerine, yalnızca uzak dal senin son çektiğin halde duruyorsa itmeye izin veren `--force-with-lease` bayrağı tercih edilir. Bir rebase ters giderse de Git’in yerel `HEAD` hareketlerini 30+ gün kaydeden **Reflog (`git reflog`)** günlüğü üzerinden eski commit kimliğine her zaman geri dönülebilir.',
        en: 'Every Git commit ID is a cryptographic digest (**SHA-1 / SHA-256**) calculated over its snapshot `tree`, author metadata, timestamp, and **parent commit hashes**. Because parent IDs are baked straight into a commit’s cryptographic identity, moving a commit onto a new parent inevitably generates a brand-new commit hash even when every file inside stays identical.\n\nRunning `git merge` searches the commit **DAG (Directed Acyclic Graph)** for the **Merge Base** (the nearest shared ancestor), computes a **3-Way Merge** comparing both tips against that base, and records a junction commit carrying two `parent` links. By contrast, `git rebase main` extracts each local commit since the merge base as a patch, resets the branch pointer onto the latest `main` tip, and replays those patches sequentially as fresh commit nodes.\n\nRebasing a shared branch that teammates have already pulled orphans old commit IDs; when colleagues pull later, Git treats the replayed commits as divergent duplicates and forces repeated conflict resolution. Safe teams keep rebasing strictly on private feature branches and integrate into `main` via **Merge** or **Squash & Merge** (collapsing WIP commits into one clean commit).\n\nWhen pushing a rebased personal PR branch, engineers use `--force-with-lease` rather than reckless `--force`: it rejects the push if someone else updated the remote branch unexpectedly. And if a local rebase goes sideways, **Git Reflog (`git reflog`)** logs every local `HEAD` movement for weeks so you can jump back to the exact pre-rebase commit hash anytime.',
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
        tr: 'Yeni bir yazılım ürününe başlarken Kullanıcı, Sipariş ve Ödeme gibi tüm iş alanlarını tek bir uygulamanın içinde ama düzenli modül sınırlarıyla tutmak (**Modüler Monolit**) geliştirme hızını olağanüstü yükseltir. Parçalar aynı bellek alanında çalıştığı için birbirlerini anında çağırır ve veritabanını tek adımda tutarlı biçimde günceller.\n\nAncak şirket büyüyüp onlarca ekip aynı anda aynı kod deposuna günde yüzlerce değişiklik göndermeye başladığında, herkesin tek bir ortak yayın takvimini beklemesi tıkanıklık yaratabilir; ayrıca ağır video işleyen veya yapay zeka çalıştıran bir bölümün geri kalandan tamamen farklı sunuculara ihtiyacı doğabilir. Sistemi ağ üzerinden konuşan bağımsız parçalara bölmek (**Mikroservisler**) ekiplere ayrı yayın ve donanım ölçekleme özgürlüğü verir.\n\nNe var ki bu ayrılık ücretsiz değildir: program içinde şimşek hızıyla biten bir fonksiyon çağrısı artık ağ üzerinden giden, gecikebilen, yarı yolda kesilebilen veya sırası karışabilen bir mesaja dönüşür. Küçük bir ekibin erkenden onlarca servise bölünmesi ürün geliştirmeyi durma noktasına getirebilir.\n\nBu nedenle Shopify gibi dev ölçeklere ulaşmış pek çok sistem dahil projelerin büyük çoğunluğu temiz bir Modüler Monolit ile başlar ve yalnızca gerçek büyüme zorladığında ayrık servislere geçer.',
        en: 'When launching a product, keeping Users, Orders, and Billing inside one deployable application with disciplined internal boundaries (**Modular Monolith**) keeps shipping remarkably fast. Modules invoke one another directly in shared memory and update the database in one atomic step.\n\nAs an organization grows to dozens of teams pushing changes daily, coordinating one shared release train can stall everyone—or a heavy video-encoding or AI module may demand completely different servers from standard web pages. Splitting into independent **Microservices** lets teams deploy and scale separately.\n\nYet independence carries a steep tax: instant in-memory calls turn into network hops that can time out, fail halfway, or arrive out of order. Splitting a small team across twelve microservices early on often buries product work under infrastructure plumbing.\n\nThat is why even massive platforms like Shopify thrive inside disciplined Modular Monoliths, extracting independent network services only when organizational friction or distinct compute profiles clearly demand it.',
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
        tr: '**Modüler Monolit**, tüm iş alanlarını tek bir derlenmiş dağıtım biriminde toplarken modüller arası erişimi katı arayüz sözleşmeleriyle sınırlar ve tüm veri güncellemelerini yerel **ACID** (tek adımda ya tamamen uygulanan ya tamamen geri alınan) veritabanı işlemleriyle güvenceye alır. **Mikroservisler** ise her iş alanını (**Bounded Context**—kendi terimleri ve veri kuralları olan bağımsız alan) ayrı bir süreç, ayrı bir CI/CD yayın hattı ve dışarıdan doğrudan SQL `JOIN` atılamayan **kendi özel veritabanıyla (Database-per-Service)** izole eder.\n\nAğ sınırı geçtiği anda maliyet profili kökten değişir: aynı bellek içindeki bir modül çağrısı ~10–100 nanosaniyede tamamlanırken, mikroservisler arası **HTTP** veya **gRPC** çağrısı veriyi serileştirme, **TLS** şifreleme ve yük dengeleyici atlamalarıyla ~1–10 milisaniye (yaklaşık 10.000 kat daha yavaş) sürer. Üstelik bir servis geçici olarak yanıt veremediğinde çağrı zincirinin tüm sistemi devirmemesi için arızalı servisi geçici devre dışı bırakan **Circuit Breaker**, aralıkları katlayarak tekrar deneyen **Exponential Backoff Retry**, çok adımlı tutarlılık için **Saga / Outbox** ve **OpenTelemetry** dağıtık izleme altyapısı zorunlu hale gelir.\n\nMikroservisler ham kod çalışma hızını artırmaz; aksine **Conway Yasası** (yazılım mimarisinin onu üreten ekiplerin iletişim yapısını yansıtması) uyarınca yüzlerce geliştiricinin birbirini bloke etmeden yayın yapabilmesini ve GPU yoğun yapay zeka servislerinin hafif REST API’lerden bağımsız ölçeklenmesini sağlar.\n\nVeritabanını bölemeden yalnızca uygulama kodunu ayrı konteynerlere dağıtmak ise sektörün en pahalı anti-deseni olan **Dağıtık Monolit (Distributed Monolith)** yaratır: hem mikroservislerin ağ gecikmesini ve kısmi arızalarını yaşarsın hem de tek ortak veritabanı şeması yüzünden hiçbir servisi bağımsız güncelleyemezsin.',
        en: 'A **Modular Monolith** compiles all business domains into a single deployable unit while enforcing strict internal module interfaces and backing writes with local **ACID** transactions (all-or-nothing guarantees). **Microservices** instead isolate each **Bounded Context** (an autonomous business domain owning its own rules and vocabulary) into an independent process, separate CI/CD release pipeline, and private **Database-per-Service** where cross-service SQL `JOIN` queries are forbidden.\n\nCrossing a network boundary transforms latency and failure modes: an in-process function call finishes in ~10–100 nanoseconds, whereas a cross-service **HTTP** or **gRPC** hop pays serialization, **TLS** encryption, and load-balancer routing—roughly ~1–10 milliseconds, or orders of magnitude slower. To stop one degraded downstream service from cascading across the fleet, teams must add **Circuit Breakers** (tripping fast when a dependency fails), **Exponential Backoff Retries**, **Saga/Outbox** compensations, and **OpenTelemetry** distributed tracing across hops.\n\nMicroservices do not make individual requests faster; they solve **Conway’s Law** (system boundaries mirroring team communication structure) so large organizations deploy autonomously without merge bottlenecks, while allowing asymmetric scaling—such as keeping GPU-heavy inference workers separate from light CRUD APIs.\n\nSplitting application code into separate containers while still sharing one central database creates a **Distributed Monolith**: the worst-of-both-worlds anti-pattern combining network fragility with tight schema coupling.',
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

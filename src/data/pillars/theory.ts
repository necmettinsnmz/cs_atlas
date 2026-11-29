import type { ConceptNode } from '../../types/atlas';

export const THEORY_NODES: ConceptNode[] = [
  {
    id: 'theory',
    parentId: 'root',
    pillarId: 'theory',
    depth: 1,
    title: {
      tr: 'Temel Matematik & Kuram (Theory)',
      en: 'Theory & Mathematical Foundations',
    },
    shortSummary: {
      tr: 'Bilgisayarların neyi, ne kadar hızlı ve hangi mantıkla çözebileceğinin sınırlarını çizer.',
      en: 'Defines the logic, boundaries, and limits of what computers can solve and how fast.',
    },
    tags: ['theory', 'kuram', 'matematik', 'logic', 'mantık'],
    intuition: {
      explanation: {
        tr: 'Yazılım dünyasında popüler araçlar ve kütüphaneler her birkaç yılda bir değişir; bugün herkesin konuştuğu bir çatı beş yıl sonra yerini yenisine bırakabilir. Peki on yıllardır hiç eskimeden ayakta kalan şey nedir? Bilgisayarların nasıl düşündüğünü ve bir problemin doğasının ne olduğunu açıklayan temel ilkeler.\n\nKuramsal bilgisayar bilimi, kod yazmaya başlamadan önce eline bir pusula verir. Karmaşık bir iş isteğine baktığında onun harita üzerinde bir yol bulma mı, belirli kurallara göre aşama değiştirme mi, yoksa veri büyüdükçe seçenekleri hızla katlanan bir bulmaca mı olduğunu hemen fark edersin.\n\nBu bakış açısını kazandığında, "10 kullanıcıda sorunsuz çalışan kod 1.000 kullanıcıda neden kilitlendi?" gibi gizemli sorunlar anlam kazanır. Aynı fikirler hem basit form kontrollerinin hem de dev bulut sistemlerinin temelini oluşturur.',
        en: 'In software, trendy libraries and frameworks rotate every few years, yet the foundational rules underneath have stayed solid for decades. Before picking a tool or writing a single function, theory gives you a compass for what machines can actually solve.\n\nInstead of guessing in the dark, theoretical foundations let you look at a messy real-world task and recognize its underlying shape. You start seeing whether a feature is fundamentally about navigating connections, stepping cleanly through allowed states, or tackling combinations that explode as inputs grow.\n\nWith that lens, mysterious scaling failures—like code that feels instant for 10 items and freezes at 100—make immediate sense. The exact same ideas quietly power everyday search bars, database queries, and reliable distributed services.',
      },
      analogy: {
        title: { tr: 'Fizik Kanunları Gibi', en: 'The Physics of Computing' },
        story: {
          tr: 'Uçak mühendisliği için aerodinamik neyse, yazılım mühendisliği için kuram odur. Işık hızını aşan bir motor tasarlamaya çalışıp boşa zaman harcamamanı sağlar.',
          en: 'Just as aerodynamics stops engineers from trying to build perpetual-motion planes, CS theory stops you from trying to solve impossible problems in polynomial time.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Biçimsel Modelleme ve Donanımdan Bağımsız İspat (Formal Modeling & Proofs):** Kuramsal bilgisayar bilimi, belirsiz yazılım gereksinimlerini kesin matematiksel yapılara—kümeler, graflar, durum makineleri ve soyut hesaplama modellerine—dönüştürür. Bu soyutlama sayesinde bir algoritmanın hem her girdi için doğruluğu (Correctness) hem de büyüme hızı, CPU saat hızından veya dilden bağımsız olarak kanıtlanabilir.\n\n**Üç Kuramsal Araç Seti: Ayrık Yapılar, Otomata ve Karmaşıklık (Discrete, Automata & Complexity Toolkits):** Günlük mühendislik üç temel kuram sütunu üzerinde yükselir. **Ayrık Matematik**, mantıksal koşulları ve ilişkisel veri kümelerini kurar; **Otomata ve Graf Teorisi**, derleyici sözcük tarayıcılarını (Lexer), paket bağımlılık çözücülerini ve ağ yönlendiricilerini çalıştırır; **Karmaşıklık Teorisi** ise bir problemin girdi büyüdükçe polinom zamanda çözülüp çözülemeyeceğini sınıflandırır.\n\n**Sorgu Planlama ve Biçimsel Doğrulama Uygulamaları (Query Planning & Formal Verification):** Üretim ortamında veritabanı sorgu planlayıcıları (Query Planner), milyonlarca satır arasında en ucuz birleştirme sırasını seçerken ilişkisel cebir ve graf araması kullanır. Bulut altyapısı ekipleri ise dağıtık depolama protokollerindeki nadir yarış durumlarını (Race Condition) tek satır uygulama kodu yazmadan önce **TLA+** gibi biçimsel doğrulama araçlarıyla yakalar.',
        en: '**Formal Modeling & Hardware-Independent Proofs:** Theoretical computer science strips away hardware noise and translates software requirements into exact mathematical structures—sets, graphs, state machines, and formal models of computation. Once modeled, engineers can prove invariant correctness and asymptotic scaling bounds independently of CPU clock speeds or programming languages.\n\n**Core Toolkits: Discrete Structures, Automata & Complexity:** Three toolkits underpin everyday systems engineering. **Discrete Math** formalizes boolean guards and relational set algebra; **Automata and Graph Theory** drive compiler lexers, dependency resolvers, and packet routers; and **Complexity Theory** separates problems tractable in polynomial time from combinatorial blowups.\n\n**Query Planning & Formal Verification in Production:** In production databases, query planners combine relational algebra and graph search to pick optimal execution plans in microseconds. At cloud scale, infrastructure teams model distributed consensus protocols in formal specification languages like **TLA+** to expose subtle race conditions long before shipping code.',
      },
      tradeoffs: {
        tr: 'Teorik olarak en iyi (optimal) çözüm bazen aşırı karmaşıktır; pratikte sezgisel (heuristic) veya yaklaşık çözümler tercih edilir.',
        en: 'The theoretically optimal solution can be overly complex in practice; engineers often choose simpler approximations or heuristics.',
      },
      pitfall: {
        tr: 'NP-Hard bir problemi fark etmeden "her durumu deneyen" bir kod yazmak, kullanıcı sayısı 10’dan 100’e çıktığında sunucuyu kilitler.',
        en: 'Writing brute-force code for an NP-Hard problem without realizing it works for 10 items and hangs forever for 100.',
      },
    },
    examples: [
      {
        name: 'Regex Engine',
        category: 'Pattern Matching',
        usage: {
          tr: 'Form doğrulama ve log aramaları doğrudan Sonlu Otomata (Finite Automata) teorisini kullanır.',
          en: 'Form validation and log searching run directly on Finite Automata theory.',
        },
      },
      {
        name: 'TLA+',
        category: 'Formal Verification',
        usage: {
          tr: 'AWS mühendisleri DynamoDB ve S3 hatalarını kod yazmadan önce biçimsel mantıkla yakalar.',
          en: 'AWS engineers verify DynamoDB and S3 designs with formal logic before writing production code.',
        },
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'big-o',
        relation: { tr: 'Algoritma hızını ölçmek için kullanılır', en: 'Formalizes algorithm growth rates' },
      },
    ],
  },
  {
    id: 'discrete-math',
    parentId: 'theory',
    pillarId: 'theory',
    depth: 2,
    title: {
      tr: 'Ayrık Matematik & Mantık (Discrete Math)',
      en: 'Discrete Math & Logic',
    },
    shortSummary: {
      tr: 'Sürekli sayılar yerine kesikli adımlar, kümeler, doğruluk tabloları ve sayma sanatı.',
      en: 'The math of distinct steps, sets, truth tables, and counting rather than smooth curves.',
    },
    tags: ['discrete math', 'ayrık matematik', 'boolean', 'mantık', 'sets', 'kümeler'],
    intuition: {
      explanation: {
        tr: 'Günlük hayatta suyun sıcaklığı ya da bir arabanın hızı kesintisiz biçimde değişir; iki değer arasında sonsuz ara nokta vardır. Ancak bilgisayarların içinde "yarım elektrik sinyali" ya da "1,5 adet buton tıklaması" bulunmaz; dijital dünya tek tek sayılabilen, birbirinden net sınırlarla ayrılmış adımlardan oluşur.\n\nAyrık matematik, tam olarak bu kesikli ve sayılabilir dünyanın dilidir. Doğru-yanlış kurallarını hatasız birleştirmeyi, farklı gruplar arasındaki ortak elemanları karşılaştırmayı ve seçenek sayılarını hiçbir ihtimali atlamadan hesaplamayı öğretir.\n\nYazılımdaki erişim kurallarından iki tablodaki kayıtları eşleştirmeye, kimlik numaralarının çakışmamasını garantilemeye kadar günlük mühendislik kararlarının neredeyse tamamı bu sayılabilir matematik üzerinde durur.',
        en: 'In the physical world, quantities like temperature or speed flow smoothly with infinitely many values between any two points. Inside a computer, there is no "half a signal" or "1.5 button clicks"—everything happens in sharp, countable, distinct steps.\n\nDiscrete math is the native language of that countable world. It gives you reliable ways to combine true/false rules, compare overlapping groups of items, and count possibilities accurately without missing hidden edge cases.\n\nFrom checking user access rules to matching related records across tables and sizing unique ID spaces, everyday software behavior rests directly on this countable foundation.',
      },
      analogy: {
        title: { tr: 'Lego Parçaları vs Oyun Hamuru', en: 'Lego Bricks vs Clay' },
        story: {
          tr: 'Türev/integral (Calculus) akışkan oyun hamuru gibidir. Ayrık matematik ise tık diye birbirine oturan Lego parçalarıdır: her parça nettir, sayılabilir.',
          en: 'Calculus is like smooth modeling clay. Discrete math is like Lego bricks: distinct, countable pieces that snap together cleanly.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Önermeler Mantığı ve De Morgan Yasaları (Propositional Logic & De Morgan’s Laws):** Koşullu dallanmalar ve yetkilendirme korumaları iki değerli Boolean cebri üzerinde çalışır. **De Morgan Yasaları** (`!(A && B) === !A || !B` ve `!(A || B) === !A && !B`) ile doğruluk tabloları (Truth Tables), iç içe olumsuzlanmış karmaşık ifadeleri eşdeğer fakat sadeleştirilmiş formlara indirgeyerek sessiz erişim açıklarını engeller.\n\n**Küme Teorisi ve İlişkisel Cebir İşlemleri (Set Theory & Relational Algebra):** SQL motorları satırları tek tek gezmek yerine kümeler üzerinde çalışır. `INNER JOIN` ve `INTERSECT` küme kesişimi, `UNION` küme birleşimi, `EXCEPT` ise küme farkı mantığıyla tanımlanır; sorgu iyileştiriciler bu cebirsel özdeşlikleri kullanarak filtreleri aşağı iter (Predicate Pushdown) ve ara sonuç kümelerini küçültür.\n\n**Kombinatorik Çakışma Hesabı ve Modüler Aritmetik (Combinatorics & Modular Arithmetic):** Sistem kapasitesi planlarken kombinatorik sayma formülleri, örneğin **Doğum Günü Paradoksu (Birthday Paradox)** üzerinden `k` bitlik bir ID veya hash uzayında %50 çakışma riskine ne zaman ulaşılacağını (`~2^(k/2)`) hesaplar. **Modüler Aritmetik** (`hash(key) % N`) ise anahtarları sonlu sunucu kovalarına deterministik biçimde paylaştırır ve açık anahtarlı şifrelemenin temelini oluşturur.',
        en: '**Propositional Logic & De Morgan’s Laws:** Conditional branches and authorization guards operate over two-valued Boolean algebra. Applying **De Morgan’s Laws** (`!(A && B) === !A || !B` and `!(A || B) === !A && !B`) alongside truth tables simplifies negated compound guards into unambiguous equivalents, eliminating subtle auth bypasses.\n\n**Set Theory & Relational Set Operations:** Relational databases evaluate queries as set transformations rather than procedural loops. Operations like `INNER JOIN`, `INTERSECT`, `UNION`, and `EXCEPT` correspond directly to intersections, unions, and set differences, enabling query optimizers to reorder joins and push filters down cleanly.\n\n**Combinatorics, Collision Bounds & Modular Arithmetic:** Counting formulas—such as the **Birthday Paradox** bound (`~2^(k/2)`)—let engineers calculate exact collision probabilities before choosing 32-bit integers vs 128-bit UUIDs. **Modular Arithmetic** (`hash(key) % N`) maps unbounded keys deterministically into finite hash buckets or shard rings and underpins public-key cryptography.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yetkilendirme kuralları, çoklu filtre sorguları, şema/ID kapasite hesabı ve hash tabanlı veri dağıtımı tasarlarken doğrudan uygula.',
          en: 'Apply directly when designing authorization rules, multi-condition filters, ID space sizing, or hash-based partitioning.',
        },
        avoidWhen: {
          tr: 'Fizik simülasyonu, ses/görüntü sinyal işleme veya gradyan inişi (Gradient Descent) gibi sürekli optimizasyon problemlerinde ayrık modeller yerine sürekli matematik (Calculus/Lineer Cebir) kullan.',
          en: 'Avoid forcing purely discrete models onto continuous optimization problems like physics engines, signal processing, or neural network gradient descent.',
        },
      },
      tradeoffs: {
        tr: 'İç içe karmaşık boolean koşulları kısa görünse de okunabilirliği düşürür; doğruluk tablolarıyla sadeleştirmek hata oranını azaltır.',
        en: 'Dense nested boolean expressions save lines but hurt readability; simplifying via truth tables prevents subtle logic bugs.',
      },
      pitfall: {
        tr: 'De Morgan kuralını yanlış uygulamak (`!(A && B)` yerine `!A && !B` yazmak) yetkilendirme ve filtreleme hatalarının en klasik sebebidir.',
        en: 'Misapplying De Morgan’s law (writing `!A && !B` instead of `!A || !B` for `!(A && B)`) is a classic source of auth bugs.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL JOINs',
        category: 'Database',
        usage: {
          tr: 'INNER, LEFT ve UNION sorguları doğrudan küme teorisi kesişim/birleşim işlemleridir.',
          en: 'INNER, LEFT, and UNION queries are direct applications of mathematical set operations.',
        },
      },
      {
        name: 'Feature Flags',
        category: 'Product Engineering',
        usage: {
          tr: 'Kullanıcı segment kuralları Boolean mantık ağaçları olarak değerlendirilir.',
          en: 'User targeting rules evaluate as boolean logic trees.',
        },
      },
    ],
    prerequisites: ['theory'],
    crossLinks: [
      {
        targetId: 'digital-logic',
        relation: { tr: 'Mantık kapıları Boolean cebrini donanıma döker', en: 'Logic gates implement boolean algebra in silicon' },
      },
      {
        targetId: 'relational-sql',
        relation: { tr: 'SQL sorguları küme teorisine dayanır', en: 'SQL is built on relational set theory' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Sürekli Matematik (Calculus)', en: 'Continuous Math (Calculus)' },
      rightTitle: { tr: 'Ayrık Matematik (Discrete)', en: 'Discrete Math (CS Core)' },
      rows: [
        {
          aspect: { tr: 'Değerler', en: 'Values' },
          left: { tr: 'Sonsuz hassas reel sayılar (3.14159...)', en: 'Smooth real numbers (3.14159...)' },
          right: { tr: 'Kesikli birimler: Bitler, tam sayılar, düğümler', en: 'Distinct units: bits, integers, nodes' },
        },
        {
          aspect: { tr: 'Ana Araç', en: 'Core Tool' },
          left: { tr: 'Türev, integral, limit', en: 'Derivatives, integrals, limits' },
          right: { tr: 'Mantık, kümeler, graflar, modüler aritmetik', en: 'Logic, sets, graphs, modular arithmetic' },
        },
        {
          aspect: { tr: 'CS Kullanımı', en: 'CS Usage' },
          left: { tr: 'Yapay zeka gradyan inişi, fizik motorları', en: 'ML gradient descent, physics engines' },
          right: { tr: 'Algoritmalar, SQL, şifreleme, devre tasarımı', en: 'Algorithms, SQL, crypto, circuit design' },
        },
      ],
    },
  },
  {
    id: 'graph-theory',
    parentId: 'theory',
    pillarId: 'theory',
    depth: 2,
    title: {
      tr: 'Graf Teorisi (Graph Theory)',
      en: 'Graph Theory',
    },
    shortSummary: {
      tr: 'Noktalar (düğümler) ve aralarındaki bağlarla (kenarlar) ilişkili dünyayı modelleme yöntemi.',
      en: 'Modeling interconnected systems using vertices (nodes) and edges (relationships).',
    },
    tags: ['graph', 'graf', 'bfs', 'dfs', 'dijkstra', 'sosyal ağ', 'harita'],
    intuition: {
      explanation: {
        tr: 'Bir şeyi başka bir şeye bağlayan her gerçek dünya sistemi aslında bir ağdır. Sosyal medyada kimin kimi takip ettiği, şehirler arasındaki yollar, yazılım paketlerinin birbirine olan bağımlılıkları ya da uçuş bağlantıları düz bir tabloya sıkıştırılamaz; doğal olarak noktalar ve çizgiler oluşturur.\n\nGraf teorisi bu karmaşık ağları yalnızca iki temel parçayla anlatır: varlıkları temsil eden **Düğümler (Nodes)** ve aralarındaki bağlantıları gösteren **Kenarlar (Edges)**. Bu bağlantılar bazen tek yönlüdür ("Ali Ayşe’yi takip ediyor"), bazen de "bu yol 15 dakika sürer" gibi bir maliyet veya mesafe etiketi taşır.\n\nBir problemi graf olarak görmeye başladığında, birbirinden tamamen alakasız duran rota bulma, kurulum sırası belirleme ve öneri üretme gibi sorunların aslında aynı temel bağlantı yapısına sahip olduğunu keşfedersin.',
        en: 'Almost any real-world system built out of relationships forms a network. Friendships on social apps, streets linking neighborhoods, software packages depending on one another, and airline connections cannot live cleanly inside a flat list—they naturally form dots and lines.\n\nGraph theory captures these connections using just two intuitive parts: **Nodes** representing entities and **Edges** representing links between them. Links can point one way (like following someone online) or carry practical weights such as travel time or cost.\n\nOnce you learn to spot a graph inside a messy problem, wildly different tasks—planning delivery routes, ordering library installs, or tracing recommendations—suddenly share one unified mental model.',
      },
      analogy: {
        title: { tr: 'Metro Haritası', en: 'Subway Transit Map' },
        story: {
          tr: 'İstasyonlar düğümdür (node), raylar kenardır (edge). "En az aktarmayla nasıl giderim?" sorusu BFS, "En hızlı sürede nasıl giderim?" sorusu Dijkstra algoritmasıdır.',
          en: 'Stations are nodes and tracks are edges. Asking "fewest stops?" is Breadth-First Search; asking "fastest route with travel times?" is Dijkstra’s algorithm.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Graf Sınıflandırması ve DAG Yapıları (Graph Taxonomy & DAG Properties):** Biçimsel olarak $G = (V, E)$ şeklinde tanımlanan bir grafta kenarların yönlü olup olmaması (**Directed / Undirected**), sayısal ağırlık taşıması (**Weighted**) ve döngü içerip içermemesi kullanılacak algoritmayı belirler. Özellikle döngü barındırmayan yönlü graflar (**DAG — Directed Acyclic Graph**), derleme adımları, paket bağımlılıkları ve Git commit geçmişi için **Topolojik Sıralama (Topological Sort)** yapılmasını mümkün kılar.\n\n**Bellek Temsili: Bitişiklik Listesi vs Bitişiklik Matrisi (Adjacency List vs Matrix):** Graflar RAM’de başlıca iki yapıyla saklanır. **Bitişiklik Listesi (Adjacency List)** her düğüm için yalnızca komşularının dizisini tutar ve `O(V + E)` bellek harcar; komşu gezintisi hızlıdır. **Bitişiklik Matrisi (Adjacency Matrix)** ise `V × V` boyutunda bir tablo kullanarak iki düğüm arasındaki kenarı `O(1)` sürede kontrol eder fakat `O(V²)` bellek tüketir.\n\n**Seyrek Graf Ölçeklemesi ve Döngü Koruması (Sparse Graph Scaling & Cycle Prevention):** Gerçek dünya ağlarının neredeyse tamamı (yol haritaları, sosyal graflar, web linkleri) seyrektir (Sparse); yani düğüm başına ortalama kenar sayısı toplam $V$’ye kıyasla çok küçüktür. 1 milyon düğümlü bir yol ağında matris yaklaşık 1 TB RAM isterken bitişiklik listesi birkaç yüz megabayta sığar. Gezinme sırasında ise döngülerde sonsuz tekrarı önlemek için ziyaret edilen düğümler bir `visited` kümesinde veya bit dizisinde takip edilir.',
        en: '**Graph Taxonomy & DAG Properties:** Formally defined as $G = (V, E)$, a graph’s properties—whether edges are **directed**, carry numeric **weights**, or forbid cycles—dictate which algorithms apply. Directed graphs with zero cycles form **DAGs (Directed Acyclic Graphs)**, enabling **Topological Sorting** for build pipelines, package managers, and version history.\n\n**Memory Layout: Adjacency List vs Adjacency Matrix:** In memory, graphs use two primary representations. An **Adjacency List** stores each vertex’s outgoing neighbors in an array, consuming `O(V + E)` space and iterating neighbors fast. An **Adjacency Matrix** allocates a `V × V` grid giving `O(1)` edge-existence checks at a steep `O(V²)` memory cost.\n\n**Sparse Graph Scaling & Cycle Prevention:** Almost all production graphs—road networks, social feeds, dependency trees—are sparse, with far fewer edges than `V²`. At 1 million vertices, a dense matrix demands roughly 1 TB of RAM while an adjacency list fits in a few hundred megabytes. During traversal, algorithms maintain a `visited` hash set or bitset so cycles never trigger infinite loops.',
      },
      complexityOrMetrics: {
        tr: 'BFS / DFS: O(V + E) | Dijkstra (Heap): O((V + E) log V)',
        en: 'BFS / DFS: O(V + E) | Dijkstra (Heap): O((V + E) log V)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Varlıklar arası çoktan-çoğa (many-to-many) ilişkiler, bağımlılık sırası (DAG), rota bulma veya öneri ağları modellediğinde graf yapısını seç.',
          en: 'Choose graph models whenever data centers on many-to-many relationships, dependency ordering (DAGs), routing, or network reachability.',
        },
        avoidWhen: {
          tr: 'Veri sıkı bir hiyerarşiye uyuyorsa (tek ebeveyn) daha basit olan Ağaç (Tree) yapısını; sadece satır-sütun birleşimi gerekiyorsa ilişkisel tabloları tercih et.',
          en: 'Avoid general graph engines if your data is strictly hierarchical (use a Tree) or easily served by simple relational joins without multi-hop traversal.',
        },
      },
      tradeoffs: {
        tr: 'Adjacency Matrix iki düğümün bağlı olup olmadığını O(1) sürede söyler ama 1 milyon düğümde terabaytlarca RAM tüketir; gerçek sistemlerin %99’u Adjacency List kullanır.',
        en: 'An adjacency matrix checks connectivity in O(1) time but explodes in memory at scale; 99% of real-world graphs use adjacency lists.',
      },
      pitfall: {
        tr: 'Graf gezerken "ziyaret edildi" (visited) kümesini tutmayı unutmak, döngülü (cycle) bir ilişkide sonsuz döngüye girip Stack Overflow yaratır.',
        en: 'Forgetting a `visited` set while traversing a graph with cycles causes infinite loops and stack overflows.',
      },
    },
    examples: [
      {
        name: 'Google Maps',
        category: 'Navigation',
        usage: {
          tr: 'Yol ağını ağırlıklı graf olarak modeller ve A* / Dijkstra türevleriyle en kısa rotayı bulur.',
          en: 'Models road networks as weighted graphs and computes shortest routes using A* / Dijkstra variants.',
        },
      },
      {
        name: 'npm / Cargo',
        category: 'Package Managers',
        usage: {
          tr: 'Paket bağımlılıklarını DAG olarak çözer ve topolojik sıralamayla kurulum sırası belirler.',
          en: 'Resolves package dependencies as a DAG using topological sorting.',
        },
      },
    ],
    prerequisites: ['discrete-math'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'Ağaçlar, döngüsü olmayan özel graflardır', en: 'Trees are special acyclic connected graphs' },
      },
      {
        targetId: 'git-vcs',
        relation: { tr: 'Git commit geçmişi bir DAG yapısıdır', en: 'Git commit history is a Directed Acyclic Graph' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'a', label: { tr: 'Başlangıç (A)', en: 'Start (A)' } },
        { id: 'b', label: { tr: 'Durak (B)', en: 'Stop (B)' } },
        { id: 'c', label: { tr: 'Durak (C)', en: 'Stop (C)' } },
        { id: 'd', label: { tr: 'Hedef (D)', en: 'Target (D)' } },
      ],
      edges: [
        { id: 'ab', from: 'a', to: 'b', label: { tr: '2 dk', en: '2m' } },
        { id: 'ac', from: 'a', to: 'c', label: { tr: '6 dk', en: '6m' } },
        { id: 'bd', from: 'b', to: 'd', label: { tr: '3 dk', en: '3m' } },
        { id: 'cd', from: 'c', to: 'd', label: { tr: '1 dk', en: '1m' } },
      ],
      steps: [
        {
          label: { tr: '1. Başlangıç', en: '1. Start' },
          description: {
            tr: 'A düğümünden başlıyoruz; komşuları B (2 dk) ve C (6 dk).',
            en: 'We start at A; its neighbors are B (2m) and C (6m).',
          },
          activeNodeIds: ['a'],
        },
        {
          label: { tr: '2. En Kısa Adım', en: '2. Greedy Pick' },
          description: {
            tr: 'Dijkstra şu an en yakın olan B düğümünü (2 dk) seçer ve oradan D’ye bakar.',
            en: 'Dijkstra picks the closest unvisited node B (2m) and explores from there.',
          },
          activeNodeIds: ['a', 'b'],
          activeEdgeIds: ['ab'],
        },
        {
          label: { tr: '3. Hedefe Ulaş', en: '3. Reach Target' },
          description: {
            tr: 'A -> B -> D yolu toplam 5 dk sürer; A -> C -> D (7 dk) yolundan kısadır!',
            en: 'A -> B -> D totals 5m, beating A -> C -> D (7m)!',
          },
          activeNodeIds: ['a', 'b', 'd'],
          activeEdgeIds: ['ab', 'bd'],
        },
      ],
    },
  },
  {
    id: 'automata',
    parentId: 'theory',
    pillarId: 'theory',
    depth: 2,
    title: {
      tr: 'Otomata & Durum Makineleri (Automata & FSM)',
      en: 'Automata & State Machines',
    },
    shortSummary: {
      tr: 'Gelen girdiye göre belirli durumlar arasında kural dahilinde geçiş yapan soyut makineler.',
      en: 'Abstract machines that transition between defined states based on incoming inputs.',
    },
    tags: ['automata', 'fsm', 'state machine', 'regex', 'turing', 'durum makinesi'],
    intuition: {
      explanation: {
        tr: 'Bir e-ticaret siparişini düşün: "Ödeme Bekleniyor", "Hazırlanıyor", "Kargoda" ve "Teslim Edildi" aşamalarından geçer. Bir sipariş aynı anda hem kargoda hem iptal edilmiş olamaz; ayrıca ancak belirli bir olay gerçekleştiğinde bir sonraki aşamaya atlayabilir.\n\nOtomata ve Durum Makineleri fikri, bir sistemin bulunabileceği tüm geçerli aşamaları ve bir aşamadan diğerine geçiş kurallarını tek bir net şemada toplar. Kuralları böyle baştan sınırladığında sistemin şaşırması veya imkansız bir ara duruma düşmesi yapısal olarak engellenir.\n\nBu sade düşünce biçimi yalnızca sipariş ekranlarını değil; metin kalıplarını tarayan arama kutularından programlama dillerini okuyan araçlara kadar birçok sistemin sessiz motorudur.',
        en: 'Picture an online order moving through clear stages: "Awaiting Payment," "Packing," "Shipped," and "Delivered." An order can never be both shipped and canceled at once, and it can only advance when a specific valid event occurs.\n\nAutomata and State Machines capture every allowed stage and every legal move between them in one explicit rulebook. By listing transitions upfront, you make confusing half-broken intermediate states structurally impossible.\n\nThis clean stage-and-transition idea reaches far beyond checkout flows—it quietly drives text-pattern matchers, language scanners, and the communication protocols keeping connections stable.',
      },
      analogy: {
        title: { tr: 'Metro Turnikesi', en: 'Subway Turnstile' },
        story: {
          tr: 'Turnike ya "Kilitli" ya da "Açık" durumundadır. Kilitliyken kart basarsan Açık olur; Açıkken geçersen tekrar Kilitli olur. Kilitliyken itersen durum değişmez!',
          en: 'A turnstile is either Locked or Unlocked. Tap a card while Locked -> Unlocked. Walk through while Unlocked -> Locked. Push while Locked -> stays Locked!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Chomsky Hiyerarşisi ve Bellek Gücü Basamakları (Chomsky Hierarchy & Memory Tiers):** Otomata teorisi, soyut makineleri sahip oldukları bellek kapasitesine göre sınıflandırır. En temelde **Sonlu Durum Makinesi (FSM — Finite State Machine)** yalnızca o anki tek durumu hatırlar ve geçmişi unutur; buna bir yığın (Stack) belleği eklendiğinde **Yığıtlı Otomata (Pushdown Automaton)**, sınırsız okuma-yazma bandı eklendiğinde ise tam hesaplama gücüne sahip **Turing Makinesi** elde edilir.\n\n**Geçiş Fonksiyonu, Sözcük Tarayıcılar ve Yığıt Ayrıştırıcılar (Transition Tables, Lexers & Pushdown Parsers):** Bir FSM, deterministik geçiş fonksiyonunu `(Mevcut Durum, Girdi) -> Yeni Durum` tablosuyla yürütür; bu nedenle düzenli ifadeler (Regex) ve derleyici sözcük tarayıcıları (Lexer) metni tek geçişte `O(n)` sürede tarar. Ancak JSON süslü parantezleri veya iç içe HTML etiketleri gibi derinlik saymayı gerektiren gramerlerde FSM bellek sınırına çarpar ve yerini yığın tabanlı Pushdown Parser’lara bırakır.\n\n**Durum Patlamasını Önleme: Protokol ve İş Akışı Modelleme (Collapsing State Explosion):** Karmaşık iş akışlarında ve ağ protokollerinde (örneğin TCP’nin `LISTEN -> SYN_RCVD -> ESTABLISHED -> TIME_WAIT` yaşam döngüsü) durumu $k$ adet bağımsız `boolean` bayrağıyla tutmak $2^k$ kombinasyon üretir ve bunların çoğu geçersizdir. Açık bir FSM geçiş tablosu tanımlamak yalnızca geçerli birkaç durumu erişilebilir kılar.',
        en: '**The Chomsky Hierarchy & Machine Memory Tiers:** Automata theory ranks abstract machines by the memory they possess. At the base, a **Finite State Machine (FSM)** remembers only its single current state; adding an auxiliary stack yields a **Pushdown Automaton**, and providing an unbounded read/write tape produces a universal **Turing Machine**.\n\n**Transition Functions, Lexers & Pushdown Parsers:** A deterministic FSM evaluates `(CurrentState, Input) -> NextState` via a compact lookup table, allowing regular expressions and compiler lexers to scan flat token patterns in a single `O(n)` pass. Once syntax nests—such as matching arbitrary JSON braces or HTML tags—finite states cannot count depth, so language parsers step up to stack-backed Pushdown Automata.\n\n**Collapsing State Explosion in Protocols & Workflows:** Tracking multi-step workflows or network sockets (like TCP’s `LISTEN -> SYN_RCVD -> ESTABLISHED -> TIME_WAIT`) with $k$ separate boolean flags creates $2^k$ combinations, most of which are bugs. Modeling them as an explicit FSM transition table restricts runtime execution strictly to the valid states.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kesin aşamaları ve kurallı geçişleri olan iş akışlarında (ödeme, kimlik doğrulama, protokol yaşam döngüsü, UI adımları) mutlaka kullan.',
          en: 'Use explicit state machines for workflows with strict lifecycles and transition rules such as checkouts, auth flows, protocols, and multi-step UI.',
        },
        avoidWhen: {
          tr: 'Durum sayısı çok az (tek bir açık/kapalı ayarı) olduğunda veya birbirinden tamamen bağımsız ayar bayraklarını bir arada tutarken gereksiz şablon (Boilerplate) ekleme.',
          en: 'Skip formal state-machine libraries for trivial single-boolean toggles or independent configuration flags that do not transition together.',
        },
      },
      tradeoffs: {
        tr: 'State Machine kullanmak başta biraz daha fazla şema kodu gerektirir ama "imkansız ara durumları" (ör. iptal edilmiş siparişin kargolanması) tamamen engeller.',
        en: 'Explicit state machines add upfront boilerplate, but make impossible states (e.g. shipping a canceled order) structurally unreachable.',
      },
      pitfall: {
        tr: 'Durumu `isLoading`, `isError`, `isSuccess` gibi 5 ayrı boolean değişkenle tutmak, aynı anda hem `isLoading=true` hem `isError=true` olan hayalet bug’lar üretir.',
        en: 'Tracking state via 5 separate booleans (`isLoading`, `isError`, etc.) creates impossible combinations like loading and errored simultaneously.',
      },
    },
    examples: [
      {
        name: 'XState / React Reducers',
        category: 'UI Architecture',
        usage: {
          tr: 'Karmaşık ödeme veya çok adımlı form akışlarını deterministik durum makineleriyle yönetir.',
          en: 'Manages multi-step checkouts and async UI flows as deterministic state machines.',
        },
      },
      {
        name: 'TCP Connection States',
        category: 'Networking',
        usage: {
          tr: 'LISTEN, SYN_RECEIVED, ESTABLISHED, TIME_WAIT geçişleri tamamen bir FSM’dir.',
          en: 'TCP socket lifecycles (LISTEN -> SYN_RCVD -> ESTABLISHED -> TIME_WAIT) are an explicit FSM.',
        },
      },
    ],
    prerequisites: ['discrete-math'],
    crossLinks: [
      {
        targetId: 'compilers',
        relation: { tr: 'Derleyici lexer aşaması FSM kullanır', en: 'Compiler lexers run on Finite State Machines' },
      },
      {
        targetId: 'tcp-udp',
        relation: { tr: 'TCP protokolü durum makinesiyle çalışır', en: 'TCP connection lifecycle is a state machine' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'locked', label: { tr: 'Kilitli', en: 'Locked' } },
        { id: 'unlocked', label: { tr: 'Açık', en: 'Unlocked' } },
        { id: 'passed', label: { tr: 'Geçildi', en: 'Passed' } },
      ],
      edges: [
        { id: 'card', from: 'locked', to: 'unlocked', label: { tr: 'Kart Bas', en: 'Tap Card' } },
        { id: 'push', from: 'unlocked', to: 'passed', label: { tr: 'İt & Geç', en: 'Push' } },
        { id: 'reset', from: 'passed', to: 'locked', label: { tr: 'Kilitle', en: 'Lock' } },
      ],
      steps: [
        {
          label: { tr: '1. Bekleme', en: '1. Initial State' },
          description: { tr: 'Turnike Kilitli durumda bekler.', en: 'The turnstile waits in Locked state.' },
          activeNodeIds: ['locked'],
        },
        {
          label: { tr: '2. Geçiş Tetiklendi', en: '2. Valid Input' },
          description: { tr: 'Kart okutulunca durum Açık haline geçer.', en: 'Tapping a valid card transitions to Unlocked.' },
          activeNodeIds: ['unlocked'],
          activeEdgeIds: ['card'],
        },
        {
          label: { tr: '3. Döngü Tamamlanır', en: '3. Reset Cycle' },
          description: { tr: 'Kişi geçince turnike tekrar Kilitli durumuna döner.', en: 'Once walked through, it locks again.' },
          activeNodeIds: ['passed', 'locked'],
          activeEdgeIds: ['push', 'reset'],
        },
      ],
    },
  },
  {
    id: 'computability',
    parentId: 'theory',
    pillarId: 'theory',
    depth: 2,
    title: {
      tr: 'Hesaplanabilirlik & P vs NP',
      en: 'Computability & P vs NP',
    },
    shortSummary: {
      tr: 'Hangi problemler çözülemez (Halting Problem) ve hangilerini çözmek ile kontrol etmek farklıdır?',
      en: 'Which problems are fundamentally unsolvable, and why solving can be far harder than verifying.',
    },
    tags: ['p vs np', 'halting problem', 'np-complete', 'karmaşıklık', 'turing'],
    intuition: {
      explanation: {
        tr: 'Donanım ne kadar hızlanırsa hızlansın, her soruyu daha güçlü bir işlemci satın alarak çözebilir miyiz? Şaşırtıcı gerçek şu ki bazı problemlerin kesin çözümü matematiksel olarak **imkansızdır**—örneğin başka herhangi bir programın sonsuz döngüye girip girmeyeceğini her zaman %100 bilen evrensel bir kontrol aracı asla yazılamaz.\n\nÇözülebilen problemler arasında da derin bir uçurum vardır. Kimi işleri veri büyüse bile makul sürede bitiririz; kimi sorunlarda ise en iyi cevabı sıfırdan bulmak akıl almaz sayıda ihtimali denemeyi gerektirir. Buna karşılık birisi sana hazır bir aday çözüm verdiğinde, bunun kurallara uyup uymadığını kontrol etmek çok kolaydır.\n\nBu sınırı bilmek, bir yazılımcıyı "kusursuz ama asla bitmeyen" bir program yazmaya çalışmaktan kurtarır. Sorunun doğasını fark ettiğinde her ihtimali körü körüne denemek yerine yeterince iyi ve hızlı çalışan akıllı yaklaşımlar seçersin.',
        en: 'No matter how fast chips get, can buying stronger hardware solve every problem? Surprisingly, no. Some questions—like building one universal checker that predicts whether *any* arbitrary program will finish or loop forever—are mathematically impossible.\n\nEven among solvable problems, there is a dramatic divide. Some tasks stay manageable as data grows, while others require checking an astronomical maze of combinations to find the true best answer from scratch—yet verifying someone else’s proposed answer takes a split second.\n\nRecognizing this divide keeps engineers from chasing impossible perfection. Once you spot a combinatorially explosive task, you stop brute-forcing every option and switch to smart strategies that return practical answers fast.',
      },
      analogy: {
        title: { tr: 'Dev Bir Sudoku Bulmacası', en: 'A Giant Sudoku Puzzle' },
        story: {
          tr: '100x100’lük bir Sudoku’yu sıfırdan çözmek (NP) saatler sürebilir; ama arkadaşının doldurduğu kağıdın doğru olup olmadığını kontrol etmek (P) sadece 1 dakika sürer!',
          en: 'Solving a 100x100 Sudoku from scratch can take hours, whereas checking whether a friend’s completed grid is valid takes one quick scan.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Karar Verilebilirlik ve P vs NP Ayrımı (Decidability & Class P vs NP):** Hesaplanabilirlik teorisi karar verilebilir (Decidable) problemleri **Halting Problem** gibi karar verilemez (Undecidable) problemlerden ayırır. Çözülebilir problemler içinde **P (Polynomial Time)** sınıfı `O(n^k)` zamanda çözülebilen görevleri (sıralama, en kısa yol), **NP** sınıfı ise verilen bir aday çözümün `O(n^k)` sürede doğrulanabildiği problemleri kapsar.\n\n**Polinom Zamanlı İndirgeme ve NP-Complete Teşhisi (Polynomial-Time Reductions & NP-Completeness):** Bir problemin **NP-Complete** olduğunu göstermek için, Boolean Sağlanabilirliği (**SAT**) veya Gezgin Satıcı (**TSP**) gibi bilinen bir NP-Complete problemden polinom zamanda indirgeme (Reduction) yapılır. Bu indirgeme, elindeki problem için hızlı kesin bir algoritma bulunursa tüm NP sınıfının da çözüleceği anlamına gelir; gerçek dünyada kargo rotalama, vardiya çizelgeleme ve kutu paketleme (Bin Packing) bu sınıfa girer.\n\n**Üstel Patlama Karşısında Yaklaşım ve Kısıt Çözücüler (Approximations, Heuristics & Solvers):** Girdi boyutu `n = 20` iken `2^n` yaklaşık 1 milyon adımken, `n = 60` olduğunda `10^18` adımı geçer ve her sunucuyu kilitler. Bu yüzden üretim sistemlerinde kesin kaba kuvvet araması yerine garantili hata paylı **Yaklaşım Algoritmaları (Approximation)**, **Branch & Bound**, yerel arama sezgileri (**Simulated Annealing**) veya endüstriyel **SAT / MIP Çözücüleri (OR-Tools)** kullanılarak milisaniye bütçesinde %98+ verimli sonuçlar üretilir.',
        en: '**Decidability & Class P vs Class NP:** Computability divides solvable tasks from undecidable ones (such as the Halting Problem). Within decidable problems, **Class P** contains tasks solvable in polynomial time (`O(n^k)`), while **Class NP** contains problems whose candidate solutions can be verified in polynomial time.\n\n**Polynomial-Time Reductions & Identifying NP-Complete Problems:** Engineers prove a task is **NP-Complete** or **NP-Hard** by constructing a polynomial-time reduction from an established hard problem such as Boolean Satisfiability (**SAT**) or the Traveling Salesperson Problem (**TSP**). A valid reduction signals that no known exact algorithm avoids exponential blowup on arbitrary large inputs—a pattern common in vehicle routing, scheduling, and bin packing.\n\n**Taming Exponential Blowup with Approximations & Solvers:** At `n = 20`, `2^n` requires roughly one million operations; by `n = 60`, it exceeds `10^18` and stalls any cluster. Production logistics and scheduling engines replace exhaustive search with bounded **Approximation Algorithms**, **Branch & Bound**, metaheuristics, or **SAT/MIP Solvers (such as OR-Tools)** to reach near-optimal answers inside tight latency budgets.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kargo rotalama, vardiya çizelgeleme veya kaynak yerleştirme gibi problemlerde girdi sayısı büyüyorsa kesin arama yerine yaklaşım/sezgisel çözücü (OR-Tools, Greedy, Simulated Annealing) kullan.',
          en: 'Switch to approximation algorithms or heuristic solvers (OR-Tools, greedy bounds, local search) whenever routing, scheduling, or packing inputs exceed tiny sizes.',
        },
        avoidWhen: {
          tr: 'Problem P sınıfındaysa (en kısa yol, sıralama, eşleştirme) veya eleman sayısı çok küçük ve sabit (ör. $n \le 12$) ise yaklaşıma başvurma; kesin algoritmayı çalıştır.',
          en: 'Avoid approximate heuristics when the problem is cleanly in P (sorting, Dijkstra) or when input size is tiny and strictly capped (e.g. `n <= 12`).',
        },
      },
      tradeoffs: {
        tr: 'NP-Hard problemlerde %100 mükemmel çözümü aramak yerine yaklaşım algoritmaları (approximation) veya sınırlı arama (branch & bound) kullanılır.',
        en: 'For NP-Hard tasks, engineers trade guaranteed perfection for fast approximation algorithms or bounded heuristics.',
      },
      pitfall: {
        tr: 'Kriptografinin çoğu tam da bu asimetriye güvenir ("çarpanlara ayırmak zor, çarpımı doğrulamak kolay"). P=NP kanıtlanırsa mevcut şifrelerin çoğu kırılır.',
        en: 'Modern cryptography relies on "hard to solve, easy to verify." Treating an NP-Hard problem as exact-solvable in production causes timeouts.',
      },
    },
    examples: [
      {
        name: 'OR-Tools / Kargo Rotalama',
        category: 'Logistics',
        usage: {
          tr: 'Binlerce teslimat kamyonunun rotası NP-Hard olduğu için yaklaşık optimizasyon motorları kullanır.',
          en: 'Delivery fleet routing uses heuristic solvers because exact optimal routing is NP-Hard.',
        },
      },
      {
        name: 'RSA Cryptography',
        category: 'Security',
        usage: {
          tr: 'Büyük asal sayıları çarpmak çok kolay (P), çarpımı çarpanlarına ayırmak pratikte çok zordur.',
          en: 'Multiplying primes is trivial, while factoring the product is computationally infeasible.',
        },
      },
    ],
    prerequisites: ['automata'],
    crossLinks: [
      {
        targetId: 'big-o',
        relation: { tr: 'Polinom ve üstel büyüme farkını gösterir', en: 'Contrasts polynomial vs exponential growth' },
      },
      {
        targetId: 'cryptography',
        relation: { tr: 'Tek yönlü zorluk şifrelemenin temelidir', en: 'Asymmetric difficulty powers modern encryption' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'P Sınıfı (Kolay Çözüm)', en: 'Class P (Fast to Solve)' },
      rightTitle: { tr: 'NP-Complete (Kontrolü Kolay)', en: 'NP-Complete (Fast to Verify)' },
      rows: [
        {
          aspect: { tr: 'Örnekler', en: 'Examples' },
          left: { tr: 'Sıralama, En Kısa Yol, İkili Arama', en: 'Sorting, Shortest Path, Binary Search' },
          right: { tr: 'Sudoku, Gezgin Satıcı (TSP), Çizelgeleme', en: 'Sudoku, Traveling Salesperson, Scheduling' },
        },
        {
          aspect: { tr: 'Çalışma Süresi', en: 'Solve Time' },
          left: { tr: 'O(n), O(n log n), O(n²)', en: 'O(n), O(n log n), O(n²)' },
          right: { tr: 'Bilinen en iyi çözüm üstel: O(2ⁿ)', en: 'Best known exact algorithms: O(2ⁿ)' },
        },
        {
          aspect: { tr: 'Pratik Çözüm', en: 'Practical Strategy' },
          left: { tr: 'Doğrudan kesin algoritma kullan', en: 'Use exact optimal algorithms' },
          right: { tr: 'Yaklaşım (Approximation) / Sezgisel yöntem', en: 'Approximation / Heuristic solvers' },
        },
      ],
    },
  },
];

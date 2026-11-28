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
        tr: 'Yazılım dünyasında popüler araçlar ve kütüphaneler her birkaç yılda bir değişir; bugün herkesin konuştuğu bir çatı (framework) beş yıl sonra unutulabilir. Peki on yıllardır hiç eskimeden ayakta kalan şey nedir? Bilgisayarların nasıl düşündüğünü ve hangi problemlerin aslında çözülebilir olduğunu anlatan temel matematiksel ilkeler.\n\nKuramsal bilgisayar bilimi, bize sadece formül ezberletmez; bir problemi çözmeye başlamadan önce pusula verir. Örneğin elimizdeki sorunun harita üzerindeki en kısa yol mu, bir metin kalıbı eşleştirme mi, yoksa çözümsüz bir bulmaca mı olduğunu daha ilk satır kodu yazmadan görmemizi sağlar.\n\nBu temeli öğrendiğinde "neden benim yazdığım kod 10 kullanıcıda hızlıyken 1.000 kullanıcıda dondu?" gibi gizemli sorunlar bir anda netleşir. Aynı fikirler hem basit bir form doğrulamasında hem de dev bulut sistemlerinin güvenilir çalışmasında kullanılır.',
        en: 'In software, trendy libraries and frameworks rotate every few years, yet the core mathematical rules underneath have stayed solid for fifty years. Before you pick a tool or write a single function, theory gives you a compass for what computers can actually solve—and how fast.\n\nInstead of guessing in the dark, theoretical foundations let you look at a messy real-world task and recognize its shape. Is it a routing puzzle on a network of roads, a rule-driven sequence of states, or a combinatorial problem that explodes as data grows?\n\nWith this lens, mysterious failures—like code that runs smoothly for 10 items and freezes forever at 100—make immediate sense. The exact same ideas quietly power everyday features like search bars, SQL queries, and reliable distributed databases.',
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
        tr: '**Temel Mekanizma:** Kuramsal bilgisayar bilimi, gerçek dünyadaki yazılım problemlerini belirsizlikten arındırıp kesin matematiksel modellere (kümeler, graflar, durum makineleri ve hesaplama modelleri) dönüştürür. Bu modeller sayesinde bir algoritmanın doğruluğunu ve büyüme hızını donanımdan bağımsız biçimde kanıtlayabiliriz.\n\n**Perde Arkasında Adım Adım:** Üç ana araç seti günlük mühendisliğin omurgasını oluşturur: Birincisi, **Ayrık Matematik (Discrete Math)** ile mantıksal koşullar sadeleştirilir ve veri ilişkileri küme teorisiyle kurulur. İkincisi, **Otomata (Automata)** ve **Graf Teorisi (Graph Theory)** ile metin ayrıştırıcılar (Parser), ağ yönlendiricileri ve bağımlılık ağaçları modellenir. Üçüncüsü, **Karmaşıklık Teorisi (Complexity Theory)** ile çözümün girdi büyüdükçe polinom zamanda mı yoksa üstel zamanda mı patlayacağı ölçülür.\n\n**Ölçek ve Pratik Etki:** Veritabanı sorgu planlayıcıları (Query Planner) en hızlı indeks yolunu seçerken graf ve küme cebri kullanır; AWS gibi bulut devleri dağıtık protokollerdeki yarış durumlarını (Race Condition) TLA+ gibi biçimsel doğrulama (Formal Verification) araçlarıyla daha kod yazmadan yakalar.',
        en: '**Core Mechanism:** Theoretical computer science strips away hardware noise and translates software problems into exact mathematical models—sets, graphs, state machines, and formal models of computation. Once modeled, we can prove whether a solution is always correct and how it scales before writing production code.\n\n**Under the Hood Step-by-Step:** Three foundational toolkits drive everyday systems. First, **Discrete Math** simplifies boolean guards and defines relational set operations. Second, **Graph Theory** and **Automata** power compiler lexers, dependency resolvers, and network routers. Third, **Complexity Theory** classifies whether a problem stays tractable in polynomial time or blows up exponentially as inputs grow.\n\n**Scale & Practical Impact:** Database query planners rely on relational algebra and graph search to pick execution plans in microseconds, while cloud teams use formal verification tools like TLA+ to catch subtle consensus bugs in distributed storage designs long before shipping.',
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
        tr: 'Günlük hayatta suyun sıcaklığı ya da bir arabanın hızı kesintisiz biçimde değişir; 20,1 derece ile 20,2 derece arasında sonsuz ara değer vardır. Ancak bilgisayarların içinde "yarım elektrik sinyali" ya da "1,5 adet buton tıklaması" yoktur; her şey tek tek sayılabilen, birbirinden net çizgilerle ayrılmış adımlardan oluşur.\n\nAyrık matematik, tam olarak bu kesikli ve sayılabilir dünyanın dilidir. İki durumun aynı anda doğru olmasını isteyen "VE" kuralları, iki farklı listenin ortak elemanlarını bulma (kümeler) ve "10 kişilik ekipten kaç farklı 3’lü nöbet grubu çıkar?" gibi sayma soruları bu alanın temelidir.\n\nKod yazarken kurduğun her `if` koşulu, veritabanında birleştirdiğin her kullanıcı-sipariş tablosu ve şifrelerini koruyan her matematik işlemi aslında ayrık matematiğin pratik birer yansımasıdır.',
        en: 'In the physical world, quantities like temperature or speed flow smoothly—there are infinitely many values between 20.1 and 20.2 degrees. Inside a computer, however, there is no "half a bit" or "1.5 instructions." Everything happens in sharp, countable, distinct steps.\n\nDiscrete math is the language of that countable world. It teaches you how to combine true/false rules using logic, compare groups of items using sets, and count combinations accurately without missing edge cases.\n\nEvery `if` condition in your code, every SQL table join connecting users to orders, and every hash function protecting passwords is a direct, everyday application of discrete math.',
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
        tr: '**Temel Mekanizma:** Ayrık matematik; **Önermeler Mantığı (Boolean Algebra)**, **Küme Teorisi (Set Theory)**, **Kombinatorik (Combinatorics)** ve **Modüler Aritmetik (Modular Arithmetic)** olmak üzere dört ana sütun üzerinde çalışır. Sürekli reel sayılar yerine sonlu veya sayılabilir tam sayı uzaylarında kesin eşitlikler üretir.\n\n**Perde Arkasında Adım Adım:** Bir koşul bloğu yazdığında derleyici veya sorgu motoru **De Morgan Yasaları** (`!(A && B) === !A || !B`) ile mantıksal dalları sadeleştirir. Veritabanında iki tabloyu `INNER JOIN` veya `UNION` ile birleştirdiğinde motor arka planda küme kesişimi ve birleşimi çalıştırır. Bir veriyi `hash % N` işlemiyle N adet sunucuya dağıttığında ise modüler aritmetik devreye girer.\n\n**Ölçek ve Pratik Etki:** Mantıksal ifadeleri doğruluk tablolarıyla (Truth Table) sadeleştirmek yetkilendirme açıklarını önler; kombinatorik hesaplar ise bir şifre alanının veya veritabanı ID uzayının (ör. UUID vs 32-bit int) çakışma (Collision) olasılığını sayısal olarak öngörmeni sağlar.',
        en: '**Core Mechanism:** Discrete math operates across four engineering pillars: **Boolean Algebra**, **Set Theory**, **Combinatorics**, and **Modular Arithmetic**. Instead of continuous calculus approximations, it delivers exact guarantees over finite and countable integer domains.\n\n**Under the Hood Step-by-Step:** Whenever you simplify complex conditional guards, **De Morgan’s Laws** (`!(A && B) === !A || !B`) transform negated branches cleanly. When SQL runs `INNER JOIN`, `INTERSECT`, or `UNION`, the database engine executes set operations over tuples. When a load balancer or hash table maps keys via `hash(key) % N`, modular arithmetic guarantees deterministic bucket placement.\n\n**Scale & Practical Impact:** Checking edge cases with truth tables eliminates subtle authorization bypasses, while combinatorics lets you calculate collision probabilities (such as the Birthday Paradox for 32-bit vs 128-bit IDs) before an ID space fills up in production.',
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
        tr: 'Bir şeyi başka bir şeye bağlayan her sistem aslında bir ağdır. Sosyal medyada kimin kimi takip ettiği, şehirler arasındaki yollar, yazılımların birbirine bağlı paketleri ya da uçuş rotaları düz bir liste olarak değil, noktalar ve çizgilerle anlatılır.\n\nGraf teorisi bu ilişkileri iki basit parçaya ayırır: **Düğüm (Node)** adını verdiğimiz noktalar ve onları birbirine bağlayan **Kenar (Edge)** adını verdiğimiz çizgiler. Bağlantılar bazen tek yönlüdür ("Ali Ayşe’yi takip ediyor ama Ayşe etmiyor"), bazen de üzerine "bu yol 15 dakika sürer" gibi bir maliyet etiketi taşır.\n\nBir problemi graf olarak görmeye başladığında, "en az aktarmayla hedefe nasıl giderim?" ya da "bu paketi kurmadan önce hangi alt paketleri kurmalıyım?" gibi birbirinden çok farklı görünen sorunları aynı kanıtlanmış yöntemlerle çözebilirsin.',
        en: 'Almost any system built out of connections is really a network. Friendships on social apps, roads linking neighborhoods, software packages depending on each other, and airline routes cannot be captured cleanly in a flat list—they naturally form dots and lines.\n\nGraph theory models these relationships with two simple building blocks: **Nodes** (the entities) and **Edges** (the links between them). Links can be one-way (following someone online) or carry costs such as travel time or distance.\n\nOnce you recognize a problem as a graph, wildly different tasks—finding the shortest driving route, resolving install order for libraries, or tracing circular dependencies—suddenly share the exact same battle-tested algorithms.',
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
        tr: '**Temel Mekanizma:** Bir graf $G = (V, E)$ şeklinde $V$ adet düğüm (Vertex) ve $E$ adet kenardan (Edge) oluşur. Kenarların yönlü olup olmaması (Directed/Undirected), ağırlık taşıması (Weighted) ve döngü içermemesi (DAG — Directed Acyclic Graph) seçilecek algoritmayı belirler.\n\n**Perde Arkasında Adım Adım:** Graflar bellekte genellikle iki biçimde tutulur: **Bitişiklik Listesi (Adjacency List)** her düğüm için yalnızca kendi komşularının listesini saklar ve `O(V + E)` bellek harcar. **Bitişiklik Matrisi (Adjacency Matrix)** ise `V x V` boyutunda bir tablo tutarak iki düğümün bağlı olup olmadığını `O(1)` sürede söyler ama `O(V²)` RAM tüketir. Gezinme sırasında sonsuz döngüye girmemek için ziyaret edilen düğümler bir `visited` kümesinde işaretlenir.\n\n**Ölçek ve Pratik Etki:** Gerçek dünya graflarının (sosyal ağlar, yol haritaları) çoğu seyrektir (Sparse), yani her düğüm yalnızca birkaç komşuya bağlıdır; bu nedenle sistemlerin %99’u Adjacency List kullanır. Örneğin 1 milyon düğümlü bir yol ağında matris ~1 TB RAM isterken, liste sadece birkaç yüz megabayta sığar.',
        en: '**Core Mechanism:** A graph $G = (V, E)$ consists of vertices $V$ and edges $E$. Whether edges are directed, carry numeric weights, or avoid cycles (forming a **DAG — Directed Acyclic Graph**) dictates which traversal and ordering algorithms apply.\n\n**Under the Hood Step-by-Step:** In memory, graphs are primarily stored either as an **Adjacency List** (each node stores an array of its neighbors, using `O(V + E)` memory) or an **Adjacency Matrix** (a `V x V` grid giving `O(1)` edge-existence checks at `O(V²)` space cost). During traversal, algorithms maintain a `visited` set so cyclic paths never cause infinite loops.\n\n**Scale & Practical Impact:** Most real-world graphs—roads, web links, dependency trees—are sparse, meaning each node connects to only a tiny fraction of all nodes. For 1 million nodes, a dense matrix would burn roughly a terabyte of RAM, whereas an adjacency list fits comfortably in a few hundred megabytes.',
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
        tr: 'Bir e-ticaret siparişini düşün: "Ödeme Bekleniyor", "Hazırlanıyor", "Kargoda" ve "Teslim Edildi". Bir sipariş aynı anda hem "Kargoda" hem "İptal Edildi" olamaz; ayrıca yalnızca belirli olaylar gerçekleştiğinde bir sonraki adıma geçebilir.\n\nOtomata ve Durum Makineleri (State Machines), bir sistemin hangi durumlarda bulunabileceğini ve hangi olayın hangi yeni duruma yol açacağını tek bir kurallar tablosuna bağlar. Böylece sistemin "ne yapacağını şaşırması" veya imkansız bir ara duruma düşmesi en baştan engellenir.\n\nBu sade fikir sadece sipariş akışlarında değil; klavyeden yazdığın metni tarayan arama kutularından tarayıcının ağ bağlantılarını yönetmesine kadar bilgisayarların kalbinde çalışır.',
        en: 'Think about an online order: it can be "Awaiting Payment," "Packing," "Shipped," or "Delivered." It can never be both "Shipped" and "Canceled" at the same time, and it can only move from one stage to the next when a valid event happens.\n\nAutomata and State Machines capture all allowed stages and transitions in one explicit rulebook. By listing every valid state and every legal move between them, you make confusing half-broken states impossible.\n\nThis clean idea powers far more than checkout screens—it runs inside search patterns, programming language parsers, and the network protocols keeping your browser connected.',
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
        tr: '**Temel Mekanizma:** Otomata teorisi, bellek kapasitesine göre kademeli bir hiyerarşi (Chomsky Hiyerarşisi) tanımlar. En basit düzeyde **Sonlu Durum Makinesi (FSM — Finite State Machine)** yalnızca mevcut durumu tutar ve geçmişi unutur; buna karşın **Yığıtlı Otomata (Pushdown Automata)** bir yığın (Stack) belleği ekleyerek iç içe yapıları sayabilir.\n\n**Perde Arkasında Adım Adım:** Bir FSM çalıştırıldığında sistem `(Mevcut Durum, Gelen Girdi) -> Yeni Durum` geçiş fonksiyonunu uygular. Düzenli İfadeler (Regex) ve derleyici sözcük tarayıcıları (Lexer) FSM olarak derlenir ve metni tek geçişte `O(n)` sürede tarar. JSON veya HTML gibi iç içe parantez ve etiket açıp kapatan dillerde ise FSM yetmez; yığın kullanan Pushdown Automata tabanlı ayrıştırıcılar (Parser) devreye girer.\n\n**Ölçek ve Pratik Etki:** İş akışlarını (ör. TCP soket yaşam döngüsü veya ödeme adımları) açık bir FSM tablosu olarak modellemek, 4-5 ayrı `boolean` bayrağının yarattığı `2ⁿ` olası durum karmaşasını yalnızca geçerli 5-6 duruma indirir.',
        en: '**Core Mechanism:** Automata theory organizes abstract machines by memory power (the Chomsky Hierarchy). At the base, a **Finite State Machine (FSM)** remembers only its current state; adding a **Stack** yields a **Pushdown Automaton**, while an unbounded tape creates a full **Turing Machine**.\n\n**Under the Hood Step-by-Step:** An FSM executes a deterministic transition function `(CurrentState, Event) -> NextState`. Regular expressions and compiler lexers compile into FSMs that scan text in a single `O(n)` pass. When syntax nests—like matching arbitrary HTML tags or JSON braces—an FSM runs out of memory, so parsers step up to Pushdown Automata using a stack.\n\n**Scale & Practical Impact:** Modeling business workflows or network sockets (such as TCP’s `LISTEN -> SYN_RCVD -> ESTABLISHED`) as explicit state machines collapses `2ⁿ` messy boolean flag combinations down to a verifiable handful of legal states.',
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
        tr: 'Donanım ne kadar hızlanırsa hızlansın, her problemi daha hızlı bir işlemci alarak çözebilir miyiz? Şaşırtıcı gerçek şu ki, bazı problemlerin çözümü matematiksel olarak **imkansızdır**—örneğin başka herhangi bir programın sonsuz döngüye girip girmeyeceğini her zaman kesin bilen evrensel bir kontrol aracı yazılamaz.\n\nÇözülebilen problemler arasında da dev bir uçurum vardır. Kimi sorunları (örneğin bir listeyi sıralamayı) veriler büyüse bile makul sürede çözeriz. Kimi sorunlarda ise (örneğin 50 şehri en kısa rotayla gezmek) en iyi cevabı sıfırdan bulmak milyarlarca yıl sürebilir; oysa birisi sana hazır bir rota verdiğinde bunun kurallara uyup uymadığını saniyeler içinde kontrol edebilirsin.\n\nBu ayrımı bilmek, bir mühendisi "mükemmel ama asla bitmeyen" bir kod yazmaktan kurtarır. Sorunun doğasını anladığında mükemmeliyet yerine yeterince iyi ve hızlı çalışan akıllı yaklaşımlar seçebilirsin.',
        en: 'No matter how fast chips get, can buying a stronger CPU solve every problem? Surprisingly, no. Some problems—like building a universal checker that predicts whether *any* arbitrary program will loop forever—are mathematically impossible.\n\nEven among solvable problems, there is a dramatic divide. Some tasks, like sorting a list, scale smoothly as inputs grow. Others, like finding the absolute shortest tour across 50 cities, explode combinatorially—yet if a friend hands you a candidate route, verifying its total distance takes a split second.\n\nUnderstanding this boundary saves engineers from chasing impossible perfection. Once you spot an intractable problem, you stop trying every combination and switch to smart approximations that finish in milliseconds.',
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
        tr: '**Temel Mekanizma:** Hesaplanabilirlik teorisi karar verilebilir (Decidable) ve karar verilemez (Undecidable) problemleri ayırırken; karmaşıklık teorisi çözülebilir problemleri çalışma süresine göre sınıflar. **P (Polynomial Time)** sınıfı `O(n^k)` gibi makul sürede çözülebilen problemleri, **NP (Nondeterministic Polynomial Time)** ise verilen bir çözümün `O(n^k)` sürede doğrulanabildiği problemleri kapsar.\n\n**Perde Arkasında Adım Adım:** Bir problemi **NP-Complete** olarak sınıflandırmak için bilinen bir NP-Complete problemden (ör. SAT veya Gezgin Satıcı — TSP) polinom zamanda indirgeme (Reduction) yapılır. Bu indirgeme, "eğer benim problemimi hızlı çözebilirsen, tüm NP sınıfını da hızlı çözersin" anlamına gelir. Pratikte binlerce araç rotalama, ders çizelgeleme veya çanta doldurma (Knapsack) problemi bu sınıfa düşer.\n\n**Ölçek ve Pratik Etki:** $n = 20$ öğede `2^n` yaklaşık 1 milyon adımken, $n = 60$ olduğunda `10^18` adımı geçer ve tüm sunucu kümesini kilitler. Bu nedenle mühendisler NP-Hard problemleri kesin çözmek yerine **Sezgisel Yöntemler (Heuristics)**, **Yaklaşım Algoritmaları (Approximation)** veya **Kısıt Çözücüler (SAT/MIP Solvers)** ile milisaniye bütçesinde %98 doğruluk hedefler.',
        en: '**Core Mechanism:** Computability separates decidable tasks from undecidable ones (like the Halting Problem), while complexity theory groups decidable problems by scaling cost. **Class P** holds problems solvable in polynomial time (`O(n^k)`), whereas **Class NP** holds problems whose proposed solutions can be *verified* in polynomial time.\n\n**Under the Hood Step-by-Step:** Engineers identify **NP-Complete** or **NP-Hard** problems via polynomial-time reductions from known hard benchmarks like Boolean Satisfiability (SAT) or the Traveling Salesperson Problem (TSP). If a reduction exists, no known algorithm solves arbitrary large instances exactly without exponential blowup.\n\n**Scale & Practical Impact:** At `n = 20`, `2^n` is roughly one million checks; at `n = 60`, it exceeds `10^18` operations and stalls any cluster. In production routing, scheduling, and bin-packing systems, teams swap brute-force search for **Approximation Algorithms**, **Heuristics**, or bounded **MIP/SAT Solvers** to hit near-optimal answers inside tight latency budgets.',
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

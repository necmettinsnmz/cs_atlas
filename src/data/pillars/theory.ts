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
        tr: 'Teknolojiler her 5 yılda bir değişir ama bu daldaki fikirler 50 yıldır aynıdır. Bir problemin çözülebilir olup olmadığını, iki sistemin mantıksal olarak aynı davranıp davranmadığını anlamamızı sağlar.',
        en: 'Frameworks change every 5 years, but these ideas last for decades. Theory tells us whether a problem is solvable at all and lets us reason precisely about complex systems.',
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
        tr: 'Ayrık matematik, graf modelleri, sonlu durum makineleri (FSM) ve karmaşıklık teorisi; derleyicilerden veritabanı sorgu planlayıcılarına ve dağıtık uzlaşma (consensus) protokollerine kadar her şeyin temelidir.',
        en: 'Discrete math, graph models, finite state machines, and complexity classes underpin compilers, query planners, regex engines, and distributed consensus protocols.',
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
        tr: 'Bilgisayarlarda "1.5 adet piksel" veya "yarım açık şalter" yoktur; her şey ya vardır ya yoktur (0 veya 1). Ayrık matematik tam olarak bu kesikli dünyayı, VE/VEYA mantığını ve olasılıkları saymayı öğretir.',
        en: 'Computers do not have half a bit or 1.5 instructions—everything happens in distinct steps (0 or 1). Discrete math teaches boolean logic, sets, and counting combinations.',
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
        tr: 'Önermeler mantığı (Boolean algebra), De Morgan kuralları, küme işlemleri (SQL JOIN mantığı), permütasyon/kombinasyon ve modüler aritmetik (hashing & kriptografi) günlük mühendisliğin parçasıdır.',
        en: 'Boolean algebra, De Morgan laws, set operations (behind SQL JOINs), combinatorics, and modular arithmetic (behind hashing and cryptography) show up in daily code.',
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
        tr: 'Bir şeyi diğerine bağlayan her sistem aslında bir graftır: şehirler ve yollar, arkadaşlık ağları, web sayfaları arasındaki linkler, hatta şu an baktığın bu CS Atlas haritası!',
        en: 'Any system where things connect to other things is a graph: cities and roads, friendships, web links, package dependencies, and even this CS Atlas you are exploring.',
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
        tr: 'Graflar bellekte Bitişiklik Listesi (Adjacency List — seyrek graflarda O(V+E)) veya Bitişiklik Matrisi (Adjacency Matrix — O(V²)) olarak tutulur. Yönlü/yönsüz, ağırlıklı ve DAG (Directed Acyclic Graph) türleri vardır.',
        en: 'Graphs are typically stored as an Adjacency List (O(V+E) for sparse graphs) or Adjacency Matrix (O(V²)). Key variants include directed, weighted, and DAGs.',
      },
      complexityOrMetrics: {
        tr: 'BFS / DFS: O(V + E) | Dijkstra (Heap): O((V + E) log V)',
        en: 'BFS / DFS: O(V + E) | Dijkstra (Heap): O((V + E) log V)',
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
        tr: 'Bir sistemin aynı anda yalnızca tek bir "durumda" (ör. Beklemede, Ödeniyor, Tamamlandı) olabileceğini ve olaylara göre diğer duruma geçtiğini hayal et. Otomata kuramı bu geçişlerin hatasız kurallarını çizer.',
        en: 'Imagine a system that can only be in one state at a time (Idle, Paying, Paid) and moves between states only on valid events. Automata theory formalizes these exact transitions.',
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
        tr: 'Sonlu Durum Makineleri (FSM) düzenli dilleri (Regular Languages / Regex) tanır; Yığıtlı Otomata (Pushdown Automata) parantez eşleme gibi bağlamdan bağımsız gramerleri (HTML/JSON ayrıştırma) çözer; Turing Makinesi ise genel amaçlı hesaplamanın modelidir.',
        en: 'Finite State Machines recognize regular languages (Regex); Pushdown Automata handle context-free grammars (parsing JSON/HTML); Turing Machines model general computation.',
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
        tr: 'Bazı problemler (ör. "Bu program sonsuz döngüye girer mi?" sorusunu her program için çözen evrensel bir araç yazmak) matematiksel olarak İMKANSIZDIR. Bazıları ise çözülebilir ama en iyi cevabı bulmak evrenin yaşından uzun sürer—oysa verilen bir cevabın doğru olup olmadığını saniyede kontrol edebilirsin.',
        en: 'Some problems—like building a universal tool that checks if ANY program ever halts—are mathematically impossible. Others are solvable, yet finding the answer takes ages while checking a proposed answer takes milliseconds.',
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
        tr: 'P sınıfı polinom zamanda çözülebilen problemlere (sıralama, en kısa yol), NP ise polinom zamanda doğrulanabilenlere karşılık gelir. Gezgin Satıcı (TSP) ve Çanta Problemi (Knapsack) NP-Complete problemlere örnektir.',
        en: 'P holds problems solvable in polynomial time (sorting, shortest path); NP holds problems verifiable in polynomial time. Traveling Salesperson (TSP) and Knapsack are classic NP-Complete problems.',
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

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
        tr: 'Yazılım dünyasında popüler diller ve kütüphaneler her birkaç yılda bir hızla değişir; bugün herkesin konuştuğu bir çatı beş yıl sonra yerini yenisine bırakabilir. Peki on yıllardır hiç eskimeden ayakta kalan şey nedir? Bilgisayarların neleri çözebileceğini ve bir problemin doğasının ne olduğunu açıklayan temel ilkeler.\n\nKuramsal bilgisayar bilimi, tek satır kod yazmaya başlamadan önce eline güvenilir bir pusula verir. Karmaşık bir iş isteğine baktığında, onun aslında harita üzerinde bağlantı bulma mı, belirli kurallara göre aşama değiştirme mi, yoksa veri büyüdükçe seçenekleri katlanan bir bulmaca mı olduğunu hemen fark edersin.\n\nBu pusula olmadan yazılımcılar çoğu zaman "10 kullanıcıda anında çalışan kod 100 kullanıcıda neden tamamen kilitlendi?" gibi gizemli duvarlara toslar. Çünkü sorunun doğasından gelen büyüme hızını görmeden yalnızca daha hızlı donanım satın almak, sonsuza doğru büyüyen bir dalgayı kovalamaktan farksızdır.\n\nAynı kuramsal fikirler yalnızca akademik kitaplarda durmaz: telefonundaki arama çubuğunda kalıp eşleştirirken, veritabanının milyonlarca satırı milisaniyede süzerken ve bulut servislerinin veri kaybetmeden anlaşmasını sağlarken her gün sessizce çalışır.',
        en: 'In software, trendy libraries and frameworks rotate every few years, yet the foundational principles underneath have stayed rock-solid for decades. Before picking a tool or writing a single line of code, theory gives you a reliable compass for what machines can and cannot solve.\n\nInstead of guessing blindly, theoretical thinking helps you look past surface details in a messy business request and spot its true shape. You begin to notice whether a feature is fundamentally about navigating connected entities, stepping safely through allowed stages, or wrestling combinations that explode as data grows.\n\nWithout that lens, engineers frequently slam into mysterious scaling cliffs—code that feels instantaneous for 10 users yet freezes completely at 100. Throwing faster servers at a fundamentally explosive approach rarely saves you; you have to recognize the math driving the bottleneck.\n\nThese timeless ideas are far from abstract classroom trivia: they quietly power everyday autocomplete search bars, instant database queries over millions of rows, and fault-tolerant cloud storage systems.',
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
        tr: 'Kuramsal bilgisayar bilimi, belirsiz ve yoruma açık ürün gereksinimlerini **Kümeler (Sets)**, **Graflar (Graphs)**, **Durum Makineleri (State Machines)** ve soyut hesaplama modelleri gibi kesin matematiksel yapılara çevirir. Bu soyutlama sayesinde bir algoritmanın **Doğruluğu (Correctness)**—yani her geçerli girdide bozulmayan garantili davranış sergilemesi—ve girdi boyutu büyüdükçe harcayacağı zaman işlemci hızından, işletim sisteminden veya seçilen programlama dilinden tamamen bağımsız olarak kanıtlanabilir.\n\nGünlük sistem mühendisliği üç temel kuram sütunu üzerinde yükselir. **Ayrık Matematik (Discrete Math)**, doğru-yanlış koşullarını, bit işlemlerini ve veritabanlarındaki küme birleşimlerini kurar. **Otomata ve Graf Teorisi**, metinleri tarayan derleyici ön uçlarını (Lexer—kaynak kodu anlamlı kelimelere bölen parça), paket yöneticilerinin kurulum sırasını çözen bağımlılık motorlarını ve internet paketlerini en kısa yoldan ileten ağ yönlendiricilerini çalıştırır.\n\nÜçüncü sütun olan **Karmaşıklık Teorisi (Complexity Theory)** ise bir problemin girdi büyüdükçe **Polinom Zamanda (`O(n^k)`)** pratik biçimde çözülüp çözülemeyeceğini, yoksa her yeni elemanla ihtimalleri üstel biçimde (`O(2ⁿ)`) patlatan zor bir sınıfa mı girdiğini ayırır. Bu ayrımı erkenden görmek, mühendisin haftalarca imkansız bir "kesin ama yavaş" çözüm peşinde koşmasını engelleyip doğru yaklaşım algoritmalarına yönelmesini sağlar.\n\nÜretim ortamında veritabanı **Sorgu Planlayıcıları (Query Planners)** milyonlarca satır arasındaki en ucuz birleştirme sırasını seçerken ilişkisel küme cebriyle graf aramasını birleştirir. Bulut altyapısı ekipleri ise dağıtık depolama sistemlerindeki nadir zamanlama hatalarını (**Race Conditions**—iki işlemin aynı veriye sırasız yarışarak veriyi bozması) tek satır uygulama kodu yazmadan önce **TLA+** gibi biçimsel doğrulama (Formal Verification) dilleriyle modelleyip yakalar.',
        en: 'Theoretical computer science strips away hardware noise and translates ambiguous product requirements into exact mathematical structures—**Sets**, **Graphs**, **State Machines**, and formal computation models. Once modeled, engineers can prove **Correctness** (invariant safety across every valid input) and scaling behavior completely independently of CPU clock speeds, operating systems, or programming languages.\n\nEveryday systems engineering stands on three theoretical toolkits. **Discrete Math** formalizes boolean access guards, bitwise flags, and relational table joins. **Automata and Graph Theory** power compiler **Lexers** (components slicing source text into tokens), package dependency resolvers, and internet packet routers.\n\nThe third pillar, **Complexity Theory**, draws the critical boundary between problems tractable in **Polynomial Time (`O(n^k)`)** and combinatorial blowups (`O(2ⁿ)`) where adding a handful of items turns milliseconds into centuries. Spotting that boundary early prevents teams from chasing impossible exact brute-force solutions and guides them toward bounded heuristics instead.\n\nIn production databases, **Query Planners** combine set algebra and graph search to pick the fastest join order across millions of rows in microseconds. At cloud scale, infrastructure engineers model distributed replication protocols in formal specification languages like **TLA+** to catch subtle **Race Conditions** (bugs where concurrent operations interleave in corrupting orders) long before shipping code.',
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
        tr: 'Fiziksel dünyada suyun sıcaklığı ya da bir arabanın hızı kesintisiz biçimde akar; iki değer arasında sonsuz sayıda ara nokta bulunur. Ancak dijital bir bilgisayarın içinde "yarım elektrik sinyali" veya "1,5 adet buton tıklaması" yoktur; her şey birbirinden net sınırlarla ayrılmış, tek tek sayılabilen kesikli adımlardan oluşur.\n\n**Ayrık Matematik**, tam olarak bu sayılabilir ve kesikli dünyanın dilidir. İki veya daha fazla doğru-yanlış kuralını hatasız birleştirmeyi, farklı kullanıcı grupları arasındaki ortak elemanları ya da farkları karşılaştırmayı ve eldeki seçeneklerin kaç farklı kombinasyon oluşturduğunu hiçbir ihtimali unutmadan saymayı öğretir.\n\nBu temele dayanmadan yazılan koşullu kurallar büyüdükçe sessiz hatalar doğurur: yalnızca yöneticilerin görmesi gereken bir ekran yanlış bir olumsuzlama yüzünden herkese açılabilir ya da kısa tutulan bir kimlik numarası sistemi beklenenden çok daha erken çakışmaya başlayabilir.\n\nE-ticaret sitelerindeki çoklu ürün filtrelerinden kullanıcı yetkilendirme kurallarına, iki veritabanı tablosunu eşleştirmekten güvenli şifreleme anahtarları üretmeye kadar günlük yazılımların neredeyse tamamı bu sayılabilir matematik üzerinde durur.',
        en: 'In the physical world, quantities like room temperature or vehicle speed flow smoothly with infinitely many values between any two points. Inside a digital computer, there is no "half a signal" or "1.5 button clicks"—everything happens in sharp, distinct, countable steps.\n\n**Discrete Math** is the native language of that countable world. It gives you reliable ways to combine true-or-false rules without hidden contradictions, compare overlapping groups of records, and count possible combinations accurately without skipping subtle edge cases.\n\nWhen developers wing those rules without discrete logic, silent bugs creep in fast: a slightly mis-negated permission check can leak an admin screen to everyone, or an under-sized unique ID scheme can begin colliding far sooner than intuition predicted.\n\nFrom multi-select shopping filters and access-control rules to matching customer records across tables and generating secure cryptographic tokens, nearly every everyday software feature relies on countable math.',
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
        tr: 'Koşullu dallanmalar ve yetkilendirme korumaları iki değerli **Boolean Cebri (Boolean Algebra)** üzerinde çalışır. Özellikle olumsuzlanmış bileşik kuralları tersine çevirirken uygulanan **De Morgan Yasaları** (`!(A && B) === !A || !B` ve `!(A || B) === !A && !B`) ile tüm girdi ihtimallerini sıralayan **Doğruluk Tabloları (Truth Tables)**, karmaşık erişim kurallarını eşdeğer fakat sadeleştirilmiş formlara indirgeyerek sessiz güvenlik açıklarını ortadan kaldırır.\n\nİlişkisel veritabanları satırları tek tek prosedürel döngülerle gezmek yerine **Küme Teorisi (Set Theory)** ve **İlişkisel Cebir (Relational Algebra)** kurallarıyla çalışır. SQL’deki `INNER JOIN` ve `INTERSECT` küme kesişimini, `UNION` küme birleşimini, `EXCEPT` ise küme farkını temsil eder; **Sorgu İyileştirici (Query Optimizer)** bu cebirsel özdeşlikleri kullanarak filtreleri olabildiğince erken uygular (**Predicate Pushdown**—büyük tabloları birleştirmeden önce gereksiz satırları süzme) ve ara bellek maliyetini küçültür.\n\nSistem kapasitesi ve kimlik uzayı planlanırken **Kombinatorik (Combinatorics)** sayma kuralları devreye girer. Ünlü **Doğum Günü Paradoksu (Birthday Paradox)** yaklaşımı (`~2^(k/2)`), `k` bitlik rastgele bir kimlik veya **Hash** uzayında %50 çakışma riskine sanılandan çok daha erken ulaşıldığını gösterir; bu yüzden 32 bitlik rastgele sayılar birkaç on bin kayıtta çakışabilirken 128 bitlik **UUID** uzayı pratikte güvenle ölçeklenir.\n\nSon olarak **Modüler Aritmetik (`hash(key) % N`)**, sınırsız büyüklükteki anahtarları sonlu sayıdaki bellek kovasına veya veritabanı parçasına (**Shard**—veriyi birden fazla sunucuya bölme yöntemi) deterministik biçimde paylaştırır. Aynı kalan aritmetiği, büyük asal sayıların modunda çalışan **RSA** ve eliptik eğri tabanlı açık anahtarlı şifrelemenin de temel matematiksel motorunu oluşturur.',
        en: 'Conditional branches and authorization guards operate over two-valued **Boolean Algebra**. When inverting compound rules, **De Morgan’s Laws** (`!(A && B) === !A || !B` and `!(A || B) === !A && !B`) paired with exhaustive **Truth Tables** (matrices listing every input combination) let engineers collapse messy negated expressions into clean, bug-free equivalents.\n\nRelational databases evaluate queries using **Set Theory** and **Relational Algebra** rather than row-by-row loops. SQL operations map directly to mathematical sets: `INNER JOIN` and `INTERSECT` perform intersections, `UNION` performs unions, and `EXCEPT` performs set differences. A database **Query Optimizer** exploits algebraic identities to reorder joins and apply **Predicate Pushdown** (filtering rows early before expensive table merges).\n\nWhen sizing unique identifiers or cache keys, **Combinatorics** prevents nasty surprises. Under the **Birthday Paradox** bound (`~2^(k/2)`), collisions across random `k`-bit identifiers reach 50% probability dramatically faster than linear intuition suggests—explaining why random 32-bit IDs collide around tens of thousands of rows while 128-bit **UUIDs** remain collision-safe.\n\nFinally, **Modular Arithmetic (`hash(key) % N`)** maps unbounded strings or keys deterministically into a fixed count of hash buckets or database **Shards** (independent servers holding slices of a dataset). That exact wraparound remainder arithmetic also powers modern public-key cryptography such as **RSA** and elliptic-curve signatures.',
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
        tr: 'Bir şeyi başka bir şeye bağlayan hemen her gerçek dünya sistemi aslında bir bağlantı ağıdır. Sosyal medyada kimin kimi takip ettiği, şehirler arasındaki otoyollar, yazılım paketlerinin birbirine olan bağımlılıkları ya da uçuş rotaları düz bir listeye sığmaz; doğal olarak noktalar ve çizgiler oluşturur.\n\n**Graf Teorisi**, bu karmaşık ağları yalnızca iki sade yapı taşıyla anlatır: varlıkları temsil eden **Düğümler (Nodes)** ve aralarındaki ilişkileri gösteren **Kenarlar (Edges)**. Bu bağlar bazen tek yönlü bir ok gibidir ("Ali Ayşe’yi takip ediyor"), bazen de "bu yol 15 dakika sürer" veya "bilet 40 dolar" gibi sayısal bir ağırlık taşır.\n\nBağlantılı bir problemi graf yerine düz tablolarla çözmeye kalktığında, birkaç adımdan oluşan basit bir ilişkiyi izlemek bile iç içe karmaşık döngülere dönüşür; üstelik ağda döngüsel bir bağlantı varsa programın kendi kuyruğunu kovalayıp sonsuza kadar dönmesi işten bile değildir.\n\nBir problemi graf olarak görmeye başladığında, harita navigasyonundan paket kurulum sırası belirlemeye, kredi kartı dolandırıcılık halkalarını tespit etmekten arkadaş önerilerine kadar birbirinden alakasız duran onlarca ürünün aynı temel yapıyı paylaştığını keşfedersin.',
        en: 'Almost any real-world system built out of relationships forms a network. Friendships on social apps, roads linking neighborhoods, software packages depending on one another, and airline routes cannot sit naturally inside a flat table—they inherently form dots and connecting lines.\n\n**Graph Theory** captures these networks using two intuitive building blocks: **Nodes** representing entities and **Edges** representing links between them. Links can be one-way arrows (following an account online) or two-way streets, and they can carry weights such as travel minutes or shipping cost.\n\nTrying to force deeply connected data through flat lists quickly spirals into slow, nested workarounds—and without proper graph awareness, a simple circular link (A points to B, B points back to A) can trap a naive program in an endless loop.\n\nOnce you recognize a graph inside a problem, wildly different everyday tools—from GPS turn-by-turn routing and build-tool ordering to fraud-ring detection and friend recommendations—suddenly share one clean, unified mental model.',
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
        tr: 'Biçimsel olarak `G = (V, E)` şeklinde tanımlanan bir grafta (`V` düğümler, `E` kenarlar), kenarların yönlü olup olmaması (**Directed / Undirected**), sayısal ağırlık taşıması (**Weighted**) ve döngü barındırıp barındırmaması kullanılacak algoritmayı doğrudan belirler. Özellikle hiç döngü içermeyen yönlü graflar—**DAG (Directed Acyclic Graph)**—derleme adımları, paket bağımlılıkları ve Git sürüm geçmişi için **Topolojik Sıralama (Topological Sort)** yapılmasını, yani her önkoşulun kendisinden önce gelmesini mümkün kılar.\n\nBir grafın RAM’de nasıl tutulduğu performansı kökten etkiler. **Bitişiklik Listesi (Adjacency List)**, her düğüm için yalnızca kendi bağlı olduğu komşularının listesini saklar; toplam `O(V + E)` bellek tüketir ve komşuları sırayla gezmeyi çok hızlı kılar. **Bitişiklik Matrisi (Adjacency Matrix)** ise `V × V` boyutunda iki boyutlu bir ızgara açarak iki düğümün bağlı olup olmadığını `O(1)` sürede söyler, fakat düğüm sayısı arttıkça `O(V²)` bellek maliyeti hızla patlar.\n\nGerçek dünyadaki yol haritaları, sosyal ağlar ve web bağlantıları neredeyse her zaman **Seyrektir (Sparse)**; yani her düğüm ortalama birkaç komşuya bağlıdır ve kenar sayısı `V²`’ye yaklaşmaz. Örneğin 1 milyon kavşaklı bir yol ağında Bitişiklik Matrisi yaklaşık 1 terabayt RAM isterken, Bitişiklik Listesi yalnızca birkaç yüz megabayta rahatça sığar.\n\nGraf üzerinde gezinirken döngülerin sonsuz tekrara yol açmaması için daha önce görülen düğümler mutlaka bir `visited` hash kümesinde veya kompakt bit dizisinde (**Bitset**—her düğümü tek 1 bit olarak işaretleyen bellek dostu yapı) saklanır. Yönlü bağımlılık graflarında ise aktif gezilen yol üzerindeki bir düğüme geri dönüldüğünde döngü hatası (Cycle Error) anında yakalanır.',
        en: 'Formally written `G = (V, E)` (`V` vertices, `E` edges), a graph’s properties—whether edges are **Directed**, carry **Weights**, or permit cycles—determine which algorithms apply. Directed graphs guaranteed to contain zero cycles form **DAGs (Directed Acyclic Graphs)**, allowing **Topological Sorting** so prerequisites always execute before dependents in build tools, package managers, and data pipelines.\n\nHow a graph sits in RAM dictates scalability. An **Adjacency List** stores each vertex’s outgoing neighbors in a compact list or array, using `O(V + E)` space and iterating neighbors fast. An **Adjacency Matrix** allocates a `V × V` grid giving `O(1)` edge-existence lookups, yet demands `O(V²)` memory regardless of how few connections actually exist.\n\nReal-world networks—city roads, social feeds, dependency trees—are overwhelmingly **Sparse**, meaning average connections per node stay tiny compared to `V²`. At 1 million vertices, a dense matrix demands roughly 1 TB of RAM while an adjacency list fits inside a few hundred megabytes and scans local neighbors quickly in CPU cache.\n\nTo stop cycles from causing infinite traversals, algorithms track seen vertices in a `visited` hash set or compact **Bitset** (an array using just 1 bit per node). On directed dependency graphs, checking whether a neighbor is already on the active traversal path catches circular dependencies immediately.',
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
        tr: 'Bir e-ticaret siparişini düşün: her zaman "Ödeme Bekleniyor", "Hazırlanıyor", "Kargoda" ve "Teslim Edildi" gibi belirli aşamalardan geçer. Bir sipariş aynı anda hem kargoda hem iptal edilmiş olamaz; ayrıca yalnızca geçerli bir olay gerçekleştiğinde (örneğin ödeme onaylandığında) bir sonraki aşamaya atlayabilir.\n\n**Otomata ve Durum Makineleri**, bir sistemin bulunabileceği tüm geçerli aşamaları ve birinden diğerine geçiş kurallarını tek bir net şemada toplar. Makine o an hangi durumda olduğunu bilir, dışarıdan yeni bir girdi geldiğinde kural tablosuna bakar ve bir sonraki geçerli duruma ilerler.\n\nBu yapı olmadığında geliştiriciler durumu `yukleniyor`, `hataVar`, `tamamlandi` gibi bağımsız bayraklarla takip eder ve kısa süre sonra "hem yükleniyor hem hata gösteriyor" türünden imkansız ara durumlar ortaya çıkar.\n\nBu sade düşünce biçimi yalnızca ödeme akışlarını ve kullanıcı arayüzlerini değil; metin kalıplarını tarayan arama kutularını, programlama dillerini okuyan derleyicileri ve ağ bağlantılarının güvenli açılıp kapanmasını sağlayan protokolleri de yönetir.',
        en: 'Picture an online order moving through clear stages: "Awaiting Payment," "Packing," "Shipped," and "Delivered." An order can never be both shipped and canceled at the same time, and it can only advance when a valid trigger—like a confirmed payment—occurs.\n\n**Automata and State Machines** gather every allowed stage and every legal transition rule into one explicit rulebook. At any moment, the machine holds one well-defined current state; when an input arrives, it checks the rules and steps cleanly to the next allowed state.\n\nWithout this discipline, codebases end up juggling loose boolean flags like `isLoading`, `isError`, and `isDone`—inevitably producing phantom bugs where an app appears both loading and failed simultaneously.\n\nThis stage-and-transition blueprint reaches far beyond checkout screens: it quietly powers text-pattern matchers, programming language scanners, and the communication handshakes keeping network connections reliable.',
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
        tr: 'Otomata teorisi, soyut makineleri sahip oldukları bellek gücüne göre **Chomsky Hiyerarşisi** içinde basamaklandırır. En temelde yer alan **Sonlu Durum Makinesi (FSM — Finite State Machine)** yalnızca o anki tek durumu hatırlar ve geçmişi unutur; buna son giren ilk çıkar (**LIFO**) mantığıyla çalışan bir yığın (**Stack**) belleği eklendiğinde **Yığıtlı Otomata (Pushdown Automaton)**, sınırsız okuma-yazma şeridi eklendiğinde ise tam hesaplama gücüne sahip **Turing Makinesi** elde edilir.\n\nDeterministik bir FSM, geçiş fonksiyonunu `(Mevcut Durum, Girdi) → Yeni Durum` şeklindeki sabit bir arama tablosuyla yürütür. Geçmişi taramasına gerek kalmadığı için düzenli ifadeler (**Regex**) ve derleyicilerin kaynak kodu anlamlı kelimelere ayıran **Lexer** katmanları metni soldan sağa tek geçişte `O(n)` sürede işler.\n\nAncak iç içe JSON süslü parantezleri veya açılıp kapanan HTML etiketleri gibi keyfi derinlik saymayı gerektiren dillerde FSM bellek sınırına çarpar; çünkü sonlu sayıda durum sonsuz parantez derinliğini sayamaz. Bu noktada dil ayrıştırıcıları (**Parsers**), açılan her parantezi yığına itip kapandıkça çıkaran Pushdown Automata modeline geçer.\n\nGerçek ağ protokollerinde (örneğin **TCP** soket yaşam döngüsü: `LISTEN → SYN_RCVD → ESTABLISHED → TIME_WAIT`) ve çok adımlı ödeme akışlarında durumu `k` adet bağımsız `boolean` bayrağıyla tutmak `2^k` olasılık yaratır ve bunların çoğu geçersiz hata durumlarıdır. Açık bir FSM geçiş tablosu tanımlamak yalnızca geçerli geçişlere izin vererek bu durum patlamasını tamamen ortadan kaldırır.',
        en: 'Automata theory classifies abstract machines by the memory they possess along the **Chomsky Hierarchy**. At the foundation, a **Finite State Machine (FSM)** remembers only its single active state; attaching a LIFO **Stack** (Last-In, First-Out memory) produces a **Pushdown Automaton**, and providing an unbounded read/write tape yields a universal **Turing Machine**.\n\nA deterministic FSM evaluates `(CurrentState, Input) → NextState` using a compact transition table. Because it never needs unbounded history or counters, regular expressions (**Regex**) and compiler **Lexers** (the stage slicing raw source text into keywords and identifiers) scan flat patterns in a single left-to-right `O(n)` pass.\n\nOnce syntax allows arbitrary nesting—such as matching balanced JSON braces or nested HTML tags—finite states hit a hard ceiling because a fixed number of states cannot count unbounded depth. Language **Parsers** therefore step up to stack-backed Pushdown Automata that push opening delimiters onto a stack and pop them upon closing.\n\nIn network protocols—like **TCP** socket lifecycles (`LISTEN → SYN_RCVD → ESTABLISHED → TIME_WAIT`)—and multi-step payment workflows, tracking state via `k` separate boolean flags creates `2^k` combinations, most of which are illegal bugs. Modeling the lifecycle as an explicit FSM transition table locks runtime behavior strictly to valid states.',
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
        tr: 'Donanımlar her geçen yıl katlanarak hızlanırken, her soruyu daha güçlü bir işlemci veya daha büyük bir sunucu kümesi satın alarak çözebileceğimizi düşünmek kolaydır. Oysa şaşırtıcı gerçek şu ki bazı problemlerin kesin çözümü matematiksel olarak **imkansızdır**—örneğin başka herhangi bir programın sonsuz döngüye girip girmeyeceğini her zaman %100 doğru bilen evrensel bir denetleyici asla yazılamaz.\n\nÇözülebilen problemler arasında da derin bir uçurum uzanır. Kimi işleri veri miktarı katlansa bile makul sürede tamamlarız; kimi sorunlarda ise en kusursuz çözümü sıfırdan bulmak akıl almaz sayıda ihtimali tek tek denemeyi gerektirir. Buna karşılık birisi sana hazır bir aday çözüm uzattığında, bunun kurallara uyup uymadığını kontrol etmek saniyeler sürer.\n\nBu ayrımı bilmediğinde, yalnızca 10 öğelik test verisinde kusursuz çalışan bir "tüm olasılıkları dene" algoritması canlı ortamda 50 öğeye çıkıldığında sunucuyu sonsuza dek kilitleyebilir.\n\nBu temel sınırları kavramak seni imkansız mükemmelliğin peşinde vakit kaybetmekten kurtarır. Kargo araçlarının dağıtım rotalarını planlarken, vardiya çizelgesi çıkarırken ya da internet güvenliğini sağlayan şifreleme sistemlerinin neden güvenli kaldığını anlarken hep bu asimetri karşımıza çıkar.',
        en: 'As chips grow faster every year, it is tempting to assume any software question can eventually be solved just by buying stronger hardware. Surprisingly, that is false: some problems are mathematically **unsolvable**—for example, no universal checker can ever inspect *any* arbitrary program and guarantee with 100% accuracy whether it finishes or loops forever.\n\nEven among solvable problems, a dramatic divide separates finding an answer from checking one. Many everyday tasks scale smoothly as inputs grow, whereas others hide an astronomical maze of combinations when searching for the true optimum from scratch—yet verifying someone else’s proposed answer takes a split second.\n\nIgnore that divide and a brute-force routine that breezes through 10 sample items in testing can hang a production server for centuries the day 50 items arrive.\n\nRecognizing these limits saves engineers from chasing impossible perfection. It guides how delivery fleets plan practical routes, how factories schedule shifts, and even why modern internet encryption stays safe when attackers try to crack keys.',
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
        tr: 'Hesaplanabilirlik teorisi, algoritmik olarak çözülebilen (**Decidable**) görevleri **Halting Problem** gibi hiçbir algoritmanın genel olarak çözemeyeceği karar verilemez (**Undecidable**) görevlerden ayırır. Çözülebilir problemler içinde **P (Polynomial Time)** sınıfı, çalışma süresi `O(n^k)` gibi bir polinomla sınırlı verimli görevleri (sıralama, en kısa yol bulma) kapsarken; **NP (Nondeterministic Polynomial Time)** sınıfı, verilen bir aday çözümün geçerliliğinin `O(n^k)` sürede doğrulanabildiği problemleri içerir.\n\nMühendisler karşılaştıkları yeni bir problemin **NP-Complete** (NP içindeki en zor çekirdek sınıf) veya **NP-Hard** olduğunu kanıtlamak için **Polinom Zamanlı İndirgeme (Polynomial-Time Reduction)** kullanır. Eğer elindeki görev, Boolean Sağlanabilirliği (**SAT**—bir mantık formülünü doğru yapan değişken atamasını bulma) veya Gezgin Satıcı (**TSP**) gibi bilinen bir NP-Complete probleme dönüştürülebiliyorsa, girdi büyüdüğünde üstel patlamadan kaçınan bilinen hiçbir hızlı kesin algoritma yoktur.\n\nGirdi boyutu `n = 20` iken `2^n` yaklaşık 1 milyon adım sürer ve saniyede biter; ancak `n = 60` olduğunda `2^60` işlemi `10^18` adımı aşar ve dünyadaki tüm sunucuları kilitler. Lojistik rotalama, konteyner kutu paketleme (**Bin Packing**) ve vardiya çizelgeleme gibi gerçek üretim problemleri bu üstel duvara çarpar.\n\nBu nedenle endüstriyel sistemler kesin kaba kuvvet aramaları yerine üç pratik tekniğe yaslanır: hatası matematiksel olarak sınırlı **Yaklaşım Algoritmaları (Approximation Algorithms)**, umutsuz dalları erkenden kesen **Branch & Bound** aramaları ve Google **OR-Tools** gibi milyonlarca kısıtı milisaniye bütçelerinde %98+ verimle çözen endüstriyel **SAT / MIP (Mixed-Integer Programming)** çözücüleri.',
        en: 'Computability theory draws the primary boundary between **Decidable** tasks and **Undecidable** ones like the Halting Problem that no general algorithm can ever resolve. Among decidable problems, **Class P** contains tasks solvable efficiently in polynomial time (`O(n^k)`, such as sorting or shortest-path routing), while **Class NP** contains problems where any proposed answer can be verified in polynomial time.\n\nTo diagnose whether a tricky business requirement is **NP-Complete** or **NP-Hard**, engineers use a **Polynomial-Time Reduction**—translating an established hard problem such as Boolean Satisfiability (**SAT**, finding variable assignments that make a logic formula true) or the Traveling Salesperson Problem (**TSP**) into their task. A valid reduction warns that no known exact algorithm avoids exponential blowup on large arbitrary inputs.\n\nThe scaling cliff is brutal: at `n = 20`, `2^n` needs roughly one million steps and finishes instantly, yet at `n = 60` it exceeds `10^18` operations and stalls any server cluster. Everyday logistics routing, **Bin Packing** (fitting items into minimal containers), and shift scheduling all sit squarely on this cliff.\n\nProduction engines tame this blowup by replacing exhaustive search with **Approximation Algorithms** (which guarantee solutions within a fixed factor of optimal), **Branch & Bound** pruning to discard hopeless subtrees early, and industrial **SAT / MIP (Mixed-Integer Programming)** solvers like Google **OR-Tools** to deliver 98%+ optimal schedules within strict latency budgets.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kargo rotalama, vardiya çizelgeleme veya kaynak yerleştirme gibi problemlerde girdi sayısı büyüyorsa kesin arama yerine yaklaşım/sezgisel çözücü (OR-Tools, Greedy, Simulated Annealing) kullan.',
          en: 'Switch to approximation algorithms or heuristic solvers (OR-Tools, greedy bounds, local search) whenever routing, scheduling, or packing inputs exceed tiny sizes.',
        },
        avoidWhen: {
          tr: 'Problem P sınıfındaysa (en kısa yol, sıralama, eşleştirme) veya eleman sayısı çok küçük ve sabit (ör. `n ≤ 12`) ise yaklaşıma başvurma; kesin algoritmayı çalıştır.',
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

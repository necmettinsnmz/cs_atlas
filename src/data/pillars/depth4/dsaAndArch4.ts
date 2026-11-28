import type { ConceptNode } from '../../../types/atlas';

export const DSA_AND_ARCH_DEPTH4: ConceptNode[] = [
  {
    id: 'robin-hood-swisstable',
    parentId: 'collision-resolution',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Robin Hood Hashing & SwissTable (Modern Hash Maps)',
      en: 'Robin Hood Hashing & SwissTable',
    },
    shortSummary: {
      tr: 'Modern C++/Rust `HashMap`’lerinin SIMD ve "zenginden alıp fakire verme" tekniğiyle nasıl rekor kırdığı.',
      en: 'How modern Rust & C++ maps combine Robin Hood probing and SIMD control bytes for blazing speed.',
    },
    tags: ['swisstable', 'robin hood', 'hashmap', 'simd', 'rust', 'abseil'],
    intuition: {
      explanation: {
        tr: 'Standart bir açık adreslemeli Hash Tablosunda (Linear Probing) çakışmalar yaşandığında bir anahtar kendi ideal yuvasından 10 adım uzağa sürüklenirken, sonradan gelen şanslı bir anahtar tam kendi yuvasının `0` adım yakınında oturabilir. Bu adaletsizlik bazı aramaların çok uzamasına neden olur.\n\n**Robin Hood Hashing** adından anlaşılacağı gibi zenginden alıp fakire verir: eğer yeni gelen anahtar kendi evinden `5` adım uzaktaysa ve karşısındaki anahtar evine sadece `1` adım uzaktaysa, ikisi yer değiştirir! Böylece herkes kendi yuvasından neredeyse aynı küçük mesafede tutulur ve en kötü durum aramaları ciddi biçimde kısalır.\n\n**SwissTable** (Rust `HashMap` ve Google Abseil `flat_hash_map`) buna bir de donanım süper gücü ekler: her 16 kovanın 7-bitlik küçük parmak izlerini yan yana koyup tek bir **SIMD** komutuyla 16 kovayı aynı anda tarayarak hem RAM’i hem CPU’yu yarıya indirir.',
        en: 'In plain Linear Probing, one unlucky key can get pushed 10 slots away from its home bucket while a luckier key sits comfortably at distance 0—creating painfully long tail lookups.\n\n**Robin Hood Hashing** steals from the rich and gives to the poor: if an incoming key has traveled 5 steps from home and meets an occupant only 1 step from home, it swaps them! Equalizing probe distances dramatically shrinks worst-case search variance across the table.\n\n**SwissTable** (powering Rust `HashMap` and Google’s `flat_hash_map`) adds a silicon turbocharger: it stores 16 tiny 7-bit hash tags side-by-side in a control block so a single **SIMD** vector instruction probes 16 slots at once before touching any key or value memory.',
      },
      analogy: {
        title: { tr: '16 Kişiyi Tek Bakışta Tanımak (SwissTable)', en: 'Scanning 16 Name Badges at Once' },
        story: {
          tr: '16 dolabı tek tek açmak yerine kapakların üstündeki 16 küçük renk etiketine tek bakışta (SIMD) bakarsın—sadece rengi tutan 1 dolabın kapağını açarsın!',
          en: 'Instead of opening 16 lockers one by one, glance at 16 tiny color tags simultaneously (SIMD) and only open the matching locker!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** **SwissTable**, 64-bit hash değerini iki parçaya ayırır: üst `57` bit (`h1`) tablodaki 16 yuvalık **Group** indeksini belirler, alt `7` bit (`h2`) ise kovanın gerçek anahtarlarına dokunmadan kıyaslanan 1 baytlık **Control Byte** etiketini oluşturur. Her 16 yuvalık grubun başında 16 adet `1-byte` kontrol etiketi bitişik durur (`0xxxxxxx` dolu + 7-bit `h2`, `10000000` boş, `11111110` silinmiş/Tombstone).\n\n**Perde Arkasında Adım Adım:** Bir `get(key)` çağrısında tablo önce `h1` ile 16 baytlık Control Byte bloğunu tek bir 128-bit **SSE2/NEON SIMD** register’ına yükler ve tüm 16 etiketi tek komutla `h2` ile karşılaştırır (`_mm_cmpeq_epi8`). Eşleşen bit maskesi (çoğunlukla `0` veya `1` aday) dışında hiçbir kovanın tam anahtar/değer belleğine gidilmez; eğer grupta boş yuva (`EMPTY`) varsa anahtarın tabloda olmadığı garantilenir ve arama hemen `O(1)` döner. **Robin Hood Hashing** kullanan haritalar da benzer şekilde tarama mesafesi (Probe Sequence Length — PSL) arttıkça erken durma (Early Exit) sağlayarak olumsuz aramaları hızlandırır.\n\n**Ölçek ve Pratik Etki:** Bu kontrol bloğu tasarımı sayesinde SwissTable `%87.5` gibi çok yüksek bir Load Factor’da bile yok denecek kadar az L1 Cache Miss ile çalışır. Google üretim sunucularında `std::unordered_map`’ten `flat_hash_map`’e geçiş tek başına yüz binlerce çekirdek ve gigabaytlarca RAM tasarrufu sağlamıştır.',
        en: '**Core Mechanism:** **SwissTable** splits each 64-bit hash into two parts: the upper `57` bits (`h1`) select a 16-slot **Group**, while the lower `7` bits (`h2`) form a 1-byte **Control Byte** tag (`0xxxxxxx` occupied + 7-bit `h2`, `0x80` empty, `0xFE` deleted tombstone). All 16 control bytes of a group sit contiguously in metadata memory.\n\n**Under the Hood Step-by-Step:** On `get(key)`, SwissTable loads the 16 control bytes into a single 128-bit **SSE2/NEON SIMD** register and compares all 16 against `h2` in one instruction (`_mm_cmpeq_epi8`). Only matching candidate slots (typically 0 or 1) ever touch the actual key/value array; if the group contains any `EMPTY` byte, the search terminates immediately with a confirmed miss. Similarly, **Robin Hood Hashing** bounds probe sequence lengths (PSL) so misses exit early as soon as `currentPSL < targetPSL`.\n\n**Scale & Practical Impact:** Keeping metadata packed in L1 cache lets SwissTable stay blazing fast even at `87.5%` load factor. Replacing chaining maps (`std::unordered_map`) with `flat_hash_map` or Rust `hashbrown` routinely cuts memory overhead by ~50% and eliminates pointer-chasing latency.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek performanslı C++/Rust servislerinde, oyun motorlarında ve bellek içi indekslerde yüksek doluluk (%85+) altında en düşük gecikme ve RAM maliyeti istendiğinde kullan.',
          en: 'Use in high-throughput C++/Rust engines and in-memory indexes where minimal RAM overhead, high load factor (87.5%), and peak L1 cache speed matter.',
        },
        avoidWhen: {
          tr: 'Elemanların bellek adreslerinin (referans/pointer) yeni eklemeler ve rehash sonrasında bile değişmemesi gerekiyorsa (`node_hash_map` veya Separate Chaining gerekir) `flat_hash_map` kullanma.',
          en: 'Avoid flat SwissTables if external code requires pointer stability across inserts and resizes (use `node_hash_map` or Separate Chaining instead).',
        },
      },
      tradeoffs: {
        tr: 'Klasik Chaining’e göre bellek kullanımı çok düşüktür ve pointer kovalamaz; ancak tablo büyüdüğünde pointer kararlılığı (pointer stability) sağlamaz.',
        en: 'Far lower RAM overhead and higher cache locality than chaining, though references invalidate on rehash.',
      },
      pitfall: {
        tr: 'Open Addressing haritalarda dışarıda bir elemanın ham bellek adresini (pointer) saklayıp sonra haritaya yeni eleman eklemek, rehash anında adresin geçersiz kalmasına yol açar.',
        en: 'Holding raw pointers into flat hash tables breaks silently when inserts trigger a table resize.',
      },
    },
    examples: [
      {
        name: 'Rust `std::collections::HashMap` (`hashbrown`)',
        category: 'Standard Library',
        usage: {
          tr: 'Varsayılan HashMap motoru olarak Google’ın SwissTable tasarımını kullanır.',
          en: 'Powers Rust’s default standard library `HashMap` via `hashbrown`.',
        },
      },
      {
        name: 'Google Abseil `flat_hash_map`',
        category: 'C++ Infra',
        usage: {
          tr: 'Google üretim servislerinde `std::unordered_map` yerine kullanılarak %50+ RAM ve CPU tasarrufu sağlar.',
          en: 'Replaces `std::unordered_map` across Google backends for huge memory & latency savings.',
        },
      },
    ],
    prerequisites: ['collision-resolution', 'simd-vectorization'],
    crossLinks: [
      {
        targetId: 'simd-vectorization',
        relation: { tr: 'SwissTable 16 kova etiketini tek SIMD komutuyla kontrol eder', en: 'SwissTable probes 16 metadata bytes in one SIMD op' },
      },
    ],
    keyTakeaways: [
      { tr: 'Robin Hood: evinden uzak anahtara öncelik vererek en kötü aramayı kısaltır.', en: 'Robin Hood balances probe lengths across keys.' },
      { tr: 'SwissTable: 16 küçük hash özetini SIMD ile paralel tarar.', en: 'SwissTable scans 16 control bytes simultaneously with SIMD.' },
      { tr: 'Rehash anında düz dizideki bellek adresleri taşınır.', en: 'Flat maps move entries on resize—never hold raw slot pointers.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'h', label: { tr: 'Hash -> 7-bit Etiket (h2)', en: 'Hash -> 7-bit Tag (h2)' } },
        { id: 'simd', label: { tr: 'SIMD: 16 Kontrol Baytını Tara', en: 'SIMD: Match 16 Tags' } },
        { id: 'eq', label: { tr: 'Sadece Eşleşen Kovayı Oku', en: 'Verify Matching Slot' } },
      ],
      edges: [
        { id: 'swb1', from: 'h', to: 'simd' },
        { id: 'swb2', from: 'simd', to: 'eq' },
      ],
      steps: [
        {
          label: { tr: '1. Etiket Çıkar', en: '1. Split Hash' },
          description: { tr: '64-bit hash’in üst bitleri kova grubunu, alt 7 biti mini etiketi belirler.', en: 'Top bits pick group; bottom 7 bits form a tiny control tag.' },
          activeNodeIds: ['h'],
        },
        {
          label: { tr: '2. Tek Komutta 16 Kova', en: '2. 16-Way SIMD Probe' },
          description: { tr: 'Tek SIMD talimatıyla 16 slot birden kıyaslanır ve eşleşen adaya doğrudan gidilir.', en: 'One SIMD instruction checks 16 slots at once before touching key bytes.' },
          activeNodeIds: ['simd', 'eq'],
          activeEdgeIds: ['swb1', 'swb2'],
        },
      ],
    },
  },
  {
    id: 'radix-patricia-tree',
    parentId: 'trie-prefix-tree',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Radix Tree & Patricia Trie (Sıkıştırılmış Önek Ağacı)',
      en: 'Radix Trees & Compressed Prefix Tries',
    },
    shortSummary: {
      tr: 'Tek çocuklu uzun harf zincirlerini tek düğümde birleştirerek Trie belleğini %90 küçülten yapı.',
      en: 'Collapsing single-child letter chains into compact edge strings for URL routers and IP tables.',
    },
    tags: ['radix tree', 'patricia', 'trie', 'router', 'ip lookup', 'adaptive radix tree'],
    intuition: {
      explanation: {
        tr: 'Standart bir Önek Ağacında (Trie) `/api/v1/customers` gibi bir web adresini saklamak istediğinde her harf için ayrı düğüm açarsan (`a -> p -> i -> / -> v -> 1 -> ...`) sadece tek bir yol için 18 tane gereksiz düğüm ve işaretçi oluşturmuş olursun; bu da hem RAM’i şişirir hem aramayı yavaşlatır.\n\n**Radix Tree (veya Patricia Trie)** çok basit bir kural uygular: eğer bir yolda başka bir kelimeye ayrılan bir kavşak yoksa, tüm o tek çocuklu harf zincirini tek bir kenarda birleştirir! Örneğin `"/api/v1/"` bütünüyle tek bir parça olarak durur ve yalnızca ayrım noktasında `"customers"` ile `"orders"` dallarına bölünür.\n\nBöylece tıpkı uzun bir otoyolda duraksız ekspres şeride girmek gibi onlarca karakteri tek bir karşılaştırmayla atlayabilirsin; web sunucuları ve internet yönlendiricileri milyonlarca adresi bu sayede milisaniyeden kısa sürede eşler.',
        en: 'Storing `/api/v1/customers` in a plain character-by-character Trie allocates 18 separate nodes (`a -> p -> i -> / -> v -> 1 -> ...`) just to walk down one straight path—wasting megabytes of RAM and causing pointer-chasing cache misses.\n\nA **Radix Tree (Patricia Trie)** merges every non-branching single-child chain into one compact edge string. Instead of 18 hops, `"/api/v1/"` lives on one edge that forks cleanly only where routes actually diverge into `"customers"` or `"orders"`.\n\nLike taking a non-stop express lane instead of stopping at every mile marker, Radix Trees slash memory footprints by up to 90% and power blazing-fast URL routers and IP routing tables.',
      },
      analogy: {
        title: { tr: 'Duraksız Ekspres Tren Hattı', en: 'Express Non-Stop Rail Segment' },
        story: {
          tr: 'Yol ayrımı olmayan 10 kilometrelik düz yolda her 100 metrede bir kavşak tabelası dikmek yerine tek bir "10 km düz git -> sonra ikiye ayrıl" tabelası koyarsın.',
          en: 'Instead of posting signs every 100 meters on a straight road, post one edge saying "Go 10 km straight -> fork here."',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** Radix Tree, kenarların tek karakter yerine değişken uzunluklu bit/karakter dizileri taşıdığı **Sıkıştırılmış Trie (Path-Compressed Trie)** yapısıdır; her iç düğümün en az iki çocuğu vardır (veya terminaldir). Bu sayede ağaçtaki toplam düğüm sayısı saklanan kelime uzunlukları toplamına değil, yalnızca saklanan anahtar sayısına (`<= 2N`) orantılı kalır.\n\n**Perde Arkasında Adım Adım:** Yeni bir anahtar eklenirken kenardaki metinle ortak önek (**Longest Common Prefix**) karşılaştırılır; yol ortasında ayrışma olursa mevcut kenar ikiye bölünür (**Edge Split**) ve yeni dal eklenir. Modern bellek içi analitik veritabanlarında (DuckDB, HyPer) kullanılan **Adaptive Radix Tree (ART)** ise düğüm bellek israfını daha da azaltmak için çocuk sayısına göre dört farklı fiziksel düğüm boyutu (`Node4`, `Node16`, `Node48`, `Node256`) arasında dinamik geçiş yapar ve `Node16` aramalarını SIMD ile hızlandırır.\n\n**Ölçek ve Pratik Etki:** Go `Gin`/`Chi` ve Node.js `Fastify` (`find-my-way`) HTTP router’ları gelen URL yollarını sıfır heap tahsisiyle (Zero-Allocation) Radix Tree üzerinden eşler. Linux çekirdeği `XArray` (Page Cache indeksleme) ve BGP/IP çekirdek yönlendiricileri (CIDR Longest Prefix Match) de aynı sıkıştırılmış ağaç mimarisine dayanır.',
        en: '**Core Mechanism:** A Radix Tree is a **path-compressed Trie** where each edge stores a multi-byte substring or bit sequence rather than a single character, guaranteeing every non-terminal internal node has at least two children. Total node count is strictly bounded by key count (`<= 2N`) rather than total character count.\n\n**Under the Hood Step-by-Step:** Inserting a key walks down matching edges by computing the **Longest Common Prefix**; when a new key diverges mid-edge, the existing edge splits cleanly into two segments and attaches the new sibling. In high-speed in-memory databases (HyPer, DuckDB), the **Adaptive Radix Tree (ART)** dynamically scales each node’s physical layout between `Node4`, `Node16` (SIMD-searched), `Node48`, and `Node256` as child fanout grows.\n\n**Scale & Practical Impact:** Go’s `Gin`/`Chi` and Node’s `Fastify` match HTTP paths (`/api/v1/users/:id`) with zero heap allocations via Radix Trees, Linux’s `XArray` indexes kernel page-cache entries, and backbone IP routers execute Longest Prefix Match over binary Patricia Tries.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Uzun ortak öneklere sahip URL rotaları, IP CIDR yönlendirme tabloları, dosya sistem yolları veya yüksek performanslı bellek içi veritabanı indeksleri (ART) tasarlarken kullan.',
          en: 'Use for HTTP URL routers, IP CIDR longest-prefix tables, filesystem path indexes, or cache-efficient in-memory DB indexes (ART) with shared prefixes.',
        },
        avoidWhen: {
          tr: 'Anahtarlar tamamen rastgele UUID’ler ise (ortak önek neredeyse sıfırdır) veya veriler disk sayfalarında yaşıyorsa Radix Tree yerine Hash Table ya da B+Tree seç.',
          en: 'Avoid Radix Trees when keys share virtually no prefixes (e.g. random UUIDs) or when indexing disk pages—prefer Hash Tables or B+Trees.',
        },
      },
      tradeoffs: {
        tr: 'Ortak önekli uzun metin/URL/IP verilerinde hem bellek hem hızda harikadır; ancak çok rastgele benzersiz anahtarlarda B+Tree daha öngörülebilir sayfa yerleşimi sunar.',
        en: 'Excels on shared-prefix strings, URLs, and IPs; random uncorrelated keys often prefer B+Trees.',
      },
      pitfall: {
        tr: 'Router’da statik yollar (`/users/me`) ile parametreli yolların (`/users/:id`) öncelik sırasını doğru ayarlamazsan `"me"` kelimesi `:id` parametresi sanılır.',
        en: 'Precedence bugs between static segments (`/users/me`) and wildcard params (`/users/:id`) misroute requests.',
      },
    },
    examples: [
      {
        name: 'Fastify / Go Gin HTTP Router',
        category: 'Web Routing',
        usage: {
          tr: 'Gelen HTTP yollarını sıfır tahsis (zero-allocation) Radix Tree üzerinden eşleştirir.',
          en: 'Matches incoming HTTP URL paths with zero heap allocations via Radix Trees.',
        },
      },
      {
        name: 'Adaptive Radix Tree (DuckDB / HyPer)',
        category: 'In-Memory DBs',
        usage: {
          tr: 'O(k) sabit derinlikle bellek içi indekslemede cache-dostu hız sağlar.',
          en: 'Provides fast O(k) key-length indexing in modern analytical databases.',
        },
      },
    ],
    prerequisites: ['trie-prefix-tree'],
    crossLinks: [
      {
        targetId: 'ip-nat-subnetting',
        relation: { tr: 'BGP/IP yönlendiricileri CIDR öneklerini Radix Tree ile eşler', en: 'IP routers execute Longest Prefix Match on Radix Trees' },
      },
    ],
    keyTakeaways: [
      { tr: 'Dallanma olmayan ardışık harfleri tek kenarda birleştirir.', en: 'Collapses single-child paths into multi-character edges.' },
      { tr: 'HTTP router’ları ve IP yönlendirme tablolarının kalbidir.', en: 'Backbone of fast HTTP routers and IP CIDR tables.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Ham Trie (18+ Düğüm)', en: 'Plain Trie (18+ Nodes)' },
      rightTitle: { tr: 'Radix Tree (3 Düğüm)', en: 'Radix Tree (3 Nodes)' },
      rows: [
        {
          aspect: { tr: 'Yapı', en: 'Structure' },
          left: { tr: '`a -> p -> i -> / -> ...` her harf ayrı düğüm', en: 'Every single byte/char is a node' },
          right: { tr: '`"/api/v1/" -> ("users" | "orders")`', en: '`"/api/v1/" -> ("users" | "orders")`' },
        },
        {
          aspect: { tr: 'Bellek & Hız', en: 'RAM & Speed' },
          left: { tr: 'Çok fazla pointer ve cache miss', en: 'Many pointers & cache misses' },
          right: { tr: 'Çok az düğüm, yüksek L1 Cache uyumu', en: 'Compact nodes & fast traversal' },
        },
      ],
    },
  },
  {
    id: 'knapsack-lcs-patterns',
    parentId: 'memoization-tabulation',
    pillarId: 'dsa',
    depth: 4,
    title: {
      tr: 'Klasik DP Kalıpları: Knapsack & Edit Distance (LCS)',
      en: 'Core DP Patterns: Knapsack & Edit Distance',
    },
    shortSummary: {
      tr: 'Çanta sığdırma (Knapsack) ile iki metnin benzerliğini/farkını ölçen (`git diff`) Edit Distance kalıpları.',
      en: 'Mastering the two foundational DP families behind resource packing and `git diff` / spellcheck.',
    },
    tags: ['knapsack', 'edit distance', 'lcs', 'levenshtein', 'git diff', 'dp'],
    intuition: {
      explanation: {
        tr: 'Dinamik Programlama (DP) problemleri ilk bakışta yüzlerce farklı bulmaca gibi görünse de gerçek dünyadaki uygulamaların ve mülakat sorularının büyük bölümü aslında iki temel kalıbın türevidir. Bu iki kalıbı tanıdığında karmaşık görünen problemleri çok daha hızlı çözersin.\n\nİlk kalıp **0/1 Knapsack (Al ya da Alma)** kalıbıdır: elinde ağırlık veya bütçe sınırı olan bir sırt çantası vardır ve her eşya için "bunu çantaya koyarsam değerim ne kadar artar, almazsam ne olur?" sorusunu sorarsın. İkinci kalıp ise **Edit Distance / LCS (İki Diziyi Hizala)** kalıbıdır: iki metin veya dosya sürümünü yan yana koyup birini diğerine dönüştürmek için en az kaç karakter veya satır ekleme, silme, değiştirme gerektiğini bulursun.\n\nBu iki kalıp yalnızca teorik egzersiz değildir; bulut sunucularına konteyner yerleştirmeden yazım denetleyicilere ve her gün kullandığımız `git diff` komutuna kadar pek çok aracın kalbinde çalışır.',
        en: 'Dynamic Programming can feel like hundreds of unrelated puzzles until you notice that most real-world applications reduce to two foundational patterns.\n\nThe first is **0/1 Knapsack (Take or Skip)**: given a fixed weight or budget limit, decide for each item whether taking it maximizes total value without overflowing capacity. The second is **Edit Distance / LCS (Align Two Sequences)**: compare two strings or file versions side-by-side and compute the fewest insertions, deletions, or replacements needed to turn one into the other.\n\nFar from textbook toys, these two patterns quietly power cloud bin-packing, spellcheck suggestions, DNA sequence alignment, and every `git diff` you run.',
      },
      analogy: {
        title: { tr: 'Bagaj Hakkı vs Kelime Düzenleme', en: 'Luggage Weight Limit vs Typo Fixer' },
        story: {
          tr: '20 kg bagaj hakkına en önemli eşyaları sığdırmak **Knapsack**; iki arkadaşın yazdığı ödevi satır satır kıyaslayıp hangi cümlenin değiştiğini bulmak **LCS / Myers Diff**tir.',
          en: 'Packing maximum value inside a 20 kg suitcase is **Knapsack**; highlighting changed lines between two drafts is **LCS / Diff**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** **0/1 Knapsack** kalıbında durum geçişi `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])` şeklindedir. Tek boyutlu diziye indirgendiğinde (`O(W)` bellek) aynı eşyayı birden fazla kez kullanmamak için kapasite döngüsü **mutlaka geriye doğru (`W`’den `wt[i]`’ye)** dönmelidir; ileri döngü (`0 -> W`) sınırsız eşya alabilen **Unbounded Knapsack**’i çözer.\n\n**Perde Arkasında Adım Adım:** **Levenshtein Edit Distance** ve **LCS (En Uzun Ortak Alt Dizi)** ise iki dizinin `(i, j)` öneklerini kıyaslar: karakterler eşleşirse maliyet artmadan `dp[i-1][j-1]`’den geçilir; eşleşmezse Ekleme (`dp[i][j-1]`), Silme (`dp[i-1][j]`) veya Değiştirme (`dp[i-1][j-1]`) seçeneklerinin minimumu `+1` alınır. Standart tablo `O(N·M)` sürer, ancak `git diff` tarafından kullanılan **Myers Diff Algoritması**, düzenleme grafiğinde en az fark (`D`) yolunu arayarak hızı `O((N + M)·D)` düzeyine indirir.\n\n**Ölçek ve Pratik Etki:** Knapsack karmaşıklığı `O(n·W)` olup girdi bit uzunluğuna değil `W` değerinin büyüklüğüne bağlı olduğu için **Sözde-Polinom (Pseudo-Polynomial)** zamanlıdır; `W = 10⁹` gibi dev kapasitelerde DP tablosu RAM’i taşır ve **Branch & Bound** veya yaklaşık algoritmalara geçilir. Edit Distance’ta da yalnızca son iki satır tutularak bellek `O(min(N, M))`’ye düşürülür.',
        en: '**Core Mechanism:** **0/1 Knapsack** transitions via `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])`. When compressing to a 1D `O(W)` array, the capacity loop **must run backwards (`W` down to `wt[i]`)** so an item isn’t counted twice; looping forward solves **Unbounded Knapsack** (coin-change style).\n\n**Under the Hood Step-by-Step:** **Levenshtein Edit Distance** and **LCS** compare `(i, j)` prefixes of two sequences: matching tokens advance diagonally from `dp[i-1][j-1]` for free, while mismatches take `1 + min(insert, delete, replace)`. Classic DP costs `O(N·M)`, whereas **Myers Diff** (used by `git diff`) searches edit-graph diagonals by edit count `D`, running in `O((N + M)·D)` when two files mostly match.\n\n**Scale & Practical Impact:** Knapsack DP is **pseudo-polynomial** `O(n·W)`: if capacity `W` is `10⁹`, a DP table blows RAM and requires Branch & Bound or Greedy heuristics. For long sequences in Edit Distance, rolling rows cut space from `O(N·M)` to `O(min(N, M))`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kapasite/bütçe sınırı altında alt küme seçimi (Knapsack, Subset Sum) veya iki metin/kod/DNA dizisi arasındaki minimum farkı bulma (Edit Distance, `git diff`) problemlerinde kullan.',
          en: 'Use Knapsack DP for bounded subset selection (`W` small/moderate), and LCS/Edit Distance (or Myers Diff) for fuzzy matching, spellchecking, and file diffs.',
        },
        avoidWhen: {
          tr: 'Knapsack kapasitesi `W` milyonlar/milyarlar düzeyindeyse (Pseudo-Polynomial patlama) DP tablosu kurma; ayrıca kesirli eşya bölebiliyorsan (`Fractional Knapsack`) DP yerine `O(n log n)` Greedy kullan.',
          en: 'Avoid Knapsack DP when capacity `W` reaches billions (pseudo-polynomial RAM explosion), and use simple Greedy sorting for Fractional Knapsack.',
        },
      },
      tradeoffs: {
        tr: 'Knapsack `W` (kapasite) çok büyükse (ör. `10⁹` TL) DP tablosu RAM’e sığmaz; o zaman Branch & Bound veya Greedy yaklaşım gerekir (Pseudo-Polynomial zaman!).',
        en: 'Knapsack DP is **pseudo-polynomial** `O(n·W)`—if capacity `W` is `10⁹`, DP blows RAM and needs Branch & Bound or approximations.',
      },
      pitfall: {
        tr: '0/1 Knapsack tek boyutlu dizisinde kapasite döngüsünü ileri yönde (`0 -> W`) yazmak aynı eşyayı birden fazla kez çantaya koyar (Unbounded Knapsack’e dönüşür!).',
        en: 'Iterating `w` forward in 1D 0/1 Knapsack reuses the same item multiple times—always loop capacity backwards!',
      },
    },
    examples: [
      {
        name: 'Git Diff (Myers Diff Algorithm)',
        category: 'Developer Tools',
        usage: {
          tr: 'İki dosya sürümü arasındaki En Uzun Ortak Alt Diziyi (LCS) bularak kırmızı/yeşil farkları üretir.',
          en: 'Computes minimal line edits via LCS variants to render clean code diffs.',
        },
      },
      {
        name: 'Cloud Bin-Packing & Ad Budgeting',
        category: 'Optimization',
        usage: {
          tr: 'Konteynerleri sunucu RAM/CPU kapasitelerine en yüksek verimle yerleştirir.',
          en: 'Packs workloads and ad bids within fixed budget or CPU/RAM limits.',
        },
      },
    ],
    prerequisites: ['memoization-tabulation'],
    crossLinks: [
      {
        targetId: 'git-internals',
        relation: { tr: '`git diff` dosya satır farklarını LCS/Edit Distance tabanlı hesaplar', en: '`git diff` computes line changes with LCS-based Myers diff' },
      },
    ],
    keyTakeaways: [
      { tr: 'Seç/Atlama kararları -> Knapsack; iki dizi kıyaslama -> LCS / Edit Distance.', en: 'Include/exclude under budget -> Knapsack; align two strings -> LCS/Edit.' },
      { tr: '0/1 Knapsack 1D optimizasyonda kapasite döngüsü **geriye doğru** döner.', en: '1D 0/1 Knapsack must iterate capacity **backwards**.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: '0/1 Knapsack (Kapasite Sınırı)', en: '0/1 Knapsack (Capacity)' },
      rightTitle: { tr: 'LCS / Edit Distance (Hizalama)', en: 'LCS / Edit Distance' },
      rows: [
        {
          aspect: { tr: 'Karar Seçenekleri', en: 'Transitions' },
          left: { tr: 'Öğeyi al (`+val`) veya alma', en: 'Take item (`+val`) or skip' },
          right: { tr: 'Eşleş, Ekle, Sil veya Değiştir', en: 'Match, Insert, Delete, Replace' },
        },
        {
          aspect: { tr: 'Gerçek Hayat', en: 'Real World' },
          left: { tr: 'Bütçe, kargo yükleme, pod yerleşimi', en: 'Budgeting, bin packing, ad spend' },
          right: { tr: '`git diff`, yazım denetimi, DNA hizalama', en: '`git diff`, spellcheck, DNA alignment' },
        },
      ],
    },
  },
  {
    id: 'false-sharing-padding',
    parentId: 'cache-locality',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'False Sharing & Cache-Line Padding (Çok Çekirdek Tuzağı)',
      en: 'False Sharing & 64-Byte Cache Padding',
    },
    shortSummary: {
      tr: 'İki çekirdeğin farklı değişkenleri güncellerken aynı 64-byte Cache Line’a denk gelip birbirini kilitlemesi.',
      en: 'Why independent variables sitting inside the same 64-byte cache line fight across CPU cores.',
    },
    tags: ['false sharing', 'cache line', 'mesi', 'multicore', 'padding', 'alignas'],
    intuition: {
      explanation: {
        tr: 'Çok çekirdekli bir program yazarken Çekirdek 1 sadece `sayac[0]`’ı, Çekirdek 2 ise `sayac[1]`’i artırıyorsa bu iki işin birbirine hiç karışmadan tam hızda paralel çalışmasını beklersin. Kilit (Mutex) yok, ortak değişken yok—ama yine de programın tek çekirdekten bile yavaş çalışabilir!\n\nBunun gizli suçlusu **False Sharing (Sahte Paylaşım)**dır. CPU önbellekleri veriyi tek değişken olarak değil, **64 baytlık Önbellek Satırları (Cache Line)** halinde yönetir. `sayac[0]` ve `sayac[1]` bellekte yan yana durduğu için aynı 64 baytlık satırı paylaşır. Çekirdek 1 `sayac[0]`’ı güncellediği an donanım tüm 64 baytlık satırı "değişti" işaretler ve Çekirdek 2’deki kopyayı geçersiz kılar!\n\nSonuçta iki çekirdek gerçekte farklı değişkenlere dokunsa bile aynı 64 baytlık defter sayfasını birbirinden ping-pong gibi çalar. İki değişkenin arasına boşluk (**Padding / `alignas(64)`**) koyup her birini kendi 64 baytlık satırına ayırdığında hız anında katlanır.',
        en: 'Suppose Core 1 only increments `counter[0]` while Core 2 only increments `counter[1]`. No shared variable, no mutex locks—yet benchmarking shows your multithreaded loop running slower than a single core!\n\nThe hidden culprit is **False Sharing**. CPU caches track ownership per **64-byte Cache Line**, not per variable. Because `counter[0]` and `counter[1]` sit side-by-side inside the exact same 64-byte line, every write by Core 1 forces hardware to invalidate Core 2’s copy of the entire line—triggering constant cross-core stalls!\n\nAdding **Cache-Line Padding** (`alignas(64)`) puts each hot counter on its own private 64-byte line so cores stop fighting and scale cleanly.',
      },
      analogy: {
        title: { tr: 'Aynı Sayfaya İki Farklı Kalemle Yazmak', en: 'Two Writers Sharing One Notebook Page' },
        story: {
          tr: 'Sen sayfanın üst satırına, arkadaşın alt satırına yazıyor; birbirinizin cümlesine dokunmuyorsunuz bile—ama tek bir defter sayfasını (64-byte Cache Line) sürekli elden ele çekiştiriyorsunuz! Her birinize ayrı sayfa (Padding) verince ikiniz de tam hızda yazarsınız.',
          en: 'Writing on lines 1 and 2 of the exact same sheet forces passing one page back and forth. Give each writer their own page (**64-byte padding**) and speed jumps 10x!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** Çok çekirdekli işlemcilerde **MESI** (Modified, Exclusive, Shared, Invalid) önbellek tutarlılık protokolü her çekirdeğin L1/L2 önbelleğini senkronize tutar, ancak takip birimi tek bayt değil **64-byte Cache Line**dır. Bir çekirdek satıra yazmak için `Modified` yetkisi aldığında diğer çekirdeklerdeki aynı satır `Invalid` durumuna düşer ve sonraki erişimde önbellekler arası aktarım (**RFO — Read For Ownership**) bekler.\n\n**Perde Arkasında Adım Adım:** İki thread bitişik iki atomik sayaca (`AtomicU64`) veya bir Lock-Free Ring Buffer’ın yan yana duran `head` ve `tail` imleçlerine yazdığında, her yazma karşı çekirdeğin önbellek satırını geçersiz kılar (~40–100+ döngü çekirdekler arası gecikme). Çözüm, yazılan her sıcak alanı `alignas(64)` (C++), `#[repr(align(64))]` (Rust) veya `crossbeam::CachePadded` ile izole etmektir; hatta donanım **Spatial Prefetcher** bazen iki komşu 64-byte satırı birden çektiği için ultra düşük gecikmeli sistemlerde (LMAX Disruptor) `128-byte` hizalama uygulanır.\n\n**Ölçek ve Pratik Etki:** False Sharing’i ortadan kaldırmak kilit içermeyen (Lock-Free) iş kuyruklarında ve çok çekirdekli sayaçlarda 4–15x ölçeklenme farkı yaratır. Linux `perf c2c` (Cache-to-Cache) aracı üretimde bu görünmez çekirdek çekişmelerini tespit etmenin standart yoludur.',
        en: '**Core Mechanism:** Multicore **MESI** cache coherency keeps L1/L2 caches consistent at **64-byte Cache Line** granularity. To write a single field, a core issues a **Read-For-Ownership (RFO)** request that flips the entire 64-byte line to `Invalid` on every other core holding it.\n\n**Under the Hood Step-by-Step:** When two threads hammer adjacent `AtomicU64` counters or adjacent `head`/`tail` cursors of a lock-free ring buffer, every write invalidates the other core’s cache line (~40–100+ cycle coherency bounce). Aligning each thread-owned mutable field with `alignas(64)` (C++), `#[repr(align(64))]` (Rust), or `CachePadded<T>` isolates ownership—and high-frequency engines like **LMAX Disruptor** pad to `128 bytes` to defeat adjacent-line hardware prefetching.\n\n**Scale & Practical Impact:** Eliminating False Sharing turns flat or negative multicore scaling into 4–15x throughput gains on work-stealing queues and metrics counters. Profiling with `perf c2c` exposes hidden cache-line ping-pong in seconds.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok çekirdekli Lock-Free kuyruklarda (`head`/`tail`), thread-başına istatistik sayaçlarında ve paralel iş havuzu (Tokio/Rayon) durum yapılarında `alignas(64)` / `CachePadded` kullan.',
          en: 'Pad hot writable fields (`alignas(64)` / `CachePadded`) in lock-free ring buffers (`head`/`tail`), per-core counters, and multicore work-stealing queues.',
        },
        avoidWhen: {
          tr: 'Veri yalnızca salt-okunur (Read-Only) paylaşılıyorsa veya nadiren güncelleniyorsa padding ekleme; aksine salt-okunur verileri aynı cache satırına sıkıştırmak cache hit oranını artırır.',
          en: 'Never pad read-only or rarely written shared structs—packing read-only fields tightly into one cache line improves cache efficiency.',
        },
      },
      tradeoffs: {
        tr: 'Her sayacı 64 bayta hizalamak biraz ekstra bellek harcar (8 sayaç = 512 bayt), ama yüksek paralellikteki çekişmeyi tamamen yok eder.',
        en: '64-byte padding costs tiny extra RAM (e.g. 512 bytes for 8 counters) in exchange for massive multicore scaling.',
      },
      pitfall: {
        tr: 'Multi-thread bir program yazıp hızlanmadığını görünce sadece Lock’lara bakmak—bazen sıfır kilit varken False Sharing tüm CPU zamanını yer!',
        en: 'Seeing a lock-free multithreaded loop scale poorly? Always profile L1D cache-miss / False Sharing events.',
      },
    },
    examples: [
      {
        name: 'LMAX Disruptor / Tokio Work-Stealing',
        category: 'Low-Latency Systems',
        usage: {
          tr: 'Üretici ve tüketici indekslerini 64-byte (hatta prefetch yüzünden 128-byte) hizalayarak sıfır çekişme sağlar.',
          en: 'Pads producer/consumer sequence cursors to 64/128 bytes to prevent coherency stalls.',
        },
      },
      {
        name: 'Rust `crossbeam-utils::CachePadded`',
        category: 'Concurrency Libraries',
        usage: {
          tr: 'Veriyi otomatik olarak 128-byte sınırına hizalayan hazır wrapper sunar.',
          en: 'Provides an out-of-the-box `CachePadded<T>` wrapper aligned to hardware cache lines.',
        },
      },
    ],
    prerequisites: ['cache-locality', 'concurrency-deadlock'],
    crossLinks: [
      {
        targetId: 'mutex-semaphore-atomic',
        relation: { tr: 'Atomik sayaçlar aynı cache satırındaysa kilit olmasa da yavaşlar', en: 'Even lock-free atomics stall if sharing one cache line' },
      },
    ],
    keyTakeaways: [
      { tr: 'CPU önbellek tutarlılığı 1 bayt değil 64-byte satırlar halinde işler.', en: 'CPU coherency invalidates entire 64-byte cache lines.' },
      { tr: 'Farklı thread yazmaları arasına `alignas(64)` / padding koy.', en: 'Pad hot per-thread writable fields to 64-byte boundaries.' },
    ],
    codeSnippet: {
      language: 'rust',
      title: { tr: 'Cache-Line Padding (Rust)', en: 'Cache-Line Padding (Rust)' },
      code: `#[repr(align(64))]
struct PaddedCounter(AtomicU64); // Her çekirdek kendi 64-byte satırında yaşar`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Bitişik (`[c0, c1]` — False Sharing)', en: 'Packed (`[c0, c1]` — False Sharing)' },
      rightTitle: { tr: 'Hizalı (`alignas(64)` — İzole)', en: 'Padded (`alignas(64)` — Isolated)' },
      rows: [
        {
          aspect: { tr: 'Cache Line Paylaşımı', en: 'Cache Line Sharing' },
          left: { tr: 'İki çekirdek aynı 64B satırı silip durur', en: 'Cores ping-pong one 64B line' },
          right: { tr: 'Her çekirdeğin kendi özel 64B satırı var', en: 'Each core owns its own 64B line' },
        },
        {
          aspect: { tr: 'Ölçeklenme', en: 'Multicore Scaling' },
          left: { tr: 'Çekirdek arttıkça hız düşebilir', en: 'Can get slower with more cores' },
          right: { tr: 'Neredeyse doğrusal N× hızlanma', en: 'Near-linear N× speedup' },
        },
      ],
    },
  },
  {
    id: 'spectre-meltdown-sidechannel',
    parentId: 'branch-prediction',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'Spekülatif Yürütme & Yan Kanal Saldırıları (Spectre)',
      en: 'Speculative Execution & Side Channels (Spectre)',
    },
    shortSummary: {
      tr: 'CPU tahmininin yanlış çıktığı anlarda bile L1 Cache’te bıraktığı süre izinden sır çalınabilmesi.',
      en: 'How speculative mispredictions leave timing footprints in L1 Cache (Spectre/Meltdown).',
    },
    tags: ['spectre', 'meltdown', 'side channel', 'branch prediction', 'security', 'cache timing'],
    intuition: {
      explanation: {
        tr: 'İşlemcilerin `if (yetkiVarMi)` kontrolünün sonucunu beklemeden hız kazanmak için tahminen ileri koştuğunu (**Speculative Execution**) görmüştük. Eğer yetki yoksa CPU hesapladığı sonuçları iptal eder ve "hiçbir şey olmamış gibi" geri sarar.\n\n2018’de keşfedilen **Spectre** ve **Meltdown** açıkları korkutucu bir gerçeği ortaya çıkardı: CPU sonuçları geri sarsa bile **L1 Cache’te bıraktığı ayak izini silmeyi unutuyordu!** Eğer geçici tahmin sırasında gizli bir parolaya bağlı olarak bellekte belirli bir rafı önbelleğe yüklediyse, saldırgan sonradan o raflara erişim süresini ölçerek (`1 ns` hızlıysa önbellekte, `80 ns` yavaşsa değil) gizli veriyi tek tek okuyabiliyordu.\n\nDoğrudan sonuç yerine süre, güç tüketimi veya önbellek gibi dolaylı ipuçlarından sır çalmaya **Yan Kanal Saldırısı (Side-Channel Attack)** denir ve hem işlemci tasarımlarını hem web tarayıcılarının güvenlik mimarisini kökten değiştirmiştir.',
        en: 'Modern CPUs race ahead of `if (authorized)` checks using **Speculative Execution**; if the check fails, the core discards its temporary work as if it never happened.\n\nThe 2018 **Spectre** and **Meltdown** vulnerabilities revealed a shocking loophole: rollback cleanly wiped registers, **but left footprints behind in the L1 Cache!** If speculative execution read a secret byte and touched a cache line indexed by that secret, an attacker could time subsequent probe reads (`1 ns` hit vs `80 ns` miss) and reconstruct the secret bit by bit.\n\nExtracting secrets not from output values, but from indirect physical clues like timing or cache warmth, is a **Side-Channel Attack**—forcing sweeping changes across silicon, kernels, and browsers.',
      },
      analogy: {
        title: { tr: 'Odaya Gizlice Girip Çıkanın Ayak İzi', en: 'Warm Chair Left Behind' },
        story: {
          tr: 'Görevli yanlışlıkla gizli dosyaya bakıp geri yerine koydu ve deftere hiçbir şey yazmadı; ama halıdaki ayak izi (L1 Cache) hangi rafa dokunduğunu ele verdi!',
          en: 'Someone opened a restricted drawer, realized the mistake, and put it back—yet left the drawer warm (cached), revealing which one held the secret!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** **Meltdown**, izinsiz çekirdek (Kernel) adreslerinin yetki hatası (Page Fault) işlenmeden önce spekülatif olarak okunup L1 Cache’e yan etki bırakmasından yararlanır; **Spectre** ise dal tahmincisini (Branch Predictor) eğiterek kendi sürecinin (ör. tarayıcı sekmesi / JIT sanal makinesi) sınırları dışındaki gizli belleği geçici yürütmede (**Transient Execution**) okutur ve `Flush+Reload` / `Prime+Probe` zamanlama ölçümleriyle sızdırır.\n\n**Perde Arkasında Adım Adım:** Savunma tüm katmanlara yayılır: işletim sistemleri **KPTI (Kernel Page Table Isolation)** ile kullanıcı modundayken çekirdek bellek haritasını ayırdı (Meltdown çözümü); derleyiciler dolaylı dallanmalara **Retpoline** / `LFENCE` bariyerleri ekledi ve donanımlar `IBRS`/`eIBRS` ile ayrıcalık alanlarını yalıttı. Tarayıcı tarafında ise Chrome **Site Isolation** her web sitesini ayrı OS Process’ine ayırarak aynı adres alanındaki spekülatif okumaları imkânsız kıldı ve yüksek çözünürlüklü `performance.now()` zamanlayıcılarını COOP/COEP izolasyonu olmadan kabalaştırdı.\n\n**Ölçek ve Pratik Etki:** KPTI ve spekülatif bariyerler sistem çağrısı yoğun veritabanı ve ağ sunucularında `%5–20` performans maliyeti doğurmuş, yeni nesil CPU’larda bu yalıtım donanım içine taşınmıştır. Uygulama geliştiricileri ise kriptografide veya parola doğrulamada gizli veriye göre `if` dallanması yapmayan **Sabit Zamanlı (Constant-Time, `timingSafeEqual`)** fonksiyonlar kullanmak zorundadır.',
        en: '**Core Mechanism:** **Meltdown** exploits out-of-order speculative reads across kernel-user boundaries before a fault fires, whereas **Spectre** mistrains the branch predictor so **Transient Execution** accesses out-of-bounds secrets within a shared process (e.g. a browser tab or JIT sandbox) and leaks them via `Flush+Reload` or `Prime+Probe` cache timing.\n\n**Under the Hood Step-by-Step:** Mitigations span every layer: OS kernels introduced **KPTI (Kernel Page Table Isolation)** to unmap kernel pages in user mode; compilers added **Retpoline** and `LFENCE` barriers alongside silicon **IBRS/eIBRS** domain isolation. Browsers deployed **Site Isolation** (separate OS processes per origin) so one tab cannot speculatively read another site’s heap, and coarsened `performance.now()` timers unless Cross-Origin Isolated (COOP/COEP).\n\n**Scale & Practical Impact:** Software mitigations like KPTI imposed 5–20% syscall overhead on older silicon until newer CPUs hardened privilege boundaries in hardware. In security-sensitive code, developers must write **constant-time** comparisons (`crypto.timingSafeEqual`) that never branch or index memory based on secret bits.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok kiracılı (multi-tenant) bulut sanal makineleri, tarayıcı/WASM sandbox’ları ve kriptografik anahtar/token doğrulama katmanları (Site Isolation, COOP/COEP, Constant-Time kripto) tasarlarken uygula.',
          en: 'Apply process isolation (Site Isolation, microVMs), COOP/COEP headers, and constant-time crypto whenever running untrusted code or verifying secrets.',
        },
        avoidWhen: {
          tr: 'Tamamen tek kullanıcılı güvenilir iş yüklerinde performans için donanım izolasyonunun üzerine gereksiz aşırı bariyerler ekleme; ayrıca kendi `for` döngünle elle parola/HMAC karşılaştırması yazma (her zaman `timingSafeEqual` kullan).',
          en: 'Avoid rolling custom byte-by-byte secret comparisons (always use `timingSafeEqual`), and avoid stacking redundant barriers on single-tenant trusted compute.',
        },
      },
      tradeoffs: {
        tr: 'Güvenlik yamaları (özellikle KPTI ve spekülatif bariyerler) syscall ağırlıklı iş yüklerinde %5-20 performans bedeli getirebilir; yeni nesil CPU’lar bunu donanımda çözer.',
        en: 'Software mitigations like KPTI add syscall overhead, prompting newer silicon to isolate privilege domains in hardware.',
      },
      pitfall: {
        tr: 'Kriptografi kodlarında gizli anahtara bağlı `if` dallanması veya dizi indekslemesi yazmak, donanım cache/süre yan kanalıyla anahtarı sızdırabilir (Constant-Time kod gerekir!).',
        en: 'Branching or indexing tables on secret keys leaks bits via cache timing—production crypto must be **constant-time**.',
      },
    },
    examples: [
      {
        name: 'Chrome Site Isolation',
        category: 'Browser Security',
        usage: {
          tr: 'Banka sekmesiyle kötü niyetli reklam sekmesinin aynı Process belleğini paylaşmasını engelleyerek Spectre okumasını durdurur.',
          en: 'Isolates each origin in its own OS process so transient reads cannot touch other sites’ memory.',
        },
      },
      {
        name: 'Constant-Time Crypto (`crypto.timingSafeEqual`)',
        category: 'Cryptography',
        usage: {
          tr: 'Gizli anahtar bitine göre dallanma yapmayarak aynı sürede çalışır.',
          en: 'Avoids secret-dependent branches and memory lookups.',
        },
      },
    ],
    prerequisites: ['branch-prediction', 'memory-hierarchy'],
    crossLinks: [
      {
        targetId: 'process-thread',
        relation: { tr: 'Browser Site Isolation Spectre’a karşı sekme gruplarını ayrı Process’e alır', en: 'Site Isolation runs distinct origins in separate OS Processes against Spectre' },
      },
    ],
    keyTakeaways: [
      { tr: 'Spekülatif iptal register’ları siler ama Cache izini bırakabilir.', en: 'Speculative rollback restores registers, not always L1 cache state.' },
      { tr: 'Çözüm: Süreç izolasyonu (Site Isolation) + Sabit Zamanlı (Constant-Time) kripto.', en: 'Mitigate via process isolation and constant-time crypto.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'spec', label: { tr: 'Yanlış Tahmin (Gizli Oku)', en: 'Speculate (Read Secret)' } },
        { id: 'l1', label: { tr: 'L1 Cache’te İz Bırakır', en: 'Loads Line into L1 Cache' } },
        { id: 'time', label: { tr: 'Süre Ölç (1ns vs 80ns) -> Sır!', en: 'Time Read (1ns vs 80ns) -> Leak!' } },
      ],
      edges: [
        { id: 'sp1', from: 'spec', to: 'l1' },
        { id: 'sp2', from: 'l1', to: 'time' },
      ],
      steps: [
        {
          label: { tr: '1. Geçici İhlal', en: '1. Transient Execution' },
          description: { tr: 'CPU yetki hatasını fark edip geri sarmadan hemen önce gizli veriye göre bir adresi L1’e çeker.', en: 'Before rolling back, speculative execution loads a secret-dependent address into L1.' },
          activeNodeIds: ['spec', 'l1'],
          activeEdgeIds: ['sp1'],
        },
        {
          label: { tr: '2. Süre Farkından Çıkarım', en: '2. Timing Extraction' },
          description: { tr: 'Saldırgan hangi adresin 1 ns’de (Cache Hit) geldiğini ölçerek gizli değeri çözer.', en: 'Measuring which probe slot hits in 1 ns reveals the secret byte.' },
          activeNodeIds: ['time'],
          activeEdgeIds: ['sp2'],
        },
      ],
    },
  },
  {
    id: 'flash-attention-tiling',
    parentId: 'cuda-warps',
    pillarId: 'architecture',
    depth: 4,
    title: {
      tr: 'FlashAttention & GPU Tiling (SRAM vs HBM VRAM)',
      en: 'FlashAttention & GPU SRAM Tiling',
    },
    shortSummary: {
      tr: 'LLM’lerde dev `N×N` Attention matrisini yavaş HBM VRAM’e hiç yazmadan GPU çip içi SRAM’de bloklayarak 3x hızlandırma.',
      en: 'Eliminating massive VRAM reads/writes in Transformers by tiling Attention inside fast on-chip SRAM.',
    },
    tags: ['flashattention', 'sram', 'hbm', 'tiling', 'kernel fusion', 'llm', 'gpu'],
    intuition: {
      explanation: {
        tr: 'Büyük Dil Modellerindeki (LLM) Transformer mimarisi bir cümledeki her kelimenin diğer tüm kelimelerle ilişkisini ölçer (**Attention**). Klasik yöntemde 32.000 kelimelik bir metin için `32.000 × 32.000` boyutunda dev bir matris oluşturulur, bu devasa matris yavaş olan ana GPU belleğine (**HBM VRAM**) yazılır, sonra Softmax hesaplamak için tekrar okunur—GPU’nun hesaplama birimleri bu veri taşıma trafiğini beklerken zamanının çoğunu boşa harcar!\n\n**FlashAttention**, matematiksel sonucu tek bir virgül bile bozmadan tamamen farklı bir sırayla çalışır: dev matrisi küçük karelere (**Tiling**) böler ve her bloğu doğrudan GPU çekirdeğinin içindeki minik ama 20 kat hızlı **SRAM** önbelleğinde hesaplayıp bitirir.\n\nBöylece o dev `N×N` matris HBM VRAM belleğe hiç yazılmaz! Hem bellek kullanımı kareselden (`O(N²)`) doğrusala (`O(N)`) düşer hem de modeller 2 ila 4 kat daha hızlı eğitilip çalışır.',
        en: 'Transformer **Attention** scores how every token in a prompt relates to every other token. The naive way builds a giant `N×N` matrix (e.g. `32,000 × 32,000`), writes it out to slower main GPU **HBM VRAM**, runs Softmax, and reads it back—choking GPU cores while waiting on memory traffic.\n\n**FlashAttention** computes the exact same mathematical output without ever writing that giant matrix to VRAM! It slices `Q`, `K`, and `V` into small tiles (**Tiling**) that fit snugly inside the GPU’s tiny, 20x faster on-chip **SRAM**, fusing all Attention steps into one pass.\n\nEliminating huge VRAM roundtrips cuts memory from quadratic `O(N²)` to linear `O(N)` and speeds up LLM training and long-context prefill by 2–4x with zero approximation.',
      },
      analogy: {
        title: { tr: 'Mutfak Tezgâhında Bölüm Bölüm Doğramak', en: 'Chopping on the Counter vs Running to the Fridge' },
        story: {
          tr: '100 patatesi tek tek buzdolabına (VRAM) taşıyıp geri getirmek yerine tezgâhın (SRAM) sığdığı 10’luk blokları tek seferde doğrayıp bitirirsin.',
          en: 'Instead of walking back to the fridge (VRAM) between every ingredient step, finish one small batch completely on the cutting board (SRAM).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temel Mekanizma:** GPU’da çip içi **SRAM (Shared Memory)** `~19 TB/s` bant genişliğiyle `~100–200 KB` kapasite sunarken, harici **HBM VRAM** `~1.5–3 TB/s` hızında `40–80 GB` alan sağlar. Standart Attention `S = Q·Kᵀ`, `P = softmax(S)` ve `O = P·V` adımlarında `O(N²)` ara matrisleri sürekli HBM’e yazıp okuyarak **IO-Bound** darboğaza girer. FlashAttention tüm bu adımları tek bir birleşik (**Fused**) CUDA çekirdeğinde gerçekleştirir.\n\n**Perde Arkasında Adım Adım:** Softmax normalde tüm satırın maksimumunu ve toplamını bilmeyi gerektirir; FlashAttention bunu **Online Softmax** tekniğiyle çözer. Her SRAM bloğu işlenirken o ana kadar görülen yerel maksimum (`m_new`) ve üssel toplam (`l_new`) güncellenir ve bir önceki kısmi çıktı (`O_old`) yeni ölçek faktörüyle anında düzeltilir. Geri yayılımda (Backpropagation) da dev `P` matrisini saklamak yerine yalnızca `O(N)` boyutundaki `logsumexp` istatistiği tutulup ileri bloklar SRAM’de yeniden hesaplanır (**Activation Recomputation**).\n\n**Ölçek ve Pratik Etki:** Sonuç sayısal olarak %100 eşdeğer kalırken VRAM tüketimi `O(N²)`’den `O(N)`’e düşer ve duvar saati hızı `2–4x` artar. Bu atılım sayesinde PyTorch `F.scaled_dot_product_attention` ve vLLM altyapıları `128K–1M` token bağlam pencerelerini tek veya az sayıda GPU’ya sığdırabilmektedir.',
        en: '**Core Mechanism:** On a modern GPU, tiny on-chip **SRAM (Shared Memory)** delivers `~19 TB/s` bandwidth, whereas main **HBM VRAM** runs ~10x slower (`~1.5–3 TB/s`). Standard Attention materializes `S = Q·Kᵀ` and `P = softmax(S)` (`O(N²)`) into HBM and reads them back repeatedly. **FlashAttention** fuses matmul, scaling, causal masking, and Softmax into a single **SRAM-tiled** CUDA kernel.\n\n**Under the Hood Step-by-Step:** Because Softmax normally requires knowing the full row’s max and sum, FlashAttention uses **Online Softmax** rescaling: as each `K`/`V` tile streams into SRAM, it updates the running maximum (`m`) and exponential normalizer (`l`), rescaling the accumulated output tile on the fly. During training backward passes, instead of storing the `O(N²)` attention matrix, it saves only `O(N)` `logsumexp` stats and recomputes tiles cheaply in SRAM.\n\n**Scale & Practical Impact:** Memory drops from `O(N²)` to `O(N)` with zero approximation error and `2–4x` faster wall-clock execution—making `128K–1M` token context windows practical in PyTorch (`F.scaled_dot_product_attention`) and vLLM.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm Transformer eğitimlerinde ve özellikle uzun bağlamlı (`4K–1M` token) LLM çıkarımlarında PyTorch SDPA (`F.scaled_dot_product_attention`) veya FlashAttention-2/3 çekirdeklerini varsayılan olarak etkinleştir.',
          en: 'Enable FlashAttention (`F.scaled_dot_product_attention` / FlashAttention-2/3) by default for all Transformer training and long-context (`4K–1M` token) LLM inference.',
        },
        avoidWhen: {
          tr: 'Çok kısa dizilerde (ör. `<128` token) ya da standart dışı karmaşık özel Attention maske fonksiyonları FlashAttention çekirdekleriyle desteklenmiyorsa (eski GPU mimarileri dahil) standart SDPA geri dönüş yolunu kullan.',
          en: 'Fall back to standard math attention on tiny sequences (`<128` tokens), unsupported older GPUs, or exotic custom attention biases incompatible with fused kernels.',
        },
      },
      tradeoffs: {
        tr: 'Sayısal olarak tam eşdeğerdir; yalnızca özel CUDA/Triton kernel derlemesi ve SRAM boyutu ayarlaması gerektirir.',
        en: 'Exact mathematical equivalence (zero approximation) with dramatic memory savings; relies on fused CUDA/Triton kernels.',
      },
      pitfall: {
        tr: 'Eski PyTorch `nn.MultiheadAttention` kodunda `scaled_dot_product_attention` (SDPA) yerine manuel `Q @ K.T` yazmak uzun bağlamlarda (`16K+`) VRAM OOM çökmesine yol açar.',
        en: 'Writing naive `Q @ K.T` instead of `F.scaled_dot_product_attention` (FlashAttention) triggers immediate VRAM OOM on long contexts.',
      },
    },
    examples: [
      {
        name: 'PyTorch `F.scaled_dot_product_attention`',
        category: 'Deep Learning',
        usage: {
          tr: 'Donanım destekliyorsa otomatik FlashAttention-2/3 çekirdeğini seçer.',
          en: 'Automatically dispatches fused FlashAttention kernels on modern GPUs.',
        },
      },
      {
        name: 'vLLM / Long-Context LLMs',
        category: 'AI Infra',
        usage: {
          tr: '128K–1M token penceresine sahip modellerin belleğe sığmasını sağlar.',
          en: 'Makes 128K–1M context-window inference economically viable.',
        },
      },
    ],
    prerequisites: ['cuda-warps', 'attention-kvcache'],
    crossLinks: [
      {
        targetId: 'attention-kvcache',
        relation: { tr: 'FlashAttention uzun bağlamlı Transformer Prefill hızını katlar', en: 'FlashAttention accelerates long-context Transformer Attention' },
      },
    ],
    keyTakeaways: [
      { tr: 'GPU hız sınırı çoğu zaman matematik değil HBM VRAM bant genişliğidir.', en: 'GPU speed is frequently bottlenecked by HBM VRAM bandwidth, not FLOPS.' },
      { tr: 'FlashAttention: SRAM Tiling ile Attention belleğini `O(N²)`’den `O(N)`’e indirir.', en: 'SRAM Tiling drops Attention memory from `O(N²)` to `O(N)` with zero approximation.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Klasik Attention', en: 'Standard Attention' },
      rightTitle: { tr: 'FlashAttention (Tiled)', en: 'FlashAttention (Tiled)' },
      rows: [
        {
          aspect: { tr: 'VRAM Belleği', en: 'VRAM Memory' },
          left: { tr: 'O(N²) dev matris VRAM’e yazılır', en: 'O(N²) full matrix written to VRAM' },
          right: { tr: 'O(N) — dev matris hiç yazılmaz', en: 'O(N) — tiled inside on-chip SRAM' },
        },
        {
          aspect: { tr: 'Doğruluk', en: 'Exactness' },
          left: { tr: '%100 tam', en: 'Exact' },
          right: { tr: '%100 tam (sıfır yaklaşım)', en: '100% Exact (Online Softmax)' },
        },
      ],
    },
  },
];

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
        tr: 'Basit bir açık adreslemeli Hash tablosunda çakışmalar arttığında şanssız bir anahtar kendi ideal yuvasından on adım uzağa sürüklenirken, sonradan gelen şanslı bir anahtar hemen kendi evinin kapısına oturabilir. Bu dengesizlik bazı aramaların beklenmedik biçimde uzamasına yol açar.\n\n**Robin Hood Hashing** tam da adındaki gibi zenginden alıp fakire verir: eğer evinden çok uzaklaşmış bir anahtar, evine çok yakın duran bir başka anahtarla karşılaşırsa yerlerini değiştirirler! Herkesin evinden ortalama aynı kısa mesafede kalmasını sağlamak en kötü arama sürelerini büyük ölçüde kısaltır.\n\n**SwissTable** (Rust ve Google Abseil haritalarının motoru) buna bir de donanım kestirmesi ekler: gerçek verilere hiç dokunmadan on altı komşu yuvanın minik özet etiketlerini tek bakışta topluca tarayarak hem hızı hem bellek verimliliğini zirveye taşır.',
        en: 'Under plain open addressing, collisions can push one unlucky key ten slots away from its ideal home while a luckier key settles comfortably right at distance zero—creating unpredictable tail-latency spikes.\n\n**Robin Hood Hashing** evens the playing field by stealing from the rich and giving to the poor: when an incoming key that has traveled far from home meets an occupant sitting close to its own home, they swap spots! Equalizing travel distances sharply compresses worst-case search times.\n\n**SwissTable** (powering Rust `HashMap` and Google’s `flat_hash_map`) adds a hardware shortcut: before touching any actual keys or values, it scans sixteen tiny summary tags side-by-side in a single glance, slashing both RAM usage and lookup latency.',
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
        tr: '**64-Bit Hash Bölünmesi ve Control Byte Meta Verisi (h1/h2 Split & Metadata Groups):** **SwissTable**, 64-bit hash’i iki parçaya ayırır: üst `57` bit (`h1`) 16 yuvalık **Group** indeksini seçer, alt `7` bit (`h2`) ise anahtar belleğine dokunmadan kıyaslanan 1 baytlık **Control Byte** etiketini oluşturur (`0xxxxxxx` dolu + `h2`, `0x80` boş, `0xFE` Tombstone). Grubun 16 kontrol baytı meta veri dizisinde bitişik durur.\n\n**SIMD 16-Yönlü Tarama ve Robin Hood Erken Çıkışı (SSE2/NEON Probing & PSL Early Exit):** `get(key)` çağrısında 16 kontrol baytı tek 128-bit **SSE2/NEON** yazmacına yüklenir ve tek komutla (`_mm_cmpeq_epi8`) tümü `h2` ile karşılaştırılır; yalnızca eşleşen bit maskesindeki aday kovaların gerçek anahtar belleğine gidilir ve grupta herhangi bir `EMPTY` bayt varsa arama anında olumsuz döner. **Robin Hood Hashing** ise Probe Sequence Length (**PSL**) takip ederek `currentPSL < targetPSL` olduğunda aramayı erken sonlandırır.\n\n**Yüksek Doluluk Oranı ve Pointer Kararlılığı Takası (87.5% Load Factor & Rehash Invalidation):** Kontrol bloğu L1 önbelleğine sığdığı için SwissTable `%87.5` Load Factor’da bile düşük Cache Miss ile akar ve `std::unordered_map`’e kıyasla ~%50 RAM tasarrufu sağlar. Ancak düz dizi rehash’te taşındığı için dışarıdan eleman adresi tutulacaksa `node_hash_map` veya Chaining gerekir.',
        en: '**h1/h2 Hash Splitting & 16-Byte Control Metadata:** **SwissTable** splits a 64-bit hash into two fields: the upper `57` bits (`h1`) pick a 16-slot **Group**, while the lower `7` bits (`h2`) serve as a 1-byte **Control Byte** tag (`0xxxxxxx` occupied + `h2`, `0x80` empty, `0xFE` tombstone). All 16 control bytes of a group sit contiguously in metadata memory.\n\n**16-Way SIMD Probing & Robin Hood PSL Early Exit:** On `get(key)`, SwissTable loads 16 control bytes into a single 128-bit **SSE2/NEON** register and compares all 16 against `h2` in one instruction (`_mm_cmpeq_epi8`). Only matching candidate slots ever touch key/value memory, and any `EMPTY` byte terminates misses immediately. Similarly, **Robin Hood Hashing** tracks Probe Sequence Length (**PSL**) to exit misses early once `currentPSL < targetPSL`.\n\n**87.5% Load Factor Efficiency vs. Pointer Stability:** Keeping metadata dense in L1 cache sustains high throughput up to `87.5%` load factor, cutting ~50% memory overhead compared to `std::unordered_map`. Because resizing relocates the flat buffer, external code needing stable slot pointers must use `node_hash_map` or Separate Chaining.',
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
        tr: 'Standart bir Önek Ağacında uzun bir web adresini veya dosya yolunu harf harf saklamaya kalktığında, hiçbir yol ayrımı olmayan düz bir parça için bile onlarca ayrı düğüm ve bağlantı oluşturursun. Bu gereksiz zincir hem belleği şişirir hem de bilgisayarı zıplayıp durmaya zorlar.\n\n**Radix Tree (veya Patricia Trie)** çok pratik bir kısaltma uygular: eğer bir yol boyunca başka bir kelimeye ayrılan bir kavşak yoksa, tüm o tek çocuklu harf dizisini tek bir uzun kenarda birleştirir! Yol yalnızca gerçekten farklı kelimelere veya rotalara bölündüğü kavşaklarda dallanır.\n\nTıpkı duraksız ekspres şerit gibi onlarca karakteri tek hamlede geçmeni sağlayan bu sıkıştırma, bellek kullanımını büyük ölçüde azaltır ve web yönlendiricilerinden ağ omurgalarına kadar her yerde milisaniye altı eşleme sağlar.',
        en: 'Storing a long URL or file path in a character-by-character Trie allocates dozens of separate nodes just to walk down one straight path with zero forks. That bloated chain wastes memory and forces the processor to chase scattered pointers.\n\nA **Radix Tree (Patricia Trie)** applies a simple compression rule: whenever a chain of characters has no branching forks, merge the entire straight segment into one compact edge string! Nodes appear only at true junctions where keys actually diverge.\n\nLike switching from a local train stopping at every milepost to a non-stop express track, Radix compression slashes memory overhead and lets web routers and network tables match paths in fractions of a millisecond.',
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
        tr: '**Yol Sıkıştırması ve Anahtar Sayısına Bağlı Düğüm Sınırı (Path Compression & 2N Bound):** Radix Tree, kenarların tek karakter yerine değişken uzunluklu bayt/bit dizileri taşıdığı sıkıştırılmış bir Trie’dır; terminal olmayan her iç düğümün en az iki çocuğu bulunur. Böylece toplam düğüm sayısı toplam karakter uzunluğuna değil, yalnızca saklanan anahtar sayısına (`<= 2N`) orantılı kalır.\n\n**Kenar Bölme ve Adaptive Radix Tree (Edge Split & ART Node4/16/48/256):** Ekleme sırasında kenar metniyle **Longest Common Prefix** karşılaştırılır; yol ortasında ayrım oluşursa mevcut kenar ikiye bölünür (**Edge Split**) ve yeni kardeş dal eklenir. DuckDB ve HyPer gibi bellek içi analitik motorlardaki **Adaptive Radix Tree (ART)** ise fanout büyüdükçe düğümleri dinamik olarak `Node4`, SIMD ile taranan `Node16`, `Node48` ve `Node256` biçimleri arasında ölçekler.\n\n**Sıfır Tahsisli Yönlendiriciler ve Çekirdek İndeksleri (HTTP Routers, XArray & CIDR):** Go `Gin`/`Chi` ve Node.js `Fastify` HTTP yönlendiricileri URL rotalarını sıfır heap tahsisiyle (Zero-Allocation) Radix Tree üzerinde eşler. Linux çekirdeği Page Cache indekslemesinde (`XArray`) ve IP/BGP omurga yönlendiricilerinde (CIDR Longest Prefix Match) aynı sıkıştırılmış ağaç mimarisi kullanılır.',
        en: '**Path Compression & the <= 2N Node Bound:** A Radix Tree is a path-compressed Trie whose edges hold variable-length byte or bit slices, enforcing that every non-terminal internal node has at least two children. Total node count therefore scales strictly with stored key count (`<= 2N`) rather than total character length.\n\n**Edge Splitting & Adaptive Radix Tree (ART) Layouts:** Inserts compute the **Longest Common Prefix** along each edge and perform an **Edge Split** whenever a key diverges mid-edge. In-memory analytical engines like HyPer and DuckDB extend this with the **Adaptive Radix Tree (ART)**, dynamically resizing physical nodes across `Node4`, SIMD-probed `Node16`, `Node48`, and `Node256` as fanout grows.\n\n**Zero-Allocation Routers, Kernel XArray & IP CIDR:** HTTP routers (Go `Gin`/`Chi`, Node `Fastify`) match URL parameters with zero heap allocations via Radix Trees, while Linux’s `XArray` indexes kernel page-cache entries and IP/BGP routers execute CIDR Longest Prefix Match over binary Patricia Tries.',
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
        tr: 'Dinamik Programlama ilk bakışta yüzlerce apayrı bulmaca gibi görünse de gerçek dünyadaki uygulamaların büyük çoğunluğu iki temel karar kalıbının türevidir. Bu iki kalıbı tanıdığında karmaşık optimizasyon ve karşılaştırma sorunlarını çok daha rahat kurgularsın.\n\nİlk kalıp **0/1 Knapsack (Al ya da Alma)** kalıbıdır: elinde sabit bir kapasite veya bütçe sınırı vardır ve her öğe için "bunu seçersem toplam değerim ne kadar artar, atlarsam ne olur?" ikilemini çözersin. İkinci kalıp ise **Edit Distance / LCS (İki Diziyi Hizala)** kalıbıdır: iki metni veya dosya sürümünü yan yana koyup birini diğerine dönüştürmek için gereken en az ekleme, silme veya değiştirme adımını bulursun.\n\nBu iki temel kalıp yalnızca algoritma yarışmalarında değil; sunucu kaynak paketlemeden yazım denetleyicilere ve her gün kullandığımız `git diff` komutuna kadar pek çok aracın içinde çalışır.',
        en: 'Dynamic Programming can look like hundreds of unrelated puzzles until you recognize that most practical applications descend from two core decision patterns.\n\nThe first is **0/1 Knapsack (Take or Skip)**: given a fixed weight or budget cap, decide for each candidate whether including it raises total value more than skipping it. The second is **Edit Distance / LCS (Sequence Alignment)**: compare two strings or file versions side-by-side and find the fewest insertions, deletions, or replacements that transform one into the other.\n\nFar from theoretical exercises, these two patterns quietly drive cloud workload packing, spellcheck suggestions, DNA alignment, and every `git diff` you run.',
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
        tr: '**0/1 Knapsack Geçişi ve 1D Geriye Döngü Kuralı (Backwards Loop Invariant):** Standart geçiş `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])` biçimindedir. Tek boyutlu `O(W)` diziye sıkıştırılırken aynı eşyayı birden fazla kez seçmemek için kapasite döngüsü **mutlaka geriye doğru (`W -> wt[i]`)** dönmelidir; ileri döngü (`0 -> W`) sınırsız öğe seçilebilen **Unbounded Knapsack**’i çözer.\n\n**Levenshtein Mesafesi, LCS ve Myers Diff Algoritması (Edit Graph & O((N+M)·D)):** **Edit Distance** ve **LCS** `(i, j)` öneklerini kıyaslar: karakterler eşleşirse maliyet artmadan `dp[i-1][j-1]` alınır; uyuşmazlıkta Ekleme, Silme veya Değiştirme geçişlerinin minimumuna `+1` eklenir. Klasik tablo `O(N·M)` sürerken, `git diff` motoru olan **Myers Diff** düzenleme grafiğinde minimum fark `D` diyagonallerini arayarak çoğu kod değişikliğinde `O((N + M)·D)` sürede biter.\n\n**Sözde-Polinom Sınırı ve Yuvarlanan Satır Belleği (Pseudo-Polynomial O(n·W) & Rolling Rows):** Knapsack karmaşıklığı girdi bit sayısına değil `W` değerine bağlı olduğundan **Pseudo-Polynomial** `O(n·W)` zamanlıdır; `W = 10⁹` düzeyinde DP tablosu RAM’i taşır ve **Branch & Bound** veya yaklaşık yöntemlere geçilir. Edit Distance’ta ise yalnızca son iki satır tutularak bellek `O(min(N, M))`’ye düşürülür.',
        en: '**0/1 Knapsack Transitions & the Backwards 1D Loop:** State transitions follow `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])`. Compressing to a 1D `O(W)` array requires iterating capacity **backwards (`W` down to `wt[i]`)** so an item isn’t reused; iterating forward (`0 -> W`) solves **Unbounded Knapsack**.\n\n**Levenshtein Alignment, LCS & Myers Diff:** **Edit Distance** and **LCS** align `(i, j)` prefixes: matching tokens advance free from `dp[i-1][j-1]`, while mismatches take `1 + min(insert, delete, replace)`. Classic DP costs `O(N·M)`, whereas `git diff`’s **Myers Diff Algorithm** explores edit-graph diagonals by edit count `D`, achieving `O((N + M)·D)` when files mostly match.\n\n**Pseudo-Polynomial Scaling & Rolling-Row Compression:** Knapsack runs in **pseudo-polynomial** `O(n·W)` time: when capacity `W` reaches `10⁹`, DP tables blow RAM and yield to Branch & Bound or approximation schemes (and Fractional Knapsack uses `O(n log n)` Greedy). Edit Distance trims space from `O(N·M)` to `O(min(N, M))` via rolling rows.',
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
        tr: 'Çok çekirdekli bir program yazarken birinci çekirdek sadece kendi sayacını, ikinci çekirdek de sadece kendi sayacını güncelliyorsa ortada hiçbir ortak değişken ve kilit yoktur; bu iki işin birbirine hiç karışmadan tam paralel hızda koşmasını beklersin. Yine de test ettiğinde programın tek çekirdekten bile yavaş çalışabildiğini görebilirsin.\n\nBu görünmez frenin adı **False Sharing (Sahte Paylaşım)**dır. İşlemci önbellekleri veriyi tek tek değişkenler halinde değil, yan yana duran birkaç değişkeni aynı anda kapsayan küçük ortak bloklar halinde sahiplenir. İki çekirdeğin kendi ayrı sayaçları bellekte bitişik durduğu için aynı bloğun içine düşer; birinci çekirdek kendi sayacını yazdığı an donanım tüm bloğu "değişti" sayıp ikinci çekirdeğin elindeki kopyayı geçersiz kılar!\n\nSonuçta iki çekirdek gerçekte aynı veriye dokunmasa bile aynı ortak önbellek bloğunu birbirinden ping-pong gibi çalar. İki değişkenin arasına yeterli boşluk (**Padding**) koyarak her birini kendi bloğuna ayırdığında paralel hızlanma anında geri gelir.',
        en: 'Suppose Core 1 only increments its own counter while Core 2 only increments a second counter. There is no shared variable and no mutex lock—yet benchmarking can reveal your multithreaded loop running slower than a single core.\n\nThe hidden culprit is **False Sharing**. CPU caches track ownership per fixed contiguous block rather than per individual variable. Because the two independent counters sit side-by-side in memory inside the exact same cache block, every write by Core 1 forces hardware to mark the whole block dirty and invalidate Core 2’s copy—causing continuous cross-core stalls!\n\nEven though the threads never touch the same variable, they ping-pong ownership of that single shared block. Adding deliberate **Cache-Line Padding** between hot fields separates them into private blocks so cores scale cleanly.',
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
        tr: '**MESI Tutarlılığı ve Read-For-Ownership Trafiği (MESI Protocol & RFO Stalls):** Çok çekirdekli işlemcilerde **MESI** (Modified, Exclusive, Shared, Invalid) protokolü L1/L2 önbelleklerini **64-byte Cache Line** biriminde tutarlı tutar. Bir çekirdek satırdaki tek bir alana yazmak istediğinde diğer çekirdeklerdeki kopyaları `Invalid` durumuna düşüren bir **Read-For-Ownership (RFO)** isteği yayınlar.\n\n**Lock-Free Kuyruklarda Hizalama ve 128-Byte Prefetch Koruması (CachePadded & Spatial Prefetch):** İki thread bitişik `AtomicU64` sayaçlarına veya bir Lock-Free Ring Buffer’ın yan yana duran `head`/`tail` imleçlerine yazdığında her güncelleme ~40–100+ saat döngülük çekirdekler arası önbellek aktarımına yol açar. C++ `alignas(64)`, Rust `#[repr(align(64))]` veya `crossbeam::CachePadded` alanları ayırır; **LMAX Disruptor** gibi ultra düşük gecikmeli motorlar ise komşu satırı çeken donanım **Spatial Prefetcher**’ını aşmak için `128-byte` hizalama uygular.\n\n**Ölçeklenme Kazancı ve `perf c2c` Profilleme (Multicore Scaling & Diagnostics):** False Sharing’in temizlenmesi iş çalma kuyruklarında (Tokio, Rayon) ve paralel sayaçlarda 4–15x ölçeklenme artışı getirir. Üretimde bu görünmez çekirdek çekişmelerini yakalamanın standart aracı Linux `perf c2c` (Cache-to-Cache) profilleyicisidir; salt-okunur alanlara ise tam tersine padding konmaz.',
        en: '**MESI Coherency & Read-For-Ownership (RFO) Bounces:** Multicore **MESI** (Modified, Exclusive, Shared, Invalid) protocols enforce L1/L2 coherency at **64-byte Cache Line** granularity. Before mutating a single field, a core must acquire exclusive `Modified` ownership via an **RFO** broadcast that flips all peer copies of that 64-byte line to `Invalid`.\n\n**Aligning Lock-Free Cursors & 128-Byte Prefetch Guards:** When threads hammer adjacent `AtomicU64` counters or adjacent `head`/`tail` cursors of a lock-free ring buffer, every write triggers a ~40–100+ cycle coherency bounce. Aligning writable per-thread fields with `alignas(64)` (C++), `#[repr(align(64))]` (Rust), or `CachePadded<T>` isolates ownership—and engines like **LMAX Disruptor** pad to `128 bytes` to defeat adjacent-line hardware prefetchers.\n\n**4–15x Scaling Gains & `perf c2c` Diagnostics:** Removing False Sharing turns flat multicore scaling into 4–15x gains on work-stealing queues (Tokio, Rayon) and counters. Engineers pinpoint hidden cache-line ping-pong using Linux `perf c2c`, while keeping read-only shared fields tightly packed.',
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
        tr: 'Modern işlemcilerin bir yetki kontrolünün sonucunu beklemeden hız kazanmak için tahminen ileri koştuğunu ve yetki yoksa geçici işlemleri iptal edip geri sardığını biliyoruz. Dışarıdan bakıldığında sanki o yasak yola hiç girilmemiş gibi görünür.\n\n2018’de keşfedilen **Spectre** ve **Meltdown** açıkları sarsıcı bir gerçeği ortaya çıkardı: işlemci hesap sonuçlarını temizlese de **hızlı önbellekte bıraktığı izi silmiyordu!** Eğer geçici tahmin anında gizli bir veriye bağlı olarak belli bir bellek rafı önbelleğe çekildiyse, saldırgan sonradan hangi rafın hızlı açıldığını süre ölçerek anlayabiliyor ve gizli bilgiyi harf harf okuyabiliyordu.\n\nDoğrudan çıktılardan değil; süre, önbellek sıcaklığı veya güç tüketimi gibi dolaylı fiziksel ipuçlarından sır sızdırmaya **Yan Kanal Saldırısı (Side-Channel Attack)** denir ve çip, işletim sistemi ve tarayıcı güvenliğini kökten değiştirmiştir.',
        en: 'Modern CPUs race ahead of permission checks using speculative execution; if access is denied, the core rolls back temporary results so it looks as if the forbidden path never ran.\n\nThe 2018 **Spectre** and **Meltdown** disclosures uncovered a startling blind spot: rolling back cleanly wiped computed answers, **but left footprints behind in the fast CPU cache!** If temporary execution touched a cache slot chosen by a secret byte, an attacker could later time reads across candidate slots—spotting which one responded fast—and reconstruct the secret bit by bit.\n\nStealing secrets not from direct outputs, but from indirect physical traces like timing or cache warmth, is a **Side-Channel Attack**, and it forced sweeping redesigns across processors, operating systems, and browsers.',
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
        tr: '**Transient Execution ve Önbellek Zamanlama Saldırıları (Meltdown/Spectre & Flush+Reload):** **Meltdown**, yetki hatası (Page Fault) işlenmeden önce çekirdek (Kernel) adreslerinin spekülatif olarak okunup L1 Cache’e yan etki bırakmasını sömürür; **Spectre** ise dal tahmincisini eğiterek aynı süreç içindeki (ör. JIT sandbox) sınır dışı gizli belleği **Transient Execution** ile okutup `Flush+Reload` veya `Prime+Probe` zamanlama farkıyla (`1 ns` vs `80 ns`) sızdırır.\n\n**Çok Katmanlı Savunmalar: KPTI, Retpoline ve Site Isolation (OS, Compiler & Browser Mitigations):** İşletim sistemleri **KPTI (Kernel Page Table Isolation)** ile kullanıcı modunda çekirdek sayfalarını haritadan çıkardı; derleyiciler dolaylı dallanmalara **Retpoline** / `LFENCE` bariyerleri koydu ve donanımlar `IBRS`/`eIBRS` izolasyonu ekledi. Tarayıcılar ise **Site Isolation** ile her kökeni (Origin) ayrı OS Process’ine ayırıp COOP/COEP olmadan `performance.now()` çözünürlüğünü düşürdü.\n\n**Performans Maliyeti ve Sabit Zamanlı Kriptografi (Syscall Overhead & Constant-Time Crypto):** KPTI ve spekülatif bariyerler eski donanımlarda sistem çağrısı yoğun yüklerde `%5–20` yavaşlamaya yol açarken yeni nesil silikon korumaları donanıma aldı. Kriptografi ve token doğrulamasında gizli bitlere bağlı `if` dallanması veya tablo indekslemesi yasaktır; mutlaka `crypto.timingSafeEqual` gibi **Constant-Time** fonksiyonlar kullanılmalıdır.',
        en: '**Transient Execution & Cache-Timing Vectors (Meltdown/Spectre):** **Meltdown** exploits out-of-order speculative reads across kernel-user privilege boundaries before a page fault fires, while **Spectre** mistrains branch predictors so **Transient Execution** reads out-of-bounds secrets inside a shared process (e.g., JIT sandboxes) and leaks them via `Flush+Reload` or `Prime+Probe` timing (`1 ns` hit vs `80 ns` miss).\n\n**Layered Mitigations: KPTI, Retpoline & Browser Site Isolation:** OS kernels deployed **KPTI (Kernel Page Table Isolation)** to unmap kernel memory in user space; compilers inserted **Retpoline** and `LFENCE` barriers alongside hardware **IBRS/eIBRS** domain isolation. Browsers rolled out **Site Isolation** (separate OS processes per origin) and coarsened `performance.now()` timers without COOP/COEP isolation.\n\n**Mitigation Overhead & Constant-Time Cryptography:** Software barriers like KPTI imposed 5–20% syscall overhead on older CPUs until newer silicon hardened privilege boundaries in hardware. Security-critical code must use **constant-time** primitives (`crypto.timingSafeEqual`) that never branch or index lookup tables on secret bits.',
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
        tr: 'Büyük Dil Modellerinde Transformer mimarisi, bir metindeki her kelimenin diğer tüm kelimelerle ilişkisini puanlar (**Attention**). Klasik yöntemde uzun bir metin için dev bir ilişki tablosu oluşturulur, bu tablo önce ana GPU belleğine yazılır, ardından normalleştirme için tekrar okunur—GPU’nun hesaplama birimleri bu devasa taşıma trafiğini beklerken vaktinin çoğunu boşa harcar.\n\n**FlashAttention**, sonucu tek bir virgülden bile saptırmadan hesaplama sırasını değiştirir: dev tabloyu küçük karelere (**Tiling**) böler ve her bloğu doğrudan GPU çekirdeğinin içindeki minik ama olağanüstü hızlı yerel bellekte baştan sona hesaplayıp bitirir.\n\nBöylece o devasa ara tablo ana GPU belleğine hiç yazılmaz! Hem bellek ihtiyacı karesel büyümeden kurtulup doğrusala iner hem de uzun metinli yapay zeka modelleri birkaç kat daha hızlı çalışır.',
        en: 'In Large Language Models, Transformer **Attention** scores how every token in a sequence relates to every other token. The conventional approach materializes a massive all-to-all score grid, writes it out to main GPU memory, and reads it back repeatedly for normalization—leaving powerful compute cores starved while waiting on memory traffic.\n\n**FlashAttention** produces the exact same mathematical output by changing the execution order: it slices inputs into small tiles (**Tiling**) that fit snugly inside the GPU’s tiny, ultra-fast on-chip memory and completes every Attention step on each tile in one pass.\n\nBecause the giant intermediate score grid never touches main GPU memory, memory usage collapses from quadratic to linear growth and long-context AI training and inference speed up dramatically with zero approximation.',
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
        tr: '**SRAM vs. HBM Bant Genişliği ve Kernel Fusion (On-Chip SRAM vs. HBM Bottleneck):** GPU’da çip içi **SRAM (Shared Memory)** `~100–200 KB` kapasitede `~19 TB/s` hız sunarken, ana **HBM VRAM** `40–80 GB` alanda `~1.5–3 TB/s` bant genişliğine sahiptir. Standart Attention `S = Q·Kᵀ`, `P = softmax(S)` ve `O = P·V` ara matrislerini (`O(N²)`) sürekli HBM’e yazıp okuyarak **IO-Bound** darboğaza girer; **FlashAttention** tüm bu adımları tek bir birleşik (**Fused**) CUDA çekirdeğinde SRAM içinde eritir.\n\n**Online Softmax ve Geri Yayılım Yeniden Hesabı (Online Softmax & Activation Recomputation):** Softmax normalde tüm satırın maksimumunu ve toplamını gerektirdiğinden FlashAttention blok akışında **Online Softmax** kullanır: her `K`/`V` bloğu SRAM’e geldiğinde yerel maksimum (`m`) ve üssel toplam (`l`) güncellenip bir önceki kısmi çıktı (`O`) anında yeniden ölçeklenir. Eğitimde Backpropagation sırasında ise `O(N²)` `P` matrisi saklanmaz; yalnızca `O(N)` `logsumexp` istatistiği tutulup ileri bloklar SRAM’de ucuza yeniden hesaplanır.\n\n**Doğrusal Bellek ve Uzun Bağlam Ölçeği (O(N) Memory & 128K–1M Contexts):** Sayısal olarak %100 eşdeğer sonuç korunurken VRAM tüketimi `O(N²)`’den `O(N)`’e düşer ve duvar saati hızı `2–4x` artar. PyTorch `F.scaled_dot_product_attention` (SDPA) ve vLLM altyapıları bu sayede `128K–1M` token bağlam pencerelerini tek veya az sayıda GPU’da çalıştırabilmektedir.',
        en: '**On-Chip SRAM vs. HBM Bandwidth & Kernel Fusion:** On modern GPUs, tiny on-chip **SRAM (Shared Memory)** delivers `~19 TB/s` bandwidth, roughly 10x faster than main **HBM VRAM** (`~1.5–3 TB/s`). Standard Attention is **IO-Bound**, writing and re-reading `O(N²)` intermediates (`S = Q·Kᵀ`, `P = softmax(S)`) across HBM; **FlashAttention** fuses matmul, masking, Softmax, and `P·V` inside one **SRAM-tiled** CUDA kernel.\n\n**Online Softmax Rescaling & Backward Recomputation:** Because Softmax normally requires a full row’s maximum and denominator, FlashAttention applies **Online Softmax**: as each `K`/`V` tile streams into SRAM, it updates the running max (`m`) and exponential normalizer (`l`), rescaling the partial output tile on the fly. During training backward passes, instead of storing `O(N²)` attention weights, it saves only `O(N)` `logsumexp` stats and recomputes tiles cheaply in SRAM.\n\n**Linear O(N) Memory & Long-Context Inference:** Memory drops from `O(N²)` to `O(N)` with zero approximation error and `2–4x` faster wall-clock speed, enabling `128K–1M` token context windows in PyTorch (`F.scaled_dot_product_attention`) and vLLM.',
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

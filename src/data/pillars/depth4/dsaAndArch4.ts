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
        tr: 'Normal Linear Probing’de bir anahtar evinden 10 adım uzağa sürüklenirken başka bir anahtar tam evinin 0 adım yakınında oturabilir. **Robin Hood Hashing** adaleti sağlar: "Ben kendi yuvamdan senden daha uzağım, yerini bana ver!" diyerek tüm anahtarların ortalama sapmasını dengeler. **SwissTable** ise her 16 kovanın 7-bit parmak izini yan yana koyup tek bir SIMD komutuyla 16 kovayı aynı anda tarar!',
        en: 'In plain Linear Probing, one unlucky key can sit 10 slots from home while another sits right at slot 0. **Robin Hood Hashing** equalizes probe distances ("steal from the rich near home, give to the poor far away"). **SwissTable** (Rust `HashMap` & Google Abseil) packs 16 compact 7-bit hashes together so one **SIMD** instruction checks 16 buckets at once!',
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
        tr: 'SwissTable %87.5 Load Factor’da bile çok az cache miss ile çalışır çünkü tam anahtar/değerlere dokunmadan önce 16 baytlık Control Byte grubunu L1 Cache’te tarar; aranan anahtar yoksa çoğu zaman tek bir kontrol bloğu okumasıyla `O(1)` sürede "Yok" döner.',
        en: 'SwissTable operates efficiently up to ~87.5% load factor by scanning a 16-byte metadata control group via SSE2/NEON SIMD before touching actual key/value memory.',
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
        tr: 'Klasik Trie’da `/api/v1/customers` yolunu saklamak için `a -> p -> i -> / -> v -> ...` diye 18 ayrı düğüm açarsan bellek israfı olur! **Radix Tree**, arada dallanma yoksa tüm o zinciri tek düğüme sıkıştırır: `"/api/v1/" -> "customers"` veya `"orders"`. Hem çok az RAM harcar hem tek adımda atlar!',
        en: 'Storing `/api/v1/customers` in a plain Trie creates 18 single-child nodes (`a -> p -> i -> ...`). A **Radix Tree** merges non-branching chains into single string edges (`"/api/v1/"` -> `"customers"` | `"orders"`), slashing memory and traversal hops!',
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
        tr: 'Web router’ları (Gin, Chi, Fastify `find-my-way`), Linux kernel page-cache (`XArray` / Radix) ve bellek içi veritabanları (**Adaptive Radix Tree — ART**, DuckDB/HyPer) düğüm boyutlarını 4/16/48/256 çocuk tipine göre dinamik ölçekleyerek B-Tree’den hızlı aramalar sunar.',
        en: 'Powers HTTP routers (`find-my-way`, Gin), Linux kernel `XArray`, and **Adaptive Radix Trees (ART)** in analytical engines by sizing node arrays dynamically (Node4/16/48/256).',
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
        tr: 'Dinamik Programlama sorularının yarısı aslında iki temel kalıbın kılık değiştirmiş halidir: 1) **0/1 Knapsack (Al ya da Alma):** Sırt çantana en değerli eşyaları ağırlık sınırını aşmadan nasıl seçersin? 2) **Edit Distance / LCS (İki Diziyi Hizala):** `"kedi"` kelimesini `"kediye"` veya eski bir kodu yeni koda dönüştürmek için en az kaç ekleme/silme gerekir?',
        en: 'Half of all Dynamic Programming problems disguise two core templates: 1) **0/1 Knapsack (Take or Skip):** pick items for maximum value within a capacity limit. 2) **Edit Distance / LCS (Align Two Sequences):** find the minimum edits turning one string or file into another (`git diff`).',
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
        tr: '**0/1 Knapsack** `dp[w] = max(dp[w], val + dp[w - weight])` ile tek boyutlu dizide **tersten** döngü kurularak `O(W)` bellekte çözülür. **Levenshtein / LCS** ise `O(N·M)` tablo (veya Myers Diff ile sadece fark kadar `O((N+M)·D)`) harcar.',
        en: '**0/1 Knapsack** compresses to 1D `O(W)` space by iterating capacity **backwards** (`dp[w] = max(dp[w], val + dp[w - weight])`). **Myers Diff** improves `O(N·M)` LCS to `O((N+M)·D)` proportional to edit distance `D`.',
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
        tr: 'Çekirdek 1 `sayac[0]`’ı, Çekirdek 2 ise `sayac[1]`’i artırıyor—ikisi de tamamen farklı değişkenlere dokunuyor değil mi? **Yanlış!** İkisi yan yana olduğu için **aynı 64-byte Cache Line** içindedirler! Çekirdek 1 `sayac[0]`’ı değiştirdiği an donanım tüm 64 baytı "Kirli!" işaretleyip Çekirdek 2’nin önbelleğini siler. Çekirdekler veri değil ama aynı cache satırını ping-pong gibi birbirinden çalar!',
        en: 'Core 1 increments `counter[0]` while Core 2 increments `counter[1]`. No shared variable, no locks—yet they share the **same 64-byte Cache Line**! Whenever Core 1 writes `[0]`, cache coherency invalidates the whole 64-byte line on Core 2, forcing constant cross-core stalls!',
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
        tr: 'MESI önbellek tutarlılığı (Cache Coherency) protokolü tek bayt değil **64-byte satır** bazında çalışır. Çekirdek başına sayaç veya Lock-free Ring Buffer (LMAX Disruptor) `head`/`tail` pointer’larını `alignas(64)` / `#[repr(align(64))]` ile ayırmak performansı 4-15x artırabilir.',
        en: 'MESI cache coherency invalidates whole **64-byte lines**. Padding per-core counters or ring-buffer `head`/`tail` cursors with `alignas(64)` / `#[repr(align(64))]` eliminates coherency ping-pong.',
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
        tr: 'CPU’nun `if (yetkiVarMi)` kontrolünü beklemeden tahminle ileri koştuğunu öğrendik. Yetki yoksa CPU sonucu iptal edip "hiç olmamış gibi" yapar—**ama bir iz hariç: L1 Cache!** Eğer tahmin sırasında gizli bir adresi Cache’e yüklediyse, saldırgan başka bir veriye erişim süresini (1 ns vs 80 ns) ölçerek o gizli biti tahmin edebilir! İşte bu **Yan Kanal (Side-Channel)** saldırısıdır.',
        en: 'When a speculative `if (authorized)` check fails, the CPU rolls back registers cleanly—**except L1 Cache state!** If the transient execution fetched a secret-dependent address into L1 Cache, an attacker timing memory reads (1 ns hit vs 80 ns miss) can infer the secret bit!',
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
        tr: 'Donanım/OS savunmaları: KPTI (Kernel Page Table Isolation — Meltdown çözümü), `Retpoline` / IBRS (Spectre v2), Web tarayıcılarında **Site Isolation** (her origin ayrı OS Process) ve `SharedArrayBuffer` için sıkı COOP/COEP başlıklarıyla yüksek çözünürlüklü zamanlayıcıların kısıtlanması.',
        en: 'Mitigations include KPTI (isolating kernel pages from user space), Retpoline/IBRS, Chrome **Site Isolation** (separate OS process per site), and coarsening `performance.now()` timers unless Cross-Origin Isolated.',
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
        tr: 'Standart Transformer Attention’da 32.000 kelimelik dev bir matrisi oluşturup yavaş HBM VRAM belleğe yazıp tekrar okumak GPU zamanının çoğunu çalar! **FlashAttention**, matematiksel olarak birebir aynı sonucu üretir ama matrisi küçük karelere (**Tiling**) bölüp doğrudan GPU çekirdeğinin içindeki minik ama 20 kat hızlı **SRAM**’de hesaplar—böylece VRAM’e hiç kocaman matris yazılmaz!',
        en: 'Standard Attention builds a giant `N×N` matrix, writes it out to HBM VRAM, runs Softmax, and reads it back—choking on memory bandwidth! **FlashAttention** computes the exact same math in small blocks (**Tiling**) inside tiny, ultra-fast on-chip **SRAM**, never materializing the huge matrix in VRAM!',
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
        tr: 'Online Softmax istatistikleri (`max` ve `sum` yeniden ölçekleme) sayesinde büyük bloklar birleştirilebilir. Sonuç: **O(N²) yerine O(N) VRAM bellek** kullanımı ve sıfır doğruluk kaybı ile 2–4x eğitim/prefill hız artışı!',
        en: 'Uses Online Softmax rescaling across SRAM tiles to achieve exact results with **O(N) VRAM memory** instead of `O(N²)` and 2–4x faster wall-clock execution.',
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

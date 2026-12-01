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
        tr: 'Basit bir açık adreslemeli Hash tablosunda çakışmalar arttığında şanssız bir anahtar kendi ideal yuvasından on adım uzağa sürüklenirken, sonradan gelen şanslı bir anahtar hemen kendi evinin kapısına oturabilir. Bu dengesizlik, tablodaki aramaların çoğunluğu hızlı olsa bile en kötü durum bekleme sürelerinin beklenmedik biçimde uzamasına yol açar.\n\n**Robin Hood Hashing** tam da adındaki gibi zenginden alıp fakire verir: eğer evinden çok uzaklaşmış bir anahtar, evine çok yakın duran bir başka anahtarla karşılaşırsa yerlerini değiştirirler! Herkesin evinden ortalama aynı kısa mesafede kalmasını sağlamak, en şanssız aramaların bile uzun kuyruklara dönüşmesini büyük ölçüde önler.\n\n**SwissTable** (Rust ve Google Abseil haritalarının motoru) buna bir de donanım kestirmesi ekler: gerçek anahtar ve değer verilerine hiç dokunmadan on altı komşu yuvanın minik özet etiketlerini tek bakışta topluca tarar. Bu iki fikir birleşerek modern sistem dillerinin standart harita yapılarını hem çok daha hızlı hem de bellek açısından yarı yarıya tasarruflu hale getirir.',
        en: 'Under plain open addressing, collisions can push one unlucky key ten slots away from its ideal home while a luckier key settles comfortably right at distance zero. That uneven spread causes annoying tail-latency spikes whenever the hash table fills up and collisions pile on.\n\n**Robin Hood Hashing** evens the playing field by stealing from the rich and giving to the poor: when an incoming key that has already traveled far from home meets an occupant sitting comfortably close to its own home, they swap spots! Equalizing travel distances across entries sharply compresses worst-case lookup chains.\n\n**SwissTable** (powering Rust’s standard `HashMap` and Google’s `flat_hash_map`) adds a hardware shortcut: before touching any actual keys or values in memory, it inspects sixteen tiny summary tags side-by-side in a single glance. Together, these two ideas cut wasted RAM roughly in half while keeping lookups fast even when tables are nearly full.',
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
        tr: '**SwissTable**, ürettiği 64-bit hash değerini iki işlevsel parçaya böler: üst `57` bit (`h1`), her biri 16 yuva içeren kontrol gruplarından (**Group**) hangisine gidileceğini seçerken; alt `7` bit (`h2`), asıl anahtar-değer belleğine hiç dokunmadan karşılaştırılan 1 baytlık **Control Byte** (kontrol etiketi) özetini oluşturur. Bu kontrol baytı üst bitiyle yuvanın dolu (`0xxxxxxx` + 7-bit `h2`), boş (`0x80` = `EMPTY`) veya silinmiş (**Tombstone**, `0xFE` = `DELETED`, arama zincirini koparmamak için bırakılan iz) olduğunu tek baytta kodlar ve bir grubun 16 kontrol baytı ayrı bir meta veri dizisinde yan yana dizilir.\n\n`get(key)` çağrısında SwissTable, seçilen grubun 16 kontrol baytını tek bir 128-bit **SSE2** (x86 vektör birimi) veya **NEON** (ARM vektör birimi) yazmacına yükler ve tek bir SIMD komutuyla (`_mm_cmpeq_epi8`) on altısını birden `h2` etiketiyle paralel kıyaslar. Ortaya çıkan 16-bit eşleşme maskesinde yalnızca `1` olan aday yuvaların gerçek anahtar belleğine gidilir; grupta herhangi bir `EMPTY` bayt görünürse aranan anahtarın tabloda olmadığı kesinleşip arama anında sonlanır. **Robin Hood Hashing** ise her anahtarın evinden uzaklığını yani **PSL (Probe Sequence Length)** değerini izleyerek `currentPSL < targetPSL` olduğu noktada aramayı erken keser.\n\nKontrol meta veri bloğu işlemcinin L1 önbelleğine kolayca sığdığı için SwissTable `%87.5` **Load Factor** (doluluk oranı) düzeyinde bile çok düşük **Cache Miss** oranıyla çalışır ve C++ `std::unordered_map` gibi bağlı liste tabanlı haritalara kıyasla ~%50 RAM tasarrufu sağlar. Ancak tüm girdiler tek düz dizide yaşadığı ve **Rehash** (kapasite ikiye katlanırken yeniden yerleştirme) sırasında taşındığı için dışarıdan eleman bellek adresi (**Pointer Stability**) tutulacaksa `node_hash_map` veya `Separate Chaining` seçilmelidir.',
        en: '**SwissTable** splits a 64-bit hash into two specialized parts: the upper `57` bits (`h1`) select a 16-slot **Group** in the backing table, while the lower `7` bits (`h2`) form a 1-byte **Control Byte** tag stored in a compact metadata array. That single control byte encodes slot state—occupied (`0xxxxxxx` plus the 7-bit `h2` fingerprint), empty (`0x80`), or deleted (**Tombstone**, `0xFE`, marking removed slots so later keys’ probe chains stay intact)—with all 16 control bytes of a group laid out contiguously.\n\nOn `get(key)`, SwissTable loads all 16 control bytes into one 128-bit **SSE2** (x86) or **NEON** (ARM) vector register and compares all 16 against `h2` in a single **SIMD** (Single Instruction, Multiple Data) instruction such as `_mm_cmpeq_epi8`. Only slots flagged in the resulting 16-bit bitmask ever read key/value memory, and spotting any `EMPTY` byte inside the group proves the key is absent immediately. Similarly, **Robin Hood Hashing** tracks each key’s **PSL (Probe Sequence Length)**—its distance from its home bucket—and halts misses early once `currentPSL < targetPSL`.\n\nBecause the dense metadata block fits neatly inside L1 CPU cache, SwissTable sustains peak speed up to an `87.5%` **Load Factor** while cutting ~50% RAM overhead versus node-based maps like `std::unordered_map`. Since flat **Rehashing** relocates entries when the table grows, callers requiring **Pointer Stability** (stable memory addresses across inserts) must use `node_hash_map` or Separate Chaining.',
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
        tr: 'Standart bir Önek Ağacında uzun bir web adresini, API yolunu veya dosya yolunu harf harf saklamaya kalktığında, hiçbir yol ayrımı olmayan düz bir parça için bile onlarca ayrı düğüm ve bağlantı oluşturursun. Bu gereksiz zincir hem belleği şişirir hem de işlemciyi tek bir kelimeyi doğrulamak için bellekte zıplayıp durmaya zorlayarak hızı düşürür.\n\n**Radix Tree (veya Patricia Trie)** çok pratik ve temiz bir sıkıştırma uygular: eğer bir yol boyunca başka bir kelimeye ayrılan bir kavşak yoksa, tüm o tek çocuklu harf dizisini tek bir uzun kenarda birleştirir! Ağaç yalnızca gerçekten farklı kelimelere veya rotalara bölündüğü gerçek kavşaklarda dallanır.\n\nTıpkı her durakta duran banliyö treni yerine duraksız ekspres tren hattına geçmek gibi onlarca karakteri tek hamlede geçmeni sağlayan bu sıkıştırma, harcanan belleği büyük ölçüde azaltır. Modern web sunucularının adres yönlendiricilerinden internet omurgalarındaki IP yönlendirme tablolarına kadar pek çok sistemde milisaniye altı eşleme bu sayede mümkün olur.',
        en: 'Storing a long URL, API endpoint, or file path inside a character-by-character Trie allocates dozens of separate nodes just to walk down one straight segment with zero forks. That bloated chain wastes large amounts of memory and forces the processor to chase scattered pointers from node to node just to match a single route.\n\nA **Radix Tree (Patricia Trie)** applies a clean compression rule: whenever a chain of characters has no branching forks, merge the entire straight segment into one compact edge string! Separate nodes appear only at true junctions where stored keys actually diverge into distinct sub-paths.\n\nLike upgrading from a local commuter train stopping at every milepost to a non-stop express track, Radix compression slashes memory overhead and avoids pointless pointer hops—letting web routers, kernel page caches, and internet backbone IP tables match long hierarchical paths in fractions of a millisecond.',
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
        tr: '**Radix Tree**, kenarların tek bir karakter yerine değişken uzunluklu bayt veya bit dilimleri taşıdığı yol-sıkıştırmalı (**Path Compression**) bir Trie’dır ve bitiş noktası olmayan her iç düğümün en az iki çocuğa sahip olmasını zorunlu kılar. Bu sayede ağaçtaki toplam düğüm sayısı anahtarların toplam karakter uzunluğuna değil, yalnızca saklanan anahtar sayısına (`≤ 2N`) bağlı kalır ve kenarlar boyunca arama `O(L)` (`L` = anahtar uzunluğu) sürede tamamlanır.\n\nYeni bir anahtar eklenirken mevcut kenar etiketiyle **Longest Common Prefix** (en uzun ortak başlangıç öneki) hesaplanır; ayrım bir kenarın ortasına denk gelirse mevcut kenar iki parçaya bölünür (**Edge Split**) ve yeni kardeş dal eklenir. DuckDB ve HyPer gibi yüksek hızlı bellek içi analitik veritabanlarında kullanılan **Adaptive Radix Tree (ART)**, düğüm başına dallanma sayısı (**Fanout**) büyüdükçe fiziksel düğüm biçimini dinamik olarak `Node4`, **SIMD** (tek komutta çoklu karşılaştırma) ile 16 anahtarı paralel tarayan `Node16`, `Node48` ve `Node256` arasında büyüterek L1 önbellek verimini korur.\n\nGo `Gin`/`Chi` ve Node.js `Fastify` gibi web yönlendiricileri gelen HTTP URL yollarını çalışma anında ek **heap** bellek tahsis etmeden (**Zero-Allocation**) Radix Tree üzerinde eşler (statik yollar `/users/me` ile parametreli `/users/:id` yollarının önceliği açıkça ayrılır). Ayrıca Linux çekirdeği dosya önbelleği sayfalarını (`Page Cache`) **XArray** adlı Radix Tree yapısıyla indekslerken, internet omurga yönlendiricileri de **CIDR** (Classless Inter-Domain Routing) alt ağ maskeleri için **Longest Prefix Match** aramasını ikili Patricia Trie üzerinde yürütür.',
        en: 'A **Radix Tree** is a path-compressed (**Path Compression**) Trie whose edges carry variable-length byte or bit slices, enforcing that every non-terminal internal node has at least two children. Total node count therefore scales strictly with stored key count (`≤ 2N`) rather than total string character length, keeping lookups proportional only to key length `O(L)` without hash collisions.\n\nDuring insertion, the tree computes the **Longest Common Prefix** against the current edge string; whenever a key diverges mid-edge, an **Edge Split** divides that edge into a shared prefix parent plus two sibling branches. In-memory analytical engines like HyPer and DuckDB extend this with the **Adaptive Radix Tree (ART)**, dynamically resizing physical nodes across `Node4`, `SIMD`-probed `Node16` (comparing 16 keys in one vector instruction), `Node48`, and `Node256` layouts as node **fanout** (child count) grows so cache footprints remain compact.\n\nIn production systems, HTTP routers such as Go `Gin`/`Chi` and Node.js `Fastify` match dynamic route parameters with zero heap allocations (**Zero-Allocation**) over Radix Trees—taking care that static segments like `/users/me` outrank wildcard `/users/:id` params. Meanwhile, the Linux kernel indexes **Page Cache** blocks via its Radix-based **XArray**, and IP/BGP backbone routers resolve **CIDR** (Classless Inter-Domain Routing) **Longest Prefix Match** lookups over binary Patricia Tries.',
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
        tr: 'Dinamik Programlama ilk bakışta yüzlerce apayrı bulmaca gibi görünse de gerçek dünyadaki uygulamaların büyük çoğunluğu iki temel karar kalıbının türevidir. Bu iki kalıbı tanıdığında karmaşık optimizasyon ve karşılaştırma sorunlarını sıfırdan icat etmek yerine tanıdık şablonlara oturtursun.\n\nİlk kalıp **0/1 Knapsack (Al ya da Alma)** kalıbıdır: elinde sabit bir kapasite, ağırlık veya bütçe sınırı vardır ve her aday öğe için “bunu seçersem toplam değerim ne kadar artar, atlarsam kalan bütçeyi daha iyi nasıl değerlendiririm?” ikilemini çözersin. İkinci kalıp ise **Edit Distance / LCS (İki Diziyi Hizala)** kalıbıdır: iki metni veya dosya sürümünü yan yana koyup birini diğerine dönüştürmek için gereken en az ekleme, silme veya değiştirme adımını bulursun.\n\nBu iki temel kalıp yalnızca algoritma derslerinde kalmaz; bulut sunucularına konteyner yerleştirmeden yazım denetleyicilere, DNA dizilimi hizalamadan her gün kullandığımız `git diff` komutuna kadar pek çok günlük yazılımın arkasında çalışır.',
        en: 'Dynamic Programming can look like hundreds of unrelated puzzles until you recognize that most practical applications descend from two foundational decision patterns. Once you spot which family a problem belongs to, designing clean rules and transitions becomes far more systematic.\n\nThe first pattern is **0/1 Knapsack (Take or Skip)**: given a fixed weight, memory, or budget cap, decide for each candidate item whether taking it increases total value more than saving that capacity for upcoming items. The second is **Edit Distance / LCS (Sequence Alignment)**: compare two strings or file versions side-by-side and find the fewest insertions, deletions, or replacements needed to transform one into the other.\n\nFar from textbook exercises, these two patterns quietly drive cloud container bin-packing, spellcheck typo suggestions, DNA sequence alignment, and every `git diff` you inspect during daily code review.',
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
        tr: '0/1 Knapsack kalıbında durum geçişi `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])` biçimindedir: yani `i.` öğeyi ya almayıp bir önceki satırdaki değeri korursun ya da `wt[i]` kadar kapasite ayırıp değerini eklersin. Belleği tek boyutlu `O(W)` diziye indirirken aynı öğeyi çantaya birden fazla kez koymamak için kapasite döngüsü **mutlaka geriye doğru (`W → wt[i]`)** dönmelidir; tersine ileri döngü (`0 → W`) aynı öğenin sınırsız sayıda seçilebildiği **Unbounded Knapsack** problemini çözer.\n\n**Edit Distance (Levenshtein Mesafesi)** ve **LCS (Longest Common Subsequence — En Uzun Ortak Alt Dizi)** ise iki dizinin `(i, j)` öneklerini hizalar: karakterler eşleşirse maliyet eklemeden `dp[i-1][j-1]` taşınır; uyuşmazlıkta ise Ekleme, Silme veya Değiştirme geçişlerinin minimumuna `+1` eklenir. Klasik tablo `O(N × M)` zaman alırken `git diff` motorundaki **Myers Diff Algoritması** düzenleme grafiğinde minimum fark `D` diyagonallerini gezerek birbirine büyük oranda benzeyen kaynak kod dosyalarında `O((N + M) × D)` hızında tamamlanır.\n\nKnapsack karmaşıklığı girdi bit sayısına değil kapasite `W`’nin sayısal değerine bağlı olduğundan **Pseudo-Polynomial** (sözde-polinom) `O(n × W)` zamanlıdır; `W` milyarlar düzeyindeyse DP tablosu RAM’i taşır ve **Branch & Bound** (dal-sınır budama) veya kesirli eşya bölünebiliyorsa `O(n log n)` Greedy yönteme geçilir. Edit Distance tarafında ise yalnızca son iki satırı tutan **Rolling Row** (yuvarlanan satır) tekniğiyle ek bellek `O(N × M)`’den `O(min(N, M))`’ye indirilir.',
        en: 'In 0/1 Knapsack, the **state transition** follows `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])`: either skip item `i` and preserve the previous best at capacity `w`, or reserve `wt[i]` space and add `val[i]`. When compressing space into a 1D `O(W)` array, the capacity loop must iterate **backwards (`W` down to `wt[i]`)** so `dp[w - wt[i]]` reflects the prior row and never picks the same item twice; looping forward (`0 → W`) solves **Unbounded Knapsack** where items repeat endlessly.\n\n**Edit Distance (Levenshtein Distance)** and **LCS (Longest Common Subsequence)** align `(i, j)` prefixes of two sequences: matching characters advance free from `dp[i-1][j-1]`, while mismatches take `1 + min(insert, delete, replace)`. Although the classic table takes `O(N × M)` time, `git diff`’s **Myers Diff Algorithm** explores an edit graph diagonally by edit count `D`, finishing mostly-similar source code diffs in `O((N + M) × D)`.\n\nBecause Knapsack runtime depends on numeric capacity `W` rather than input bit-width, it runs in **pseudo-polynomial** `O(n × W)` time: once `W` reaches billions, DP tables blow RAM and yield to **Branch & Bound** (pruning search trees) or `O(n log n)` Greedy sorting for fractional items. Meanwhile, Edit Distance compresses space from `O(N × M)` down to `O(min(N, M))` by retaining just two **rolling rows** in memory.',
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
        tr: 'Çok çekirdekli bir program yazarken birinci çekirdek yalnızca kendi sayacını, ikinci çekirdek de yalnızca kendi sayacını güncelliyorsa ortada hiçbir ortak değişken ve kilit yoktur; bu iki işin birbirine hiç karışmadan tam paralel hızda koşmasını beklersin. Yine de ölçüm yaptığında programın tek çekirdekten bile yavaş çalışabildiğini görebilirsin.\n\nBu görünmez frenin adı **False Sharing (Sahte Paylaşım)**dır. İşlemci önbellekleri veriyi tek tek değişkenler halinde değil, yan yana duran birkaç değişkeni aynı anda kapsayan küçük ortak bloklar halinde sahiplenir. İki çekirdeğin kendi ayrı sayaçları bellekte bitişik durduğu için aynı bloğun içine düşer; birinci çekirdek kendi sayacını yazdığı an donanım tüm bloğu “değişti” sayıp ikinci çekirdeğin elindeki kopyayı geçersiz kılar!\n\nSonuçta iki çekirdek gerçekte aynı veriye dokunmasa bile aynı ortak önbellek bloğunu birbirinden ping-pong gibi çalar. İki değişkenin arasına yeterli boşluk (**Padding**) koyarak her birini kendi özel bloğuna ayırdığında paralel hızlanma anında geri gelir ve yüksek çekirdekli sunucular gerçek gücünü gösterir.',
        en: 'Suppose Core 1 only increments its own counter while Core 2 only increments a second counter. There is no shared variable and no mutex lock—yet benchmarking can reveal your multithreaded loop running slower than a single core.\n\nThe hidden culprit is **False Sharing**. CPU caches track ownership per fixed contiguous block rather than per individual variable. Because the two independent counters sit side-by-side in memory inside the exact same cache block, every write by Core 1 forces hardware to mark the whole block dirty and invalidate Core 2’s local copy—causing continuous cross-core stalls even with zero locks!\n\nEven though the threads never touch the same variable, they ping-pong ownership of that single shared block back and forth. Adding deliberate **Cache-Line Padding** between hot writable fields separates each one into its own private block so multicore servers scale cleanly without invisible contention.',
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
        tr: 'Çok çekirdekli işlemcilerde **MESI** (Modified, Exclusive, Shared, Invalid — çekirdeklerin özel L1/L2 önbelleklerinin birbiriyle tutarlı kalmasını sağlayan protokol) tek tek değişkenleri değil, **64-byte Cache Line** birimlerini izler. Bir çekirdek bu satırdaki tek bir alana yazmak istediğinde diğer çekirdeklerdeki kopyaları `Invalid` (geçersiz) durumuna düşüren bir **RFO (Read-For-Ownership)** donanım isteği yayınlayarak satırın tekil sahipliğini almak zorundadır.\n\nİki thread bitişik `AtomicU64` (kilit kullanmadan donanım düzeyinde güncellenen 64-bit tam sayı) sayaçlarına veya kilitsiz bir halka kuyruğun (**Lock-Free Ring Buffer**) yan yana duran `head` ve `tail` imleçlerine sıkça yazdığında, her güncelleme çekirdekler arası ~40–100+ saat döngülük önbellek aktarımı tetikler. C++ `alignas(64)`, Rust `#[repr(align(64))]` veya `crossbeam::CachePadded` sarmalayıcıları yazılan alanları ayrı 64-byte sınırlara iter; **LMAX Disruptor** gibi ultra düşük gecikmeli finans motorları ise komşu satırı da önceden çeken donanım **Spatial Prefetcher**’ını aşmak için `128-byte` hizalama uygular.\n\nFalse Sharing ortadan kaldırıldığında Tokio ve Rayon gibi iş çalma (**Work-Stealing**, boşta kalan çekirdeğin başka çekirdeğin kuyruğundan iş alması) havuzlarında ve paralel sayaçlarda 4–15× ölçeklenme artışı elde edilir. Üretimde bu görünmez çekirdek çekişmelerini tespit etmenin standart aracı Linux `perf c2c` (Cache-to-Cache) profilleyicisidir; salt-okunur paylaşılan alanlara ise tam tersine padding koyulmaz, sıkıca paketlenir.',
        en: 'In multicore processors, **MESI** (Modified, Exclusive, Shared, Invalid—the cache-coherency protocol keeping every core’s private L1/L2 caches synchronized) operates at **64-byte Cache Line** granularity rather than per individual variable. Before modifying even one byte inside a shared line, a core must broadcast an **RFO (Read-For-Ownership)** hardware request that flips all peer copies of that 64-byte line to `Invalid` so it acquires exclusive write permission.\n\nWhen threads hammer adjacent `AtomicU64` (hardware-atomic 64-bit integer) counters or adjacent `head` and `tail` cursors inside a **Lock-Free Ring Buffer**, every update forces a ~40–100+ clock-cycle cross-core coherency bounce. Aligning hot writable fields with `alignas(64)` (C++), `#[repr(align(64))]` (Rust), or `CachePadded<T>` isolates each field onto its own cache line—while ultra-low-latency engines such as **LMAX Disruptor** pad to `128 bytes` to stay clear of adjacent-line **spatial hardware prefetchers** that fetch line pairs together.\n\nEliminating False Sharing turns flat multicore curves into 4–15× speedups across counters and **work-stealing** task pools (schedulers like Tokio and Rayon where idle cores pull queued work from busy peers). Engineers pinpoint hidden cache-line ping-pong with Linux `perf c2c` (Cache-to-Cache), while keeping read-only shared structs tightly packed with zero padding so cache hits stay maximal.',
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
        tr: 'Modern işlemcilerin bir yetki kontrolünün sonucunu beklemeden hız kazanmak için tahminen ileri koştuğunu ve yetki yoksa geçici işlemleri iptal edip geri sardığını biliyoruz. Dışarıdan bakıldığında sanki o yasak yola hiç girilmemiş ve gizli verilere hiç dokunulmamış gibi görünür.\n\n2018’de keşfedilen **Spectre** ve **Meltdown** açıkları sarsıcı bir gerçeği ortaya çıkardı: işlemci geçici hesap sonuçlarını temizlese de **hızlı önbellekte bıraktığı sıcak izi silmiyordu!** Eğer geçici tahmin anında gizli bir bayta bağlı olarak belli bir bellek rafı önbelleğe çekildiyse, saldırgan sonradan aday rafların ne kadar hızlı yanıt verdiğini süre ölçerek anlayabiliyor ve gizli bilgiyi harf harf okuyabiliyordu.\n\nDoğrudan çıktılardan değil; yanıt süresi, önbellek sıcaklığı veya güç tüketimi gibi dolaylı fiziksel izlerden sır sızdırmaya **Yan Kanal Saldırısı (Side-Channel Attack)** denir. Bu keşif, bulut sanallaştırmasından web tarayıcılarının sekme mimarisine kadar güvenliğin tasarımını kökten değiştirmiştir.',
        en: 'Modern CPUs race ahead of permission checks using speculative execution; if access is denied, the core rolls back temporary results so it appears as though the forbidden path never happened and sensitive secrets stayed completely untouched.\n\nThe 2018 **Spectre** and **Meltdown** disclosures uncovered a startling blind spot: rolling back cleanly erased computed values, **yet left subtle footprints behind inside the fast CPU cache!** Whenever temporary speculation touched a cache slot chosen by a secret byte, an attacker could time reads across candidate slots—spotting which single slot answered fast—and reconstruct the secret byte by byte.\n\nExtracting secrets not from direct program outputs, but from indirect physical traces such as timing, cache warmth, or power draw, is a **Side-Channel Attack**. This discovery forced sweeping architectural redesigns across cloud isolation, operating-system kernels, and web browser tabs.',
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
        tr: '**Meltdown**, işletim sistemi yetki hatası (**Page Fault**, korunan veya eşlenmemiş bir adrese erişimde tetiklenen donanım kesmesi) işlenmeden önce çekirdek (**Kernel**) bellek adreslerinin sırasız ve spekülatif olarak okunup L1 önbelleğinde yan etki bırakmasını sömürür. **Spectre** ise işlemcinin dal tahmincisini eğiterek aynı süreç alanı içindeki (örneğin bir JIT derleyici veya WebAssembly sandbox’ı) dizi sınırları dışındaki gizli belleği **Transient Execution** (iptal edilse bile donanım yan etkisi bırakan geçici yürütme) ile okutur ve `Flush+Reload` ya da `Prime+Probe` zamanlama farkıyla (`~1 ns` Cache Hit vs. `~80 ns` RAM Miss) sırrı dışarı sızdırır.\n\nBu saldırıları durdurmak için yazılım ve donanım katmanları birlikte yeniden kurgulandı. İşletim sistemleri **KPTI (Kernel Page Table Isolation)** ile kullanıcı modunda çalışırken çekirdek sayfalarını bellek haritasından tamamen çıkardı; derleyiciler dolaylı dallanmalara **Retpoline** (spekülatif sıçramayı yakalayan güvenli dönüş trambolini) ve `LFENCE` bellek bariyerleri yerleştirdi; yeni CPU’lar da donanım içi `IBRS`/`eIBRS` dallanma izolasyonu ekledi. Web tarayıcıları ise **Site Isolation** mimarisiyle her internet kökenini (Origin) ayrı işletim sistemi sürecine (`Process`) alıp `COOP`/`COEP` izolasyonu olmadan yüksek hassasiyetli `performance.now()` saatlerini kaba tuttu.\n\nKPTI ve spekülatif bariyerler eski donanımlarda sistem çağrısı yoğun iş yüklerinde `%5–20` yavaşlama bedeli ödetirken modern işlemciler bu korumaları silikon içine taşıdı. Uygulama geliştiricileri ise parola, HMAC veya gizli anahtar doğrulamalarında gizli bitlere bağlı `if` dallanması ya da tablo indekslemesi yapmamalı, her durumda aynı sürede çalışan **Constant-Time** (sabit zamanlı, ör. `crypto.timingSafeEqual`) işlevleri kullanmalıdır.',
        en: '**Meltdown** exploits out-of-order speculative execution reading protected **Kernel** (operating-system) addresses before a hardware **Page Fault** privilege trap fires, leaving observable footprints in L1 cache. **Spectre** trains the branch predictor so **Transient Execution** (speculative ops rolled back before architectural commit) reads out-of-bounds secrets inside a shared process—such as a JIT sandbox—and exfiltrates them via `Flush+Reload` or `Prime+Probe` cache-timing differences (`~1 ns` L1 hit vs. `~80 ns` RAM miss).\n\nSoftware and silicon responded with layered defenses. OS kernels rolled out **KPTI (Kernel Page Table Isolation)** to unmap kernel pages while running user-space code; compilers inserted **Retpoline** (trampoline sequences trapping unsafe indirect branch speculation) and `LFENCE` speculation barriers; newer CPUs added hardware `IBRS`/`eIBRS` privilege domain isolation. Web browsers implemented **Site Isolation**—giving each origin its own OS process—and coarsened `performance.now()` timers unless `COOP`/`COEP` cross-origin isolation headers are active.\n\nEarly software barriers like KPTI imposed 5–20% syscall overhead on older silicon before newer chips hardened privilege checks in hardware. At the application layer, security-sensitive code must never branch or index lookup tables on secret bits—always use **constant-time** primitives such as `crypto.timingSafeEqual` that execute identically regardless of key values.',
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
        tr: 'Büyük Dil Modellerinde Transformer mimarisi, bir metindeki her kelimenin diğer tüm kelimelerle ne kadar ilişkili olduğunu puanlar (**Attention**). Klasik yaklaşımda uzun bir metin için bütün kelimeleri birbirine bağlayan dev bir ilişki tablosu oluşturulur, bu tablo önce ana GPU belleğine yazılır, ardından normalleştirme için tekrar okunur—GPU’nun hesaplama çekirdekleri bu devasa taşıma trafiğini beklerken vaktinin çoğunu boş geçirir ve çok uzun metinlerde bellek tamamen dolar.\n\n**FlashAttention**, nihai sonucu tek bir basamaktan bile saptırmadan hesaplama sırasını yeniden düzenler: dev tabloyu küçük karelere (**Tiling**) böler ve her bloğu doğrudan GPU çekirdeğinin içindeki minik ama olağanüstü hızlı yerel bellekte baştan sona hesaplayıp bitirir.\n\nBöylece o devasa ara tablo ana GPU belleğine hiç yazılmaz! Hem bellek ihtiyacı girdi uzunluğunun karesiyle şişmekten kurtulup doğrusal büyümeye iner hem de yüz binlerce kelimelik bağlam pencerelerine sahip yapay zeka modelleri birkaç kat daha hızlı çalışır.',
        en: 'In Large Language Models, Transformer **Attention** scores how every token in a sequence relates to every other token. The conventional approach materializes a massive all-to-all score grid, writes it out to main GPU memory, and reads it back repeatedly for normalization—leaving powerful compute cores starved while waiting on memory traffic and rapidly exhausting GPU memory on long inputs.\n\n**FlashAttention** produces the exact same mathematical output simply by changing the execution order: it slices inputs into small blocks (**Tiling**) that fit snugly inside the GPU’s tiny, ultra-fast on-chip memory and completes every Attention step per block in a single fused pass.\n\nBecause the giant intermediate score grid never touches main GPU memory, memory usage drops from quadratic growth to linear growth—allowing long-context AI training and inference to scale smoothly and run several times faster with zero approximation.',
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
        tr: 'GPU donanımında iki bellek katmanı arasında keskin bir hız-kapasite farkı vardır: çekirdeğin hemen içindeki **SRAM (Shared Memory)** yalnızca `~100–200 KB` yer sunsa da `~19 TB/s` bant genişliğiyle çalışır; buna karşılık `40–80 GB` kapasiteli ana **HBM** (High Bandwidth Memory) VRAM `~1.5–3 TB/s` hızdadır. Standart Attention, `S = Q·Kᵀ`, `P = softmax(S)` ve `O = P·V` adımlarında `O(N²)` boyutlu ara matrisleri her defasında HBM’e yazıp geri okuduğu için tamamen **IO-Bound** (bellek taşıma sınırlı) kalır; **FlashAttention** ise tüm bu işlemleri tek bir birleşik (**Kernel Fusion**) CUDA çekirdeğinde SRAM blokları içinde eritir.\n\nBuradaki temel zorluk, **Softmax** (puanları olasılık dağılımına çeviren üssel normalleştirme) işleminin normalde tüm satırın maksimumunu ve toplamını önceden bilmeyi gerektirmesidir. FlashAttention bunu blok akışı üzerinde çalışan **Online Softmax** tekniğiyle çözer: her yeni `K` ve `V` bloğu SRAM’e alındığında satırın o ana kadarki maksimumu (`m`) ile üssel toplamı (`l`) güncellenir ve bir önceki kısmi çıktı (`O`) anında doğru ölçeğe düzeltilir. Eğitimdeki **Backpropagation** (geri yayılım) aşamasında ise `O(N²)` `P` matrisi saklanmaz; yalnızca `O(N)` boyutlu `logsumexp` istatistiği tutulup ileri bloklar SRAM’de ucuza yeniden hesaplanır (**Activation Recomputation**).\n\nSonuçta matematiksel doğruluk %100 korunurken ek VRAM kullanımı `O(N²)`’den `O(N)`’e düşer ve gerçek duvar saati hızı `2–4×` artar. PyTorch `F.scaled_dot_product_attention` (**SDPA**) ve vLLM sunum motorları bu sayede `128K–1M` token bağlam pencerelerini belleği taşırmadan çalıştırabilmektedir.',
        en: 'Inside modern GPUs, memory tiers differ sharply in speed and capacity: tiny on-chip **SRAM (Shared Memory)** holds only `~100–200 KB` per multiprocessor yet delivers `~19 TB/s`, roughly 10× faster than main `40–80 GB` **HBM** (High Bandwidth Memory) VRAM at `~1.5–3 TB/s`. Standard Attention is severely **IO-Bound** (bottlenecked by memory transfers), writing and re-reading `O(N²)` intermediates (`S = Q·Kᵀ`, `P = softmax(S)`) across HBM; **FlashAttention** fuses matmul, masking, Softmax, and `P·V` into one **SRAM-tiled** CUDA kernel (**Kernel Fusion**).\n\nThe core hurdle is that **Softmax** (exponentially normalizing scores into probabilities) normally requires scanning an entire row’s maximum and sum before outputting anything. FlashAttention solves this using **Online Softmax**: as each `K` and `V` tile streams into SRAM, it updates the running row max (`m`) and exponential normalizer (`l`) and immediately rescales the partial output accumulator (`O`). During training **Backpropagation** (gradient pass), rather than storing `O(N²)` attention weights in VRAM, it saves only `O(N)` `logsumexp` summary stats and recomputes tiles cheaply inside SRAM (**Activation Recomputation**).\n\nAs a result, memory drops from `O(N²)` to `O(N)` with zero approximation error and `2–4×` faster wall-clock runtime—powering `128K–1M` token context windows inside PyTorch `F.scaled_dot_product_attention` (**SDPA**) and vLLM serving engines.',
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

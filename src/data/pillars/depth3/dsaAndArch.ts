import type { ConceptNode } from '../../../types/atlas';

export const DSA_AND_ARCH_DEPTH3: ConceptNode[] = [
  // ================= DSA (8) =================
  {
    id: 'amortized-analysis',
    parentId: 'big-o',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Amortize Karmaşıklık (Amortized Analysis)',
      en: 'Amortized Complexity Analysis',
    },
    shortSummary: {
      tr: 'Nadiren pahalı ama çoğu zaman ucuz olan işlemlerin uzun vadedeki gerçek ortalama maliyeti.',
      en: 'Averaging occasional expensive resizes across many cheap operations over time.',
    },
    tags: ['amortized', 'dynamic array', 'vector', 'resize', 'big-o'],
    intuition: {
      explanation: {
        tr: 'Bir dinamik diziye (`ArrayList`, `Vec`) eleman eklemek genelde 1 adımdır (`O(1)`). Ama dizi dolduğunda 2 kat büyük yeni bir yer açıp herkesi kopyalamak `O(n)` sürer. Yine de bu kopyalama o kadar seyrek olur ki (1, 2, 4, 8, 16, 32...), 1 milyon ekleme boyunca eleman başına düşen ortalama maliyet yine sabit **`O(1)`** kalır!',
        en: 'Appending to a dynamic array usually takes 1 step (`O(1)`). Once full, doubling capacity and copying everyone takes `O(n)`. Yet because doubling happens exponentially rarer (at 1, 2, 4, 8, 16...), the long-run average per append remains **`O(1)` amortized**!',
      },
      analogy: {
        title: { tr: 'Kahve Abonelik Kartı', en: 'Monthly Bulk Coffee Card' },
        story: {
          tr: 'Her 100. günde 100 TL kart yenilersen o gün pahalı görünür, ama 100 güne bölünce günlük gerçek maliyetin hep 1 TL’dir.',
          en: 'Paying \$100 once every 100 days looks pricey on day 100, yet spreads out to \$1/day over time.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Aggregate, Accounting ve Potential yöntemleriyle analiz edilir. Sadece 2x (geometrik) büyüme amortize O(1) verir; kapasiteyi her seferinde +10 sabit artırmak karesel `O(n²)` maliyet doğurur.',
        en: 'Geometric capacity growth (1.5x–2x) guarantees amortized O(1) append; linear growth (`+10` slots) degrades total cost to `O(n²)`.',
      },
      complexityOrMetrics: {
        tr: 'Amortize Ekleme: O(1) | En Kötü Tek Adım (Resize anı): O(n)',
        en: 'Amortized Append: O(1) | Single Resize Spike: O(n)',
      },
      tradeoffs: {
        tr: 'Oyunlarda veya yüksek frekanslı ticaret sistemlerinde tek bir resize `O(n)` gecikme sıçraması yaratabilir; bunu önlemek için başlangıçta `reserve(capacity)` yapılır.',
        en: 'Even amortized O(1) can trigger a single-frame latency hitch on resize—pre-allocate with `reserve()` in real-time loops.',
      },
      pitfall: {
        tr: 'Binlerce öğe ekleneceğini bildiğin bir dizi/HashMap’i kapasite belirtmeden büyütmek gereksiz ara kopyalamalar ve GC baskısı yaratır.',
        en: 'Growing huge slices/maps without pre-sizing causes unnecessary memory copies and GC churn.',
      },
    },
    examples: [
      {
        name: 'Go Slices & Rust Vec::with_capacity',
        category: 'Standard Libraries',
        usage: {
          tr: 'Eleman sayısı baştan biliniyorsa `make([]T, 0, n)` ile amortize resize maliyetini bile sıfırlar.',
          en: 'Pre-allocates exact capacity when size is known to avoid resizing altogether.',
        },
      },
      {
        name: 'Hash Table Rehashing',
        category: 'Data Structures',
        usage: {
          tr: 'Tablo boyutu ikiye katlandığında elemanları yeniden dağıtma maliyetini tüm `insert` çağrılarına yayar.',
          en: 'Spreads occasional bucket rehashing evenly across O(1) average inserts.',
        },
      },
    ],
    prerequisites: ['big-o', 'arrays-linked-lists'],
    crossLinks: [
      {
        targetId: 'hash-tables',
        relation: { tr: 'Hash tabloları Load Factor dolunca 2x büyüyerek amortize O(1) kalır', en: 'Hash tables double capacity on rehash for amortized O(1)' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'cap4', label: { tr: 'Kapasite 4 (Hızlı O(1))', en: 'Cap 4 (Fast O(1))' } },
        { id: 'full', label: { tr: 'Doldu -> 2x Yer Aç (8)', en: 'Full -> Alloc 2x (8)' } },
        { id: 'fast8', label: { tr: 'Sonraki 4 Ekleme O(1)', en: 'Next 4 Appends O(1)' } },
      ],
      edges: [
        { id: 'am1', from: 'cap4', to: 'full' },
        { id: 'am2', from: 'full', to: 'fast8' },
      ],
      steps: [
        {
          label: { tr: '1. Ucuz Adımlar', en: '1. Cheap Appends' },
          description: { tr: 'Boş yer varken her ekleme sadece 1 işlem sürer.', en: 'While spare capacity exists, every push takes 1 step.' },
          activeNodeIds: ['cap4'],
        },
        {
          label: { tr: '2. Nadir Kopyalama', en: '2. Rare Doubling' },
          description: { tr: 'Dizi dolduğunda boyutu 2 katına çıkarıp kopyalarız.', en: 'Once full, allocate 2x space and copy existing elements.' },
          activeNodeIds: ['full'],
          activeEdgeIds: ['am1'],
        },
        {
          label: { tr: '3. Maliyet Dağılır', en: '3. Cost Amortizes' },
          description: { tr: 'Açılan yeni boşluklar sayesinde sıradaki tüm eklemeler yine O(1) akar.', en: 'The doubled buffer pays for the next batch of O(1) appends.' },
          activeNodeIds: ['fast8'],
          activeEdgeIds: ['am2'],
        },
      ],
    },
  },
  {
    id: 'two-pointers-sliding',
    parentId: 'arrays-linked-lists',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'İki İşaretçi & Kayan Pencere (Two Pointers & Sliding Window)',
      en: 'Two Pointers & Sliding Window',
    },
    shortSummary: {
      tr: 'İç içe `O(n²)` döngü kurmak yerine iki imleci dizi üzerinde kaydırarak `O(n)` hızda çözme tekniği.',
      en: 'Replacing nested `O(n²)` array loops with two moving cursors for `O(n)` linear passes.',
    },
    tags: ['two pointers', 'sliding window', 'array', 'o(n)', 'rate limiter', 'interview'],
    intuition: {
      explanation: {
        tr: 'Bir dizide ardışık 5 günün en yüksek toplamını ararken her gün için baştan 5 sayıyı tekrar toplamak yerine, pencereyi 1 adım sağa kaydır: **soldan çıkanı düş, sağdan gireni ekle!** İşte bu **Sliding Window (Kayan Pencere)** tekniğidir.',
        en: 'To find the highest 5-day sum in an array, don’t re-add 5 numbers from scratch at every index—slide a window by 1: **subtract the item leaving on the left, add the new item entering on the right!**',
      },
      analogy: {
        title: { tr: 'Hareket Eden Tren Penceresi', en: 'Moving Train Window' },
        story: {
          tr: 'Tren ilerlerken pencereden her an sabit 3 ağaç görünür; bir adım ilerleyince arkadaki 1 ağaç kadrajdan çıkar, öndeki 1 ağaç girer—ortadakileri tekrar saymaya gerek kalmaz.',
          en: 'A train window frames 3 trees at a time; moving forward drops 1 tree behind and adds 1 ahead without recounting the middle.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Two Pointers sıralı dizilerde hedef toplam (`left` + `right` daraltma) veya yerinde tekilleştirmede; Sliding Window ise alt dizi/string problemlerinde ve ağ protokollerindeki **TCP Sliding Window** ile **Sliding Window Rate Limiter** sistemlerinde kullanılır.',
        en: 'Two Pointers solve sorted pair sums and in-place deduplication in `O(n)` time / `O(1)` space; Sliding Windows power substring search, **TCP flow control**, and **API rate limiters**.',
      },
      complexityOrMetrics: {
        tr: 'Zaman: O(n²)’den O(n)’e düşer | Ek Bellek: O(1)',
        en: 'Time: drops O(n²) -> O(n) | Extra Space: O(1)',
      },
      tradeoffs: {
        tr: 'Two Pointers verinin sıralı olmasını veya pencere koşulunun tek yönlü (monotonic) olmasını gerektirir; negatif sayılar içeren toplam sorularında klasik Sliding Window çalışmaz (orada Prefix Sum + Hash Map gerekir).',
        en: 'Classic Sliding Window assumes monotonic window validity; arrays with negative numbers require Prefix Sums + Hash Maps instead.',
      },
      pitfall: {
        tr: 'Pencere küçültülürken `if` yerine `while` yazmayı unutmak pencerenin geçersiz durumda kalmasına neden olur.',
        en: 'Using `if` instead of `while` when shrinking the left pointer leaves invalid windows unclosed.',
      },
    },
    examples: [
      {
        name: 'TCP Flow Control Window',
        category: 'Networking',
        usage: {
          tr: 'Gönderici karşı tarafın ACK onayını beklemeden pencere boyutu kadar paketi peş peşe yollar.',
          en: 'Lets TCP keep multiple unacknowledged packets in flight within a sliding byte window.',
        },
      },
      {
        name: 'Redis Sliding Window Rate Limiter',
        category: 'API Security',
        usage: {
          tr: 'Son 60 saniyedeki istek sayısını kayan zaman penceresiyle ölçüp bot saldırılarını keser.',
          en: 'Counts requests over a rolling 60-second window to prevent burst spikes at minute edges.',
        },
      },
    ],
    prerequisites: ['arrays-linked-lists', 'big-o'],
    crossLinks: [
      {
        targetId: 'rate-limiting-circuit',
        relation: { tr: 'API hız sınırlayıcıları kayan zaman penceresi kullanır', en: 'API rate limiters run on sliding time windows' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'win', label: { tr: 'Pencere [L ... R]', en: 'Window [L ... R]' } },
        { id: 'expand', label: { tr: 'R Sağa Genişler (+ekle)', en: 'Expand R (+add)' } },
        { id: 'shrink', label: { tr: 'L Sağa Daralır (-çıkar)', en: 'Shrink L (-remove)' } },
      ],
      edges: [
        { id: 'sw1', from: 'win', to: 'expand' },
        { id: 'sw2', from: 'expand', to: 'shrink', label: { tr: 'sınır aşılırsa', en: 'if invalid' } },
        { id: 'sw3', from: 'shrink', to: 'win' },
      ],
      steps: [
        {
          label: { tr: '1. Pencereyi Genişlet', en: '1. Expand Right' },
          description: { tr: '`R` işaretçisi ilerler ve yeni öğeyi pencere toplamına katar.', en: '`R` advances and includes the next element.' },
          activeNodeIds: ['win', 'expand'],
          activeEdgeIds: ['sw1'],
        },
        {
          label: { tr: '2. Koşul Bozulursa Daralt', en: '2. Shrink Left' },
          description: { tr: 'Pencere kuralı aşılırsa `L` ilerletilerek soldaki öğe çıkarılır.', en: 'While window constraint breaks, increment `L` to drop left items.' },
          activeNodeIds: ['shrink'],
          activeEdgeIds: ['sw2'],
        },
        {
          label: { tr: '3. O(n) Toplam', en: '3. Linear Total' },
          description: { tr: 'Her eleman en fazla 1 kez girip 1 kez çıktığı için toplam süre kesin `O(n)`dir.', en: 'Each element enters and leaves at most once -> strict `O(n)` runtime.' },
          activeNodeIds: ['win'],
          activeEdgeIds: ['sw3'],
        },
      ],
    },
  },
  {
    id: 'monotonic-stack',
    parentId: 'stack-queue',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Monotonik Stack & Öncelik Kuyruğu (Monotonic Stack)',
      en: 'Monotonic Stack & Priority Queue',
    },
    shortSummary: {
      tr: '"Her gün için kendisinden daha sıcak ilk sonraki gün kaç gün sonra?" gibi soruları O(n)’de çözen özel Stack.',
      en: 'Maintaining sorted order inside a Stack to find next-greater or next-smaller elements in O(n).',
    },
    tags: ['monotonic stack', 'stack', 'next greater', 'histogram', 'o(n)'],
    intuition: {
      explanation: {
        tr: 'Bir sınıfta arkaya doğru boy sırasına bakıyorsun: uzun boylu bir öğrenci geldiğinde önündeki daha kısa kişilerin artık arkadakileri görme şansı kalmaz—onları Stack’ten çıkarırsın! Böylece Stack her an ya artan ya azalan sırada kalır ve "benden sonraki ilk büyük eleman kim?" sorusu tek geçişte (`O(n)`) çözülür.',
        en: 'Keep elements in the Stack strictly increasing or decreasing. When a taller element arrives, shorter elements behind it can never be the "next taller" for future items—so pop them right away! Every item pushes and pops at most once (`O(n)`).',
      },
      analogy: {
        title: { tr: 'Ufuktaki Dağ Zirveleri', en: 'Mountain Peaks on the Horizon' },
        story: {
          tr: 'Ufka bakarken 3.000 metrelik bir dağ yükseldiğinde önündeki 1.000 metrelik küçük tepeler gölgede kalır; sadece yükselen silueti aklında tutarsın.',
          en: 'When a tall peak rises, smaller hills behind it drop out of sight—you only retain the monotonic skyline.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Tarayıcı CSS layout/histogram alanı hesaplamaları, hisse senedi "sonraki daha yüksek fiyat" analizi ve kayan pencere maksimumu (Monotonic Deque) için kullanılır. Her eleman en fazla 1 kez `push` ve 1 kez `pop` edilir.',
        en: 'Powers largest-rectangle-in-histogram layouts, stock span calculations, and sliding-window max/min queries (via Monotonic Deque) in linear time.',
      },
      complexityOrMetrics: {
        tr: 'Zaman: O(n) | Bellek: O(n)',
        en: 'Time: O(n) | Space: O(n)',
      },
      tradeoffs: {
        tr: 'Kayan pencere maksimumunda Heap `O(n log k)` iken Monotonic Deque `O(n)` hız sağlar, ancak pencere dışındaki indeksleri takip etmek dikkat ister.',
        en: 'A Monotonic Deque beats a Heap (`O(n)` vs `O(n log k)`) for sliding-window max/min, at slightly trickier index bookkeeping.',
      },
      pitfall: {
        tr: 'Stack’e değerin kendisi yerine **indeks** koymayı unutmak "kaç gün sonra?" gibi mesafe sorularını çözmeyi zorlaştırır.',
        en: 'Storing raw values instead of array indices inside the stack makes distance calculations impossible.',
      },
    },
    examples: [
      {
        name: 'Flink / Spark Streaming Window Max',
        category: 'Stream Processing',
        usage: {
          tr: 'Milyonlarca olaylık zaman pencerelerinde en yüksek değeri O(1) amortize sürede takip eder.',
          en: 'Tracks rolling window maxima over event streams in amortized O(1) per event.',
        },
      },
      {
        name: 'Trading Span Indicators',
        category: 'FinTech',
        usage: {
          tr: 'Fiyat serilerinde bir önceki rekorun kaç gün önce kırıldığını tek geçişte hesaplar.',
          en: 'Computes stock price breakout spans in a single O(n) scan.',
        },
      },
    ],
    prerequisites: ['stack-queue'],
    crossLinks: [
      {
        targetId: 'two-pointers-sliding',
        relation: { tr: 'Kayan pencere maksimumunu O(n) tutmak için Monotonic Deque kullanılır', en: 'Monotonic Deques power O(n) Sliding Window Maxima' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'in', label: { tr: 'Yeni Eleman (75)', en: 'Incoming (75)' } },
        { id: 'pop', label: { tr: 'Küçükleri Çıkar (<75)', en: 'Pop Smaller (<75)' } },
        { id: 'push', label: { tr: '75’i Stack’e Koy', en: 'Push 75' } },
      ],
      edges: [
        { id: 'ms1', from: 'in', to: 'pop' },
        { id: 'ms2', from: 'pop', to: 'push' },
      ],
      steps: [
        {
          label: { tr: '1. Karşılaştır', en: '1. Compare Top' },
          description: { tr: 'Yeni gelen `75`, Stack tepesindeki `71` ve `69`’dan büyük.', en: 'Incoming `75` beats stack tops `71` and `69`.' },
          activeNodeIds: ['in'],
        },
        {
          label: { tr: '2. Cevaplarını Yaz & Çıkar', en: '2. Resolve & Pop' },
          description: { tr: '`71` ve `69`’un aradığı sonraki büyük sayı `75`tir; ikisi de tek hamlede pop edilir.', en: 'Both `71` and `69` found their next greater element (`75`) and pop off.' },
          activeNodeIds: ['pop'],
          activeEdgeIds: ['ms1'],
        },
        {
          label: { tr: '3. Sıra Korunur', en: '3. Monotonic Order' },
          description: { tr: '`75` eklenir; Stack azalan düzenini hiç bozmaz.', en: 'Push `75`; monotonic invariant stays intact.' },
          activeNodeIds: ['push'],
          activeEdgeIds: ['ms2'],
        },
      ],
    },
  },
  {
    id: 'collision-resolution',
    parentId: 'hash-tables',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Çakışma Çözümü (Chaining vs Open Addressing)',
      en: 'Hash Collision Resolution (Chaining vs Probing)',
    },
    shortSummary: {
      tr: 'İki farklı anahtar aynı kovaya düştüğünde onları yan yana bağlamak mı, yoksa boş komşu aramak mı?',
      en: 'Handling two keys hashing to the same slot via linked buckets vs probing neighbor slots.',
    },
    tags: ['collision', 'chaining', 'open addressing', 'linear probing', 'robin hood', 'load factor'],
    intuition: {
      explanation: {
        tr: 'İki misafir aynı otel odasına atanırsa ne yaparsın? **Separate Chaining** o odaya bir ek yatak (bağlı liste) koyar. **Open Addressing (Linear Probing)** ise "Bu oda dolu, hemen yan kapıya (oda+1) geç!" diyerek ilk boş odayı bulur.',
        en: 'Two keys map to slot #4—now what? **Separate Chaining** hangs a mini-list off slot #4. **Open Addressing (Linear Probing)** stays inside the flat array and walks forward (`4 -> 5 -> 6`) until finding an empty slot.',
      },
      analogy: {
        title: { tr: 'Otoparkta Yer Bulmak (Open Addressing)', en: 'Parking in the Next Open Spot' },
        story: {
          tr: 'Her zaman 14. yere park ediyorsun ama bugün dolu. 15’e, o da doluysa 16’ya bakıp ilk boş yere bırakıyorsun (**Linear Probing**).',
          en: 'Your favorite spot #14 is taken, so you check #15, then #16 until the first open space (**Linear Probing**).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Open Addressing (Python `dict`, Rust `hashbrown` SwissTable) tüm veriyi tek bitişik dizide tuttuğu için **CPU Cache dostudur**, ama Load Factor 0.85 üstüne çıkınca hızla yavaşlar ve silme için "Tombstone" işareti ister. Chaining (Java `HashMap`, C++ `unordered_map`) yüksek dolulukta daha dayanıklıdır (Java 8+ aynı kovada 8 öğeyi aşarsa Red-Black Tree’ye çevirir).',
        en: 'Open Addressing (Python `dict`, Rust `SwissTable`) keeps everything contiguous for blazing **CPU Cache hits** (using tombstones for deletes). Separate Chaining (Java `HashMap`) tolerates higher load factors—and Java 8 converts long bucket chains (>8) into Red-Black Trees against Hash DoS.',
      },
      tradeoffs: {
        tr: 'Open Addressing: az RAM + mükemmel cache hızı, ama clustering ve sabit silme karmaşıklığı. Chaining: kolay silme + Hash DoS koruması, ama pointer kovalama maliyeti.',
        en: 'Open Addressing: cache speed & compact memory vs clustering. Chaining: trivial deletes & tree fallback vs pointer allocations.',
      },
      pitfall: {
        tr: 'Open Addressing tablosundan bir elemanı doğrudan `null` yapıp silmek, arkasında probing ile yerleşmiş başka bir elemana giden arama zincirini koparır!',
        en: 'Setting a deleted Open-Addressing slot directly to `EMPTY` breaks the probe chain for keys stored further down—always leave a Tombstone marker.',
      },
    },
    examples: [
      {
        name: 'Rust hashbrown / Abseil SwissTable',
        category: 'High-Perf Maps',
        usage: {
          tr: 'Open Addressing + SIMD ile aynı anda 16 kovayı tek CPU komutunda kontrol eder.',
          en: 'Pairs flat Open Addressing with SIMD metadata tags to probe 16 slots at once.',
        },
      },
      {
        name: 'Java HashMap',
        category: 'Language Runtime',
        usage: {
          tr: 'Separate Chaining kova uzunluğu 8’i geçince otomatik Red-Black Tree’ye geçerek en kötü durumu O(log n)’e çeker.',
          en: 'Treeifies long chaining buckets into Red-Black Trees to guarantee O(log n) worst-case.',
        },
      },
    ],
    prerequisites: ['hash-tables'],
    crossLinks: [
      {
        targetId: 'cache-locality',
        relation: { tr: 'Open Addressing bitişik bellek sayesinde L1 Cache dostudur', en: 'Open Addressing wins on L1 cache locality' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Separate Chaining (Kova Listesi)', en: 'Separate Chaining' },
      rightTitle: { tr: 'Open Addressing (Linear Probing)', en: 'Open Addressing (Probing)' },
      rows: [
        {
          aspect: { tr: 'Çakışmada Yerleşim', en: 'On Collision' },
          left: { tr: 'Aynı kovanın bağlı listesine / ağacına ekler', en: 'Appends to bucket list/tree' },
          right: { tr: 'Dizi içinde sonraki boş indeksi arar', en: 'Probes next open slot in flat array' },
        },
        {
          aspect: { tr: 'CPU Cache Hızı', en: 'Cache Locality' },
          left: { tr: 'Orta (pointer atlaması var)', en: 'Moderate (pointer chasing)' },
          right: { tr: 'Çok Yüksek (bitişik dizi)', en: 'Excellent (contiguous array)' },
        },
        {
          aspect: { tr: 'Silme İşlemi', en: 'Deletion' },
          left: { tr: 'Doğrudan düğümü listeden çıkar', en: 'Remove node cleanly' },
          right: { tr: 'Tombstone (Mezar taşı) işareti gerekir', en: 'Requires Tombstone markers' },
        },
      ],
    },
  },
  {
    id: 'bst-avl-redblack',
    parentId: 'trees-heaps',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Dengeli Ağaçlar (AVL & Red-Black Tree)',
      en: 'Self-Balancing Trees (AVL & Red-Black)',
    },
    shortSummary: {
      tr: 'Sıralı veri eklense bile tek tarafa sarkıp O(n)’e çökmemek için kendini otomatik döndüren ağaçlar.',
      en: 'Trees that rotate branches automatically so worst-case search never degrades to O(n).',
    },
    tags: ['avl', 'red-black tree', 'bst', 'rotation', 'balanced tree', 'o(log n)'],
    intuition: {
      explanation: {
        tr: 'Normal bir İkili Arama Ağacına (BST) sırayla `1, 2, 3, 4, 5` eklersen tüm sayılar sağa yığılır ve ağaç düz bir çubuğa dönüşür! **AVL** ve **Red-Black** ağaçları, bir dal fazla uzadığı an düğümleri sağa/sola **döndürerek (Rotation)** ağacı hep kısa ve dengeli (`O(log n)`) tutar.',
        en: 'Inserting `1, 2, 3, 4, 5` into a plain BST builds a lopsided stick with `O(n)` lookups. **AVL** and **Red-Black** trees automatically perform quick branch **rotations** whenever one side grows too tall, locking height at `O(log n)`.',
      },
      analogy: {
        title: { tr: 'Teraziyi Dengelemek', en: 'Auto-Balancing Scale' },
        story: {
          tr: 'Bir kefeye sürekli ağırlık eklenince orta ekseni bir adım kaydırıp teraziyi tekrar yatay hizaya getirirsin.',
          en: 'When one side of a mobile tilts too low, you shift the pivot one notch so both sides balance again.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**AVL** sol-sağ yükseklik farkını en fazla 1 tutar (daha sık döndürür -> okumalar azıcık daha hızlı). **Red-Black Tree** kırmızı/siyah renk kurallarıyla en uzun yolun en kısanın 2 katını geçmemesini sağlar (en fazla 2 döndürmeyle ekleme/silme yapar -> yazma-yoğun sistemlerde tercih edilir).',
        en: '**AVL** keeps subtree heights within ±1 (slightly faster reads, more rotations on write). **Red-Black Trees** bound max path ≤ 2× min path using node colors, needing at most 2 rotations per insert/delete.',
      },
      complexityOrMetrics: {
        tr: 'Arama / Ekleme / Silme Garantisi: O(log n)',
        en: 'Search / Insert / Delete Worst-Case: O(log n)',
      },
      tradeoffs: {
        tr: 'RAM içi sıralı koleksiyonlarda (`std::map`, Linux CFS) Red-Black Tree standarttır; SSD/disk üzerinde ise 2-dallı ağaç yerine çok dallı **B+Tree** kullanılır.',
        en: 'Red-Black Trees dominate in-memory ordered maps (`std::map`, Linux CFS), whereas disk storage uses high-fanout **B+Trees**.',
      },
      pitfall: {
        tr: 'Sadece anahtar-değer eşleşmesi gereken yerde (`Map`) sıralama gerekmeksizin Red-Black Tree (`TreeMap`) kullanmak `O(1)` yerine `O(log n)` ödetir.',
        en: 'Using a `TreeMap` when you don’t need sorted keys or range queries pays `O(log n)` instead of `O(1)` HashMap.',
      },
    },
    examples: [
      {
        name: 'C++ std::map / Java TreeMap',
        category: 'Ordered Maps',
        usage: {
          tr: 'Anahtarları her an sıralı tutmak ve `lower_bound` aralık araması yapmak için Red-Black Tree kullanır.',
          en: 'Backed by Red-Black Trees for ordered keys and `lower_bound` range lookups.',
        },
      },
      {
        name: 'Linux Kernel Memory Areas (`vm_area_struct`)',
        category: 'Operating Systems',
        usage: {
          tr: 'Her sürecin sanal bellek bölgelerini Red-Black / Maple Tree ile hızlıca eşler.',
          en: 'Tracks process virtual memory mappings with balanced tree structures.',
        },
      },
    ],
    prerequisites: ['trees-heaps'],
    crossLinks: [
      {
        targetId: 'btree-internals',
        relation: { tr: 'Diskte her düğümü genişleterek dengeli kalan hali B+Tree’dir', en: 'Disk databases widen balanced trees into B+Trees' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'AVL Tree (Sıkı Denge)', en: 'AVL Tree (Strict Balance)' },
      rightTitle: { tr: 'Red-Black Tree (Esnek Denge)', en: 'Red-Black Tree (Pragmatic)' },
      rows: [
        {
          aspect: { tr: 'Denge Şartı', en: 'Balance Rule' },
          left: { tr: 'Yükseklik farkı <= 1', en: 'Subtree height diff <= 1' },
          right: { tr: 'En uzun yol <= 2 × en kısa yol', en: 'Longest path <= 2 × shortest' },
        },
        {
          aspect: { tr: 'Okuma vs Yazma', en: 'Read vs Write' },
          left: { tr: 'Çok sıkı arama odaklı işlerde üstün', en: 'Faster read-heavy lookups' },
          right: { tr: 'Ekleme/Silme yoğun işlerde üstün (Linux, C++)', en: 'Faster inserts/deletes (Linux, std::map)' },
        },
      ],
    },
  },
  {
    id: 'trie-prefix-tree',
    parentId: 'trees-heaps',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Trie / Önek Ağacı (Prefix Tree)',
      en: 'Trie (Prefix Tree)',
    },
    shortSummary: {
      tr: 'Arama çubuğuna `alg...` yazdığın anda milyonlarca kelime içinden milisaniyede tamamlama öneren harf ağacı.',
      en: 'A character-by-character tree powering instant search-bar autocomplete and IP routing.',
    },
    tags: ['trie', 'prefix tree', 'autocomplete', 'radix tree', 'dictionary'],
    intuition: {
      explanation: {
        tr: '`elma`, `elmas`, `eldiven` kelimelerini saklarken üçünün başındaki `e-l` kısmını tekrar yazmak yerine ortak bir dalda paylaşırsın! Kullanıcı arama kutusuna `el` yazdığı an ağacın `e -> l` dalına inip altındaki tüm önerileri kelime sayısından bağımsız hızda listelersin.',
        en: 'Instead of storing `apple`, `app`, and `apply` separately, share their common `a-p-p` stem! Typing `app` drops straight to that node and collects all completions without scanning millions of unrelated words.',
      },
      analogy: {
        title: { tr: 'Yol Ayrımı Tabelaları', en: 'Branching Highway Signs' },
        story: {
          tr: 'Her kavşakta tek bir harf seçersin: A -> L -> G. Geri kalan milyonlarca kelime başka şeritlerde kaldığı için hiç umursamazsın.',
          en: 'Pick one letter at each fork: A -> L -> G. Everything starting with other letters vanishes immediately.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Arama süresi kelime sayısından (`N`) bağımsızdır, yalnızca kelimenin uzunluğu `O(L)` kadardır! Bellek kullanımını düşürmek için tek çocuklu düğümleri birleştiren **Radix Tree (Compressed Trie)** kullanılır.',
        en: 'Lookup takes `O(L)` where `L` is word length—completely independent of dictionary size `N`! Production systems compress single-child chains into **Radix Trees (Patricia Tries)** to slash RAM.',
      },
      complexityOrMetrics: {
        tr: 'Arama / Önek Eşleme: O(L) (L = kelime uzunluğu)',
        en: 'Lookup / Prefix Match: O(L) (L = key length)',
      },
      tradeoffs: {
        tr: 'Hash Map tam kelime aramada daha az bellek harcar; ama "bununla başlayanları getir" (`startsWith`) sorgusunu yalnızca Trie / Radix Tree çözer.',
        en: 'Hash Maps beat Tries for exact matches and memory; Tries dominate prefix autocomplete and longest-prefix IP routing.',
      },
      pitfall: {
        tr: 'Her düğümde 26-256 elemanlı sabit pointer dizisi açmak dev bellek israfıdır; yalnızca var olan harfler için küçük map veya Radix Tree sıkıştırması kullanılmalıdır.',
        en: 'Allocating fixed 256-slot child arrays per Trie node wastes gigabytes; compress paths with Radix Trees.',
      },
    },
    examples: [
      {
        name: 'HTTP Routers & IP Longest Prefix Match',
        category: 'Networking & Web',
        usage: {
          tr: 'Express/Go/Cloudflare yönlendiricileri `/api/v1/users/:id` URL yollarını Radix Tree ile eşler.',
          en: 'Matches URL routes (`/api/v1/users/:id`) and IP CIDR subnets via compressed Radix Trees.',
        },
      },
      {
        name: 'IDE & Search Autocomplete',
        category: 'Developer Experience',
        usage: {
          tr: 'Kod editörlerinde ve arama kutularında anlık tamamlama önerileri üretir.',
          en: 'Drives instant symbol and search-bar prefix suggestions.',
        },
      },
    ],
    prerequisites: ['trees-heaps'],
    crossLinks: [
      {
        targetId: 'ip-nat-subnetting',
        relation: { tr: 'Router’lar en uzun IP önek eşleşmesi için Radix Trie kullanır', en: 'Routers use Radix Tries for Longest Prefix Match' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'r', label: { tr: 'Kök ("")', en: 'Root ("")' } },
        { id: 'c', label: { tr: 'c -> a -> t', en: 'c -> a -> t' } },
        { id: 'car', label: { tr: 'car / card', en: 'car / card' } },
      ],
      edges: [
        { id: 'tr1', from: 'r', to: 'c', label: { tr: 'önek', en: 'prefix' } },
        { id: 'tr2', from: 'c', to: 'car', label: { tr: 'ortak dal', en: 'shared stem' } },
      ],
      steps: [
        {
          label: { tr: '1. Harf Harf İn', en: '1. Walk Letters' },
          description: { tr: 'Kullanıcı `ca` yazdığında kökten `c -> a` düğümüne ineriz.', en: 'As user types `ca`, step `root -> c -> a`.' },
          activeNodeIds: ['r', 'c'],
          activeEdgeIds: ['tr1'],
        },
        {
          label: { tr: '2. Önerileri Topla', en: '2. Collect Subtree' },
          description: { tr: 'O noktadan sarkan `cat`, `car`, `card` dalları O(L) hızda listelenir.', en: 'All branches below (`cat`, `car`, `card`) return without scanning other letters.' },
          activeNodeIds: ['car'],
          activeEdgeIds: ['tr2'],
        },
      ],
    },
  },
  {
    id: 'quicksort-mergesort',
    parentId: 'search-sort',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'QuickSort, MergeSort & Timsort',
      en: 'QuickSort, MergeSort & Timsort',
    },
    shortSummary: {
      tr: 'Böl ve Yönet (Divide & Conquer) mantığıyla milyonlarca öğeyi `O(n log n)` hızda sıralayan temel algoritmalar.',
      en: 'Divide-and-Conquer sorting workhorses powering Python, Java, Rust, and SQL `ORDER BY`.',
    },
    tags: ['quicksort', 'mergesort', 'timsort', 'divide and conquer', 'sorting', 'stable sort'],
    intuition: {
      explanation: {
        tr: '10.000 kâğıdı tek seferde sıralamak zordur. **MergeSort** "Kâğıtları ikiye böl, yarıları sırala, sonra iki sıralı desteyi fermuar gibi birleştir" der. **QuickSort** ise rastgele bir **Pivot** seçip "Ondan küçükler sola, büyükler sağa!" diye ayırarak yerinde sıralar.',
        en: 'Sorting 10,000 papers at once is brutal. **MergeSort** splits them in half, sorts each half, and zips two sorted piles back together. **QuickSort** picks a **Pivot**, puts smaller items left and larger items right, and sorts in-place.',
      },
      analogy: {
        title: { tr: 'Fermuar (MergeSort) vs Boy Sırası Pivotu (QuickSort)', en: 'Zipper Merge vs Line Pivot' },
        story: {
          tr: 'İki sıralı sınıf sırasını birleştirirken her seferinde sadece en öndeki iki öğrenciye bakıp kısa olanı öne alırsın (**MergeSort**). Öğretmenin "1.70’ten kısalar sola, uzunlar sağa" demesi ise **QuickSort**’tur.',
          en: 'Merging two already-sorted lines only compares the two people at the front (**MergeSort**). Splitting a crowd into shorter-left / taller-right around one chosen person is **QuickSort**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**MergeSort** her durumda kesin `O(n log n)` ve **Kararlı (Stable)** sıralama verir (eşit öğelerin sırasını korur) ama `O(n)` ekstra dizi ister. **QuickSort** yerinde (`O(log n)` stack) ve cache dostudur; ancak kötü pivot seçiminde `O(n²)` düşebilir (rastgele pivot veya **Introsort** ile önlenir). **Timsort** (Python/Java/JS V8) MergeSort + InsertionSort hibritidir.',
        en: '**MergeSort** guarantees `O(n log n)` and stability with `O(n)` extra RAM. **QuickSort** is in-place & cache-friendly, guarded against `O(n²)` worst-case via random pivots or **Introsort** (falling back to HeapSort). **Timsort** blends MergeSort + InsertionSort on naturally ordered runs.',
      },
      complexityOrMetrics: {
        tr: 'MergeSort / Timsort: O(n log n) kesin | QuickSort: O(n log n) ort., O(n²) en kötü',
        en: 'MergeSort / Timsort: O(n log n) worst | QuickSort: O(n log n) avg, O(n²) worst',
      },
      tradeoffs: {
        tr: 'Diskteki dev dosyaları RAM’e sığmadan sıralarken (**External Sort**) MergeSort rakipsizdir; RAM içi ilkel sayı dizilerinde Introsort/QuickSort liderdir.',
        en: 'External disk sorting (larger than RAM) requires MergeSort; in-memory primitives favor Introsort/QuickSort.',
      },
      pitfall: {
        tr: 'Kendi QuickSort kodunda hep ilk elemanı pivot seçmek, zaten sıralı gelen bir dizide `O(n²)` performans çöküşü yaratır!',
        en: 'Always picking index `0` as pivot turns already-sorted inputs into `O(n²)` worst-case!',
      },
    },
    examples: [
      {
        name: 'Python sorted() / Java Objects (Timsort)',
        category: 'Language Runtimes',
        usage: {
          tr: 'Gerçek verideki kısmen sıralı parçaları tespit ederek Stable `O(n log n)` hız sunar.',
          en: 'Exploits existing sorted runs in real-world data while remaining stable.',
        },
      },
      {
        name: 'PostgreSQL External Merge Sort',
        category: 'Databases',
        usage: {
          tr: '`work_mem` RAM sınırını aşan `ORDER BY` sorgularında parçaları diske döküp MergeSort ile birleştirir.',
          en: 'Sorts spilled temporary runs on disk when `ORDER BY` exceeds `work_mem`.',
        },
      },
    ],
    prerequisites: ['search-sort', 'dynamic-programming'],
    crossLinks: [
      {
        targetId: 'relational-sql',
        relation: { tr: 'SQL `ORDER BY` büyük tablolarda External MergeSort çalıştırır', en: 'SQL `ORDER BY` uses External MergeSort on large datasets' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'MergeSort / Timsort', en: 'MergeSort / Timsort' },
      rightTitle: { tr: 'QuickSort / Introsort', en: 'QuickSort / Introsort' },
      rows: [
        {
          aspect: { tr: 'Ekstra Bellek', en: 'Extra Memory' },
          left: { tr: 'O(n) geçici dizi gerekir', en: 'O(n) auxiliary buffer' },
          right: { tr: 'O(log n) yerinde (In-place)', en: 'O(log n) in-place stack' },
        },
        {
          aspect: { tr: 'Kararlı (Stable) mi?', en: 'Stable Sort?' },
          left: { tr: 'Evet (eşitlerin sırası bozulmaz)', en: 'Yes (preserves relative order)' },
          right: { tr: 'Hayır (standart haliyle)', en: 'No (in standard in-place form)' },
        },
        {
          aspect: { tr: 'En İyi Kullanım', en: 'Best Fit' },
          left: { tr: 'Nesne listeleri, External Disk Sort', en: 'Object arrays, external disk sorting' },
          right: { tr: 'RAM içi sayı/struct dizileri', en: 'In-memory primitive/struct arrays' },
        },
      ],
    },
  },
  {
    id: 'memoization-tabulation',
    parentId: 'dynamic-programming',
    pillarId: 'dsa',
    depth: 3,
    title: {
      tr: 'Memoization vs Tabulation (Top-Down vs Bottom-Up DP)',
      en: 'Memoization vs Tabulation (Top-Down vs Bottom-Up)',
    },
    shortSummary: {
      tr: 'Dinamik Programlama problemini özyineleme + önbellekle (Top-Down) veya döngüyle tablo doldurarak (Bottom-Up) çözme.',
      en: 'Two ways to implement DP: recursive caching (Top-Down) vs iterative table filling (Bottom-Up).',
    },
    tags: ['memoization', 'tabulation', 'top-down', 'bottom-up', 'dp', 'space optimization'],
    intuition: {
      explanation: {
        tr: 'Aynı DP problemini iki yönden çözebilirsin: **Memoization (Top-Down)** tepeden soruyu sorar, ihtiyaç duyduğu alt parçaları çözerken deftere kaydeder. **Tabulation (Bottom-Up)** ise `dp[0]`, `dp[1]` diye en küçük temel taşlardan başlayıp adım adım yukarıya tablo doldurur.',
        en: '**Memoization (Top-Down)** starts at the big question and caches sub-answers lazily as recursion requests them. **Tabulation (Bottom-Up)** starts from `dp[0], dp[1]` and fills an iterative table upward until reaching the target.',
      },
      analogy: {
        title: { tr: 'İhtiyaç Oldukça Sipariş vs Önceden Hazırlık', en: 'Lazy On-Demand vs Prep Table' },
        story: {
          tr: 'Büyük bir menüde sadece müşterinin istediği yemekleri hazırlayıp kenara koymak **Memoization**; sabah tüm malzemeleri sırayla 1. raftan 10. rafa dizip hazır etmek **Tabulation**dır.',
          en: 'Cooking dishes only when ordered and saving leftovers is **Memoization**; prepping every tray 1 through 10 before opening is **Tabulation**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Top-Down bazı durumlarda tüm alt problemleri gezmediği için daha hızlı olabilir ama fonksiyon çağrı yığını (`Call Stack`) derinlik sınırına çarpabilir. Bottom-Up özyineleme maliyeti olmadan akar ve genellikle önceki 1-2 satırı tutarak belleği `O(n)`’den `O(1)`’e sıkıştırabilir (Rolling Array).',
        en: 'Top-Down skips unreachable subproblems cleanly, yet incurs recursion overhead and Stack Overflow risk. Bottom-Up eliminates recursion and often compresses 2D tables down to `O(1)` or 1D space via rolling rows.',
      },
      tradeoffs: {
        tr: 'Karmaşık geçişli problemlerde önce Top-Down yazmak hatasızdır; performans veya derin `n` (ör. 100.000) kritikse Bottom-Up’a çevrilir.',
        en: 'Prototyping with Top-Down Memoization is easier to get right; convert to Bottom-Up when input depth risks stack overflow.',
      },
      pitfall: {
        tr: 'DP tablosunun başlangıç (base case) hücrelerini yanlış değerle doldurmak (ör. `0` yerine `Infinity`) tüm tablonun yanlış cevaba kaymasına neden olur.',
        en: 'Seeding DP base cases with `0` instead of `Infinity` (for minimization problems) corrupts every transition.',
      },
    },
    examples: [
      {
        name: 'Levenshtein Edit Distance (Spellcheck)',
        category: 'Text Algorithms',
        usage: {
          tr: '"algoritma" ile "algorimta" arasındaki farkı 2 satırlık Bottom-Up DP tablosuyla hesaplar.',
          en: 'Computes fuzzy typo corrections using rolling-row Bottom-Up DP.',
        },
      },
      {
        name: 'React `useMemo` / Build Caches',
        category: 'Software Optimization',
        usage: {
          tr: 'Aynı girdilerle pahalı hesaplamayı tekrarlamamak için Memoization kalıbını uygular.',
          en: 'Applies memoization to skip recomputing unchanged pure derivations.',
        },
      },
    ],
    prerequisites: ['dynamic-programming'],
    crossLinks: [
      {
        targetId: 'memory-management',
        relation: { tr: 'Top-Down özyineleme Call Stack derinliğine bağlıdır', en: 'Top-Down recursion is bounded by Call Stack size' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Memoization (Top-Down)', en: 'Memoization (Top-Down)' },
      rightTitle: { tr: 'Tabulation (Bottom-Up)', en: 'Tabulation (Bottom-Up)' },
      rows: [
        {
          aspect: { tr: 'Yöntem', en: 'Mechanism' },
          left: { tr: 'Özyineleme + Hash/Dizi önbellek', en: 'Recursion + cache map' },
          right: { tr: 'İç içe `for` döngüleri + DP tablosu', en: 'Iterative loops + DP array' },
        },
        {
          aspect: { tr: 'Stack Taşması', en: 'Stack Overflow Risk' },
          left: { tr: 'Derin girdide var (n > 10.000)', en: 'Yes on deep chains' },
          right: { tr: 'Yok (sadece döngü)', en: 'None (purely iterative)' },
        },
        {
          aspect: { tr: 'Bellek Optimizasyonu', en: 'Space Compression' },
          left: { tr: 'Zor (tüm cache tutulur)', en: 'Harder to evict old states' },
          right: { tr: 'Kolay (Rolling array ile O(1)/O(n))', en: 'Easy (rolling rows -> O(1))' },
        },
      ],
    },
  },

  // ================= ARCHITECTURE (6) =================
  {
    id: 'twos-complement-ieee754',
    parentId: 'digital-logic',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'Negatif & Ondalıklı Sayılar (Two’s Complement & IEEE 754)',
      en: 'Signed & Floating-Point Numbers (Two’s Complement & IEEE 754)',
    },
    shortSummary: {
      tr: 'Sadece 0 ve 1 varken `-5` veya `3.14` sayılarının bitlere nasıl sığdırıldığı ve `0.1 + 0.2` gizemi.',
      en: 'How `-5` and `3.14` fit into raw 0/1 bits—and why `0.1 + 0.2 !== 0.3`.',
    },
    tags: ['twos complement', 'ieee 754', 'float', 'overflow', 'binary', 'precision'],
    intuition: {
      explanation: {
        tr: 'Bilgisayar belleğinde eksi (`-`) işareti veya virgül (`,`) yoktur, sadece 0 ve 1 vardır! Negatif tam sayılar için **Two’s Complement** yöntemini icat ettik: böylece çıkarma işlemi bile ekstra devre olmadan normal toplama gibi çalışır. Ondalıklı sayılar (**IEEE 754**) ise sayıyı bilimsel gösterim gibi `İşaret × Katsayı × 2^Üs` olarak saklar.',
        en: 'Memory has no minus sign or decimal dot—just bits! **Two’s Complement** encodes negative integers so subtraction uses the exact same hardware adder as addition. **IEEE 754** stores decimals in binary scientific notation (`Sign × Mantissa × 2^Exponent`).',
      },
      analogy: {
        title: { tr: 'Geriye Saran Araba Kilometre Sayacı', en: 'Odometer Rolling Backwards' },
        story: {
          tr: '4 haneli sayaç `0000`’dan bir geriye giderse `9999` olur ya; 8-bit ikili sistemde de `00000000`’dan bir çıkarınca `11111111` elde edersin—işte bu `-1`dir! `11111111 + 1` yapınca taşan biti atarsın ve doğrudan `00000000` (sıfır) çıkar!',
          en: 'Roll a 4-digit odometer back from `0000` and it hits `9999`. In 8-bit binary, `00000000 - 1` wraps to `11111111` (`-1`), and `-1 + 1` cleanly wraps right back to `0`!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '8-bit signed aralık `-128..+127`dir (`~x + 1`). IEEE 754 `float64` (JS `number`) 1 işaret + 11 üs + 52 mantissa bitinden oluşur: `2^53 - 1` (`MAX_SAFE_INTEGER`) üstündeki tam sayılarda tek sayı hassasiyeti kaybolur. Ayrıca `0.1` sayısı 2’lik tabanda sonsuz devirli olduğu için yuvarlanır (`0.1 + 0.2 = 0.30000000000000004`).',
        en: 'IEEE 754 `float64` (JS `number`) packs 1 sign + 11 exponent + 52 mantissa bits: integers above `2^53 - 1` lose precision, and `0.1` is an infinite repeating binary fraction (`0.1 + 0.2 === 0.30000000000000004`).',
      },
      tradeoffs: {
        tr: 'Donanım `float32`/`float64` işlemleri CPU’da tek döngüde akar; kesin ondalık (`BigDecimal`) yazılımsal olduğu için yavaş ama hatasızdır.',
        en: 'Hardware floats run in 1 cycle; exact software `Decimal` libraries are slower yet exact.',
      },
      pitfall: {
        tr: '1) Twitter/Veritabanı 64-bit ID’lerini JSON üzerinden JS `number`’a almak son basamakları bozar (`string` veya `BigInt` kullan!). 2) Para tutarlarında asla `float` kullanma!',
        en: 'Parsing 64-bit DB Snowflake IDs into JS `number` corrupts lower digits (`string`/`BigInt` needed), and using `float` for money leaks cents!',
      },
    },
    examples: [
      {
        name: 'Stripe / Banking Cents Integer',
        category: 'FinTech',
        usage: {
          tr: 'Tüm para tutarlarını `$19.99` yerine `1999` tam sayı cent/kuruş olarak saklar.',
          en: 'Stores `$19.99` strictly as integer `1999` cents to prevent IEEE 754 drift.',
        },
      },
      {
        name: 'FP16 / BF16 / INT8 Quantization',
        category: 'AI Inference',
        usage: {
          tr: 'LLM ağırlıklarını 32-bit float’tan 16-bit veya 8-bit’e düşürerek GPU VRAM kullanımını yarıya indirir.',
          en: 'Shrinks LLM weights from FP32 to BF16/INT8 to double inference speed and fit larger models.',
        },
      },
    ],
    prerequisites: ['digital-logic'],
    crossLinks: [
      {
        targetId: 'neural-forward-pass',
        relation: { tr: 'Yapay zeka ağırlıkları BF16/FP16 hassasiyet dengesi kullanır', en: 'AI inference trades IEEE precision (FP32 -> BF16/INT8) for speed' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Two’s Complement (Tam Sayı)', en: 'Two’s Complement (Integers)' },
      rightTitle: { tr: 'IEEE 754 (Ondalıklı Float)', en: 'IEEE 754 (Floating-Point)' },
      rows: [
        {
          aspect: { tr: 'Kesinlik', en: 'Precision' },
          left: { tr: 'Sınırları içinde %100 kesin', en: '100% exact within bit width' },
          right: { tr: '`0.1 + 0.2` gibi yuvarlama hataları var', en: 'Rounding error on base-10 decimals' },
        },
        {
          aspect: { tr: 'Sınır Riski', en: 'Edge Risk' },
          left: { tr: 'Integer Overflow (Yıl 2038 sorunu)', en: 'Integer Overflow (Year 2038 bug)' },
          right: { tr: '`NaN`, `Infinity`, `-0`, hassasiyet kaybı', en: '`NaN`, `Infinity`, precision loss > 2^53' },
        },
      ],
    },
  },
  {
    id: 'branch-prediction',
    parentId: 'cpu-pipeline',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'Dallanma Tahmini & Out-of-Order Execution',
      en: 'Branch Prediction & Out-of-Order Execution',
    },
    shortSummary: {
      tr: 'CPU’nun `if/else` sonucunu beklemeden tahmin yürütüp komutları önceden çalıştırma sanatı.',
      en: 'How CPUs guess `if/else` outcomes ahead of time and reorder instructions to stay busy.',
    },
    tags: ['branch prediction', 'out of order', 'speculative execution', 'pipeline stall', 'cpu'],
    intuition: {
      explanation: {
        tr: 'Bir tren makasına yaklaşırken makasın sola mı sağa mı döneceğini öğrenmek 15 adım sürerse treni durdurmak çok zaman kaybettirir. Modern CPU "Son 100 seferde hep sağa döndü, kesin yine sağa döner!" diye **tahmin (Branch Prediction)** yapar ve durmadan çalışmaya devam eder. Eğer tahmini tutarsa 0 gecikme; tutmazsa sadece 15 adımı geri sarar!',
        en: 'Waiting 15 cycles to know which way an `if` branch goes stalls the whole CPU pipeline. Modern CPUs **predict** the outcome ("this loop went True 99 times, bet it’s True again!"), execute ahead speculatively, and only roll back on rare mispredictions.',
      },
      analogy: {
        title: { tr: 'Kahve Siparişini Kapıdan Girerken Hazırlamak', en: 'Pre-Brewing the Regular’s Order' },
        story: {
          tr: 'Her sabah aynı sade kahveyi içen müşteri kapıda görünür görünmez barista kahveyi hazırlar. %99 tutar ve müşteri hiç beklemez; o %1 gün çay isterse kahve dökülüp çay konur.',
          en: 'The barista starts brewing your usual coffee as soon as you walk in. It saves time 99% of days; on the 1% day you order tea, they toss it and restart.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern işlemciler %95-99 doğruluklu TAGE tahmincileri, **Speculative Execution** ve birbirinden bağımsız komutları sırasız yürüten **Out-of-Order (OoO) Execution** motorları içerir. Bir misprediction ~15-20 döngü boru hattı boşaltma cezası keser.',
        en: 'Modern cores achieve 95–99% prediction accuracy using TAGE predictors, **Speculative Execution**, and **Out-of-Order** schedulers. A misprediction flushes ~15–20 pipeline cycles.',
      },
      tradeoffs: {
        tr: 'Spekülatif yürütme tek-çekirdek hızını katlar; ancak yan kanal (Spectre/Meltdown) güvenlik açıklarına karşı donanım ve OS yamaları gerektirmiştir.',
        en: 'Speculative execution massively boosts IPC, yet required mitigations after Spectre/Meltdown side-channel discoveries.',
      },
      pitfall: {
        tr: 'Sıralanmamış rastgele veriler üzerinde `if (arr[i] >= 128)` sayımı yapmak tahminciyi %50 yazı-tura durumuna düşürür; diziyi önce sıralamak veya `branchless` yazmak 3-4 kat hızlandırabilir!',
        en: 'Branching on random 50/50 unsorted data causes constant mispredictions; sorting first or writing branchless arithmetic can run 3–4x faster!',
      },
    },
    examples: [
      {
        name: 'C++ `[[likely]]` / Linux `likely()`',
        category: 'Compilers',
        usage: {
          tr: 'Hata kontrollerinde nadir dalları soğuk yola atarak CPU tahmincisini ve komut önbelleğini rahatlatır.',
          en: 'Hints compilers to lay out rare error paths out-of-line for clean hot-path prediction.',
        },
      },
      {
        name: 'SIMD / Branchless Filters (DuckDB)',
        category: 'Analytics DBs',
        usage: {
          tr: 'Analitik veritabanları `if` dallanması yerine bit maskeleriyle filtreleme yaparak boru hattını hiç durdurmaz.',
          en: 'Evaluates SQL predicates branchlessly over vector batches to keep CPU pipelines saturated.',
        },
      },
    ],
    prerequisites: ['cpu-pipeline'],
    crossLinks: [
      {
        targetId: 'simd-vectorization',
        relation: { tr: 'SIMD aynı komutu dallanmadan veri vektörüne uygular', en: 'SIMD avoids per-element branching via vector masks' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'if', label: { tr: 'if (koşul) geldi', en: 'Branch (if) arrives' } },
        { id: 'pred', label: { tr: 'Tahmin Et & Koş', en: 'Predict & Speculate' } },
        { id: 'hit', label: { tr: 'Doğru -> 0 Kayıp ✓', en: 'Hit -> 0 Penalty ✓' } },
        { id: 'miss', label: { tr: 'Yanlış -> Flush (~15 döngü)', en: 'Miss -> Flush (~15 cycles)' } },
      ],
      edges: [
        { id: 'bp1', from: 'if', to: 'pred' },
        { id: 'bp2', from: 'pred', to: 'hit', label: { tr: '%98', en: '98%' } },
        { id: 'bp3', from: 'pred', to: 'miss', label: { tr: '%2', en: '2%' } },
      ],
      steps: [
        {
          label: { tr: '1. Koşulu Bekleme', en: '1. Don’t Stall' },
          description: { tr: 'CPU koşulun sonucunu beklemeden geçmişe bakarak tahmin yapar ve boru hattını doldurur.', en: 'Rather than stalling, CPU predicts the branch direction from history.' },
          activeNodeIds: ['if', 'pred'],
          activeEdgeIds: ['bp1'],
        },
        {
          label: { tr: '2. Tahmin Tutarsa', en: '2. Prediction Hit' },
          description: { tr: 'Sonuç netleştiğinde zaten hesaplanmış işler anında onaylanır.', en: 'Speculated instructions commit immediately with zero lost cycles.' },
          activeNodeIds: ['hit'],
          activeEdgeIds: ['bp2'],
        },
        {
          label: { tr: '3. Tahmin Yanlışsa', en: '3. Misprediction Flush' },
          description: { tr: 'Yanlış yoldaki yarım komutlar çöpe atılır ve doğru daldan yeniden başlanır.', en: 'Wrong speculative state is discarded and execution restarts on the true branch.' },
          activeNodeIds: ['miss'],
          activeEdgeIds: ['bp3'],
        },
      ],
    },
  },
  {
    id: 'cache-locality',
    parentId: 'memory-hierarchy',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'Önbellek Yerelliği (Cache Locality & Cache Lines)',
      en: 'Cache Locality & 64-Byte Cache Lines',
    },
    shortSummary: {
      tr: 'Veriyi RAM’de yan yana tutarak CPU’nun 64 baytlık paketleri tek seferde yutmasını sağlama.',
      en: 'Laying out data contiguously so CPU 64-byte cache lines work with you, not against you.',
    },
    tags: ['cache locality', 'cache line', 'false sharing', 'spatial', 'temporal', 'dod'],
    intuition: {
      explanation: {
        tr: 'CPU RAM’den sadece 1 byte istediğinde RAM ona tek byte vermez; "Kesin yanındakileri de isteyeceksin" diyerek **64 baytlık bir paket (Cache Line)** getirir. Verilerin dizideki gibi yan yana duruyorsa (**Spatial Locality**) sonraki 15 okuma bedavaya gelir!',
        en: 'When the CPU asks RAM for 1 byte, RAM ships an entire **64-byte Cache Line** containing its neighbors. If your items sit side-by-side (**Spatial Locality**), the next 15 reads hit L1 cache for free!',
      },
      analogy: {
        title: { tr: 'Yumurta Kolisi Almak', en: 'Buying Eggs by the Carton' },
        story: {
          tr: 'Buzdolabına her omlet için yürüyüp tek yumurta almak yerine 12’lik koliyi masaya getirirsin. Dizi (Array) bir yumurta kolisidir; Bağlı Liste (Linked List) ise odanın farklı köşelerine saklanmış tek tek yumurtalardır.',
          en: 'Carry one 12-egg carton (a 64-byte cache line) to the counter instead of walking back to the fridge 12 times.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Matris taramada **Row-Major** (`matrix[row][col]`) gitmek ardışık adres okuduğu için Column-Major’dan 5-10x hızlı olabilir. Çoklu thread’lerde iki ayrı değişken aynı 64-byte Cache Line’a düşerse çekirdekler arası senkronizasyon (**False Sharing**) performansı ezer (`alignas(64)` ile önlenir).',
        en: 'Row-major traversal hits sequential cache lines 5–10x faster than column-major striding. In multithreaded code, padding hot per-thread counters to 64 bytes prevents **False Sharing**.',
      },
      tradeoffs: {
        tr: 'Struct-of-Arrays (SoA) düzeni Array-of-Structs (AoS)’tan daha az esnek görünse de veri işleme ve oyun motorlarında dev cache hızı kazandırır.',
        en: 'Struct-of-Arrays (SoA) feels less OOP-idiomatic than Array-of-Structs (AoS) but dramatically boosts cache throughput.',
      },
      pitfall: {
        tr: '8 thread’in hızlansın diye yan yana duran `counts[threadId]` dizisini aynı anda artırması, False Sharing yüzünden tek thread’den daha yavaş çalışabilir!',
        en: 'Incrementing adjacent `counts[threadId]` array slots across 8 threads triggers False Sharing—running slower than 1 thread!',
      },
    },
    examples: [
      {
        name: 'Unity DOTS / Bevy ECS',
        category: 'Game Engines',
        usage: {
          tr: 'Oyun varlıklarının pozisyonlarını bitişik dizilerde tutarak kare hızını artırır.',
          en: 'Packs component arrays contiguously for maximum L1/L2 cache utilization.',
        },
      },
      {
        name: 'Columnar DBs (ClickHouse / Parquet)',
        category: 'Analytics',
        usage: {
          tr: 'Sadece sorgulanan sütunu bitişik okuyarak gereksiz sütunların cache’i kirletmesini önler.',
          en: 'Reads only queried columns contiguously instead of polluting cache lines with unused fields.',
        },
      },
    ],
    prerequisites: ['memory-hierarchy', 'arrays-linked-lists'],
    crossLinks: [
      {
        targetId: 'arrays-linked-lists',
        relation: { tr: 'Dizilerin Linked List’ten pratikte hızlı olmasının asıl sebebi Cache Locality’dir', en: 'Cache locality explains why arrays beat linked lists in practice' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Bitişik Erişim (Cache Hit)', en: 'Sequential (Cache Hit)' },
      rightTitle: { tr: 'Rastgele / Sütun Atlama (Cache Miss)', en: 'Strided / Pointer Chase (Miss)' },
      rows: [
        {
          aspect: { tr: '64-Byte Paket Verimi', en: 'Cache Line Usage' },
          left: { tr: 'Paketin %100’ü kullanılır', en: '100% of fetched bytes used' },
          right: { tr: 'Çoğu bayt kullanılmadan çöpe gider', en: 'Most fetched bytes wasted' },
        },
        {
          aspect: { tr: 'Donanım Prefetcher', en: 'Hardware Prefetcher' },
          left: { tr: 'Sıradakini önceden tahmin edip getirir', en: 'Preloads next line automatically' },
          right: { tr: 'Tahmin edemez, CPU RAM’i bekler', en: 'Stalls waiting ~80ns per RAM hop' },
        },
      ],
    },
  },
  {
    id: 'dma-io-bus',
    parentId: 'memory-hierarchy',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'DMA & Sistem Veri Yolları (PCIe & Zero-Copy I/O)',
      en: 'DMA, PCIe Buses & Zero-Copy I/O',
    },
    shortSummary: {
      tr: 'SSD veya ağ kartının CPU’yu hiç yormadan veriyi doğrudan RAM’e bırakması.',
      en: 'Letting SSDs and network cards transfer gigabytes straight into RAM without tying up the CPU.',
    },
    tags: ['dma', 'pcie', 'zero-copy', 'sendfile', 'bus', 'nvme'],
    intuition: {
      explanation: {
        tr: 'Bir SSD’den 1 GB film kopyalarken CPU’nun her tek baytı elinden tutup RAM’e taşıması tam bir zaman israfı olurdu! **DMA (Direct Memory Access)** sayesinde CPU sadece "Şu adresten şu adrese 1 GB aktar" der ve kendi işine döner; DMA kontrolcüsü tüm taşımayı arka planda halledip bitince haber verir.',
        en: 'Having the CPU manually carry every byte from an SSD into RAM would waste billions of cycles. With **DMA (Direct Memory Access)**, the CPU simply tells the controller "copy 1 GB here -> there," does useful work, and gets an interrupt when it finishes.',
      },
      analogy: {
        title: { tr: 'Müdür vs Nakliye Şirketi', en: 'Manager vs Freight Crew' },
        story: {
          tr: 'Fabrika müdürü (CPU) kolileri tek tek sırtında taşımaz; nakliye ekibine (DMA) "Depodaki malları 3. rafa indir, bitince kapıyı çal" der ve masasında çalışmaya devam eder.',
          en: 'The manager (CPU) never hauls boxes by hand—they hand a manifest to the freight crew (DMA) and keep working until notified.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern yüksek hızlı dosya/ağ sunucuları (NGINX, Kafka) **Zero-Copy (`sendfile` / `splice`)** kullanır: veri DMA ile diskten Kernel Page Cache’e, oradan doğrudan ağ kartı DMA’sına gider—User Space’e hiç kopyalanmaz ve CPU döngüsü harcamaz!',
        en: 'High-throughput servers (NGINX, Kafka) pair DMA with **Zero-Copy (`sendfile`)**: bytes travel via DMA from NVMe -> OS Page Cache -> NIC DMA buffer without ever crossing into User Space!',
      },
      tradeoffs: {
        tr: 'Zero-Copy ham dosya aktarımında CPU’yu %80 azaltır ama veriyi şifrelemeden veya değiştirmeden gönderdiğinde geçerlidir (Kernel TLS `kTLS` ile şifreli Zero-Copy da mümkündür).',
        en: 'Zero-Copy slashes CPU overhead on static transfers, though transforming/encrypting bytes in user space breaks zero-copy (unless using Kernel TLS).',
      },
      pitfall: {
        tr: 'Büyük video/dosya indirme endpoint’inde tüm dosyayı `fs.readFile` ile Node/Python belleğine okuyup sonra HTTP yanıtı yazmak hem RAM’i patlatır hem gereksiz kopyalama yapar (`stream` / `sendfile` gerekir).',
        en: 'Buffering a 2 GB download into app memory with `readFile` instead of streaming/sendfile triggers OOM crashes and wasted copies.',
      },
    },
    examples: [
      {
        name: 'Apache Kafka `sendfile`',
        category: 'Message Brokers',
        usage: {
          tr: 'Diskteki mesaj segmentlerini JVM heap’ine kopyalamadan doğrudan ağ soketine DMA ile yollar.',
          en: 'Streams disk log segments directly to network sockets via Linux `sendfile` zero-copy.',
        },
      },
      {
        name: 'NVIDIA GPUDirect Storage',
        category: 'AI Infrastructure',
        usage: {
          tr: 'Eğitim verilerini CPU RAM’ine bile uğramadan NVMe SSD’den doğrudan GPU VRAM’ine DMA ile aktarır.',
          en: 'Transfers training datasets directly from NVMe SSDs into GPU memory over PCIe.',
        },
      },
    ],
    prerequisites: ['memory-hierarchy', 'kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'interrupts-io',
        relation: { tr: 'DMA aktarımı bitince CPU’ya donanım kesmesi (Interrupt) gönderir', en: 'DMA signals completion to the CPU via a hardware interrupt' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'cpu', label: { tr: 'CPU (Emir Verir)', en: 'CPU (Issues Cmd)' } },
        { id: 'dma', label: { tr: 'DMA Kontrolcüsü', en: 'DMA Controller' } },
        { id: 'ssd', label: { tr: 'NVMe SSD', en: 'NVMe SSD' } },
        { id: 'ram', label: { tr: 'RAM / Ağ Kartı', en: 'RAM / NIC' } },
      ],
      edges: [
        { id: 'dm1', from: 'cpu', to: 'dma', label: { tr: 'adres + boyut', en: 'addr + len' } },
        { id: 'dm2', from: 'ssd', to: 'dma' },
        { id: 'dm3', from: 'dma', to: 'ram', label: { tr: 'doğrudan aktar', en: 'direct transfer' } },
      ],
      steps: [
        {
          label: { tr: '1. CPU Başlatır', en: '1. CPU Programs DMA' },
          description: { tr: 'CPU sadece kaynak, hedef ve bayt sayısını söyler; başka işlere devam eder.', en: 'CPU writes source, destination, and length, then resumes other work.' },
          activeNodeIds: ['cpu', 'dma'],
          activeEdgeIds: ['dm1'],
        },
        {
          label: { tr: '2. Arka Planda Kopya', en: '2. Bus Transfer' },
          description: { tr: 'DMA veriyi CPU’yu meşgul etmeden PCIe hattından doğrudan RAM’e veya NIC’e taşır.', en: 'DMA streams bytes across PCIe straight into RAM or NIC buffers.' },
          activeNodeIds: ['ssd', 'dma', 'ram'],
          activeEdgeIds: ['dm2', 'dm3'],
        },
      ],
    },
  },
  {
    id: 'simd-vectorization',
    parentId: 'assembly-isa',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'SIMD Vektörleştirme (AVX & NEON)',
      en: 'SIMD Vectorization (AVX & NEON)',
    },
    shortSummary: {
      tr: 'Tek bir CPU komutuyla 1 sayı yerine aynı anda 8 veya 16 sayıyı birden toplama süper gücü.',
      en: 'Processing 8 or 16 numbers in a single CPU clock cycle using wide vector registers.',
    },
    tags: ['simd', 'avx', 'neon', 'vectorization', 'assembly', 'performance'],
    intuition: {
      explanation: {
        tr: 'Normal bir `ADD` komutu `a[0] + b[0]` yapar. **SIMD (Single Instruction, Multiple Data)** ise dev bir tır gibidir: tek bir komutla 8 veya 16 çift sayıyı yan yana koyup hepsini **aynı saat döngüsünde** toplar!',
        en: 'Scalar `ADD` adds two numbers. **SIMD (Single Instruction, Multiple Data)** loads 8 or 16 numbers side-by-side into wide vector registers and adds all of them in a **single instruction**!',
      },
      analogy: {
        title: { tr: 'Tekli Damga vs 16’lı Matbaa Kalıbı', en: 'Single Stamp vs 16-Slot Press' },
        story: {
          tr: '1.000 zarfı tek mühürle damgalamak 1.000 vuruş sürer; 16 mührü tek tahtaya dizip basarsan 63 vuruşta işin biter!',
          en: 'Stamping 16 envelopes at once with one wide wooden block beats tapping one envelope at a time.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'x86 AVX2 (256-bit) / AVX-512 (512-bit) ve ARM NEON (128-bit) vektör register’ları sunar. Derleyiciler (LLVM/GCC `-O3`) temiz döngüleri otomatik vektörleştirir (**Auto-Vectorization**); veri bağımlılığı veya pointer aliasing varsa `restrict` ya da intrinsics gerekir.',
        en: 'x86 AVX2/AVX-512 and ARM NEON execute wide vector ops. Compilers auto-vectorize simple contiguous loops unless hindered by pointer aliasing or complex branching.',
      },
      tradeoffs: {
        tr: 'Veri işleme, ses/video ve JSON ayrıştırmada 4-16x hız verir; ancak dağınık bellek veya dallanan kodda vektörleşemez.',
        en: 'Delivers 4–16x speedups on dense arrays, media, and parsers, yet cannot speed up pointer-chasing code.',
      },
      pitfall: {
        tr: 'Döngü içinde önceki adıma bağımlı hesap veya kontrolsüz `if` dallanması bırakmak derleyicinin Auto-Vectorization yapmasını sessizce engeller.',
        en: 'Loop-carried dependencies or messy branches silently disable compiler auto-vectorization.',
      },
    },
    examples: [
      {
        name: 'simdjson',
        category: 'Parsing',
        usage: {
          tr: 'Saniyede gigabaytlarca JSON dosyasını AVX2/NEON maskeleriyle ayrıştırır.',
          en: 'Parses gigabytes of JSON per second using SIMD structural bitmasks.',
        },
      },
      {
        name: 'NumPy / Polars / DuckDB',
        category: 'Data Science',
        usage: {
          tr: 'Python döngüsü yerine altta C/Rust SIMD vektör çekirdeklerini çalıştırır.',
          en: 'Executes C/Rust SIMD kernels under the hood instead of slow Python loops.',
        },
      },
    ],
    prerequisites: ['assembly-isa', 'cache-locality'],
    crossLinks: [
      {
        targetId: 'branch-prediction',
        relation: { tr: 'SIMD, `if` dallanması yerine vektör bit maskeleriyle hız kazanır', en: 'SIMD replaces branches with branchless bitmasks' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Skaler İşlem (1’er 1’er)', en: 'Scalar (1 by 1)' },
      rightTitle: { tr: 'SIMD Vektör (8’er / 16’şar)', en: 'SIMD Vector (8x–16x)' },
      rows: [
        {
          aspect: { tr: '1000 Toplama İşlemi', en: '1,000 Additions' },
          left: { tr: '1.000 ayrı ADD komutu', en: '1,000 separate ADD ops' },
          right: { tr: '~63–125 vektör ADD komutu', en: '~63–125 wide vector ops' },
        },
        {
          aspect: { tr: 'Gereksinim', en: 'Requirement' },
          left: { tr: 'Herhangi bir bellek düzeni', en: 'Any memory layout' },
          right: { tr: 'Bitişik dizi (Contiguous array)', en: 'Contiguous aligned arrays' },
        },
      ],
    },
  },
  {
    id: 'cuda-warps',
    parentId: 'gpu-parallelism',
    pillarId: 'architecture',
    depth: 3,
    title: {
      tr: 'GPU Çekirdekleri, Warp’lar & VRAM Bant Genişliği',
      en: 'GPU Warps, Tensor Cores & VRAM Bandwidth',
    },
    shortSummary: {
      tr: 'GPU thread’lerinin 32’lik gruplar (Warp) halinde adım atması ve yapay zekada VRAM hızının kritik rolü.',
      en: 'How GPU threads lockstep in 32-thread Warps and why VRAM bandwidth governs AI speed.',
    },
    tags: ['cuda', 'warp', 'vram', 'hbm', 'tensor cores', 'gpu', 'divergence'],
    intuition: {
      explanation: {
        tr: 'Bir GPU’da 10.000 işçi tek başına kafasına göre koşmaz; asker taburları gibi **32’lik mangalar (Warp)** halinde aynı anda aynı adımı atar! Eğer mangadaki 1 kişi bile `if/else` yüzünden sağa, diğer 31 kişi sola dönerse (**Warp Divergence**), tüm manga birbirini beklemek zorunda kalır.',
        en: 'GPU threads march like 32-soldier squads (**Warps**) executing the exact same instruction simultaneously. If one thread takes an `if` branch while 31 take `else` (**Warp Divergence**), the whole squad runs both paths serially!',
      },
      analogy: {
        title: { tr: 'Askeri Yürüyüş Takımı', en: 'Synchronized Marching Band' },
        story: {
          tr: '32 kişilik bando aynı komutla adım attığında muazzam iş çıkarır; ama yarısı başka şarkı çalmak isterse bando ikiye bölünür ve yarı hızda ilerler.',
          en: 'A 32-piece marching band moves fast in lockstep; if half tries playing a different tune, everyone slows down.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'GPU’lar SIMT mimarisi, on-chip paylaşılan hızlı bellek (`Shared Memory`) ve 1-3 TB/sn hızında **HBM VRAM** ile beslenir. LLM çıkarımında (token üretimi) işlem **Compute-Bound** değil çoğu zaman **Memory-Bandwidth-Bound**dur (ağırlıkları VRAM’den çekme hızı sınırlar).',
        en: 'GPUs pair SIMT warps with fast on-chip Shared Memory and terabyte/sec **HBM VRAM**. Notably, LLM token decoding is usually **VRAM-bandwidth-bound**, not compute-bound.',
      },
      tradeoffs: {
        tr: 'Matris boyutlarını Tensor Core bloklarına (16x16) hizalamak ve işlemleri **Kernel Fusion** ile birleştirmek VRAM’e gidiş-gelişi azaltıp 3-5x hız kazandırır.',
        en: 'Fusing GPU kernels (e.g. FlashAttention) keeps intermediate tensors in fast SRAM instead of slow VRAM roundtrips.',
      },
      pitfall: {
        tr: 'PyTorch/CUDA kodunda her küçük işlem arasında `.cpu()` veya `.item()` çağırmak CPU-GPU senkronizasyon duvarı örüp GPU’yu %90 boş bekletir.',
        en: 'Calling `.item()` or `.cpu()` inside a GPU training loop forces full CPU-GPU sync stalls.',
      },
    },
    examples: [
      {
        name: 'FlashAttention',
        category: 'AI Optimization',
        usage: {
          tr: 'Attention matrisini yavaş VRAM yerine GPU’nun hızlı SRAM önbelleğinde bloklayarak LLM’leri 2-4x hızlandırır.',
          en: 'Tiles attention inside on-chip SRAM to avoid huge VRAM read/write bottlenecks.',
        },
      },
      {
        name: 'Triton / CUDA Kernels',
        category: 'GPU Compilers',
        usage: {
          tr: 'Özel yapay zeka katmanlarını doğrudan warp ve shared memory düzeyinde optimize eder.',
          en: 'Compiles Python-like tensor kernels directly down to warp-efficient GPU machine code.',
        },
      },
    ],
    prerequisites: ['gpu-parallelism'],
    crossLinks: [
      {
        targetId: 'attention-kvcache',
        relation: { tr: 'LLM token üretimi doğrudan GPU VRAM bant genişliğine bağlıdır', en: 'LLM token generation speed is governed by GPU VRAM bandwidth' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'vram', label: { tr: 'HBM VRAM (~TB/s)', en: 'HBM VRAM (~TB/s)' } },
        { id: 'sram', label: { tr: 'On-Chip Shared Mem', en: 'On-Chip Shared Mem' } },
        { id: 'warp', label: { tr: '32-Thread Warp / Tensor', en: '32-Thread Warp / Tensor' } },
      ],
      edges: [
        { id: 'gp1', from: 'vram', to: 'sram', label: { tr: 'büyük bloklar', en: 'coalesced load' } },
        { id: 'gp2', from: 'sram', to: 'warp', label: { tr: 'paralel hesap', en: 'SIMT math' } },
      ],
      steps: [
        {
          label: { tr: '1. Toplu Yükle', en: '1. Coalesced Load' },
          description: { tr: 'Ağırlıklar ve veriler VRAM’den tek seferde hizalı bloklar halinde çekilir.', en: 'Loads aligned blocks from HBM VRAM into fast on-chip SRAM.' },
          activeNodeIds: ['vram', 'sram'],
          activeEdgeIds: ['gp1'],
        },
        {
          label: { tr: '2. Kilit Adımla Hesapla', en: '2. Lockstep Compute' },
          description: { tr: 'Warp içindeki 32 thread ve Tensor birimleri matrisi paralel çarpar.', en: '32-thread warps and Tensor Cores compute tiles in lockstep.' },
          activeNodeIds: ['warp'],
          activeEdgeIds: ['gp2'],
        },
      ],
    },
  },
];

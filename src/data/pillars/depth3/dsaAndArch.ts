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
        tr: 'Bir dinamik listeye arka arkaya yeni öğeler eklerken çoğu ekleme anında biter, çünkü listenin sonunda zaten ayrılmış boş yer vardır. Ancak o boşluk tamamen dolduğunda sistem bellekte daha büyük bir alan açıp eski tüm öğeleri oraya taşımak zorunda kalır; işte o tek an diğerlerine göre çok ağır görünür.\n\nEğer yer her dolduğunda kapasiteyi küçük bir miktar yerine her seferinde **iki katına** çıkarırsak, bu pahalı taşıma adımı giderek çok daha seyrek yaşanır. Milyonuncu öğeye geldiğimizde o nadir kopyalama maliyetini yaptığımız tüm ucuz eklemelere böldüğümüzde, öğe başına düşen uzun vadeli ortalama maliyet yine sabit kalır.\n\n**Amortize Analiz**, zaman zaman pahalı bakım gerektiren ama çoğu zaman ucuz çalışan yapıların uzun vadedeki gerçek maliyetini görerek tek bir sıçrama yüzünden yanlış karar vermemizi önler.',
        en: 'When appending items to a growable list, almost every step finishes immediately because spare slots sit waiting at the end. Once those slots fill up, however, the runtime must allocate a bigger block and move every existing item over—making that single step look startlingly expensive.\n\nYet if capacity **doubles** each time it fills, those costly moves happen further and further apart. Spreading the total moving cost across all the cheap appends before and after it leaves the long-run average cost per item flat.\n\n**Amortized Analysis** measures this long-term average over a sequence of operations so engineers judge a structure by its steady pace rather than overreacting to rare resize spikes.',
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
        tr: '**Üç Biçimsel Kanıt Yöntemi (Aggregate, Accounting & Potential Methods):** Amortize analiz olasılıksal Average-Case’ten farklı olarak **en kötü durumdaki bir işlem dizisinin** toplam maliyetini adım sayısına böler. Bunu kanıtlamak için toplam maliyeti doğrudan bölen **Aggregate Method**, ucuz adımlarda gelecekteki pahalı adım için kredi biriktiren **Accounting Method** ve veri yapısının durum enerjisini ölçen **Potential Method** kullanılır.\n\n**Geometrik 2x Büyüme vs. Doğrusal Büyüme (Geometric vs. Linear Growth Math):** `N` öğe eklenirken kapasite `1, 2, 4, ..., N/2` noktalarında ikiye katlanırsa toplam kopyalama sayısı `< N`, toplam yazma `2N` altında kalarak öğe başına amortize `O(1)` verir. Buna karşılık her taşmada sabit `+k` yuva ekleyen doğrusal büyüme `k + 2k + ... + N` kopyalama üreterek toplam maliyeti `O(n²)`’ye çökertir.\n\n**Kuyruk Gecikmesi ve Ön Tahsis (Tail Latency Spikes & Pre-Allocation):** Amortize `O(1)` garantisi, tekil bir yeniden boyutlandırma anındaki `O(n)` duraksamayı ortadan kaldırmaz. Oyun kare döngüleri, ses işleme veya düşük gecikmeli API’lerde p99 sıçramasını ve GC baskısını sıfırlamak için boyut biliniyorsa baştan `Vec::with_capacity(n)`, `reserve(n)` veya `make([]T, 0, n)` ile ön tahsis yapılır.',
        en: '**Three Formal Proof Techniques (Aggregate, Accounting & Potential):** Unlike probabilistic average-case bounds, amortized analysis divides the **worst-case total cost** of an operation sequence by its length. Three formal methods prove it: the **Aggregate Method** (summing total work directly), the **Accounting Method** (banking surplus "credits" on cheap ops to pay for future resizes), and the **Potential Method** (tracking stored structural energy).\n\n**Geometric 2x Growth vs. Linear Expansion:** Appending `N` items with geometric `2x` doubling triggers copies at `1, 2, 4, ..., N/2`, summing to `< N` copies and `< 2N` total writes—amortized `O(1)` per append. Linearly adding a fixed `+k` slots per overflow copies `k + 2k + ... + N` items, degrading total runtime to `O(n²)`.\n\n**Tail-Latency Spikes & Capacity Pre-Allocation:** Amortized `O(1)` still permits occasional single-call `O(n)` pauses during a million-item resize or rehash. In real-time game loops, audio callbacks, or low-latency services, pre-allocating upfront via `Vec::with_capacity(n)`, `reserve(n)`, or `make([]T, 0, n)` eliminates resize hitches and GC churn.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Dinamik dizi (Vector/Slice), Hash Tablosu rehashing veya Splay Tree gibi nadiren pahalı bakım yapan ama genelde çok hızlı çalışan yapıların toplam verimini değerlendirirken kullan.',
          en: 'Use amortized reasoning when evaluating structures with rare maintenance spikes—such as dynamic arrays, hash-table rehashing, or incremental compaction.',
        },
        avoidWhen: {
          tr: 'Her tekil isteğin katı bir p99/maksimum gecikme bütçesine (Hard Real-Time, ör. <1 ms oyun karesi veya yüksek frekanslı ticaret) uyması gerekiyorsa tek bir `O(n)` resize riskini bile göze alma; baştan `reserve` ile sabit kapasite ayır.',
          en: 'Avoid relying on amortized guarantees for hard real-time tail latency (e.g. audio callbacks, HFT); pre-allocate upfront with `reserve()` to eliminate `O(n)` spikes.',
        },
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
        tr: 'Bir yıl boyunca kaydedilmiş günlük satışlar arasından en yüksek beş günlük toplamı bulmak istediğini düşün. Her gün için durup beş sayıyı en baştan tekrar toplarsan, aradaki dört günü her adımda boşuna yeniden saymış olursun ve liste büyüdükçe işlem katlanır.\n\n**Kayan Pencere (Sliding Window)** bu tekrarı ortadan kaldırır: çerçeveyi bir adım sağa kaydırırken **soldan dışarı düşen tek günü çıkar, sağdan içeri giren tek günü ekle!** Ortadaki günler zaten toplamın içinde olduğu için hesap anında güncellenir. **İki İşaretçi (Two Pointers)** ise dizinin iki ucundan birbirine doğru yürüyen veya aynı yönde farklı hızlarla ilerleyen iki imleç kullanarak iç içe aramaları tek düz geçişe indirir.\n\nBu iki kardeş yaklaşım sayesinde, büyük veri dizilerinde ve metinlerde yavaş kalacak pek çok problem tek bir akıcı taramada çözüme kavuşur.',
        en: 'Imagine finding the highest 5-day sales stretch across an entire year of daily numbers. Starting over and re-adding five days from scratch at every position wastes huge effort recounting the overlapping middle days again and again.\n\nThe **Sliding Window** technique eliminates that waste: as the frame shifts one day right, **subtract the single day leaving on the left and add the single day entering on the right**. Meanwhile, **Two Pointers** moves two cursors across a sequence—either converging from both ends or pacing at fast and slow speeds—to replace nested scans with one smooth pass.\n\nTogether, these twin techniques turn sluggish brute-force searches over arrays and strings into fast single-pass solutions.',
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
        tr: '**İki İşaretçi Desenleri (Converging & Fast/Slow Pointers):** Two Pointers iki temel biçimde uygulanır: sıralı dizilerde `left = 0` ve `right = n - 1` uçlarından merkeze daralan yaklaşım (ör. Two-Sum Sorted, konteyner alanı) ve aynı yönde ilerleyen `slow/fast` işaretçileriyle yerinde dizi tekilleştirme veya bağlı listede **Floyd’s Tortoise & Hare** döngü tespiti.\n\n**Monotonik Kayan Pencere Değişmezi (Sliding Window Invariant & Amortized O(n)):** Değişken boyutlu pencerede `R` imleci her adımda sağa ilerleyip pencere durumunu (`sum`, frekans haritası) günceller; pencere kısıtı bozulduğunda `while` döngüsüyle `L` sağa çekilerek geçersiz öğeler çıkarılır. Hem `L` hem `R` asla geri dönmediği için her öğe en fazla 1 kez girip 1 kez çıkar ve toplam süre kesin `O(n)`, ek bellek `O(1)` (veya alfabe boyutu) kalır. Negatif sayılar içeren toplam sorularında monotonluk bozulduğundan Prefix Sum + Hash Map gerekir.\n\n**Ağ Akış Kontrolü ve Hız Sınırlama (TCP Flow Control & Rate Limiting):** Bu mekanizma yalnızca dizi sorularıyla sınırlı değildir: **TCP Sliding Window** karşıdan ACK gelmeden yolda tutulabilecek bayt miktarını yönetir; **Redis Sorted Set** tabanlı Sliding Window Rate Limiter ise sabit dakika sınırlarındaki ani trafik sıçramalarını engelleyerek son 60 saniyeyi hassas biçimde sınırlar.',
        en: '**Two-Pointer Patterns: Converging & Fast/Slow:** Two Pointers splits into two idioms: opposite-end converging `left`/`right` cursors on sorted arrays (e.g., sorted pair-sum, container water), and same-direction `slow`/`fast` cursors for in-place deduplication or **Floyd’s Tortoise & Hare** cycle detection.\n\n**Sliding Window Invariants & Strict O(n) Bounds:** In a variable-size window over `[L, R]`, `R` advances one element per step and updates window state (`sum`, character counts). Whenever the invariant breaks, a `while` loop advances `L` to drop stale elements until validity returns. Because neither `L` nor `R` ever moves backward, each item enters and exits at most once (`O(n)` time, `O(1)` space)—though negative numbers break monotonicity and require Prefix Sums + Hash Maps.\n\n**Production Systems: TCP Flow Control & API Rate Limiters:** Beyond array algorithms, **TCP Flow Control** uses a sliding byte window to keep multiple packets in flight ahead of ACKs, and Redis Sorted Set **Sliding Window Rate Limiters** enforce smooth rolling 60-second quotas without minute-boundary bursts.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sıralı dizilerde çift/üçlü arama, yerinde (in-place) dizi sıkıştırma ve pozitif sayılı dizilerde veya metinlerde ardışık alt dizi/pencere koşullarını `O(n)`’de çözmek istediğinde kullan.',
          en: 'Use on sorted arrays for pair/triplet matching, in-place deduplication, or contiguous subarray/substring problems with monotonic validity conditions.',
        },
        avoidWhen: {
          tr: 'Dizide negatif sayılar varsa ve hedef toplam içeren alt dizi arıyorsan klasik Sliding Window çalışmaz (pencere büyüyünce toplam azalabileceği için monotonic kural bozulur; Prefix Sum + Hash Map kullan).',
          en: 'Avoid classic Sliding Window on subarray-sum problems containing negative numbers—window monotonicity breaks, so switch to Prefix Sums + Hash Map.',
        },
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
        tr: 'Bir hava durumu listesinde her gün için "kendisinden daha sıcak ilk gün kaç gün sonra gelecek?" sorusunu yanıtlamak istediğini düşün. Her gün durup ileriye doğru tek tek kontrol etmek büyük listelerde çok yavaş kalır.\n\n**Monotonik Stack**, bu işi tek yürüyüşte bitirmek için yığının içindeki düzeni her zaman tek yönlü (ya hep azalan ya hep artan) tutar. Bekleyen daha serin günler yığının tepesinde sıralı beklerken bugün daha sıcak bir gün gelirse, bekleyen günlerin aradığı cevap artık kesinleşmiş demektir: cevaplarını hemen not edip onları yığından çıkarırsın!\n\nHer gün yığına en fazla bir kez girip bir kez çıkabildiği için, karmaşık ileri geri aramalara hiç gerek kalmadan tüm liste tek akışta çözülmüş olur.',
        en: 'Suppose for every day in a forecast you want to know how many days until a warmer temperature arrives. Scanning forward from each day individually gets painfully slow as the forecast grows.\n\nA **Monotonic Stack** finishes in one pass by keeping items inside the stack strictly ordered in one direction (always rising or always falling). Cooler unresolved days wait stacked in order; the moment a warmer day shows up, those cooler days waiting on top have found their match—so you record their answers right away and pop them out!\n\nBecause every item can enter the stack at most once and leave at most once, the entire sequence resolves in a single clean sweep.',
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
        tr: '**İndeks Saklama ve Çift Yönlü Deque Varyantı (Index Storage & Monotonic Deque):** Monotonik Stack içinde ham değerler yerine neredeyse her zaman **dizi indeksleri** tutulur; böylece hem `arr[idx]` değeri okunur hem de `currentIdx - poppedIdx` ile aradaki gün/genişlik mesafesi hesaplanır. İki ucu açık **Monotonic Deque** ise baştan pencere dışı kalan eski indeksleri atarken sondan monotonikliği koruyarak kayan pencere maksimumunu takip eder.\n\n**Amortize Doğrusallık ve Döngü İşleyişi (Amortized O(n) Resolution):** Azalan Monotonik Stack’te her `i` adımında `while (stack.length && arr[i] > arr[stack.top()])` döngüsü tepedeki küçük indeksleri çıkarıp onların "sonraki büyük elemanını" `i` olarak işler ve ardından `i`’yi yığına ekler. İç içe döngü gibi görünse de her indeks ömrü boyunca yalnızca 1 kez push ve 1 kez pop edildiğinden toplam işlem sayısı `<= 2n` (`O(n)`) kalır.\n\n**Klasik Uygulamalar ve Heap Karşılaştırması (Histogram Area & Stream Window Max):** Bu yapı histogramdaki en büyük dikdörtgen alanı (Largest Rectangle in Histogram), borsa kırılım süresi (Stock Span) ve Flink/Spark akış sistemlerinde kullanılır. Kayan pencere maksimumunda Heap `O(n log k)` maliyet üretirken Monotonic Deque saf `O(n)` hız sunar.',
        en: '**Storing Indices & the Monotonic Deque Variant:** A Monotonic Stack almost always stores **array indices** rather than raw values, giving access to both `arr[idx]` and positional widths (`currentIdx - poppedIdx`). Extending to a double-ended **Monotonic Deque** drops expired front indices outside a sliding window while enforcing monotonic order at the back.\n\n**Amortized O(n) Loop Bounds:** In a decreasing Monotonic Stack, each index `i` runs `while (stack.notEmpty() && arr[i] > arr[stack.peek()])`, popping smaller elements and resolving their "next greater" answer to `i` before pushing `i`. Despite the inner `while`, each index enters and leaves at most once—capping total operations at `<= 2n` (`O(n)`).\n\n**Histogram Geometry & Streaming Window Max vs. Heaps:** Monotonic stacks power Largest Rectangle in Histogram, financial Stock Span indicators, and stream window tracking (Flink/Spark), where a Monotonic Deque beats a Heap’s `O(n log k)` window-max cost with strict `O(n)` throughput.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bir dizide her öğe için "sonraki/önceki ilk büyük veya küçük eleman", histogram alanı ya da kayan pencere maksimum/minimumunu `O(n)` zamanda bulman gerektiğinde kullan.',
          en: 'Use whenever computing "next/previous greater or smaller element", largest histogram rectangles, or `O(n)` sliding-window max/min queries.',
        },
        avoidWhen: {
          tr: 'Sadece en büyük tek öğeyi veya dinamik olarak eklenip silinen öğeler arasında genel `k.` en büyük elemanı arıyorsan Monotonik Stack yerine Heap (Priority Queue) veya Dengeli Ağaç kullan.',
          en: 'Avoid when you need arbitrary k-th order statistics or dynamic priority extraction outside a sliding window—use a Heap or Balanced BST.',
        },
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
        tr: 'Bir Hash tablosunda sınırsız çeşitlilikteki anahtarları sonlu sayıdaki rafa yerleştirirken, iki farklı anahtarın şans eseri aynı rafa düşmesi (**Çakışma / Collision**) kaçınılmazdır. Bu çakışmayı yönetmenin iki temel okulu vardır.\n\nİlk yöntem olan **Zincirleme (Separate Chaining)**, her rafın arkasına küçük bir ek liste asar; aynı numaraya denk gelen anahtarlar o rafın listesinde yan yana durur. İkinci yöntem olan **Açık Adresleme (Open Addressing)** ise hiç ek liste açmaz; hedeflenen raf doluysa hemen yanındaki bir sonraki rafa, o da doluysa bir sonrakine bakarak ilk boş yuvaya yerleşir.\n\nİkisi de veriye çok hızlı ulaşsa da, tüm öğeleri tek bir düz rafta yan yana tutan açık adresleme modern işlemcilerin bellek okuma alışkanlıklarıyla çok daha uyumlu çalışır.',
        en: 'When mapping countless possible keys into a finite number of buckets, two different keys will inevitably land on the same slot (**Collision**). Hash tables resolve those ties through two main designs.\n\nThe first approach, **Separate Chaining**, hangs a small extra list off each bucket so colliding keys share that spot together. The second, **Open Addressing**, uses no separate lists at all: if the target slot is busy, it steps to the next slot, and the next, until an empty spot opens up inside the same flat table.\n\nAlthough both designs keep lookups fast, packing all keys inside one flat array lets Open Addressing take full advantage of how modern hardware reads adjacent memory.',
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
        tr: '**Separate Chaining ve Ağaç Geri Dönüşü (Chaining & Treeification Fallback):** Separate Chaining (Java `HashMap`, C++ `std::unordered_map`) her kova işaretçisinden heap düğümlerine bağlanır; doluluk oranı (`Load Factor`) `1.0`’ı geçse bile çalışmayı sürdürür. Java 8+, tek kovadaki zincir uzunluğu 8’i aştığında zinciri Red-Black Tree’ye dönüştürerek en kötü durum Hash DoS riskinde bile `O(log n)` erişim sağlar.\n\n**Open Addressing, Kümelenme ve Tombstone Silme (Flat Probing, Clustering & Tombstones):** Open Addressing (Python `dict`, Rust `hashbrown`, Abseil `flat_hash_map`) tüm çiftleri bitişik dizide tutar; komşu yuvaları yoklamak çoğu zaman tek bir 64-byte Cache Line içinde kalır. Ardışık dolu yuvaların uzamasını (**Primary Clustering**) önlemek için Robin Hood mesafe dengeleme veya SIMD etiket taraması kullanılır; silinen yuvayı doğrudan `EMPTY` yapmak arama zincirini koparacağından silmede **Tombstone** işareti bırakılır.\n\n**Doluluk Eşiği ve Pointer Kararlılığı (Load Factor Ceiling & Pointer Stability):** Open Addressing bellek yoğunluğunda ve L1 hızında üstündür, ancak Load Factor `~0.85`’i aşarsa tarama uzar ve tablo büyüyünce öğeler taşındığından **Pointer Stability** korunamaz. Büyük nesnelerde veya dışarıdan eleman adresi tutuluyorsa Chaining daha güvenlidir.',
        en: '**Separate Chaining & Treeification Fallbacks:** Separate Chaining (Java `HashMap`, C++ `std::unordered_map`) links heap-allocated bucket chains and remains functional even past `Load Factor > 1.0`. To defend against colliding-key DoS attacks, Java 8+ converts buckets exceeding 8 nodes into Red-Black Trees for `O(log n)` worst-case bounds.\n\n**Open Addressing, Primary Clustering & Tombstone Deletion:** Open Addressing (Python `dict`, Rust `hashbrown`, Abseil `flat_hash_map`) keeps entries inside one contiguous array so probing neighbors typically hits the same 64-byte Cache Line. Modern maps curb **Primary Clustering** via Robin Hood distance balancing or SIMD metadata tags, and mark deletions with **Tombstones** because clearing a slot to `EMPTY` would sever probe chains for later keys.\n\n**Load-Factor Limits & Pointer Stability:** Open Addressing wins on memory compactness and L1 cache throughput up to ~85% load, yet invalidates slot references on resize. Separate Chaining preserves **Pointer Stability** across inserts and handles very large payloads or heavy deletions gracefully.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Küçük-orta boyutlu anahtar/değerlerde maksimum RAM verimliliği ve CPU Cache hızı istiyorsan Open Addressing (`flat_hash_map`, Rust `HashMap`); büyük nesnelerde pointer kararlılığı ve silme-yoğun yüklerde kolaylık gerekiyorsa Separate Chaining seç.',
          en: 'Choose Open Addressing (`flat_hash_map`, Rust `HashMap`) for peak cache locality and compact RAM; choose Separate Chaining when you need pointer stability or heavy deletes on large entries.',
        },
        avoidWhen: {
          tr: 'Open Addressing tablosunu `%85–90` doluluğun üstünde yeniden boyutlandırmadan kullanma (arama süresi katlanır) ve asla dışarıda flat haritanın iç eleman adresini saklama.',
          en: 'Avoid running Open Addressing past ~85–90% load factor without resizing, and never hold raw pointers into flat hash tables across inserts.',
        },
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
        tr: 'Normal bir İkili Arama Ağacına sayıları küçükten büyüğe sırayla eklersen her yeni sayı bir öncekinin sağ koluna takılır. Sonuçta dallı budaklı dengeli bir ağaç yerine tek yöne uzamış uzun bir zincir oluşur ve aradığın sayıyı bulmak baştan sona yürümek kadar yavaşlar.\n\n**AVL** ve **Red-Black Ağaçları** bu tek taraflı sarkmayı kendi başlarına düzelten dengeli ağaçlardır. Bir dal diğerinden fazla uzadığı anda ağaç birkaç bağlantıyı sağa veya sola **döndürerek** küçük-büyük sıralama kuralını hiç bozmadan kolları tekrar yakın yüksekliğe çeker.\n\nBu otomatik dengeleme sayesinde veriler hangi sırayla gelirse gelsin ağaç daima alçak ve yayvan kalır; milyonlarca kayıt arasında bile ekleme, silme ve arama daima az sayıda adımda tamamlanır.',
        en: 'If you insert numbers in sorted order into a plain Binary Search Tree, every new key hangs off the right side. Instead of a wide, branching tree, you end up with a tall skinny chain—and searching drops right back to walking one item at a time.\n\n**AVL** and **Red-Black Trees** heal that lopsidedness automatically. Whenever one side grows noticeably deeper than the other, the tree performs quick local **rotations** that keep the sorted left-and-right order intact while pulling branch heights back into balance.\n\nNo matter what order data arrives in, the tree stays short and wide—keeping lookups, insertions, and deletions fast even across millions of keys.',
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
        tr: '**Denge Değişmezleri: AVL Katılığı vs. Red-Black Kuralları (Strict vs. Relaxed Invariants):** Her iki yapı `sol < düğüm < sağ` düzenini ve `O(log n)` yüksekliği korur. **AVL Tree** her düğümde `|h(sol) - h(sağ)| <= 1` şartını dayatarak maksimum yüksekliği `~1.44 log₂ n` ile sınırlar; **Red-Black Tree** ise Kırmızı/Siyah renk kurallarıyla kökten yaprağa en uzun yolun en kısa yolun `2x`’ini geçmemesini garanti eder.\n\n**Ağaç Rotasyonları ve Bakım Maliyeti (LL/RR/LR/RL Rotations & Recoloring):** Denge bozulduğunda `O(1)` işaretçi değişimi yapan **LL, RR, LR ve RL Rotasyonları** ağacı düzeltir. AVL daha basık olduğu için aramalarda 1–2 adım daha hızlıdır ama tek bir silme köke kadar `O(log n)` rotasyon tetikleyebilir; Red-Black ise çoğu dengeyi ucuz renk değişimiyle (Recoloring) emip eklemede en fazla `2`, silmede en fazla `3` rotasyon yapar.\n\n**Üretim Kullanımları: RAM İçi Haritalar vs. Disk B+Tree (In-Memory Maps vs. Disk Storage):** Yazma ve güncellemenin yoğun olduğu bellek içi yapılarda (`std::map`, Java `TreeMap`, Linux CFS işlem zamanlayıcısı) sınırlı rotasyon maliyeti nedeniyle **Red-Black Tree** standarttır; okuma ağırlıklı bellek indekslerinde AVL öne çıkar. Disk/SSD üzerinde ise ikili ağaçlar yerine çok dallı **B+Tree** kullanılır.',
        en: '**Balance Invariants: Strict AVL vs. Relaxed Red-Black:** Both preserve the BST invariant (`left < node < right`) at `O(log n)` height. **AVL Trees** enforce `|height(left) - height(right)| <= 1` at every node (capping height at `~1.44 log₂ n`), while **Red-Black Trees** enforce color rules ensuring the longest root-to-leaf path never exceeds `2x` the shortest.\n\n**Tree Rotations & Rebalancing Costs:** When inserts or deletes tilt balance, `O(1)` pointer swaps (**LL/RR/LR/RL Rotations**) restore structure. AVL’s tighter balance shaves 1–2 comparisons off lookups, yet a single deletion can cascade `O(log n)` rotations up to the root; Red-Black absorbs most updates via bit recoloring, requiring at most `2` rotations per insert and `3` per delete.\n\n**Production Selection: In-Memory Ordered Maps vs. Disk B+Trees:** Write-heavy in-memory structures (`std::map`, Java `TreeMap`, Linux CFS scheduler) standardize on **Red-Black Trees** for bounded update overhead, whereas read-dominated in-memory lookups favor AVL. On SSDs and disks, binary trees yield to high-fanout **B+Trees**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'RAM içinde anahtarları her an sıralı tutman, `lower_bound` / aralık taraması yapman ve en kötü durum `O(log n)` garantisi alman gerektiğinde (okuma ağırlıklıysa AVL, yazma/güncelleme ağırlıklıysa Red-Black) kullan.',
          en: 'Use in RAM when keys must stay sorted for `lower_bound` or range scans with strict `O(log n)` worst-case bounds (AVL for read-heavy, Red-Black for write-heavy).',
        },
        avoidWhen: {
          tr: 'Sıralama ve aralık sorgusuna ihtiyacın yoksa `O(1)` Hash Map’e geç (gereksiz `O(log n)` ödeme); veri RAM yerine diskte/SSD’de yaşıyorsa 2-dallı ağaç yerine çok dallı B+Tree kullan.',
          en: 'Avoid `TreeMap` when you only need exact lookups (Hash Maps are O(1)); avoid binary trees on disk/SSD storage where high-fanout B+Trees minimize page I/O.',
        },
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
        tr: 'Arama çubuğuna bir kelimenin ilk iki harfini yazdığın anda uygulamanın sana milyonlarca seçenek arasından anında tamamlama önerileri sunması nasıl mümkün olur? Standart bir anahtar-değer tablosu yalnızca tam kelimeleri tanır; yarım bırakılmış bir başlangıçla eşleşen tüm kelimeleri kolayca listeleyemez.\n\n**Trie (Önek Ağacı)**, kelimeleri bütün halinde saklamak yerine harf harf ortak dallara ayırır. Aynı başlangıcı paylaşan kelimeler ağacın tepesinde tek bir ortak gövdede ilerler ve yalnızca harflerin ayrıldığı noktada yeni dallara bölünür. Sen ilk birkaç harfi yazdığında arama doğrudan o noktaya iner ve yalnızca o daldan sarkan alt kelimeleri toplar.\n\nBu sayede sözlükte on bin değil yüz milyon kelime bile olsa başka harflerle başlayan kelimelere hiç dokunulmaz; arama süresi yalnızca yazdığın kelimenin uzunluğuna bağlı kalır.',
        en: 'How does a search box suggest matching words the instant you type the first two letters, without scanning millions of unrelated dictionary entries? A regular lookup table only recognizes complete keys; it cannot quickly pull everything sharing a partial start.\n\nA **Trie (Prefix Tree)** stores words character-by-character along shared branches instead of keeping isolated strings. Words with the same opening letters walk down one shared stem and fork only where their letters diverge. As you type a prefix, the search steps straight to that fork and gathers only the branches hanging below it.\n\nBecause unrelated branches are skipped completely, lookup time depends only on the length of the word you type—never on how many millions of words sit in the dictionary.',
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
        tr: '**Karakter Kenarları ve O(L) Zaman Bağımsızlığı (Character Edges & O(L) Bounds):** Trie’da kökten her çocuğa geçiş tek bir karakteri (veya biti) temsil eder ve kelime bitimlerinde `isTerminal` bayrağı ile yük/frekans tutulur. Ekleme, tam arama ve önek eşleme `O(L)` sürede (`L` = anahtar uzunluğu) çalışır; yani toplam anahtar sayısı `N`’den bağımsızdır ve hash çakışması yaşamaz.\n\n**Düğüm Bellek Patlaması ve Radix Sıkıştırması (Sparse Child Arrays & Radix Compression):** Her düğüme 26 veya 256 elemanlı sabit işaretçi dizisi ayırmak seyrek dallarda düğüm başına `~1–2 KB` gibi dev RAM israfı yaratır. Üretim yapıları çocukları yalnızca dolu anahtarlar için küçük sıralı dizilerde/haritalarda saklar veya tek çocuklu zincirleri tek kenarda birleştiren **Radix Tree (Patricia Trie)** yapısına geçerek düğüm sayısını ve Cache Miss’leri %90 azaltır.\n\n**HTTP Yönlendirme ve IP CIDR Tabloları (URL Routers & Longest Prefix Match):** Önek ağaçları otomatik tamamlama ve yazım denetiminin ötesinde, Go/Fastify web framework’lerinin sıfır tahsisli URL yönlendiricilerinde (`/api/v1/users/:id`) ve omurga ağ yönlendiricilerinin **Longest Prefix Match (IP CIDR)** tablolarında standart olarak kullanılır.',
        en: '**Character Transitions & Dictionary-Independent O(L) Lookup:** Each Trie edge represents a single character (or bit), with `isTerminal` flags marking complete keys at ending nodes. Insert, exact search, and prefix queries run in `O(L)` time (`L` = key length), completely independent of total dictionary size `N` and immune to hash collisions.\n\n**Sparse Node Bloat & Radix Path Compression:** Allocating a fixed 256-slot child pointer array per node wastes `~1–2 KB` per node on sparse branches. Production Tries replace fixed arrays with compact sorted child lists/maps or merge single-child chains into multi-character edges via a **Radix Tree (Patricia Trie)**, cutting node footprints and cache misses by up to 90%.\n\n**Production Routing: HTTP Frameworks & IP CIDR Tables:** Beyond autocomplete and spellcheckers, compressed Tries power zero-allocation HTTP URL routers (`/api/v1/users/:id` in Go/Fastify) and network router **Longest Prefix Match** IP CIDR forwarding tables.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Otomatik tamamlama (`startsWith`), sözlük/yazım denetimi, URL yol eşleme veya IP CIDR en uzun önek eşleştirmesi gibi önek (prefix) tabanlı sorgularda kullan.',
          en: 'Use for prefix-driven workloads: autocomplete (`startsWith`), spellcheck dictionaries, HTTP route matching, and IP CIDR longest-prefix routing.',
        },
        avoidWhen: {
          tr: 'Sadece tam anahtar eşleşmesi arıyorsan (`map.get(key)`) veya anahtarların hiç ortak öneki yoksa Trie yerine daha az bellek harcayan Hash Map veya B+Tree kullan.',
          en: 'Avoid plain Tries when you only need exact full-key lookups or keys share no prefixes—a Hash Map or B+Tree uses far less RAM.',
        },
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
        tr: 'Masadaki on binlerce karışık kâğıdı tek seferde sıraya dizmeye çalışmak bunaltıcıdır; oysa **Böl ve Yönet (Divide & Conquer)** stratejisi büyük karmaşayı zahmetsiz küçük parçalara böler. İki ünlü sıralama yöntemi bu fikri farklı yönlerden uygular.\n\n**MergeSort** kâğıtları en küçük tekli parçalara bölünene kadar ikiye ayırır, sonra zaten sıralı olan iki desteyi en öndeki iki kâğıdı karşılaştırıp fermuar gibi birleştirerek büyütür. **QuickSort** ise bir kâğıdı sınır taşı (**Pivot**) seçer, ondan küçükleri sola büyükleri sağa toplayıp her iki tarafı kendi yerinde aynı yöntemle düzenler.\n\nModern programlama dillerinin çoğu ise gerçek hayattaki listelerin çoğunlukla kısmen sıralı gelmesinden yararlanan ve iki yaklaşımın en iyi yanlarını harmanlayan **Timsort** ile çalışır.',
        en: 'Trying to sort ten thousand shuffled pages in one giant sweep is overwhelming, whereas **Divide & Conquer** breaks the mess into effortless tiny pieces. Two classic sorting algorithms apply that strategy from opposite angles.\n\n**MergeSort** splits the pile in half repeatedly until single items remain, then zips pairs of already-sorted piles back together by only comparing their front items. **QuickSort** chooses one reference item (**Pivot**), partitions everything smaller to the left and larger to the right in place, and repeats on both sides.\n\nMost modern language runtimes go one step further with **Timsort**, a hybrid that spots naturally sorted runs in real-world data and merges them cleanly.',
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
        tr: '**Karşılaştırmalı Alt Sınır ve Kararlılık Farkı (O(n log n) Bound, In-Place vs. Stability):** Karşılaştırma tabanlı sıralamanın bilgi-teorik alt sınırı `O(n log n)`dir. **MergeSort** kesin `O(n log n)` en kötü durum garantisi ve **Kararlılık (Stability** — eşit anahtarların orijinal göreli sırasını koruma) verirken `O(n)` ek tampon bellek ister; **QuickSort** ise `O(log n)` yığınla yerinde çalışır ve ardışık dizi erişimiyle L1 Cache’te parlar.\n\n**Pivot Bozulması, Introsort ve Timsort Birleştirme (Pivot Guards, Introsort & Natural Runs):** Naif QuickSort sıralı girdide ilk elemanı pivot alırsa `O(n²)`’ye çöker; bu yüzden üretimde **Median-of-3 / Rastgele Pivot** veya özyineleme derinliği `2 log n`’i geçince otomatik `HeapSort`’a dönen **Introsort** (C++ `std::sort`) kullanılır. **Timsort** (Python, Java) ise dizideki doğal sıralı parçaları (**Runs**) tespit eder, minik parçaları Insertion Sort ile büyütüp kararlı biçimde birleştirir.\n\n**Disk Dökülmeli Sıralama ve Çoklu Seçim (External MergeSort vs. Counting/Quickselect):** Veritabanı `ORDER BY` sorguları `work_mem` RAM sınırını aştığında ardışık disk I/O yapan **External MergeSort** rakipsizdir; buna karşılık dar tam sayı aralıklarında `O(n)` Counting/Radix Sort, yalnızca en büyük `K` öğe içinse `O(n log K)` Heap veya `O(n)` Quickselect seçilir.',
        en: '**Lower Bounds, Memory Footprint & Stability:** General comparison sorts hit an `O(n log n)` lower bound. **MergeSort** guarantees `O(n log n)` worst-case time and **Stability** (preserving original order among equal keys) at `O(n)` auxiliary buffer cost, whereas **QuickSort** partitions in-place using `O(log n)` stack space with superior CPU cache locality.\n\n**Adversarial Pivots, Introsort & Timsort Runs:** Picking index `0` as pivot collapses naive QuickSort to `O(n²)` on sorted inputs. Production engines prevent this via **Median-of-3 / Random Pivots** or **Introsort** (C++ `std::sort`, falling back to `HeapSort` past `2 log n` depth). **Timsort** (Python, Java) detects pre-sorted **Runs** in real data, pads short runs with Insertion Sort, and merges stably.\n\n**External Disk Sorting & Non-Comparison Alternatives:** When SQL `ORDER BY` or Spark shuffles spill past `work_mem`, **External MergeSort** dominates via sequential disk passes. Conversely, bounded small integers use `O(n)` Counting/Radix Sort, and top-`K` queries use `O(n log K)` Heaps or `O(n)` Quickselect.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Eşit öğelerin orijinal sırasını koruman gerektiğinde (Stable Sort — ör. tabloyu önce ada sonra tarihe göre sıralama) veya RAM’e sığmayan büyük disk dosyalarını sıralarken MergeSort/Timsort; RAM içi ilkel sayı dizilerinde maksimum hız için QuickSort/Introsort kullan.',
          en: 'Use MergeSort/Timsort when stability matters (multi-column UI/SQL sorts) or when external-sorting datasets larger than RAM; use QuickSort/Introsort for fast in-place primitive arrays.',
        },
        avoidWhen: {
          tr: 'Veri zaten küçük bir tamsayı aralığındaysa (ör. 0–1000 arası yaş/puan) karşılaştırma yapmadan `O(n)` Counting/Radix Sort kullan; sadece en büyük `K` öğeyi istiyorsan tüm diziyi sıralamak yerine `O(n log K)` Heap veya `O(n)` Quickselect seç.',
          en: 'Avoid `O(n log n)` comparison sorts when keys are small bounded integers (use `O(n)` Radix/Counting Sort) or when you only need the top `K` items (use a Heap or Quickselect).',
        },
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
        tr: 'Bir Dinamik Programlama problemini çözerken aynı doğru sonuca iki zıt yönden yürüyebilirsin: ya büyük hedeften başlayıp yalnızca ihtiyaç duyduğun alt parçaları hesaplayarak aşağı inersin ya da en küçük temel taşlardan başlayıp adım adım yukarıya inşa edersin.\n\n**Memoization (Yukarıdan Aşağı)**, doğal özyineleme yapısını korur ve ilk kez gördüğü her alt sorunun cevabını bir not defterine yazar; aynı soru tekrar geldiğinde defterden okur. **Tabulation (Aşağıdan Yukarı)** ise hiç kendini çağıran fonksiyon yazmaz; en küçük hazır değerlerden başlayıp bir döngüyle tabloyu sonuca kadar sırayla doldurur.\n\nHer iki yöntem de aynı tekrar hesaplamaları engeller; biri mantığı ilk kez kurarken çok doğal gelirken, diğeri büyük girdilerde bellek tasarrufu ve kararlılık açısından öne çıkar.',
        en: 'Every Dynamic Programming problem can be walked from two opposite directions: start from the big target and compute sub-pieces only as needed, or start from the smallest base pieces and build upward step-by-step.\n\n**Memoization (Top-Down)** keeps natural recursive logic and attaches a notebook: the first time a subproblem appears, it computes and saves the result; repeat calls read straight from the notebook. **Tabulation (Bottom-Up)** avoids recursion altogether, starting from the smallest known answers and filling a table iteratively in a loop until reaching the final goal.\n\nBoth eliminate redundant work; Top-Down makes tricky transitions easier to sketch first, while Bottom-Up shines at saving memory and handling massive inputs safely.',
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
        tr: '**Tembel Durum Hesabı ve Yığın Taşması Sınırı (Lazy Evaluation vs. Call Stack Overflow):** **Memoization** yalnızca gerçekten erişilen alt durumları tembel biçimde (Lazy Evaluation) hesaplar; durum uzayı seyrekse tüm tabloyu gezen Tabulation’dan daha az hücre ziyaret edebilir. Ancak her özyineleme adımı Call Stack’te çerçeve açtığı için `n > 10.000` derinliğinde **Stack Overflow** riski taşır ve fonksiyon çağrı maliyeti öder.\n\n**Topolojik Döngü Sırası ve Yuvarlanan Dizi Sıkıştırması (Iterative Tabulation & Rolling Arrays):** **Tabulation** bağımlılıkları topolojik sıraya koyarak ardışık `for` döngülerinde hesaplar; bu sayede Stack Overflow riski sıfırlanır ve bitişik dizi erişimiyle CPU Cache hit oranı yükselir. `dp[i]` yalnızca `dp[i-1]` satırına bağlıysa eski satırlar üzerine yazılarak (**Rolling Array**) bellek `O(n²)`’den `O(n)`’e veya `O(1)`’e düşürülür.\n\n**Üretim Geçiş Stratejisi (Prototyping vs. Production Kernels):** Çok boyutlu ağaç veya graf geçişli karmaşık algoritmalarda mantığı hatasız doğrulamak için önce Top-Down Memoization yazılır; derin girdili Levenshtein Edit Distance, Knapsack ve uzun zaman serisi motorlarında ise bellek sıkıştırmalı Bottom-Up Tabulation’a geçilir.',
        en: '**Lazy State Evaluation vs. Call Stack Overflow:** **Memoization** computes only reachable states lazily—an advantage on sparse state graphs where most table cells go untouched. Yet every recursive step pushes a Call Stack frame, risking **Stack Overflow** on chains deeper than `n > 10,000` alongside function-call overhead.\n\n**Topological Loop Order & Rolling Array Compression:** **Tabulation** evaluates states in topological order inside plain `for` loops, eliminating call-stack limits while maximizing sequential CPU Cache hits. Whenever `dp[i]` depends strictly on `dp[i-1]`, overwriting rows via a **Rolling Array** compresses space from `O(n²)` down to `O(n)` or `O(1)`.\n\n**Prototyping vs. Production Refactoring:** Engineers frequently prototype intricate multi-dimensional state transitions in Top-Down Memoization to verify correctness quickly, then convert high-scale text aligners (Levenshtein Edit Distance) and Knapsack kernels into space-compressed Bottom-Up Tabulation.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yalnızca bazı alt durumlara uğranan seyrek veya ağaç yapılı geçişlerde Top-Down Memoization; derin girdilerde (`n > 10.000`), bellek sıkıştırması (`O(1)`/`O(n)`) ve maksimum döngü hızı gerektiğinde Bottom-Up Tabulation kullan.',
          en: 'Use Top-Down Memoization when only a sparse subset of states is visited; use Bottom-Up Tabulation for deep inputs (`n > 10k`), space compression, and tight loop speed.',
        },
        avoidWhen: {
          tr: 'Derinlik on binleri aşan zincirlerde özyinelemeli Top-Down DP yazma (Stack Overflow ile çöker); ayrıca alt durumların tamamına ulaşılacaksa Hash Map tabanlı memoization yerine düz dizi Tabulation kullan.',
          en: 'Avoid recursive Top-Down DP on deep chains where Call Stack depth risks overflow, and avoid Hash Map memoization when a dense flat array Tabulation fits.',
        },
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
        tr: 'Bilgisayar belleğinde eksi (`-`) işareti ya da ondalık virgülü (`,`) diye ayrı karakterler yoktur; depolanan her değer yalnızca `0` ve `1` bitlerinden oluşur. Donanım bu iki rakamla hem negatif tam sayıları hem kesirli ondalık sayıları temsil etmek için iki akıllı kodlama kuralı kullanır.\n\nNegatif tam sayılar için **Two’s Complement (İkiye Tümleyen)** seçilmiştir: sayının bitlerini ters çevirip bir ekleyen bu yöntem sayesinde çıkarma işlemi bile ekstra devreye gerek kalmadan sıradan toplama devresinde doğru çalışır. Ondalıklı sayılar (**IEEE 754**) ise sayıyı bilimsel gösterim gibi artı/eksi işareti, basamakları taşıyan parça ve ikinin kuvveti olarak paketler.\n\nAncak onluk sistemdeki `0.1` gibi basit kesirler ikilik sistemde sonsuza kadar devrettiği için mecburen hafifçe yuvarlanır; bu yüzden pek çok dilde `0.1 + 0.2` işlemi beklenenden küçücük bir farkla sonuçlanır.',
        en: 'Computer memory contains no minus sign (`-`) and no decimal point (`.`)—every stored value is strictly a string of `0` and `1` bits. To encode both negative integers and fractional decimals using only two digits, hardware relies on two foundational conventions.\n\nFor negative integers, **Two’s Complement** flips every bit and adds one; this clever encoding lets subtraction reuse standard addition circuits without separate hardware and avoids having two different zeros. For decimals, **IEEE 754 Floating-Point** packs numbers like scientific notation: a sign, significant digits, and a power-of-two scale.\n\nBecause simple base-10 fractions like `0.1` repeat forever in base-2, floats must round slightly—explaining why `0.1 + 0.2` produces a tiny trailing mismatch across nearly all programming languages.',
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
        tr: '**Two’s Complement Sınırları ve Aritmetik Birleşim (Signed Range & Wrap-Around):** `N`-bit işaretli Two’s Complement tam sayılar `[-2^(N-1), 2^(N-1) - 1]` aralığını kapsar (ör. 8-bit `-128..+127`). En anlamlı bit negatif ağırlık taşır ve `-x = ~x + 1` tanımıyla `5 + (-5)` toplandığında taşan bit atılarak doğrudan `0` üretilir; ancak üst sınır aşımında sessiz taşma (**Integer Overflow**, ör. 32-bit Unix Yıl 2038 sorunu) oluşur.\n\n**IEEE 754 Bit Yerleşimi ve 53-Bit Kesinlik Sınırı (Sign/Exponent/Mantissa & Safe Integers):** **IEEE 754 `float64`** (JS `number`), 64 biti `1` işaret + `11` üs (Exponent) + `52` mantissa biti olarak ayırır. Örtük öncü `1` bitiyle birlikte tam sayılar yalnızca `2^53 - 1` (`Number.MAX_SAFE_INTEGER`) değerine kadar birebir korunur; ötesinde tek tam sayılar yuvarlanarak kaybolur (`9007199254740992 === 9007199254740993`), `0.1` ise ikilikte sonsuz devrettiği için 53. bitte yuvarlanır.\n\n**Finansal Tam Sayı Kuralı ve Yapay Zeka Hassasiyet Formatları (Cents/Decimal & BF16/INT8):** 64-bit veritabanı/Snowflake ID’lerini JSON’da JS `number` olarak okumak alt bitleri bozduğundan `string` veya `BigInt` zorunludur; Stripe ve bankacılık altyapıları para tutarlarını kuruş/cent tam sayısı veya `Decimal` tutar. Yapay zeka eğitiminde ise `FP16`, `float32` ile aynı 8-bit üs aralığını koruyan `BF16` ve `INT8` formatları VRAM’i 2–4x düşürür.',
        en: '**Two’s Complement Range & Modular Wrap-Around:** An `N`-bit signed Two’s Complement integer spans `[-2^(N-1), 2^(N-1) - 1]` (e.g., `-128..+127` for 8-bit). The MSB carries negative weight, and `-x = ~x + 1` lets `5 + (-5)` wrap straight to `0` through normal binary addition—though exceeding the positive ceiling triggers **Integer Overflow** (such as 32-bit Year 2038 timestamps).\n\n**IEEE 754 Packing & the 53-Bit Safe Integer Wall:** **IEEE 754 `float64`** (JS `number`) divides 64 bits into `1` sign + `11` exponent + `52` mantissa bits. Including the implicit leading `1`, exact integers survive only up to `2^53 - 1` (`Number.MAX_SAFE_INTEGER`), past which odd integers round away, while repeating binary fractions like `0.1` round at bit 53.\n\n**Financial Integer Units & AI Precision Formats:** Parsing 64-bit Snowflake IDs into JS `number` silently corrupts low digits (`string` or `BigInt` required), and payment gateways store exact integer cents or `Decimal` types instead of floats. Conversely, AI training and inference adopt `FP16`, `BF16` (preserving `float32`’s 8-bit exponent range), and `INT8` quantization for 2–4x VRAM and Tensor Core gains.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bilimsel simülasyon, 3D grafik, ses/görüntü işleme ve yapay zeka matrislerinde donanım hızı için `float32`/`float64`/`BF16`; finans ve sayaçlarda tam sayı `cent`/`BigInt`/`Decimal` kullan.',
          en: 'Use `float32`/`float64`/`BF16` for physics, 3D graphics, and neural networks; use Two’s Complement integer minor units (`cents`) or `BigInt`/`Decimal` for money and 64-bit IDs.',
        },
        avoidWhen: {
          tr: 'Para, vergi, fatura tutarlarında ve `2^53`’ü aşan veritabanı ID’lerinde asla IEEE 754 `float`/`number` kullanma; ayrıca 32-bit Unix zaman damgasını (`Year 2038`) yeni sistemlerde kullanmaktan kaçın.',
          en: 'Never use IEEE 754 floats for currency, billing, or >53-bit integer IDs, and avoid 32-bit signed timestamps (`Year 2038` overflow) in new systems.',
        },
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
        tr: 'Bir işlemci boru hattı aynı anda onlarca komutu sırayla işlerken önüne bir `if` koşulu çıkarsa ne olur? Koşulun sonucunun kesinleşmesini beklemek, tüm montaj bandını dakikalarca durdurmak gibi işlemcinin bütün birimlerini boşta bırakırdı.\n\nModern CPU beklemek yerine **Dallanma Tahmini (Branch Prediction)** yapar: geçmiş kayıtlara bakıp o koşulun en sık hangi yöne gittiğini tahmin eder ve sonucu görmeden o yoldaki komutları önceden çalıştırmaya (**Speculative Execution**) başlar. Tahmin doğruysa hiç vakit kaybedilmez; yanlışsa yalnızca geçici taslak işlemler silinip doğru yola geçilir.\n\nBuna ek olarak işlemci birbirine bağlı olmayan sonraki işleri öne çekebildiği (**Out-of-Order Execution**) için bir komut yavaş belleği beklerken çekirdek yine de tam kapasite çalışmaya devam eder.',
        en: 'When a processor’s assembly line has a dozen instructions in motion and hits an `if` condition, pausing everything until that condition finishes computing would leave most of the chip sitting idle.\n\nRather than stall, modern CPUs rely on **Branch Prediction**: checking recent history to guess which way the condition usually goes, then running ahead along that guessed path (**Speculative Execution**). When the guess is right, zero time was wasted; when wrong, the core quietly discards the temporary draft work and restarts on the true path.\n\nPaired with **Out-of-Order Execution**—which pulls independent later work forward while an earlier command waits on memory—these tricks keep every circuit busy.',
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
        tr: '**TAGE Tahmincileri ve Reorder Buffer (Branch Predictors & Speculative ROB):** Modern x86/ARM çekirdekleri küresel ve yerel dallanma geçmişini birleştiren **TAGE** gibi çok tablolu tahmincilerle `%95–99` doğruluk yakalar. Spekülatif olarak yürütülen komutlar **Reorder Buffer (ROB)** içindeki yeniden adlandırılmış geçici yazmaçlara (Register Renaming) yazılır ve yalnızca dallanma doğrulandığında mimari duruma kalıcı işlenir (Commit).\n\n**Out-of-Order Zamanlama ve Yanlış Tahmin Cezası (OoO Dispatch & Pipeline Flush):** **Out-of-Order (OoO)** motoru Instruction Window’daki yüzlerce komut arasından işlenenleri hazır olanları boş ALU birimlerine yollar; böylece `80 ns` süren bir RAM beklemesi arkasındaki bağımsız matematik komutlarıyla gizlenir. Tahmin yanlış çıktığında (**Branch Misprediction**) ROB’daki tüm spekülatif işler iptal edilir (Pipeline Flush) ve `~15–20` saat döngüsü kaybedilir.\n\n**Rastgele Dallanma Darboğazı ve Branchless Tasarım (50/50 Data vs. CMOV/Bitmasks):** Düzenli döngülerde tahminci kusursuz çalışır; ancak sıralanmamış rastgele verilerde `if (arr[i] >= 128)` koşulu tahminciyi %50 yazı-tura durumuna düşürür. Veriyi önceden sıralamak ya da `if` yerine koşullu taşıma (`CMOV`) ve bit maskeli **Branchless** kod yazmak (ör. DuckDB vektör filtreleri) sıcak döngülerde 3–4x hızlanma sağlar.',
        en: '**TAGE Predictors & the Speculative Reorder Buffer:** Modern x86/ARM cores reach `95–99%` branch accuracy using multi-table history predictors like **TAGE**. Speculative instructions write into temporary renamed registers inside the **Reorder Buffer (ROB)** and only commit to architectural state once the branch direction resolves.\n\n**Out-of-Order Dispatch & Misprediction Flushes:** Meanwhile, the **Out-of-Order (OoO)** scheduler scans hundreds of queued instructions and dispatches any whose operands are ready, hiding `~80 ns` RAM stalls behind independent math. When a prediction fails (**Misprediction**), the ROB flushes all downstream speculative work and restarts, burning `~15–20` cycles.\n\n**50/50 Unsorted Branches & Branchless Rewrites:** While predictable loops fly, branching on random unsorted data (`if (arr[i] >= 128)`) reduces prediction to a coin flip. Sorting data beforehand or replacing `if` branches with conditional moves (`CMOV`) and **branchless** vector bitmasks (as in DuckDB) yields 3–4x speedups in hot inner loops.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Saniyede milyonlarca kez dönen filtreleme, arama veya veri işleme döngülerinde `[[likely]]` ipuçları verirken ya da `if` dallanmasını **Branchless** (koşulsuz aritmetik/bit maskesi) koda çevirirken uygula.',
          en: 'Apply branch-prediction awareness and branchless (`CMOV`/bitmask) rewrites in CPU-bound inner loops filtering millions of unsorted items.',
        },
        avoidWhen: {
          tr: 'Dallanma zaten `%99` tek yöne gidiyorsa (ör. nadir hata kontrolü) veya iş I/O bekliyorsa okunabilir `if/else` kodunu karmaşık branchless bit hileleriyle bozma.',
          en: 'Avoid rewriting clean `if/else` into cryptic branchless bit-tricks when branches are already ~99% predictable (like error checks) or code is I/O-bound.',
        },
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
        tr: 'İşlemci bellekten tek bir sayıyı istediğinde bellek sistemi yalnızca o tek sayıyı getirip bırakmaz; "Büyük ihtimalle hemen yanındaki sayılara da ihtiyacın olacak" varsayımıyla o sayının etrafındaki küçük bloğun tamamını tek seferde çipin yakın önbelleğine çeker.\n\nEğer programının verileri bellekte yan yana diziliyse (**Uzamsal Yerellik**), ilk öğeyi beklerken ödenen maliyetten sonra sıradaki pek çok öğe zaten hazır beklediği için bedavaya gelir. Aynı şekilde az önce baktığın bir veriyi kısa süre sonra tekrar kullanman (**Zamansal Yerellik**) da verinin sıcak önbellekte kalmasını sağlar.\n\nBu yerellik ilkesi, kağıt üzerinde aynı adım sayısına sahip iki döngüden birinin göz açıp kapayıncaya kadar bitip diğerinin bellek bekleyerek donmasının arkasındaki gerçek sırdır.',
        en: 'When a processor requests one number from main memory, the hardware never ships just that lone number back—it fetches an entire small neighborhood block around it, betting you will ask for its neighbors next.\n\nIf your program stores related items side-by-side (**Spatial Locality**), paying one memory trip brings the next batch along for free right inside fast on-chip cache. Likewise, touching the same variable again soon after using it (**Temporal Locality**) keeps it warm and ready without walking back out to slow RAM.\n\nLocality explains one of performance engineering’s biggest surprises: why two loops with identical theoretical step counts can differ by 20x in real wall-clock runtime.',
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
        tr: '**64-Byte Önbellek Satırı ve Stride Prefetcher (Cache Line Mechanics & Prefetching):** Tipik x86-64 ve ARM64 işlemcilerde transfer birimi **64 bayt** (Apple Silicon L1/L2 arası 128 bayt) genişliğindedir. Her `Cache Miss` anında tüm 64-byte satır L1’e alınır ve donanım **Stride Prefetcher** birimi ardışık erişim kalıbını algılayıp sıradaki satırları talep gelmeden önbelleğe çeker.\n\n**Matris Gezinme Sırası ve AoS vs. SoA Yerleşimi (Row-Major vs. Column-Major & SoA):** İki boyutlu bir C/Rust matrisinde **Row-Major** (`matrix[r][c]`) yürümek her 64-byte satırının tamamını tüketirken, **Column-Major** (`matrix[c][r]`) atlamak satırları yarım bırakıp 5–10x yavaşlar. Aynı biçimde **Array of Structs (AoS)** düzeninde yalnızca `x` koordinatını toplarken yanındaki kullanılmayan alanlar cache satırını kirletir; **Struct of Arrays (SoA)** ise tüm `x` değerlerini yan yana paketleyerek 64 baytı %100 verimli kullanır.\n\n**Çok Çekirdek Çekişmesi ve Veri Odaklı Motorlar (False Sharing & ECS/Columnar DBs):** İki çekirdeğin aynı 64-byte satır içindeki ayrı değişkenlere yazması **False Sharing** yaratarak MESI önbellek tutarlılık trafiğini şişirir. Oyun motorları (Unity DOTS, Bevy ECS) ve analitik sütun veritabanları (ClickHouse, Parquet) bu SoA yerelliğiyle bellek bant genişliğini doyurur.',
        en: '**64-Byte Cache Lines & Hardware Stride Prefetching:** On x86-64 and most ARM64 cores, cache transfers operate in aligned **64-byte Cache Lines** (128 bytes between L1/L2 on Apple Silicon). Every Cache Miss loads a full 64-byte block, and hardware **Stride Prefetchers** detect sequential patterns to stream upcoming lines before instructions request them.\n\n**Row-Major Traversal & AoS vs. SoA Layouts:** Scanning a 2D C/Rust matrix in **Row-Major** order (`matrix[r][c]`) consumes 100% of each fetched line, while **Column-Major** strides jump across lines and run 5–10x slower. Similarly, summing `entity.x` across an **Array of Structs (AoS)** wastes cache-line bytes on unused fields, whereas **Struct of Arrays (SoA)** packs all `x` values contiguously.\n\n**Multicore False Sharing & Production Data-Oriented Engines:** Two cores mutating independent fields inside one 64-byte line trigger **False Sharing** MESI invalidations. Game Entity Component Systems (Unity DOTS, Bevy) and columnar databases (ClickHouse, Apache Parquet) exploit SoA locality to saturate memory bandwidth.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Milyonlarca kayıt veya oyun varlığı üzerinde sıkı döngüler çalıştırırken (Row-Major tarama, Struct-of-Arrays, sütun bazlı analitik depolama ve küçük sıcak struct’lar) Cache Locality’ye göre tasarla.',
          en: 'Optimize for cache locality (Row-Major scans, SoA layouts, compact structs, flat arrays) in hot loops over millions of entities or analytics columns.',
        },
        avoidWhen: {
          tr: 'Her elemana zaten bir ağ/veritabanı isteği veya ağır karmaşık iş mantığı eşlik ediyorsa klasik OOP nesnelerini okunabilirlikten ödün vererek SoA dizilerine bölme.',
          en: 'Avoid refactoring clean OOP models into fragmented SoA arrays when each item triggers network/DB I/O or low-frequency UI logic.',
        },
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
        tr: 'Bir diskten gigabaytlarca boyutundaki bir videoyu ana belleğe taşırken işlemcinin her baytı tek tek okuyup başka bir adrese kopyalaması dev bir zaman kaybı olurdu; baş şefin mutfağı bırakıp tek tek koli taşıması gibi işlemci asıl hesaplama işini yapamazdı.\n\n**DMA (Doğrudan Bellek Erişimi)** bu taşıma görevini özel bir yardımcı donanıma devreder: işlemci yalnızca "Diskteki şu veriyi al, bellekteki şu alana bırak, bitince bana haber ver" emrini verir ve anında başka görevleri çalıştırmaya devam eder.\n\nAynı yaklaşım ağ sunucularında bir adım ileri götürüldüğünde (**Zero-Copy I/O**), diskten gelen dosya uygulama belleğine hiç uğramadan doğrudan ağ kartına aktarılır; böylece video ve veri akış sunucuları işlemciyi yormadan devasa trafik taşır.',
        en: 'If the CPU had to personally copy every single byte from an SSD into RAM, reading a multi-gigabyte video would stall the processor like a head chef hauling pantry crates instead of cooking.\n\n**DMA (Direct Memory Access)** hands that hauling job to dedicated hardware: the CPU simply tells the DMA controller which source data goes to which memory range, then immediately moves on to useful computation until notified that the transfer finished.\n\nTaking this one step further, **Zero-Copy I/O** routes bytes straight from storage buffers to the network card without detouring through application memory—allowing streaming and messaging servers to push massive bandwidth with minimal CPU strain.',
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
        tr: '**PCIe Veri Yolları ve Bus Mastering DMA (PCIe Lanes & MSI-X Interrupts):** **PCIe** seri nokta-nokta hatları (`x4`, `x16`) NVMe SSD, GPU ve NIC’leri doğrudan bellek denetleyicisine bağlar. **Bus Mastering** yetkisine sahip DMA kontrolcüsü CPU müdahalesi olmadan aygıt tamponları ile sabitlenmiş (Pinned) fiziksel RAM sayfaları arasında blok aktarımı yapar ve tamamlanınca **MSI-X** kesmesi üretir.\n\n**4 Kopyalı Klasik G/Ç vs. Zero-Copy `sendfile`/`splice` (Eliminating User-Space Roundtrips):** Geleneksel `read()` + `write()` dosya sunumu 4 bellek kopyası ve 4 kullanıcı/çekirdek bağlam değişimi yapar: Disk -> Kernel Page Cache -> User Buffer -> Kernel Socket Buffer -> NIC. Linux `sendfile()` veya `splice()` kullanan **Zero-Copy I/O**, veriyi DMA ile Kernel Page Cache’e alır ve yalnızca sayfa tanımlayıcısını (Scatter-Gather Descriptor) NIC’in DMA motoruna vererek User Space kopyasını tamamen atlar.\n\n**Yüksek Bant Genişlikli Ağ ve GPUDirect Storage (Kafka, kTLS & GPUDirect):** Apache Kafka ve NGINX bu sayede 100 Gbps ağ bağlantılarını CPU’yu boğmadan doyurur; uygulama şifrelemesi gerekiyorsa Kernel TLS (**kTLS**) ile şifreli Zero-Copy korunur. Yapay zekada ise **NVIDIA GPUDirect Storage** eğitim verisini CPU RAM’ine uğratmadan PCIe üzerinden doğrudan NVMe SSD’den GPU VRAM’ine taşır.',
        en: '**PCIe Lanes, Bus Mastering & MSI-X Completion:** **PCIe** point-to-point serial lanes (`x4`/`x16`) link NVMe SSDs, GPUs, and NICs directly to the memory root complex. Using **Bus Mastering**, DMA engines transfer blocks between device FIFOs and pinned physical RAM pages with zero CPU instruction cycles, raising an **MSI-X interrupt** only upon completion.\n\n**Classic 4-Copy I/O vs. `sendfile()` / `splice()` Zero-Copy:** Traditional `read()` + `write()` incurs 4 copies and 4 user/kernel context switches: Disk -> Kernel Page Cache -> User Buffer -> Kernel Socket Buffer -> NIC. **Zero-Copy I/O** (`sendfile()`, `splice()`) fills the Kernel Page Cache via DMA and passes scatter-gather descriptors straight to the NIC’s DMA engine, skipping user-space buffers entirely.\n\n**100 Gbps Brokers, kTLS & GPUDirect Storage:** Kafka and NGINX saturate 100 Gbps links using `sendfile` with minimal CPU overhead, while Kernel TLS (**kTLS**) preserves zero-copy on encrypted sockets. In AI clusters, **NVIDIA GPUDirect Storage** extends PCIe DMA straight from NVMe SSDs into GPU VRAM, bypassing host RAM altogether.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük statik dosyalar, video akışı, mesaj kuyruğu segmentleri (Kafka) veya yüksek hacimli dosya indirme servislerinde `sendfile` / streaming / Zero-Copy DMA kullan.',
          en: 'Use `sendfile`, kernel streaming, or Zero-Copy DMA when serving large static files, media streams, message-broker logs, or high-bandwidth datasets.',
        },
        avoidWhen: {
          tr: 'Uygulama katmanında veriyi satır satır dönüştürmen, sıkıştırman veya uygulama düzeyinde şifrelemen gerekiyorsa saf `sendfile` çalışmaz (bunun yerine parçalı `chunked` stream veya `kTLS` kullan).',
          en: 'Avoid plain `sendfile` when user-space code must parse, transform, or compress payloads (use chunked streaming or Kernel TLS instead).',
        },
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
        tr: 'Bir fotoğraftaki milyonlarca pikselin parlaklığını aynı oranda artırmak istediğinde sıradan bir döngü her piksele tek tek gidip aynı toplama işlemini milyon kez tekrarlar. Aynı kuralı tekil öğeler üzerinde tekrar etmek işlemcinin vaktini verimsiz harcar.\n\n**SIMD (Tek Komut, Çok Veri)** işlemciye tekli mühür yerine geniş bir matbaa kalıbı verir: yan yana duran 8 veya 16 sayıyı aynı anda geniş bir kutuya yükler ve tek bir saat vuruşunda hepsini birden toplar, çarpar veya karşılaştırır.\n\nBu sayede ekstra çekirdek ya da GPU kullanmadan bile ses/video kodlama, görüntü filtreleme ve dev metin ayrıştırma işleri tek çekirdek üzerinde katbekat hızlanır.',
        en: 'Suppose you want to boost brightness across millions of pixels in an image by the exact same amount. A standard loop visits pixels one by one, repeating the identical addition millions of separate times.\n\n**SIMD (Single Instruction, Multiple Data)** trades a single hand stamp for a wide printing press: the CPU packs 8 or 16 adjacent numbers into one wide slot and adds, multiplies, or compares all of them in a single instruction beat.\n\nWithout spinning up extra CPU threads or offloading to a GPU, SIMD multiplies single-core speed for audio/video codecs, vector math, and high-throughput data parsing.',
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
        tr: '**Geniş Vektör Yazmaçları ve ISA Komutları (SSE, AVX2, AVX-512 & NEON/SVE):** Modern işlemciler x86’da **SSE** (128-bit), **AVX2** (256-bit — 8× `float32`) ve **AVX-512** (512-bit — 16× `float32`), ARM’da ise **NEON** (128-bit) ve ölçeklenebilir **SVE** vektör birimleri sunar. Tek bir `VADDPS` komutu paketlenmiş tüm şeritleri paralel yürütür.\n\n**Derleyici Auto-Vectorization Engelleri (Loop Dependencies, Aliasing & Bitmasks):** GCC ve Clang/LLVM (`-O3`) bitişik dizilerdeki temiz döngüleri otomatik vektörleştirir (**Auto-Vectorization**). Ancak önceki iterasyona bağımlılık (`a[i] = a[i-1] + b[i]`), bellek çakışması ihtimali (**Pointer Aliasing** — C’de `restrict` veya Rust dilimleriyle çözülür) veya `if/else` dallanması varsa derleyici skaler koda döner; yüksek performanslı çekirdekler koşulları **Vektör Bit Maskeleri** ile dallanmasız yazar.\n\n**Üretim Çekirdekleri (simdjson, SwissTable & Vectorized Analytics):** `simdjson` AVX2/NEON yapısal bit maskeleriyle saniyede gigabaytlarca JSON ayrıştırır; Rust `SwissTable` 16 kova etiketini tek SIMD komutunda tarar; NumPy, Polars ve DuckDB ise Python döngülerini atlayıp altta C/Rust SIMD çekirdekleri çalıştırır.',
        en: '**Wide Vector Registers & ISA Families (SSE, AVX2, AVX-512 & NEON/SVE):** Modern silicon exposes wide vector units: x86 **SSE** (128-bit), **AVX2** (256-bit — 8× `float32`), and **AVX-512** (512-bit — 16× `float32`), plus ARM **NEON** (128-bit) and **SVE**. A single vector instruction operates across every packed lane concurrently.\n\n**Compiler Auto-Vectorization Roadblocks:** LLVM and GCC (`-O3`) auto-vectorize clean loops over contiguous arrays, yet fall back to scalar mode on loop-carried dependencies (`a[i] = a[i-1] + 1`), potential **Pointer Aliasing** (resolved via C `restrict` or Rust slices), or messy `if/else` branches. Performance kernels bypass branching using intrinsics and **Vector Bitmasks**.\n\n**Production Engines (simdjson, SwissTable & Polars/DuckDB):** `simdjson` parses gigabytes of JSON per second via structural SIMD masks, Rust’s `SwissTable` probes 16 hash control bytes in one instruction, and NumPy, Polars, and DuckDB run vectorized C/Rust kernels beneath high-level APIs.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bitişik sayı/metin dizileri üzerinde görüntü/ses işleme, vektör benzerlik araması (Cosine/Dot Product), sıkıştırma, kriptografi ve sütunlu analitik filtreleme yaparken SIMD kullan.',
          en: 'Use SIMD (via vectorized libraries, compiler auto-vectorization, or intrinsics) on contiguous arrays for media processing, vector search, compression, and columnar analytics.',
        },
        avoidWhen: {
          tr: 'Veri bellekte bağlı liste veya nesne referansları gibi dağınık duruyorsa (Gather maliyeti kazancı siler) ya da öğe sayısı çok azsa elle SIMD intrinsics yazma.',
          en: 'Avoid manual SIMD intrinsics on scattered pointer-chasing structures (memory stalls wipe out gains) or tiny arrays where scalar code is simpler and identical.',
        },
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
        tr: 'Bir GPU’da aynı anda on binlerce thread çalıştığını duyduğunda her birinin bağımsız kararlar alan özgür işçiler olduğunu sanabilirsin; oysa GPU thread’leri 32’şerli senkronize yürüyüş mangaları (**Warp**) halinde adım atar.\n\nBir Warp içindeki 32 thread aynı anda tek bir komutu farklı veriler üzerinde uygular. Eğer bir koşul nedeniyle grubun yarısı bir yola, diğer yarısı başka bir yola saparsa (**Warp Divergence**), manga ikiye bölünemeyeceği için önce ilk grubu çalıştırıp diğerlerini bekletir, sonra ikinci grubu çalıştırır ve hız yarıya düşer.\n\nÖte yandan dev yapay zeka modellerinde hızı belirleyen etken çoğu zaman matematiğin hızı değil, milyarlarca model ağırlığını GPU belleğinden çekirdeklere yetiştirme kapasitesi olan **VRAM Bant Genişliği**dir.',
        en: 'Hearing that a GPU runs tens of thousands of threads might suggest each thread acts independently, yet GPU threads actually march in synchronized 32-thread squads called **Warps**.\n\nAll 32 threads inside one Warp execute the exact same instruction together on different slices of data. If a condition splits half the squad down one branch and half down another (**Warp Divergence**), the squad cannot physically split—it runs one group while pausing the other, then runs the second group, cutting efficiency in half.\n\nMeanwhile, in large AI models, the true speed ceiling is often not how fast the cores multiply numbers, but **VRAM Bandwidth**—how fast weights stream out of GPU memory to feed those cores.',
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
        tr: '**CUDA Thread Hiyerarşisi ve Birleşik Bellek Erişimi (Grid/Block/Warp & Coalesced Access):** CUDA, thread’leri **Grid -> Thread Block -> 32-thread Warp** hiyerarşisinde **Streaming Multiprocessor (SM)** birimlerine dağıtır. Aynı bloktaki thread’ler hızlı çip içi **Shared Memory (SRAM)** paylaşırken ana tensörler `1–3+ TB/s` bant genişlikli **HBM/GDDR VRAM**’de tutulur; 32 thread’in ardışık adresleri okuması (**Coalesced Memory Access**) donanımın 32 talebi tek geniş bellek işleminde birleştirmesini sağlar.\n\n**Aritmetik Yoğunluk: Prefill vs. Token Decoding (Compute-Bound vs. Bandwidth-Bound):** **Arithmetic Intensity** (FLOPs / taşınan Byte) iş yükünü ikiye ayırır: LLM eğitimi ve uzun girdi işleme (Prefill) büyük matrislerle **Tensor Core**’ları doyurduğundan **Compute-Bound**dur; buna karşılık her yeni kelime için tüm ağırlıkları VRAM’den baştan okuyan otoregresif Token Decoding ise **VRAM-Bandwidth-Bound**dur.\n\n**Kernel Fusion ve Senkronizasyon Duvarları (Triton Fused Kernels & Sync Stalls):** Ardışık katmanları arada VRAM’e yazmadan tek çekirdekte birleştirmek (**Kernel Fusion**, ör. Triton / FlashAttention) ara veriyi SRAM’de tutarak 2–4x hızlanma sağlar. PyTorch döngüsü içinde `.cpu()` veya `.item()` çağırmak ise asenkron GPU akışını durdurarak ağır senkronizasyon gecikmesi yaratır.',
        en: '**CUDA Hierarchy & Coalesced Memory Transactions:** CUDA schedules **Grid -> Thread Block -> 32-thread Warp** hierarchies across **Streaming Multiprocessors (SMs)**. Threads inside a block collaborate via fast on-chip **Shared Memory (SRAM)**, while tensors live in `1–3+ TB/s` **HBM/GDDR VRAM**; reading contiguous addresses across a warp (**Coalesced Access**) merges 32 requests into one wide memory transaction.\n\n**Arithmetic Intensity: Compute-Bound Prefill vs. Bandwidth-Bound Decode:** Measuring **Arithmetic Intensity** (FLOPs per byte moved) explains LLM bottlenecks: training and prompt prefill batch huge matrices to saturate **Tensor Cores** (**Compute-Bound**), whereas autoregressive token decoding streams all model weights from VRAM per single token (**VRAM-Bandwidth-Bound**).\n\n**Kernel Fusion & Avoiding Host-Sync Stalls:** Fusing sequential ops into one CUDA/Triton kernel (**Kernel Fusion**, as in FlashAttention) keeps intermediates in on-chip SRAM instead of bouncing through VRAM for 2–4x speedups. Calling `.cpu()` or `.item()` inside a loop stalls asynchronous GPU streams with forced host synchronization.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Özel CUDA/Triton çekirdekleri yazarken, LLM çıkarım hızını (Batching, KV-Cache, Quantization) optimize ederken veya Tensor Core kullanımını artırırken Warp ve VRAM bant genişliği modelini kullan.',
          en: 'Apply warp coalescing, kernel fusion, and bandwidth-vs-compute profiling when writing CUDA/Triton kernels or tuning LLM training and inference throughput.',
        },
        avoidWhen: {
          tr: 'Standart PyTorch katmanları zaten `torch.compile` veya cuBLAS/FlashAttention ile optimize ediliyorsa erken aşamada elle ham CUDA C++ kernel’i yazarak geliştirme süresini uzatma.',
          en: 'Avoid writing custom raw CUDA C++ kernels prematurely when `torch.compile`, cuBLAS, or built-in FlashAttention already saturates hardware.',
        },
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

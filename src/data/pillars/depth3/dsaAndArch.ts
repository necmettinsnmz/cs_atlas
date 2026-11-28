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
        tr: 'Bir dinamik diziye (`ArrayList`, `Vec` veya JavaScript dizisi) eleman eklemek normalde sadece 1 adım sürer (`O(1)`), çünkü sonda zaten boş yer vardır. Ancak dizi dolduğunda bilgisayar daha büyük bir yeni bellek alanı açıp eski tüm elemanları oraya kopyalamak zorundadır; o tek ekleme anı `O(n)` kadar ağır görünür.\n\nYine de her dolduğunda kapasiteyi ikiye katlarsak (`1 -> 2 -> 4 -> 8 -> 16 -> 32...`) bu pahalı kopyalama işlemi gittikçe daha seyrek gerçekleşir. Milyonuncu elemana kadar kopyalamaların tamamını yaptığımız tüm ekleme sayısına böldüğümüzde, eleman başına düşen uzun vadeli gerçek ortalama maliyet yine sabit **`O(1)`** kalır.\n\n**Amortize Analiz (Amortized Analysis)**, nadir ama pahalı işlemleri çok sayıdaki ucuz işlem üzerine yayarak bir veri yapısının gerçek hayattaki toplam maliyetini görmemizi sağlar.',
        en: 'Appending an item to a dynamic array (`ArrayList`, `Vec`, or JS array) normally takes 1 step (`O(1)`) because spare slots are already waiting at the end. Once capacity runs out, however, the runtime must allocate a larger contiguous block and copy every existing element over—making that single append spike to `O(n)`.\n\nYet if we double capacity on every resize (`1 -> 2 -> 4 -> 8 -> 16 -> 32...`), those expensive copies happen exponentially further apart. Dividing the total work of all copies across a million appends leaves the long-run average cost per append flat at **`O(1)`**.\n\n**Amortized Analysis** lets us measure this true average cost over a sequence of operations rather than panicking over rare resize spikes.',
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
        tr: '**Temel Mekanizma:** Amortize analiz, rastgele olasılığa dayalı ortalama durum analizinden (Average-Case) farklı olarak **en kötü durumdaki bir işlem dizisinin** toplam maliyetini adım sayısına böler. Bunu kanıtlamak için üç klasik yöntem kullanılır: Toplam Maliyet (**Aggregate Method**), Kredi/Muhasebe (**Accounting Method** — her ucuz işlemde gelecekteki resize için ekstra kredi biriktirme) ve Potansiyel Enerji (**Potential Method**).\n\n**Perde Arkasında Adım Adım:** `N` eleman eklenirken kapasite `1, 2, 4, ..., N` noktalarında ikiye katlanır; toplam kopyalama sayısı `1 + 2 + 4 + ... + N/2 < N` olur. Yani `N` ekleme toplamda en fazla `2N` iş yapar, eleman başına `O(1)` düşer. Buna karşılık kapasiteyi çarpanla değil sabit bir sayıyla büyütürsen (ör. her seferinde `+10` eklemek), kopyalama sıklığı doğrusal artar ve toplam maliyet `O(n²)`’ye çöker.\n\n**Ölçek ve Pratik Etki:** Amortize `O(1)` ortalama hız garantisi verse de tek bir yeniden boyutlandırma (Resize) anındaki `O(n)` duraksamayı ortadan kaldırmaz. Gerçek zamanlı oyun döngülerinde, ses işlemede veya yüksek frekanslı finansal sistemlerde milyon elemanlık bir resize kare hızını (FPS) düşürebilir; bu nedenle kapasite biliniyorsa baştan `reserve(capacity)` / `make([]T, 0, n)` ile tek seferde yer açılır.',
        en: '**Core Mechanism:** Unlike probabilistic average-case analysis, amortized analysis bounds the **worst-case total cost** of an entire sequence of operations divided by sequence length. Three standard proofs establish it: the **Aggregate Method**, the **Accounting Method** (saving extra "credits" on cheap appends to pay for future resizes), and the **Potential Method**.\n\n**Under the Hood Step-by-Step:** Appending `N` items with geometric `2x` growth triggers copies at `1, 2, 4, ..., N/2`, summing to `< N` total copies alongside `N` writes—fewer than `2N` operations total, or `O(1)` per item. By contrast, linear growth (adding a fixed `+10` slots each overflow) copies `10 + 20 + ... + N` items, degrading total runtime to `O(n²)`.\n\n**Scale & Practical Impact:** Amortized `O(1)` still allows occasional single-operation `O(n)` latency spikes during a million-item resize or HashMap rehash. In real-time games, audio pipelines, or low-latency services, pre-allocating with `Vec::with_capacity(n)` or `reserve(n)` eliminates resize hitches and GC churn completely.',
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
        tr: 'Bir dizide ardışık 5 günün en yüksek satış toplamını bulmak istediğini düşün. Naif yöntemle her gün için durup baştan 5 sayıyı tekrar toplarsan aynı ortadaki sayıları defalarca toplamış olursun ve liste büyüdükçe işlem katlanır.\n\nBunun yerine **Kayan Pencere (Sliding Window)** tekniği pencereyi her adımda sadece 1 adım sağa kaydırır: **soldan çıkan eski günü toplamdan düş, sağdan giren yeni günü ekle!** Ortadaki 4 gün zaten yerinde durduğu için onları tekrar toplamaya gerek kalmaz. **İki İşaretçi (Two Pointers)** ise dizinin iki ucundan veya aynı uçtan farklı hızlarda yürüyen iki imleç kullanarak iç içe iki döngüyü tek doğrusal geçişe indirir.\n\nBu iki kardeş teknik sayesinde `O(n²)` sürede kilitlenecek alt dizi, metin eşleme ve ağ hız sınırlama (Rate Limiting) problemleri tek geçişte `O(n)` hızında çözülür.',
        en: 'Suppose you want the highest 5-day sales total inside a year-long array. Re-adding five numbers from scratch at every single day wastes effort recounting the overlapping middle days over and over.\n\nThe **Sliding Window** technique shifts the frame by one step at a time: **subtract the single day leaving on the left, add the single day entering on the right!** Meanwhile, **Two Pointers** moves two cursors across an array—either inward from both ends or as a fast/slow pair—collapsing nested loops into one smooth pass.\n\nTogether, these techniques turn sluggish `O(n²)` brute-force scans into crisp `O(n)` single-pass solutions used everywhere from string matching to API rate limiters.',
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
        tr: '**Temel Mekanizma:** Two Pointers iki ana desende çalışır: sıralı dizilerde `left = 0`, `right = n - 1` uçlarından merkeze daralma (ör. Two-Sum Sorted, konteyner alanı) ve `slow`/`fast` işaretçileriyle yerinde dizi düzenleme veya döngü tespiti (Floyd’s Tortoise & Hare). Sliding Window ise `[L, R]` aralığındaki pencere durumunu (`sum`, `charCount` haritası) artımlı olarak günceller.\n\n**Perde Arkasında Adım Adım:** Değişken boyutlu Sliding Window’da `R` işaretçisi her adımda bir öğe ekleyerek ilerler; pencere koşulu (ör. toplam `> target` veya pencere içi tekrarlı karakter) bozulduğu anda `while` döngüsüyle `L` sağa çekilip geçersiz öğeler çıkarılır. Hem `L` hem `R` dizi boyunca yalnızca ileri hareket ettiği ve asla geri dönmediği için her eleman en fazla 1 kez pencereye girer ve 1 kez çıkar—bu da kesin `O(n)` zaman ve `O(1)` (veya alfabe boyutu kadar) bellek garantiler.\n\n**Ölçek ve Pratik Etki:** Gerçek üretim sistemlerinde bu mantık yalnızca algoritma sorularıyla sınırlı değildir: **TCP Sliding Window** karşı tarafın onayını (ACK) beklemeden yolda tutulabilecek bayt miktarını yönetir; **Redis Sliding Window Rate Limiter** ise dakika başı ani trafik patlamalarını engelleyerek son 60 saniyedeki istekleri hassas biçimde sınırlar.',
        en: '**Core Mechanism:** Two Pointers operates in two primary patterns: converging `left`/`right` pointers from opposite ends of a sorted array (e.g., sorted pair-sum) and same-direction `slow`/`fast` pointers for in-place deduplication or cycle detection. Sliding Window incrementally maintains state (`sum`, character frequency map) over a contiguous `[L, R]` span.\n\n**Under the Hood Step-by-Step:** In a variable-size Sliding Window, `R` advances one step per iteration, adding `arr[R]` to the window state. Whenever the window invariant breaks (e.g., sum exceeds limit or duplicate count > 0), a `while` loop advances `L` and subtracts `arr[L]` until validity is restored. Because both `L` and `R` move monotonically forward, each element enters and leaves at most once—guaranteeing strict `O(n)` time and `O(1)` auxiliary space.\n\n**Scale & Practical Impact:** Beyond coding interviews, **TCP Flow Control** relies on a sliding byte window to keep multiple packets in flight before receiving ACKs, and **Sliding Window Rate Limiters** in Redis Sorted Sets track rolling 60-second API quotas without boundary-burst loopholes.',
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
        tr: 'Bir dizi boyunca her gün için "kendisinden daha sıcak ilk sonraki gün kaç gün sonra gelecek?" sorusunu cevaplamak istediğini düşün. Her gün için ileriye doğru tek tek tararsan `O(n²)` sürede boğulursun.\n\n**Monotonik Stack** bu sorunu tek geçişte çözer: günleri Stack’e atarken yığının içindeki düzeni her zaman tek yönlü (ya hep azalan ya hep artan) tutarsın. Bugün hava `75` dereceyse ve Stack’in tepesinde bekleyen önceki günler `69` ve `71` dereceyse, o günlerin aradığı "benden sıcak ilk gün" artık kesinleşmiştir: hemen cevaplarını yazıp onları Stack’ten çıkarırsın!\n\nHer eleman Stack’e en fazla bir kez girip en fazla bir kez çıktığı için tüm dizi sadece `O(n)` adımda biter. Bu zekice eleme yöntemi ufkundaki daha kısa tepeleri gölgede bırakan yüksek bir dağ silueti tutmaya benzer.',
        en: 'Suppose for each day in a forecast you want to know how many days until a warmer temperature arrives. Scanning forward from every single day takes `O(n²)` comparisons.\n\nA **Monotonic Stack** solves this in one pass by keeping elements inside the stack strictly increasing or decreasing. When today’s `75°` arrives and sees cooler unresolved days (`69°`, `71°`) waiting on top of the stack, `75°` is guaranteed to be their next warmer day—so you record their answers and pop them right away!\n\nBecause every element is pushed at most once and popped at most once, the entire scan finishes in crisp `O(n)` linear time.',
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
        tr: '**Temel Mekanizma:** Monotonik Stack’te değerlerin kendisi yerine neredeyse her zaman **dizi indeksleri** saklanır; çünkü hem `arr[index]` üzerinden değeri okuyabilir hem de `currentIdx - poppedIdx` ile aradaki mesafeyi/genişliği hesaplayabilirsin. İki ucu açık **Monotonic Deque** varyantı ise hem baştan eski pencere indekslerini atıp hem sondan küçükleri çıkararak kayan pencere maksimumunu/minimumunu `O(n)`’de takip eder.\n\n**Perde Arkasında Adım Adım:** Azalan Monotonik Stack kurarken her `i` indeksinde `while (stack.length && arr[i] > arr[stack.top()])` döngüsü çalışır; tepedeki indeks pop edilerek onun "sonraki büyük elemanı" `i` olarak kaydedilir. Ardından `i` Stack’e eklenir. İçteki `while` döngüsü ilk bakışta `O(n²)` gibi görünse de amortize analizle her indeks ömrü boyunca yalnızca 1 kez pop edilebildiği için toplam çalışma sayısı kesin `<= 2n` (`O(n)`) kalır.\n\n**Ölçek ve Pratik Etki:** Bu kalıp histogramdaki en büyük dikdörtgen alanı (Largest Rectangle in Histogram), hisse senedi fiyat kırılım süresi (Stock Span) ve Flink/Spark akış sistemlerindeki kayan pencere tepe değeri takibinde kullanılır. Kayan pencere maksimumunda Heap `O(n log k)` maliyet üretirken Monotonic Deque saf `O(n)` performans verir.',
        en: '**Core Mechanism:** A Monotonic Stack almost always stores **array indices** rather than raw values, giving access to both `arr[idx]` and positional spans (`currentIdx - poppedIdx`). Its sibling, the **Monotonic Deque**, evicts out-of-window indices from the front while preserving monotonic order at the back.\n\n**Under the Hood Step-by-Step:** For a decreasing monotonic stack, each index `i` runs `while (stack.notEmpty() && arr[i] > arr[stack.peek()])`, popping smaller elements and resolving their "next greater" answer to `i`, then pushing `i`. Although there is a `while` inside a `for` loop, each index can only ever be pushed once and popped once—bounding total operations to `<= 2n` (`O(n)`).\n\n**Scale & Practical Impact:** Monotonic stacks power largest-rectangle-in-histogram geometry, financial breakout span indicators, and real-time stream window max/min tracking (beating a Heap’s `O(n log k)` with `O(n)` linear throughput).',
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
        tr: 'Hash tablosunda her anahtarı bir raf numarasına çeviriyoruz; ancak sonsuz sayıda olası anahtarı sonlu sayıdaki rafa sığdırırken iki farklı anahtarın aynı rafa denk gelmesi kaçınılmazdır (**Çakışma / Collision**). Bu durumu yönetmenin iki temel okulu vardır.\n\n**Separate Chaining (Zincirleme)** yönteminde her raf bir kova gibidir ve aynı rafa düşen misafirler o kovanın içindeki küçük bir listede yan yana durur. **Open Addressing (Açık Adresleme)** yönteminde ise ekstra liste açılmaz; 4 numaralı raf doluysa hemen yanındaki 5 numaralı rafa, o da doluysa 6 numaralı rafa bakılarak (**Linear Probing**) ilk boş yuvaya yerleşilir.\n\nİlk bakışta ikisi de aynı işi yapıyor gibi görünse de modern işlemcilerde tüm veriyi tek bir düz dizide yan yana tutan Open Addressing, CPU önbelleğine çok daha iyi oturduğu için büyük hız avantajı sağlar.',
        en: 'Mapping infinite possible keys into a finite number of array buckets guarantees that two different keys will eventually land on the same slot (**Collision**). Hash tables solve this through two main designs.\n\n**Separate Chaining** hangs a small list (or mini-tree) off each bucket so colliding keys sit together at that slot. **Open Addressing** keeps everything inside one flat array with no extra lists: if slot #4 is occupied, it checks #5, then #6 (**Linear Probing**) until finding an empty slot.\n\nWhile both achieve `O(1)` average lookups, Open Addressing packs entries contiguously in RAM, playing far better with modern CPU caches.',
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
        tr: '**Temel Mekanizma:** **Separate Chaining** (Java `HashMap`, C++ `std::unordered_map`) her kova işaretçisinden heap üzerinde tahsis edilen düğümlere bağlanır; doluluk oranı (`Load Factor`) 1.0’ı geçse bile çalışmaya devam eder ve Java 8+ aynı kovada 8 düğüm aşılınca zinciri Red-Black Tree’ye çevirerek Hash DoS saldırılarında bile `O(log n)` garanti eder.\n\n**Perde Arkasında Adım Adım:** **Open Addressing** (Python `dict`, Rust `hashbrown` / Abseil `flat_hash_map`) tüm anahtar-değer çiftlerini bitişik tek bir dizide tutar. Çakışmada sonraki boş yuvaya bakarken sadece tek bir 64-byte Cache Line içinde kalma olasılığı yüksek olduğu için RAM Cache Miss’i en aza indirir. Ancak ardışık yuvaların dolup kümelenmesini (**Primary Clustering**) önlemek için Robin Hood Probing veya SIMD etiket taraması kullanılır; ayrıca silinen bir yuvayı doğrudan `EMPTY` yapmak arama zincirini koparacağından silme işleminde özel **Tombstone (Mezar Taşı)** işareti bırakılır.\n\n**Ölçek ve Pratik Etki:** Open Addressing bellek tüketimini ve gecikmeyi ciddi ölçüde azaltır, fakat Load Factor `~0.85`’i aştığında tarama uzunluğu hızla patlar ve tablo büyütülünce öğelerin bellek adresleri taşındığından **Pointer Stability** sağlanamaz. Büyük nesnelerde veya dışarıdan eleman referansı tutman gerektiğinde Chaining daha güvenlidir.',
        en: '**Core Mechanism:** **Separate Chaining** (Java `HashMap`, C++ `std::unordered_map`) stores pointers to heap-allocated bucket chains, functioning smoothly even past `Load Factor > 1.0`—and Java 8+ treeifies chains exceeding 8 entries into Red-Black Trees for `O(log n)` worst-case defense.\n\n**Under the Hood Step-by-Step:** **Open Addressing** (Python `dict`, Rust `SwissTable`) packs keys and values directly into one flat array. Probing neighbor slots often stays inside the same 64-byte CPU Cache Line, eliminating pointer-chasing stalls. To avoid **Primary Clustering** (long contiguous occupied runs), modern maps use Robin Hood distance balancing or SIMD metadata probes. Deleting an entry cannot simply clear the slot to `EMPTY` without breaking probe chains for later keys, so it leaves a **Tombstone** marker.\n\n**Scale & Practical Impact:** Open Addressing wins on memory density and CPU cache throughput up to ~85% load factor, yet invalidates slot pointers whenever the flat array resizes. Separate Chaining preserves pointer stability and tolerates huge values or high load gracefully.',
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
        tr: 'Normal bir İkili Arama Ağacına (BST) sayıları `1, 2, 3, 4, 5` diye sırayla eklersen her yeni sayı bir öncekinin sağına takılır. Sonuçta dallı budaklı bir ağaç değil, tek bacaklı uzun bir çubuk oluşur; bir sayıyı aramak da yine en baştan sona yürümeye (`O(n)`) döner.\n\n**AVL** ve **Red-Black Ağaçları** bu bozulmayı otomatik olarak engeller. Bir taraf diğer taraftan fazla uzadığı anda ağaç birkaç düğümü sağa veya sola **döndürür (Tree Rotation)** ve ağacın sıralama kuralını hiç bozmadan kolları tekrar eşit yüksekliğe getirir.\n\nBu sayede milyonlarca sıralı veri bile eklense ağaç hep kısa ve şişman kalır; herhangi bir veriyi bulmak, eklemek veya silmek en kötü durumda bile en fazla ~20–30 adım (`O(log n)`) sürer.',
        en: 'If you insert `1, 2, 3, 4, 5` in order into a plain Binary Search Tree (BST), every new key hangs off the right child. Instead of a balanced tree, you end up with a tall skinny stick—and searching degrades right back to `O(n)`.\n\n**AVL** and **Red-Black Trees** heal themselves automatically. Whenever one branch grows too tall relative to its sibling, the tree performs fast local **Rotations** that preserve sorted left/right order while pulling height back down.\n\nNo matter what order data arrives in, height stays tightly bounded at `O(log n)`, keeping searches, inserts, and deletes under ~20–30 hops even across millions of keys.',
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
        tr: '**Temel Mekanizma:** Her iki yapı da ikili arama ağacı özelliğini (`sol < kök < sağ`) koruyarak yüksekliği `O(log n)` sınırlar, ancak denge katılıklarında ayrılır. **AVL Tree** her düğümde sol ve sağ alt ağaç yükseklik farkının (`Balance Factor`) en fazla `1` olmasını şart koşar (`<= 1.44 log₂ n` yükseklik). **Red-Black Tree** ise düğümleri Kırmızı veya Siyah renklendirip kökten yaprağa her yolda aynı sayıda Siyah düğüm bulundurarak en uzun yolun en kısa yolun `2` katını geçmemesini sağlar.\n\n**Perde Arkasında Adım Adım:** Bir ekleme veya silme dengeyi bozduğunda **LL, RR, LR ve RL Rotasyonları** birkaç işaretçiyi `O(1)` zamanda değiştirerek ağacı yeniden dengeler. AVL daha sıkı dengeli olduğu için aramalarda ortalama 1–2 karşılaştırma daha hızlıdır, ancak tek bir silme köke kadar `O(log n)` rotasyon tetikleyebilir. Red-Black Tree ise rengi yeniden boyayarak (Recoloring) eklemede en fazla `2`, silmede en fazla `3` rotasyonla işi bitirir.\n\n**Ölçek ve Pratik Etki:** Sık güncelleme alan bellek içi yapılarda (`std::map`, Java `TreeMap`, Linux CFS işlem zamanlayıcısı) daha az rotasyon yaptığı için **Red-Black Tree** standarttır; veritabanı gibi okuma-yoğun indekslerde veya sabit arama tablolarında AVL biraz daha düşük ağaç yüksekliğiyle öne çıkar. Disk üzerinde ise 2-dallı yapılar yerine çok dallı **B+Tree** kullanılır.',
        en: '**Core Mechanism:** Both keep the BST ordering invariant (`left < node < right`) at `O(log n)` height, differing in strictness. **AVL Trees** enforce `|height(left) - height(right)| <= 1` at every node (max height `~1.44 log₂ n`), while **Red-Black Trees** enforce color invariants so the longest root-to-leaf path never exceeds `2x` the shortest.\n\n**Under the Hood Step-by-Step:** When an insert or delete tilts the tree, local `O(1)` pointer swaps (**Left/Right Rotations**) restore balance. AVL’s tighter bound trims 1–2 tree levels on reads, yet a single deletion can cascade rotations all the way back to the root. Red-Black Trees absorb most imbalances with cheap bit recoloring, needing at most 2 rotations per insert and 3 per delete.\n\n**Scale & Practical Impact:** Write-heavy in-memory engines (`std::map`, Java `TreeMap`, Linux CFS scheduler) standardize on **Red-Black Trees** for bounded rotation overhead; read-dominated in-memory indexes favor AVL. On SSDs, 2-way trees give way to high-fanout **B+Trees**.',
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
        tr: 'Arama çubuğuna `el...` yazdığın anda uygulamanın sana milyonlarca kelime arasından hemen `elma`, `elmas`, `eldiven` önerilerini çıkarması nasıl mümkün olur? Hash tablosu yalnızca tam kelime eşleşmesi (`elma` var mı?) sorusunu bilir; yarım kelimelerle öneri üretemez.\n\n**Trie (Önek Ağacı)** kelimeleri bütün halinde değil, harf harf ortak dallar üzerinden saklar. `elma`, `elmas` ve `eldiven` kelimelerinin başındaki ortak `e -> l` yolu yalnızca bir kez çizilir; `l` düğümünden sonra `m` ve `d` dallarına ayrılır. Sen arama kutusuna `el` yazdığında ağaç doğrudan `e -> l` noktasına iner ve sadece o noktadan sarkan alt dalları toplar.\n\nBu sayede sözlükte 10 bin değil 100 milyon kelime bile olsa başka harflerle başlayan hiçbir kelimeye dokunulmaz; arama hızı yalnızca yazdığın kelimenin uzunluğuna bağlı kalır.',
        en: 'How does a search bar suggest `apple`, `app`, and `apply` the instant you type `ap`—without scanning millions of unrelated words? A Hash Map only answers exact full-key matches; it cannot efficiently find everything starting with a prefix.\n\nA **Trie (Prefix Tree)** stores strings character-by-character along shared branches. Instead of repeating `a-p-p` three times, `apple`, `app`, and `apply` share one `a -> p -> p` stem before branching into `l -> e` or `l -> y`. As soon as you type `ap`, the lookup walks two hops (`a -> p`) and collects only the descendants hanging below.\n\nDictionary size stops mattering: whether there are 1,000 or 100 million words, lookup cost depends only on the length of the prefix you typed.',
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
        tr: '**Temel Mekanizma:** Trie’da kökten her çocuğa geçiş tek bir karakteri (veya IP yönlendirmede tek bir biti) temsil eder ve kelimenin bittiği düğümde `isTerminal` bayrağı ile ilişkili değer/frekans tutulur. Arama, ekleme ve önek eşleme `O(L)` zamanda çalışır (`L` = anahtar uzunluğu); yani `N` kelime sayısından bağımsızdır ve Hash çarpışması riski taşımaz.\n\n**Perde Arkasında Adım Adım:** Standart bir Trie’da her düğüme 26 veya 256 elemanlı sabit bir işaretçi dizisi koymak boş yuvalar yüzünden devasa RAM israfına yol açar (`~1–2 KB` tek düğüm!). Bunu çözmek için üretim sistemleri çocukları yalnızca dolu karakterler için küçük Hash/sıralı dizide tutar veya dallanmayan tek çocuklu harf zincirlerini tek kenarda birleştiren **Sıkıştırılmış Trie (Radix Tree / Patricia Trie)** yapısına geçer.\n\n**Ölçek ve Pratik Etki:** Trie/Radix yapıları yalnızca otomatik tamamlama ve yazım denetleyicilerinde değil, web framework’lerinin URL yönlendiricilerinde (`/api/v1/users/:id`) ve internet omurga yönlendiricilerindeki **Longest Prefix Match (IP CIDR)** tablolarında da sıfır bellek tahsisiyle çalışacak şekilde standart olarak kullanılır.',
        en: '**Core Mechanism:** Each edge in a Trie represents one character (or bit in IP routing), with `isTerminal` flags marking complete keys at ending nodes. Insert, exact lookup, and prefix matching all run in `O(L)` time (`L` = key length), independent of total key count `N` and immune to hash collisions.\n\n**Under the Hood Step-by-Step:** Allocating a fixed 256-pointer array per node wastes gigabytes on sparse branches. Production implementations replace fixed arrays with compact sorted child lists/small maps, or collapse single-child chains into multi-character edges via a **Radix Tree (Patricia Trie)** to cut node count and CPU cache misses by up to 90%.\n\n**Scale & Practical Impact:** Beyond search autocomplete and spellcheckers, compressed Tries drive high-speed HTTP routers (`/api/v1/users/:id` with zero heap allocations) and network router **Longest Prefix Match** CIDR tables.',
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
        tr: 'Masadaki 10.000 karışık kâğıdı tek seferde sıralamaya çalışmak bunaltıcıdır; oysa **Böl ve Yönet (Divide & Conquer)** stratejisi büyük işi zahmetsiz küçük parçalara ayırır. İki ünlü sıralama algoritması bunu farklı yollardan başarır.\n\n**MergeSort** kâğıtları sürekli tam ortadan ikiye böler, tek kâğıt kalana kadar parçalar ve ardından zaten sıralı olan iki desteyi fermuar gibi en öndeki iki kâğıdı kıyaslayarak birleştirir. **QuickSort** ise rastgele bir kâğıt (**Pivot**) seçer, "bundan küçükler sola, büyükler sağa" diyerek desteyi iki gruba ayırır ve aynı işlemi her iki tarafta yerinde tekrarlar.\n\nModern dillerin çoğu (Python, Java, Chrome V8) ise gerçek hayattaki verilerin zaten kısmen sıralı olmasından yararlanan ve iki dünyanın en iyi yanlarını birleştiren **Timsort** algoritmasını kullanır.',
        en: 'Sorting 10,000 shuffled papers in one pass is overwhelming, whereas **Divide & Conquer** breaks the giant mess into effortless tiny pieces. Two classic algorithms apply this idea in opposite ways.\n\n**MergeSort** splits the pile in half down to single sheets, then zips pairs of already-sorted piles back together by only comparing their top cards. **QuickSort** picks a reference item (**Pivot**), partitions everything smaller to the left and larger to the right in place, and repeats on both sides.\n\nMost modern language runtimes (Python, Java, V8) use **Timsort**, a clever hybrid that detects naturally sorted chunks in real-world data and merges them cleanly.',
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
        tr: '**Temel Mekanizma:** Karşılaştırmaya dayalı tüm genel sıralamaların teorik alt sınırı `O(n log n)`dir. **MergeSort** kesin `O(n log n)` en kötü durum süresi ve **Kararlı (Stable)** sıralama (eşit anahtarlı öğelerin göreli sırasını koruma) verir, ancak birleştirme aşaması için `O(n)` ek bellek gerektirir. **QuickSort** diziyi yerinde bölerek `O(log n)` yığın belleğiyle ve yüksek CPU Cache yerelliğiyle çalışır.\n\n**Perde Arkasında Adım Adım:** Standart QuickSort’ta hep ilk veya son elemanı pivot seçmek, zaten sıralı bir dizide `O(n²)` çöküşü yaratır. Üretim kütüphaneleri bunu **Rastgele/Median-of-3 Pivot** veya **Introsort** (C++ `std::sort` — özyineleme derinliği `2 log n`’i geçerse otomatik `HeapSort`’a geçerek `O(n log n)` garantileyen hibrit) ile çözer. **Timsort** ise dizideki artan/azalan doğal alt dizileri (**Runs**) bulur, çok küçük parçaları Insertion Sort ile tamamlayıp MergeSort kurallarıyla birleştirir.\n\n**Ölçek ve Pratik Etki:** RAM’e sığmayan çok gigabaytlık veritabanı `ORDER BY` veya Hadoop/Spark sıralamalarında ardışık disk okuması yaptığı için **External MergeSort** rakipsizdir. RAM içi küçük/orta sayı dizilerinde ise ekstra bellek ayırmadığı için QuickSort/Introsort daha hızlı çalışır.',
        en: '**Core Mechanism:** Comparison sorting has an `O(n log n)` lower bound. **MergeSort** guarantees `O(n log n)` worst-case runtime and **Stability** (preserving original relative order of equal keys) at the cost of `O(n)` auxiliary buffer RAM. **QuickSort** partitions in place with `O(log n)` stack space and superior CPU cache locality.\n\n**Under the Hood Step-by-Step:** Naive QuickSort degrades to `O(n²)` on sorted inputs if it picks a bad pivot. Production libraries guard against this via **Median-of-3 / Random Pivots** or **Introsort** (C++ `std::sort`, which switches to `HeapSort` if recursion exceeds `2 log n`). **Timsort** (Python, Java) scans for existing sorted runs, pads tiny runs with Insertion Sort (great on L1 cache), and merges them stably.\n\n**Scale & Practical Impact:** Whenever data spills past RAM (PostgreSQL `ORDER BY` exceeding `work_mem`, Spark shuffles), **External MergeSort** wins via sequential disk I/O. For in-memory primitive/struct slices, Introsort/QuickSort leads on raw throughput.',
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
        tr: 'Bir Dinamik Programlama (DP) problemini çözerken aynı doğru cevaba iki zıt yönden yürüyebilirsin: ya büyük sorudan başlayıp ihtiyaç duydukça küçük parçaları hesaplarsın ya da en küçük temel taşlardan başlayıp yukarıya doğru inşa edersin.\n\n**Memoization (Top-Down)** özyinelemeli fonksiyonu doğal haliyle bırakır; fonksiyon bir alt soruyu ilk kez gördüğünde hesaplayıp bir not defterine (cache) yazar, ikinci kez sorulduğunda defterden okur. **Tabulation (Bottom-Up)** ise hiç kendini çağıran fonksiyon yazmaz; `dp[0]`, `dp[1]` gibi en küçük cevaplardan başlayıp bir döngüyle tabloyu adım adım sonuca kadar doldurur.\n\nİki yaklaşım da aynı matematiksel fikre dayanır ve aynı zaman karmaşıklığına ulaşır; ancak biri yazması kolay ve sezgiselken diğeri belleği küçültmekte ve yığın taşmasını önlemekte çok daha güçlüdür.',
        en: 'Every Dynamic Programming (DP) problem can be solved from two opposite directions: start from the big goal and compute pieces on demand, or start from the tiniest base cases and build upward.\n\n**Memoization (Top-Down)** keeps natural recursive code and simply attaches a notebook (cache): the first time a subproblem appears, it computes and saves it; any repeat call reads the notebook immediately. **Tabulation (Bottom-Up)** skips recursion altogether, starting from `dp[0]` and `dp[1]` and filling a table row-by-row in a loop until reaching the final answer.\n\nBoth achieve the same big-O speedup, yet Top-Down excels at quick prototyping while Bottom-Up avoids stack limits and shrinks memory dramatically.',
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
        tr: '**Temel Mekanizma:** **Memoization** yalnızca gerçekten ulaşılan alt durumları tembel biçimde (Lazy Evaluation) hesaplar; durum uzayı seyrekse tüm tabloyu dolduran Tabulation’dan daha az iş yapabilir. Ancak her özyineleme adımı Call Stack’te yeni bir çerçeve açtığı için derin girdilerde (`n > 10.000`) **Stack Overflow** riski taşır ve fonksiyon çağrı maliyeti öder.\n\n**Perde Arkasında Adım Adım:** **Tabulation** durum geçişlerini topolojik sıraya koyarak ardışık bir `for` döngüsünde hesaplar; bu sayede CPU Cache yerelliği mükemmel olur ve Stack Overflow riski sıfırlanır. Üstelik çoğu problemde `dp[i]` yalnızca bir önceki satıra (`dp[i-1]`) veya birkaç değişkene bağlı olduğundan, eski satırları atarak **Rolling Array** tekniğiyle belleği `O(n²)`’den `O(n)`’e, hatta `O(1)`’e indirebilirsin.\n\n**Ölçek ve Pratik Etki:** Karmaşık ağaç/graf geçişli problemlerde önce Top-Down Memoization ile mantığı hatasız kurmak hızlıdır; üretimde büyük metin hizalama (Levenshtein Edit Distance) veya uzun zaman serileri işlenecekse bellek sıkıştırmalı Bottom-Up Tabulation’a dönüştürülür.',
        en: '**Core Mechanism:** **Memoization** evaluates only reachable states lazily—useful when the state space is sparse and many table cells would stay unused. Yet every recursive hop pushes a Call Stack frame, risking **Stack Overflow** on deep inputs (`n > 10,000`) and paying function-call overhead.\n\n**Under the Hood Step-by-Step:** **Tabulation** orders state transitions topologically inside plain `for` loops, eliminating call-stack limits and maximizing sequential CPU Cache hits. Better still, when `dp[i]` depends only on the previous row (`dp[i-1]`), a **Rolling Array** overwrites old rows in place, compressing space from `O(n²)` down to `O(n)` or `O(1)`.\n\n**Scale & Practical Impact:** Engineers often prototype tricky multi-dimensional transitions with Top-Down Memoization for clarity, then rewrite performance-critical engines (like spellcheck Edit Distance or Knapsack solvers) into space-compressed Bottom-Up Tabulation.',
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
        tr: 'Bilgisayar belleğinde eksi (`-`) işareti veya ondalık virgülü (`,`) diye özel semboller yoktur—her şey yalnızca `0` ve `1` bitlerinden oluşur. Peki donanım `-5` gibi negatif bir tam sayıyı veya `3.14` gibi kesirli bir sayıyı bu iki rakamla nasıl temsil eder?\n\nNegatif tam sayılar için **Two’s Complement (İkiye Tümleyen)** icat edilmiştir: sayıyı ters çevirip `1` ekleyerek elde edilen bu kodlama sayesinde çıkarma işlemi bile ekstra devreye ihtiyaç duymadan normal toplama devresinde doğru sonucu verir ve tek bir `0` gösterimi kalır. Ondalıklı sayılar (**IEEE 754**) ise sayıyı bilimsel gösterim gibi parçalara ayırır: artı/eksi işareti, basamakları taşıyan kısım ve ikinin kuvveti.\n\nAncak 2’lik tabanda `0.1` gibi basit bir ondalık sayı bile sonsuza kadar devrettiği için yuvarlanır; işte bu yüzden JavaScript veya Python’da `0.1 + 0.2 === 0.30000000000000004` gibi şaşırtıcı sonuçlarla karşılaşırız.',
        en: 'Computer memory has no minus sign (`-`) and no decimal dot (`.`)—only raw `0` and `1` bits. How does hardware represent `-5` or `3.14` using just two digits?\n\nFor negative integers, **Two’s Complement** flips every bit and adds `1`; this clever encoding lets subtraction reuse the exact same addition hardware and leaves only one representation for zero. For decimals, **IEEE 754 Floating-Point** stores numbers in binary scientific notation: a sign bit, significant digits, and a power-of-two exponent.\n\nBecause base-10 fractions like `0.1` repeat infinitely in base-2, floats must round them slightly—explaining why `0.1 + 0.2` famously evaluates to `0.30000000000000004` across JavaScript, Python, and C.',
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
        tr: '**Temel Mekanizma:** `N`-bit işaretli Two’s Complement tam sayılar `[-2^(N-1), +2^(N-1) - 1]` aralığını kaplar (ör. 8-bit `-128..+127`, 32-bit `-2.14M..+2.14M`). En soldaki bit işaret bitidir ve `-x = ~x + 1` kuralıyla `5 + (-5)` toplandığında taşan bit atılarak doğrudan `0` elde edilir. **IEEE 754 `float64`** (JS `number`) ise 64 biti `1` işaret + `11` üs (Exponent) + `52` anlamlı basamak (Mantissa) olarak böler.\n\n**Perde Arkasında Adım Adım:** `float64` gizli öncü `1` bitiyle birlikte `53` bitlik tam sayı kesinliği sunar; bu yüzden `2^53 - 1` (`Number.MAX_SAFE_INTEGER`) sınırını aşan tam sayılarda tek sayılar yuvarlanarak kaybolur (`9007199254740992 === 9007199254740993`!). Benzer biçimde `0.1` ikilik sistemde `0.0001100110011...` olarak sonsuz devrettiği için 53. bitte yuvarlanır. Yapay zeka eğitiminde ise daha küçük `FP16`, `BF16` (8-bit geniş üs aralığıyla taşmayı önleyen Google Brain formatı) ve `INT8` formatları kullanılır.\n\n**Ölçek ve Pratik Etki:** 64-bit veritabanı/Snowflake ID’lerini JSON üzerinden JS `number`’a parse etmek alt bitleri sessizce bozar (`string` veya `BigInt` gerekir). Öte yandan finansal sistemlerde kuruş kaymasını önlemek için fiyatlar asla `float` tutulmaz; Stripe ve bankacılık altyapıları tutarları tam sayı `cent`/`kuruş` veya sabit noktalı `Decimal` olarak saklar.',
        en: '**Core Mechanism:** `N`-bit signed Two’s Complement spans `[-2^(N-1), 2^(N-1) - 1]` (e.g., `-128..+127` for 8-bit). The MSB carries negative weight, and computing `-x = ~x + 1` lets `5 + (-5)` wrap cleanly to `0` through ordinary binary addition. **IEEE 754 `float64`** splits 64 bits into `1` sign + `11` exponent + `52` mantissa bits.\n\n**Under the Hood Step-by-Step:** With an implicit leading `1`, `float64` represents exact integers only up to `2^53 - 1` (`Number.MAX_SAFE_INTEGER`); beyond that, odd integers round away (`9007199254740992 === 9007199254740993`). Base-10 fractions like `0.1` repeat infinitely in binary (`0.000110011...`) and round at bit 53. In AI workloads, smaller formats like `BF16` (keeping `float32`’s 8-bit exponent range) and `INT8` trade tiny mantissa precision for 2–4x VRAM and Tensor Core speed.\n\n**Scale & Practical Impact:** Parsing 64-bit Snowflake IDs into JS `number` silently corrupts low digits (`string` or `BigInt` is mandatory), and storing money in floats leaks cents—payment gateways like Stripe store integer minor units (cents) or exact `Decimal` types.',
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
        tr: 'Bir işlemcinin boru hattı (Pipeline) aynı anda 15 komutu birden işlerken önüne bir `if (x > 10)` koşulu çıkarsa ne olur? `x`’in değerinin hesaplanmasını 15 saat döngüsü boyunca eli kolu bağlı beklemek tüm fabrikayı durdurmak olurdu.\n\nModern CPU bunun yerine **Dallanma Tahmini (Branch Prediction)** yapar: geçmişte o `if`’in hangi tarafa döndüğüne bakar ve "Son 99 seferde hep `true` oldu, kesin yine `true` olacak!" diyerek beklemeden o yoldaki komutları önceden çalıştırmaya (**Speculative Execution**) başlar. Tahmin tutarsa sıfır zaman kaybıyla akıp gider; tutmazsa sadece yanlış hesapladığı taslak işleri çöpe atıp doğru yoldan yeniden başlar.\n\nAyrıca işlemci birbirine bağımlı olmayan sonraki komutları sırasını bekletmeden öne çekebilir (**Out-of-Order Execution**), böylece bir komut belleği beklerken çekirdek boş oturmaz.',
        en: 'When a CPU pipeline has 15 instructions in flight and hits an `if (x > 10)` condition, waiting 15 clock cycles to learn whether `x` passes would grind the entire assembly line to a halt.\n\nInstead, modern processors use **Branch Prediction**: checking recent history ("this loop went `true` the last 99 times!"), the CPU immediately guesses the winning path and runs ahead (**Speculative Execution**). If the guess is right, zero time was lost; if wrong, it simply discards the temporary draft work and restarts down the true branch.\n\nAlongside prediction, **Out-of-Order Execution** lets the core execute independent later instructions while an earlier one waits on slow memory, keeping circuits busy every cycle.',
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
        tr: '**Temel Mekanizma:** Modern x86/ARM çekirdekleri küresel ve yerel dallanma geçmişi tablolarını birleştiren **TAGE** gibi gelişmiş tahmincilerle `%95–99` doğruluk yakalar. Tahmin edilen yoldaki komutlar **Reorder Buffer (ROB)** içinde geçici fiziksel register’lara yazılır ve yalnızca dallanma gerçekten doğrulandığında mimari duruma kalıcı olarak işlenir (Commit / Retire).\n\n**Perde Arkasında Adım Adım:** **Out-of-Order (OoO) Execution** motoru, Instruction Window içindeki yüzlerce komuttan veri bağımlılığı hazır olanları yakalayıp boş ALU birimlerine yollar; bu sayede bir bellek okuma komutu `80 ns` RAM’i beklerken arkadaki bağımsız matematik işlemleri tamamlanır. Ancak dallanma tahmini yanlış çıktığında (**Branch Misprediction**) ROB’daki tüm spekülatif işler iptal edilir (Pipeline Flush) ve yaklaşık `15–20` saat döngüsü kaybedilir.\n\n**Ölçek ve Pratik Etki:** Tahmin edilebilir döngülerde CPU olağanüstü hızlıdır; ancak rastgele, `%50/%50` dağılımlı veriler üzerinde `if (arr[i] >= 128)` koşulu koşmak tahminciyi çaresiz bırakır. Diziyi önceden sıralamak ya da `if` yerine koşullu taşıma (`CMOV` / bit maskesiyle **Branchless** kod) yazmak, analitik motorlarda (DuckDB) ve sıcak döngülerde 3–4x hız kazandırır.',
        en: '**Core Mechanism:** Modern cores achieve `95–99%` prediction accuracy via multi-table history predictors like **TAGE**. Speculated instructions execute into temporary renamed registers inside the **Reorder Buffer (ROB)** and only commit permanently once the branch direction is verified.\n\n**Under the Hood Step-by-Step:** Simultaneously, the **Out-of-Order (OoO)** scheduler scans hundreds of queued instructions and dispatches any whose operands are ready, hiding an `80 ns` RAM stall behind independent math ops. When a branch prediction fails (**Misprediction**), the ROB flushes all speculative work after the branch and restarts, burning ~`15–20` cycles.\n\n**Scale & Practical Impact:** While predictable loops fly, branching on random 50/50 unsorted data causes continuous pipeline flushes. Sorting data beforehand or replacing `if` with conditional moves (`CMOV`) and **branchless** bitmasks (as in DuckDB) yields 3–4x speedups in tight loops.',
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
        tr: 'İşlemci RAM’den tek bir sayı istediğinde bellek sistemi ona sadece o 4 baytı getirmez; "Büyük ihtimalle hemen yanındaki sayıları da birazdan isteyeceksin" diyerek **64 baytlık bütün bir paketi (Cache Line)** tek seferde çipin içine çeker.\n\nEğer verilerin bellekte bir dizi gibi yan yana duruyorsa (**Uzamsal Yerellik / Spatial Locality**), ilk elemanı okurken ödenen bekleme süresinden sonra sıradaki 15 sayı zaten L1 Cache’te hazır bekler ve bedavaya gelir. Aynı şekilde az önce okuduğun bir veriyi az sonra tekrar kullanman (**Zamansal Yerellik / Temporal Locality**) da verinin sıcak önbellekte kalmasını sağlar.\n\nÖnbellek yerelliğini anlamak, neden aynı `O(n)` karmaşıklığa sahip iki koddan birinin saniyeler içinde biterken diğerinin bellek bekleyerek donduğunu açıklar.',
        en: 'When the CPU asks RAM for a single 4-byte integer, memory does not return just 4 bytes—it ships an entire **64-byte Cache Line** containing its neighbors, betting you will need them next.\n\nIf your items sit side-by-side in memory (**Spatial Locality**), paying one RAM trip pulls in the next 15 numbers for free right inside L1 Cache. Likewise, reusing recently touched variables (**Temporal Locality**) keeps them hot on-chip.\n\nUnderstanding cache locality explains a crucial engineering mystery: why two loops with identical `O(n)` Big-O complexity can differ by 20x in real wall-clock speed.',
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
        tr: '**Temel Mekanizma:** Tipik x86-64 ve ARM64 işlemcilerde cache satırı **64 bayt** (Apple Silicon’da L1/L2 arası 128 bayt) genişliğindedir. Bir `Cache Miss` yaşandığında CPU bellekten tüm 64-byte satırı L1’e getirir; buna ek olarak donanım **Stride Prefetcher** birimi ardışık erişim kalıbını algılayıp sonraki satırları sen istemeden önbelleğe yükler.\n\n**Perde Arkasında Adım Adım:** İki boyutlu bir matriste satır bazlı (**Row-Major**, `matrix[r][c]`) yürümek bitişik adresleri okuduğu için neredeyse %100 Cache Hit sağlar; oysa sütun bazlı (**Column-Major**, `matrix[c][r]`) atlamak her adımda farklı bir 64-byte satırına zıplayarak 5–10x yavaşlar. Benzer biçimde nesne yönelimli **Array of Structs (AoS)** yapısında sadece `x` koordinatını toplarken yanındaki kullanılmayan `name/color` alanları da cache satırını doldurup kirletir; **Struct of Arrays (SoA)** düzeni ise tüm `x`’leri yan yana paketleyerek 64 baytın %100’ünü verimli kullanır.\n\n**Ölçek ve Pratik Etki:** Çok çekirdekli kodlarda iki çekirdeğin aynı 64-byte satırdaki iki ayrı değişkene yazması **False Sharing** yaratarak MESI tutarlılık trafiğini patlatır. Oyun motorları (ECS) ve analitik sütun veritabanları (ClickHouse, Apache Parquet) bu ilkelerle bellek bant genişliğini maksimuma çıkarır.',
        en: '**Core Mechanism:** On x86-64 and most ARM64 cores, the cache transfer unit is a **64-byte Cache Line** (128 bytes on Apple Silicon). Every Cache Miss loads a full 64-byte aligned block, and hardware **Stride Prefetchers** automatically stream upcoming sequential lines ahead of the execution core.\n\n**Under the Hood Step-by-Step:** Traversing a 2D C/Rust matrix in **Row-Major** order (`matrix[r][c]`) consumes every byte in each fetched line; striding **Column-Major** skips across lines and runs 5–10x slower. Likewise, summing only `entity.x` across an **Array of Structs (AoS)** wastes cache line bytes on unused `name` and `health` fields, whereas **Struct of Arrays (SoA)** packs all `x` values contiguously for 100% cache-line utilization.\n\n**Scale & Practical Impact:** In multicore code, independent fields sharing one 64-byte line trigger **False Sharing** invalidations across cores. Game Entity Component Systems (Unity DOTS, Bevy) and columnar databases (ClickHouse, Parquet) rely on SoA locality to saturate memory bandwidth.',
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
        tr: 'Bir SSD’den 2 gigabaytlık bir video dosyasını RAM’e taşırken işlemcinin her bir baytı tek tek okuyup başka bir adrese kopyalaması akıl almaz bir zaman kaybı olurdu; dünyanın en hızlı şefinin mutfakta bulaşık taşıması gibi CPU bütün işini bırakıp kuryelik yapmak zorunda kalırdı.\n\n**DMA (Doğrudan Bellek Erişimi — Direct Memory Access)** bu yükü CPU’nun omzundan alır. İşlemci sadece özel bir DMA kontrolcüsüne "Diskteki şu adresten 2 GB veriyi al, RAM’deki şu adrese bırak, bitince bana haber ver" emrini gönderir ve hemen diğer programları çalıştırmaya devam eder.\n\nAynı mantık bir adım öteye taşındığında (**Zero-Copy I/O**) diskten gelen dosya uygulama belleğine hiç uğramadan doğrudan ağ kartına aktarılır; böylece video akış sunucuları ve Kafka gibi sistemler işlemciyi neredeyse hiç yormadan saniyede gigabaytlarca veri servis edebilir.',
        en: 'If the CPU had to personally pick up every single byte from an SSD and carry it into RAM, reading a 2 GB video would stall the processor like a head chef hauling grocery boxes instead of cooking.\n\n**DMA (Direct Memory Access)** delegates that grunt work to dedicated hardware: the CPU simply tells the DMA controller "transfer 2 GB from this device address to that RAM address, and interrupt me when done," then immediately moves on to useful computation.\n\nTaking this one step further, **Zero-Copy I/O** streams bytes straight from the storage buffer to the network card without ever copying them through user-space app memory—letting media servers and brokers like Kafka saturate multi-gigabit links with minimal CPU load.',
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
        tr: '**Temel Mekanizma:** **PCIe (PCI Express)** yüksek hızlı seri nokta-nokta veri yolları (x1, x4, x16 hatları) üzerinden NVMe SSD, GPU ve ağ kartlarını (NIC) doğrudan bellek denetleyicisine bağlar. DMA kontrolcüsü sistem veriyolu sahipliğini (Bus Mastering) alarak fiziksel RAM sayfaları ile aygıt tamponları arasında CPU müdahalesi olmadan aktarım yapar ve bitişte CPU’ya bir donanım kesmesi (**Interrupt / MSI-X**) gönderir.\n\n**Perde Arkasında Adım Adım:** Klasik bir dosya gönderiminde veri 4 kez kopyalanır ve 4 bağlam değişimi (Context Switch) yaşanır: Disk -> Kernel Page Cache -> User Space Buffer -> Kernel Socket Buffer -> NIC. Linux `sendfile()` veya `splice()` kullanan **Zero-Copy I/O** ise veriyi diskten DMA ile Kernel Page Cache’e alır, ardından yalnızca bellek tanımlayıcısını (Descriptor + uzunluk) NIC’in DMA motoruna vererek doğrudan ağa gönderir; User Space’e hiç kopya yapılmaz.\n\n**Ölçek ve Pratik Etki:** Apache Kafka, NGINX ve statik CDN sunucuları bu sayede tek makinede 100 Gbps ağ arayüzlerini CPU darboğazına takılmadan doyurur. Yapay zeka eğitiminde ise **NVIDIA GPUDirect Storage** veriyi CPU RAM’ine bile uğratmadan NVMe SSD’den PCIe üzerinden doğrudan GPU VRAM’ine DMA ile aktarır.',
        en: '**Core Mechanism:** **PCIe** links NVMe SSDs, NICs, and GPUs over high-speed serial lanes (`x4`/`x16`) to the root complex. Using bus mastering, the **DMA controller** streams blocks directly between device buffers and pinned physical RAM pages without CPU instruction involvement, raising an **MSI-X interrupt** only upon completion.\n\n**Under the Hood Step-by-Step:** A naive `read()` + `write()` file server incurs 4 copies and 4 user/kernel context switches: Disk -> Kernel Page Cache -> User Buffer -> Kernel Socket Buffer -> NIC. **Zero-Copy I/O** (`sendfile()`, `splice()`) eliminates the user-space roundtrip completely: DMA fills the Kernel Page Cache, and the NIC’s scatter-gather DMA engine reads straight from those kernel pages onto the wire.\n\n**Scale & Practical Impact:** Kafka and NGINX saturate 100 Gbps links using `sendfile` zero-copy with a fraction of normal CPU usage, while **NVIDIA GPUDirect Storage** extends DMA across PCIe from NVMe SSDs straight into GPU VRAM, bypassing host RAM altogether.',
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
        tr: 'Bir fotoğraftaki 1 milyon pikselin parlaklığını %10 artırmak istediğinde normal bir döngü her piksel için sırayla tek tek toplama yapar. Aynı basit işlemi bir milyon kez tekrarlamak bilgisayarın zamanını boşa harcar.\n\n**SIMD (Single Instruction, Multiple Data — Tek Komut, Çok Veri)** işlemciye geniş bir matbaa kalıbı verir: tek bir sayı yerine yan yana duran 8 veya 16 sayıyı aynı anda devasa bir vektör kutusuna (Register) yükler ve **tek bir CPU saat döngüsünde** hepsini birden toplar veya çarpar!\n\nBu sayede aynı işlemci çekirdeği, ekstra çekirdek veya GPU açmadan bile video işleme, ses miksajı ve dev JSON ayrıştırma gibi işleri 4 ila 16 kat daha hızlı bitirebilir.',
        en: 'Suppose you want to brighten 1 million pixels in a photo by 10%. A regular scalar loop walks pixel by pixel, repeating the exact same addition a million separate times.\n\n**SIMD (Single Instruction, Multiple Data)** works like a wide printing press instead of a single hand stamp: the CPU loads 8 or 16 adjacent numbers into one wide vector register and adds or multiplies all of them in a **single clock instruction**.\n\nWithout spinning up extra threads or a GPU, SIMD multiplies single-core throughput by 4x to 16x for media codecs, vector databases, and blazing-fast JSON parsers.',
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
        tr: '**Temel Mekanizma:** Modern işlemciler geniş vektör register’ları ve özel SIMD komut setleri sunar: x86 tarafında **SSE** (128-bit), **AVX2** (256-bit — 8 adet `float32` veya 4 adet `float64`) ve **AVX-512** (512-bit — 16 adet `float32`); ARM tarafında **NEON** (128-bit) ve **SVE**. Tek bir `VADDPS` komutu iki 256-bit register’daki 8 çift sayıyı paralel toplar.\n\n**Perde Arkasında Adım Adım:** Derleyiciler (GCC, Clang/LLVM `-O3`) bitişik diziler üzerinde temiz, yan etkisiz döngüler gördüğünde **Auto-Vectorization** ile kodu otomatik SIMD’ye çevirir. Ancak döngüde önceki adıma bağımlılık varsa (`a[i] = a[i-1] + b[i]`), işaretçiler birbirinin üstüne binebiliyorsa (**Pointer Aliasing**, C’de `restrict` eksikliği) veya karmaşık `if/else` dallanması bulunuyorsa derleyici vektörleştirmeden vazgeçer. Koşullu işlemler elle veya **Maskeli Vektör Operasyonlarıyla (Vector Bitmasks)** dallanmasız yazılır.\n\n**Ölçek ve Pratik Etki:** `simdjson` saniyede gigabaytlarca JSON’u AVX2/NEON bit maskeleriyle ayrıştırır; Rust `hashbrown` (SwissTable) 16 kova etiketini tek SIMD komutunda kontrol eder; NumPy, Polars ve DuckDB ise Python döngüleri yerine altta C/Rust SIMD çekirdeklerini çalıştırır.',
        en: '**Core Mechanism:** Modern CPUs expose wide vector registers: x86 **SSE** (128-bit), **AVX2** (256-bit — 8× `float32`), and **AVX-512** (512-bit — 16× `float32`), alongside ARM **NEON** (128-bit) and **SVE**. A single vector instruction executes across all packed lanes simultaneously.\n\n**Under the Hood Step-by-Step:** Compilers (LLVM/GCC `-O3`) apply **Auto-Vectorization** to simple contiguous loops, turning scalar iterations into packed vector ops. However, loop-carried dependencies (`a[i] = a[i-1] + 1`), potential **Pointer Aliasing** (solved via `restrict` or Rust slices), or messy `if/else` branches force compilers back to scalar mode—which performance libraries overcome using intrinsics and branchless **vector bitmasks**.\n\n**Scale & Practical Impact:** Libraries like `simdjson` parse gigabytes of JSON per second, `SwissTable` probes 16 hash control bytes in one instruction, and Polars/DuckDB/NumPy execute vectorized C/Rust kernels for 4–16x speedups.',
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
        tr: 'Bir GPU’da aynı anda on binlerce thread çalıştığını duyduğunda her birinin kafasına göre ayrı iş yaptığını düşünebilirsin; oysa GPU’lar tıpkı 32 kişilik senkronize yürüyüş mangaları gibi çalışır. Bu 32 thread’lik temel yürütme grubuna **Warp** denir.\n\nBir Warp içindeki 32 thread’in tamamı aynı anda tek bir komutu farklı veriler üzerinde uygular. Eğer bir `if/else` koşulunda 16 thread birinci yolu, diğer 16 thread ikinci yolu seçerse (**Warp Divergence**), manga aynı anda iki farklı yere gidemeyeceği için önce ilk grubu çalıştırıp diğerlerini bekletir, sonra ikinci grubu çalıştırır ve hız yarıya düşer.\n\nÖte yandan yapay zeka modellerinde çoğu zaman sınırlayıcı etken matematiğin hızı değil, model ağırlıklarını dev **VRAM** bellekten çekirdeklere taşıma hızı olan **VRAM Bant Genişliği**dir.',
        en: 'Hearing that a GPU runs tens of thousands of threads might sound like total independence, yet GPU threads actually march in synchronized 32-thread squads called **Warps**.\n\nAll 32 threads in a Warp share one instruction stream across 32 different data items. If an `if/else` sends 16 threads left and 16 threads right (**Warp Divergence**), the squad cannot split in two—it executes the left group while masking off the right, then runs the right group, cutting efficiency in half.\n\nMeanwhile, in modern Large Language Models, the true speed limit is often not raw math speed, but **VRAM Bandwidth**—how fast weights stream out of GPU memory to the cores.',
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
        tr: '**Temel Mekanizma:** NVIDIA CUDA mimarisinde thread’ler **Grid -> Thread Block -> 32-thread Warp** hiyerarşisinde organize edilir ve **Streaming Multiprocessor (SM)** birimleri üzerinde yürütülür. Bir Thread Block içindeki thread’ler çok hızlı çip içi **Shared Memory (SRAM)** üzerinden işbirliği yapar; buna karşılık tüm model ağırlıkları saniyede `1–3+ TB/s` bant genişliği sunan harici **HBM/GDDR VRAM**’de yaşar.\n\n**Perde Arkasında Adım Adım:** Bellek verimliliği için aynı Warp içindeki 32 thread’in ardışık VRAM adreslerini okuması gerekir (**Coalesced Memory Access**), böylece donanım 32 okumayı tek bir geniş bellek işleminde birleştirir. Hesaplama yoğunluğu (Arithmetic Intensity = FLOPs / Byte) açısından LLM eğitimi ve uzun girdi işleme (Prefill) büyük matris blokları kullandığı için **Compute-Bound** (Tensor Core sınırı) iken; tek tek kelime üretimi (Token Decoding) her kelime için tüm model ağırlıklarını VRAM’den baştan okuduğu için **Memory-Bandwidth-Bound**dur.\n\n**Ölçek ve Pratik Etki:** Birden fazla işlemi arada VRAM’e yazıp geri okumadan tek çekirdekte birleştirmek (**Kernel Fusion**, ör. Triton veya FlashAttention) ara veriyi çip içi SRAM’de tutarak 2–4x hızlanma sağlar. PyTorch içinde sık sık `.cpu()` veya `.item()` çağırmak ise GPU boru hattını durdurup senkronizasyon darboğazı yaratır.',
        en: '**Core Mechanism:** CUDA organizes threads into **Grid -> Thread Block -> 32-thread Warp** hierarchies scheduled across **Streaming Multiprocessors (SMs)**. Threads within a block share fast on-chip **Shared Memory (SRAM)**, while large tensors reside in **HBM/GDDR VRAM** delivering `1–3+ TB/s` bandwidth.\n\n**Under the Hood Step-by-Step:** Peak memory speed requires **Coalesced Memory Access**, where the 32 threads in a warp read contiguous VRAM addresses so hardware merges them into a single wide transaction. Analyzing **Arithmetic Intensity** (FLOPs per byte moved) reveals a stark split: LLM training and prompt prefill saturate **Tensor Cores** (**Compute-Bound**), whereas autoregressive token decoding streams all model weights from VRAM for a single token (**VRAM-Bandwidth-Bound**).\n\n**Scale & Practical Impact:** Fusing consecutive layers into one CUDA/Triton kernel (**Kernel Fusion**, such as FlashAttention) keeps intermediates in on-chip SRAM instead of bouncing through VRAM, yielding 2–4x speedups. Avoid calling `.cpu()` or `.item()` inside loops, which stalls asynchronous GPU streams.',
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

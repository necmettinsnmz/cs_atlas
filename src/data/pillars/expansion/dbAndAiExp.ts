import type { ConceptNode } from '../../../types/atlas';

export const DB_AND_AI_EXPANSION: ConceptNode[] = [
  {
    id: 'query-planner-cost-joins',
    parentId: 'normalization-joins',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'Maliyet Tabanlı Sorgu Planlayıcı, Histogramlar ve Join Algoritmaları',
      en: 'Cost-Based Query Optimizers, Histograms & Join Algorithms',
    },
    shortSummary: {
      tr: 'SQL sorgularının arka planda hangi sırayla çalıştırılacağını seçen istatistik motoru ve Hash, Merge, Nested Loop join stratejileri.',
      en: 'How database engines use column statistics to pick execution plans and choose between Hash, Merge, and Nested Loop joins.',
    },
    tags: ['query optimizer', 'cost-based', 'histogram', 'hash join', 'merge join', 'nested loop', 'explain'],
    intuition: {
      explanation: {
        tr: 'Bir SQL sorgusu yazdığında veritabanına veriyi **nasıl** getireceğini değil, yalnızca **ne** istediğini söylersin. Arka planda çalışan **Sorgu Planlayıcı (Query Optimizer)** ise aynı sonuca ulaşan yüzlerce farklı yürütme yolunu saniyenin binde birinde değerlendirir ve en düşük maliyetli rotayı seçer. İki büyük tabloyu birleştirirken önce hangisini okuyacağı, indeks kullanıp kullanmayacağı ya da veriyi bellekte geçici olarak sıralayıp sıralamayacağı tamamen bu karar mekanizmasına bağlıdır.\n\nDoğru rotayı seçmek için planlayıcı, her sütundaki değer dağılımını özetleyen **histogram** adı verilen küçük haritalara bakar. Bir e-ticaret tablosunda siparişlerin yüzde doksan dokuzunun `tamamlandi`, yalnızca binde birinin `iptal` durumunda olduğunu bilmiyorsa, `iptal` siparişlerini ararken indeks yerine tüm tabloyu baştan sona taramaya karar verebilir ve sistemi kilitleyebilir.\n\nVeriyi birleştirme anında ise üç temel strateji yarışır: küçük listelerde satır satır eşleştiren **Nested Loop**, büyük tablolarda bir tarafı hızlı arama tablosuna dönüştüren **Hash Join** ve zaten sıralı verileri fermuar gibi birleştiren **Sort-Merge Join**. Bu mekanizma olmadan bir join sorgusu saniyeler yerine saatlerce sürebilir; bu yüzden PostgreSQL, MySQL ve Oracle gibi tüm modern ilişkisel veritabanlarının kalbi bu planlayıcıda atar.',
        en: 'When you write a SQL query, you declare **what** data you want rather than **how** to fetch it. Behind the scenes, a **Cost-Based Query Optimizer** evaluates dozens of candidate execution plans in milliseconds and picks the cheapest path. Whether the engine reads table A before table B, jumps through an index, or streams rows sequentially depends entirely on this planner.\n\nTo estimate the size of intermediate results before running anything, the optimizer consults compact data maps called **histograms** that summarize value frequencies in each column. Without knowing that 99% of orders have `status = shipped` while only 0.1% are `disputed`, a planner might assume both filters are equally selective and mistakenly scan an entire multi-million-row table instead of using an index.\n\nWhen combining rows across tables, three core join algorithms compete: **Nested Loop** for tiny or indexed lookups, **Hash Join** for building an in-memory lookup table over unsorted streams, and **Sort-Merge Join** for zipping two pre-sorted inputs together. Without smart cost-based plan selection, a single reporting query can degrade from 20 milliseconds to hours of disk thrashing across every modern relational database.',
      },
      analogy: {
        title: {
          tr: 'Trafik Yoğunluğuna Göre Rota Seçen Navigasyon',
          en: 'A GPS Navigator Weighing Live Traffic Costs',
        },
        story: {
          tr: 'İki şehir arasında üç yol vardır: dar köy yolu (Nested Loop), otoyol kavşağı (Hash Join) ve paralel tren hattı (Merge Join). Navigasyon, yoldaki araç sayısına (histogram istatistiklerine) bakıp en az yakıt ve süre harcayacak rotayı yola çıkmadan seçer.',
          en: 'Three routes link two towns: a narrow side street (Nested Loop), a highway interchange (Hash Join), and parallel rail tracks (Merge Join). Checking traffic density maps (histograms) before departure lets the GPS pick the fastest route every time.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern ilişkisel veritabanları, klasik kural tabanlı yaklaşımları bırakıp **System R** ve **Volcano/Cascades** mimarilerinden miras kalan **Cost-Based Optimizer (CBO)** modellerini kullanır. Ayrıştırılan SQL ağacı önce mantıksal cebir ifadelerine çevrilir; ardından **Predicate Pushdown** (filtreleri mümkün olduğunca erken uygulayıp satır sayısını düşürme) ve join sırası permütasyonları dinamik programlama ile aranır. Planlayıcının gerçek maliyeti hesaplarken kullandığı temel formül yalnızca CPU adımlarını değil, rastgele disk sayfası okuma (`random_page_cost`) ve sıralı okuma (`seq_page_cost`) ağırlıklarını da içerir. Bir filtrenin kaç satır döndüreceğini kestiren **Selectivity** (seçicilik) tahmini ise katalog tablolarında saklanan **Equi-Depth Histogram** (her dilimde eşit satır tutan aralıklar) ve **Most Common Values (MCV)** listeleriyle yapılır.\n\nİstatistikler bayatladığında veya iki sütun arasında gizli bir korelasyon (örneğin `sehir = Istanbul` ve `posta_kodu = 34000`) bulunduğunda planlayıcı **Independence Assumption** (sütunların birbirinden bağımsız olduğu varsayımı) yüzünden seçiciliği aşırı küçümseyebilir. Bu **Cardinality Estimation** (satır sayısı tahmini) hatası katlanarak yanlış fiziksel join seçimine yol açar: 100 satır beklerken 5 milyon satır gelirse bellek taşar.\n\nFiziksel katmanda motor üç operatörden birini seçer: **Nested Loop Join** dış tablodaki her satır için iç tabloyu tarar; iç tabloda B+Tree indeksi varsa veya dış küme birkaç yüz satırsa rakipsizdir (`O(N × log M)`). **Hash Join** daha küçük olan girdiyi (`build input`) bellekte (`work_mem`) bir hash tablosuna yükler, ardından büyük tabloyu tek geçişte (`probe input`) akıtır (`O(N + M)`); bellek yetmezse veriyi diske bölümlere (`grace hash`) döker. **Sort-Merge Join** ise iki girdiyi de join anahtarına göre sıralayıp tek seferde birleştirir; girdiler bir B+Tree indeksinden zaten sıralı geliyorsa ekstra sıralama maliyeti sıfırlanır ve `ORDER BY` ihtiyacını da bedavaya çözer.',
        en: 'Modern relational engines rely on a **Cost-Based Optimizer (CBO)** descending from the classic **System R** and **Volcano/Cascades** frameworks. After parsing SQL into relational algebra, the planner applies algebraic rewrites such as **Predicate Pushdown** (filtering rows as early as possible) and explores join-order permutations via dynamic programming. Its cost model combines CPU tuple processing with weighted I/O estimates like `seq_page_cost` (sequential page scans) and `random_page_cost` (random B+Tree seeks). To predict how many rows survive a `WHERE` clause—known as **Cardinality Estimation**—the engine reads catalog statistics containing **Most Common Values (MCV)** lists and **Equi-Depth Histograms**, which partition column ranges into buckets holding roughly equal row counts.\n\nErrors arise when table statistics go stale or when predicates correlate—such as filtering `country = DE` alongside `currency = EUR`. Under the **Independence Assumption**, the planner multiplies both selectivities as if they were unrelated, severely underestimating intermediate row counts and picking plans that spill catastrophically when millions of rows unexpectedly arrive.\n\nAt the execution layer, the engine chooses among three physical join operators. **Nested Loop Join** probes the inner relation once per outer tuple, excelling at `O(N × log M)` when the outer set is tiny and the inner column is indexed. **Hash Join** loads the smaller `build` side into an in-memory hash table (bounded by `work_mem`) and streams the larger `probe` side in `O(N + M)`, gracefully spilling partitions to disk (`Grace Hash`) if memory overflows. **Sort-Merge Join** aligns two sorted streams in linear time; when inputs already arrive ordered from B+Tree indexes, sorting cost drops to zero and downstream `ORDER BY` clauses come free.',
      },
      complexityOrMetrics: {
        tr: 'Nested Loop (indeksli): `O(N × log M)` | Hash Join (bellekte): `O(N + M)` | Sort-Merge (sırasız): `O(N log N + M log M)`',
        en: 'Indexed Nested Loop: `O(N × log M)` | In-Memory Hash Join: `O(N + M)` | Unsorted Sort-Merge: `O(N log N + M log M)`',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük tablolarda eşitlik (`=`) join’leri için Hash Join’e, zaten indeksli sıralı akışlarda Sort-Merge’e, küçük filtreli API sorgularında indeksli Nested Loop’a izin verecek şekilde istatistikleri (`ANALYZE`) güncel tut.',
          en: 'Keep table statistics fresh (`ANALYZE`) so the planner picks Hash Join for large unsorted equijoins, Sort-Merge for pre-sorted streams, and indexed Nested Loop for selective OLTP lookups.',
        },
        avoidWhen: {
          tr: 'Eşitlik dışı (`<`, `>`, `BETWEEN`) join koşullarında Hash Join çalışmaz; ayrıca `work_mem` yetersizken devasa Hash Join’ler çalıştırmak diske taşma (`temp spill`) yaratır.',
          en: 'Hash Join cannot handle inequality predicates (`<`, `>`, `BETWEEN`), and running wide Hash Joins with starved `work_mem` triggers slow temporary disk spills.',
        },
      },
      tradeoffs: {
        tr: 'Hash Join büyük ve sırasız tablolarda çok hızlıdır ancak RAM tüketir ve yalnızca eşitlik join’lerinde çalışır; Sort-Merge bellek taşmasına karşı dayanıklıdır ve sıralı çıktı verir ama sıralama ön maliyeti ister.',
        en: 'Hash Join blazes through unsorted datasets at the cost of RAM and equality-only predicates, whereas Sort-Merge handles huge spills cleanly and preserves sort order after an initial sort pass.',
      },
      pitfall: {
        tr: 'Toplu veri yüklemesi sonrası `ANALYZE` çalıştırmamak veya ilişkili sütunlar için çok sütunlu istatistik (`CREATE STATISTICS`) tanımlamamak, planlayıcının 100 kat yanlış join stratejisi seçmesine yol açar.',
        en: 'Skipping `ANALYZE` after bulk loads—or ignoring correlated columns that need multi-column statistics (`CREATE STATISTICS`)—causes severe cardinality underestimates and catastrophic plan flips.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL Planner (`EXPLAIN ANALYZE`)',
        category: 'Relational Engine',
        usage: {
          tr: 'Tahmini satır sayısı (`rows`) ile gerçekleşen (`actual rows`) değerini karşılaştırarak istatistik sapmalarını ve disk taşmalarını görünür kılar.',
          en: 'Exposes estimated vs actual row counts and memory-to-disk spills per operator node.',
        },
        alternatives: [
          {
            name: 'DuckDB / ClickHouse Vectorized Hash Join',
            note: {
              tr: 'Analitik sütun tabanlı motorlarda SIMD hızlandırmalı ve önbellek dostu Hash Join uygular.',
              en: 'Uses cache-conscious vectorized hash probing tuned for OLAP workloads.',
            },
          },
        ],
      },
      {
        name: 'Oracle & SQL Server Adaptive Joins',
        category: 'Adaptive Query Processing',
        usage: {
          tr: 'Çalışma zamanında gelen gerçek satır sayısı eşiği aşarsa Hash Join’den Nested Loop’a veya tersine dinamik geçiş yapar.',
          en: 'Switches dynamically between Hash Join and Nested Loop mid-flight based on observed row counts.',
        },
      },
    ],
    prerequisites: ['normalization-joins', 'btree-internals'],
    crossLinks: [
      {
        targetId: 'covering-composite-index',
        relation: {
          tr: 'Doğru bileşik indeks düzeni Sort-Merge Join’de sıralama maliyetini sıfırlar',
          en: 'Well-ordered composite indexes eliminate the sort phase of Sort-Merge Joins',
        },
      },
      {
        targetId: 'hash-tables',
        relation: {
          tr: 'Hash Join operatörü iç bellek katmanında dinamik hash tablosu inşa eder',
          en: 'Hash Join builds an ephemeral in-memory hash table over the smaller input',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Planlayıcı tahminleri MCV ve Equi-Depth histogram istatistiklerine dayanır; bayat istatistik yanlış join seçtirir.',
        en: 'Optimizer choices rely on MCV lists and Equi-Depth histograms; stale stats trigger bad plans.',
      },
      {
        tr: 'Küçük+indeksli sorguda Nested Loop, büyük sırasız eşitliklerde Hash Join, sıralı akışlarda Sort-Merge öne çıkar.',
        en: 'Nested Loop wins on small indexed lookups, Hash Join on large unsorted equijoins, and Sort-Merge on pre-sorted streams.',
      },
    ],
    codeSnippet: {
      language: 'sql',
      title: {
        tr: 'Korelasyonlu İstatistik & Plan İncelemesi (PostgreSQL)',
        en: 'Multi-Column Statistics & Plan Inspection (PostgreSQL)',
      },
      code: `CREATE STATISTICS st_orders_city_zip (dependencies, mcv)
  ON city, postal_code FROM customers;
ANALYZE customers;

EXPLAIN (ANALYZE, BUFFERS)
SELECT c.name, o.total_cents
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE c.city = 'Istanbul' AND c.postal_code = '34000';`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Hash Join', en: 'Hash Join' },
      rightTitle: { tr: 'Sort-Merge Join', en: 'Sort-Merge Join' },
      rows: [
        {
          aspect: { tr: 'Temel Mekanizma', en: 'Core Mechanism' },
          left: { tr: 'Küçük tabloyu RAM’de hash’le, büyüğü akıt', en: 'Hash smaller input in RAM, stream larger input' },
          right: { tr: 'Her iki girdiyi sırala ve iki işaretçiyle birleştir', en: 'Sort both inputs and merge with two cursors' },
        },
        {
          aspect: { tr: 'Koşul Desteği', en: 'Predicate Support' },
          left: { tr: 'Yalnızca eşitlik (`=`) koşulları', en: 'Equality (`=`) predicates only' },
          right: { tr: 'Eşitlik ve aralık (`<`, `>`, `<=`) koşulları', en: 'Equality and range (`<`, `>`, `<=`) merges' },
        },
        {
          aspect: { tr: 'Sıralı Çıktı', en: 'Output Order' },
          left: { tr: 'Sırasız; `ORDER BY` için ekstra sort gerekir', en: 'Unordered; needs separate sort for `ORDER BY`' },
          right: { tr: 'Doğal olarak join anahtarına göre sıralı', en: 'Naturally ordered by the join key' },
        },
      ],
    },
  },
  {
    id: 'multi-leader-crdt-conflicts',
    parentId: 'sharding-replication',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'Çok Liderli Replikasyon & Çakışmasız Veri Tipleri (CRDT)',
      en: 'Multi-Leader Replication & Conflict-Free Replicated Data Types',
    },
    shortSummary: {
      tr: 'Birden fazla veri merkezinin aynı anda yazma kabul ettiği mimariler ve çakışmaları kilitsiz çözen matematiksel CRDT yapıları.',
      en: 'Active-active multi-region writes and mathematically convergent CRDT structures that merge concurrent updates without locks.',
    },
    tags: ['multi-leader', 'crdt', 'eventual consistency', 'lww', 'vector clock', 'distributed', 'local-first'],
    intuition: {
      explanation: {
        tr: 'Tek liderli bir veritabanında Tokyo’daki bir kullanıcının yaptığı değişiklik önce Frankfurt’taki tek lidere gitmek zorundadır; bu da kıtalar arası ağ gecikmesini doğrudan ekrana yansıtır. **Çok Liderli (Multi-Leader) Replikasyon**, her bölgeye kendi yazma kabul eden yerel bir lider yerleştirerek kullanıcıların milisaniyeler içinde yanıt almasını sağlar; hatta internet kesildiğinde bile cihazların çevrimdışı düzenleme yapabilmesine kapı açar.\n\nAncak aynı anda hem Tokyo’daki hem de Londra’daki iki farklı liderde aynı belgenin veya sepetin güncellenmesi kaçınılmaz bir sorun doğurur: **yazma çakışması (write conflict)**. Eğer son yazan kazanır gibi basit bir saat kuralına güvenirsen, saatleri milisaniye kaymış iki sunucudan biri diğerinin eklediği ürünü sessizce silebilir.\n\n**CRDT (Çakışmasız Çoğaltılan Veri Tipleri)** tam bu düğümü çözer: verinin güncelleme kurallarını öyle matematiksel bir düzene oturtur ki güncellemeler hangi sırayla, kaç kez veya hangi gecikmeyle gelirse gelsin tüm kopyalar sonunda **birebir aynı duruma** yakınsar. Figma’nın çok oyunculu tasarım tuvali, Redis Enterprise’ın aktif-aktif kümesi ve yerel öncelikli (local-first) uygulamalar bu sayede merkezi bir kilit sunucusuna danışmadan eşzamanlı düzenlemeyi sürdürür.',
        en: 'In a single-leader database, a user in Tokyo updating a note must wait for a round trip to the sole primary in Frankfurt, baking cross-ocean latency into every save. **Multi-Leader Replication** places writable leaders in multiple regions—or directly inside offline-capable client devices—so local writes commit instantaneously even during network partitions.\n\nAllowing multiple nodes to accept writes independently creates an unavoidable dilemma: **concurrent write conflicts**. When two regions update the same shopping cart or document title before syncing, blindly picking the latest wall-clock timestamp can silently drop an item if server clocks drift by even a few milliseconds.\n\n**Conflict-Free Replicated Data Types (CRDTs)** eliminate coordination bottlenecks by designing data structures whose merge rules are mathematically guaranteed to converge. Regardless of message delays, duplicates, or arrival order, every replica independently merges incoming state and arrives at the exact same result. Collaborative whiteboards like Figma, active-active Redis clusters, and offline-first mobile apps rely on CRDTs to stay responsive without distributed locks.',
      },
      analogy: {
        title: {
          tr: 'Kendi Sayfalarına Not Alan İki Editör ve Birleştirme Kuralları',
          en: 'Two Editors Merging Notes with Unbreakable Rules',
        },
        story: {
          tr: 'İki editör aynı kitap kopyası üzerinde ayrı odalarda çalışır. Biri "sayfa 5’e dipnot ekle", diğeri "sayfa 5’in başlığını büyüt" derse ve kurallar en büyük küme birleşimini alıyorsa, ikisi buluştuğunda kimin önce geldiğine bakılmaksızın aynı nihai kitap ortaya çıkar.',
          en: 'Two editors mark up separate copies of a manuscript offline. Because their merge rules combine annotations deterministically—never overwriting distinct additions—their copies converge to the exact same final draft no matter whose edits arrive first.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Çok liderli sistemlerde en tehlikeli tuzak **Last-Write-Wins (LWW)** stratejisini fiziksel duvar saatine (`System.currentTimeMillis()`) bağlamaktır; NTP kaymaları yüzünden yeni bir yazma eski bir saat damgası taşıyıp veriyi sessizce kaybedebilir. Bunun yerine nedensellik sırasını izlemek için **Lamport Timestamp** veya **Version Vector** (her düğümün kendi sayacını tuttuğu vektörler) kullanılır; böylece iki güncellemenin nedensel olarak sıralı mı yoksa gerçek anlamda eşzamanlı (`concurrent`) mı olduğu kesin biçimde anlaşılır.\n\nEşzamanlı güncellemeleri insan müdahalesi olmadan birleştirmek için **CRDT** ailesi iki ana yaklaşımla uygulanır. **State-Based CRDT (CvRDT)** modelinde düğümler tam durumu gönderir ve birleştirme fonksiyonu (`merge`) bir **Join-Semilattice** oluşturur; yani **Değişmeli (Commutative)**, **Birleşmeli (Associative)** ve **Eşgüçlü (Idempotent)** (`merge(A, A) = A`) olmalıdır. Tekrar iletilen paketler veya sırasız gelen mesajlar sonucu bozmaz. **Operation-Based CRDT (CmRDT)** ise tüm durum yerine yalnızca küçük mutasyon işlemlerini yollar; ağ bant genişliğinden tasarruf eder ancak güvenilir ve tekrarsız (`exactly-once` veya idempotent) bir yayın katmanı gerektirir.\n\nPratik veri yapılarında basit bir sayaç **PN-Counter** (artışlar `P` ve azalışlar `N` için düğüm başına ayrı büyüyen vektörler) ile çözülür. Küme işlemlerinde eleman ekleme ve silmenin çakışmaması için **OR-Set (Observed-Remove Set)** her eklemeye benzersiz bir etiket (`tag`) verir ve silme işlemi yalnızca gözlemlenen etiketleri kaldırır; böylece eşzamanlı ekleme her zaman korunur (`add-wins`). Zengin metin düzenlemede ise **RGA** veya **YATA** algoritmaları karakterleri konum indeksi yerine değişmez ebeveyn kimlikleriyle bağlayarak eşzamanlı yazımlarda metnin bozulmasını önler.',
        en: 'The classic pitfall in multi-leader topologies is resolving conflicts via **Last-Write-Wins (LWW)** backed by physical wall clocks (`NTP`), where even minor clock skew causes newer writes to be silently discarded. Production systems track causality explicitly using **Lamport Timestamps** or **Version Vectors** (maps tracking per-replica logical counters), letting nodes distinguish causally ordered updates from genuinely **concurrent** writes.\n\nTo merge concurrent mutations automatically without consensus round trips, **CRDTs** follow two designs. In **State-Based CRDTs (CvRDTs)**, replicas exchange full or delta state payloads using a `merge` function that forms a mathematical **Join-Semilattice**: it must be **Commutative** (`A ⊔ B = B ⊔ A`), **Associative**, and **Idempotent** (`A ⊔ A = A`), tolerating duplicate or reordered packets seamlessly. **Operation-Based CRDTs (CmRDTs)** broadcast compact mutation operations instead of full state, cutting bandwidth at the cost of requiring reliable, deduplicated causal delivery.\n\nConcrete CRDT primitives solve real application patterns cleanly. A **PN-Counter** tracks increments (`P`) and decrements (`N`) in separate per-node grow-only vectors so counts never collide. An **OR-Set (Observed-Remove Set)** attaches a unique tag to every addition and tombstones only tags seen at delete time, guaranteeing an intuitive `add-wins` semantic when one offline user deletes an item while another re-adds it. For collaborative text, sequence CRDTs such as **RGA** or **YATA** anchor characters to immutable unique IDs rather than fragile array indices.',
      },
      complexityOrMetrics: {
        tr: 'Yerel yazma gecikmesi: `O(1)` ağ turu | State CRDT meta veri büyümesi: `O(N_replicas + tombstones)` (Garbage Collection gerektirir)',
        en: 'Local write latency: `0` WAN round trips | State CRDT metadata: `O(N_replicas + tombstones)` without compaction',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok kıtalı aktif-aktif okuma/yazma gecikmesi kritik olduğunda, çevrimdışı çalışan mobil/masaüstü uygulamalarda veya çok kullanıcılı canlı işbirliği editörlerinde kullan.',
          en: 'Adopt for multi-region active-active low-latency writes, offline-first local apps, and real-time multiplayer collaborative editors.',
        },
        avoidWhen: {
          tr: 'Banka bakiyesi sıfırın altına düşemez veya son stok bir kişiye satılabilir gibi küresel değişmez (global invariant) kurallarında CRDT değil, tek lider ya da Raft/Paxos uzlaşısı kullan.',
          en: 'Avoid when enforcing strict global invariants such as non-negative bank balances or unique inventory reservations—use single-leader locks or consensus instead.',
        },
      },
      tradeoffs: {
        tr: 'Sıfır koordinasyon gecikmesi ve yüksek erişilebilirlik kazanılır; karşılığında tombstone birikimi, karmaşık şema evrimi ve yalnızca nihai tutarlılık (eventual consistency) kabul edilir.',
        en: 'Gains zero-coordination write availability and instant local responsiveness, trading metadata overhead (tombstones), harder schema migrations, and eventual rather than linearizable consistency.',
      },
      pitfall: {
        tr: 'Silinen öğeler için tutulan **tombstone** (mezar taşı) kayıtlarını süresiz biriktirmek bellek ve depolamayı şişirir; ayrıca CRDT ile negatif olamayan stok sayacı gibi sıkı sınır kuralları uygulanmaya çalışılırsa çifte harcama oluşur.',
        en: 'Letting CRDT **tombstones** grow unbounded bloats state payloads indefinitely, while trying to enforce strict quota or balance bounds locally causes overselling.',
      },
    },
    examples: [
      {
        name: 'Yjs / Automerge (Local-First Text CRDTs)',
        category: 'Collaborative Editing',
        usage: {
          tr: 'Tarayıcıda çevrimdışı düzenleme ve WebSocket üzerinden çakışmasız belge senkronizasyonu sağlar.',
          en: 'Powers real-time multiplayer documents and offline browser editing with automatic convergence.',
        },
        alternatives: [
          {
            name: 'Operational Transformation (OT)',
            note: {
              tr: 'Google Docs tarafından kullanılır; merkezi bir sıralayıcı sunucuya ihtiyaç duyar.',
              en: 'Used by Google Docs; transforms indices through a central sequencing server.',
            },
          },
        ],
      },
      {
        name: 'Redis Enterprise Active-Active (CRDB)',
        category: 'Geo-Distributed Cache/DB',
        usage: {
          tr: 'Kıtalar arası sayaç, küme ve JSON yapılarını yerleşik CRDT kurallarıyla senkronize eder.',
          en: 'Replicates counters, sets, and hashes across regions using built-in CRDT merge semantics.',
        },
      },
    ],
    prerequisites: ['sharding-replication', 'distributed-cap'],
    crossLinks: [
      {
        targetId: 'consensus-raft',
        relation: {
          tr: 'Sıkı küresel değişmezler için CRDT yerine Raft gibi güçlü tutarlılık protokolleri gerekir',
          en: 'Strict global invariants require Raft consensus instead of coordination-free CRDTs',
        },
      },
      {
        targetId: 'distributed-truetime-spanner',
        relation: {
          tr: 'Saat belirsizliğini fiziksel olarak sınırlamak dışsal tutarlılık sunar; CRDT ise mantıksal saatle yakınsar',
          en: 'Spanner bounds physical clocks for external consistency, whereas CRDTs converge logically without coordination',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Fiziksel saatli Last-Write-Wins veri kaybettirir; nedensellik için Version Vector veya CRDT şarttır.',
        en: 'Wall-clock LWW silently drops writes; causality requires Version Vectors or CRDTs.',
      },
      {
        tr: 'State CRDT birleştirmeleri değişmeli, birleşmeli ve eşgüçlü (idempotent) olduğu için paket sırası önemsizdir.',
        en: 'State CRDT merges are commutative, associative, and idempotent, making message order irrelevant.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: 'Eşgüçlü PN-Counter CRDT Örneği',
        en: 'Idempotent PN-Counter CRDT Merge',
      },
      code: `type CounterVec = Record<string, number>;

interface PNCounter {
  inc: CounterVec;
  dec: CounterVec;
}

function mergeVec(a: CounterVec, b: CounterVec): CounterVec {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  const out: CounterVec = {};
  for (const k of keys) {
    out[k] = Math.max(a[k] ?? 0, b[k] ?? 0);
  }
  return out;
}

function mergePN(local: PNCounter, remote: PNCounter): PNCounter {
  return { inc: mergeVec(local.inc, remote.inc), dec: mergeVec(local.dec, remote.dec) };
}

function valuePN(c: PNCounter): number {
  const sum = (v: CounterVec) => Object.values(v).reduce((acc, n) => acc + n, 0);
  return sum(c.inc) - sum(c.dec);
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'n1', label: { tr: 'Yerel Yazma (Region A)', en: 'Local Write (Region A)' } },
        { id: 'n2', label: { tr: 'Eşzamanlı Yazma (Region B)', en: 'Concurrent Write (Region B)' } },
        { id: 'n3', label: { tr: 'Asenkron Delta Senkron', en: 'Async Delta Sync' } },
        { id: 'n4', label: { tr: 'Semilattice Merge (A ⊔ B)', en: 'Semilattice Merge (A ⊔ B)' } },
      ],
      edges: [
        { id: 'e1', from: 'n1', to: 'n3', label: { tr: 'tag: a1', en: 'tag: a1' } },
        { id: 'e2', from: 'n2', to: 'n3', label: { tr: 'tag: b1', en: 'tag: b1' } },
        { id: 'e3', from: 'n3', to: 'n4', label: { tr: 'Idempotent', en: 'Idempotent' } },
      ],
      steps: [
        {
          label: { tr: '1. Bağımsız Yerel İşlem', en: '1. Independent Local Commits' },
          description: {
            tr: 'İki bölge de diğerini beklemeden yerel yazmayı anında onaylar ve benzersiz etiketler üretir.',
            en: 'Both regions commit local mutations immediately without cross-WAN locking.',
          },
          activeNodeIds: ['n1', 'n2'],
        },
        {
          label: { tr: '2. Eşzamansız İletim', en: '2. Asynchronous Gossip Sync' },
          description: {
            tr: 'Durum deltaları ağ düzeldiğinde sırasız veya tekrarlı biçimde karşı düğümlere akar.',
            en: 'State deltas replicate asynchronously across peers regardless of packet order.',
          },
          activeNodeIds: ['n3'],
          activeEdgeIds: ['e1', 'e2'],
        },
        {
          label: { tr: '3. Deterministik Yakınsama', en: '3. Deterministic Convergence' },
          description: {
            tr: 'Her düğüm aynı birleştirme kuralını uygular; iki bölge de birebir aynı duruma ulaşır.',
            en: 'Both replicas run the commutative merge operator and converge to identical state.',
          },
          activeNodeIds: ['n4'],
          activeEdgeIds: ['e3'],
        },
      ],
    },
  },
  {
    id: 'passkeys-webauthn-fido2',
    parentId: 'password-hashing',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'Passkeys, WebAuthn & Origin Bağlı FIDO2 Kimlik Doğrulama',
      en: 'Passkeys, WebAuthn & Origin-Bound FIDO2 Asymmetric Auth',
    },
    shortSummary: {
      tr: 'Paylaşılan parolalar yerine cihaz içi donanım anahtarlarıyla oltalama (phishing) saldırılarına karşı matematiksel bağışıklık sağlayan giriş mimarisi.',
      en: 'Phishing-resistant passwordless authentication backed by device-bound asymmetric keys and browser-enforced origin binding.',
    },
    tags: ['passkeys', 'webauthn', 'fido2', 'phishing-resistant', 'public-key', 'auth', 'secure enclave'],
    intuition: {
      explanation: {
        tr: 'Parolalarla ve hatta SMS/uygulama tabanlı tek kullanımlık kodlarla oturum açmanın temel kusuru, hem kullanıcının hem sunucunun **aynı sırrı** bilmesidir. Saldırgan sahte bir site (`g00gle.com`) açıp kullanıcıyı kandırdığında, kullanıcı parolasını ve altı haneli kodunu gönüllü olarak sahte sayfaya yazar; saldırgan da bu bilgileri saniyeler içinde gerçek siteye iletip hesabı ele geçirir.\n\n**Passkeys** ve temelindeki **FIDO2 / WebAuthn** standardı bu paylaşılan sır modelini tamamen çöpe atar. Kayıt sırasında telefonun veya bilgisayarın güvenli donanım çipi iki anahtar üretir: cihazdan asla dışarı çıkmayan bir **özel anahtar (private key)** ve yalnızca sunucuya gönderilen bir **açık anahtar (public key)**. Veritabanı çalınsa bile saldırganın eline geçen tek şey açık anahtar olur; buradan kullanıcı adına imza üretmesi imkansızdır.\n\nOltalama saldırılarını bitiren asıl sihir ise tarayıcı tarafından zorunlu kılınan **Origin Binding (Kaynak Bağlama)** kuralıdır. Giriş sırasında cihaz parmak izi ya da yüz tanımayı onaylarken imzaladığı paketin içine tarayıcının adres çubuğundaki gerçek alan adını da gömer; sahte bir alan adı geldiğinde cihaz anahtarı hiç çıkarmaz. Bugün Apple, Google, GitHub ve bankacılık uygulamaları hesap güvenliğini paroladan bu donanım tabanlı yapıya taşımaktadır.',
        en: 'Traditional passwords—and even SMS or authenticator OTP codes—share a fatal flaw: both the user and the server hold the **same shared secret**. When an attacker lures someone onto a convincing lookalike site (`g00gle.com`), the victim types both their password and one-time code straight into the proxy, allowing instant account takeover.\n\n**Passkeys** and the **FIDO2 / WebAuthn** standard discard shared secrets altogether. During registration, your device’s secure hardware generates an asymmetric key pair: a **private key** locked inside the device and a **public key** stored on the server. Even a full database breach leaks only public keys, leaving attackers empty-handed.\n\nWhat makes Passkeys genuinely phishing-proof is browser-enforced **Origin Binding**. When signing a server’s login challenge after Face ID or fingerprint verification, the authenticator cryptographically binds the real domain name from the browser bar into the signature. On a spoofed domain, the device refuses to even surface the credential. Major platforms including GitHub, Google, Apple, and modern fintech apps use this architecture to eliminate credential stuffing and real-time phishing.',
      },
      analogy: {
        title: {
          tr: 'Sadece Doğru Kapının Kilidini Tanıyan Akıllı Mühür',
          en: 'A Seal Stamp That Reads the Building Sign First',
        },
        story: {
          tr: 'Parola, kapıdaki görevliye gizli kelimeyi söylemek gibidir; yanlış kapıya da söylenebilir. Passkey ise mührünü basmadan önce binanın tabelasını (Origin) kendi gözüyle kontrol eden bir noter gibidir; tabela sahteyse mühür cebinden bile çıkmaz.',
          en: 'A password is a secret phrase anyone can trick you into whispering at the wrong door. A Passkey is a notary who inspects the building’s official street sign (`Origin`) before ever taking out the stamp—refusing to sign at a lookalike address.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'FIDO2 mimarisi iki protokolün birleşiminden oluşur: tarayıcı ile web sunucusu (**Relying Party / RP**) arasındaki JavaScript API’sini tanımlayan **WebAuthn** ve tarayıcı ile harici/dahili güvenlik anahtarı arasındaki iletişimi yürüten **CTAP2**. Kayıt (`navigator.credentials.create`) sırasında sunucu kriptografik olarak rastgele bir `challenge` ve kendi kimliği olan `rpId` (`example.com`) değerini gönderir. İstemci tarafındaki **Trusted Platform Module (TPM)** veya **Secure Enclave**, genellikle **ES256 (ECDSA P-256)** veya **Ed25519** türünde yeni bir anahtar çifti üretir ve özel anahtarı donanım sınırları içinde mühürler.\n\nDoğrulama (`navigator.credentials.get`) akışında sunucu tek kullanımlık taze bir `challenge` döner. Tarayıcı, gerçek sekme adresinin `rpId` ile eşleştiğini doğruladıktan sonra `clientDataJSON` nesnesini oluşturur; bu nesne `challenge` ile birlikte tarayıcının gördüğü gerçek `origin` bilgisini içerir. Güvenlik çipi biyometrik ya da PIN onayını (**User Verification / UV**) aldıktan sonra `authenticatorData` (içinde `rpIdHash`, bayraklar ve imza sayacı bulunur) ile `SHA-256(clientDataJSON)` özetini birleştirip özel anahtarıyla imzalar.\n\nSunucu yalnızca kayıtlı açık anahtarla bu imzayı doğrular, `origin` ve `challenge` değerlerinin beklenenle birebir örtüştüğünü denetler ve tekrar saldırılarını engellemek için challenge’ı anında tüketir. Ayrıca donanıma bağlı kalan geleneksel güvenlik anahtarlarından farklı olarak modern **Synced Passkeys**, özel anahtarları uçtan uca şifreli bulut kasaları (iCloud Keychain, Google Password Manager) üzerinden kullanıcının diğer cihazlarına güvenle eşitleyerek cihaz kaybında kilitlenme riskini ortadan kaldırır.',
        en: 'The FIDO2 stack pairs **WebAuthn**—the browser-to-**Relying Party (RP)** API—with **CTAP2**, which talks to platform or roaming authenticators. During registration (`navigator.credentials.create`), the server issues a high-entropy random `challenge` alongside its canonical `rpId` (e.g., `example.com`). The device’s **Secure Enclave** or **TPM** generates an asymmetric key pair—typically **ES256 (ECDSA over P-256)** or **Ed25519**—and keeps the private key isolated inside hardware or an encrypted keychain.\n\nDuring sign-in (`navigator.credentials.get`), the server sends a fresh single-use `challenge`. The browser constructs `clientDataJSON` embedding the `challenge` and the exact `origin` from the address bar—a value attackers cannot forge—and verifies `rpId` ownership before invoking the authenticator. After confirming **User Presence (UP)** and biometric/PIN **User Verification (UV)**, the authenticator concatenates `authenticatorData` (containing `rpIdHash`, UV/UP flags, and a monotonic signature counter) with `SHA-256(clientDataJSON)` and signs the digest.\n\nBackend verification checks the signature against the stored public key, validates `origin` and `rpIdHash`, and consumes the `challenge` to prevent replay attacks. While roaming hardware keys bind secrets to one physical USB token, modern **Synced Passkeys** replicate encrypted credentials across a user’s trusted ecosystem (iCloud Keychain, Google Password Manager), resolving the historical recovery problem without weakening origin-bound security.',
      },
      complexityOrMetrics: {
        tr: 'Sunucu doğrulama yükü: 1 ECDSA/EdDSA imza doğrulama (~0.05 ms) | Parola hashleme (Argon2id ~100 ms) CPU maliyetine kıyasla ~2000× daha hafif',
        en: 'Server verify cost: 1 ECDSA/EdDSA signature check (~0.05 ms) vs ~100 ms Argon2id password hashing (~2000× lighter)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm modern web ve mobil uygulamalarda birincil veya parolasız kimlik doğrulama yöntemi olarak; özellikle yüksek değerli yönetici, finans ve geliştirici hesaplarında oltalama riskini sıfırlamak için kullan.',
          en: 'Deploy across modern consumer and enterprise apps—especially privileged admin, fintech, and developer portals—to achieve phishing-resistant sign-in.',
        },
        avoidWhen: {
          tr: 'Tarayıcı WebAuthn API’sinin bulunmadığı eski gömülü sistemlerde veya alan adı (`rpId`) sık değişen kontrolsüz mikro-sitelerde ek kurtarma yöntemi olmadan tek seçenek olarak bırakma.',
          en: 'Avoid as the sole unrecoverable mechanism in legacy environments lacking WebAuthn or across fragmented domains that cannot share a stable `rpId`.',
        },
      },
      tradeoffs: {
        tr: 'Oltalama ve veri sızıntısı riskini ortadan kaldırır, sunucu CPU yükünü düşürür; karşılığında cihaz değiştirme ve hesap kurtarma (fallback) akışlarının dikkatli tasarlanmasını gerektirir.',
        en: 'Eliminates phishing and database-breach password cracking while slashing server CPU cost, trading careful UX design for cross-device recovery and fallback flows.',
      },
      pitfall: {
        tr: 'Sunucuda `challenge` değerini tek kullanımlık tutup doğrulamadan sonra silmemek **Replay Attack** (tekrar saldırısı) açığı yaratır; ayrıca `origin` ve `rpIdHash` kontrolünü atlamak alan adı korumasını bozar.',
        en: 'Failing to expire and delete each `challenge` upon verification opens replay attacks, while skipping strict `origin` or `rpIdHash` checks defeats phishing protection.',
      },
    },
    examples: [
      {
        name: 'GitHub & Google Passkeys',
        category: 'Consumer & Developer Auth',
        usage: {
          tr: 'Parola ve TOTP adımlarını tek biyometrik dokunuşla birleştirerek oltalama kaynaklı hesap ele geçirmelerini neredeyse sıfırlar.',
          en: 'Replaces passwords and SMS/TOTP codes with single-tap biometric sign-in across desktop and mobile.',
        },
        alternatives: [
          {
            name: 'TOTP / Authenticator Apps',
            note: {
              tr: 'Paylaşılan sır kullanır; gerçek zamanlı Ters Vekil (AiTM) oltalama saldırılarına karşı savunmasızdır.',
              en: 'Relies on a shared secret and remains vulnerable to real-time Adversary-in-the-Middle phishing proxies.',
            },
          },
        ],
      },
      {
        name: 'YubiKey Hardware Security Keys',
        category: 'Enterprise FIDO2',
        usage: {
          tr: 'Kurumsal ağlarda buluta eşitlenmeyen, donanıma kilitli (device-bound) yüksek güvenlikli kimlik sunar.',
          en: 'Enforces non-exportable, hardware-bound cryptographic identity for high-security corporate access.',
        },
      },
    ],
    prerequisites: ['password-hashing', 'public-key-crypto'],
    crossLinks: [
      {
        targetId: 'oauth2-jwt-sessions',
        relation: {
          tr: 'WebAuthn kullanıcı kimliğini doğruladıktan sonra oturumu sürdürmek için OAuth2/JWT token’ları üretilir',
          en: 'Once WebAuthn verifies the user, OAuth2/JWT tokens maintain the authenticated session',
        },
      },
      {
        targetId: 'zero-trust-mtls-spiffe',
        relation: {
          tr: 'Passkeys insan kimliğini donanıma bağlarken mTLS/SPIFFE mikroservis kimliğini kriptografik olarak bağlar',
          en: 'Passkeys cryptographically bind human logins just as mTLS/SPIFFE binds workload-to-workload identity',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Passkeys paylaşılan sırrı kaldırır; sunucu yalnızca açık anahtarı sakladığı için veritabanı sızıntısı parola kırmaya izin vermez.',
        en: 'Passkeys remove shared secrets; storing only public keys makes database password cracking impossible.',
      },
      {
        tr: 'Tarayıcı kaynaklı `origin` ve `rpId` bağlaması sayesinde sahte oltalama sitelerinde imza üretilmez.',
        en: 'Browser-enforced `origin` and `rpId` binding prevents authenticators from signing on phishing domains.',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      title: {
        tr: 'Tarayıcı WebAuthn Doğrulama Çağrısı',
        en: 'Client-Side WebAuthn Assertion Call',
      },
      code: `const assertion = await navigator.credentials.get({
  publicKey: {
    challenge: serverChallengeBytes,
    rpId: 'atlas.example.com',
    userVerification: 'required',
    timeout: 60000,
  },
}) as PublicKeyCredential;

// Send assertion.response.{clientDataJSON, authenticatorData, signature} to server`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'rp', label: { tr: 'Sunucu (Relying Party)', en: 'Server (Relying Party)' } },
        { id: 'browser', label: { tr: 'Tarayıcı (Origin Kontrolü)', en: 'Browser (Origin Check)' } },
        { id: 'enclave', label: { tr: 'Secure Enclave / Biyometri', en: 'Secure Enclave / Biometric' } },
        { id: 'verify', label: { tr: 'Açık Anahtar Doğrulama', en: 'Public-Key Verify' } },
      ],
      edges: [
        { id: 'e1', from: 'rp', to: 'browser', label: { tr: 'challenge + rpId', en: 'challenge + rpId' } },
        { id: 'e2', from: 'browser', to: 'enclave', label: { tr: 'SHA-256(clientDataJSON)', en: 'SHA-256(clientDataJSON)' } },
        { id: 'e3', from: 'enclave', to: 'verify', label: { tr: 'İmza (Private Key)', en: 'Signature (Private Key)' } },
      ],
      steps: [
        {
          label: { tr: '1. Tek Kullanımlık Challenge', en: '1. Fresh Challenge' },
          description: {
            tr: 'Sunucu rastgele bir `challenge` üretip tarayıcıya yollar.',
            en: 'The Relying Party issues a single-use random `challenge` and `rpId`.',
          },
          activeNodeIds: ['rp'],
        },
        {
          label: { tr: '2. Origin Bağlama & Donanım İmzası', en: '2. Origin Binding & Hardware Sign' },
          description: {
            tr: 'Tarayıcı gerçek alan adını pakete gömer; güvenli çip parmak izi/yüz onayıyla özel anahtar imzası üretir.',
            en: 'The browser binds the true tab origin; the hardware enclave signs after biometric approval.',
          },
          activeNodeIds: ['browser', 'enclave'],
          activeEdgeIds: ['e1', 'e2'],
        },
        {
          label: { tr: '3. Sunucu Doğrulaması', en: '3. Stateless Signature Check' },
          description: {
            tr: 'Sunucu kayıtlı açık anahtarla imzayı ve challenge’ı doğrulayıp oturumu açar.',
            en: 'The server verifies the signature against the stored public key and consumes the challenge.',
          },
          activeNodeIds: ['verify'],
          activeEdgeIds: ['e3'],
        },
      ],
    },
  },
  {
    id: 'adamw-lr-schedules',
    parentId: 'gradient-descent-overfitting',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'AdamW Optimize Edici, Cosine Öğrenme Oranı & Ağırlık Azaltma',
      en: 'AdamW Optimizers, Cosine Learning-Rate Schedules & Weight Decay',
    },
    shortSummary: {
      tr: 'Modern derin öğrenme ve LLM eğitimlerinin standart motoru: ayrıştırılmış Weight Decay (AdamW) ile Warmup + Cosine Decay öğrenme temposu.',
      en: 'Why modern deep learning standardizes on AdamW with decoupled weight decay paired with linear warmup and cosine learning-rate decay.',
    },
    tags: ['adamw', 'optimizer', 'weight decay', 'cosine schedule', 'warmup', 'deep learning', 'training'],
    intuition: {
      explanation: {
        tr: 'Bir sinir ağını eğitmek, gözleri bağlı bir dağcıyı en derin vadiye indirmeye benzer. Her adımda yalnızca tek bir sabit adım boyutu (**learning rate**) kullanırsan, yolculuğun başında aşırı yavaş kalabilir, sona yaklaştığında ise vadinin dibini sürekli ıskalayıp sağa sola sekersin. Üstelik karmaşık modellerde her yönün eğimi aynı değildir: bazı parametreler dik bir uçurumda dururken bazıları neredeyse dümdüz bir ovadadır.\n\n**Adam** ailesi her parametre için geçmiş eğimleri izleyip adım boyunu yöne göre uyarlayarak bu inişi hızlandırır. Ancak klasik Adam’ın ince bir hatası vardır: modelin ezberlemesini önlemek için eklenen ağırlık küçültme (**L2 regularization**) cezası adaptif adım boyuyla birbirine karışınca büyük gradyanlı ağırlıklar yeterince dizginlenemez. **AdamW**, ağırlık azaltmayı gradyan hesabından ayırarak bu bozulmayı düzeltir.\n\nYolculuğun temposu ise **Warmup + Cosine Schedule** ile yönetilir: eğitim başında rastgele ağırlıklar sistemi savurmasın diye adım boyu yavaşça ısıtılır, ardından kosinüs eğrisi gibi pürüzsüzce sıfıra yaklaşarak modelin en kararlı noktaya oturmasını sağlar. Bugün neredeyse tüm büyük dil ve görüntü modelleri bu ikiliyle eğitilir.',
        en: 'Training a deep neural network resembles guiding a hiker down a foggy mountain range into the lowest valley. Using one fixed step size (**learning rate**) throughout the entire trip fails both ends: steps too small crawl forever across flat plateaus, while steps too large overshoot the valley floor at the finish. Worse, different weights sit on wildly different slopes.\n\n**Adam** accelerates descent by tracking running averages of gradient direction and magnitude to adapt step sizes per parameter. Yet classical Adam hides a subtle flaw: when **L2 regularization** (used to stop weights from memorizing noise) gets mixed into adaptive gradients, weights with steep gradients receive weaker shrinkage than intended. **AdamW** decouples weight decay from gradient scaling so regularization behaves consistently across every parameter.\n\nTo pace the journey, **Warmup and Cosine Decay** start gently while random weights stabilize, climb to peak speed, and then smoothly taper down along a cosine curve so the model settles cleanly into a flat, generalizable minimum. Nearly every modern transformer and vision backbone depends on this recipe.',
      },
      analogy: {
        title: {
          tr: 'Hassas Park Manevrası Yapan Akıllı Hız Sabitleyici',
          en: 'Adaptive Cruise Control Transitioning to Precision Parking',
        },
        story: {
          tr: 'Otoyola çıkarken gaza yavaşça basarsın (Warmup), açık yolda her tekerleğe zemine göre tork verirsin (AdamW adaptif adımı) ve otopark çizgisine yaklaşırken hızı yumuşakça sıfıra indirirsin (Cosine Decay).',
          en: 'You ease onto the highway gently (`Warmup`), let independent suspension adapt each wheel to bumpy terrain (`AdamW`), and smoothly glide down to zero speed as you pull into the tight parking slot (`Cosine Decay`).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Klasik **Adam** optimize edicisi her parametre `θ` için iki üstel hareketli ortalama tutar: birinci moment `m_t` (gradyan ortalaması, `β_1 ≈ 0.9`) ve ikinci moment `v_t` (gradyan karelerinin ortalaması, `β_2 ≈ 0.999`), ardından önyargı düzeltmesi (`bias correction`) uygulayarak güncelleme adımını `m_hat / (sqrt(v_hat) + ε)` şeklinde ölçekler. Çoğu kütüphanede ağırlık cezasının doğrudan kayıp fonksiyonuna eklenmesi (`L_reg = L + (λ/2) × ||θ||²`), gradyana `λ × θ` terimini sokar. Adam bu bileşik gradyanı `sqrt(v_t)` ile böldüğünde, büyük tarihsel gradyanlara sahip ağırlıklar için etkili ceza katsayısı zayıflar ve **L2 düzenlileştirme ile Weight Decay eşdeğerliğini kaybeder**.\n\nLoshchilov ve Hutter’ın **AdamW** algoritması bu iki mekanizmayı tamamen ayırır (**Decoupled Weight Decay**): ağırlık azaltma `η × λ × θ` doğrudan güncelleme adımının dışına alınır (`θ_{t+1} = θ_t - η × (m_hat / (sqrt(v_hat) + ε) + λ × θ_t)`). Böylece her parametre adaptif gradyan ölçeğinden bağımsız olarak orantılı biçimde küçülür ve modelin genelleme performansı (validation loss) belirgin biçimde iyileşir. Bellek açısından AdamW, model parametrelerinin yanında FP32 hassasiyetinde `m` ve `v` durumlarını sakladığı için karma hassasiyetli (**Mixed Precision BF16/FP16**) eğitimde parametre başına 12–16 bayt bellek tüketir.\n\nÖğrenme oranı takviminde (**LR Schedule**) ise ilk %1–5 adımda doğrusal **Linear Warmup** uygulanır; çünkü ilk adımlarda `v_t` tahmini gürültülüdür ve özellikle Transformer **Attention** katmanlarındaki büyük başlangıç gradyanları sıçrama (`loss spike`) yaratabilir. Ardından öğrenme oranı `η_max`’tan `η_min`’e (`≈ 0.1 × η_max`) doğru **Cosine Annealing** eğrisiyle indirilir; sürekli yeniden başlayan veya bitişi bilinmeyen **WSD (Warmup-Stable-Decay)** takvimi ise büyük LLM eğitimlerinde sonradan ek veriyle devam edebilme esnekliği sunar.',
        en: 'Standard **Adam** maintains two exponential moving averages per parameter `θ`: the first moment `m_t` (momentum of gradients, `β_1 ≈ 0.9`) and the second moment `v_t` (uncentered variance of squared gradients, `β_2 ≈ 0.999`), dividing bias-corrected `m_hat` by `sqrt(v_hat) + ε`. When **L2 regularization** is added to the loss function, `λ × θ` enters the gradient and gets divided by `sqrt(v_t)`. Consequently, weights experiencing large historical gradients receive disproportionately weak decay—breaking the mathematical equivalence between L2 penalty and true weight decay.\n\n**AdamW** fixes this via **Decoupled Weight Decay**: it computes the adaptive gradient step solely from the task loss, then applies multiplicative shrinkage `η × λ × θ` directly to the weights (`θ_{t+1} = θ_t - η × (m_hat / (sqrt(v_hat) + ε) + λ × θ_t)`). Every parameter decays uniformly relative to its magnitude, yielding sharper generalization across vision and language benchmarks. Under **Mixed-Precision (BF16/FP16)** training, AdamW dominates VRAM usage by storing FP32 master weights plus `m` and `v` state buffers.\n\nPairing AdamW with a **Learning-Rate Schedule** stabilizes optimization dynamics. **Linear Warmup** over the first 1–5% of steps prevents early `loss spikes` while `v_t` estimates are noisy and Transformer attention layers are sensitive. Next, **Cosine Annealing** decays the rate smoothly from `η_max` toward `η_min` (`≈ 0.1 × η_max`), allowing fine convergence into wide minima. For continual pretraining where total step count is unknown upfront, **WSD (Warmup-Stable-Decay)** replaces cosine with a flat plateau followed by a sharp cooldown phase.',
      },
      complexityOrMetrics: {
        tr: 'Optimizer bellek maliyeti (FP32 AdamW durumları): parametre başına `8` bayt (`m` + `v`) + `4` bayt master weight = `12` bayt/parametre',
        en: 'Optimizer state memory (FP32 `m` + `v` + master weights): `12` bytes per parameter (~84 GB just for a 7B model)',
      },
      whenToUse: {
        useWhen: {
          tr: 'Transformer, CNN ve büyük dil/görüntü modellerini eğitirken veya ince ayar (fine-tuning) yaparken varsayılan optimize edici olarak kullan.',
          en: 'Use as the default optimizer and schedule for pretraining or fine-tuning Transformers, modern CNNs, and multimodal architectures.',
        },
        avoidWhen: {
          tr: 'Çok kısıtlı GPU belleğinde 8-bit/Adafactor yerine tam FP32 AdamW durumlarını tek karta sığdırmaya çalışıyorsan (veya konveks klasik problemlerde basit L-BFGS/SGD yeterliyse) kullanma.',
          en: 'Avoid raw FP32 AdamW on tight single-GPU memory budgets where `bitsandbytes` 8-bit AdamW or Adafactor fits better, or on simple convex tasks solved faster by SGD/L-BFGS.',
        },
      },
      tradeoffs: {
        tr: 'SGD+Momentum’a kıyasla hiperparametre ayarına çok daha az duyarlıdır ve hızlı yakınsar; karşılığında parametre sayısının 2–3 katı kadar ek VRAM durum belleği tüketir.',
        en: 'Converges reliably with far less learning-rate tuning than SGD+Momentum, trading 2–3× extra VRAM for per-parameter moment buffers.',
      },
      pitfall: {
        tr: 'LayerNorm/RMSNorm ölçek parametrelerine ve bias terimlerine de Weight Decay uygulamak temsili daraltır; ayrıca `Warmup` koymadan yüksek `η_max` ile başlamak ilk birkaç yüz adımda gradyan patlamasına yol açar.',
        en: 'Applying weight decay to 1D `bias` and `LayerNorm/RMSNorm` gains degrades accuracy, and skipping `Warmup` at high peak learning rates frequently triggers early `NaN` loss spikes.',
      },
    },
    examples: [
      {
        name: 'PyTorch `torch.optim.AdamW` & CosineAnnealingLR',
        category: 'Deep Learning Training',
        usage: {
          tr: 'LLM ve ViT eğitim reçetelerinde norm/bias katmanlarını `weight_decay = 0.0` grubuna ayırarak standart eğitim döngüsü kurar.',
          en: 'Pairs parameter groups (zero decay on biases/norms) with warmup and cosine learning-rate schedulers.',
        },
        alternatives: [
          {
            name: '8-bit Paged AdamW (bitsandbytes) / Lion / Muon',
            note: {
              tr: 'Optimizer durum bellek tüketimini %75’e kadar azaltır; tek veya az GPU’lu ince ayarlarda yaygındır.',
              en: 'Compresses optimizer states up to 75% for memory-constrained fine-tuning.',
            },
          },
        ],
      },
      {
        name: 'LLaMA / GPT Pretraining Recipes',
        category: 'Foundation Models',
        usage: {
          tr: 'Tipik olarak `β_1 = 0.9, β_2 = 0.95`, `weight_decay = 0.1` ve `η_min = 0.1 × η_max` cosine takvimiyle kararlı eğitim sağlar.',
          en: 'Typically sets `β_1 = 0.9, β_2 = 0.95`, `weight_decay = 0.1`, and cosine decay down to 10% of peak LR.',
        },
      },
    ],
    prerequisites: ['gradient-descent-overfitting'],
    crossLinks: [
      {
        targetId: 'backprop-autodiff-graph',
        relation: {
          tr: 'Autodiff motorunun ürettiği gradyan tensörlerini tüketip ağırlıkları güncelleyen katman AdamW’dir',
          en: 'AdamW consumes the gradient tensors produced by reverse-mode autodiff to update model weights',
        },
      },
      {
        targetId: 'lora-quantization',
        relation: {
          tr: 'LoRA ince ayarında yalnızca küçük adaptör matrisleri için AdamW durumu tutularak VRAM dramatik biçimde düşürülür',
          en: 'LoRA fine-tuning keeps AdamW moment states only for tiny adapter matrices, slashing VRAM usage',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'AdamW, Weight Decay’i adaptif gradyan bölmesinden ayırarak ağırlık düzenlileştirmesini tutarlı hale getirir.',
        en: 'AdamW decouples weight decay from adaptive gradient division so regularization stays uniform.',
      },
      {
        tr: 'Linear Warmup erken loss sıçramalarını önler; Cosine Decay ise modeli yumuşak biçimde geniş bir minimuma oturtur.',
        en: 'Linear warmup prevents early divergence while cosine decay guides parameters smoothly into flat minima.',
      },
    ],
    codeSnippet: {
      language: 'python',
      title: {
        tr: 'Parametre Gruplu AdamW & Cosine Schedule (PyTorch)',
        en: 'Parameter-Grouped AdamW with Warmup + Cosine LR',
      },
      code: `decay_params = [p for n, p in model.named_parameters() if p.ndim >= 2]
no_decay = [p for n, p in model.named_parameters() if p.ndim < 2]

optimizer = torch.optim.AdamW(
    [
        {'params': decay_params, 'weight_decay': 0.1},
        {'params': no_decay, 'weight_decay': 0.0},
    ],
    lr=3e-4,
    betas=(0.9, 0.95),
)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(
    optimizer, T_max=total_steps, eta_min=3e-5
)`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Klasik Adam + L2', en: 'Coupled Adam + L2' },
      rightTitle: { tr: 'AdamW (Decoupled)', en: 'AdamW (Decoupled)' },
      rows: [
        {
          aspect: { tr: 'Ceza Konumu', en: 'Penalty Placement' },
          left: { tr: 'Gradyana eklenir (`g + λθ`) ve `√v` ile bölünür', en: 'Added to gradient (`g + λθ`) then scaled by `1/√v`' },
          right: { tr: 'Gradyandan bağımsız, doğrudan ağırlıktan düşülür', en: 'Applied directly to weights outside adaptive scaling' },
        },
        {
          aspect: { tr: 'Büyük Gradyanlı Ağırlıklar', en: 'Large-Gradient Weights' },
          left: { tr: 'Daha zayıf düzenlileştirme alır (tutarsız)', en: 'Receive weaker decay due to large `√v`' },
          right: { tr: 'Her ağırlık eşit oranda `ηλθ` küçülmesi görür', en: 'All weights decay uniformly at rate `ηλ`' },
        },
        {
          aspect: { tr: 'Genelleme Performansı', en: 'Generalization' },
          left: { tr: 'Hiperparametreler birbirine kilitlenir (`lr` ve `λ`)', en: 'Couples `lr` and `λ`, hurting validation loss' },
          right: { tr: 'Temiz hiperparametre ayrımı ve daha düşük test hatası', en: 'Clean hyperparameter separation and lower test loss' },
        },
      ],
    },
  },
  {
    id: 'backprop-autodiff-graph',
    parentId: 'neural-forward-pass',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'Ters Mod Otomatik Türev (Autodiff) & Aktivasyon Checkpointing',
      en: 'Reverse-Mode Automatic Differentiation & Activation Checkpointing',
    },
    shortSummary: {
      tr: 'PyTorch ve JAX’ın tek bir geriye geçişte milyonlarca parametrenin türevini nasıl hesapladığı ve bellek sınırını aktivasyon yeniden hesaplamayla nasıl aştığı.',
      en: 'How dynamic computation graphs compute exact gradients for millions of weights in one backward pass, and how checkpointing trades compute for VRAM.',
    },
    tags: ['backpropagation', 'autograd', 'autodiff', 'computation graph', 'activation checkpointing', 'pytorch', 'vram'],
    intuition: {
      explanation: {
        tr: 'Bir sinir ağında milyonlarca ağırlık vardır ve modelin yaptığı hatayı azaltmak için her bir ağırlığın sonucu ne kadar etkilediğini bilmen gerekir. Her ağırlığı tek tek çok küçük bir miktar oynatıp sonucu tekrar ölçmeye kalksan (sayısal türev), tek bir eğitim adımı için modeli milyonlarca kez çalıştırman gerekirdi ve tek bir görsel modeli eğitmek yüzyıllar sürerdi.\n\n**Ters Mod Otomatik Türev (Reverse-Mode Autodiff)** bu imkansızlığı dahiyane bir tersine yürüyüşle çözer. İleri geçiş (**forward pass**) sırasında her toplama, çarpma ve aktivasyon işlemi bir işlem günlüğüne (**hesaplama grafiği**) kaydedilir. Hata değeri hesaplandıktan sonra sistem sondan başa doğru tek bir kez yürüyerek zincir kuralını uygular; böylece tüm milyonlarca parametrenin kesin türevini **tek bir geriye geçişte** elde eder.\n\nAncak büyük bir bedel vardır: geriye yürüyüşte türevi hesaplamak için ileri geçişte üretilen ara sonuçların (**aktivasyonlar**) GPU belleğinde saklanması gerekir ve dev ağlarda bellek hemen taşar. **Aktivasyon Checkpointing** ise yalnızca belirli ara durakları saklayıp aradakileri silerek bellek kullanımını kat kat düşürür; ihtiyaç anında o küçük dilimi yeniden hesaplayarak devasa modellerin sığmasını sağlar.',
        en: 'A neural network holds millions or billions of weights, and training requires knowing how much nudging each individual weight shifts the final error. Trying to wiggle every parameter one by one and re-running the network (numerical differentiation) would demand millions of forward passes per single training step—taking centuries to converge.\n\n**Reverse-Mode Automatic Differentiation** solves this in a single backward sweep. During the **forward pass**, every matrix multiply and activation is recorded into a **computation graph** (often called a tape). Once the scalar loss is computed at the end, the engine walks backward from output to input applying the calculus chain rule, obtaining exact gradients for every parameter simultaneously in roughly the cost of one extra pass.\n\nThe hidden bottleneck is GPU memory: computing local derivatives backward requires keeping intermediate **activations** alive in VRAM across every layer. **Activation Checkpointing** breaks this memory wall by storing only selected boundary snapshots and discarding intermediate activations in between—recomputing those short segments on the fly during the backward pass so massive models fit onto finite GPUs.',
      },
      analogy: {
        title: {
          tr: 'Kırıntıları Bırakmak Yerine Ana Kavşakları İşaretleyen Yürüyüşçü',
          en: 'Marking Major Trailheads Instead of Every Footstep',
        },
        story: {
          tr: 'Geri dönüş yolunu bulmak için her adıma ağır bir taş (tüm aktivasyonlar) koyarsan sırt çantan 100 metrede çöker. Bunun yerine sadece her kilometre başına bir işaret (checkpoint) koyarsın; geri dönerken iki işaret arasındaki kısa patikayı hızlıca tekrar yürüyüp sırt çantanı hafif tutarsın.',
          en: 'Dropping a heavy stone at every footstep to remember the route back crushes your backpack instantly. Dropping markers only at major trailheads (`checkpoints`) keeps your pack light—you simply re-walk short segments between markers as you return.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Otomatik türev motorları sembolik cebir açılımı (ifade patlaması yaratır) veya sonlu fark yaklaşımları (`f(x+h) - f(x)`, yuvarlama hatası ve `O(P)` maliyet yaratır) kullanmaz; bunun yerine temel operatörlerin kesin yerel türevlerini (**VJP — Vector-Jacobian Product**) çalışma zamanında zincirler. Girdi boyutu `P` milyonlarca parametreye çıkarken çıktı olan kayıp (`loss`) skaler (`1` boyutlu) olduğu için **Reverse-Mode Autodiff** maliyeti parametre sayısından bağımsız olarak ileri geçişin yalnızca ~2×’idir; tersi olan **Forward-Mode (JVP)** ise yalnızca çıktı sayısı girdiden büyükse avantajlıdır.\n\nPyTorch’un **Define-by-Run (Dinamik Grafik)** motoru (`autograd`), ileri geçiş sırasında her `Tensor` işlemi için arka planda bir `grad_fn` düğümü ve geri yönlü kenarlar örer; böylece standart Python `if/for` dallanmaları doğrudan desteklenir. Buna karşılık JAX’ın `jax.grad` ve `torch.compile` yaklaşımları grafiği izleyip (**tracing**) XLA/Inductor derleyicisine vererek operatör birleştirme (**Kernel Fusion**) uygular. Her iki sistemde de `y = W × x` işleminin `W`’ye göre gradyanını (`x^T × ∂L/∂y`) hesaplamak için ileri geçişteki `x` tensörünün bellekte tutulması zorunludur.\n\nUzun bağlamlı Transformer eğitimlerinde ara aktivasyonlar model ağırlıklarından kat kat fazla VRAM kaplar (`O(L)` katman sayısıyla doğrusal büyür). **Activation Checkpointing (Gradient Checkpointing)** katman sınırlarındaki girdileri saklayıp içteki ara tensörleri (`Attention` matrisleri, `GELU/SwiGLU` çıktıları) ileri geçişte serbest bırakır. Geriye geçiş ilgili bloğa ulaştığında ara blok `torch.no_grad` olmadan yeniden çalıştırılır ve anında türevlenir. Bu teknik bellek tüketimini `O(L)`’den `O(sqrt(L))`’ye (veya katman başı checkpoint ile sabit seviyeye) düşürürken toplam eğitim süresine yalnızca ~%25–33 ekstra hesaplama ekler.',
        en: 'Automatic differentiation avoids both symbolic expression blowup and finite-difference rounding errors (`O(P)` forward passes). Instead, it composes exact **Vector-Jacobian Products (VJPs)** of elementary operations via the chain rule. Because neural training maps millions of parameters (`P`) down to a single scalar loss (`1`), **Reverse-Mode Autodiff** computes every parameter’s gradient in one backward pass costing roughly 2× the forward pass—independent of `P` (whereas **Forward-Mode JVP** shines only when outputs vastly outnumber inputs).\n\nPyTorch’s **Define-by-Run** `autograd` constructs a fresh directed acyclic graph of `grad_fn` nodes on the fly during each forward call, natively supporting Python `if` branches and loops. Systems like JAX (`jax.grad`) and `torch.compile` trace operations into static IR graphs so compilers (XLA / TorchInductor) can perform **Kernel Fusion**, merging memory-bound ops into single GPU kernels. Either way, computing `∂L/∂W = ∂L/∂y × x^T` forces the runtime to stash forward activations `x` until the backward pass reaches that node.\n\nIn deep or long-context Transformers, saved activations dwarf weight memory (`O(L)` in layer count and quadratic in sequence length). **Activation Checkpointing** retains only block-boundary inputs, discarding expensive inner tensors like attention softmax scores and MLP intermediates during the forward sweep. When backprop reaches a checkpointed block, it replays that segment to regenerate activations right before differentiating them—cutting activation VRAM from `O(L)` to `O(sqrt(L))` at the modest price of ~25–33% extra FLOPs.',
      },
      complexityOrMetrics: {
        tr: 'Ters mod türev süresi: ~`2×` forward pass | Checkpointing VRAM: `O(L)` → `O(√L)` (ek hesaplama maliyet artışı ~%25–33)',
        en: 'Reverse-mode runtime: ~`2×` forward pass | Checkpointing activation memory: `O(L)` → `O(√L)` for ~25–33% extra compute',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm derin öğrenme eğitimlerinde geri yayılım için; özellikle uzun bağlamlı LLM’lerde veya büyük batch boyutlarında OOM (Out-of-Memory) hatasını aşmak için seçici aktivasyon checkpointing uygula.',
          en: 'Core to all gradient-based neural training; enable selective activation checkpointing whenever long contexts or large batch sizes hit GPU VRAM limits.',
        },
        avoidWhen: {
          tr: 'Yalnızca çıkarım (**inference**) yaparken grafiği açık bırakma (`torch.inference_mode()` kullan); ayrıca GPU belleğin zaten boşsa gereksiz yere tüm katmanlara checkpointing koyup eğitimi yavaşlatma.',
          en: 'Never keep autodiff graphs enabled during inference (use `torch.inference_mode()`), and skip checkpointing when activations already fit comfortably in VRAM.',
        },
      },
      tradeoffs: {
        tr: 'Checkpointing büyük modelleri daha küçük GPU’lara sığdırır ve batch boyutunu büyüterek GPU verimliliğini bile artırabilir; karşılığında ileri geçişin bir kısmını tekrar çalıştırdığı için FLOP maliyeti ~%30 artar.',
        en: 'Trades ~30% extra forward FLOPs for dramatic activation VRAM savings, often allowing larger micro-batches that improve overall GPU throughput.',
      },
      pitfall: {
        tr: 'Çıkarım sırasında `torch.no_grad()` unutmak grafik düğümlerini bellekte biriktirip **OOM** çökmesine neden olur; ayrıca bir tensörü yerinde değiştiren (`in-place`, örn. `x += 1`) işlemler geri yayılım için gereken eski değeri bozup çalışma zamanı hatası fırlatır.',
        en: 'Forgetting `torch.no_grad()` during evaluation leaks graph memory until OOM, and `in-place` tensor mutations overwrite saved forward values needed by backward `VJP` hooks.',
      },
    },
    examples: [
      {
        name: 'PyTorch `torch.utils.checkpoint` & `autograd`',
        category: 'Autodiff Runtime',
        usage: {
          tr: 'Transformer bloklarını `checkpoint(block, x, use_reentrant=False)` içine alarak 80 GB VRAM sınırına çok daha uzun bağlam sığdırır.',
          en: 'Wraps Transformer blocks in `checkpoint(..., use_reentrant=False)` to trade compute for longer sequence lengths.',
        },
        alternatives: [
          {
            name: 'Selective Checkpointing (FlashAttention + MLP)',
            note: {
              tr: 'Hafif `RMSNorm` veya bellek-yoğun ama ucuz aktivasyonları yeniden hesaplarken pahalı `MatMul` çıktılarını saklayarak en iyi hız/bellek dengesini kurar.',
              en: 'Recomputes cheap memory-heavy ops while keeping expensive matmul outputs—often cutting VRAM 70% for under 10% overhead.',
            },
          },
        ],
      },
      {
        name: 'JAX (`jax.grad` & `jax.remat`)',
        category: 'Functional Autodiff',
        usage: {
          tr: 'Saf fonksiyonları izleyip `jax.remat` ile derleyici seviyesinde otomatik yeniden hesaplama grafiği üretir.',
          en: 'Traces pure functions and applies compiler-level rematerialization via `jax.remat`.',
        },
      },
    ],
    prerequisites: ['neural-forward-pass'],
    crossLinks: [
      {
        targetId: 'adamw-lr-schedules',
        relation: {
          tr: 'Autodiff motorunun ürettiği `.grad` tensörleri AdamW’nin `step()` adımına girdi olur',
          en: 'The `.grad` tensors populated by autodiff feed directly into `AdamW.step()`',
        },
      },
      {
        targetId: 'flash-attention-tiling',
        relation: {
          tr: 'FlashAttention, dev `N×N` dikkat matrisini VRAM’e hiç yazmayıp geriye geçişte SRAM içinde yeniden hesaplayan özelleşmiş bir checkpointing uygular',
          en: 'FlashAttention applies fused tiling and backward recomputation so `N×N` attention matrices never touch HBM',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Skaler kayıp için Ters Mod Autodiff, parametre sayısından bağımsız olarak tüm gradyanları tek geriye geçişte üretir.',
        en: 'For scalar losses, Reverse-Mode Autodiff computes all parameter gradients in one backward sweep regardless of parameter count.',
      },
      {
        tr: 'Activation Checkpointing bellek karmaşıklığını `O(L)`’den `O(√L)`’ye düşürür; karşılığında ~%25–33 ek hesaplama ister.',
        en: 'Activation Checkpointing drops activation VRAM from `O(L)` to `O(√L)` at ~25–33% extra compute cost.',
      },
    ],
    codeSnippet: {
      language: 'python',
      title: {
        tr: 'PyTorch Checkpointing ile Bellek Tasarruflu Blok',
        en: 'Memory-Bounded Transformer Layer via Checkpointing',
      },
      code: `from torch.utils.checkpoint import checkpoint

def forward_layers(x, layers, use_ckpt=True):
    for layer in layers:
        if use_ckpt and x.requires_grad:
            x = checkpoint(layer, x, use_reentrant=False)
        else:
            x = layer(x)
    return x`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'fwd', label: { tr: 'İleri Geçiş & Tape', en: 'Forward Pass & Graph' } },
        { id: 'drop', label: { tr: 'Ara Aktivasyonları At', en: 'Discard Inner Activations' } },
        { id: 'loss', label: { tr: 'Skaler Kayıp (Loss)', en: 'Scalar Loss' } },
        { id: 'recomp', label: { tr: 'Blok İçi Yeniden Hesap', en: 'Recompute Segment' } },
        { id: 'bwd', label: { tr: 'VJP Zincir Kuralı (.grad)', en: 'Backward VJP (.grad)' } },
      ],
      edges: [
        { id: 'e1', from: 'fwd', to: 'drop', label: { tr: 'Sadece sınır sakla', en: 'Keep boundaries' } },
        { id: 'e2', from: 'drop', to: 'loss' },
        { id: 'e3', from: 'loss', to: 'recomp', label: { tr: 'Geri geçiş tetikler', en: 'Triggered on backward' } },
        { id: 'e4', from: 'recomp', to: 'bwd' },
      ],
      steps: [
        {
          label: { tr: '1. Hafif İleri Geçiş', en: '1. Lean Forward Pass' },
          description: {
            tr: 'İleri geçişte yalnızca blok sınır girdileri tutulur; iç ara tensörler bellekten serbest bırakılır.',
            en: 'Only block boundary tensors stay in VRAM while dense intermediate tensors are freed.',
          },
          activeNodeIds: ['fwd', 'drop'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: '2. Kayıp & Yeniden Hesaplama', en: '2. Loss & On-Demand Recomputation' },
          description: {
            tr: 'Geriye geçiş bir checkpoint bloğuna ulaştığında yalnızca o blok hızlıca tekrar çalıştırılır.',
            en: 'As backprop reaches a checkpointed block, it replays just that slice to restore activations.',
          },
          activeNodeIds: ['loss', 'recomp'],
          activeEdgeIds: ['e2', 'e3'],
        },
        {
          label: { tr: '3. Tam Gradyan Üretimi', en: '3. Exact VJP Gradients' },
          description: {
            tr: 'Yeniden üretilen aktivasyonlarla kesin türevler hesaplanır ve ara tensörler anında tekrar silinir.',
            en: 'Exact gradients are computed via VJP and intermediate activations are immediately released.',
          },
          activeNodeIds: ['bwd'],
          activeEdgeIds: ['e4'],
        },
      ],
    },
  },
  {
    id: 'lsm-compaction-write-amp',
    parentId: 'covering-composite-index',
    pillarId: 'databases',
    depth: 5,
    title: {
      tr: 'LSM-Tree Katmanlı vs Kademeli Compaction & Okuma/Yazma/Alan Yükseltimi',
      en: 'LSM-Tree Leveled vs Tiered Compaction & RUM Amplification',
    },
    shortSummary: {
      tr: 'RocksDB, Cassandra ve Pebble gibi yazma odaklı motorların arka planda dosyaları nasıl birleştirdiği ve Read/Write/Space Amplification üçgeni.',
      en: 'How write-optimized engines merge immutable SSTables via Leveled vs Tiered compaction under the Read, Write, and Space Amplification trade-off.',
    },
    tags: ['lsm-tree', 'compaction', 'leveled', 'tiered', 'write amplification', 'rocksdb', 'sstable'],
    intuition: {
      explanation: {
        tr: 'Geleneksel B+Tree veritabanları bir veriyi güncellerken diskin ortasındaki sabit bir sayfayı bulup üzerine yazar; bu rastgele disk erişimi yazma hızını ciddi biçimde frenler. **LSM-Tree (Log-Structured Merge-Tree)** ise tam tersini yapar: gelen her yeni veriyi ve güncellemeyi önce bellek içi bir ağaca alır, dolduğunda da diske **değiştirilemez sıralı bir dosya (SSTable)** olarak art arda, tek bir çizgide boşaltır. Bu sayede yazmalar disk kafasını zıplatmadan ışık hızıyla akışa geçer.\n\nAncak her yeni güncelleme yepyeni bir dosya ürettiği için zamanla diskte yüzlerce küçük parça birikir. Bir anahtarı okumak istediğinde hangi dosyada en güncel sürümün durduğunu bulmak zorlaşır; üstelik aynı anahtarın eski, silinmiş kopyaları boşuna yer kaplamaya başlar. Bu karmaşayı temizlemek için arka planda çalışan sürece **Compaction (Sıkıştırma)** denir: küçük dosyalar birleştirilip eski ve silinmiş kayıtlar çöpe atılır.\n\nBurada kaçınılmaz bir mühendislik üçgeni doğar: dosyaları çok sık birleştirirsen okuma hızlı olur ama diske aynı veriyi defalarca yazmış olursun (**Write Amplification**); az birleştirirsen yazma çok hızlı kalır ama okuma sırasında onlarca dosyaya bakman gerekir (**Read Amplification**) ya da eski kopyalar disk alanını şişirir (**Space Amplification**). RocksDB, Cassandra ve ScyllaDB bu üçgen içindeki dengeyi **Leveled** ve **Tiered** stratejileriyle seçer.',
        en: 'Traditional B+Trees update records in place by seeking to scattered disk pages, turning heavy write workloads into slow random I/O. An **LSM-Tree (Log-Structured Merge-Tree)** flips that model: writes buffer in memory and flush sequentially to disk as immutable sorted files (**SSTables**), converting random writes into blazing sequential throughput.\n\nBecause nothing is overwritten in place, updates and deletes simply append newer versions alongside older ones. Left unchecked, thousands of fragmented SSTables pile up—forcing reads to check too many files while stale overwritten records waste gigabytes of SSD space. Background **Compaction** resolves this by merge-sorting smaller SSTables into larger clean files and discarding obsolete entries.\n\nCompaction exposes a fundamental three-way tension known as the **RUM Conjecture** (Read, Update/Write, and Memory/Space Amplification). Aggressively merging files keeps reads fast and space tight, yet forces the engine to rewrite the same bytes many times (**Write Amplification**). Merging lazily preserves blazing write speeds at the cost of checking multiple overlapping files on reads (**Read Amplification**) and holding temporary duplicates on disk (**Space Amplification**).',
      },
      analogy: {
        title: {
          tr: 'Gelen Kutusu Fişlerini Klasörleyen Muhasebeci',
          en: 'Filing Daily Receipts into Sorted Binders',
        },
        story: {
          tr: 'Gelen faturaları tek tek büyük ana deftere işlemek yerine masandaki küçük kutuya atarsın (yazma anlık). Her akşam kutuyu tek sıralı klasöre aktarır, haftada bir de klasörleri birleştirip iptal edilen faturaları imha edersin (Compaction).',
          en: 'Instead of opening heavy ledgers for every single receipt, you toss them into a desk tray (instant writes). Periodically you merge-sort trays into tidy binders and shred canceled duplicates (`Compaction`).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir LSM-Tree motorunda yazma yolu önce dayanıklılık için **WAL (Write-Ahead Log)** dosyasına eklenir, ardından bellek içi sıralı yapıya (**MemTable**, genellikle **SkipList**) yazılır. MemTable dolduğunda değiştirilemez hale gelir ve arka planda `L0` seviyesinde bir **SSTable** olarak diske dökülür. `L0` dosyalarının anahtar aralıkları birbiriyle örtüşür çünkü zaman sırasıyla dökülmüşlerdir; alt seviyelerdeki (`L1, L2, ...`) düzenleme biçimi ise iki ana compaction stratejisinden biriyle belirlenir.\n\n**Leveled Compaction** (RocksDB ve Pebble’ın varsayılanı) her seviyeyi `L1`’den itibaren toplam boyut oranı `T` (genellikle `T = 10`) ile sınırlar ve `L_i` seviyesindeki tüm SSTable’ların anahtar aralıklarının **birbirinden tamamen ayrık** olmasını garanti eder. `L1` dolduğunda taşan tek bir dosya, `L2`’deki örtüşen ~10 dosyayla birleştirilip tekrar yazılır. Bu yaklaşım **Space Amplification**’ı ~%10–15 seviyesinde tutar ve nokta okumalarında seviye başına en fazla 1 dosyaya bakıldığı için **Read Amplification**’ı düşürür; ancak bir bayt veri `L0`’dan `L4`’e inerken ~10–30 kez yeniden yazıldığı için **Write Amplification** yüksektir ve SSD ömrünü daha hızlı tüketir.\n\n**Size-Tiered Compaction (STCS)** ise (Cassandra/ScyllaDB yazma ağırlıklı tablolar) benzer boyuttaki `T` adet SSTable biriktiğinde hepsini tek seferde bir üst boyutta tek bir büyük dosyaya birleştirir; böylece aynı seviyede anahtar aralıkları örtüşen birden çok dosya bulunabilir. Bu tasarım **Write Amplification**’ı dramatik biçimde düşürür (`O(log_T N)`) ve ham yazma debisini maksimize eder; ancak en büyük birleştirme anında diskte geçici olarak **%50’ye varan boş alan rezervi (Space Amplification ≈ 2×)** şarttır ve nokta okumaları aynı seviyedeki her katmana bakmak zorunda kalır (Bloom filter’larla hafifletilse de aralık taramaları yavaşlar). Modern motorlarda ise en üst katmanlarda Tiered, alt katmanlarda Leveled kullanan **FIFO/Universal** veya hibrit **Leveled-N** modelleri tercih edilir.',
        en: 'In an LSM-Tree engine, writes first append to a sequential **WAL** for durability, then insert into an in-memory sorted structure (**MemTable**, usually a lock-free **SkipList**). When full, the MemTable freezes and flushes sequentially to disk as a `L0` **SSTable**. Because `L0` files reflect arrival time, their key ranges overlap; how deeper levels (`L1, L2, ...`) organize files splits into two competing compaction topologies.\n\n**Leveled Compaction** (default in RocksDB and CockroachDB’s Pebble) caps each level `L_i` at `T` times the previous level (`T ≈ 10`) and enforces **strictly non-overlapping key ranges** within every level `L_1+`. When `L_i` overflows, one SSTable merges with its overlapping slice in `L_{i+1}`. This caps **Space Amplification** near 10–15% and bounds **Read Amplification** (at most one file per level, further pruned by per-SSTable Bloom filters), at the cost of high **Write Amplification** (`10–30×` bytes rewritten across levels), which eats SSD write endurance.\n\n**Size-Tiered Compaction (STCS)**—popular in write-heavy Cassandra tables—accumulates `T` roughly equal-sized SSTables in a tier and merge-sorts them together into one larger SSTable in the next tier. Because files within a tier overlap, **Write Amplification** plunges to `O(log_T N)`, maximizing ingest throughput. The price is steep: **Space Amplification** can hit `2×` (requiring 50% free disk headroom during major compactions), and range scans suffer high **Read Amplification** across overlapping tiers. Hybrid designs now combine tiered upper levels with leveled lower tiers—or **FIFO** eviction for TTL time-series—to balance SSD wear against tail read latency.',
      },
      complexityOrMetrics: {
        tr: 'Leveled: Write Amp `~10–30×`, Space Amp `~1.1×`, Read Amp `O(L)` | Tiered: Write Amp `~4–10×`, Space Amp `~2.0×`, Read Amp `O(T × L)`',
        en: 'Leveled: Write Amp `~10–30×`, Space Amp `~1.1×`, Read Amp `O(L)` | Tiered: Write Amp `~4–10×`, Space Amp `~2.0×`, Read Amp `O(T × L)`',
      },
      whenToUse: {
        useWhen: {
          tr: 'Okuma/yazma dengeli genel amaçlı KV/depolama motorlarında ve disk alanının kısıtlı olduğu durumlarda **Leveled Compaction**; saf zaman serisi/log yutma (write-heavy) iş yüklerinde **Tiered** veya **FIFO** kullan.',
          en: 'Choose **Leveled Compaction** for mixed read/write workloads and tight SSD space budgets; choose **Tiered** or **FIFO** for pure high-ingest logging and append-mostly time series.',
        },
        avoidWhen: {
          tr: 'Disk kapasitesinin %80’i doluyken **Size-Tiered Compaction** çalıştırma; büyük birleştirme sırasında boş yer kalmaz ve düğüm yazmayı kilitler.',
          en: 'Never run **Size-Tiered Compaction** above 50–60% disk utilization, or a major compaction will exhaust disk space and stall writes.',
        },
      },
      tradeoffs: {
        tr: 'Leveled okuma gecikmesini ve disk alanını sıkı tutarken SSD’ye çok daha fazla arka plan yazması yapar; Tiered ham yazma hızını korur ancak %50 boş disk rezervi ve daha yavaş aralık okumaları ister.',
        en: 'Leveled protects read latency and storage efficiency while burning more SSD write bandwidth; Tiered maximizes ingest throughput at the cost of 2× peak space overhead and slower range scans.',
      },
      pitfall: {
        tr: 'Yazma hızı arka plan compaction hızını geçtiğinde `L0` dosya sayısı patlar ve motor veri bozulmasını önlemek için **Write Stall** (yazmaları yapay olarak durdurma) uygulayarak p99 gecikmesini saniyelere fırlatır.',
        en: 'When ingestion outpaces compaction, `L0` files pile up until the engine triggers a protective **Write Stall**, spiking p99 write latency from milliseconds to seconds.',
      },
    },
    examples: [
      {
        name: 'RocksDB / Pebble (CockroachDB)',
        category: 'Embedded KV Storage',
        usage: {
          tr: 'Varsayılan Leveled Compaction ve seviye bazlı Bloom filter ayarlarıyla milyonlarca KV sorgusunu düşük alan tüketimiyle sunar.',
          en: 'Uses Leveled Compaction with per-SSTable Bloom filters to bound read and space amplification.',
        },
        alternatives: [
          {
            name: 'WiredTiger / InnoDB B+Tree',
            note: {
              tr: 'Okuma ağırlıklı nokta ve kısa aralık sorgularında yerinde güncelleme ile tahmin edilebilir düşük gecikme sunar.',
              en: 'In-place B+Tree updates favor read-heavy point lookups when random write volume is moderate.',
            },
          },
        ],
      },
      {
        name: 'Apache Cassandra / ScyllaDB',
        category: 'Distributed Wide-Column DB',
        usage: {
          tr: 'İş yüküne göre STCS (Tiered), LCS (Leveled) ve zaman pencereli TWCS arasında tablo bazında seçim yaptırır.',
          en: 'Offers per-table switching between Size-Tiered, Leveled, and Time-Window Compaction.',
        },
      },
    ],
    prerequisites: ['covering-composite-index', 'btree-internals'],
    crossLinks: [
      {
        targetId: 'bloom-filters-penetration',
        relation: {
          tr: 'LSM-Tree her SSTable’da olmayan anahtar için disk okumasını atlamak amacıyla Bloom filter kullanır',
          en: 'LSM-Trees attach a Bloom filter to every SSTable so reads skip files that definitely lack the key',
        },
      },
      {
        targetId: 'wal-recovery',
        relation: {
          tr: 'MemTable diske SSTable olarak dökülmeden önce çökme kurtarması WAL dosyasıyla sağlanır',
          en: 'A sequential WAL guarantees crash recovery for buffered MemTable writes before SSTable flush',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'RUM üçgeninde Read, Write ve Space Amplification’ın üçünü birden aynı anda minimize etmek teorik olarak imkansızdır.',
        en: 'Under the RUM conjecture, you cannot simultaneously minimize Read, Write, and Space Amplification.',
      },
      {
        tr: 'Leveled okuma ve alan verimliliğini (%10 ek alan) öncelerken Tiered ham yazma hızını (%50 boş alan bedeliyle) önceler.',
        en: 'Leveled optimizes reads and space (~10% overhead), whereas Tiered optimizes write speed at up to 2× peak space.',
      },
    ],
    codeSnippet: {
      language: 'ini',
      title: {
        tr: 'RocksDB Leveled Compaction & Write Stall Koruma Ayarları',
        en: 'RocksDB Leveled Compaction Tuning Options',
      },
      code: `[CFOptions "default"]
  compaction_style=kCompactionStyleLevel
  level0_file_num_compaction_trigger=4
  level0_slowdown_writes_trigger=20
  level0_stop_writes_trigger=36
  max_bytes_for_level_base=268435456
  max_bytes_for_level_multiplier=10
  optimize_filters_for_hits=true`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Leveled Compaction', en: 'Leveled Compaction' },
      rightTitle: { tr: 'Size-Tiered Compaction', en: 'Size-Tiered Compaction' },
      rows: [
        {
          aspect: { tr: 'Seviye İçi Örtüşme', en: 'Within-Level Overlap' },
          left: { tr: 'L1+ içinde sıfır örtüşme (ayrık aralıklar)', en: 'Zero overlap in L1+ (disjoint key ranges)' },
          right: { tr: 'Aynı katmanda birden fazla dosya örtüşebilir', en: 'Multiple SSTables overlap within each tier' },
        },
        {
          aspect: { tr: 'Write Amplification', en: 'Write Amplification' },
          left: { tr: 'Yüksek (~10–30×)', en: 'High (~10–30×)' },
          right: { tr: 'Düşük (~4–10×)', en: 'Low (~4–10×)' },
        },
        {
          aspect: { tr: 'Space Amplification', en: 'Space Amplification' },
          left: { tr: 'Çok düşük (~1.1×)', en: 'Very low (~1.1×)' },
          right: { tr: 'Yüksek (~2.0× — %50 boş disk şart)', en: 'High (~2.0× — needs 50% headroom)' },
        },
        {
          aspect: { tr: 'İdeal İş Yükü', en: 'Ideal Workload' },
          left: { tr: 'Okuma + nokta/aralık güncelleme dengesi', en: 'Balanced reads, updates, and range scans' },
          right: { tr: 'Yoğun ekleme (append) ve log yutma', en: 'Write-heavy ingest and append streams' },
        },
      ],
    },
  },
  {
    id: 'distributed-truetime-spanner',
    parentId: 'write-skew-ssi',
    pillarId: 'databases',
    depth: 5,
    title: {
      tr: 'Sınırlı Saat Belirsizliği (TrueTime / HLC) & Dışsal Tutarlılık',
      en: 'Bounded Clock Uncertainty (TrueTime / HLC) & External Consistency',
    },
    shortSummary: {
      tr: 'Kıtalar arası dağıtık veritabanlarının tek bir merkezi saat sunucusu olmadan nasıl katı kronolojik sıra (External Consistency) kurduğu.',
      en: 'How geo-distributed databases achieve strict External Consistency without a central clock bottleneck using TrueTime commit-wait and Hybrid Logical Clocks.',
    },
    tags: ['truetime', 'spanner', 'hlc', 'external consistency', 'linearizability', 'distributed transactions', 'cockroachdb'],
    intuition: {
      explanation: {
        tr: 'İki arkadaşın farklı kıtalardaki telefonlarına bakarak "tam 14:00:00.005’te kim önce mesaj attı?" sorusuna karar vermeye çalıştığını düşün. Her telefonun saati birkaç milisaniye ileri ya da geri kayabileceği için yalnızca saat etiketine güvenmek, ikinci gönderilen mesajı birinciden önceymiş gibi sıralamaya yol açar; dağıtık finans veya yetkilendirme sistemlerinde bu, gerçek dünyadaki sebep-sonuç sırasının bozulması demektir.\n\n**Dışsal Tutarlılık (External Consistency)**, gerçek zamanda `T1` işlemi bitip kullanıcıya "onaylandı" cevabı döndükten sonra başlayan herhangi bir `T2` işleminin, dünyanın öbür ucundaki bir sunucuda bile mutlaka `T1`’den sonraymış gibi görünmesini şart koşar. Bunu başarmanın klasik yolu tüm işlemleri tek bir merkezi saat sunucusundan geçirmektir, fakat kıtalar arası ağ gecikmesi sistemi kilitler.\n\nGoogle Spanner’ın **TrueTime** yaklaşımı ve CockroachDB’nin **HLC (Hybrid Logical Clock)** modeli bu problemi saatlerin **kesin bir zamanı değil, hata payı bilinen bir aralığı** bildirmesiyle çözer. Bir sunucu işlemi onaylamadan önce saatin olası hata penceresi kadar (birkaç milisaniye) nefes alıp beklediğinde, bir sonraki işlemin mutlaka daha büyük bir zaman damgası alacağı fiziksel olarak garanti edilir.',
        en: 'Imagine two users on separate continents trying to prove who clicked "confirm" first by looking at their own wristwatches. Because every computer’s quartz clock drifts slightly ahead or behind real time, trusting raw timestamps alone can make a later transaction appear older than an earlier one—breaking real-world cause and effect in global databases.\n\n**External Consistency** (strict serializability) demands that if transaction `T1` commits and returns success to a client before transaction `T2` even starts, every replica worldwide must observe `T1` ordered before `T2`. Routing every timestamp request through one central oracle solves ordering locally, yet collapses under cross-continent network latency.\n\nGoogle Spanner’s **TrueTime** and open-source **Hybrid Logical Clocks (HLC)** replace point-in-time guesses with **explicitly bounded uncertainty**. Instead of claiming "it is `14:00:00.000`", the clock reports an interval `[earliest, latest]` guaranteed to contain true physical time. By briefly pausing before releasing a commit lock until uncertainty clears, geo-distributed databases enforce global chronological order without central coordination.',
      },
      analogy: {
        title: {
          tr: 'Hata Payı Bilinen İki Kronometre ve Bekleme Çizgisi',
          en: 'Watches with Guaranteed Error Bars and a Safety Pause',
        },
        story: {
          tr: 'İki hakemin saati en fazla ±3 saniye sapabiliyorsa, birinci koşucu bitişi geçtikten sonra ikinci koşucunun başlama düdüğünü çalmadan önce 6 saniye beklersin. Artık hangi hakemin saatine bakılırsa bakılsın ikinci koşucunun saati kesinlikle daha büyüktür.',
          en: 'If two referees’ watches can drift at most ±3 seconds from reality, waiting 6 seconds after Runner A finishes before blowing the whistle for Runner B guarantees that every watch everywhere records Runner B after Runner A.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Google Spanner, her veri merkezine **GPS alıcıları ve atom saatleri** yerleştirerek **TrueTime API**’sini sunar. `TT.now()` çağrısı tek bir sayı değil, gerçek fiziksel zamanı kesinlikle kapsayan `[earliest, latest]` aralığını döndürür; yarı genişlik olan belirsizlik `ε = (latest - earliest) / 2` genellikle yalnızca **1–7 ms** arasındadır. Spanner bu sınırı kullanarak küresel işlemleri koordine etmek için **Commit Wait** kuralını uygular: bir yazma işlemi zaman damgası `s = TT.now().latest` seçtiğinde, değişikliğin dış dünyaya görünür hale gelip kilidin açılması için `TT.after(s)` doğru olana kadar (yani en az `2 × ε` süre) bekler. Bu kısa bekleme, fiziksel olarak `T1`’den sonra başlayan herhangi bir `T2` işleminin mutlaka `s2 > s1` zaman damgası almasını matematiksel olarak garanti eder ve ek ağ turu olmadan **Lock-Free Read-Only** sorguların tutarlı geçmiş anlık görüntülerden okumasını sağlar.\n\nÖzel GPS/atom donanımı olmayan bulut ortamlarında CockroachDB ve YugabyteDB gibi sistemler **Hybrid Logical Clock (HLC)** kullanır. HLC her mesajda fiziksel duvar saati (`pt`) ile bir mantıksal sayacı (`l`) birleştirir: bir mesaj alındığında alıcı kendi fiziksel saatini ve gelen HLC zamanını karşılaştırıp maksimumunu alır; böylece nedensel sıralama (`A → B` ise `HLC(A) < HLC(B)`) saat kaymasından bağımsız korunur.\n\nAncak HLC’de donanımsal GPS sınırı olmadığı için düğümler arasında `max_offset` (örn. 250–500 ms) kadar bir belirsizlik penceresi kabul edilir. Bir okuma işlemi kendi zaman damgasından büyük ama `t_read + max_offset` aralığının içindeki bir sürümle karşılaşırsa **Read Restart (Belirsizlik Yeniden Denemesi)** yapmak zorunda kalır veya saat kayması `max_offset` eşiğinin %80’ini aşarsa düğüm veri bütünlüğü için kendini kasıtlı olarak kümeden düşürür.',
        en: 'Google Spanner deploys **GPS receivers and atomic rubidium clocks** inside every datacenter to power the **TrueTime API**. Calling `TT.now()` returns an interval `[earliest, latest]` rather than a scalar point, with half-width uncertainty `ε = (latest - earliest) / 2` typically held to **1–7 ms**. To enforce External Consistency, Spanner pairs timestamp assignment with **Commit Wait**: a Paxos-replicated write picks commit timestamp `s = TT.now().latest` and delays releasing locks or replying to the client until `TT.after(s)` becomes true (waiting at most `2 × ε`). This single local pause guarantees that any future transaction starting after the commit picks `s2 > s1`, enabling lock-free snapshot reads worldwide with zero extra cross-datacenter round trips.\n\nWithout bespoke GPS/atomic hardware, commodity cloud databases like CockroachDB and YugabyteDB rely on **Hybrid Logical Clocks (HLC)**. An HLC pairs an NTP physical component (`pt`) with a logical counter (`l`), updating on every message exchange so causal dependencies always advance timestamps monotonically (`A → B ⇒ HLC(A) < HLC(B)`).\n\nBecause commodity NTP lacks tight hardware error bounds, HLC-based engines configure a broader maximum clock-offset bound (`max_offset`, often 250–500 ms). Instead of pausing every write via Commit Wait, readers encountering a value timestamped inside the `[t_read, t_read + max_offset]` uncertainty window execute a **Read Restart** (advancing `t_read` past the ambiguity). If any node’s clock drifts dangerously close to `max_offset`, the node self-terminates to protect transactional invariants.',
      },
      complexityOrMetrics: {
        tr: 'TrueTime `ε`: ~1–7 ms (Commit Wait ~2–14 ms) | Commodity NTP + HLC `max_offset`: tipik ~250–500 ms (Read Restart penceresi)',
        en: 'TrueTime `ε`: ~1–7 ms (~2–14 ms Commit Wait) | Commodity NTP HLC `max_offset`: typically ~250–500 ms',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kıtalar arası aktif-aktif veri dağılımında bile katı **Serializable + External Consistency** ve kilitsiz tarihsel okuma tutarlılığı gerektiren çekirdek finans/envanter veritabanlarında kullan.',
          en: 'Deploy in globally distributed OLTP databases requiring strict serializability, lock-free consistent snapshot reads, and real-time causal ordering across regions.',
        },
        avoidWhen: {
          tr: 'Tek bölge içinde çalışan uygulamalarda gereksiz dağıtık mutabakat maliyeti yükleme; ya da yazma başına birkaç milisaniyelik Commit Wait gecikmesini bile tolere edemeyen ultra-düşük gecikmeli önbelleklerde kullanma.',
          en: 'Avoid paying cross-region Paxos/Raft plus commit-wait overhead when a single-region relational engine or local cache meets your durability needs.',
        },
      },
      tradeoffs: {
        tr: 'Tek merkezli zaman sunucusu darboğazı olmadan küresel dışsal tutarlılık ve kilit içermeyen okuma anlık görüntüleri sağlar; karşılığında donanım saat yatırımı (TrueTime) veya yazma gecikmesi / okuma yeniden denemesi (HLC) ister.',
        en: 'Delivers global external consistency and lock-free snapshot reads without a central timestamp oracle, trading specialized atomic/GPS clock infrastructure or commit-wait / read-restart latency.',
      },
      pitfall: {
        tr: 'Emtia bulut sanal makinelerinde NTP servisini yanlış yapılandırıp saat kaymasının `max_offset` sınırını aşmasına izin vermek, düğümlerin aniden kapanmasına veya nedensellik sınırlarının aşılmasına yol açar.',
        en: 'Misconfiguring NTP or allowing VM host clock jumps beyond `max_offset` triggers sudden node self-shutdowns in HLC clusters to prevent causal anomalies.',
      },
    },
    examples: [
      {
        name: 'Google Cloud Spanner (TrueTime)',
        category: 'NewSQL / Global OLTP',
        usage: {
          tr: 'Atom saat + GPS tabanlı Commit Wait ile küresel ölçekte dışsal tutarlılık ve kilitsiz snapshot okuma sunar.',
          en: 'Uses GPS/atomic TrueTime intervals and Commit Wait for global external consistency.',
        },
        alternatives: [
          {
            name: 'CockroachDB / YugabyteDB (HLC)',
            note: {
              tr: 'Özel donanım olmadan standart bulut VM’lerinde HLC ve Read Restart ile Serializable izolasyon sağlar.',
              en: 'Achieves Serializable isolation on commodity VMs using HLC and uncertainty read restarts.',
            },
          },
        ],
      },
      {
        name: 'TiDB / FoundationDB (Central TSO)',
        category: 'Oracle-Based Distributed DB',
        usage: {
          tr: 'Commit Wait yerine tek bölgedeki yüksek hızlı bir **Timestamp Oracle (TSO)** servisinden toplu zaman damgası dağıtır.',
          en: 'Issues monotonic timestamps in batches from a central low-latency Timestamp Oracle instead of bounding physical clocks.',
        },
      },
    ],
    prerequisites: ['write-skew-ssi', 'consensus-raft'],
    crossLinks: [
      {
        targetId: 'isolation-mvcc',
        relation: {
          tr: 'TrueTime ve HLC zaman damgaları çok sürümlü MVCC kayıtlarının küresel sürüm sırasını belirler',
          en: 'TrueTime and HLC timestamps establish the global ordering of MVCC tuple versions',
        },
      },
      {
        targetId: 'multi-leader-crdt-conflicts',
        relation: {
          tr: 'Spanner/HLC güçlü tutarlılık için koordinasyon ve bekleme öderken, CRDT sıfır bekleme karşılığında nihai tutarlılığı seçer',
          en: 'Spanner pays commit-wait coordination for strict serializability, whereas CRDTs trade strong ordering for zero-wait availability',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Fiziksel saatler her zaman sapar; TrueTime kesin anı değil `[earliest, latest]` belirsizlik aralığını bildirir.',
        en: 'Physical clocks always drift; TrueTime reports an explicit `[earliest, latest]` uncertainty interval.',
      },
      {
        tr: 'Commit Wait (`2 × ε`) yazma sonrası bekleyerek dışsal tutarlılık ve kilitsiz küresel okuma garantisi verir.',
        en: 'Commit Wait pauses briefly past `2 × ε` to enforce external consistency and enable lock-free snapshot reads.',
      },
    ],
    codeSnippet: {
      language: 'go',
      title: {
        tr: 'Kavramsal TrueTime Commit Wait & HLC Güncelleme Mantığı',
        en: 'Conceptual TrueTime Commit Wait & HLC Update',
      },
      code: `func commitWithTrueTime(writeBatch []Mutation) Timestamp {
    now := TrueTimeNow() // returns [Earliest, Latest]
    commitTs := now.Latest
    // Hold locks until real physical time has definitely passed commitTs
    for TrueTimeNow().Earliest <= commitTs {
        time.Sleep(500 * time.Microsecond)
    }
    applyVisible(writeBatch, commitTs)
    return commitTs
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'n1', label: { tr: 'TT.now() → [e, l]', en: 'TT.now() → [e, l]' } },
        { id: 'n2', label: { tr: 'Commit Ts = l', en: 'Assign Ts = l' } },
        { id: 'n3', label: { tr: 'Commit Wait (e > Ts)', en: 'Commit Wait (e > Ts)' } },
        { id: 'n4', label: { tr: 'Dışsal Tutarlı Görünürlük', en: 'Externally Consistent Commit' } },
      ],
      edges: [
        { id: 'e1', from: 'n1', to: 'n2', label: { tr: 'Üst sınırı seç', en: 'Pick upper bound' } },
        { id: 'e2', from: 'n2', to: 'n3', label: { tr: '2ε bekle', en: 'Wait up to 2ε' } },
        { id: 'e3', from: 'n3', to: 'n4', label: { tr: 'Kilidi aç', en: 'Release locks' } },
      ],
      steps: [
        {
          label: { tr: '1. Belirsizlik Penceresi Okuma', en: '1. Read Uncertainty Interval' },
          description: {
            tr: 'Koordinatör düğüm tek bir sayı yerine gerçek zamanı içeren `[earliest, latest]` aralığını okur.',
            en: 'Coordinator queries TrueTime for the bounded `[earliest, latest]` physical interval.',
          },
          activeNodeIds: ['n1'],
        },
        {
          label: { tr: '2. Güvenli Damga & Commit Wait', en: '2. Timestamp & Commit Wait' },
          description: {
            tr: 'Zaman damgası aralığın üst sınırı (`latest`) seçilir ve `earliest > Ts` olana dek kilitler tutulur.',
            en: 'Commit timestamp takes `latest`, holding locks until `earliest` guarantees physical time passed `Ts`.',
          },
          activeNodeIds: ['n2', 'n3'],
          activeEdgeIds: ['e1', 'e2'],
        },
        {
          label: { tr: '3. Küresel Kronolojik Garanti', en: '3. Strict Chronological Order' },
          description: {
            tr: 'Yanıt döndükten sonra başlayan her işlem mutlaka daha büyük zaman damgası alır.',
            en: 'Any subsequent transaction worldwide is guaranteed to receive a strictly higher timestamp.',
          },
          activeNodeIds: ['n4'],
          activeEdgeIds: ['e3'],
        },
      ],
    },
  },
  {
    id: 'speculative-decoding-moe',
    parentId: 'lora-quantization',
    pillarId: 'ai-security',
    depth: 5,
    title: {
      tr: 'Spekülatif Çözümleme (Speculative Decoding) & Mixture-of-Experts (MoE)',
      en: 'Speculative Decoding & Mixture-of-Experts (MoE) Sparse Routing',
    },
    shortSummary: {
      tr: 'Dev dil modellerini kalite kaybı olmadan 2–3× hızlandıran taslak-doğrulama tekniği ve her token’da parametrelerin yalnızca küçük bir kısmını çalıştıran MoE mimarisi.',
      en: 'Lossless LLM acceleration via draft-and-verify Speculative Decoding and sparse Mixture-of-Experts routing that scales model capacity without proportional compute.',
    },
    tags: ['speculative decoding', 'moe', 'mixture of experts', 'sparse routing', 'llm inference', 'kv cache', 'throughput'],
    intuition: {
      explanation: {
        tr: 'Büyük bir dil modeli cevap üretirken kelimeleri (token’ları) tek tek üretir ve **her tek kelime için** modelin tüm milyarlarca ağırlığını GPU belleğinden çekirdeklere taşımak zorunda kalır. Bu süreçte GPU’nun işlem gücü çoğunlukla boş bekler çünkü asıl darboğaz hesaplama değil bellek bant genişliğidir; üstelik cümledeki `the`, `için` veya parantez kapatma gibi bariz kelimeler için bile aynı devasa motor çalışır.\n\n**Spekülatif Çözümleme (Speculative Decoding)** bu israfı bir editör-stajyer ikilisi gibi çözer. Çok küçük ve hızlı bir taslak model (stajyer) sıradaki 4–5 kelimeyi anında tahmin eder; ardından büyük ana model (baş editör) bu 5 kelimeyi tek bir paralel geçişte kontrol eder. Editör aynı fikirdeyse 5 kelime birden tek seferde onaylanır ve çıktı dağılımı büyük modelle **matematiksel olarak birebir aynı** kalır.\n\n**Mixture-of-Experts (MoE)** ise modelin kendi iç mimarisini akıllandırır: tek bir dev beyin yerine onlarca uzman alt ağ kurulur ve her kelime için bir yönlendirici yalnızca en ilgili 2 uzmanı devreye sokar. Böylece toplam bilgi kapasitesi devasa kalırken token başına maliyet düşük tutulur.',
        en: 'Autoregressive LLMs generate text one token at a time, streaming billions of weights from GPU memory for every single word. Because decoding spends most of its time waiting on memory bandwidth rather than doing math, GPU compute cores sit largely idle—even when predicting trivial tokens like closing brackets or common prepositions.\n\n**Speculative Decoding** breaks this serial bottleneck using a tiny draft model alongside the full target model. The fast draft model rapidly guesses the next `K` tokens, and the large target model verifies all `K` candidates simultaneously in **one single parallel forward pass**. Whenever the draft guesses match, multiple tokens commit at once—delivering 2–3× speedups while preserving the **exact mathematical output distribution** of the target model.\n\n**Mixture-of-Experts (MoE)** tackles compute from the architecture side: instead of activating every parameter for every word, an MoE layer splits into specialized sub-networks and uses a learned router to wake up only the top-`k` experts per token, scaling knowledge capacity far beyond active FLOP cost.',
      },
      analogy: {
        title: {
          tr: 'Hızlı Taslak Çıkan Stajyer & Konsültasyon Yapan Uzman Doktorlar',
          en: 'A Fast Apprentice Drafter & Specialist Consulting Doctors',
        },
        story: {
          tr: 'Baş editör (dev model) her kelimeyi kendi yazmak yerine stajyerin (taslak model) yazdığı beş kelimelik cümleye tek bakışta onay verir (Speculative Decoding). Karmaşık vakalarda ise hastanedeki 16 doktordan yalnızca ilgili 2 uzman muayeneye girer (MoE).',
          en: 'Instead of typing word by word, a senior editor reviews five words drafted by an assistant in one glance (`Speculative Decoding`). Meanwhile, out of 16 hospital specialists, triage routes each patient to just the 2 relevant doctors (`MoE`).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Otoregresif LLM çıkarımı (**decode fazı**) **Memory-Bandwidth Bound** bir işlemdir: `batch_size = 1` iken 1 token işlemek ile 5 aday token’ı tek matris çarpımında doğrulamak GPU’nun HBM bellek okuma süresini neredeyse hiç artırmaz, çünkü ağırlıklar HBM’den SRAM’e zaten bir kez çekilir. **Speculative Decoding** (Leviathan et al.) bu donanım gerçeğinden yararlanır: küçük taslak model `M_q` ardışık `γ` adet aday token üretir, ardından büyük model `M_p` tek geçişte tüm `γ + 1` konumu paralel skorlar. Her konumda `M_p(x) / M_q(x)` olasılık oranına göre **Rejection Sampling** uygulanır; taslak token reddedildiği ilk noktada kalan adaylar atılır, düzeltilmiş dağılımdan doğru token örneklenir ve **KV Cache** imleci geri sarılır. Bu sayede çıktı dağılımı sıfır sapmayla `M_p` ile özdeş kalır; aynı fikir **Medusa** veya **EAGLE** yöntemlerinde ayrı bir taslak model yerine ana modelin üst katmanlarına hafif tahmin başlıkları eklenerek uygulanır.\n\n**Mixture-of-Experts (MoE)** katmanları ise Transformer içindeki yoğun Feed-Forward Network (**FFN**) bloklarını `N` adet paralel uzman (`E_1 ... E_N`) ile değiştirir. Her token gizli vektörü `x` için bir **Gating Router** (`Softmax(W_g × x)`) skor üretir ve yalnızca **Top-k** uzman (örneğin Mixtral-8x7B’de `8` uzmandan `2`’si, DeepSeek-V3’te paylaşılan uzman + yönlendirilmiş uzmanlar) aktive edilir (**Sparse Routing**).\n\nMoE eğitiminde kritik tehlike **Routing Collapse** durumudur: yönlendirici sürekli aynı 1–2 uzmana yüksek ağırlık verirse diğer uzmanlar hiç eğitilmez. Bunu önlemek için kayıp fonksiyonuna **Auxiliary Load-Balancing Loss** (veya DeepSeek’te olduğu gibi gradyansız dinamik bias ayarlaması) eklenir. Çıkarım kümesinde ise tüm uzmanların ağırlıkları VRAM’de tutulmak zorunda olduğundan **Expert Parallelism (EP)** ile uzmanlar GPU’lara dağıtılır ve `All-to-All` ağ iletişimi gecikmeyi belirler.',
        en: 'Autoregressive LLM **decoding** is heavily **Memory-Bandwidth Bound**: at low batch sizes, loading 70B weights from GPU HBM just to emit 1 token takes nearly the same wall-clock time as verifying 5 candidate tokens in one fused pass. **Speculative Decoding** exploits this asymmetry: a fast draft model `M_q` (or lightweight Medusa/EAGLE prediction heads attached to the target model) autoregressively proposes `γ` draft tokens. The target model `M_p` evaluates all `γ + 1` positions in a single parallel forward pass. Using modified **Rejection Sampling** on the ratio `M_p(x) / M_q(x)`, accepted prefixes commit together; at the first rejection, residual tokens are discarded, one corrected token is sampled from the adjusted distribution, and the **KV Cache** rolls back—preserving `M_p`’s exact mathematical distribution.\n\n**Mixture-of-Experts (MoE)** layers scale parameter count without proportional compute by replacing each dense Transformer **FFN** with `N` independent experts (`E_1 ... E_N`). A learned **Gating Router** computes `Softmax(W_g × x)` per token and activates only the **Top-k** experts (e.g., 2 of 8 in Mixtral, or fine-grained routed plus always-on shared experts in DeepSeek).\n\nMoE training must guard against **Routing Collapse**, where the router funnels every token into a couple of favored experts and starves the rest. Systems inject an **Auxiliary Load-Balancing Loss** (or auxiliary-loss-free dynamic bias tuning) to equalize token traffic. At inference time, every expert still occupies total VRAM even though only `Top-k` run per token, requiring multi-GPU **Expert Parallelism (EP)** where cross-GPU `All-to-All` dispatch latency becomes the primary bottleneck.',
      },
      complexityOrMetrics: {
        tr: 'Speculative Decoding hızlanması: tipik `1.8× – 3.0×` (kod/JSON üretiminde en yüksek) | MoE örneği: 47B toplam parametreye karşın token başına yalnızca `~13B` aktif parametre',
        en: 'Speculative Decoding speedup: `1.8× – 3.0×` lossless (highest on code/structured text) | MoE ratio: e.g. `47B` total vs `~13B` active params/token',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kod tamamlama, JSON çıktısı veya özetleme gibi öngörülebilir düşük gecikmeli API çıkarımlarında Speculative Decoding; devasa bilgi kapasitesi gerekirken token başına düşük FLOP bütçesi tutturmak için MoE kullan.',
          en: 'Enable Speculative Decoding for latency-sensitive interactive coding/chat APIs, and adopt MoE when scaling knowledge capacity beyond dense FLOP budgets.',
        },
        avoidWhen: {
          tr: 'Çıkarım sunucusu yüksek batch boyutlarıyla zaten **Compute-Bound** hale geldiyse Speculative Decoding ekstra doğrulama FLOP’larıyla yavaşlatabilir; tek küçük GPU’da ise MoE’nin tüm uzman ağırlıkları VRAM’e sığmaz.',
          en: 'Avoid Speculative Decoding at very high serving batch sizes that are already compute-bound, and avoid giant MoE models on single low-VRAM GPUs since all experts must stay resident in memory.',
        },
      },
      tradeoffs: {
        tr: 'Speculative Decoding çıktı kalitesinden hiç ödün vermeden gecikmeyi düşürür ancak taslak model + yüksek batch’te hesap yükü getirir; MoE hızlı çıkarım verir ama yüksek toplam VRAM ve dağıtık `All-to-All` iletişim maliyeti ister.',
        en: 'Speculative Decoding cuts latency losslessly at the cost of extra draft/verify compute under heavy load; MoE cuts active FLOPs per token while demanding large total VRAM and `All-to-All` GPU communication.',
      },
      pitfall: {
        tr: 'Taslak model ile ana modelin tokenizer veya alan uyumu kötüyse kabul oranı (`acceptance rate`) düşer ve spekülasyon net hız kaybına döner; MoE’de ise kötü yük dengeleme bazı GPU’ları boş bırakıp gecikmeyi şişirir.',
        en: 'Pairing a mismatched draft model drops token acceptance rate so speculation slows inference down, while unbalanced MoE routing creates straggler GPUs.',
      },
    },
    examples: [
      {
        name: 'vLLM / SGLang (EAGLE & Speculative Decoding)',
        category: 'LLM Serving',
        usage: {
          tr: 'Taslak başlıkları ve dinamik kabul kontrolüyle kod asistanı yanıt sürelerini 2.5 katın üzerinde hızlandırır.',
          en: 'Integrates EAGLE/draft-model speculation into continuous batching for 2×+ faster token streaming.',
        },
        alternatives: [
          {
            name: 'Prompt Lookup / N-gram Speculation',
            note: {
              tr: 'Taslak model bile çalıştırmadan doğrudan bağlamdaki (RAG/kod) tekrar eden kalıplardan aday token çeker.',
              en: 'Extracts draft spans directly from prompt/context n-grams with zero extra model VRAM.',
            },
          },
        ],
      },
      {
        name: 'DeepSeek-V3 / Mixtral 8x7B',
        category: 'Sparse MoE Models',
        usage: {
          tr: 'Yüz milyarlarca parametrelik bilgiyi ince taneli (fine-grained) MoE yönlendirmesiyle çok daha küçük yoğun modellerin hızında çalıştırır.',
          en: 'Delivers frontier reasoning by activating only a tiny subset of fine-grained experts per token.',
        },
      },
    ],
    prerequisites: ['lora-quantization', 'attention-kvcache'],
    crossLinks: [
      {
        targetId: 'gpu-parallelism',
        relation: {
          tr: 'Spekülatif doğrulama ve MoE uzman dağılımı GPU bellek bant genişliği ve Tensor/Expert paralelliğinden beslenir',
          en: 'Speculative verification and MoE Expert Parallelism directly exploit GPU HBM bandwidth and tensor/all-to-all primitives',
        },
      },
      {
        targetId: 'cuda-warps',
        relation: {
          tr: 'MoE katmanlarında aktif uzmanların gruplanmış GEMM çekirdekleriyle verimli yürütülmesi warp doluluğuna bağlıdır',
          en: 'Grouped GEMM kernels for sparse MoE experts depend on keeping GPU warps saturated without divergence',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Speculative Decoding bellek-bant-genişliği darboğazını paralel doğrulamayla aşar ve büyük modelin dağılımını %100 korur.',
        en: 'Speculative Decoding converts memory-bound serial decoding into parallel verification with zero quality loss.',
      },
      {
        tr: 'MoE yalnızca token başına aktif FLOP’u azaltır; tüm uzman ağırlıkları yine de VRAM’de tutulmalıdır.',
        en: 'MoE reduces active FLOPs per token, yet still requires holding all experts across cluster VRAM.',
      },
    ],
    codeSnippet: {
      language: 'python',
      title: {
        tr: 'Kavramsal Top-K MoE Yönlendirici (Router) Katmanı',
        en: 'Conceptual Top-K MoE Sparse Router',
      },
      code: `def moe_forward(x, router, experts, top_k=2):
    # x: [tokens, d_model]
    probs = softmax(router(x), dim=-1)
    weights, indices = topk(probs, k=top_k, dim=-1)
    weights = weights / weights.sum(dim=-1, keepdim=True)

    out = zeros_like(x)
    for rank in range(top_k):
        for exp_id, expert in enumerate(experts):
            mask = (indices[:, rank] == exp_id)
            if mask.any():
                out[mask] += weights[mask, rank:rank+1] * expert(x[mask])
    return out`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'draft', label: { tr: 'Taslak Model (γ Token)', en: 'Draft Model (γ Tokens)' } },
        { id: 'router', label: { tr: 'MoE Top-k Yönlendirici', en: 'MoE Top-k Router' } },
        { id: 'verify', label: { tr: 'Ana Model Paralel Doğrulama', en: 'Target Parallel Verify' } },
        { id: 'accept', label: { tr: 'Rejection Sample & KV Rollback', en: 'Rejection Sample & KV Commit' } },
      ],
      edges: [
        { id: 'e1', from: 'draft', to: 'router', label: { tr: 'γ aday', en: 'γ candidates' } },
        { id: 'e2', from: 'router', to: 'verify', label: { tr: 'Aktif uzmanlar', en: 'Active experts' } },
        { id: 'e3', from: 'verify', to: 'accept', label: { tr: 'Tek geçiş', en: 'Single pass' } },
      ],
      steps: [
        {
          label: { tr: '1. Hızlı Taslak Önerisi', en: '1. Fast Draft Proposal' },
          description: {
            tr: 'Küçük taslak model sonraki `γ` token’ı düşük maliyetle art arda önerir.',
            en: 'The lightweight draft model rapidly proposes `γ` candidate tokens.',
          },
          activeNodeIds: ['draft'],
        },
        {
          label: { tr: '2. Seyrek MoE Doğrulama', en: '2. Sparse MoE Parallel Verify' },
          description: {
            tr: 'Ana model her aday token için yalnızca Top-k uzmanı çalıştırarak tüm diziyi tek geçişte skorlar.',
            en: 'Target model routes tokens to Top-k experts and scores all `γ + 1` positions in one pass.',
          },
          activeNodeIds: ['router', 'verify'],
          activeEdgeIds: ['e1', 'e2'],
        },
        {
          label: { tr: '3. Kayıpsız Onay / Geri Sarma', en: '3. Lossless Accept & Rollback' },
          description: {
            tr: 'Onaylanan token’lar topluca eklenir; ilk reddedilen noktada düzeltilmiş token seçilip KV Cache geri sarılır.',
            en: 'Matching prefixes commit together; on mismatch, a corrected token is sampled and KV cache trims.',
          },
          activeNodeIds: ['accept'],
          activeEdgeIds: ['e3'],
        },
      ],
    },
  },
  {
    id: 'graphrag-agent-evals',
    parentId: 'hnsw-hybrid-rerank',
    pillarId: 'ai-security',
    depth: 5,
    title: {
      tr: 'GraphRAG Bilgi Grafları & Groundedness / Araç Kullanım Değerlendirmeleri',
      en: 'GraphRAG Knowledge Graphs & Groundedness / Tool-Use Evals',
    },
    shortSummary: {
      tr: 'Düz vektör parçalarının yetmediği çok adımlı ilişkisel soruları Bilgi Graflarıyla çözme ve üretimde ajan halüsinasyonlarını ölçen otomatik Eval boru hatları.',
      en: 'Traversing Knowledge Graphs when flat chunk retrieval fails multi-hop reasoning, paired with automated Groundedness and Tool-Use Evals in production.',
    },
    tags: ['graphrag', 'knowledge graph', 'multi-hop', 'llm evals', 'groundedness', 'hallucination', 'tool use'],
    intuition: {
      explanation: {
        tr: 'Standart vektör arama (**RAG**), belgeleri küçük paragraflara bölüp soruya en yakın 5 parçayı bularak çok iyi iş çıkarır; ancak "Bu projede gecikmeye yol açan tüm alt yüklenicilerin ortak tedarikçisi kimdir?" veya "Tüm yıl boyunca en sık tekrarlanan şikayet temaları nelerdir?" gibi **küresel ve çok adımlı** sorularda çuvallar. Çünkü yanıt tek bir paragrafta değil, farklı belgeler arasına dağılmış ilişkiler zincirinde gizlidir.\n\n**GraphRAG**, belgelerden yalnızca vektör üretmekle kalmaz; metindeki kişi, sistem, ürün ve olay varlıklarını çıkarıp aralarındaki bağlantıları bir **Bilgi Grafı (Knowledge Graph)** olarak örer ve ilgili düğüm kümelerinin özetlerini hazırlar. Böylece arama sırasında yalnızca benzer kelimeler değil, graf üzerindeki komşuluk yolları da takip edilerek dağınık gerçekler tek bir bağlamda birleştirilir.\n\nBöylesi bir yapay zeka ajanını canlıya aldığında ise klasik yazılım testleri (`assert x == 42`) artık yetmez. Ajanın cevabı gerçekten getirilen belgelere mi dayanıyor (**Groundedness**), doğru aracı doğru parametreyle mi çağırdı (**Tool-Use Eval**) ve soruyu yanıtladı mı sorularını ölçen otomatik **Eval** mekanizmaları olmadan sistemin sessizce uydurma (halüsinasyon) ürettiğini asla fark edemezsin.',
        en: 'Standard vector **RAG** splits documents into chunks and retrieves the top-5 closest snippets, which works well for localized lookups. Yet it stumbles on **multi-hop** or **corpus-wide** questions such as "Which common supplier sits behind every delayed subsystem in Q3?" or "What overarching themes connect all customer complaints?"—because the answer spans dozens of disconnected paragraphs rather than living inside one chunk.\n\n**GraphRAG** extracts structured **entities and relationships** from unstructured text into a **Knowledge Graph**, clustering tightly connected nodes into hierarchical community summaries. During retrieval, the engine combines vector entry points with graph traversal, synthesizing scattered facts across documents into one coherent context.\n\nOnce retrieval and autonomous tool calls hit production, traditional unit assertions (`assert x == 42`) break down. Without continuous **Evals** measuring **Groundedness** (is every claim backed by retrieved context?), **Retrieval Recall**, and **Tool-Use Correctness**, prompt edits or model upgrades silently introduce hallucinations and broken API calls.',
      },
      analogy: {
        title: {
          tr: 'Dizin Fişleri vs İplerle Bağlı Dedektif Mantar Panosu',
          en: 'Loose Index Cards vs a String-Connected Detective Corkboard',
        },
        story: {
          tr: 'Düz vektör arama, klasörden konuya benzeyen beş ayrı not kağıdı çekmektir. GraphRAG ise tüm şüphelileri, şirketleri ve tarihleri kırmızı iplerle birbirine bağlayan dedektif panosudur; bir noktadan girip üç adım ötedeki gizli ortağı görürsün. Eval ise jüri önüne çıkmadan önce her iddianın altında gerçek delil fişi olup olmadığını denetleyen savcıdır.',
          en: 'Flat vector RAG pulls five isolated index cards that look similar. GraphRAG is the detective’s corkboard tying suspects, shell companies, and dates together with red string so you can trace three hops to the hidden link—while Evals act as the auditor verifying every claim points to real evidence.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**GraphRAG** dizinleme boru hattı iki katmanlı çalışır: ilk aşamada bir LLM veya adlandırılmış varlık çıkarıcı (**NER + Relation Extraction**) her belge parçasından `(Varlık_1, İlişki, Varlık_2)` üçlülerini çıkarıp aynı varlıkları (**Entity Resolution**) tek düğümde birleştirir. İkinci aşamada **Leiden** gibi hiyerarşik topluluk algılama algoritmaları grafı yoğun alt kümelere böler ve her topluluk için önceden özetler üretir. Sorgu anında yerel sorular (**Local Search**) vektörle giriş düğümlerini bulup **k-hop** komşulukları ve kenar açıklamalarını bağlama çeker; küresel özetleme soruları (**Global Search**) ise topluluk özetleri üzerinde **Map-Reduce** çalıştırarak tüm veri kümesini tek sorguda tarayabilir.\n\nAncak graf inşası yüksek token maliyeti ve ontoloji kayması riski taşır; bu yüzden üretim sistemleri çoğu zaman düz **Hybrid RAG (BM25 + HNSW + Reranker)** ile başlayıp yalnızca karmaşık çoklu-atlama (multi-hop) sorguları graf katmanına yönlendirir.\n\nKalite güvencesi katmanında **RAG & Agent Eval** üç ekseni otomatik olarak puanlar: **Retrieval Metrics** (`Context Precision / Recall@k`), **Groundedness / Faithfulness** (üretilen her cümlenin bağlam içindeki atomik gerçeklerce desteklenip desteklenmediğini denetleyen **LLM-as-a-Judge** veya NLI doğrulayıcısı) ve **Tool-Use Trajectory Evals** (ajanın doğru araç dizisini geçerli JSON şeması ve doğru argümanlarla çağırıp çağırmadığı). Sürüm öncesi altın veri setleri (**Golden Datasets**) üzerinde bu metriklerin eşik altına düşmesini engelleyen CI kapıları kurulmadan yapılan her prompt değişikliği kör uçuştur.',
        en: 'A **GraphRAG** indexing pipeline adds two structural stages atop chunking. First, an LLM or specialized extractor pulls `(Subject, Predicate, Object)` triples from chunks and runs **Entity Resolution** to merge aliases (`AWS` and `Amazon Web Services`) into canonical nodes. Next, community detection algorithms such as **Leiden** cluster the graph hierarchically and pre-summarize each community. At query time, **Local Search** enters via vector similarity and expands **k-hop** graph neighborhoods to gather connected facts, while **Global Search** runs a **Map-Reduce** pass across community summaries to answer dataset-wide synthesis questions.\n\nBecause LLM-driven graph extraction consumes significant indexing tokens and suffers schema drift if poorly constrained, mature architectures keep **Hybrid Vector+BM25+Rerank** for simple queries and route multi-hop relational queries to the graph.\n\nTo prevent silent regressions, **Agent Evals** automate three pillars in CI and sampling: **Retrieval Quality** (`Context Recall` and `Precision@k`), **Groundedness / Faithfulness** (using an **LLM-as-a-Judge** or NLI model to decompose answers into atomic claims and verify each against retrieved evidence), and **Tool-Use Evals** (scoring schema validity, argument accuracy, and step efficiency along agent execution trajectories). Gating prompt and model changes behind curated **Golden Datasets** turns subjective vibe-checking into measurable engineering.',
      },
      complexityOrMetrics: {
        tr: 'Graf traversal: `O(k-hop × avg_degree)` (yüksek dereceli düğümlerde fanout sınırı şart) | Eval üçgeni: `Recall@k`, `Faithfulness (0–1)`, `Tool Accuracy`',
        en: 'Graph traversal: `O(k-hop × avg_degree)` (cap super-node fanout) | Core eval triad: `Recall@k`, `Faithfulness`, `Tool Accuracy`',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok belgeli nedensellik/ilişki zincirleri (hukuk, biyomedikal, siber tehdit istihbaratı, kurumsal mimari dokümanları) için GraphRAG; her canlı LLM/ajan uygulamasında ise sürüm kapısı olarak otomatik Groundedness + Tool-Use Eval kullan.',
          en: 'Use GraphRAG for multi-hop investigative domains (legal discovery, threat intel, enterprise architecture), and enforce automated Groundedness + Tool-Use Evals on every production LLM system.',
        },
        avoidWhen: {
          tr: 'Basit SSS veya tek dökümandan yanıtlanan arama işlerinde GraphRAG’ın ağır indeksleme faturasını ödeme; ayrıca Eval yargıcı (LLM-Judge) ile üretim modelini aynı önyargılı istemle kalibre etmeden körü körüne güvenme.',
          en: 'Avoid heavy GraphRAG extraction when single-chunk FAQ retrieval suffices, and never trust an uncalibrated LLM-as-a-Judge without spot-checking against human labels.',
        },
      },
      tradeoffs: {
        tr: 'GraphRAG çok adımlı ve küresel sorularda düz RAG’ı açık ara geçer; ancak indeksleme maliyeti, varlık birleştirme (entity resolution) karmaşıklığı ve grafik güncelleme zorluğu getirir.',
        en: 'GraphRAG dramatically improves multi-hop and corpus-wide reasoning, trading higher indexing token cost, entity-resolution complexity, and harder incremental updates.',
      },
      pitfall: {
        tr: 'Graf içinde `Şirket` veya `Kullanıcı` gibi binlerce kenara sahip **Supernode (süper düğüm)** varlıklarını sınırlamadan `2-hop` gezmek bağlam penceresini çöple doldurur; Eval tarafında ise aynı veri setini aşırı ezberletmek (**eval overfitting**) gerçek kullanıcı hatalarını gizler.',
        en: 'Traversing unconstrained `2-hop` paths through high-degree **supernodes** floods the prompt with noise, while overfitting prompts to static eval sets masks real-world failure modes.',
      },
    },
    examples: [
      {
        name: 'Microsoft GraphRAG & Neo4j Vector-Graph Hybrid',
        category: 'Graph Retrieval',
        usage: {
          tr: 'Leiden topluluk özetleri ve Cypher graf sorgularını vektör aramayla birleştirerek kurumsal bilgi keşfi sağlar.',
          en: 'Combines Leiden community summaries and Cypher graph queries with vector entry points.',
        },
        alternatives: [
          {
            name: 'Hybrid BM25 + HNSW + Cross-Encoder Rerank',
            note: {
              tr: 'Düşük indeksleme maliyetiyle tekil belge aramalarında çok daha hızlı ve basittir.',
              en: 'Simpler and far cheaper to index when queries rarely span multiple relational hops.',
            },
          },
        ],
      },
      {
        name: 'RAGAS / DeepEval / LangSmith Evals',
        category: 'LLM & Agent Evaluation',
        usage: {
          tr: 'Her PR öncesinde sadakat (faithfulness), bağlam hatırlama ve araç çağırma doğruluğunu otomatik test eder.',
          en: 'Automates faithfulness, context recall, and tool-trajectory grading as CI quality gates.',
        },
      },
    ],
    prerequisites: ['hnsw-hybrid-rerank', 'rag-agents', 'graph-theory'],
    crossLinks: [
      {
        targetId: 'bfs-dfs',
        relation: {
          tr: 'GraphRAG yerel sorgularda k-hop komşuluk genişletmesi için BFS tabanlı graf gezinme kullanır',
          en: 'GraphRAG local retrieval relies on bounded BFS-style k-hop neighborhood expansion',
        },
      },
      {
        targetId: 'cicd-deployment',
        relation: {
          tr: 'Golden Dataset üzerindeki Groundedness ve Tool-Use Eval’ler LLM uygulamalarının CI/CD test kapısıdır',
          en: 'Automated Groundedness and Tool-Use Evals serve as the CI/CD regression gate for LLM releases',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'Düz RAG tek parça benzerliğinde iyidir; GraphRAG ise çok adımlı ilişkilerde ve tüm veri özetlemede parlar.',
        en: 'Flat RAG excels at single-chunk lookups; GraphRAG unlocks multi-hop reasoning and global synthesis.',
      },
      {
        tr: 'Üretim ajanları `Retrieval Recall`, `Groundedness` ve `Tool-Use Trajectory` üçlüsüyle ölçülen sürekli Eval ister.',
        en: 'Production agents require continuous Evals across Retrieval Recall, Groundedness, and Tool-Use Trajectories.',
      },
    ],
    codeSnippet: {
      language: 'python',
      title: {
        tr: 'Atomik İddia Bazlı Groundedness Eval Döngüsü',
        en: 'Atomic-Claim Groundedness Eval Pipeline',
      },
      code: `def evaluate_groundedness(answer: str, retrieved_docs: list[str], judge) -> float:
    claims = judge.extract_atomic_claims(answer)
    if not claims:
        return 1.0
    supported = sum(
        1 for c in claims if judge.is_entailed(claim=c, context=retrieved_docs)
    )
    return supported / len(claims)`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Düz Vektör RAG', en: 'Flat Vector RAG' },
      rightTitle: { tr: 'GraphRAG (Bilgi Grafı)', en: 'GraphRAG (Knowledge Graph)' },
      rows: [
        {
          aspect: { tr: 'Veri Birimi', en: 'Index Unit' },
          left: { tr: 'Bağımsız metin parçaları (chunk + embedding)', en: 'Isolated text chunks + embeddings' },
          right: { tr: 'Varlık düğümleri, ilişki kenarları ve topluluk özetleri', en: 'Entity nodes, relation edges, and community summaries' },
        },
        {
          aspect: { tr: 'Çok Adımlı Sorgu (Multi-Hop)', en: 'Multi-Hop Reasoning' },
          left: { tr: 'Zayıf; ara bağlantı farklı dokümandaysa kaçar', en: 'Weak when bridging facts live in separate docs' },
          right: { tr: 'Güçlü; k-hop kenar takibiyle zinciri birleştirir', en: 'Strong; traverses k-hop edges to connect facts' },
        },
        {
          aspect: { tr: 'İndeksleme Maliyeti', en: 'Indexing Cost' },
          left: { tr: 'Çok ucuz ve hızlı (yalnızca embedding)', en: 'Cheap and fast (embedding model only)' },
          right: { tr: 'Yüksek (LLM varlık/ilişki çıkarımı + topluluk özeti)', en: 'Higher (LLM triple extraction + summarization)' },
        },
      ],
    },
  },
  {
    id: 'zero-trust-mtls-spiffe',
    parentId: 'post-quantum-ecc',
    pillarId: 'ai-security',
    depth: 5,
    title: {
      tr: 'Zero-Trust Servis Kimliği (mTLS & SPIFFE / SPIRE İş Yükü Doğrulama)',
      en: 'Zero-Trust Service Identity (mTLS & SPIFFE / SPIRE Attestation)',
    },
    shortSummary: {
      tr: 'IP adreslerine veya uzun ömürlü API anahtarlarına güvenmek yerine her mikroservise kısa ömürlü kriptografik kimlik ve çift yönlü mTLS veren sıfır güven mimarisi.',
      en: 'Replacing fragile IP allowlists and static API secrets with kernel-attested short-lived SPIFFE identities and mutual TLS across microservices.',
    },
    tags: ['zero-trust', 'mtls', 'spiffe', 'spire', 'svid', 'workload identity', 'service mesh'],
    intuition: {
      explanation: {
        tr: 'Eski veri merkezlerinde güvenlik duvarı ("kale ve hendek") mantığı hakimdi: dış kapıdan geçebilen herkes iç ağda güvenilir sayılırdı ve servisler birbirini yalnızca IP adresine veya paylaşılan sabit bir API şifresine bakarak tanırdı. Modern Kubernetes ve bulut kümelerinde ise pod’ların IP adresleri dakikalar içinde değişir; üstelik saldırgan tek bir yan servisi ele geçirdiğinde iç ağda serbestçe yanal hareket (**lateral movement**) yapabilir.\n\n**Sıfır Güven (Zero-Trust)** yaklaşımı iç ağa körü körüne güvenmeyi reddeder: her çağrıda hem istemci hem sunucu kimliğini kanıtlamak ve trafiği şifrelemek zorundadır. **mTLS (Karşılıklı TLS)**, yalnızca sunucunun değil arayan servisin de geçerli bir sertifika sunmasını sağlayarak bunu uygular.\n\nAncak binlerce geçici konteynere elle sertifika dağıtmak veya `.env` dosyalarına sabit sırlar koymak yönetilemez bir yüktür. **SPIFFE / SPIRE**, her servisi çalıştıran işletim sistemi çekirdeğini ve konteyner kimliğini yerinde inceleyerek (**attestation**) ona yalnızca saatler içinde geçerliliğini yitiren, otomatik yenilenen bir dijital pasaport (`spiffe://...`) verir ve çalınabilir sabit şifreleri tamamen ortadan kaldırır.',
        en: 'Legacy datacenters relied on a castle-and-moat security perimeter: once inside the corporate network, microservices trusted one another based on static IP addresses or long-lived shared API keys. In modern cloud and Kubernetes clusters, container IPs recycle constantly, and a single compromised microservice can move laterally across the entire internal network unchecked.\n\n**Zero-Trust** eliminates implicit network trust—every service-to-service call must authenticate both parties and encrypt traffic in transit. **Mutual TLS (mTLS)** enforces this at the transport layer by requiring not only the server, but also the calling client, to present a verified cryptographic certificate.\n\nManaging thousands of ephemeral certificates or rotating static secrets by hand does not scale. **SPIFFE** and its runtime **SPIRE** solve the bootstrapping problem automatically: they inspect kernel and orchestrator metadata (**workload attestation**) to verify a running process, then issue a short-lived cryptographic passport (`spiffe://domain/service`) that rotates seamlessly every few hours with zero hardcoded secrets.',
      },
      analogy: {
        title: {
          tr: 'Otomatik Yenilenen Biyometrik Şirket Yaka Kartı',
          en: 'An Auto-Expiring Badge Issued Only After Inspecting Your Desk',
        },
        story: {
          tr: 'Sabit API anahtarı, fotokopisi çekilebilen metal bir kapı anahtarı gibidir. SPIFFE/SPIRE ise binadaki güvenlik şefinin (SPIRE Agent) çalışanın hangi odada hangi görevi yaptığını bizzat görüp her saat başı kendini yenileyen şifreli bir geçici yaka kartı (`SVID`) basmasına benzer.',
          en: 'A static API key is a metal key anyone can duplicate. SPIFFE/SPIRE acts like a security officer inspecting the exact room and process running on the machine (`attestation`) before printing a cryptographic badge (`SVID`) that auto-expires within hours.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**SPIFFE (Secure Production Identity Framework for Everyone)**, buluttan ve IP adresinden bağımsız taşınabilir bir servis kimliği standardıdır; her iş yüküne `spiffe://trust-domain/workload-path` biçiminde bir **SPIFFE ID** tanımlar. Bu kimlik, **SVID (SPIFFE Verifiable Identity Document)** adı verilen kısa ömürlü bir X.509 sertifikasının (veya JWT’nin) `SAN (Subject Alternative Name)` URI alanına gömülür. Bu sayede `payments` servisinin kimliği artık `10.42.0.19` gibi uçucu bir IP değil, kriptografik olarak imzalı kimlik bilgisidir.\n\nBu mimarinin "tavuk-yumurta" başlangıç problemini (**Secret Zero**) çözen motor **SPIRE**’dır. İlk adımda **Node Attestation** gerçekleşir: düğüm üzerindeki **SPIRE Agent**, bulut sağlayıcının donanım imzalı kimlik belgesiyle (AWS Instance Identity Document, GCP OIDC veya TPM 2.0) **SPIRE Server**’a kendi makinesini kanıtlar. İkinci adımda **Workload Attestation** devreye girer: bir uygulama yerel Unix soketi üzerinden `Workload API`’ye başvurduğunda SPIRE Agent Linux çekirdeğinden (`SO_PEERCRED`) çağrıyı yapan sürecin `UID`, `cgroup` yolu, Kubernetes ServiceAccount ve konteyner imaj özetini sorgular. Kurallar eşleşirse Agent o iş yüküne yalnızca bellekte tutulan, tipik olarak **1–4 saat** ömürlü bir X.509 SVID verir ve süresi dolmadan arka planda sessizce döndürür.\n\nServisler konuşurken (**mTLS**), Envoy veya Go/Rust TLS yığını çift yönlü el sıkışmada sertifikaları değiş tokuş eder; her iki taraf `Trust Bundle` ile imzayı doğrular ve **yetkilendirme** (örneğin yalnızca `spiffe://prod/checkout` kimliğinin `/charge` ucunu çağırabilmesi) doğrudan SPIFFE ID üzerinden uygulanır. Eski kriptografik el sıkışmaların kuantum tehditlerine karşı güncellenmesi gerektiğinde ise tek bir merkezi rotasyon politikasıyla X.509/TLS profilleri hibrit **ML-KEM** veya yeni eğri sertifikalarına kesintisiz geçirilebilir.',
        en: '**SPIFFE (Secure Production Identity Framework for Everyone)** defines a cloud-agnostic workload identity URI—`spiffe://trust-domain/path`—decoupled from volatile IP addresses. That identity is embedded inside the `SAN (Subject Alternative Name)` URI field of a short-lived X.509 certificate (or JWT) called an **SVID (SPIFFE Verifiable Identity Document)**, ensuring `checkout` proves who it is regardless of which node or cluster hosts it.\n\n**SPIRE** implements SPIFFE while solving the **Secret Zero** bootstrapping dilemma without static passwords on disk. First, **Node Attestation** verifies the host machine: the local **SPIRE Agent** proves its identity to the **SPIRE Server** using hardware- or cloud-signed proofs such as AWS Instance Identity Documents, GCP metadata tokens, or **TPM 2.0** quotes. Second, **Workload Attestation** verifies the calling process: when a service dials the Agent’s local Unix domain socket (`Workload API`), the Agent queries Linux kernel properties (`SO_PEERCRED` PID/UID, `cgroup` IDs, and Kubernetes Pod/ServiceAccount selectors) before minting an in-memory X.509 SVID with a typical **1–4 hour TTL** that rotates seamlessly before expiry.\n\nOver the wire, sidecars like Envoy or native TLS stacks perform bidirectional **mTLS** handshakes, validating each peer’s SVID against the trust bundle and enforcing L7 authorization policies directly on `spiffe://` URIs. Because SVID lifetimes are measured in hours and centrally rotated, migrating TLS profiles toward post-quantum hybrid key exchange or stricter ECC curves happens transparently without touching application secret configs.',
      },
      complexityOrMetrics: {
        tr: 'Tipik SVID ömrü: `1–4 saat` (yarı ömürde otomatik rotasyon) | `mTLS` bağlantı kurulum yükü: HTTP/2 veya gRPC bağlantı havuzuyla amortized `< 1 ms`',
        en: 'Typical SVID TTL: `1–4 hours` (auto-rotated at 50% TTL) | `mTLS` cost: amortized `< 1 ms` via pooled HTTP/2 / gRPC connections',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çoklu küme (multi-cluster) veya hibrit bulut mikroservislerinde sabit API anahtarlarını kaldırmak, katı Zero-Trust yetkilendirme ve otomatik sertifika rotasyonu kurmak için kullan.',
          en: 'Deploy across multi-cluster or hybrid-cloud microservice fleets to eliminate static service secrets, automate short-lived certificate rotation, and enforce strict Zero-Trust mTLS.',
        },
        avoidWhen: {
          tr: 'Tek bir monolit ve yönetilen veritabanından oluşan küçük sistemlerde tam bir SPIRE + Service Mesh altyapısı kurarak gereksiz operasyonel karmaşıklık yaratma.',
          en: 'Avoid operating a full SPIRE + Service Mesh control plane for a small single-node monolith talking to one managed database.',
        },
      },
      tradeoffs: {
        tr: 'Sızan sabit API anahtarı ve iç ağ yanal hareket riskini ortadan kaldırır; karşılığında SPIRE Server yüksek erişilebilirliği, saat senkronizasyonu ve ek kontrol düzlemi bakımı gerektirir.',
        en: 'Eliminates static service-secret leaks and lateral-movement risk, trading control-plane operations (HA SPIRE servers, clock sync, attestation rules).',
      },
      pitfall: {
        tr: 'mTLS sertifikasını doğrulayıp (`Authentication`) içindeki `SPIFFE ID` veya `SAN` alanını kontrol etmemek (`Authorization`), aynı kümedeki başka bir önemsiz servisin kritik ödeme servisini çağırmasına izin verir.',
        en: 'Validating the mTLS trust chain without checking the peer’s exact `SPIFFE ID` lets any low-privilege workload in the same trust domain impersonate authorized callers.',
      },
    },
    examples: [
      {
        name: 'Istio / Envoy & Cilium with SPIFFE',
        category: 'Service Mesh Identity',
        usage: {
          tr: 'Uygulama koduna dokunmadan sidecar veya eBPF katmanında otomatik mTLS şifrelemesi ve SPIFFE ID tabanlı `AuthorizationPolicy` uygular.',
          en: 'Enforces transparent mTLS and SPIFFE-ID `AuthorizationPolicy` rules across Kubernetes workloads.',
        },
        alternatives: [
          {
            name: 'HashiCorp Vault PKI / AWS IAM Roles for Service Accounts',
            note: {
              tr: 'Buluta özgü IAM veya merkezi Vault PKI kullanır; farklı bulutlar arası taşınabilirlik SPIFFE kadar doğal değildir.',
              en: 'Leverages cloud-native IAM or Vault PKI, though with tighter coupling to one cloud or secret engine.',
            },
          },
        ],
      },
      {
        name: 'Kubernetes + SPIRE Workload API',
        category: 'Workload Attestation',
        usage: {
          tr: 'Pod’lara diskte dosya bırakmadan Unix soketi üzerinden bellekte döngüsel SVID sertifikası dağıtır.',
          en: 'Streams auto-rotating X.509 SVIDs to pods over a local Unix socket with zero secrets on disk.',
        },
      },
    ],
    prerequisites: ['post-quantum-ecc', 'auth-tls', 'linux-namespaces-cgroups'],
    crossLinks: [
      {
        targetId: 'passkeys-webauthn-fido2',
        relation: {
          tr: 'Passkeys son kullanıcı oturumunu donanımla bağlarken SPIFFE/mTLS arka uç servisler arası kimliği donanım/çekirdekle bağlar',
          en: 'Passkeys anchor human authentication to hardware enclaves just as SPIFFE anchors service identity to kernel attestation',
        },
      },
      {
        targetId: 'ebpf-observability',
        relation: {
          tr: 'Modern servis ağları çekirdek seviyesi eBPF ile kimlik doğrulamalı mTLS trafiğini düşük ek yükle izleyip yönlendirebilir',
          en: 'Kernel-level eBPF accelerates service-mesh mTLS enforcement and telemetry without heavy sidecar overhead',
        },
      },
    ],
    keyTakeaways: [
      {
        tr: 'SPIFFE servis kimliğini uçucu IP adreslerinden ayırıp kısa ömürlü imzalı X.509 SVID sertifikalarına taşır.',
        en: 'SPIFFE decouples service identity from volatile IPs by binding workloads to short-lived X.509 SVIDs.',
      },
      {
        tr: 'mTLS kimlik doğrulaması tek başına yetmez; yetkilendirme kuralında mutlaka peer `SPIFFE ID` doğrulanmalıdır.',
        en: 'Transport mTLS only proves membership in a trust domain—authorization must still check the exact peer `SPIFFE ID`.',
      },
    ],
    codeSnippet: {
      language: 'go',
      title: {
        tr: 'SPIFFE Workload API ile Otomatik Dönen mTLS Sunucu/İstemci',
        en: 'Zero-Secret Auto-Rotating mTLS via go-spiffe',
      },
      code: `source, err := workloadapi.NewX509Source(ctx)
if err != nil {
    log.Fatal(err)
}
defer source.Close()

allowedCaller := spiffeid.RequireFromString("spiffe://prod.internal/checkout")
tlsConfig := tlsconfig.MTLSServerConfig(source, source, tlsconfig.AuthorizeID(allowedCaller))
server := &http.Server{Addr: ":8443", TLSConfig: tlsConfig}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'node', label: { tr: 'Node Attestation (TPM / Cloud)', en: 'Node Attestation (TPM / Cloud)' } },
        { id: 'agent', label: { tr: 'SPIRE Agent (Kernel Check)', en: 'SPIRE Agent (Kernel Check)' } },
        { id: 'svid', label: { tr: 'Kısa Ömürlü SVID (1–4h)', en: 'Short-Lived SVID (1–4h)' } },
        { id: 'mtls', label: { tr: 'mTLS + SPIFFE ID Yetki', en: 'mTLS + SPIFFE ID Authz' } },
      ],
      edges: [
        { id: 'e1', from: 'node', to: 'agent', label: { tr: 'Makine güveni', en: 'Host trust' } },
        { id: 'e2', from: 'agent', to: 'svid', label: { tr: 'SO_PEERCRED / cgroup', en: 'SO_PEERCRED / cgroup' } },
        { id: 'e3', from: 'svid', to: 'mtls', label: { tr: 'Çift yönlü TLS', en: 'Mutual TLS' } },
      ],
      steps: [
        {
          label: { tr: '1. Düğüm & Çekirdek Doğrulama', en: '1. Node & Kernel Attestation' },
          description: {
            tr: 'SPIRE Server önce makineyi doğrular; ardından Agent Unix soketinden çağıran sürecin PID/cgroup bilgisini denetler.',
            en: 'SPIRE verifies the host machine, then the local Agent attests the caller process via Linux kernel metadata.',
          },
          activeNodeIds: ['node', 'agent'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: '2. Bellek İçi Kısa Ömürlü SVID', en: '2. In-Memory Short-Lived SVID' },
          description: {
            tr: 'Diskte sabit şifre bırakmadan yalnızca birkaç saat geçerli imzalı X.509 sertifikası belleğe verilir.',
            en: 'A short-lived X.509 SVID streams into memory with automatic pre-expiry rotation.',
          },
          activeNodeIds: ['svid'],
          activeEdgeIds: ['e2'],
        },
        {
          label: { tr: '3. mTLS & Kimlik Yetkilendirme', en: '3. Mutual TLS & Identity Authz' },
          description: {
            tr: 'İki servis sertifikalarını doğrulayıp yalnızca izin verilen `spiffe://` kimliğine erişim açar.',
            en: 'Peers complete mutual TLS and enforce L7 authorization directly against the verified `spiffe://` URI.',
          },
          activeNodeIds: ['mtls'],
          activeEdgeIds: ['e3'],
        },
      ],
    },
  },
];

import type { ConceptNode } from '../../../types/atlas';

export const DB_AND_AI_DEPTH4: ConceptNode[] = [
  {
    id: 'covering-composite-index',
    parentId: 'btree-internals',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'Bileşik İndeks & Covering Index (Index-Only Scan)',
      en: 'Composite Indexes & Covering Index-Only Scans',
    },
    shortSummary: {
      tr: 'Sütun sırasının (`Leftmost Prefix`) önemi ve asıl tabloya hiç dokunmadan doğrudan indeksten cevap dönme hızı.',
      en: 'Why column order matters (`Leftmost Prefix`) and how Covering Indexes skip main table heap lookups.',
    },
    tags: ['composite index', 'covering index', 'index-only scan', 'leftmost prefix', 'sql', 'postgres'],
    intuition: {
      explanation: {
        tr: 'Bir telefon rehberi `(Soyad, Ad)` sırasıyla dizilmişse, sadece `Soyad = "Yılmaz"` diye ya da `Soyad = "Yılmaz" AND Ad = "Ali"` diye arama yaptığında aradığın kişiyi saniyeler içinde bulursun. Ama rehberi açıp "Soyadı boşver, bana bütün `Ad = "Ali"` kayıtlarını bul" dersen indeks baştan sırasız olduğu için tüm rehberi sayfa sayfa taramak zorunda kalırsın (**Leftmost Prefix Rule**).\n\nİkinci büyük hız sırrı ise **Covering Index (Kapsayan İndeks)** tekniğidir. Normalde bir indeks sana satırın adresini verir, ardından veritabanı diğer sütunları almak için asıl büyük tabloya (**Heap**) ikinci bir yolculuk yapar.\n\nEğer sorgunun istediği birkaç küçük sütunu da doğrudan indeksin yaprak sayfalarının içine eklersen (`INCLUDE (total_cents, status)`), veritabanı asıl tabloya hiç uğramadan doğrudan indeksten cevap döner (**Index-Only Scan**) ve disk okuma sayısını kat kat azaltır.',
        en: 'Imagine a phonebook sorted strictly by `(LastName, FirstName)`. Searching for `LastName = "Smith"` or `LastName = "Smith" AND FirstName = "John"` jumps straight to the right page. Yet asking "give me everyone with `FirstName = "John"`" ignores the leftmost key and forces a full scan—that is the **Leftmost Prefix Rule**.\n\nA second leap in speed comes from **Covering Indexes**. Normally, finding a match in an index still forces a second trip to the main table pages (**Heap Fetch**) to read the remaining columns.\n\nBy tucking those extra requested columns right into the index leaf pages (`INCLUDE (total_cents, status)`), the database answers the entire query straight out of the index without touching the main table at all (**Index-Only Scan**).',
      },
      analogy: {
        title: { tr: 'Fihristin Yanında Özet Bilginin Yazması', en: 'Answer Printed Right in the Table of Contents' },
        story: {
          tr: 'Kitabın içindekiler sayfasında sadece bölüm başlığı değil, aradığın küçük bilgi de yanına yazılmışsa sayfayı bile çevirmeden cevabı alıp gidersin!',
          en: 'If the table of contents prints the exact figure next to the title, you don’t even flip to page 312!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Sütun Sırası Altın Kuralı (ESR):** Bileşik indeks tasarlarken sütunları **Equality (`=`)** -> **Sort (`ORDER BY`)** -> **Range (`>`, `<`, `BETWEEN`)** sırasıyla diz. Örneğin çok kiracılı bir SaaS sisteminde `INDEX (tenant_id, created_at DESC)` kurduğunda, belirli bir `tenant_id` içindeki tüm kayıtlar zaten tarih sırasındadır; motor hem filtreler hem ekstra sıralama (`Sort`) yapmadan ilk 20 satırı anında çeker.\n\n**Covering Index & Visibility Map:** PostgreSQL’de `CREATE INDEX ... INCLUDE (col1, col2)` anahtar olmayan sütunları yalnızca B+Tree yaprak sayfalarına ekler, böylece iç düğümlerin fanout’u küçülmez. Ancak **Index-Only Scan**’in gerçekten `Heap Fetches: 0` ile çalışabilmesi için sayfaların temiz olduğunu gösteren **Visibility Map** bitlerinin güncel (Autovacuum tarafından işaretlenmiş) olması gerekir.\n\n**Ölçek ve Pratik Etki:** Sıcak listeleme ekranlarında `Index-Only Scan`, rastgele disk I/O’sunu ve Buffer Pool baskısını 3–10 kat azaltır. Buna karşılık her ekstra `INCLUDE` sütunu indeks boyutunu büyütür ve `UPDATE` işlemlerinde **HOT (Heap-Only Tuple)** güncelleme avantajını devre dışı bırakabilir.',
        en: '**Column Ordering Rule:** Order composite index columns with **Equality (`=`)** predicates first, followed by **Sort (`ORDER BY`)** or **Range (`>`, `<`, `BETWEEN`)** columns—such as `(tenant_id, created_at DESC)`. Filtering on `tenant_id` lands directly on pre-sorted rows so `LIMIT 20` stops after reading 20 tuples.\n\n**Covering Index & Visibility Map:** PostgreSQL’s `INCLUDE (total_cents, status)` stores non-key payload only in B+Tree leaves, preserving high fanout in internal nodes. True `Heap Fetches: 0` **Index-Only Scans** also depend on the table’s **Visibility Map** being kept fresh by `Autovacuum` so MVCC visibility is known without inspecting heap rows.\n\n**Tradeoffs & Practical Impact:** On hot dashboard queries, Covering Indexes cut random I/O and Buffer Pool churn 3–10x. However, including frequently mutated columns can bloat index size and prevent PostgreSQL **HOT (Heap-Only Tuple)** updates.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sorguların sürekli aynı `WHERE tenant_id = ? ORDER BY created_at DESC` kalıbını kullandığı yüksek trafikli listeleme ekranlarında ve sadece 2–3 sütun çeken sıcak dashboard sorgularında kullan.',
          en: 'Deploy on high-QPS list/dashboard queries that repeatedly filter by equality + sort/range (`tenant_id, created_at DESC`) and project only a handful of columns.',
        },
        avoidWhen: {
          tr: 'Sorguda `SELECT *` çekmeye devam edeceksen veya çok sık güncellenen büyük metin sütunlarını `INCLUDE` içine koyarak indeksi şişirip yazmaları yavaşlatacaksan kullanma.',
          en: 'Avoid adding `INCLUDE` columns if callers still issue `SELECT *` or if the included columns are large, frequently updated fields that bloat index pages.',
        },
      },
      tradeoffs: {
        tr: 'Covering Index kritik okuma sorgularını 3-10x hızlandırır; ancak her indeks yazmaları yavaşlatır ve RAM buffer havuzunu daha çok doldurur.',
        en: 'Covering indexes dramatically accelerate hot reads, trading extra index disk/RAM size and slightly slower `INSERT/UPDATE`.',
      },
      pitfall: {
        tr: 'Sorguda gereksiz yere `SELECT *` yazmak Covering Index’in çalışmasını bozar çünkü indekste olmayan sütunlar için yine de asıl tabloya gitmek zorunda kalır!',
        en: 'Writing lazy `SELECT *` instead of naming needed columns defeats Index-Only Scans by forcing main-table fetches.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL `CREATE INDEX ... INCLUDE (...)`',
        category: 'Query Optimization',
        usage: {
          tr: 'Dashboard listelemelerinde ana tablo sayfalarını hiç RAM’e çekmeden indeksten yanıt verir.',
          en: 'Serves hot dashboard queries via Index-Only Scans with `Heap Fetches: 0`.',
        },
      },
      {
        name: 'Multi-Tenant SaaS Indexing',
        category: 'Schema Design',
        usage: {
          tr: 'Her sorguda `WHERE org_id = ?` olduğu için neredeyse tüm bileşik indeksler `org_id` ile başlar.',
          en: 'Leads composite indexes with `tenant_id` for fast tenant isolation.',
        },
      },
    ],
    prerequisites: ['btree-internals'],
    crossLinks: [
      {
        targetId: 'relational-sql',
        relation: { tr: 'Sorgu planlayıcısı doğru sütun sırasıyla Index-Only Scan seçebilir', en: 'Query Optimizer unlocks Index-Only Scans from proper index order' },
      },
    ],
    keyTakeaways: [
      { tr: 'Sıra kuralı: önce `=`, sonra `>` / `BETWEEN` (`(tenant_id, created_at)`).', en: 'Order columns Equality first, Range last (`(tenant_id, created_at)`).' },
      { tr: '`SELECT *` yerine sadece gereken sütunları seç ki Covering Index çalışsın.', en: 'Avoid `SELECT *` so Covering Indexes can skip table heap fetches.' },
    ],
    codeSnippet: {
      language: 'sql',
      title: { tr: 'Covering Composite Index (Postgres)', en: 'Covering Composite Index (Postgres)' },
      code: `CREATE INDEX idx_orders_tenant_date
  ON orders (tenant_id, created_at DESC)
  INCLUDE (total_cents, status);`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Normal İndeks (2 Adım)', en: 'Standard Index (2 Hops)' },
      rightTitle: { tr: 'Covering Index (1 Adım)', en: 'Covering Index (1 Hop)' },
      rows: [
        {
          aspect: { tr: 'Disk/RAM Erişimi', en: 'Page Fetches' },
          left: { tr: 'B+Tree Yaprak -> Asıl Tablo Sayfası (Heap)', en: 'B+Tree Leaf -> Table Heap Page' },
          right: { tr: 'Sadece B+Tree Yaprak (Index-Only Scan ✓)', en: 'B+Tree Leaf only (Index-Only ✓)' },
        },
        {
          aspect: { tr: 'Gereken Sorgu', en: 'Query Shape' },
          left: { tr: '`SELECT *` dahil tüm sorgular', en: 'Any query including `SELECT *`' },
          right: { tr: 'Yalnızca indekste bulunan sütunlar', en: 'Only columns inside index/INCLUDE' },
        },
      ],
    },
  },
  {
    id: 'write-skew-ssi',
    parentId: 'isolation-mvcc',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'Write Skew Anomalisi & Serializable Snapshot (SSI)',
      en: 'Write Skew Anomaly & Serializable Snapshot (SSI)',
    },
    shortSummary: {
      tr: 'MVCC Snapshot Isolation’ın bile kaçırabileceği gizli yarış hatası ve `SELECT ... FOR UPDATE` / SSI çözümü.',
      en: 'The subtle race condition even Snapshot Isolation misses, and how `FOR UPDATE` or SSI stops it.',
    },
    tags: ['write skew', 'ssi', 'serializable', 'mvcc', 'for update', 'race condition'],
    intuition: {
      explanation: {
        tr: 'Bir hastanenin nöbet sisteminde kesin bir kural vardır: "Acilde aynı anda en az 1 doktor nöbetçi kalmalıdır." Şu an Ali ve Veli nöbette, yani sistemde 2 doktor aktif. Tam aynı milisaniyede Ali ve Veli ikisi birden telefonlarından "Nöbetten Çık" düğmesine basıyor.\n\nİki istek de MVCC Snapshot Isolation sayesinde veritabanına baktığında aynı anda "Şu an 2 doktor var, biri çıkarsa 1 kalır, sorun yok!" cevabını alır. Ardından Ali **kendi satırını**, Veli ise **kendi satırını** `on_call = false` yapar!\n\nİki işlem aynı satıra yazmadığı için klasik satır çakışma kontrolleri hiçbir hata yakalamaz ve ikisini de onaylar; sonuçta hastanede **0 doktor** kalır! İşte okunan ortak koşulun **farklı satırlara yazarak** bozulduğu bu sinsi yarış hatasına **Write Skew** denir.',
        en: 'Consider a hospital rule: "At least 1 doctor must remain on call at all times." Currently both Alice and Bob are on call (count = 2). At the exact same millisecond, both tap "Leave Shift" in the app.\n\nUnder MVCC Snapshot Isolation, both transactions read the same snapshot showing 2 doctors on call, decide leaving is safe, and then **each updates a DIFFERENT row** (`alice` vs `bob`) to `on_call = false`.\n\nBecause they never wrote to the same row, standard write-write conflict checks see zero overlap and commit both—leaving **0 doctors on call!** That subtle anomaly where concurrent transactions share a read predicate yet break an invariant by editing disjoint rows is called **Write Skew**.',
      },
      analogy: {
        title: { tr: 'İki Kişinin Son Ekmeği Ayrı Fişle Alması', en: 'Two Checkouts Reading the Same Total' },
        story: {
          tr: 'İki farklı satırı düzenledikleri için klasik satır kilidi fark etmez; tüm sorgu sonucunu koruyan **SSI** veya kasıtlı ortak kilit (`FOR UPDATE`) gerekir.',
          en: 'Updating disjoint rows slips past simple write-write checks—requiring `SSI` predicate tracking or explicit `SELECT ... FOR UPDATE`.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Neden Repeatable Read Yetmez?** Snapshot Isolation yalnızca **First-Committer-Wins** kuralını uygular; yani iki işlem aynı satırı değiştirirse birini iptal eder. Write Skew durumunda ise işlemler birbirinin okuduğu aralığı (**Read Set / Predicate**) geçersiz kılar ama kesişmeyen satırlara yazar.\n\n**Çözüm 1 — PostgreSQL SSI (`SERIALIZABLE`):** PostgreSQL’in **Serializable Snapshot Isolation (SSI)** motoru, işlemlerin okuduğu sayfa/aralıkları hafif **SIREAD** kilitleriyle takip eder. İki işlemin okuma-yazma bağımlılıkları birbirini kesen bir döngü oluşturduğunda birini güvenli biçimde `SQLSTATE 40001 (serialization_failure)` hatasıyla geri alır; uygulama katmanı bu hatayı yakalayıp işlemi **Retry** eder.\n\n**Çözüm 2 — Açık Kilit (`SELECT ... FOR UPDATE`) veya Ortak Satır:** Alternatif olarak tüm aday satırları baştan `SELECT ... FOR UPDATE` ile kilitleyebilir (ancak yeni eklenecek satırları — Phantom — korumaz) ya da nöbetçi sayısını tutan tek bir ortak sayaç satırını atomik güncelleyerek çakışmayı aynı satır üzerine toplayabilirsin.',
        en: '**Why Snapshot Isolation Misses It:** Snapshot Isolation (`Repeatable Read`) only enforces **First-Committer-Wins** on overlapping writes. In Write Skew, transactions invalidate each other’s *read predicate* while modifying disjoint rows, slipping right past write-write checks.\n\n**Fix 1 — PostgreSQL SSI (`SERIALIZABLE`):** **Serializable Snapshot Isolation (SSI)** tracks read ranges with lightweight **SIREAD** locks without blocking readers. Whenever read-write dependency edges form a dangerous cycle, the engine aborts one transaction with `SQLSTATE 40001 (serialization_failure)`, which the application cleanly **retries**.\n\n**Fix 2 — Explicit Locking or Materialized Conflict Row:** Alternatively, lock candidate rows upfront with `SELECT ... FOR UPDATE` (note: this does not guard against newly inserted phantom rows), or materialize a single shared parent row (e.g., `shift_summary`) so concurrent writers collide deterministically on one row.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla satırın toplamına veya sayısına bağlı kotalar, çift rezervasyon engelleri, nöbetçi/bakiye kuralları ve karmaşık finansal değişmezlerde **SSI (`SERIALIZABLE` + Retry)** veya `FOR UPDATE` kullan.',
          en: 'Use **SSI (`SERIALIZABLE` + retry loop)** or `SELECT ... FOR UPDATE` whenever an invariant spans multiple rows—like minimum staffing, seat quotas, or double-booking guards.',
        },
        avoidWhen: {
          tr: 'Çakışma ihtimali sıfır olan tek satırlık atomik güncellemelerde (`UPDATE accounts SET balance = balance - 50 WHERE id = 1 AND balance >= 50`) gereksiz `SERIALIZABLE` yüküne ve retry karmaşıklığına girme.',
          en: 'Skip `SERIALIZABLE` retry complexity for simple single-row invariants already enforced atomically via `UPDATE ... WHERE balance >= 50`.',
        },
      },
      tradeoffs: {
        tr: 'SSI kilit koymadan yüksek okuma hızı verir ama çakışmada uygulama katmanında **retry döngüsü** zorunlu kılar.',
        en: 'SSI avoids heavy pessimistic blocking, requiring clean client-side retry loops on `40001` conflicts.',
      },
      pitfall: {
        tr: 'Çift rezervasyon veya kupon limiti gibi kurallarda `Repeatable Read` (Snapshot) seviyesinin her şeye yettiğini sanıp retry veya `FOR UPDATE` koymamak.',
        en: 'Assuming `Repeatable Read` blocks all business-rule races without `FOR UPDATE` or `Serializable`.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL SSI (`ISOLATION LEVEL SERIALIZABLE`)',
        category: 'RDBMS',
        usage: {
          tr: 'Gerçek kilit koymadan Write Skew ve Phantom Read’i yakalayan en modern izolasyon motorudur.',
          en: 'Detects Write Skew dependency cycles optimistically without blocking readers.',
        },
      },
      {
        name: 'Booking & Wallet Locks (`FOR UPDATE`)',
        category: 'FinTech / Travel',
        usage: {
          tr: 'Kritik kural kontrollerinde okunan satırları transaction bitene dek korur.',
          en: 'Locks candidate inventory rows until the booking transaction commits.',
        },
      },
    ],
    prerequisites: ['isolation-mvcc'],
    crossLinks: [
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: '`FOR UPDATE` kilit sırasına uyulmazsa Deadlock üretebilir', en: 'Using `FOR UPDATE` carelessly can trigger row deadlocks' },
      },
    ],
    keyTakeaways: [
      { tr: 'Write Skew: iki transaction aynı koşulu okuyup **farklı satırları** bozar.', en: 'Write Skew: concurrent transactions read shared state and break invariants via disjoint rows.' },
      { tr: 'Çözüm: `SERIALIZABLE` (+ retry) veya `SELECT ... FOR UPDATE`.', en: 'Fix via `SERIALIZABLE` (+ retry loop) or `SELECT ... FOR UPDATE`.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'snap', label: { tr: 'Tx1 & Tx2 Snapshot: 2 Doktor', en: 'Tx1 & Tx2 see: 2 Doctors' } },
        { id: 'upd', label: { tr: 'Tx1 -> Ali=OFF | Tx2 -> Veli=OFF', en: 'Tx1 -> Alice=OFF | Tx2 -> Bob=OFF' } },
        { id: 'ssi', label: { tr: 'SSI Yakalar -> Tx2 Retry!', en: 'SSI Catches Cycle -> Abort Tx2!' } },
      ],
      edges: [
        { id: 'ws1', from: 'snap', to: 'upd' },
        { id: 'ws2', from: 'upd', to: 'ssi' },
      ],
      steps: [
        {
          label: { tr: '1. Aynı Koşulu Oku', en: '1. Shared Read' },
          description: { tr: 'İkisi de aynı anda nöbette 2 doktor olduğunu görür.', en: 'Both read the same snapshot seeing 2 on-call doctors.' },
          activeNodeIds: ['snap'],
        },
        {
          label: { tr: '2. Farklı Satır & SSI Koruması', en: '2. Disjoint Write & SSI Guard' },
          description: { tr: 'Farklı satırlar yazılsa da SSI okuma-yazma döngüsünü yakalayıp birini geri alır.', en: 'Even though rows don’t overlap, SSI detects the dependency cycle and aborts Tx2.' },
          activeNodeIds: ['upd', 'ssi'],
          activeEdgeIds: ['ws1', 'ws2'],
        },
      ],
    },
  },
  {
    id: 'cdc-debezium-streaming',
    parentId: 'wal-recovery',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'CDC & Olay Akışı (Change Data Capture / Debezium)',
      en: 'Change Data Capture (CDC) & Log Tailing',
    },
    shortSummary: {
      tr: 'Veritabanına ekstra `SELECT` yükü bindirmeden WAL kaydını okuyup arama indeksini (Elasticsearch) ve Kafka’yı gerçek zamanlı güncelleme.',
      en: 'Tailing database WAL logs directly to sync search indexes, caches, and Kafka in real time.',
    },
    tags: ['cdc', 'debezium', 'wal', 'kafka', 'elasticsearch', 'outbox'],
    intuition: {
      explanation: {
        tr: 'Modern bir e-ticaret uygulamasında bir ürün PostgreSQL’e kaydedildiğinde, aynı ürünün arama için Elasticsearch’te, hız için Redis’te ve raporlama için veri ambarında da güncellenmesi gerekir. Eğer uygulama kodundan üç veritabanına art arda yazmaya kalkarsan (**Dual Write**), ikisi başarılı olup üçüncüsü ağ hatasından çöktüğünde sistemler birbirinden kopar.\n\nBaşka bir ekip "Her 5 saniyede bir `SELECT * WHERE updated_at > ?` atıp kontrol edelim" diyebilir; ancak bu hem ana veritabanını yorar hem de silinen (`DELETE`) kayıtları yakalayamaz.\n\n**CDC (Change Data Capture — Debezium)** çok daha temiz bir yol izler: doğrudan veritabanının kendi iç değişiklik defterinin (**WAL / Binlog**) ucuna oturur, onaylanan her `INSERT`, `UPDATE` ve `DELETE` kaydını ekstra SQL sorgusu atmadan yakalar ve Kafka üzerinden diğer sistemlere milisaniyede dağıtır.',
        en: 'When a product updates in PostgreSQL, your search engine (Elasticsearch), Redis cache, and analytics warehouse often need the change too. Calling three databases back-to-back from app code (**Dual Write**) is brittle—if the second call fails, systems drift out of sync permanently.\n\nPolling every few seconds with `SELECT ... WHERE updated_at > ?` puts steady load on the primary DB and misses hard `DELETE` statements altogether.\n\n**CDC (Change Data Capture)** solves this cleanly by tailing the database’s own **WAL** or **Binlog** just like a replica. Every committed `INSERT`, `UPDATE`, and `DELETE` streams straight into Kafka at millisecond latency with zero extra SQL query load.',
      },
      analogy: {
        title: { tr: 'Kopya Karbon Kâğıdı', en: 'Real-Time Carbon Copy Feed' },
        story: {
          tr: 'Kasiyer her satışı ana deftere (WAL) yazarken, arka odadaki sekreter defteri kilitmeden en son yazılan satırları anında kopyalayıp vitrine ve arşive yollar.',
          en: 'A clerk silently reads newly appended lines from the master ledger without interrupting the cashier, forwarding updates everywhere.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**WAL / Binlog Akışı Adım Adım:** **Debezium**, PostgreSQL’in Mantıksal Çoğaltma Yuvalarına (**Logical Replication Slot — `pgoutput`**) veya MySQL **Binlog** akışına bağlanır. Başlangıçta tablonun tutarlı bir ilk görüntüsünü (**Initial Snapshot**) alır, ardından kaldığı LSN (Log Sequence Number) konumundan itibaren yalnızca onaylanmış (`COMMIT`) değişiklik olaylarını (`before` ve `after` JSON/Avro zarfı içinde) Kafka topic’lerine yazar.\n\n**Transactional Outbox ile Birleşim:** Mikroservislerde olay yayınlamak için aynı veritabanı transaction’ı içinde bir `outbox` tablosuna satır eklenir; Debezium bu `outbox` satırını WAL’dan okuyup Kafka’ya iletir, böylece "DB’ye yazıldı ama mesaj gitmedi" hatası matematiksel olarak imkânsızlaşır.\n\n**Operasyonel Risk ve Şema Evrimi:** İstemci tarafını bozmamak için **Schema Registry (Avro/Protobuf)** kullanılır. En kritik operasyonel tehlike ise durmuş veya unutulmuş bir Replication Slot’un Postgres’in eski WAL dosyalarını silmesini engellemesidir; slot lag’i izlenmezse disk %100 dolup tüm yazmaları durdurabilir.',
        en: '**Logical Log Tailing Step-by-Step:** **Debezium** attaches to PostgreSQL **Logical Replication Slots (`pgoutput`)** or MySQL’s **Binlog**. It performs an initial consistent table snapshot, then streams committed `before`/`after` row events from the exact Log Sequence Number (**LSN**) into Kafka topics without taxing query execution.\n\n**Pairing with Transactional Outbox:** Services often insert domain events into an `outbox` table inside the same local ACID transaction as business state changes; Debezium tails that `outbox` via WAL so DB writes and Kafka events never diverge.\n\n**Operational Guardrails:** Use a **Schema Registry** (Avro/Protobuf) so `ALTER TABLE` changes do not break downstream consumers, and monitor **Replication Slot Lag** tightly—an orphaned inactive slot pins WAL segments on disk until primary storage hits 100% and halts writes.',
      },
      whenToUse: {
        useWhen: {
          tr: 'PostgreSQL/MySQL verilerini sıfır SQL yüküyle Elasticsearch, Redis, analitik veri gölü (ClickHouse/Snowflake) veya mikroservis olay akışına (Transactional Outbox) senkronize etmek için kullan.',
          en: 'Use CDC (`Debezium`) to sync operational DB commits in real time to search indexes, cache invalidators, data warehouses, or Transactional Outbox event buses.',
        },
        avoidWhen: {
          tr: 'Yalnızca haftada bir çalışan basit raporlar için gereksiz Kafka + Connect kümesi kurma; ayrıca replication slot temizliği ve monitoring olmadan canlıda çalıştırma.',
          en: 'Avoid operating a full Debezium + Kafka pipeline for simple daily batch exports, and never deploy Logical Replication Slots without disk-lag alerts.',
        },
      },
      tradeoffs: {
        tr: 'DB şeması değiştiğinde tüketici şemalarını bozmamak için Schema Registry (Avro/Protobuf) gerekir; ayrıca unutulan/tüketilmeyen Replication Slot Postgres WAL dosyalarının dolup diski taşırmasına yol açabilir!',
        en: 'Requires schema evolution discipline (Avro/Protobuf); most importantly, a stalled Replication Slot retains WAL segments until Postgres runs out of disk!',
      },
      pitfall: {
        tr: 'Debezium veya CDC konnektörünü kapatıp Replication Slot’u PostgreSQL’de bırakmak—birkaç gün sonra WAL birikmesi yüzünden tüm veritabanı diski %100 dolar ve yazmalar durur!',
        en: 'Leaving an inactive Replication Slot open in Postgres prevents WAL cleanup until disk hits 100% and halts all writes!',
      },
    },
    examples: [
      {
        name: 'Debezium + Kafka Connect',
        category: 'Data Streaming',
        usage: {
          tr: 'Postgres/MySQL/MongoDB değişikliklerini tek bir standart olay akışına çevirir.',
          en: 'Streams row-level database changes across Postgres, MySQL, and MongoDB into Kafka.',
        },
      },
      {
        name: 'Cache Invalidation via CDC',
        category: 'Caching',
        usage: {
          tr: 'DB’de bir ürün fiyatı değiştiği an WAL’dan yakalayıp Redis önbelleğini otomatik temizler.',
          en: 'Automatically invalidates stale Redis cache keys whenever underlying rows commit.',
        },
      },
    ],
    prerequisites: ['wal-recovery'],
    crossLinks: [
      {
        targetId: 'event-driven-saga',
        relation: { tr: 'Transactional Outbox olaylarını yayınlamanın en güvenilir yolu CDC’dir', en: 'CDC is the cleanest way to publish Transactional Outbox events' },
      },
    ],
    keyTakeaways: [
      { tr: 'CDC, `SELECT updated_at` polling yerine WAL’dan sıfır-yükle veri akıtır.', en: 'CDC tails WAL logs directly—no polling load and captures `DELETE`s.' },
      { tr: 'Ölü veya kopmuş Replication Slot’ların diski doldurmaması için alarm kur!', en: 'Monitor Replication Slot lag so stalled consumers never fill Postgres disk!' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'pg', label: { tr: 'PostgreSQL + WAL Slot', en: 'PostgreSQL + WAL Slot' } },
        { id: 'deb', label: { tr: 'Debezium CDC', en: 'Debezium CDC' } },
        { id: 'kf', label: { tr: 'Kafka -> Search / Cache', en: 'Kafka -> Search / Cache' } },
      ],
      edges: [
        { id: 'cd1', from: 'pg', to: 'deb', label: { tr: 'logical stream', en: 'logical stream' } },
        { id: 'cd2', from: 'deb', to: 'kf' },
      ],
      steps: [
        {
          label: { tr: '1. WAL Akışını Oku', en: '1. Tail Logical WAL' },
          description: { tr: 'Debezium onaylanmış commit’leri doğrudan Postgres WAL’dan çeker.', en: 'Debezium consumes committed row changes directly from Postgres WAL.' },
          activeNodeIds: ['pg', 'deb'],
          activeEdgeIds: ['cd1'],
        },
        {
          label: { tr: '2. Her Yeri Senkron Tut', en: '2. Fan Out Downstream' },
          description: { tr: 'Kafka olayları Elasticsearch, Redis ve analitik tabloları anlık günceller.', en: 'Kafka syncs search indexes, cache invalidations, and analytics lakes cleanly.' },
          activeNodeIds: ['kf'],
          activeEdgeIds: ['cd2'],
        },
      ],
    },
  },
  {
    id: 'bloom-filters-penetration',
    parentId: 'cache-patterns',
    pillarId: 'databases',
    depth: 4,
    title: {
      tr: 'Bloom Filter & Cache Penetration Koruması',
      en: 'Bloom Filters & Cache Penetration Defense',
    },
    shortSummary: {
      tr: '100 milyon kayıt içinde "Bu ID kesinlikle yok!" sorusuna birkaç megabayt RAM’de O(1) cevap veren olasılıksal yapı.',
      en: 'Answering "Is this key definitely NOT in the database?" in O(1) using tiny bit arrays.',
    },
    tags: ['bloom filter', 'cache penetration', 'probabilistic', 'rocksdb', 'redis'],
    intuition: {
      explanation: {
        tr: 'Sitenin önbelleğini Redis ile hızlandırdın, ancak kötü niyetli bir bot veritabanında **hiç var olmayan** milyonlarca sahte kullanıcı kimliği (`/users/ghost_99999`) sormaya başladı. Redis’te bu sahte ID yok, istek veritabanına iniyor; veritabanında da yok, bu yüzden Redis’e bir şey yazılmıyor ve bir sonraki sahte istek yine veritabanını vuruyor!\n\nÖnbelleği tamamen boşa düşüren bu saldırı veya hata türüne **Cache Penetration** denir. Peki 100 milyon geçerli ID’nin tamamını Redis’te tutacak kadar RAM’in yoksa "Bu ID sistemde hiç yok" sorusunu nasıl yanıtlayacaksın?\n\n**Bloom Filter** tam bu iş için üretilmiş sihirli ve minicik bir bit dizisidir: sana yalnızca iki cevap verir—ya **"Kesinlikle YOK!"** (hemen reddet, diske veya DB’ye hiç inme) ya da **"Muhtemelen VAR, gidip kontrol et"**. Asla var olan bir kayda "yok" demez!',
        en: 'Suppose you put Redis in front of Postgres, and a bot starts requesting millions of non-existent IDs (`/users/ghost_99999`). Every request misses Redis, misses Postgres, caches nothing, and hits Postgres again on the next request—bypassing your cache completely (**Cache Penetration**).\n\nStoring all 100 million valid keys in a full RAM hash set just to reject bad IDs would waste gigabytes of memory.\n\nA **Bloom Filter** solves this in a tiny fraction of the RAM using a compact array of bits. It answers every check in `O(1)` with one strict guarantee: either **"Definitely NOT present"** (reject immediately before hitting DB/SSD!) or **"Maybe present"** (zero false negatives!).',
      },
      analogy: {
        title: { tr: 'Kapıdaki Çabuk Liste Kontrolü', en: 'Bouncer’s Compact Guest Bitmask' },
        story: {
          tr: '100 milyonluk davetli listesini kapıda tutmak yerine her ismi 3 küçük bit işaretine çevirirsin. Birinin bitlerinden biri bile `0` ise o kişi **%100 listede değildir**—içeri hiç bakmazsın!',
          en: 'Hash every guest into 3 bits in a compact array. If even 1 of someone’s 3 bits is `0`, they are **100% not on the list**!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Matematik ve Bellek Maliyeti:** Bir Bloom Filter, başlangıçta tümü `0` olan `m` bitlik bir dizi ve birbirinden bağımsız `k` adet hızlı hash fonksiyonundan (ör. MurmurHash/xxHash) oluşur. Bir anahtar eklendiğinde `k` konumun tamamı `1` yapılır. 100 milyon öğeyi yalnızca **%1 yanlış pozitif (False Positive)** oranıyla saklamak için öğe başına ~9.6 bit (`~1.44 byte`), yani toplamda yalnızca **~120 MB RAM** yeterlidir!\n\n**Sıfır False Negative Garantisi:** Sorgulanan bir anahtarın baktığı `k` bitten tek biri bile `0` ise o anahtarın daha önce hiç eklenmediği **%100 kesindir**. Tümü `1` ise başka anahtarların çakışması ihtimali nedeniyle küçük bir yüzdeyle yanlış pozitif çıkabilir ve bu nadir durumlarda güvenli biçimde veritabanına sorulur.\n\n**Silme Kısıtı ve Alternatifler:** Standart bir Bloom Filter’da tek bir biti `0` yapmak başka anahtarları bozabileceği için **silme (`DELETE`) desteklenmez**. Silme gereken senaryolarda sayaç tutan **Counting Bloom Filter** veya parmak izi tablosu kullanan **Cuckoo Filter** tercih edilir.',
        en: '**Bit-Array Math & Memory Footprint:** A Bloom Filter pairs an `m`-bit array (initialized to zeros) with `k` fast independent hash functions (e.g., xxHash/MurmurHash). Inserting a key sets those `k` bit positions to `1`. Supporting 100 million keys at a **1% False Positive** rate takes ~9.6 bits per item—fitting all 100M keys into just **~120 MB of RAM**!\n\n**Zero False Negatives:** On lookup, if *any* of the `k` bits is `0`, the key was **100% never inserted**, allowing an instant short-circuit before touching disk or SQL. If all `k` bits are `1`, the ~1% false positives simply fall through safely to the database.\n\n**Deletion Tradeoff:** Because multiple keys can share bit positions, flipping a bit back to `0` would corrupt other keys—so standard Bloom Filters do not support deletes. When deletions are required, use a **Counting Bloom Filter** or **Cuckoo Filter**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'LSM-Tree disk dosyalarında (RocksDB/Cassandra) anahtarın olup olmadığını kontrol ederken, kötü niyetli sahte ID trafiğine karşı Cache Penetration savunmasında ve zararlı URL / kullanıcı adı ön elemesinde kullan.',
          en: 'Use inside LSM-Tree engines (RocksDB/Cassandra) to skip disk SSTables, in front of caches to stop **Cache Penetration**, and for compact URL/username existence pre-checks.',
        },
        avoidWhen: {
          tr: 'Tek başına kesin doğrulama aracı olarak (yanlış pozitif kabul edilemiyorsa) veya sürekli eleman silinen dinamik kümelerde standart Bloom Filter kullanma; Cuckoo Filter veya gerçek bir Set seç.',
          en: 'Never treat a Bloom Filter positive as authoritative proof (always verify against storage), and pick a **Cuckoo Filter** or real hash set if frequent deletions are required.',
        },
      },
      tradeoffs: {
        tr: 'Çok küçük bellekle DB/SSD okumalarını %99 azaltır; ama %1 oranında false positive verdiğinde sadece o nadir durum için DB’ye sorulur.',
        en: 'Saves 99% of wasted disk/DB lookups in tiny RAM; the ~1% false positives simply fall through safely to DB.',
      },
      pitfall: {
        tr: 'Bloom Filter boyutunu baştan küçük seçip kapasitesinin 5 katı eleman eklemek bitlerin çoğunu `1` yapar ve yanlış pozitif oranı %90’a fırlar!',
        en: 'Overfilling a fixed-size Bloom Filter saturates its bits to 1 and degrades false-positive rates rapidly.',
      },
    },
    examples: [
      {
        name: 'RocksDB / Cassandra SSTables',
        category: 'Storage Engines',
        usage: {
          tr: 'Bir anahtarın diskteki hangi SSTable dosyalarında bulunmadığını disk okumadan Bloom Filter ile eler.',
          en: 'Skips reading disk SSTable files that definitely don’t contain a queried key.',
        },
      },
      {
        name: 'Chrome Safe Browsing & Medium Read Feed',
        category: 'Web & Security',
        usage: {
          tr: 'Zararlı URL listesini veya kullanıcının okuduğu makaleleri dev veritabanı sormadan hızlıca filtreler.',
          en: 'Checks malicious URL prefixes and read history compactly before network calls.',
        },
      },
    ],
    prerequisites: ['cache-patterns', 'hash-tables'],
    crossLinks: [
      {
        targetId: 'db-indexing',
        relation: { tr: 'LSM-Tree motorları (RocksDB) okuma hızını Bloom Filter ile korur', en: 'LSM-Tree engines (RocksDB) rely on Bloom Filters for read speed' },
      },
    ],
    keyTakeaways: [
      { tr: 'Bloom Filter: "Kesinlikle YOK" (%100 doğru) veya "Olabilir".', en: 'Bloom Filter guarantees zero False Negatives: "Definitely NO" or "Maybe".' },
      { tr: 'Cache Penetration ve LSM-Tree disk aramalarını önler.', en: 'Stops Cache Penetration and unnecessary LSM-Tree disk reads.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'key', label: { tr: 'Sorgu: "fake_id"', en: 'Query: "fake_id"' } },
        { id: 'bf', label: { tr: 'Bloom Bitleri [1, 0, 1]', en: 'Bloom Bits [1, 0, 1]' } },
        { id: 'stop', label: { tr: '0 Var -> Kesin YOK! (DB’ye gitme)', en: 'Saw 0 -> Definitely NO! (Skip DB)' } },
      ],
      edges: [
        { id: 'bl1', from: 'key', to: 'bf' },
        { id: 'bl2', from: 'bf', to: 'stop' },
      ],
      steps: [
        {
          label: { tr: '1. Hash Bitlerine Bak', en: '1. Check Hash Bits' },
          description: { tr: 'Anahtar 3 farklı hash ile bit dizisinde indekslenir.', en: 'Hash key into 3 bit positions inside compact RAM bitset.' },
          activeNodeIds: ['key', 'bf'],
          activeEdgeIds: ['bl1'],
        },
        {
          label: { tr: '2. Tek Sıfır Yeter!', en: '2. Short-Circuit on 0' },
          description: { tr: 'Bitlerden en az biri `0` ise anahtar DB’de kesinlikle yoktur; veritabanı korunur.', en: 'If any bit is `0`, key is guaranteed absent—protecting DB/SSD.' },
          activeNodeIds: ['stop'],
          activeEdgeIds: ['bl2'],
        },
      ],
    },
  },
  {
    id: 'post-quantum-ecc',
    parentId: 'public-key-crypto',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'Elliptic Curve (Ed25519) & Kuantum Sonrası Kriptografi',
      en: 'Elliptic Curves (Ed25519) & Post-Quantum Crypto',
    },
    shortSummary: {
      tr: 'Neden RSA-2048 yerine 256-bit ECC kullanıyoruz ve kuantum bilgisayar tehdidine karşı yeni NIST standartları.',
      en: 'Why modern TLS/SSH switched to compact Elliptic Curves and how ML-KEM prepares for quantum computers.',
    },
    tags: ['ecc', 'ed25519', 'x25519', 'post-quantum', 'ml-kem', 'kyber', 'shor'],
    intuition: {
      explanation: {
        tr: 'Uzun yıllar boyunca internet güvenliği büyük asal sayıları çarpıp geri çarpanlarına ayırmanın zorluğuna (**RSA**) dayandı; ancak güvenli kalmak için 2048–4096 bitlik kocaman ve yavaş anahtarlar gerekiyordu. **Eliptik Eğri Kriptografisi (ECC — Ed25519 ve X25519)** aynı güvenlik düzeyini yalnızca **256 bitlik** minicik anahtarlarla ve 10 kat daha yüksek hızla sağlayarak modern SSH ve TLS’in standardı haline geldi.\n\nAncak ufukta yeni bir tehdit belirdi: gelecekte yeterince güçlü **Kuantum Bilgisayarlar** inşa edilirse, **Shor Algoritması** hem RSA’yı hem de ECC’yi kırabilecek! Bu yüzden "Bugün şifreli veriyi kaydet, 10 yıl sonra kuantum bilgisayarla çöz" (**Harvest Now, Decrypt Later**) saldırısı şimdiden devletlerin ve bankaların gündeminde.\n\nBu tehlikeye karşı kriptograflar, kuantum bilgisayarların bile çözemediği yüksek boyutlu kafes (Lattice) matematiğine dayalı **Post-Quantum Cryptography (ML-KEM / Kyber)** algoritmalarını bugün ECC ile birleştirip hibrit koruma katmanları kuruyor.',
        en: 'For decades, internet security relied on factoring giant primes (**RSA**), requiring bulky 2048–4096 bit keys. **Elliptic Curve Cryptography (ECC — Ed25519 and X25519)** replaced it across modern SSH and TLS by delivering equivalent security in tiny **256-bit** keys at 10x the speed.\n\nYet a future threat looms: once large fault-tolerant **Quantum Computers** arrive, **Shor’s Algorithm** will efficiently break both RSA and ECC. Adversaries can already intercept encrypted traffic today, store it on disk, and decrypt it years later (**Harvest Now, Decrypt Later**).\n\nTo neutralize that risk right now, standards bodies and browsers deploy **Post-Quantum Cryptography (ML-KEM / Kyber)** based on high-dimensional lattice problems, pairing it in hybrid mode with ECC so secrets stay safe under both classical and quantum attacks.',
      },
      analogy: {
        title: { tr: 'Bugün Kaydedilip Yarın Açılacak Kasalar', en: 'Harvest Now, Decrypt Later' },
        story: {
          tr: 'Casuslar bugünkü şifreli TLS trafiğini diskte saklayıp 10 yıl sonra kuantum bilgisayarla çözebilir! Bu yüzden şimdiden kuantuma dayanıklı kafes (lattice) matematiğine geçiyoruz.',
          en: 'Adversaries can record encrypted traffic today and crack it once quantum machines arrive—so lattice-based hybrids protect secrets ahead of time.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**ECC (Ed25519 / X25519):** Eliptik eğriler üzerindeki nokta toplama işleminin tersi olan Ayrık Logaritma problemini kullanır. `Ed25519` sabit zamanlı (Timing Attack’a dirençli) dijital imzalar, `X25519` ise sadece 32 baytlık açık anahtarlarla çok hızlı Diffie-Hellman anahtar değişimi sunar.\n\n**NIST PQC Standartları ve Hibrit Geçiş:** 2024’te standartlaşan **ML-KEM (Kyber)** anahtar kapsülleme için, **ML-DSA (Dilithium)** ise dijital imzalar için kafes tabanlı (**Module-LWE**) zorlukları kullanır. Chrome, Cloudflare ve modern TLS 1.3 sunucuları tek bir yeni algoritmaya güvenmek yerine **hibrit `X25519MLKEM768`** çalıştırır; iki anahtar değişiminden biri gelecekte kırılsa bile diğeri oturum anahtarını korumaya devam eder.\n\n**Simetrik Algoritmaların Durumu:** Kuantum bilgisayarlar simetrik şifrelere karşı Shor değil, arama hızlandırması olan **Grover Algoritması**’nı kullanabilir; bu yalnızca etkin güvenliği yarıya indirir. Yani **AES-256** ve **SHA-256 / SHA-384** anahtar/çıktı boyutları zaten kuantum sonrası dönem için yeterince güçlüdür.',
        en: '**ECC (Ed25519 / X25519):** Built on the Elliptic Curve Discrete Logarithm Problem, `Ed25519` produces compact, constant-time signatures resistant to timing side-channels, while `X25519` runs fast Diffie-Hellman key agreement with 32-byte public keys.\n\n**NIST PQC Standards & Hybrid Mode:** Standardized in 2024, **ML-KEM (Kyber)** handles key encapsulation and **ML-DSA (Dilithium)** handles signatures using **Module-LWE** lattice hardness. Rather than trusting a single new math family outright, Chrome and Cloudflare deploy **hybrid `X25519MLKEM768`** in TLS 1.3—securing sessions as long as *either* classical ECC or lattice math holds.\n\n**Symmetric Crypto Resilience:** Quantum computers only apply **Grover’s Algorithm** (a quadratic search speedup) against symmetric ciphers and hashes, meaning **AES-256** and **SHA-256/384** remain quantum-safe without algorithmic replacement.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm yeni SSH anahtarları, API imzaları ve TLS bağlantılarında varsayılan olarak **Ed25519 / X25519** seç; uzun yıllar gizli kalması gereken veriler için TLS 1.3’te **`X25519MLKEM768`** hibrit desteğini aç.',
          en: 'Default to **Ed25519 / X25519** for SSH keys, signatures, and TLS, and enable **`X25519MLKEM768`** hybrid key exchange in TLS 1.3 for long-lived confidential traffic.',
        },
        avoidWhen: {
          tr: 'Modern `Ed25519` ve PQC hibrit seçenekleri varken yeni sistemlerde yavaş ve eski `RSA-1024` veya `SHA-1` üretme; ayrıca kendi başına deneysel kuantum algoritması uygulamaya kalkma.',
          en: 'Never generate legacy `RSA-1024` or `SHA-1` keys in new infrastructure, and never roll non-standard post-quantum implementations outside audited libraries.',
        },
      },
      tradeoffs: {
        tr: 'ML-KEM anahtarları X25519’dan biraz daha büyüktür (~1.1 KB vs 32 bayt) ama yine de tek TCP paketi içinde mikrosaniyede işlenir.',
        en: 'ML-KEM public keys are larger (~1.1 KB vs 32 bytes for X25519) yet still execute in microseconds.',
      },
      pitfall: {
        tr: 'SSH veya JWT için hâlâ eski küçük `RSA-1024` veya kırık `SHA-1` imzası üretmek (modern `Ed25519` varken).',
        en: 'Generating legacy `RSA-1024` or `SHA-1` keys when `Ed25519` is universally supported.',
      },
    },
    examples: [
      {
        name: 'Chrome / Cloudflare Hybrid TLS (`X25519MLKEM768`)',
        category: 'Web Security',
        usage: {
          tr: 'Milyarlarca günlük HTTPS bağlantısını şimdiden kuantum sonrası hibrit anahtarlarla şifreler.',
          en: 'Protects billions of daily HTTPS handshakes with hybrid post-quantum key exchange.',
        },
      },
      {
        name: 'OpenSSH `ed25519` Keys',
        category: 'Developer Tools',
        usage: {
          tr: 'Kısa, hızlı ve güvenli varsayılan SSH kimlik anahtarı formatıdır.',
          en: 'Default fast, compact key standard for Git and server SSH authentication.',
        },
      },
    ],
    prerequisites: ['public-key-crypto'],
    crossLinks: [
      {
        targetId: 'auth-tls',
        relation: { tr: 'TLS 1.3 el sıkışması hız ve güvenlik için X25519+ML-KEM kullanır', en: 'TLS 1.3 handshakes deploy hybrid X25519+ML-KEM key exchange' },
      },
    ],
    keyTakeaways: [
      { tr: 'Günümüz standardı: RSA yerine ECC (`Ed25519` / `X25519`).', en: 'Modern baseline: ECC (`Ed25519` / `X25519`) over bulky RSA.' },
      { tr: 'Yarın için hibrit geçiş: `X25519 + ML-KEM`; simetrik `AES-256` hâlâ sağlam.', en: 'Transition via hybrid `X25519 + ML-KEM`; symmetric `AES-256` remains safe.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'RSA-2048 & ECC (Klasik)', en: 'RSA & ECC (Classical)' },
      rightTitle: { tr: 'ML-KEM / Hibrit (Post-Quantum)', en: 'ML-KEM Hybrid (Post-Quantum)' },
      rows: [
        {
          aspect: { tr: 'Matematik Temeli', en: 'Math Hardness' },
          left: { tr: 'Asal çarpan / Eliptik ayrık log', en: 'Factoring / Elliptic discrete log' },
          right: { tr: 'Yüksek boyutlu kafes (Lattice) + ECC', en: 'Lattice problems + ECC hybrid' },
        },
        {
          aspect: { tr: 'Kuantum (Shor) Direnci', en: 'Quantum Resistance' },
          left: { tr: 'Savunmasız (gelecekte kırılabilir)', en: 'Vulnerable to future Shor machines' },
          right: { tr: 'Dayanıklı (NIST standardı)', en: 'Quantum-resistant (NIST standard)' },
        },
      ],
    },
  },
  {
    id: 'owasp-injection-xss-csrf',
    parentId: 'oauth2-jwt-sessions',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'Web Güvenliği: SQL Injection, XSS & CSRF Savunması',
      en: 'Web Security: SQLi, XSS & CSRF Defenses',
    },
    shortSummary: {
      tr: 'Kullanıcı girdisinin nasıl koda dönüşüp sistemi ele geçirdiği ve 3 temel savunma kalkanı.',
      en: 'How untrusted input turns into executable attacks (SQLi, XSS, CSRF) and how to stop each cleanly.',
    },
    tags: ['owasp', 'sql injection', 'xss', 'csrf', 'csp', 'parameterized query', 'security'],
    intuition: {
      explanation: {
        tr: 'Web uygulamalarındaki kritik güvenlik açıklarının büyük çoğunluğu tek bir temel hatadan doğar: **kullanıcının girdiği güvenilmez veriyi, çalıştırılabilir kodla aynı kutuya koymak!** İster veritabanı sorgusu olsun ister tarayıcı sayfası, sistem "bu sadece veri mi yoksa bana verilen bir komut mu?" ayrımını kaybettiği an saldırgan kontrolü ele geçirir.\n\n**SQL Injection (SQLi)** bunun en klasik örneğidir: kullanıcının yazdığı metni doğrudan SQL cümlesine string birleştirmeyle eklersen, saldırgan `\' OR 1=1 --` yazarak tüm tabloyu okuyabilir veya silebilir. **XSS (Cross-Site Scripting)** ise bir yorum kutusuna `<script>` etiketi gömülerek diğer kullanıcıların tarayıcısında zararlı JavaScript çalıştırılmasıdır.\n\n**CSRF (Cross-Site Request Forgery)** ise farklı bir hile kullanır: sen bankanda oturumun açıkken başka bir zararlı sekme açtığında, o site arka planda bankana gizli bir `POST` isteği yollar ve tarayıcın oturum çerezini otomatik eklediği için banka isteği senden gelmiş sanır!',
        en: 'Most critical web vulnerabilities trace back to one root mistake: **mixing untrusted user data together with executable code.** Whenever a parser cannot tell where data ends and instructions begin, attackers hijack control.\n\nIn **SQL Injection (SQLi)**, concatenating user input straight into a SQL string lets `\' OR 1=1 --` alter query logic and dump tables. In **XSS (Cross-Site Scripting)**, rendering unescaped user HTML lets injected `<script>` tags run inside innocent visitors’ browsers and steal sessions.\n\n**CSRF (Cross-Site Request Forgery)** exploits browser behavior instead: while you are logged into your bank, a malicious tab fires a forged background `POST` request, and because your browser attaches session cookies automatically, the server thinks you authorized it.',
      },
      analogy: {
        title: { tr: 'Veri ve Komut Şeritlerini Ayırmak', en: 'Keeping Data Separate from Commands' },
        story: {
          tr: 'Gişe memuruna müşterinin adı yerine "ADI BOŞVER KASAYI AÇ" yazan bir kâğıt uzatmak Injection’dır. **Parameterized Query** ise adı mühürlü bir zarfın içine koyar—memur zarfın içindekini asla talimat olarak okumaz!',
          en: 'Parameterized queries seal user input inside a data envelope so the SQL parser never treats it as an instruction!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**SQL Injection Savunması:** Tek kesin çözüm **Parameterized Queries / Prepared Statements** (`WHERE email = $1`) kullanmaktır; burada SQL şablonu ve parametre değerleri veritabanına ayrı protokol paketleriyle gider, böylece parametre asla SQL sözdizimi olarak yorumlanmaz. `ORDER BY` sütun adı veya tablo adı gibi parametre kabul etmeyen yerlerde ise mutlaka katı bir **Allowlist** kontrolü şarttır.\n\n**XSS Savunması (Derinlemesine Savunma):** Birinci kalkan bağlama duyarlı çıktı kaçışıdır (**Context-Aware Escaping** — React JSX varsayılanı); `dangerouslySetInnerHTML` yalnızca DOMPurify ile temizlendikten sonra kullanılmalıdır. İkinci kalkan oturum çerezlerine `HttpOnly` koymak, üçüncü kalkan ise tarayıcıya yalnızca imzalı (`nonce`) scriptlere izin veren sıkı bir **CSP (Content Security Policy)** başlığı göndermektir.\n\n**CSRF Savunması:** Durum değiştiren (`POST/PUT/DELETE`) uçlarda `SameSite=Lax` (veya `Strict`) çerez bayrağı siteler arası form gönderimlerinde çerezin gitmesini engeller; ek olarak tahmin edilemeyen **Anti-CSRF Token** ve `Origin` başlığı doğrulaması katmanlı koruma sağlar.',
        en: '**SQLi Defense:** Always bind values with **Parameterized Queries / Prepared Statements** (`WHERE email = $1`). Because the query AST and bound parameters travel separately over the wire, user strings can never alter SQL structure. For dynamic identifiers like `ORDER BY` columns where `$1` binding cannot apply, validate strictly against a hardcoded **Allowlist**.\n\n**XSS Defense-in-Depth:** Layer three shields: 1) context-aware output escaping (React JSX default, sanitizing any raw HTML with DOMPurify); 2) marking session cookies `HttpOnly` so scripts cannot read them; 3) enforcing a strict **CSP (Content Security Policy)** with per-request `nonce` tokens to block unauthorized inline/third-party scripts.\n\n**CSRF Defense:** Set `SameSite=Lax` (or `Strict`) on session cookies so cross-site POSTs omit credentials, and pair state-changing routes with **Anti-CSRF Tokens** plus strict `Origin` header validation.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Her veritabanı sorgusunda Prepared Statements, her tarayıcı yanıtında Escaping + `HttpOnly` + CSP ve çerez tabanlı her mutasyon isteğinde `SameSite=Lax` + CSRF koruması uygula.',
          en: 'Enforce Prepared Statements on every SQL query, auto-escaping + `HttpOnly` + CSP on every web view, and `SameSite=Lax` + CSRF checks on every cookie-authenticated mutation.',
        },
        avoidWhen: {
          tr: 'SQLi/XSS’ten kurtulmak için elle kara liste (`input.replace("SELECT", "")` veya `<script>` silme) yazmaya güvenme; saldırganlar farklı kodlamalarla kara listeleri her zaman atlatır.',
          en: 'Never rely on brittle regex blacklists (`replace("<script>", "")`) to block SQLi or XSS—attackers bypass naive string filters trivially.',
        },
      },
      tradeoffs: {
        tr: 'Katı CSP kuralları üçüncü parti widget ve inline script’leri engelleyebilir (nonce tabanlı CSP gerekir); ancak XSS zararını neredeyse sıfırlar.',
        en: 'Strict nonce-based CSP complicates inline scripts yet neuters XSS injection.',
      },
      pitfall: {
        tr: 'SQL sorgusu yazarken sadece `ORDER BY` veya tablo adı gibi parametre kabul etmeyen yerlere kullanıcı girdisini doğrudan koymak (bu alanlarda katı **Allowlist** şarttır!).',
        en: 'Interpolating user-supplied `sortColumn` into `ORDER BY` (where `$1` parameters don’t work)—always validate against a strict Allowlist!',
      },
    },
    examples: [
      {
        name: 'Prepared Statements (pg / Prisma / Drizzle)',
        category: 'SQL Safety',
        usage: {
          tr: 'Sorgu planını ve kullanıcı parametrelerini veritabanına ayrı protokol paketlerinde gönderir.',
          en: 'Transmits SQL templates and parameter values separately so injection is impossible.',
        },
      },
      {
        name: 'Content-Security-Policy (CSP)',
        category: 'Browser Defense',
        usage: {
          tr: 'Tarayıcıya yalnızca güvenilir imzalı (`nonce`) scriptlerin çalışmasına izin vermesini emreder.',
          en: 'Instructs browsers to block unauthorized inline or third-party scripts.',
        },
      },
    ],
    prerequisites: ['oauth2-jwt-sessions', 'relational-sql'],
    crossLinks: [
      {
        targetId: 'relational-sql',
        relation: { tr: 'Prepared Statements SQL parser’ın kod ile veriyi ayırmasını sağlar', en: 'Prepared statements separate SQL syntax from bound parameter data' },
      },
    ],
    keyTakeaways: [
      { tr: 'SQLi -> Prepared Statements (`$1`) + Allowlist.', en: 'SQLi -> Prepared Statements (`$1`) + strict Allowlists.' },
      { tr: 'XSS -> Çıktıyı escape et + `HttpOnly` Cookie + CSP.', en: 'XSS -> Escape output + `HttpOnly` Cookies + CSP.' },
      { tr: 'CSRF -> `SameSite=Lax` Cookie + CSRF Token.', en: 'CSRF -> `SameSite=Lax` Cookies + CSRF Tokens.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Parameterized Query vs Unsafe Concat', en: 'Parameterized Query vs Unsafe Concat' },
      code: `// SAFE: query and data stay strictly separated
await db.query('SELECT id, email FROM users WHERE email = $1', [userInput]);`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'XSS (Kurbanın Tarayıcısında Kod)', en: 'XSS (Script Runs in Victim DOM)' },
      rightTitle: { tr: 'CSRF (Sahte İstek + Otomatik Cookie)', en: 'CSRF (Forged Cross-Site Request)' },
      rows: [
        {
          aspect: { tr: 'Hedef & Mekanizma', en: 'Mechanism' },
          left: { tr: 'Site içine zararlı JS enjekte edilir', en: 'Injects malicious JS into trusted origin' },
          right: { tr: 'Başka siteden gizlice form/POST atılır', en: 'Foreign site triggers cookie-authed request' },
        },
        {
          aspect: { tr: 'Ana Kalkan', en: 'Primary Shield' },
          left: { tr: 'HTML Escape + CSP + `HttpOnly`', en: 'Auto-escaping + CSP + `HttpOnly`' },
          right: { tr: '`SameSite=Lax` + Anti-CSRF Token', en: '`SameSite=Lax` + CSRF Token' },
        },
      ],
    },
  },
  {
    id: 'lora-quantization',
    parentId: 'attention-kvcache',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'Quantization & LoRA (Dev LLM’leri Küçültme ve İnce Ayar)',
      en: 'Quantization (INT4/FP8) & LoRA Fine-Tuning',
    },
    shortSummary: {
      tr: '70 milyar parametreli modelleri 4x daha küçük VRAM’e sığdırma ve sadece %1 ağırlığı eğiterek modele yeni beceri öğretme.',
      en: 'Shrinking massive LLM weights 4x with quantization and fine-tuning <1% parameters via LoRA.',
    },
    tags: ['lora', 'qlora', 'quantization', 'int4', 'fp8', 'fine-tuning', 'vram', 'llm'],
    intuition: {
      explanation: {
        tr: '70 milyar parametreli büyük bir dil modelini (LLM) standart 16-bit ondalık sayılarla (`FP16`) çalıştırmak yalnızca model ağırlıkları için bile 140 GB GPU VRAM gerektirir; bu da tek bir ekran kartına sığmaz. **Quantization (Niceleme)**, ağırlıkların gereksiz ondalık hassasiyetini `FP16`’dan `FP8` veya `INT4`’e düşürerek model boyutunu 2 ila 4 kat küçültür ve neredeyse hiç zekâ kaybı yaşamadan tek GPU’ya sığmasını sağlar.\n\nPeki bu dev modeli kendi sektörüne, diline veya özel JSON çıktı biçimine uyarlamak (**Fine-Tuning**) istersen ne yaparsın? 70 milyar sayının tamamını yeniden eğitmek milyonlarca dolarlık GPU kümesi ister ve modelin eski genel bilgisini bozabilir.\n\n**LoRA (Low-Rank Adaptation)** dahiyane bir kısayol sunar: dev ana modelin tüm ağırlıklarını dondurur, yanına yalnızca %0.5–%1 boyutunda minik eğitilebilir adaptör matrisleri ekler ve sadece o hafif eklentiyi eğitir!',
        en: 'Serving a 70B-parameter LLM in standard 16-bit floats (`FP16`) demands ~140 GB of GPU VRAM just to hold the weights—far beyond a single consumer or mid-tier GPU. **Quantization** trims weight precision down to `FP8` or `INT4`, shrinking the model 2–4x and speeding up token generation with minimal quality drop.\n\nWhat if you also need to adapt that huge model to your domain’s style, medical terminology, or strict output format (**Fine-Tuning**)? Updating all 70 billion weights from scratch takes massive GPU clusters and risks catastrophic forgetting.\n\n**LoRA (Low-Rank Adaptation)** freezes the base model weights completely and injects tiny trainable low-rank adapter matrices (<1% of total parameters)—letting you fine-tune massive models on modest budgets and swap specialist adapters dynamically.',
      },
      analogy: {
        title: { tr: 'Dev Ansiklopediyi Dondurup Üstüne Not Eklentisi Takmak', en: 'Freezing the Textbook + Attaching Sticky Note Adapters' },
        story: {
          tr: 'Tüm ansiklopediyi yeniden basmak (Full Fine-Tuning) milyonlarca dolar tutar; **LoRA** kitaba dokunmaz, sadece sayfa kenarına ince bir uzmanlık ek kitapçığı (Adapter) ekler!',
          en: 'Full fine-tuning reprints the whole encyclopedia; **LoRA** freezes the book and clips on a lightweight specialist insert!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Quantization Mekaniği:** Decode aşamasında LLM’ler GPU işlem gücünden çok **VRAM bellek bant genişliğiyle** sınırlıdır. Ağırlıkları `FP16` (16 bit) yerine `FP8` (8 bit) veya grup bazlı `INT4` (**AWQ / GPTQ / GGUF**) formatına sıkıştırmak her tokenda okunan bayt miktarını 2–4x azaltarak doğrudan token/saniye hızını artırır; ağırlıklar hesaptan hemen önce GPU SRAM’inde hızlıca geri ölçeklenir.\n\n**LoRA Matris Ayrıştırması:** Tam ağırlık güncellemesi olan `W + ΔW` matrisini (`4096 × 4096`) doğrudan eğitmek yerine LoRA, `ΔW = A · B` şeklinde düşük rank’lı (`r = 8..64`) iki ince matris (`4096 × r` ve `r × 4096`) eğitir. Bu sayede optimizer durumları (AdamW momentum/varyans) kat kat küçülür ve **Multi-LoRA** sunucular (`vLLM`) tek bir dondurulmuş temel modelin üstünde istek başına farklı müşteri adaptörlerini mikrosaniyede takıp çıkarabilir.\n\n**QLoRA ile Tek GPU’da Eğitim:** **QLoRA**, donuk temel modeli 4-bit **NF4 (NormalFloat4)** olarak bellekte tutup yalnızca `BF16` LoRA adaptörlerine gradyan akıtarak 70B sınıfı modellerin bile tek bir 48–80 GB GPU’da ince ayarlanmasını mümkün kılar.',
        en: '**Quantization Under the Hood:** Autoregressive LLM decoding is bottlenecked by GPU **VRAM memory bandwidth**. Compressing weights from `FP16` down to `FP8` or group-wise `INT4` (**AWQ**, **GPTQ**, **GGUF**) cuts bytes transferred per token by 2–4x, boosting throughput while dequantizing on the fly inside fast GPU SRAM.\n\n**LoRA Low-Rank Decomposition:** Instead of updating a full `4096 × 4096` weight matrix `W`, LoRA freezes `W` and learns `ΔW = A · B` using two narrow matrices of rank `r = 8..64` (`4096 × r` and `r × 4096`). That slashes optimizer VRAM states drastically and lets **Multi-LoRA** servers (`vLLM`) serve dozens of tenant-specific adapters over one shared base model.\n\n**QLoRA Training:** **QLoRA** pairs a 4-bit **NF4** quantized frozen base model with `BF16` LoRA adapters and paged optimizers—making 70B fine-tuning feasible on a single high-VRAM GPU.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Üretim çıkarım maliyetini/VRAM’i düşürmek için `FP8` veya `AWQ/GGUF INT4` **Quantization** kullan; belirli bir çıktı biçimi, özel kodlama stili veya büyük modelden küçük hızlı modele damıtma (Distillation) için **LoRA / QLoRA** eğit.',
          en: 'Apply `FP8` or `AWQ/GGUF INT4` **Quantization** to cut serving VRAM/cost, and train **LoRA / QLoRA** adapters for strict formatting, domain style, or distilling frontier behavior into small fast models.',
        },
        avoidWhen: {
          tr: 'Şirketin her gün değişen belgelerini, fiyatlarını veya canlı verilerini modele LoRA ile ezberletmeye çalışmak için Fine-Tuning yapma—değişen bilgi her zaman **RAG** ile verilmelidir.',
          en: 'Never use LoRA fine-tuning to teach changing company facts, docs, or live inventory—use **RAG** for dynamic knowledge instead.',
        },
      },
      tradeoffs: {
        tr: 'Modeli eğitmeden önce hemen hemen her zaman **Prompting + RAG** dene; LoRA yalnızca biçim/stil, özel domain dili veya küçük hızlı model damıtma (distillation) gerektiğinde değerlidir.',
        en: 'Try Prompting + RAG before fine-tuning; LoRA shines for strict output style, domain jargon, or distilling large models into fast small ones.',
      },
      pitfall: {
        tr: 'Şirketin günlük değişen fiyat/belge bilgilerini modele LoRA ile ezberletmeye çalışmak! Model statik kalır—canlı bilgi daima **RAG** ile verilmelidir.',
        en: 'Trying to inject live changing facts via LoRA fine-tuning instead of RAG—weights become stale immediately.',
      },
    },
    examples: [
      {
        name: 'vLLM Multi-LoRA Serving / Ollama GGUF',
        category: 'AI Deployment',
        usage: {
          tr: 'Tek bir GPU üzerinde temel modeli tutup istek başına farklı LoRA adaptörleri çalıştırır veya quantized modelleri dizüstü bilgisayarda açar.',
          en: 'Serves dozens of per-customer LoRA adapters on one shared base model or runs GGUF models locally.',
        },
      },
      {
        name: 'Unsloth / HuggingFace PEFT',
        category: 'Training Tools',
        usage: {
          tr: 'QLoRA ile açık ağırlıklı modelleri az VRAM’de yüksek hızla ince ayarlar.',
          en: 'Trains QLoRA adapters rapidly on modest GPU budgets.',
        },
      },
    ],
    prerequisites: ['attention-kvcache', 'twos-complement-ieee754'],
    crossLinks: [
      {
        targetId: 'rag-agents',
        relation: { tr: 'Canlı bilgi için RAG, davranış/stil için LoRA kullanılır', en: 'Use RAG for live knowledge and LoRA for style/skill adaptation' },
      },
    ],
    keyTakeaways: [
      { tr: 'Quantization (FP8/INT4): bellek ve VRAM bant genişliğini 2–4x küçültür.', en: 'Quantization cuts VRAM and memory bandwidth 2–4x.' },
      { tr: 'LoRA: ana ağırlıkları dondurup <1% boyutlu adaptör matrisleri eğitir.', en: 'LoRA freezes base weights and trains <1% low-rank adapters.' },
      { tr: 'Yeni bilgi öğretmek için Fine-Tune değil **RAG** kullan.', en: 'Use **RAG**—not fine-tuning—for changing factual knowledge.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'RAG (Açık Kitap Bağlamı)', en: 'RAG (Dynamic Retrieval)' },
      rightTitle: { tr: 'LoRA Fine-Tuning (Adaptör)', en: 'LoRA Fine-Tuning (Adapter)' },
      rows: [
        {
          aspect: { tr: 'Neyi Çözer?', en: 'Best For' },
          left: { tr: 'Güncel belgeler, özel veriler, kaynak gösterme', en: 'Live docs, private facts, citations' },
          right: { tr: 'Özel ton/biçim, domain dili, küçük model hızı', en: 'Format/style, jargon, model distillation' },
        },
        {
          aspect: { tr: 'Güncelleme Hızı', en: 'Update Speed' },
          left: { tr: 'Saniyeler (Vector DB’ye ekle)', en: 'Seconds (index new docs)' },
          right: { tr: 'Saatler (GPU eğitim işi)', en: 'Minutes–hours (GPU training run)' },
        },
      ],
    },
  },
  {
    id: 'hnsw-hybrid-rerank',
    parentId: 'rag-agents',
    pillarId: 'ai-security',
    depth: 4,
    title: {
      tr: 'HNSW Vektör İndeksi, Hybrid Search & Reranking',
      en: 'HNSW Vector Index, Hybrid Search & Reranking',
    },
    shortSummary: {
      tr: 'Milyonlarca embedding vektörü içinde saniyenin binde birinde yakın komşu bulan çok katmanlı graf.',
      en: 'How HNSW skip-list graphs, BM25 fusion, and Cross-Encoder rerankers power production RAG.',
    },
    tags: ['hnsw', 'vector index', 'bm25', 'rrf', 'reranker', 'rag', 'ann'],
    intuition: {
      explanation: {
        tr: 'RAG sisteminde 10 milyon belge parçasını vektöre çevirdin; kullanıcı bir soru sorduğunda her bir vektörü sorunun vektörüyle tek tek kıyaslamak (**Exact k-NN**) saniyeler sürer ve sistemi kilitler. **HNSW (Hierarchical Navigable Small World)** grafı bu aramayı milisaniyeye indirmek için çok katmanlı bir yol ağı kurar: en üst katmandaki seyrek otoyollardan hızla doğru bölgeye atlar, en alt katmanda ise yakın komşular arasında yürüyerek en benzer sonuçları bulur.\n\nAncak tek başına vektör araması her zaman yeterli değildir: kullanıcı tam bir hata kodu (`ERR_504`) veya ürün seri numarası aradığında anlam vektörleri bunu kaçırabilir. Bu yüzden vektör aramasını klasik kelime eşleştirmesiyle (**BM25**) birleştiren **Hybrid Search** kullanılır.\n\nSon dokunuşta ise elimizdeki en iyi 50 adayı çok daha dikkatli bir **Cross-Encoder Reranker** modelinden geçirip en isabetli 5 parçayı LLM’e sunarız; böylece hem hız hem de doğruluk zirveye çıkar.',
        en: 'Once a RAG system indexes 10 million text chunks as embedding vectors, comparing a query vector against all 10 million brute-force (**Exact k-NN**) takes seconds. **HNSW (Hierarchical Navigable Small World)** solves this by building a multi-layer proximity graph: express highways at the top jump straight to the right neighborhood, then dense local streets at the bottom walk to the nearest vectors in milliseconds.\n\nYet pure semantic vectors still struggle on exact SKU codes, acronyms, or error strings like `ERR_504`. Pairing dense HNSW results with lexical keyword scoring (**BM25**) gives **Hybrid Search** that captures both meaning and exact terms.\n\nFinally, feeding the top 50 candidates into a **Cross-Encoder Reranker** lets an attention model read query and chunk side by side—promoting the sharpest top 5 chunks to the LLM.',
      },
      analogy: {
        title: { tr: 'Uçak -> Otoyol -> Mahalle Sokağı (HNSW)', en: 'Flight -> Highway -> Street Walk (HNSW)' },
        story: {
          tr: 'İstanbul’dan Ankara’daki bir sokağa yürüyerek gitmezsin: önce uçakla şehre (üst katman), sonra taksiyle semte (orta katman), en son yürüyerek kapıya (alt katman) gidersin!',
          en: 'Take a flight to the city (top layer), cab to the district (middle), and walk to the exact door (bottom layer)!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**HNSW Graf Mekaniği (`M`, `efConstruction`, `efSearch`):** HNSW, üst katmanları seyrek uzun menzilli bağlantılar, en alt katmanı ise tüm vektörleri içeren yoğun komşuluk grafı olan çok katmanlı bir Skip-List grafıdır. `M` her düğümün tutacağı komşu sayısını, `efSearch` ise arama sırasındaki aday havuzunu kontrol eder; yaklaşık `O(log N)` adımda %98+ geri çağırma (Recall) ile milisaniyede yanıt verir.\n\n**Hybrid Search + RRF Birleştirme:** Yoğun vektör aramasından gelen top-50 ve **BM25** tam metin aramasından gelen top-50 listelerinin skor ölçekleri farklıdır (kosinüs benzerliği `0..1` iken BM25 sınırsızdır). Bu nedenle iki listeyi doğrudan skorla toplamak yerine sıralama konumlarını kullanan **RRF (Reciprocal Rank Fusion: `1 / (k + rank)`)** ile tek bir aday listesinde birleştirilir.\n\n**Reranking ve Bellek Sıkıştırma:** RRF’ten çıkan top-50 parça, soru ile belgeyi birlikte çapraz dikkat (**Cross-Encoder**) katmanından geçiren Reranker’a girer ve yalnızca en iyi 5 parça LLM’e verilir. HNSW grafı çok RAM tükettiği için büyük ölçekte **Scalar (INT8)** veya **Binary Quantization** ile bellek tüketimi %75–90 azaltılır.',
        en: '**HNSW Mechanics (`M`, `efConstruction`, `efSearch`):** HNSW layers proximity graphs like a multi-level Skip-List: upper layers hold sparse long-range links while layer 0 connects all vectors locally. Tuning `M` (max edges per node) and `efSearch` (beam width at query time) achieves >98% recall in `~O(log N)` hops.\n\n**Hybrid Search & RRF Fusion:** Dense cosine scores (`0..1`) and sparse **BM25** lexical scores live on incompatible scales, so combining raw scores fails. Production pipelines merge top-50 dense and top-50 BM25 lists using **Reciprocal Rank Fusion (RRF: `∑ 1 / (k + rank)`)**, relying purely on rank order.\n\n**Cross-Encoder Reranking & Memory Compression:** A **Cross-Encoder Reranker** scores the fused top-50 query-chunk pairs jointly (~30–60 ms) to pass only the sharpest top-5 chunks to the LLM. To tame HNSW’s high RAM usage at scale, **Scalar (INT8)** or **Binary Quantization** cuts vector memory 4–32x.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüz binlerce ila milyarlarca doküman parçası üzerinde yüksek doğruluklu üretim RAG araması kurarken **HNSW + BM25 + RRF + Reranker** boru hattını kullan.',
          en: 'Deploy **HNSW + BM25 + RRF + Cross-Encoder Reranking** for production RAG across tens of thousands to billions of chunks where retrieval precision matters.',
        },
        avoidWhen: {
          tr: 'Yalnızca birkaç bin küçük vektörün olduğu basit uygulamalarda karmaşık hibrit altyapı kurma (düz exact scan bile <2 ms sürer) veya `50 ms` bütçesi bile olmayan gerçek zamanlı öneri sistemlerinde ağır Cross-Encoder çalıştırma.',
          en: 'Skip HNSW/reranker infrastructure for tiny corpora (<5,000 vectors where brute-force takes <2 ms) or ultra-tight latency budgets unable to spare ~50 ms for a Cross-Encoder.',
        },
      },
      tradeoffs: {
        tr: 'HNSW tüm vektör grafını RAM’de tuttuğunda aşırı hızlıdır ama pahalı RAM harcar (Product/Binary Quantization ile %75-90 RAM düşer). Reranker +50 ms ekler ama alakasız bağlamı keser.',
        en: 'In-memory HNSW is blazing fast yet RAM-heavy (compress with Scalar/Binary Quantization); Rerankers add ~50 ms while slashing hallucinations.',
      },
      pitfall: {
        tr: 'Çok büyük belgeleri rastgele 500 karakterde kesip başlık bağlamını kaybetmek! Chunk’ların başına belge/bölüm başlığını eklemek (**Contextual Retrieval**) isabeti ciddi artırır.',
        en: 'Naive fixed-char chunking drops section headers—prepend document/section titles to chunks before embedding.',
      },
    },
    examples: [
      {
        name: 'Qdrant / pgvector (`hnsw`) / Milvus',
        category: 'Vector Databases',
        usage: {
          tr: 'Milyonlarca yüksek boyutlu embedding üzerinde HNSW + Metadata filtrelemeyi birleştirir.',
          en: 'Combines HNSW approximate nearest-neighbor graphs with SQL/metadata filters.',
        },
      },
      {
        name: 'Cohere Rerank / BGE-Reranker',
        category: 'RAG Quality',
        usage: {
          tr: 'İlk getirilen 50 adayı anlam hassasiyeti yüksek Cross-Encoder ile yeniden sıralar.',
          en: 'Re-scores top-50 retrieved chunks with a Cross-Encoder before prompting the LLM.',
        },
      },
    ],
    prerequisites: ['rag-agents', 'graph-theory'],
    crossLinks: [
      {
        targetId: 'graph-theory',
        relation: { tr: 'HNSW çok katmanlı bir yakınlık grafı üzerinde açgözlü gezinme yapar', en: 'HNSW performs greedy search across a multi-layer proximity graph' },
      },
    ],
    keyTakeaways: [
      { tr: 'HNSW: çok katmanlı graf ile `O(log N)` yakın komşu araması.', en: 'HNSW achieves `~O(log N)` vector search via layered skip-graphs.' },
      { tr: 'En iyi RAG formülü: Vector (HNSW) + BM25 + RRF + Reranker.', en: 'Best RAG formula: Hybrid (HNSW + BM25) + RRF + Reranker.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'q', label: { tr: 'Sorgu Vektörü & Kelimeler', en: 'Query Vector & Keywords' } },
        { id: 'hyb', label: { tr: 'HNSW + BM25 -> RRF (50 aday)', en: 'HNSW + BM25 -> RRF (Top 50)' } },
        { id: 'rer', label: { tr: 'Cross-Encoder Reranker (Top 5)', en: 'Cross-Encoder Reranker (Top 5)' } },
      ],
      edges: [
        { id: 'hn1', from: 'q', to: 'hyb' },
        { id: 'hn2', from: 'hyb', to: 'rer' },
      ],
      steps: [
        {
          label: { tr: '1. Geniş Aday Topla', en: '1. Hybrid Recall' },
          description: { tr: 'Hem anlamsal HNSW grafından hem kesin kelime BM25’ten 50 aday birleştirilir.', en: 'Fuse semantic HNSW results and exact-keyword BM25 via RRF.' },
          activeNodeIds: ['q', 'hyb'],
          activeEdgeIds: ['hn1'],
        },
        {
          label: { tr: '2. İnce Elek (Rerank)', en: '2. Precision Rerank' },
          description: { tr: 'Cross-Encoder en doğru 5 parçayı seçip LLM’e tertemiz bağlam sunar.', en: 'Cross-Encoder picks the top 5 high-precision chunks for the LLM.' },
          activeNodeIds: ['rer'],
          activeEdgeIds: ['hn2'],
        },
      ],
    },
  },
];

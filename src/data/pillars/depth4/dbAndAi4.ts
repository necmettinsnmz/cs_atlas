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
        tr: 'Bir telefon rehberi `(Soyad, Ad)` sırasıyla dizilmişse, yalnızca Soyad ile ya da `Soyad + Ad` ile arama yaptığında aradığın kişiyi saniyeler içinde bulursun. Ancak rehberi açıp "Soyadını boşver, bana bütün `Ad = Ali` kayıtlarını bul" dersen indeks en soldaki sütuna göre sıralı olduğu için rehberi baştan sona taramak zorunda kalırsın.\n\nİkinci büyük hız sırrı ise **Covering Index (Kapsayan İndeks)** fikridir. Normalde bir indeks sana aradığın satırın yerini gösterir; ardından veritabanı o satırdaki diğer bilgileri okumak için asıl büyük tabloya ikinci bir yolculuk daha yapar.\n\nEğer sorgunun ihtiyaç duyduğu birkaç küçük sütunu da doğrudan indeksin kendi yapraklarının içine yazarsan, veritabanı asıl tabloya hiç uğramadan cevabı doğrudan indeksten alıp döner ve disk okuma maliyetini kat kat düşürür.',
        en: 'Suppose a phonebook is sorted strictly by `(LastName, FirstName)`. Searching by `LastName` alone or by `LastName + FirstName` jumps straight to the right page. Yet asking for everyone with `FirstName = "John"` ignores the leftmost key and forces you to scan the entire directory cover-to-cover.\n\nA second major speedup comes from **Covering Indexes**. Normally, finding a key in an index still requires a second trip to the main table pages to read the rest of the columns.\n\nBy storing those extra needed columns right inside the index itself, the database answers the whole query straight from the index without ever visiting the main table—cutting disk reads dramatically.',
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
        tr: '**ESR Sütun Sıralama Kuralı (Equality, Sort, Range):** Bileşik indeks tasarlarken **Leftmost Prefix Rule** gereği sütunları **Equality (`=`)** -> **Sort (`ORDER BY`)** -> **Range (`>`, `<`, `BETWEEN`)** sırasıyla diz. Çok kiracılı bir sistemde `INDEX (tenant_id, created_at DESC)` kurulduğunda, belirli bir `tenant_id` içindeki satırlar zaten tarih sırasındadır; motor hem filtreler hem ekstra bellek sıralaması (`Sort`) yapmadan ilk 20 satırı anında çeker.\n\n**`INCLUDE` Sütunları ve Visibility Map ile `Heap Fetches: 0`:** PostgreSQL’de `CREATE INDEX ... INCLUDE (col1, col2)` anahtar olmayan sütunları yalnızca B+Tree yaprak sayfalarına yerleştirerek iç düğümlerin yüksek fanout değerini korur. Gerçek bir **Index-Only Scan**’in ana tabloya hiç inmemesi (`Heap Fetches: 0`) için sayfaların tüm işlemlere görünür olduğunu işaretleyen **Visibility Map** bitlerinin `Autovacuum` tarafından güncel tutulması gerekir.\n\n**Okuma Hızı vs İndeks Şişmesi ve HOT Güncelleme Etkisi:** Sıcak listeleme ekranlarında Covering Index rastgele disk I/O’sunu ve Buffer Pool baskısını 3–10 kat düşürür. Buna karşılık her ekstra `INCLUDE` sütunu indeksi büyütür ve sık değişen bir sütunu indekse eklemek PostgreSQL’in **HOT (Heap-Only Tuple)** yerinde güncelleme optimizasyonunu devre dışı bırakabilir.',
        en: '**The ESR Column Ordering Rule (Equality, Sort, Range):** Under the **Leftmost Prefix Rule**, order composite index keys with **Equality (`=`)** predicates first, **Sort (`ORDER BY`)** second, and **Range (`>`, `<`, `BETWEEN`)** last—such as `(tenant_id, created_at DESC)`. Filtering by `tenant_id` lands directly on pre-sorted rows so `LIMIT 20` stops without an extra `Sort` operator.\n\n**`INCLUDE` Payloads & Visibility Map for Zero-Heap Scans:** PostgreSQL’s `INCLUDE (total_cents, status)` embeds non-key columns strictly inside B+Tree leaf pages, keeping internal node fanout intact. Achieving true `Heap Fetches: 0` **Index-Only Scans** also requires the table’s **Visibility Map** to stay clean via `Autovacuum` so MVCC visibility needs no heap lookup.\n\n**Index Bloat & HOT Update Tradeoffs:** On high-QPS dashboards, Covering Indexes cut random I/O and Buffer Pool churn 3–10x. However, including frequently mutated columns bloats index pages and disables PostgreSQL **HOT (Heap-Only Tuple)** updates.',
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
        tr: 'Bir hastanenin nöbet sisteminde kesin bir kural vardır: "Acilde aynı anda en az 1 doktor nöbetçi kalmalıdır." Şu an Ali ve Veli nöbette, yani sistemde 2 doktor aktif. Tam aynı milisaniyede Ali ve Veli ikisi birden uygulamadan "Nöbetten Çık" düğmesine basıyor.\n\nİki istek de aynı anlık fotoğrafa baktığı için aynı anda "Şu an 2 doktor var, biri çıkarsa 1 kalır, sorun yok!" kararını veriyor. Ardından Ali yalnızca **kendi satırını**, Veli ise yalnızca **kendi satırını** pasif yapıyor.\n\nİkisi aynı satıra dokunmadığı için sıradan satır çakışma kontrolleri hiçbir uyarı vermez ve iki işlemi de onaylar; sonuçta acilde **0 doktor** kalır! Ortak bir koşulu okuyup birbirinden farklı satırlara yazarak iş kuralını bozan bu sinsi yarış hatasına **Write Skew** denir.',
        en: 'Consider a hospital scheduling rule: "At least 1 doctor must remain on call at all times." Currently both Alice and Bob are on call (count = 2). At the exact same millisecond, both tap "Leave Shift" in the app.\n\nLooking at the same clean snapshot, both transactions conclude "2 doctors are on call right now, so dropping to 1 is safe!" Then Alice modifies **only her own row**, while Bob modifies **only his own row**.\n\nBecause they never wrote to the same row, ordinary write-conflict checks notice zero overlap and commit both—leaving **0 doctors on call!** That subtle race where concurrent transactions share a read condition yet break an invariant across separate rows is called **Write Skew**.',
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
        tr: '**First-Committer-Wins Sınırı ve Read-Set İhlali:** MVCC `Repeatable Read` (Snapshot Isolation) yalnızca iki işlemin **aynı satıra** yazdığı durumlarda **First-Committer-Wins** kuralıyla birini iptal eder. Write Skew senaryosunda ise işlemler aynı okuma kümesini (**Read Set / Predicate**) paylaşıp kesişmeyen satırlara yazdığı için yazma-yazma çakışma kontrolünü sessizce aşar.\n\n**PostgreSQL SSI (`SERIALIZABLE`) ve SIREAD Döngü Tespiti:** **Serializable Snapshot Isolation (SSI)** okuyucuları bloklamadan işlemlerin okuduğu aralıkları hafif **SIREAD** kilitleriyle izler. Eşzamanlı işlemler arasındaki okuma-yazma (`rw-antidependency`) kenarları tehlikeli bir döngü oluşturduğu anda motor bir işlemi `SQLSTATE 40001 (serialization_failure)` hatasıyla geri alır; uygulama katmanı bu hatayı yakalayıp **Retry** döngüsüyle işlemi yineler.\n\n**`SELECT ... FOR UPDATE` vs Ortak Kilit Satırı:** Alternatif olarak aday satırlar `SELECT ... FOR UPDATE` ile baştan kilitlenebilir; ancak bu yöntem henüz var olmayan yeni satır eklemelerini (**Phantom**) korumaz. Çoklu satır kotalarında en kesin kilit deseni, nöbetçi sayısını tutan tek bir ortak ebeveyn satırı (`shift_summary`) üzerinden çakışmayı aynı satıra toplamaktır.',
        en: '**Why First-Committer-Wins Misses Disjoint-Row Races:** MVCC Snapshot Isolation (`Repeatable Read`) enforces **First-Committer-Wins** only when two transactions mutate the *same* row. In Write Skew, transactions invalidate each other’s read predicate while writing to disjoint tuples, slipping past write-write checks.\n\n**PostgreSQL SSI (`SERIALIZABLE`) & SIREAD Cycle Detection:** **Serializable Snapshot Isolation (SSI)** tracks read ranges with lightweight non-blocking **SIREAD** predicate locks. Whenever `rw-antidependency` edges form a dangerous cycle, the engine aborts one transaction with `SQLSTATE 40001 (serialization_failure)`, which the client cleanly **retries**.\n\n**`SELECT ... FOR UPDATE` vs Materialized Conflict Rows:** Locking existing candidates upfront via `SELECT ... FOR UPDATE` stops edits on matched rows, yet cannot lock non-existent **Phantom** inserts. For strict multi-row quotas, pair `SERIALIZABLE` retries with a shared parent summary row (`shift_summary`) to force deterministic conflict serialization.',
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
        tr: 'Bir e-ticaret uygulamasında ürün güncellendiğinde bu değişikliğin arama motoruna, önbelleğe ve raporlama deposuna da yansıması gerekir. Uygulama kodundan üç farklı sisteme art arda yazmaya kalkarsan, ikincisi başarılı olup üçüncüsü ağ hatasına takıldığında sistemler birbiriyle kalıcı olarak çelişmeye başlar.\n\nBaşka bir yaklaşım olan "Her 5 saniyede bir veritabanına yeni değişenleri sor" yöntemi ise hem ana veritabanına sürekli sorgu yükü bindirir hem de tamamen silinen kayıtları yakalayamaz.\n\n**CDC (Change Data Capture)** çok daha temiz bir yol izler: veritabanına dışarıdan soru sormak yerine doğrudan veritabanının kendi iç değişiklik akışının ucuna oturur; onaylanan her ekleme, güncelleme ve silme olayını sıfır ek sorgu yüküyle diğer sistemlere aktarır.',
        en: 'When a product record changes in your primary store, search indexes, caches, and analytics warehouses often need the update too. Writing sequentially from application code to three separate systems is fragile—whenever the third call fails after the first two succeeded, data drifts permanently out of sync.\n\nPolling the database every few seconds for recently updated rows adds continuous query overhead to your primary engine and still misses hard row deletions completely.\n\n**CDC (Change Data Capture)** solves this cleanly by listening directly to the database’s own internal commit stream: every committed insert, update, and delete flows downstream automatically with zero extra query load.',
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
        tr: '**Logical Log Streaming (`pgoutput` / Binlog) ve LSN Takibi:** **Debezium**, PostgreSQL’in **Logical Replication Slot (`pgoutput`)** kanalına veya MySQL’in **Binlog** akışına bağlanır. Başlangıçta tablonun tutarlı ilk görüntüsünü (**Initial Snapshot**) aldıktan sonra kaldığı **LSN (Log Sequence Number)** konumundan itibaren yalnızca `COMMIT` edilmiş olayları (`before`/`after` zarfı olarak) Kafka topic’lerine aktarır.\n\n**Transactional Outbox ile Dual Write Sorununu Çözme:** Mikroservislerde "veritabanına yazdım ama Kafka’ya gönderemedim" yarışını ortadan kaldırmak için iş değişikliğiyle aynı yerel ACID transaction içinde bir `outbox` tablosuna satır eklenir. Debezium bu `outbox` eklemelerini WAL üzerinden okuduğu için veritabanı durumuyla olay akışı matematiksel olarak senkron kalır.\n\n**Schema Registry Evrimi ve Replication Slot Disk Taşması Riski:** Tüketicileri bozmadan kolon eklemek için **Schema Registry (Avro/Protobuf)** kullanılır. Operasyonel tarafta en kritik kural ise **Replication Slot Lag** alarmı kurmaktır; durmuş veya unutulmuş bir slot PostgreSQL’in eski WAL dosyalarını silmesini engellediğinden disk %100 dolup tüm yazmaları kilitleyebilir.',
        en: '**Logical Log Streaming (`pgoutput` / Binlog) & LSN Tracking:** **Debezium** attaches to PostgreSQL **Logical Replication Slots (`pgoutput`)** or MySQL’s **Binlog**. After taking an initial consistent snapshot, it streams committed `before`/`after` row payloads from the tracked **LSN (Log Sequence Number)** straight into Kafka topics without touching query execution.\n\n**Eliminating Dual Writes via Transactional Outbox:** Rather than risking **Dual Write** splits between DB commits and message brokers, services append domain events to an `outbox` table inside the same local ACID transaction. Debezium tails `outbox` rows directly from WAL so state and events never diverge.\n\n**Schema Evolution & Replication Slot WAL Retention:** Pair streams with a **Schema Registry** (Avro/Protobuf) for safe column evolution, and monitor **Replication Slot Lag** tightly—an inactive or orphaned slot pins WAL segments on disk until primary storage fills to 100% and halts all writes.',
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
        tr: 'Sitenin önündeki önbelleği kurdun, fakat kötü niyetli bir bot sistemde **hiç var olmayan** milyonlarca sahte kullanıcı kimliği istemeye başladı. Sahte kimlik önbellekte bulunamadığı için istek veritabanına iniyor; veritabanında da olmadığı için önbelleğe hiçbir şey yazılmıyor ve bir sonraki sahte istek yeniden veritabanını vuruyor!\n\nÖnbelleği tamamen boşa düşüren bu duruma **Cache Penetration** denir. 100 milyon geçerli kimliğin tamamını bellekte koca bir liste olarak saklamak çok pahalıdır; peki çok az yer kaplayarak "Bu kimlik kesinlikle yok!" cevabını nasıl verebilirsin?\n\n**Bloom Filter**, tam bu iş için üretilmiş minik bir bit kontrol listesidir: her kaydı yalnızca birkaç bitlik işarete çevirir ve sana şu garantiyi sunar—eğer işaretlerden biri eksikse kayıt **%100 yoktur** (hemen reddet), yalnızca "belki vardır" dediğinde veritabanına bak.',
        en: 'Suppose you put a fast cache in front of your database, and a bot starts requesting millions of **non-existent** user IDs. Every probe misses the cache, misses the database, caches nothing, and hits the database again on the next call—bypassing your cache completely (**Cache Penetration**).\n\nStoring all 100 million valid keys in a full RAM lookup table just to reject fake IDs wastes gigabytes of memory.\n\nA **Bloom Filter** solves this in a tiny sliver of memory using a compact checklist of bits. It never says "maybe no" when an item exists: either an ID is **100% absent** (block it instantly before touching storage!) or **possibly present** (let the rare check pass through safely).',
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
        tr: '**`m`-Bit Dizisi, `k` Bağımsız Hash ve Bellek Matematiği:** Standart bir Bloom Filter, başlangıçta `0` olan `m` bitlik bir dizi ile birbirinden bağımsız `k` adet hızlı hash fonksiyonundan (ör. xxHash, MurmurHash) oluşur. Her anahtar eklendiğinde `k` bit konumunun tamamı `1` yapılır; 100 milyon anahtarı yalnızca **%1 yanlış pozitif (False Positive)** oranıyla temsil etmek için öğe başına ~9.6 bit, yani toplamda yalnızca **~120 MB RAM** yeterlidir.\n\n**Sıfır False Negative Garantisi ve Kontrollü Geçiş:** Sorgulanan anahtarın `k` bitinden tek biri bile `0` ise o anahtarın daha önce hiç eklenmediği **%100 kesindir**; istek veritabanına veya RocksDB SSTable disk dosyasına hiç inmeden reddedilir. Tümü `1` olduğunda oluşan ~%1 yanlış pozitifler güvenli biçimde depolamaya düşerek doğrulanır.\n\n**Silme Kısıtı ve Counting / Cuckoo Filter Alternatifleri:** Birden çok anahtar aynı bit konumlarını paylaşabileceği için tek bir biti `0` yapmak başka öğeleri bozar; bu nedenle standart Bloom Filter’da **silme (`DELETE`) desteklenmez**. Öğe silme gerektiğinde sayaçlı **Counting Bloom Filter** veya parmak izi tablosu kullanan **Cuckoo Filter** tercih edilir.',
        en: '**`m`-Bit Array Sizing, `k` Independent Hashes & RAM Math:** A Bloom Filter pairs an `m`-bit zero-initialized array with `k` fast independent hash functions (e.g., xxHash, MurmurHash). Inserting an element flips all `k` positions to `1`; indexing 100 million keys at a **1% False Positive** rate requires only ~9.6 bits per key—fitting the entire filter in **~120 MB of RAM**.\n\n**Zero False Negatives & Safe Fallthrough:** On lookup, if *any* of the `k` bits equals `0`, the key was **100% never inserted**, short-circuiting immediately before DB queries or LSM-Tree SSTable reads. When all `k` bits are `1`, the ~1% false positives fall through safely to authoritative storage.\n\n**Why Standard Bloom Filters Cannot Delete:** Because distinct keys collide on shared bit slots, clearing a bit back to `0` would introduce false negatives for other keys. Whenever deletions are required, deploy a **Counting Bloom Filter** or **Cuckoo Filter**.',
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
        tr: 'Uzun yıllar internet güvenliği dev asal sayıları çarpıp geri ayırmanın zorluğuna dayandı, ancak güvenli kalabilmek için çok büyük ve yavaş anahtarlar üretmek gerekiyordu. Modern sistemler aynı korumayı çok daha küçük anahtarlarla ve kat kat yüksek hızla sağlayan eğri tabanlı matematiğe (**ECC**) geçti.\n\nAncak ufukta yeni bir tehdit belirdi: gelecekte yeterince güçlü kuantum bilgisayarlar inşa edildiğinde, bugün kullandığımız açık anahtar algoritmalarının tamamını kısa sürede çözebilecekler. Bu yüzden "Bugün şifreli iletişimi kaydet, yıllar sonra kuantum makineyle aç" tehlikesi şimdiden gerçek bir risktir.\n\nBu tehlikeye karşı kriptograflar, kuantum bilgisayarların bile çözemediği çok boyutlu kafes problemlerine dayanan yeni nesil **Kuantum Sonrası Kriptografi** yöntemlerini bugünkü algoritmalarla yan yana bağlayarak şimdiden kalıcı koruma kuruyor.',
        en: 'For decades, internet security relied on factoring huge prime numbers, requiring bulky keys that slowed handshakes down. Modern systems shifted to compact curve-based math (**ECC**) that achieves equivalent protection with tiny keys at a fraction of the compute cost.\n\nYet a future threat looms: once large fault-tolerant quantum computers exist, they will break today’s classic public-key math. Adversaries can already intercept encrypted traffic today, store it away, and unlock it years from now once hardware catches up.\n\nTo neutralize that risk today, cryptographers pair classical curves alongside **Post-Quantum Cryptography** built on high-dimensional lattice problems—protecting secrets against both current hackers and future quantum machines.',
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
        tr: '**Sabit Zamanlı Eliptik Eğri Kriptografisi (`Ed25519` & `X25519`):** Eski **RSA-2048/4096** yerine geçen **ECC**, eğri üzerindeki Ayrık Logaritma zorluğunu 256-bit anahtarlarla sunar. `Ed25519` zamanlama yan kanal saldırılarına (Timing Attack) karşı sabit zamanlı dijital imza üretirken, `X25519` yalnızca 32 baytlık açık anahtarla çok hızlı Diffie-Hellman anahtar değişimi yapar.\n\n**NIST PQC Standartları (`ML-KEM`, `ML-DSA`) ve Hibrit `X25519MLKEM768`:** Gelecekteki kuantum bilgisayarların **Shor Algoritması** ile RSA ve ECC’yi kırmasına karşı 2024’te standartlaşan **ML-KEM (Kyber)** ve **ML-DSA (Dilithium)**, yüksek boyutlu kafes (**Module-LWE**) zorluğuna dayanır. Chrome ve Cloudflare tek yeni algoritmaya güvenmek yerine TLS 1.3’te **hibrit `X25519MLKEM768`** çalıştırır; iki yöntemden biri gelecekte zayıflasa bile oturum anahtarı korunur.\n\n**Grover Algoritması Karşısında `AES-256` ve `SHA-256` Dayanıklılığı:** Kuantum bilgisayarlar simetrik şifrelere ve özet fonksiyonlarına Shor değil, yalnızca arama hızlandırması sağlayan **Grover Algoritması** uygulayabilir; bu da etkin bit güvenliğini yarıya indirir. Dolayısıyla **AES-256** ve **SHA-256 / SHA-384** zaten kuantum sonrası dönem için güvenli kalmaya devam eder.',
        en: '**Constant-Time Elliptic Curves (`Ed25519` & `X25519`):** Replacing bulky **RSA-2048/4096**, **ECC** achieves 128-bit classical security in 256-bit keys via the Elliptic Curve Discrete Logarithm Problem. `Ed25519` executes constant-time signatures immune to timing side-channels, while `X25519` performs fast Diffie-Hellman key exchange with 32-byte public keys.\n\n**NIST Lattice Standards (`ML-KEM`, `ML-DSA`) & Hybrid TLS:** To defeat **Shor’s Algorithm** on future quantum hardware, NIST standardized **ML-KEM (Kyber)** for key encapsulation and **ML-DSA (Dilithium)** for signatures using **Module-LWE** lattice hardness. Chrome and Cloudflare deploy **hybrid `X25519MLKEM768`** in TLS 1.3 so session keys stay secure as long as *either* classical ECC or lattice math holds.\n\n**Symmetric & Hash Resilience Under Grover’s Algorithm:** Quantum machines can only apply **Grover’s Algorithm** (a quadratic search speedup) against symmetric ciphers and hashes, halving effective bit strength. As a result, **AES-256** and **SHA-256/384** remain post-quantum safe without changing algorithms.',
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
        tr: 'Web uygulamalarındaki kritik güvenlik açıklarının büyük çoğunluğu tek bir kök hatadan doğar: **kullanıcıdan gelen güvenilmez metni, sistemin çalıştırılabilir komutlarıyla aynı kutuya koymak!** Sistem "bu yalnızca bir veri parçası mı, yoksa bana verilen yeni bir talimat mı?" ayrımını kaybettiği an saldırgan kontrolü ele geçirir.\n\nVeritabanı sorgusu metin birleştirmeyle kurulduğunda saldırgan sorgunun yapısını bozarak tüm tabloları okuyabilir (**SQL Injection**). Bir kullanıcının yazdığı yorum doğrudan sayfa içine basıldığında ise başka ziyaretçilerin tarayıcısında istenmeyen kodlar çalışabilir (**XSS**).\n\nÜçüncü bir saldırı türü olan **CSRF** ise tarayıcının oturum çerezlerini otomatik eklemesini sömürür: sen bankanda oturumun açıkken başka bir zararlı sekme arka planda bankana gizli bir istek yollar ve sunucu bu işlemi senden gelmiş sanır.',
        en: 'Most severe web vulnerabilities trace back to a single root mistake: **mixing untrusted user text together with executable instructions.** Whenever a parser cannot separate plain data from commands, attackers seize control.\n\nGluing user input directly into a database command lets an attacker rewrite the query logic and dump records (**SQL Injection**). Rendering raw user input straight into a webpage lets injected code execute inside other visitors’ browsers (**XSS**).\n\nA third attack (**CSRF**) exploits browser convenience instead: while you stay logged into a trusted site, another malicious tab quietly submits a hidden background request, and because your browser attaches session cookies automatically, the server mistakes it for your intent.',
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
        tr: '**Parameterized Queries (`$1`) ve Dinamik Tanımlayıcı Allowlist’i:** **SQL Injection**’a karşı tek kesin savunma **Prepared Statements** (`WHERE email = $1`) kullanmaktır; sorgu şablonu (AST) ve parametre değerleri veritabanına ayrı protokol paketlerinde giderek verinin asla sözdizimine dönüşmemesini sağlar. Parametre kabul etmeyen `ORDER BY` sütun adı veya tablo adı alanlarında ise mutlaka sabit kodlanmış bir **Allowlist** doğrulanmalıdır.\n\n**XSS Derinlemesine Savunma (Escaping, DOMPurify, `HttpOnly` & Nonce CSP):** İlk katman bağlama duyarlı çıktı kaçışıdır (**Context-Aware Escaping** — React JSX varsayılanı); zorunlu ham HTML alanları ise **DOMPurify** ile temizlenmelidir. İkinci katmanda oturum çerezleri `HttpOnly` yapılarak JS erişimi kesilir; üçüncü katmanda ise istek başına imzalı (`nonce`) scriptlere izin veren sıkı bir **CSP (Content Security Policy)** başlığı uygulanır.\n\n**CSRF Kalkanı (`SameSite=Lax`, Anti-CSRF Token ve `Origin` Kontrolü):** Durum değiştiren (`POST/PUT/DELETE`) uçlarda çerezlere `SameSite=Lax` (veya `Strict`) bayrağı koymak siteler arası form gönderimlerinde oturum çerezini keser; ek olarak tahmin edilemez **Anti-CSRF Token** ve sunucu tarafı `Origin` başlığı doğrulaması katmanlı koruma sağlar.',
        en: '**Parameterized Queries (`$1`) & Identifier Allowlists for SQLi:** Always bind values with **Prepared Statements** (`WHERE email = $1`), which transmit the SQL template and parameter bytes in separate protocol frames so user strings never alter syntax. For dynamic identifiers like `ORDER BY` columns where `$1` cannot bind, enforce a strict hardcoded **Allowlist**.\n\n**XSS Defense-in-Depth (Escaping, DOMPurify, `HttpOnly` & Nonce CSP):** Layer three defenses: 1) context-aware output escaping (React JSX default, sanitizing any raw HTML via **DOMPurify**); 2) `HttpOnly` flags on session cookies so scripts cannot steal them; and 3) strict **Content-Security-Policy (CSP)** headers requiring per-request `nonce` attributes to block unauthorized inline/third-party scripts.\n\n**CSRF Mitigation (`SameSite=Lax`, Anti-CSRF Tokens & Origin Checks):** Mark session cookies `SameSite=Lax` (or `Strict`) so cross-site background POSTs omit credentials, and reinforce state-changing endpoints with unpredictable **Anti-CSRF Tokens** plus `Origin` header validation.',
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
        tr: 'On milyarlarca parametreye sahip devasa bir dil modelini tam ondalık hassasiyetle çalıştırmak, tek bir ekran kartının belleğine asla sığmayacak kadar büyük yer kaplar. **Quantization (Niceleme)**, bu ağırlık sayılarının gereksiz hassasiyet basamaklarını budayarak modelin bellek ayak izini birkaç kat küçültür ve neredeyse hiç zekâ kaybı yaşamadan tek kartta hızlı çalışmasını sağlar.\n\nPeki bu dev modeli kendi sektörüne, diline veya özel bir çıktı biçimine uyarlamak istediğinde ne yaparsın? Modelin milyarlarca ağırlığını baştan eğitmek hem devasa maliyet çıkarır hem de modelin önceden bildiği genel becerileri bozabilir.\n\n**LoRA** çok akıllıca bir kısayol sunar: dev ana modelin tüm ağırlıklarını dondurur, yanına yalnızca %1’in altında kalan minik eğitilebilir adaptör eklentileri takar ve sadece o hafif eklentiyi eğitir.',
        en: 'Running a massive language model with tens of billions of weights at full decimal precision demands far more memory than a single GPU holds. **Quantization** trims redundant precision bits from each weight, shrinking the model’s footprint 2–4x so it fits and streams fast on modest hardware with minimal quality drop.\n\nWhat if you also need to teach that giant model your domain’s tone, terminology, or strict JSON formatting? Retraining every single weight from scratch burns massive compute budgets and risks overwriting existing general abilities.\n\n**LoRA** offers a smart shortcut: freeze the entire base model completely, attach tiny trainable adapter layers (<1% of total size), and fine-tune only those lightweight add-ons.',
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
        tr: '**VRAM Bant Genişliği ve `FP8` / `INT4` (AWQ, GPTQ, GGUF) Niceleme:** LLM çıkarımının Decode fazı işlem gücünden çok **VRAM bellek bant genişliğiyle** sınırlıdır. Ağırlıkları `FP16` (16 bit) yerine `FP8` veya grup tabanlı `INT4` (**AWQ**, **GPTQ**, **GGUF**) formatına sıkıştırmak her tokenda taşınan baytı 2–4 kat azaltarak doğrudan token/saniye hızını artırır; sayılar hesap öncesi GPU SRAM’inde anında geri ölçeklenir.\n\n**Düşük Rank’lı Ayrıştırma (`ΔW = A·B`) ve Multi-LoRA Sunumu:** Tam bir ağırlık güncelleme matrisini (`4096 × 4096`) eğitmek yerine **LoRA**, ana ağırlığı (`W`) dondurup `ΔW = A · B` biçiminde düşük rank’lı (`r = 8..64`) iki ince matris (`4096 × r` ve `r × 4096`) öğrenir. Böylece optimizer bellek durumu kat kat küçülür ve **vLLM Multi-LoRA** sunucuları tek paylaşılan temel model üzerinde istek başına müşteri adaptörlerini değiştirebilir.\n\n**4-Bit NF4 + BF16 Adaptör ile Tek GPU’da QLoRA:** **QLoRA**, dondurulmuş temel modeli bellek verimli 4-bit **NF4 (NormalFloat4)** olarak tutarken yalnızca `BF16` LoRA adaptörlerine gradyan akıtır ve sayfalanmış optimizer bellek yönetimiyle 70B sınıfı modellerin bile tek bir 48–80 GB GPU’da ince ayarlanmasını sağlar.',
        en: '**Memory-Bandwidth Bottlenecks & `FP8` / `INT4` Quantization:** Autoregressive LLM decoding is bottlenecked by **VRAM memory bandwidth** rather than raw FLOPs. Compressing weights from `FP16` down to `FP8` or group-wise `INT4` (**AWQ**, **GPTQ**, **GGUF**) cuts bytes streamed per token by 2–4x, accelerating throughput while dequantizing on the fly inside fast GPU SRAM.\n\n**Low-Rank Matrix Decomposition (`ΔW = A·B`) & Multi-LoRA Serving:** Rather than updating a full `4096 × 4096` matrix `W`, **LoRA** freezes `W` and learns `ΔW = A · B` via two narrow low-rank (`r = 8..64`) matrices (`4096 × r` and `r × 4096`). Optimizer VRAM shrinks dramatically, enabling **Multi-LoRA** engines (`vLLM`) to swap tenant-specific adapters dynamically over one shared base model.\n\n**Single-GPU Fine-Tuning via QLoRA (4-Bit NF4 + BF16 Adapters):** **QLoRA** keeps the frozen base weights in 4-bit **NF4 (NormalFloat4)** while backpropagating strictly through `BF16` LoRA adapters with paged optimizers—bringing 70B-class fine-tuning onto a single high-VRAM GPU.',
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
        tr: 'RAG sisteminde 10 milyon belge parçasını sayısal anlam vektörlerine çevirdin; kullanıcı soru sorduğunda her birini tek tek kıyaslamak saniyeler sürer. **HNSW**, aramayı milisaniyeye indirmek için çok katmanlı bir yol ağı kurar: üst katmandaki seyrek ekspres yollardan hızla doğru mahalleye atlar, en alt katmanda ise yakın komşular arasında yürüyerek en benzer sonuçları yakalar.\n\nAncak tek başına anlam vektörü araması her zaman yetmez: kullanıcı tam bir hata kodu veya ürün seri numarası aradığında anlam benzerliği bunu kaçırabilir. Bu yüzden anlamsal aramayı klasik birebir kelime eşleştirmesiyle birleştiren **Hybrid Search** kullanılır.\n\nSon adımda ise elimizdeki en iyi adayları çok daha dikkatli bir ikinci değerlendirici modelden (**Reranker**) geçirip en isabetli birkaç parçayı LLM’e veririz; böylece hem hız hem de doğruluk zirveye çıkar.',
        en: 'Once a RAG corpus holds 10 million embedded text chunks, comparing a query vector brute-force against every single one takes seconds. **HNSW** cuts lookup time to milliseconds via a multi-layer road network: sparse express highways at the top jump straight into the right neighborhood, then dense local streets at the bottom walk to the closest matches.\n\nStill, pure meaning-based vectors struggle on exact SKU codes, acronyms, or error strings. Combining semantic vector lookup with classic keyword matching (**Hybrid Search**) ensures both conceptual relevance and exact-term hits survive.\n\nFinally, passing the top candidate chunks through a sharp second-stage **Reranker** lets a deeper model inspect question and passage side by side—promoting only the clearest evidence to the LLM.',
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
        tr: '**Çok Katmanlı HNSW Grafı (`M`, `efConstruction`, `efSearch`):** HNSW, üst katmanları seyrek uzun atlamalı, taban katmanı (`Layer 0`) ise tüm vektörleri bağlayan yoğun bir yakınlık grafıdır. `M` düğüm başına maksimum kenar sayısını, `efConstruction` kurulum kalitesini, `efSearch` ise sorgu anındaki aday arama genişliğini belirler; yaklaşık `O(log N)` adımda %98+ geri çağırma (**Recall**) ile milisaniyede döner.\n\n**BM25 + HNSW Hybrid Search ve RRF Birleştirme:** Yoğun vektör aramasının kosinüs skorları (`0..1`) ile seyrek **BM25** tam metin skorları aynı ölçekte olmadığı için ham skorları toplamak hatalıdır. Üretim sistemleri top-50 yoğun ve top-50 BM25 listesini yalnızca sıra konumuna bakan **RRF (Reciprocal Rank Fusion: `∑ 1 / (k + rank)`)** formülüyle birleştirir.\n\n**Cross-Encoder Reranking ve Scalar/Binary Sıkıştırma:** RRF’ten çıkan top-50 aday, soruyu ve parçayı birlikte çapraz dikkat (**Cross-Encoder**) katmanından geçiren Reranker’a girer (~30–60 ms) ve en net top-5 parça LLM’e sunulur. HNSW grafı yoğun RAM tükettiği için büyük ölçekte **Scalar (INT8)** veya **Binary Quantization** ile bellek kullanımı %75–90 düşürülür.',
        en: '**Multi-Layer HNSW Graphs (`M`, `efConstruction`, `efSearch`):** HNSW layers proximity graphs like a multi-level Skip-List: upper layers hold sparse express links while `Layer 0` connects all vectors locally. Tuning `M` (max edges per node), `efConstruction` (build breadth), and `efSearch` (query beam width) achieves >98% recall in `~O(log N)` hops.\n\n**Hybrid Search Fusion via BM25 + HNSW & RRF:** Dense cosine scores (`0..1`) and unbounded **BM25** lexical scores live on incompatible scales. Production retrieval fuses top-50 dense and top-50 BM25 candidate lists with **Reciprocal Rank Fusion (RRF: `∑ 1 / (k + rank)`)**, relying purely on rank order.\n\n**Cross-Encoder Reranking & Scalar/Binary RAM Compression:** A **Cross-Encoder Reranker** scores the fused top-50 query-passage pairs jointly (~30–60 ms) so only the sharpest top-5 chunks reach the LLM. To tame HNSW’s high RAM footprint at scale, **Scalar (INT8)** or **Binary Quantization** compresses vector memory by 75–90%.',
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

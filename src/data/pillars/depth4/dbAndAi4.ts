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
        tr: 'Bir telefon rehberi `Soyad, Ad` sırasıyla dizilmişse sadece `Soyad = "Yılmaz"` veya `Soyad = "Yılmaz" AND Ad = "Ali"` araması ışık hızında çalışır! Ama "Soyadı boşver, sadece `Ad = "Ali"` getir" dersen rehber işine yaramaz (**Leftmost Prefix Rule**)! Ayrıca sorgunun istediği tüm sütunları (`INCLUDE (email)`) doğrudan indeksin içine koyarsan veritabanı asıl tabloya hiç gitmeden sadece indeksten yanıt döner (**Covering Index**)!',
        en: 'A phonebook sorted by `(LastName, FirstName)` answers `LastName = "Smith"` instantly, yet cannot speed up `FirstName = "John"` alone (**Leftmost Prefix Rule**)! Even better: pack extra requested columns into the index (`INCLUDE (email)`) so the database answers straight from the index without touching table pages (**Index-Only Scan**)!',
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
        tr: 'Kural: **Equality (`=`) sütunlarını başa, Range (`>`, `<`, `BETWEEN`) sütununu sona koy** (`INDEX (tenant_id, created_at)`). PostgreSQL `INCLUDE (status)` ile anahtar olmayan sütunları yaprak sayfalara ekler; Visibility Map temizse `Heap Fetches: 0` ile Index-Only Scan yapılır.',
        en: 'Rule of thumb: place **Equality (`=`) columns first, Range (`>`, `BETWEEN`) columns last** (`(tenant_id, created_at)`). PostgreSQL `INCLUDE (col)` stores non-key payload in B+Tree leaves for zero-heap **Index-Only Scans**.',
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
        tr: 'Hastanede kural: "Aynı anda en az 1 doktor nöbette kalmalı." Şu an Ali ve Veli nöbette (2 kişi). İkisi de aynı milisaniyede uygulamadan "Nöbetten Çık"a basıyor! İkisi de MVCC Snapshot’ta 2 doktor görüp şartı onaylıyor ve **Ali kendi satırını, Veli kendi satırını** güncelliyor! Farklı satırlara yazdıkları için Snapshot Isolation çakışma yakalamıyor ve hastanede **0 doktor** kalıyor! İşte bu **Write Skew**dir.',
        en: 'Hospital rule: "At least 1 doctor must remain on call." Alice and Bob are both on call (count = 2). Both click "Leave Shift" at the exact same moment! Both read count = 2 in their MVCC snapshot, pass the check, and **each updates a DIFFERENT row** (`alice` vs `bob`). Snapshot Isolation sees zero row overlap and commits both—leaving **0 doctors on call!** That is **Write Skew**.',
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
        tr: 'Çözümler: 1) **`SERIALIZABLE` (PostgreSQL SSI — Serializable Snapshot Isolation)**: okunan aralıkları izleyen SIREAD kilitleriyle döngüsel bağımlılık olursa bir transaction’ı `40001 serialization_failure` ile iptal eder (uygulama retry eder). 2) **`SELECT ... FOR UPDATE`** ile ilgili satırları baştan kilitlemek veya ortak bir sayaç satırını atomik güncellemek.',
        en: 'Fixes: 1) **`SERIALIZABLE` (PostgreSQL SSI)** tracks predicate read dependencies and aborts one conflicting transaction (`40001` retryable); 2) **`SELECT ... FOR UPDATE`** locks read rows explicitly, or enforce invariants on a single shared counter row.',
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
        tr: 'PostgreSQL’e bir ürün eklendiğinde bunu aynı anda Elasticsearch arama motoruna ve analitik veri ambarına nasıl yansıtırsın? Uygulama kodundan 3 yere birden yazmak (Dual Write) çok kırılgandır! Bunun yerine **CDC (Debezium)** doğrudan Postgres’in kendi **WAL** defterinin ucuna oturup eklenen her satırı okur ve Kafka üzerinden diğer sistemlere ışık hızında dağıtır.',
        en: 'How do you mirror new Postgres rows into Elasticsearch and your analytics warehouse without fragile Dual Writes? **CDC (Change Data Capture)** tails the database’s **WAL** directly like a read replica, emitting every committed `INSERT/UPDATE/DELETE` straight into Kafka!',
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
        tr: 'PostgreSQL Logical Replication Slots (`pgoutput`) veya MySQL Binlog üzerinden çalışır. Polling (`WHERE updated_at > ?`) yönteminden üstündür çünkü silinen (`DELETE`) satırları bile yakalar, DB’ye sorgu yükü bindirmez ve milisaniyelik gecikme sunar.',
        en: 'Reads Postgres Logical Replication (`pgoutput`) or MySQL Binlog. Superior to polling (`WHERE updated_at > ?`) because it captures hard `DELETE`s, adds zero SQL query load, and runs at millisecond latency.',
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
        tr: 'Bir saldırgan veya hatalı bot sürekli veritabanında **hiç var olmayan** sahte ID’ler (`/user/-99999`) sorarsa ne olur? Redis’te yok -> Veritabanına in -> DB’de de yok -> Redis’e bir şey yazma -> Sonraki istek yine DB’ye iner! İşte buna **Cache Penetration** denir. **Bloom Filter**, minicik bir bit dizisi tutar ve iki cevap verir: ya **"Kesinlikle YOK!"** (DB’ye hiç inme!) ya da **"Muhtemelen VAR, kontrol et"**!',
        en: 'If bots bombard `/user/nonexistent_999`, every request misses Redis AND misses Postgres, bypassing cache protection (**Cache Penetration**)! A **Bloom Filter** is a tiny bit array that answers in `O(1)`: either **"Definitely NOT present"** (block before touching DB!) or **"Maybe present"** (zero false negatives!).',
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
        tr: 'Bloom Filter `m` bitlik dizi ve `k` hash fonksiyonu kullanır. 100 milyon öğeyi %1 yanlış pozitif oranıyla yalnızca **~120 MB RAM**’de tutar! Asla **False Negative** üretmez (gerçekten var olan bir şeyi "yok" demez). Silme desteklemez (silme gerekirse Counting Bloom Filter veya Cuckoo Filter gerekir).',
        en: 'Uses an `m`-bit array and `k` hashes (~1.44 bytes/item for 1% false-positive rate—100M keys in ~120 MB!). Guaranteed **0% False Negatives**. Standard Bloom filters don’t support deletes (use Cuckoo or Counting Bloom Filters if needed).',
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
        tr: 'Eski **RSA** güvenliği için 2048–4096 bitlik devasa sayılar gerektirirdi. **Elliptic Curve (ECC — X25519 / Ed25519)** ise aynı güvenlik seviyesini yalnızca **256 bitlik** minik anahtarlarla, 10 kat daha hızlı sağlar! Peki gelecekte güçlü **Kuantum Bilgisayarlar** ortaya çıkarsa (Shor Algoritması) hem RSA’yı hem ECC’yi kırabilecek! Bu yüzden dünya şimdiden **"Harvest Now, Decrypt Later"** tehlikesine karşı **Post-Quantum (ML-KEM / Kyber)** hibrit şifrelemeye geçiyor.',
        en: 'Legacy **RSA** needs bulky 2048–4096 bit keys. **Elliptic Curve Crypto (Ed25519 / X25519)** achieves the same security in tiny **256-bit** keys at 10x the speed! Yet future quantum computers running Shor’s algorithm would break both RSA and ECC—so browsers & TLS are deploying **Post-Quantum hybrids (X25519 + ML-KEM)** today!',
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
        tr: 'NIST 2024 standartları: **ML-KEM (Kyber)** anahtar değişimi için, **ML-DSA (Dilithium)** dijital imzalar için (kafes tabanlı problemler). Pratikte tek başına PQC yerine **Hibrit Anahtar Değişimi (`X25519MLKEM768`)** kullanılır: biri kırılırsa diğeri hâlâ korur! Simetrik **AES-256** ise kuantuma karşı yalnızca anahtar boyutunu ikiye katlayarak (Grover algoritması) güvenli kalır.',
        en: 'NIST PQC standards: **ML-KEM (Kyber)** for key encapsulation and **ML-DSA (Dilithium)** for signatures. Chrome, Cloudflare, and TLS 1.3 deploy **hybrid `X25519 + ML-KEM-768`** so security holds even if either math family breaks. Symmetric **AES-256** stays quantum-resistant.',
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
        tr: 'Web açıklarının %80’i tek bir hatadan doğar: **Veri ile Kodu birbirine karıştırmak!** 1) **SQL Injection:** Kullanıcının adını SQL cümlesine string olarak yapıştırırsan `\' OR 1=1 --` yazıp tüm tabloyu silebilir! 2) **XSS:** Yorum kutusuna `<script>` yazıp kurbanın tarayıcısında JS çalıştırır. 3) **CSRF:** Kurban başka bir zararlı siteyi açtığında tarayıcısının otomatik gönderdiği Cookie’yi kullanarak arka planda gizlice para transferi isteği atar!',
        en: 'Most web vulnerabilities stem from mixing **Data with Code**! 1) **SQLi:** concatenating user strings into SQL lets `\' OR 1=1` hijack queries. 2) **XSS:** rendering unescaped HTML lets `<script>` run inside victims’ browsers. 3) **CSRF:** tricking a logged-in victim’s browser into firing an authenticated `POST` from another tab using their auto-sent Cookie!',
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
        tr: 'Kesin Savunmalar: **SQLi** -> daima **Parameterized Queries / Prepared Statements** (`WHERE id = $1`, asla string `+`). **XSS** -> Context-aware escaping (React JSX varsayılanı), `dangerouslySetInnerHTML` kullanmamak, `HttpOnly` Cookie ve sıkı **CSP (Content Security Policy)**. **CSRF** -> `SameSite=Lax/Strict` Cookie + Anti-CSRF Token + JSON API `Origin` kontrolü.',
        en: 'Exact Defenses: **SQLi** -> **Parameterized Queries** (`$1` placeholders, never string interpolation). **XSS** -> auto-escaping templates (React JSX), `HttpOnly` cookies, and **CSP**. **CSRF** -> `SameSite=Lax` cookies + CSRF tokens on state-changing routes.',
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
        tr: '70 milyar parametreli bir LLM’i tam hassasiyette (FP16) çalıştırmak 140 GB VRAM ister—tek bir ekran kartına sığmaz! **Quantization (Niceleme)** sayıların virgülden sonraki gereksiz hassasiyetini azaltır (FP16 -> INT4): model ağırlığı 4 kat küçülür ve neredeyse hiç zekâ kaybetmeden tek GPU’ya sığar! Peki o dev modeli kendi şirket verinle eğitmek (**Fine-Tuning**) istersen? Tüm 70 milyar sayıyı güncellemek yerine **LoRA** ana modeli dondurur ve yanına sadece %0.5 boyutunda minik bir "eklenti adaptör" takıp sadece onu eğitir!',
        en: 'Running a 70B LLM in FP16 demands ~140 GB VRAM. **Quantization (FP8 / INT4)** trims weight precision so models shrink 2–4x while preserving ~99% accuracy! And instead of retraining all 70B weights for a custom task, **LoRA** freezes the base model and trains tiny low-rank adapter matrices (<1% size) snapped alongside!',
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
        tr: '**LoRA (Low-Rank Adaptation):** `W + ΔW` güncellemesinde `ΔW = A · B` olarak düşük rank’lı (`r = 8..64`) iki küçük matris eğitilir (VRAM tasarrufu + farklı müşteriler için tek temel model üzerinde yüzlerce LoRA adaptörü anında değiştirilebilir!). **QLoRA** bunu 4-bit NF4 quantization ile birleştirerek dev modellerin tek tüketici GPU’sunda eğitilmesini sağlar.',
        en: '**LoRA** decomposes weight updates into `ΔW = A · B` (`rank r = 8..64`), cutting optimizer VRAM drastically and enabling multi-tenant adapter swapping on one base model. **FP8/AWQ/GGUF** quantization halves/quarters inference memory bandwidth.',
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
        tr: '10 milyon belgenin vektörünü sorunun vektörüyle tek tek kıyaslamak (`Exact k-NN`) saniyeler sürer. **HNSW (Hierarchical Navigable Small World)** grafı, şehirlerarası otoyol + sokak haritası gibi çalışır: en üst katmanda birkaç dev sıçramayla doğru mahalleye atlar, en alt katmanda ise komşular arasında dolaşıp en yakın sonucu milisaniyede bulur! Üstüne **BM25 (kelime)** + **Reranker** ekleyince RAG doğruluğu zirveye çıkar.',
        en: 'Comparing a query vector against 10 million embeddings brute-force is far too slow. **HNSW** builds a multi-layer proximity graph like express highways above local streets: leap across the top layer straight to the right neighborhood, then walk fine neighbors at the bottom in milliseconds! Combining Vector + BM25 (**Hybrid Search**) + a **Reranker** yields top-tier RAG accuracy.',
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
        tr: 'Tipik üretim RAG boru hattı: 1) **HNSW ANN** ile top-50 anlamsal aday + **BM25** ile top-50 kesin anahtar kelime adayı çekilir; 2) **RRF (Reciprocal Rank Fusion)** ile iki liste birleştirilir; 3) **Cross-Encoder Reranker** soru ile her adayı birlikte okuyup en iyi top-5 parçayı LLM’e verir.',
        en: 'Production RAG pipeline: fetch top-50 dense candidates (**HNSW**) + top-50 lexical candidates (**BM25**), fuse via **Reciprocal Rank Fusion (RRF)**, and score with a **Cross-Encoder Reranker** to feed the top-5 chunks to the LLM.',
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

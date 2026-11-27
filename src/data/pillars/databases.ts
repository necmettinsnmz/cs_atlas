import type { ConceptNode } from '../../types/atlas';

export const DATABASES_NODES: ConceptNode[] = [
  {
    id: 'databases',
    parentId: 'root',
    pillarId: 'databases',
    depth: 1,
    title: {
      tr: 'Veritabanları & Veri Sistemleri (Databases)',
      en: 'Databases & Data Systems',
    },
    shortSummary: {
      tr: 'Bilgiyi elektrik kesilse de kaybetmeden saklama, milisaniyede sorgulama ve önbellekleme bilimi.',
      en: 'Persisting data safely through crashes, indexing it for millisecond queries, and caching hot reads.',
    },
    tags: ['database', 'veritabanı', 'sql', 'nosql', 'postgres', 'redis', 'index', 'acid'],
    intuition: {
      explanation: {
        tr: 'Bir değişkeni RAM’de tutmak kolaydır ama sunucu yeniden başladığı an uçar gider. Veritabanları, terabaytlarca veriyi diske güvenli biçimde yazan, aynı anda binlerce kişi güncellerken veriyi bozmayan ve aradığın tek satırı milisaniyede bulan dev kütüphanelerdir.',
        en: 'Variables in RAM vanish on reboot. Databases safely persist terabytes to disk, coordinate thousands of concurrent edits without corruption, and retrieve any single record in milliseconds.',
      },
      analogy: {
        title: { tr: 'Yanmaz Kasa + Hızlı İndeks Defteri', en: 'Fireproof Vault + Quick Index' },
        story: {
          tr: 'Kasa (Disk/WAL) elektriğin kesilmesine rağmen hiçbir kaydı yakmaz; içindeki fihrist (B+Tree Index) sayesinde de milyonlarca evrak arasından doğru dosyayı anında çekersin.',
          en: 'The fireproof vault (Disk/WAL) survives power loss, while the index catalog (B+Tree) lets you pull one receipt out of millions in milliseconds.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Veri mühendisliği üç temel eksende döner: İlişkisel şema ve SQL, depolama motorları (B+Tree vs LSM-Tree indeksler), işlem güvenliği (ACID & MVCC) ve yüksek hız/ölçek için NoSQL ile bellek içi önbellekleme (Redis).',
        en: 'Data systems balance relational modeling & SQL, storage engines (B+Trees vs LSM-Trees), transactional safety (ACID & MVCC), and horizontal scale via NoSQL and caching.',
      },
      tradeoffs: {
        tr: 'Okuma hızını artıran her ekstra indeks yazma hızını düşürür; güçlü tutarlılık ise coğrafi gecikmeyi artırır.',
        en: 'Every extra index speeds up reads at the cost of slower writes; stronger consistency adds coordination overhead.',
      },
      pitfall: {
        tr: 'Uygulamaların %80’inde yavaşlık sebebi kod değil, eksik veritabanı indeksi veya N+1 sorgu problemidir.',
        en: '80% of slow backends are caused not by slow app code, but by missing indexes or N+1 query loops.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL',
        category: 'Relational DB',
        usage: {
          tr: 'ACID garantisi, güçlü indeksleme, JSONB ve eklenti ekosistemiyle modern endüstrinin varsayılan veritabanıdır.',
          en: 'Industry workhorse offering rock-solid ACID transactions, rich indexing, and JSONB.',
        },
        alternatives: [
          {
            name: 'MySQL / MariaDB',
            note: {
              tr: 'Dünyanın en yaygın web veritabanlarından biri (WordPress, Uber, Shopify geçmişi); MariaDB topluluk tarafından sürdürülen açık ikamesidir.',
              en: 'Ubiquitous web relational DB powering classic LAMP stacks; MariaDB is its community-led drop-in fork.',
            },
          },
          {
            name: 'SQLite',
            note: {
              tr: 'Ayrı sunucu gerektirmeyen, tek bir dosya olarak uygulama içinde çalışan dünyanın en çok kurulu gömülü veritabanı.',
              en: 'Serverless single-file embedded database running inside phones, browsers, and edge apps.',
            },
          },
          {
            name: 'MS SQL Server / Oracle',
            note: {
              tr: 'Özellikle bankacılık, ERP ve kurumsal Windows ekosistemlerinde köklü ticari ilişkisel veritabanları.',
              en: 'Enterprise commercial RDBMS engines deeply rooted in banking, ERP, and .NET stacks.',
            },
          },
        ],
      },
      {
        name: 'Redis',
        category: 'In-Memory Store',
        usage: {
          tr: 'Veritabanının önündeki sıcak veriyi RAM’den mikrosaniyede sunarak yükü %90 azaltır.',
          en: 'Serves hot data from RAM in sub-milliseconds to shield primary databases from traffic spikes.',
        },
        alternatives: [
          {
            name: 'Valkey (Redis İkamesi)',
            note: {
              tr: 'Redis’in lisans değişikliği sonrası Linux Foundation çatısında devam eden tam uyumlu açık kaynak devam projesi.',
              en: 'Linux Foundation-backed open-source drop-in successor to Redis after licensing shifts.',
            },
          },
          {
            name: 'Memcached',
            note: {
              tr: 'Redis’ten daha basit, çok çekirdekli çalışan saf anahtar-değer RAM önbelleği.',
              en: 'Simpler multi-threaded in-memory key-value cache without complex data structures.',
            },
          },
        ],
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'Disk indeksleri B+Tree veri yapısını kullanır', en: 'Database indexes are built on B+Trees' },
      },
    ],
  },
  {
    id: 'relational-sql',
    parentId: 'databases',
    pillarId: 'databases',
    depth: 2,
    title: {
      tr: 'İlişkisel Model & SQL (Relational Databases)',
      en: 'Relational Model & SQL',
    },
    shortSummary: {
      tr: 'Veriyi tekrar etmeden temiz tablolara bölüp bildirimsel SQL diliyle esnekçe birleştirme.',
      en: 'Organizing data into clean normalized tables and querying them declaratively with SQL.',
    },
    tags: ['sql', 'relational', 'postgres', 'mysql', 'sqlite', 'join', 'foreign key', 'normalization'],
    intuition: {
      explanation: {
        tr: 'Bir e-ticaret sisteminde müşteri adresini her sipariş satırına tekrar kopyalarsan adres değiştiğinde 50 yeri güncellemen gerekir. **İlişkisel Model**, müşteriyi bir tabloya, siparişleri başka tabloya koyar ve aralarını kimlik numarasıyla (`user_id`) bağlar. **SQL** ise "Nasıl döngü kurayım?" demeden sadece "Bana ne lazım?" diye sorduğun bildirimsel dildir.',
        en: 'Copying a customer’s full address onto every order row causes chaos when they move. The **Relational Model** stores Users in one table, Orders in another, and links them via `user_id`. **SQL** lets you describe *what* you want rather than writing manual loops.',
      },
      analogy: {
        title: { tr: 'Birbirine Bağlı Excel Sayfaları', en: 'Linked Spreadsheet Sheets' },
        story: {
          tr: 'Bir sayfada Öğrenciler, diğerinde Dersler, üçüncüsünde Notlar durur. "Matematikten 90 üstü alanların e-postasını ver" dediğinde SQL arka planda en hızlı birleştirme planını kendi seçer.',
          en: 'One sheet lists Students, another Courses, a third Grades. Ask "emails of students scoring 90+ in Math," and the SQL planner picks the fastest way to join them.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Normalizasyon (1NF-3NF) veri tekrarını ve güncelleme anomalilerini önler. Yabancı Anahtarlar (Foreign Keys) referans bütünlüğünü garanti eder. Sorgu Planlayıcı (Query Optimizer) istatistiklere bakarak Nested Loop, Hash Join veya Merge Join seçer.',
        en: 'Normalization (1NF–3NF) prevents update anomalies; Foreign Keys enforce referential integrity. The Query Optimizer chooses execution plans (Hash Join, Merge Join, Index Scan) from table statistics.',
      },
      tradeoffs: {
        tr: 'Aşırı normalizasyon basit bir ekran için 7 tablo `JOIN` gerektirip sorguları ağırlaştırabilir; analitik veya yüksek okuma alanlarında kontrollü denormalizasyon yapılır.',
        en: 'Over-normalization forces expensive 7-table JOINs; read-heavy paths sometimes denormalize intentionally.',
      },
      pitfall: {
        tr: '**N+1 Sorgu Hatası:** 100 siparişi çekip ardından `for` döngüsü içinde her siparişin kullanıcısı için 100 ayrı `SELECT` atmak yerine tek `JOIN` veya `WHERE id IN (...)` kullanılmalıdır.',
        en: '**N+1 Queries:** Fetching 100 orders and looping 100 separate `SELECT user` queries kills latency; batch with `JOIN` or `WHERE id IN (...)`.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL / SQLite',
        category: 'RDBMS',
        usage: {
          tr: 'SaaS ürünlerinden bankacılığa ve mobil uygulamalara kadar en güvenilir veri omurgasıdır.',
          en: 'Powers everything from mobile local storage (SQLite) to banking backends (PostgreSQL).',
        },
        alternatives: [
          {
            name: 'MySQL / MariaDB',
            note: {
              tr: 'Çok hızlı basit okumalar ve yaygın barındırma desteğiyle bilinen ilişkisel SQL motorları.',
              en: 'Battle-tested relational SQL engines known for fast reads and universal hosting.',
            },
          },
          {
            name: 'DuckDB',
            note: {
              tr: 'Analitik sorgular için SQLite benzeri tek dosyada çalışan sütun tabanlı (OLAP) süper hızlı SQL motoru.',
              en: 'In-process columnar SQL engine ("SQLite for analytics") blazing fast on Parquet/CSV files.',
            },
          },
        ],
      },
      {
        name: 'Prisma / Drizzle ORM',
        category: 'Type-Safe Data Access',
        usage: {
          tr: 'SQL şemasını TypeScript tiplerine bağlayarak eksik sütun hatalarını derleme anında yakalar.',
          en: 'Maps relational schemas to TypeScript types so column mismatches fail at compile time.',
        },
      },
    ],
    prerequisites: ['discrete-math', 'databases'],
    crossLinks: [
      {
        targetId: 'discrete-math',
        relation: { tr: 'İlişkisel cebir ve JOIN işlemleri küme teorisine dayanır', en: 'Relational algebra and JOINs come from set theory' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'sql', label: { tr: 'SQL Sorgusu', en: 'SQL Query' } },
        { id: 'opt', label: { tr: 'Query Optimizer (Plan)', en: 'Query Optimizer' } },
        { id: 'idx', label: { tr: 'Index Scan / Hash Join', en: 'Index Scan / Hash Join' } },
        { id: 'rows', label: { tr: 'Sonuç Satırları', en: 'Result Rows' } },
      ],
      edges: [
        { id: 'r1', from: 'sql', to: 'opt' },
        { id: 'r2', from: 'opt', to: 'idx' },
        { id: 'r3', from: 'idx', to: 'rows' },
      ],
      steps: [
        {
          label: { tr: '1. Bildirimsel İstek', en: '1. Declarative Query' },
          description: { tr: 'Sen "ne istediğini" (`JOIN ... WHERE ...`) yazarsın; nasıl taranacağını yazmazsın.', en: 'You declare *what* rows you want (`JOIN ... WHERE ...`), not *how* to loop.' },
          activeNodeIds: ['sql'],
        },
        {
          label: { tr: '2. Maliyet Planı', en: '2. Cost-Based Plan' },
          description: { tr: 'Optimizer tablo boyutlarına bakıp en ucuz yolu (`EXPLAIN ANALYZE`) seçer.', en: 'The optimizer estimates row counts and picks the lowest-cost execution plan.' },
          activeNodeIds: ['opt'],
          activeEdgeIds: ['r1'],
        },
        {
          label: { tr: '3. Birleştir & Dön', en: '3. Execute & Return' },
          description: { tr: 'İndekslerden satırlar çekilip birleştirilir ve JSON/satır olarak döner.', en: 'Indexes locate matching tuples, join them, and stream back rows.' },
          activeNodeIds: ['idx', 'rows'],
          activeEdgeIds: ['r2', 'r3'],
        },
      ],
    },
  },
  {
    id: 'db-indexing',
    parentId: 'databases',
    pillarId: 'databases',
    depth: 2,
    title: {
      tr: 'Veritabanı İndeksleme (B+Tree & LSM-Tree)',
      en: 'Database Indexing (B+Tree & LSM-Tree)',
    },
    shortSummary: {
      tr: '10 milyon satırlık tabloyu baştan sona okumak (O(n)) yerine 3-4 disk adımında (O(log n)) bulma tekniği.',
      en: 'Locating a row out of 10 million in 3–4 page hops instead of scanning the entire table.',
    },
    tags: ['index', 'indeks', 'b+tree', 'lsm-tree', 'explain', 'full table scan', 'rocksdb'],
    intuition: {
      explanation: {
        tr: '1000 sayfalık bir kitapta "B+Tree" kelimesinin geçtiği yeri bulmak için 1. sayfadan başlayıp 1000. sayfaya kadar okur musun (**Full Table Scan**)? Hayır! Kitabın sonundaki **İndeks (Dizin)** bölümüne bakar ve doğrudan 412. sayfayı açarsın.',
        en: 'To find "B+Tree" in a 1,000-page textbook, you don’t read pages 1 through 1,000 (**Full Table Scan**). You check the **Index** at the back and flip straight to page 412.',
      },
      analogy: {
        title: { tr: 'Kitap Arkası Dizin vs Sayfa Sayfa Okumak', en: 'Book Index vs Reading Cover-to-Cover' },
        story: {
          tr: 'Bir tablo 100 satırken Full Scan fark edilmez. 10 milyon satırda indekssiz sorgu 5 saniye sürerken, B+Tree indeksi sadece 3-4 sıçramada (2 milisaniyede) kaydı getirir!',
          en: 'With 100 rows, reading cover-to-cover feels fine. With 10 million rows, an unindexed scan takes seconds while a B+Tree index takes 3–4 hops (~2 ms)!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Klasik RDBMS’ler (PostgreSQL/MySQL) yüksek dallanma faktörlü (fanout ~500) **B+Tree** kullanır: 3-4 seviye derinlikle milyarlarca satırı adresler ve aralık sorgularını (`>`, `ORDER BY`) hızlandırır. Yazma-yoğun sistemler (RocksDB/Cassandra) ise sıralı ekleme yapan **LSM-Tree** (MemTable + SSTable) kullanır.',
        en: 'RDBMS engines use high-fanout **B+Trees** (3–4 levels index billions of rows and range scans). Write-heavy engines (RocksDB, Cassandra) use append-only **LSM-Trees** (MemTable + compacted SSTables).',
      },
      complexityOrMetrics: {
        tr: 'Full Table Scan: O(n) | B+Tree Index Lookup: O(log n) (~3-4 disk sayfası)',
        en: 'Full Scan: O(n) | B+Tree Lookup: O(log n) (~3–4 disk pages)',
      },
      tradeoffs: {
        tr: 'İndeksler `SELECT`’i yüzlerce kat hızlandırır ama her `INSERT/UPDATE/DELETE` işleminde indeks ağacının da güncellenmesi gerektiği için yazmayı yavaşlatır ve disk alanı kaplar.',
        en: 'Indexes make `SELECT`s 100x faster, yet slow down `INSERT`/`UPDATE` because every index must also be updated.',
      },
      pitfall: {
        tr: 'İndeksli bir sütunu sorguda fonksiyon içine sokmak (`WHERE LOWER(email) = ...`) veya `%kelime%` şeklinde jokerle başlatmak B+Tree indeksini devre dışı bırakır!',
        en: 'Wrapping an indexed column in a function (`WHERE LOWER(email) = ...`) or leading wildcard (`LIKE "%foo"`) silently bypasses the B+Tree index.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL Composite & GIN Indexes',
        category: 'Indexing',
        usage: {
          tr: 'B+Tree ile aralık/sıralama, GIN ile JSONB ve tam metin (Full-Text) aramasını hızlandırır.',
          en: 'Combines B+Tree for ranges/sorts with GIN inverted indexes for JSONB and full-text search.',
        },
      },
      {
        name: 'RocksDB / ClickHouse (LSM-Tree)',
        category: 'Storage Engines',
        usage: {
          tr: 'Rastgele disk yazmalarını sıralı yazmalara çevirerek yüksek yazma hacmine dayanır.',
          en: 'Converts random writes into sequential log appends for massive ingest throughput.',
        },
      },
    ],
    prerequisites: ['trees-heaps', 'relational-sql'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'İndeksler B+Tree veri yapısının disk üzerindeki uygulamasıdır', en: 'Indexes apply disk-aligned B+Tree data structures' },
      },
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'İndeks dallanması yavaş SSD okuma sayısını en aza indirmek içindir', en: 'Wide B+Tree nodes minimize expensive SSD page reads' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'B+Tree (Okuma Dengeli)', en: 'B+Tree (Read-Optimized)' },
      rightTitle: { tr: 'LSM-Tree (Yazma Odaklı)', en: 'LSM-Tree (Write-Optimized)' },
      rows: [
        {
          aspect: { tr: 'Çalışma Mantığı', en: 'Core Mechanism' },
          left: { tr: 'Sabit 4-16 KB sayfalarda yerinde güncelleme', en: 'In-place updates on balanced disk pages' },
          right: { tr: 'RAM’e yaz + sıralı SSTable dosyalarına dök', en: 'Append to MemTable + flush sorted SSTables' },
        },
        {
          aspect: { tr: 'Güçlü Alan', en: 'Sweet Spot' },
          left: { tr: 'Hızlı nokta & aralık okumaları (PostgreSQL)', en: 'Predictable point & range reads (PostgreSQL)' },
          right: { tr: 'Devasa yazma/log akışı (Cassandra, RocksDB)', en: 'High-throughput ingest & telemetry (RocksDB)' },
        },
        {
          aspect: { tr: 'Bakım Maliyeti', en: 'Overhead' },
          left: { tr: 'Rastgele yazmada sayfa bölünmesi (Page Split)', en: 'Page splits on random writes' },
          right: { tr: 'Arka planda Compaction I/O yükü', en: 'Background compaction I/O & space amplification' },
        },
      ],
    },
    keyTakeaways: [
      { tr: 'İndeks `SELECT`’i 100x hızlandırır ama her `INSERT/UPDATE`’i biraz yavaşlatır.', en: 'Indexes speed up `SELECT` 100x while adding write overhead.' },
      { tr: '`WHERE LOWER(col)` gibi fonksiyonlar normal B+Tree indeksini devre dışı bırakır.', en: 'Wrapping columns in functions (`LOWER(col)`) bypasses standard B+Tree indexes.' },
      { tr: 'Her yavaş sorguda ilk iş `EXPLAIN ANALYZE` çıktısına bak.', en: 'Always run `EXPLAIN ANALYZE` on slow queries before guessing.' },
    ],
    codeSnippet: {
      language: 'sql',
      title: { tr: 'Sorgu Planını Ölçme (PostgreSQL)', en: 'Checking Index Usage (PostgreSQL)' },
      code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, email FROM users WHERE email = 'ada@cs.dev';`,
    },
  },
  {
    id: 'acid-transactions',
    parentId: 'databases',
    pillarId: 'databases',
    depth: 2,
    title: {
      tr: 'ACID & Transaction Yönetimi',
      en: 'ACID & Transactions',
    },
    shortSummary: {
      tr: 'Para transferi gibi çok adımlı işlemlerin "ya hep ya hiç" kuralıyla yarım kalmamasını garanti etme.',
      en: 'Guaranteeing multi-step operations execute all-or-nothing without corruption even during crashes.',
    },
    tags: ['acid', 'transaction', 'atomicity', 'isolation', 'wal', 'mvcc', 'rollback', 'commit'],
    intuition: {
      explanation: {
        tr: 'Ali’nin hesabından 500 TL düşüp Veli’nin hesabına 500 TL ekleyeceksin. Tam parayı düşmüşken sunucunun fişi çekilirse ne olur? 500 TL buhar olur! **Transaction**, bu iki adımı tek bir paket yapar: ikisi birden başarılı olmazsa sistem başa sarar (**Rollback**), kimse mağdur olmaz.',
        en: 'Transferring \$500 deducts from Alice and credits Bob. If power dies right after deducting from Alice, \$500 vanishes! A **Transaction** wraps both steps into one indivisible unit: either both succeed (**Commit**) or both undo (**Rollback**).',
      },
      analogy: {
        title: { tr: 'Kargo Teslimatı: İki İmza Olmadan Para Geçmez', en: 'Escrow Contract: All or Nothing' },
        story: {
          tr: 'Emanetçi (Database) önce her şeyi bir deftere (WAL) yazar. İki taraf da şartları onaylamadan kimsenin hesabına dokunulmaz; elektrik gitse bile deftere bakıp yarım işi temizler.',
          en: 'An escrow agent writes the intent into an indelible ledger (WAL) first. Either both signatures complete the deal or everything reverts cleanly.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**A**tomicity (ya hep ya hiç), **C**onsistency (kısıt ihlali yok), **I**solation (eşzamanlı işlemler birbirini bozmaz — **MVCC** snapshot veya kilitler), **D**urability (**WAL — Write-Ahead Logging** ile elektrik kesilse de veri kaybolmaz).',
        en: '**A**tomicity (all-or-nothing), **C**onsistency (invariants hold), **I**solation (concurrent transactions don’t corrupt each other via **MVCC** or locks), **D**urability (**Write-Ahead Log** survives crashes).',
      },
      tradeoffs: {
        tr: 'En katı izolasyon seviyesi (`Serializable`) tüm anomalileri önler ama çakışan transaction’ları sık sık iptal/retry ettirir; çoğu veritabanı performans için `Read Committed` veya `Repeatable Read` varsayar.',
        en: '`Serializable` isolation prevents all race anomalies at higher retry/lock cost; defaults like `Read Committed` trade strictness for throughput.',
      },
      pitfall: {
        tr: 'Bakiye kontrolünü uygulama kodunda yapıp (`if balance >= 100`), ardından ayrı bir `UPDATE` atmak klasik **TOCTOU (Time-of-Check to Time-of-Use)** yarış hatasıdır; atomik `UPDATE ... WHERE balance >= 100` veya Transaction gerekir.',
        en: 'Checking `if (balance >= 100)` in JS and updating in a separate query lets two concurrent requests double-spend; enforce inside a transaction or atomic `WHERE balance >= 100`.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL MVCC & WAL',
        category: 'Transactions',
        usage: {
          tr: 'Okuyucular yazıcıları, yazıcılar okuyucuları kilitlemesin diye satırların sürüm kopyalarını tutar.',
          en: 'Maintains row snapshots (MVCC) so readers never block writers while WAL guarantees durability.',
        },
      },
      {
        name: 'Stripe Double-Entry Ledger',
        category: 'FinTech',
        usage: {
          tr: 'Her finansal hareketi değiştirilemez ACID defter kayıtlarıyla tutarlı saklar.',
          en: 'Records every financial movement in immutable ACID double-entry ledgers.',
        },
      },
    ],
    prerequisites: ['relational-sql'],
    crossLinks: [
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: 'Eşzamanlı transaction’lar kilit ve deadlock yönetimine ihtiyaç duyar', en: 'Concurrent transactions must coordinate locks and avoid deadlocks' },
      },
      {
        targetId: 'distributed-cap',
        relation: { tr: 'Tek makine ACID’i çoklu makineye taşımak CAP takası yaratır', en: 'Distributing ACID across nodes runs directly into CAP tradeoffs' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'begin', label: { tr: 'BEGIN TRANSACTION', en: 'BEGIN TRANSACTION' } },
        { id: 'wal', label: { tr: 'WAL Log’a Yaz', en: 'Write to WAL' } },
        { id: 'exec', label: { tr: 'Adım 1 & 2 (-500 / +500)', en: 'Step 1 & 2 (-500 / +500)' } },
        { id: 'commit', label: { tr: 'COMMIT (Kalıcı)', en: 'COMMIT (Durable)' } },
      ],
      edges: [
        { id: 'ac1', from: 'begin', to: 'wal' },
        { id: 'ac2', from: 'wal', to: 'exec' },
        { id: 'ac3', from: 'exec', to: 'commit' },
      ],
      steps: [
        {
          label: { tr: '1. Başlat & Kaydet', en: '1. Begin & Log' },
          description: { tr: 'Değişiklikler önce kalıcı Write-Ahead Log’a (WAL) yazılır.', en: 'Intent is appended safely to the Write-Ahead Log (WAL) first.' },
          activeNodeIds: ['begin', 'wal'],
          activeEdgeIds: ['ac1'],
        },
        {
          label: { tr: '2. İzole Yürüt', en: '2. Execute Isolated' },
          description: { tr: 'İki bakiye değişimi gerçekleşir; Commit edilene kadar diğer kullanıcılar yarım hali görmez.', en: 'Both account updates run; outside readers never see the half-finished state.' },
          activeNodeIds: ['exec'],
          activeEdgeIds: ['ac2'],
        },
        {
          label: { tr: '3. Onayla veya Geri Al', en: '3. Commit or Rollback' },
          description: { tr: 'Hata yoksa Commit ile kalıcı olur; bir adımda hata çıkarsa Rollback her şeyi sıfırlar.', en: 'If all checks pass, Commit seals it; any failure rolls back cleanly.' },
          activeNodeIds: ['commit'],
          activeEdgeIds: ['ac3'],
        },
      ],
    },
    keyTakeaways: [
      { tr: 'Atomicity: yarım kalan çok adımlı işleri tamamen geri sarar (`Rollback`).', en: 'Atomicity rolls back multi-step failures cleanly.' },
      { tr: 'Durability: onaylı yazmayı WAL dosyasına `fsync` ile mühürler.', en: 'Durability seals committed data sequentially to the WAL.' },
      { tr: 'Bakiye kontrolünü uygulama kodunda değil DB Transaction içinde atomik yap.', en: 'Enforce balance invariants atomically inside the DB transaction.' },
    ],
    codeSnippet: {
      language: 'sql',
      title: { tr: 'Güvenli Atomik Transfer', en: 'Atomic SQL Transfer' },
      code: `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1 AND balance >= 500;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;`,
    },
  },
  {
    id: 'nosql',
    parentId: 'databases',
    pillarId: 'databases',
    depth: 2,
    title: {
      tr: 'NoSQL Türleri (Document, Key-Value, Column, Vector)',
      en: 'NoSQL Models (Document, Key-Value, Column, Vector)',
    },
    shortSummary: {
      tr: 'Katı tablo şemasına sığmayan, yatayda çok hızlı büyüyen veya özel veri biçimleri (JSON, Vektör) için üretilmiş veritabanları.',
      en: 'Specialized non-relational stores built for flexible schemas, massive horizontal scale, or vector search.',
    },
    tags: ['nosql', 'mongodb', 'document', 'key-value', 'dynamodb', 'vector db', 'pinecone', 'sharding'],
    intuition: {
      explanation: {
        tr: 'İlişkisel SQL çoğu iş için harikadır, ama her veri düzenli dikdörtgen tablolara sığmaz. Bazen her ürünün bambaşka özellikleri olan bir JSON belgesi (**Document — MongoDB**), bazen sadece anahtar-değer (**Key-Value — Redis/DynamoDB**), bazen de yapay zekanın anlam koordinatları (**Vector DB**) saklamak istersin.',
        en: 'Relational tables fit most data, yet not everything is a neat spreadsheet. Sometimes you want nested product JSON (**Document — MongoDB**), raw speed lookups (**Key-Value — DynamoDB**), wide time-series (**Column**), or AI meaning coordinates (**Vector DB**).',
      },
      analogy: {
        title: { tr: 'Klasör Dolabı vs Etiketli Kutular', en: 'Uniform Filing Forms vs Flexible Folders' },
        story: {
          tr: 'SQL her müşteriden aynı 10 kutucuklu formu doldurmasını ister. Document NoSQL ise her müşterinin dosyasına farklı ekstra sayfalar (esnek şema) koymana izin verir.',
          en: 'SQL asks every record to fill the same rigid form. Document NoSQL lets each folder hold custom shapes without altering the cabinet.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '4 ana NoSQL ailesi: 1) **Key-Value** (Redis, DynamoDB), 2) **Document** (MongoDB), 3) **Wide-Column** (Cassandra — yüksek yazma & Sharding), 4) **Graph & Vector** (Neo4j, pgvector/Qdrant — HNSW ile en yakın komşu araması). Yatay ölçekleme için **Sharding** (veriyi anahtar hash’ine göre sunuculara bölme) kullanılır.',
        en: 'Four families: **Key-Value** (Redis, DynamoDB), **Document** (MongoDB), **Wide-Column** (Cassandra), and **Graph/Vector** (Neo4j, Qdrant/pgvector using HNSW). Horizontal scale relies on **Sharding** partitions across nodes.',
      },
      tradeoffs: {
        tr: 'Şemasızlık hızlı başlangıç verir ama veri kalitesi kontrolünü uygulama koduna yükler; ilişkili (JOIN gereken) verileri NoSQL’de tutmak veri çoğaltmaya ve senkronizasyon yüküne yol açar.',
        en: 'Schemaless freedom speeds early iteration, yet pushes validation onto app code and makes cross-entity JOINs awkward.',
      },
      pitfall: {
        tr: 'İlişkileri yoğun (sipariş-müşteri-fatura-stok) bir projede sırf "NoSQL popüler" diye Document DB seçip uygulama kodunda manuel `JOIN` yazmaya çalışmak.',
        en: 'Picking a Document DB for heavily relational data and re-implementing brittle JOINs inside application code.',
      },
    },
    examples: [
      {
        name: 'MongoDB / DynamoDB',
        category: 'Document / Key-Value',
        usage: {
          tr: 'Esnek kataloglar, kullanıcı profilleri ve yüksek trafikli sunucusuz uygulamalarda kullanılır.',
          en: 'Stores dynamic product catalogs and scales serverless key-value workloads.',
        },
        alternatives: [
          {
            name: 'Firebase Firestore / Couchbase',
            note: {
              tr: 'Mobil uygulamalarla anlık canlı senkronizasyon (real-time sync) sunan belge veritabanları.',
              en: 'Document stores specializing in real-time mobile sync and offline-first apps.',
            },
          },
          {
            name: 'Apache Cassandra / ScyllaDB',
            note: {
              tr: 'Çok yüksek yazma hacmi için tek lider olmadan (leaderless) çalışan geniş sütunlu (Wide-Column) NoSQL sistemleri.',
              en: 'Leaderless wide-column engines built for extreme multi-region write throughput.',
            },
          },
        ],
      },
      {
        name: 'pgvector / Qdrant',
        category: 'Vector Search (RAG)',
        usage: {
          tr: 'LLM uygulamalarında metin embedding vektörlerini saklayıp anlamsal benzerlik araması yapar.',
          en: 'Stores AI embeddings for fast semantic similarity search in RAG pipelines.',
        },
        alternatives: [
          {
            name: 'Pinecone / Milvus / Weaviate',
            note: {
              tr: 'Milyarlarca AI vektörünü yönetmek için özel olarak tasarlanmış bulut veya açık kaynak vektör veritabanları.',
              en: 'Dedicated cloud-managed or open-source vector databases scaling to billions of embeddings.',
            },
          },
        ],
      },
    ],
    prerequisites: ['relational-sql'],
    crossLinks: [
      {
        targetId: 'distributed-cap',
        relation: { tr: 'Yatay ölçekli NoSQL sistemleri CAP ve Sharding ile yönetilir', en: 'Sharded NoSQL clusters balance CAP tradeoffs directly' },
      },
      {
        targetId: 'deep-learning-llm',
        relation: { tr: 'Vector DB’ler LLM’lere güncel hafıza (RAG) sağlar', en: 'Vector DBs power semantic retrieval (RAG) for LLMs' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'SQL (İlişkisel)', en: 'SQL (Relational)' },
      rightTitle: { tr: 'NoSQL (Document / KV / Vector)', en: 'NoSQL (Document / KV / Vector)' },
      rows: [
        {
          aspect: { tr: 'Şema', en: 'Schema' },
          left: { tr: 'Katı şema + Foreign Key bütünlüğü', en: 'Strict schema + Foreign Key integrity' },
          right: { tr: 'Esnek / dinamik yapı', en: 'Flexible / schema-on-read' },
        },
        {
          aspect: { tr: 'Ölçekleme', en: 'Scaling' },
          left: { tr: 'Genelde dikey + okuma kopyaları', en: 'Vertical scale + read replicas' },
          right: { tr: 'Yatay Sharding için tasarlanmış', en: 'Built for horizontal sharding' },
        },
        {
          aspect: { tr: 'Ne Zaman Seçilir?', en: 'When to Pick' },
          left: { tr: 'Varsayılan seçim; karmaşık ilişkiler & ACID', en: 'Default choice for complex relations & ACID' },
          right: { tr: 'Dev yazma yükü, önbellek veya AI vektör araması', en: 'Massive throughput, caching, or AI vector similarity' },
        },
      ],
    },
  },
  {
    id: 'caching-redis',
    parentId: 'databases',
    pillarId: 'databases',
    depth: 2,
    title: {
      tr: 'Önbellekleme Stratejileri (Caching & Redis)',
      en: 'Caching Strategies & Redis',
    },
    shortSummary: {
      tr: 'Sık sorulan sonuçları diske inmeden RAM’de tutup yanıt süresini 50 ms’den 1 ms’ye indirme.',
      en: 'Keeping hot query results in RAM to drop response latency from 50 ms down to <1 ms.',
    },
    tags: ['cache', 'redis', 'cdn', 'ttl', 'lru', 'cache invalidation', 'önbellek'],
    intuition: {
      explanation: {
        tr: 'Bir haber sitesinin ana sayfasını aynı dakikada 100.000 kişi açıyorsa, veritabanına 100.000 kez aynı ağır sorguyu sormak çılgınlıktır! Cevabı bir kez hesaplayıp süper hızlı RAM deposuna (**Redis**) koyarsın; sonraki 99.999 kişi cevabı mikrosaniyede oradan alır.',
        en: 'If 100,000 users open a homepage every minute, running the same heavy SQL query 100,000 times melts your DB. Compute it once, store it in RAM (**Redis**), and serve the next 99,999 users in under a millisecond.',
      },
      analogy: {
        title: { tr: 'Kütüphane Masasındaki Hazır Fotokopi', en: 'Desk Reference Cheat-Sheet' },
        story: {
          tr: 'Arşive her seferinde inip ağır ansiklopediyi taşımak yerine, herkesin sorduğu o sayfayı masanın üstüne koyarsın. Tek sorun: asıl kitap güncellenince masadaki fotokopiyi de yenilemeyi unutmamaktır (**Cache Invalidation**)!',
          en: 'Instead of walking down to the basement archive for the same fact 1,000 times, keep a copy on your desk. The only hard part? Remembering to replace your copy when the archive updates (**Cache Invalidation**)!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'En yaygın desen **Cache-Aside (Lazy Loading)**: Önce Redis’e bak -> Cache Hit ise dön; Cache Miss ise DB’den oku, Redis’e `TTL` ile yaz ve dön. Bellek dolduğunda **LRU (Least Recently Used)** veya **LFU** ile eski anahtarlar atılır.',
        en: 'The standard **Cache-Aside** pattern: check Redis -> on Hit return immediately; on Miss query DB, populate Redis with a `TTL`, and return. Full caches evict old keys via **LRU** or **LFU**.',
      },
      tradeoffs: {
        tr: 'Önbellek hız ve maliyet tasarrufu sağlar ama tutarsızlık (bayat veri / stale read) riskini getirir. TTL çok kısa olursa veritabanı yükü artar; çok uzun olursa eski veri görünür.',
        en: 'Caching slashes latency and DB load at the risk of stale reads; tuning TTL balances freshness against DB protection.',
      },
      pitfall: {
        tr: '**Cache Stampede (Thundering Herd):** Çok popüler bir anahtarın TTL’i bittiği saniye gelen 5.000 isteğin hepsi aynı anda DB’ye saldırıp veritabanını çökertebilir; kilitleme (singleflight) veya erken yenileme gerekir.',
        en: '**Cache Stampede:** When a hot key expires, thousands of simultaneous requests miss and slam the DB at once unless coalesced.',
      },
    },
    examples: [
      {
        name: 'Redis / Valkey',
        category: 'In-Memory Cache',
        usage: {
          tr: 'Oturum verileri, API yanıt önbelleği, Rate Limiting sayaçları ve liderlik tabloları (Sorted Sets) için standarttır.',
          en: 'Industry standard for response caching, rate limiters, sessions, and real-time leaderboards.',
        },
        alternatives: [
          {
            name: 'Memcached / Dragonfly',
            note: {
              tr: 'Memcached ultra sade çok çekirdekli önbellektir; Dragonfly ise modern donanımda çok çekirdeği verimli kullanan Redis uyumlu motordur.',
              en: 'Memcached is a minimal multi-threaded cache; Dragonfly is a modern multi-core Redis-compatible store.',
            },
          },
        ],
      },
      {
        name: 'CDN Edge Caching (Cloudflare)',
        category: 'Web Performance',
        usage: {
          tr: 'Resim, JS ve statik HTML’i kullanıcının kendi şehrindeki sunucuda önbellekler.',
          en: 'Caches static assets and edge responses inside PoPs close to end users.',
        },
      },
    ],
    prerequisites: ['hash-tables', 'relational-sql'],
    crossLinks: [
      {
        targetId: 'hash-tables',
        relation: { tr: 'Redis O(1) erişim için bellekte Hash Tablosu kullanır', en: 'Redis relies on in-memory hash tables for O(1) reads' },
      },
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'Donanım Cache ile aynı mantık: sıcak veriyi RAM’de tut', en: 'Mirrors CPU cache principles at distributed app scale' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'app', label: { tr: 'Backend API', en: 'Backend API' } },
        { id: 'redis', label: { tr: 'Redis (RAM <1ms)', en: 'Redis (RAM <1ms)' } },
        { id: 'db', label: { tr: 'PostgreSQL (Disk)', en: 'PostgreSQL (Disk)' } },
      ],
      edges: [
        { id: 'ca1', from: 'app', to: 'redis', label: { tr: '1. Kontrol et', en: '1. Check' } },
        { id: 'ca2', from: 'app', to: 'db', label: { tr: '2. Miss -> Oku', en: '2. Miss -> Query' } },
        { id: 'ca3', from: 'db', to: 'redis', label: { tr: '3. TTL ile yaz', en: '3. Populate TTL' } },
      ],
      steps: [
        {
          label: { tr: '1. Önce Cache’e Sor', en: '1. Check Cache First' },
          description: { tr: 'API önce Redis’e bakar. Veri oradaysa (**Cache Hit**) 1 ms’de döner; DB yorulmaz!', en: 'API checks Redis first. On a **Cache Hit**, it replies in <1 ms without touching Postgres!' },
          activeNodeIds: ['app', 'redis'],
          activeEdgeIds: ['ca1'],
        },
        {
          label: { tr: '2. Cache Miss Durumu', en: '2. On Cache Miss' },
          description: { tr: 'Veri yoksa (**Cache Miss**) asıl veritabanından okunur.', en: 'If missing (**Cache Miss**), query the primary database.' },
          activeNodeIds: ['db'],
          activeEdgeIds: ['ca2'],
        },
        {
          label: { tr: '3. Doldur & Sonrakileri Hızlandır', en: '3. Warm Cache' },
          description: { tr: 'Sonuç TTL süresiyle Redis’e yazılır; sonraki binlerce istek artık Hit olur.', en: 'Save result into Redis with a TTL so subsequent requests hit memory.' },
          activeNodeIds: ['redis'],
          activeEdgeIds: ['ca3'],
        },
      ],
    },
  },
];

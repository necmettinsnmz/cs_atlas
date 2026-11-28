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
        tr: 'Bir uygulamanın içinde tuttuğun bir değişken ya da liste sadece geçici bellekte (RAM) yaşar; sunucu yeniden başladığında ya da elektrik kesildiğinde o verilerin tamamı bir anda silinir. Gerçek dünyada ise banka bakiyeleri, kullanıcı hesapları veya sipariş kayıtları hiçbir koşulda kaybolmamalıdır.\n\nVeritabanları (Databases), veriyi diske kalıcı biçimde yazan, aynı anda binlerce kullanıcının yaptığı okuma ve yazma işlemlerini birbirini ezmeden sıraya koyan ve aradığın tek bir satırı milyonlarca kayıt içinden milisaniyede bulup getiren özel sistemlerdir.\n\nDoğru veri sistemini kurmak bir yazılımın kaderini belirler: yavaş bir veritabanı bütün uygulamayı kilitlerken, iyi modellenmiş ve indekslenmiş bir veritabanı milyonlarca kullanıcıya akıcı bir deneyim sunar.',
        en: 'Variables and arrays in your program live in temporary memory (RAM)—the moment a server restarts or loses power, everything vanishes. Real applications cannot afford to lose bank balances, user accounts, or order histories when a machine reboots.\n\nDatabases solve this by persisting terabytes of data safely onto disk, coordinating thousands of simultaneous reads and writes without corrupting records, and locating any single item out of millions in just a few milliseconds.\n\nChoosing and structuring your data layer often determines whether an application scales effortlessly or grinds to a halt under real user traffic.',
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
        tr: '**Temel Mimari:** Modern veri sistemleri üç ana katman üzerinde çalışır: sorguları anlayan ve en ucuz çalışma planını çıkaran **Sorgu Planlayıcı (Query Optimizer)**, veriyi disk sayfalarına yerleştiren **Depolama Motoru (Storage Engine — B+Tree veya LSM-Tree)** ve eşzamanlı işlemleri koruyan **İşlem Yöneticisi (Transaction Manager)**.\n\n**Perde Arkasında Adım Adım:** Bir veri değişikliği geldiğinde veritabanı önce bunu sıralı bir güvenlik defterine (**Write-Ahead Log — WAL**) yazar ve diske mühürler (`fsync`). Ardından bellek içi önbellek sayfalarını (**Buffer Pool**) günceller ve çoklu kullanıcıların birbirini engellememesi için satırların zaman damgalı sürümlerini (**MVCC — Multi-Version Concurrency Control**) yönetir.\n\n**Ölçek ve Pratik Etki:** İş yüküne göre ilişkisel sistemler (PostgreSQL/MySQL) güçlü tutarlılık (**ACID**) ve karmaşık birleştirmeler (**JOIN**) sunarken, dağıtık **NoSQL** sistemleri yatay bölümleme (**Sharding**) ile devasa yazma yükünü karşılar; **Redis** gibi bellek içi depolar ise sıcak veriyi mikrosaniyede sunarak ana veritabanını korur.',
        en: '**Core Architecture:** Modern data engines coordinate three layers: a **Query Optimizer** that turns declarative queries into fast execution plans, a **Storage Engine** (**B+Tree** or **LSM-Tree**) organizing bytes on SSD pages, and a **Transaction Manager** enforcing safety under concurrency.\n\n**Under the Hood Step-by-Step:** Before modifying data pages in place, the engine appends changes sequentially to a **Write-Ahead Log (WAL)** and flushes to disk (`fsync`) so crashes never lose committed work. Meanwhile, an in-memory **Buffer Pool** caches hot disk pages, and **MVCC (Multi-Version Concurrency Control)** keeps timestamped row versions so readers never block writers.\n\n**Scale & Practical Impact:** Relational engines (PostgreSQL, MySQL) excel at strict **ACID** guarantees and flexible **JOIN**s, **NoSQL** stores trade rigid schemas for horizontal **Sharding** or specialized shapes (documents, vectors), and in-memory stores (**Redis**) absorb hot read traffic in sub-milliseconds.',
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
        tr: 'Bir e-ticaret sisteminde müşterinin adını ve teslimat adresini her sipariş satırının içine kopyaladığını düşün. Müşteri adresini değiştirdiğinde geçmişteki 50 ayrı sipariş satırını tek tek bulup güncellemek zorunda kalırsın; birini atlarsan veri birbiriyle çelişir.\n\n**İlişkisel Model (Relational Model)** bu sorunu veriyi temiz tablolara bölerek çözer: müşteriler bir tabloda, siparişler başka bir tabloda durur ve iki tablo birbirine yalnızca kimlik numarasıyla (`user_id`) bağlanır. Bu sayede her bilgi tek bir yerde yaşar.\n\n**SQL** ise veritabanıyla konuşmanın bildirimsel (declarative) yoludur. "Önce şu diziyi döngüye al, sonra eşleştir" gibi adımları tek tek yazmazsın; sadece ne istediğini (`SELECT ... JOIN ... WHERE ...`) söylersin, veritabanı en hızlı yolu kendisi bulur.',
        en: 'Imagine copying a customer’s full name and address onto every single order row. The day they move, you would have to hunt down and update 50 separate rows—missing even one leaves contradictory records behind.\n\nThe **Relational Model** solves this by splitting entities into clean tables: Customers live in one table, Orders in another, linked purely by an ID reference (`user_id`). Every fact lives in a single authoritative place.\n\n**SQL** is the declarative language used to ask questions across those tables. Instead of writing manual `for` loops to scan files, you simply describe *what* result you want, and the database figures out the fastest way to gather and combine it.',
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
        tr: '**Temel Mekanizma:** İlişkisel tasarım, veri tekrarını ve güncelleme anomalilerini ortadan kaldırmak için **Normalizasyon (Normalization — 1NF, 2NF, 3NF)** kurallarını uygular. Tablolar arası bağlar **Yabancı Anahtar (Foreign Key)** kısıtlarıyla korunur; yani var olmayan bir `user_id` için yetim bir sipariş satırı eklenmesine veritabanı motoru izin vermez.\n\n**Perde Arkasında Adım Adım:** Bir SQL sorgusu sunucuya ulaştığında önce ayrıştırıcı (**Parser**) sözdizimini kontrol eder. Ardından **Sorgu Planlayıcı (Query Optimizer)**, tablo boyutları ve sütun dağılım istatistiklerine (`ANALYZE`) bakarak en düşük maliyetli çalışma ağacını üretir: az satırlı eşleşmelerde **Nested Loop Join**, büyük tablolarda **Hash Join**, önceden sıralı akışlarda ise **Merge Join** seçer.\n\n**Ölçek ve Pratik Etki:** İyi tasarlanmış şema ve `EXPLAIN ANALYZE` ile doğrulanmış sorgu planları sayesinde tek bir PostgreSQL sunucusu on binlerce sorguyu milisaniye altında işleyebilir. Uygulama geliştirmede tip güvenli ORM araçları (Prisma, Drizzle) şemayı doğrudan kod tiplerine bağlayarak derleme anında hata yakalar.',
        en: '**Core Mechanism:** Relational modeling applies **Normalization (1NF–3NF)** so non-key attributes depend strictly on the table’s primary key, eliminating update anomalies. **Foreign Key** constraints enforce referential integrity at the engine level so orphan child rows cannot be inserted.\n\n**Under the Hood Step-by-Step:** When SQL arrives, the parser validates syntax and semantics, then the cost-based **Query Optimizer** inspects table statistics (`ANALYZE`) to pick the cheapest physical plan—choosing **Nested Loop Join** for selective indexed lookups, **Hash Join** for large unsorted sets, or **Merge Join** for pre-sorted streams.\n\n**Scale & Practical Impact:** Pairing clean schemas with `EXPLAIN ANALYZE` plan inspection lets a single relational node handle tens of thousands of queries per second. Modern type-safe ORMs (Prisma, Drizzle) bridge relational schemas directly to TypeScript types so column mismatches fail at build time.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sipariş, fatura, kullanıcı ve yetki gibi birbiriyle ilişkili verilerde, veri bütünlüğünün ve esnek raporlamanın kritik olduğu neredeyse tüm projelerde varsayılan seçim olarak kullan.',
          en: 'Use as the default backbone for almost any application with structured entities, relationships (orders, users, billing), and strict integrity needs.',
        },
        avoidWhen: {
          tr: 'Saniyede yüz binlerce ham sensör/log verisi akan şemasız zaman serilerinde veya tek anahtarla mikrosaniyede okunan geçici önbellek verilerinde tek başına ilişkisel JOIN yüküne girme.',
          en: 'Avoid forcing rigid relational JOINs on ultra-high-throughput raw telemetry streams or ephemeral key-value session caches better served by time-series or in-memory stores.',
        },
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
        tr: '1.000 sayfalık kalın bir kitapta "B+Tree" kavramının geçtiği bölümü bulmak için 1. sayfadan başlayıp 1.000. sayfaya kadar tek tek okur musun? Elbette hayır; kitabın sonundaki alfabetik **İndeks (Dizin)** bölümüne bakar ve doğrudan 412. sayfayı açarsın.\n\nİndeksi olmayan bir veritabanı tablosunda `WHERE email = ...` araması yaptığında veritabanı tam olarak o yavaş yolu izler: baştan sona tüm satırları tek tek okur (**Full Table Scan**). Tabloda 100 satır varken bunu hissetmezsin, ama 10 milyon satıra ulaşınca tek bir sorgu saniyeler sürer ve tüm sistemi kilitler.\n\n**Veritabanı İndeksi**, seçtiğin sütunun değerlerini (örneğin `email` veya `created_at`) sıralı ve çok katmanlı bir arama yapısında ayrıca tutar. Böylece veritabanı 10 milyon satırın tamamını okumak yerine yalnızca 3 veya 4 küçük sıçramayla aradığın satırın diskteki adresine milisaniyede ulaşır.',
        en: 'If you need to find "B+Tree" inside a 1,000-page textbook, you never read page 1 through page 1,000 from cover to cover. You flip to the **Index** at the back, spot the page number, and jump straight to page 412.\n\nWithout an index, a database answering `WHERE email = ...` is forced to read every single row on disk from start to finish (**Full Table Scan**). That feels instant with 100 rows, yet takes seconds and melts CPU/disk I/O once a table reaches 10 million rows.\n\nA **Database Index** maintains a compact, sorted auxiliary lookup structure pointing directly to row locations. Instead of scanning millions of records, the engine follows just 3 or 4 page hops to pinpoint the exact record in milliseconds.',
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
        tr: '**Temel Mekanizma:** Klasik ilişkisel veritabanları (PostgreSQL, MySQL) disk sayfalarına hizalı **B+Tree** yapısını kullanır. Normal ikili ağaçtan farklı olarak her B+Tree düğümü 8–16 KB boyutunda bir disk sayfasıdır ve içinde yüzlerce anahtar (**High Fanout ~400–500**) barındırır; bu sayede sadece 3–4 seviye derinlikle yüz milyonlarca satırı adresler.\n\n**Perde Arkasında Adım Adım:** Bir aralık sorgusu (`WHERE price BETWEEN 100 AND 200` veya `ORDER BY created_at`) geldiğinde B+Tree kökten aşağıya doğru sadece 3–4 sayfa atlar ve en alttaki yaprak katmanına iner. Tüm yaprak sayfalar birbirine çift yönlü bağlı liste gibi bağlandığı için motor geriye dönmeden yan yana sıralı okuyarak sonucu hızla döndürür.\n\n**Yazma Odaklı Alternatif (LSM-Tree):** RocksDB ve Cassandra gibi çok yoğun yazma alan sistemler ise rastgele disk sayfalarını güncellemek yerine önce bellekteki **MemTable**’a yazar, ardından sıralı olarak diske **SSTable** dosyaları halinde döker ve arka planda birleştirme (**Compaction**) yaparak disk yazma hızını katlar.',
        en: '**Core Mechanism:** Traditional relational databases (PostgreSQL, MySQL) default to **B+Tree** indexes aligned to 8–16 KB disk pages. Because each node packs hundreds of routing keys (fanout ~400–500), just 3–4 tree levels can index hundreds of millions of rows.\n\n**Under the Hood Step-by-Step:** For a point or range query (`WHERE price BETWEEN 100 AND 200`), the engine traverses 3–4 internal pages from root to leaf, lands on the starting key, and slides along doubly linked leaf pages sequentially without climbing back up the tree.\n\n**Write-Heavy Alternative (LSM-Tree):** Engines built for extreme write ingestion (RocksDB, Cassandra) avoid random in-place page writes by buffering inserts in an in-memory **MemTable**, flushing sorted immutable **SSTable** files sequentially to disk, and merging them asynchronously via background **Compaction**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sorguların `WHERE`, `JOIN ON`, `ORDER BY` ve `GROUP BY` kısımlarında sıkça filtrelenen yüksek seçiciliğe sahip (`email`, `tenant_id`, `created_at`) sütunlarda mutlaka kullan.',
          en: 'Index columns frequently targeted by `WHERE`, `JOIN ON`, `ORDER BY`, or `GROUP BY` clauses—especially high-cardinality keys like `email`, `tenant_id`, or timestamps.',
        },
        avoidWhen: {
          tr: 'Çok küçük tablolarda, yalnızca `%1`–`%2` seçiciliği olan boolean sütunlarda veya her eklenen indeksin yazma hızını ciddi düşürdüğü aşırı yazma-yoğun log tablolarında gereksiz indeks biriktirme.',
          en: 'Avoid over-indexing tiny tables, low-cardinality boolean flags, or write-saturated append logs where maintaining extra indexes hurts ingest throughput.',
        },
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
        tr: 'Ali’nin hesabından 500 TL düşüp Veli’nin hesabına 500 TL aktaracaksın. Tam Ali’nin parasını düşmüşken sunucunun fişi çekilirse ya da ikinci adımda bir hata çıkarsa ne olur? 500 TL sistemde buharlaşır!\n\n**Transaction (İşlem)**, birbiriyle bağlantılı birden fazla veritabanı adımını tek bir bölünmez paket haline getirir. Kuralları basittir: ya paketteki tüm adımlar eksiksiz tamamlanıp onaylanır (**Commit**), ya da en ufak bir hatada sistem yapılan her şeyi başa sarar (**Rollback**) ve sanki hiçbir şey olmamış gibi tertemiz kalır.\n\nBu garanti olmasaydı, aynı anda binlerce kişinin bilet aldığı veya ödeme yaptığı hiçbir finansal ya da e-ticaret uygulamasını güvenle çalıştıramazdık.',
        en: 'Suppose transferring $500 requires two steps: deduct $500 from Alice, then add $500 to Bob. If power cuts out right after the deduction, $500 vanishes into thin air!\n\nA **Transaction** bundles related steps into a single indivisible unit. Its rule is simple: either every step succeeds and seals permanently (**Commit**), or any failure automatically undoes all partial edits (**Rollback**) so the database stays clean.\n\nWithout this guarantee, concurrent payments, inventory reservations, and account transfers would constantly leak money or corrupt shared state.',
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
        tr: '**Temel Mekanizma (ACID):** **Atomicity (Bölünmezlik)** çok adımlı işlerin ya hep ya hiç olmasını, **Consistency (Tutarlılık)** şema ve iş kurallarının (`CHECK`, `FOREIGN KEY`) asla bozulmamasını, **Isolation (Yalıtım)** eşzamanlı işlemlerin birbirinin yarım halini görmemesini, **Durability (Kalıcılık)** ise onaylanan verinin elektrik gitse bile silinmemesini sağlar.\n\n**Perde Arkasında Adım Adım:** `BEGIN` ile başlayan bir transaction içindeki değişiklikler önce kalıcı günlük dosyasına (**Write-Ahead Log — WAL**) eklenir. Eşzamanlı kullanıcıların birbirini kilitlememesi için modern motorlar **MVCC (Multi-Version Concurrency Control)** kullanır: güncellenen satırın eski sürümü saklanır, böylece başka bir sorgu kendi başlangıç anındaki tutarlı fotoğrafı okur; `COMMIT` geldiğinde WAL `fsync` ile diske mühürlenir.\n\n**Ölçek ve Pratik Etki:** Yüksek trafikli sistemlerde `Read Committed`, `Repeatable Read` ve `Serializable` gibi izolasyon seviyeleri arasında bilinçli seçim yapılır. Katı seviyeler yarış koşullarını tamamen önler ama çakışma anında uygulama katmanının işlemi yeniden denemesini (**Retry**) gerektirir.',
        en: '**Core Mechanism (ACID):** **Atomicity** enforces all-or-nothing execution; **Consistency** guarantees constraints (`CHECK`, `FOREIGN KEY`) remain valid; **Isolation** hides half-finished edits from concurrent sessions; **Durability** ensures committed writes survive crashes.\n\n**Under the Hood Step-by-Step:** Inside `BEGIN ... COMMIT`, edits first append to the **Write-Ahead Log (WAL)**. To keep concurrent readers from blocking writers, engines use **MVCC (Multi-Version Concurrency Control)**, preserving row snapshots while changes are in flight; on `COMMIT`, an `fsync` seals the WAL record onto durable storage.\n\n**Scale & Practical Impact:** Engineers balance safety and throughput via isolation levels (`Read Committed`, `Repeatable Read`, `Serializable`). Stricter isolation prevents subtle concurrency races at the cost of occasional abort-and-retry loops in application code.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Para transferi, stok düşümü, sipariş oluşturma ve birbirine bağlı birden fazla tabloyu tutarlı güncellemen gereken her iş akışında mutlaka Transaction kullan.',
          en: 'Wrap every multi-step mutation involving balances, inventory, bookings, or cross-table invariants inside an ACID transaction.',
        },
        avoidWhen: {
          tr: 'Dış HTTP API çağrısı veya e-posta gönderimi gibi saniyeler sürebilen ağ işlemlerini açık bir veritabanı Transaction’ı içinde tutma; bu durum bağlantıları ve satır kilitlerini uzun süre rehin alır.',
          en: 'Never hold a database transaction open across slow external HTTP calls or email sends, as it pins connection pools and row locks for seconds.',
        },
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
        tr: 'İlişkisel SQL tabloları pek çok iş için idealdir, fakat dünyadaki her veri düzenli dikdörtgen satır ve sütunlara kolayca sığmaz. Örneğin bir e-ticaret kataloğunda tişörtün bedeni ve rengi varken, dizüstü bilgisayarın işlemcisi, ekran kartı ve batarya kapasitesi vardır; her kategori için yüzlerce boş sütun açmak kullanışsızdır.\n\n**NoSQL** veritabanları tam bu farklı ihtiyaçlar için doğmuştur: bazen iç içe geçmiş esnek JSON belgeleri (**Document — MongoDB**), bazen tek bir anahtarla mikrosaniyede okunan değerler (**Key-Value — DynamoDB/Redis**), bazen de yapay zekanın metinlerden çıkardığı anlam koordinatları (**Vector DB**) saklanır.\n\nAyrıca tek bir sunucunun disk ve yazma sınırını aşan dev uygulamalarda NoSQL sistemleri veriyi baştan birden fazla makineye bölerek (**Sharding**) kolayca yatay büyüme sağlar.',
        en: 'Relational tables fit structured business records well, yet not every dataset looks like a neat uniform spreadsheet. In a product catalog, a t-shirt has size and fabric while a laptop has CPU, RAM, and battery specs—forcing all of them into identical columns leaves most cells empty.\n\n**NoSQL** databases trade rigid tables for specialized shapes: flexible nested JSON objects (**Document — MongoDB**), ultra-fast lookups by ID (**Key-Value — DynamoDB/Redis**), massive time-series (**Wide-Column**), or AI meaning coordinates (**Vector DB**).\n\nJust as importantly, many NoSQL engines are designed from day one to split data cleanly across dozens of commodity servers (**Sharding**) when traffic outgrows a single machine.',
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
        tr: '**Temel Aileler:** NoSQL dört ana mimariye ayrılır: 1) **Key-Value** (Redis, DynamoDB) anahtar hash’i ile `O(1)` erişim sunar; 2) **Document** (MongoDB, Firestore) JSON/BSON belgelerini kendi içinde indeksler; 3) **Wide-Column** (Cassandra, ScyllaDB) lidersiz (**Leaderless**) düğümler ve LSM-Tree ile devasa yazma yükünü taşır; 4) **Graph & Vector** (Neo4j, Qdrant/pgvector) ağ ilişkilerini veya **HNSW** grafıyla en yakın anlamsal komşuları arar.\n\n**Perde Arkasında Dağıtım (Sharding & Replication):** Yatay ölçekleme için veri, seçilen bir bölümleme anahtarına (**Partition / Shard Key**) göre sunuculara dağıtılır. Örneğin `Consistent Hashing` halkası yeni sunucu eklendiğinde taşınan veri miktarını en aza indirir ve her parça yüksek erişilebilirlik için genellikle 3 düğüme kopyalanır.\n\n**Ölçek ve Pratik Etki:** Şema kontrolünü (`Schema-on-Read`) uygulama katmanına devretmek ilk geliştirme hızını artırır, ancak tablolar arası `JOIN` gereksinimi doğduğunda ilişkisel SQL (ve PostgreSQL’in `JSONB` + `pgvector` hibrit yetenekleri) çoğu ekipte çok daha az karmaşıklık üretir.',
        en: '**Four Core Families:** NoSQL spans four distinct engines: **Key-Value** (Redis, DynamoDB) for `O(1)` hash lookups; **Document** (MongoDB, Firestore) indexing nested JSON/BSON trees; **Wide-Column** (Cassandra, ScyllaDB) pairing leaderless nodes with LSM-Trees for massive ingest; and **Graph/Vector** (Neo4j, Qdrant/pgvector) traversing edges or **HNSW** similarity graphs.\n\n**Under the Hood (Sharding & Replication):** To scale horizontally beyond one server, rows are routed across nodes by a **Partition (Shard) Key**—often using **Consistent Hashing** so adding nodes moves minimal data—while replicating each shard across 3 machines for fault tolerance.\n\n**Scale & Practical Impact:** Deferring schema checks to read time (**Schema-on-Read**) speeds early prototyping, though modern PostgreSQL (`JSONB` + `pgvector`) covers many hybrid document/vector workloads without operating a separate cluster.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Heterojen JSON belgeleri, aşırı yüksek yazma hacimli sensör/telemetri akışları, basit anahtar-değer ölçeklemesi veya AI embedding vektör araması (RAG) gerektiğinde seç.',
          en: 'Choose when storing polymorphic JSON documents, ingesting extreme write volumes, scaling simple key-value lookups horizontally, or running AI vector similarity search.',
        },
        avoidWhen: {
          tr: 'Veriler arasında çoklu tablo `JOIN`’i, katı finansal ACID tutarlılığı ve sık değişen ad-hoc analitik raporlama gereken projelerde sırf trend diye ilişkisel SQL’den vazgeçme.',
          en: 'Avoid picking Document/KV NoSQL for heavily interconnected business domains requiring multi-entity `JOIN`s and strict relational constraints.',
        },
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
        tr: 'Bir haber sitesinin ana sayfasını aynı dakikada 100.000 kişi açtığında, herkesin gördüğü son dakika listesi aslında aynıdır. Buna rağmen veritabanına 100.000 kez aynı ağır `SELECT` + `JOIN` sorgusunu yollamak sunucuyu dakikalar içinde kilitler.\n\n**Önbellekleme (Caching)**, sık sorulan ve maliyeti yüksek sonuçları diske inmeden doğrudan süper hızlı geçici bellekte (**RAM — Redis**) saklama sanatıdır. Cevabı bir kez hesaplayıp RAM’e koyarsın; sonraki 99.999 istek veritabanına hiç uğramadan yanıtı 1 milisaniyenin altında alır.\n\nElbette hız ücretsiz değildir: asıl veritabanındaki bilgi değiştiğinde önbellekteki kopyanın da güncellenmesi veya süresinin dolması (**TTL — Time-To-Live**) gerekir; aksi halde kullanıcılar birkaç saniye veya dakika boyunca eski veriyi görmeye devam eder.',
        en: 'When 100,000 visitors load the same homepage in a single minute, running the exact same heavy SQL query 100,000 times will quickly overwhelm your database disk and CPU.\n\n**Caching** keeps the computed answers for frequent reads inside ultra-fast memory (**RAM — Redis**). You compute the query once, park the result in RAM, and serve the next 99,999 requests in under a millisecond without touching disk.\n\nThe classic catch is freshness: whenever the underlying database row changes, the cached copy must either expire via a **TTL (Time-To-Live)** or be explicitly invalidated so users do not read stale data.',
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
        tr: '**Temel Desen (Cache-Aside / Lazy Loading):** Uygulama önce Redis’e sorar. Veri bellekte varsa (**Cache Hit**) doğrudan ~0.5 ms’de döner; yoksa (**Cache Miss**) ana veritabanından okur, sonucu bir **TTL (Time-To-Live)** süresiyle Redis’e yazar ve yanıtı döner.\n\n**Bellek Yönetimi ve Atım (Eviction):** RAM sınırlı ve pahalı olduğu için önbellek dolduğunda hangi anahtarın silineceğine karar verilmelidir. **LRU (Least Recently Used)** en uzun süredir dokunulmayanı, **LFU (Least Frequently Used)** ise en az sıklıkla sorulanı atar; Redis bu yapıları bellek içi **Hash Tablosu** üzerinde `O(1)` hızında yönetir.\n\n**Ölçek ve Pratik Etki:** Doğru kurulan bir önbellek katmanı (CDN + Redis) ana veritabanı yükünü %80–95 oranında azaltır. Ancak sıcak bir anahtarın TTL’i bittiği saniye binlerce isteğin aynı anda DB’ye saldırmasını (**Cache Stampede**) önlemek için istek birleştirme (**Singleflight**) veya rastgele TTL sapması (**Jitter**) eklenmelidir.',
        en: '**Core Pattern (Cache-Aside):** The API checks Redis first. On a **Cache Hit**, it replies in ~0.5 ms; on a **Cache Miss**, it queries the primary database, writes the payload back into Redis with a **TTL (Time-To-Live)**, and returns the response.\n\n**Eviction Policies:** Because RAM is finite, full caches evict older entries using **LRU (Least Recently Used)** or **LFU (Least Frequently Used)** policies, backed by in-memory **Hash Tables** for `O(1)` lookups.\n\n**Scale & Practical Impact:** Combining edge CDN caching with Redis routinely cuts primary database load by 80–95%. To prevent **Cache Stampedes** when a hot key expires under heavy traffic, engineers coalesce concurrent misses (**Singleflight**) and add random **TTL Jitter**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Okuma/yazma oranı yüksek sıcak verilerde, kullanıcı oturumlarında, Rate Limiter sayaçlarında ve pahalı hesaplama/sorgu sonuçlarını hızlandırmak istediğinde kullan.',
          en: 'Deploy for read-heavy hot endpoints, session stores, sliding-window rate limiters, and expensive aggregations tolerant of brief staleness.',
        },
        avoidWhen: {
          tr: 'Banka bakiyesi gibi her milisaniyede kesin güncel kalması gereken finansal doğrulamalarda veya neredeyse hiç tekrar okunmayan benzersiz verilerde önbellek katmanı ekleme.',
          en: 'Avoid serving stale cached values for strict financial balance checks or caching one-off unrepeated queries that just pollute RAM.',
        },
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

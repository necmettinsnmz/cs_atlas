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
        tr: 'Bir uygulamanın içinde tuttuğun değişkenler ve listeler yalnızca geçici bellekte yaşar; sunucu yeniden başladığında ya da elektrik kesildiğinde o verilerin tamamı bir anda silinir. Gerçek dünyada ise kullanıcı hesapları, banka bakiyeleri ve sipariş geçmişleri hiçbir koşulda kaybolmamalıdır.\n\nVeritabanları (Databases) bu kalıcılık ihtiyacını karşılarken iki zorlu problemi daha çözer: aynı anda binlerce kullanıcının yaptığı okuma ve yazma işlemlerini birbirini ezmeden düzenli tutar ve milyonlarca kayıt içinden aradığın tek bir veriyi baştan sona okumadan milisaniyeler içinde bulup getirir.\n\nDoğru veri sistemini kurmak bir yazılımın kaderini belirler: kötü kurgulanmış bir veri katmanı bütün uygulamayı kilitlerken, iyi modellenmiş bir veri katmanı milyonlarca kullanıcıya akıcı bir deneyim sunar.',
        en: 'Variables and arrays inside a running program live in temporary memory—the moment a server restarts or loses power, everything vanishes. Real applications cannot afford to lose user accounts, bank balances, or order histories when a machine reboots.\n\nDatabases solve durability while tackling two equally hard problems: coordinating thousands of simultaneous reads and writes without corrupting records, and locating any single item out of millions in milliseconds without scanning everything.\n\nDesigning the right data layer often determines whether an application scales effortlessly or grinds to a halt under real user traffic.',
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
        tr: '**Sorgu Planlayıcı ve Depolama Motoru (Query Optimizer & Storage Engine):** Bildirimsel bir sorgu motora ulaştığında, maliyet tabanlı **Sorgu Planlayıcı (Query Optimizer)** tablo istatistiklerine bakarak en ucuz fiziksel yürütme planını seçer. Alt katmandaki **Depolama Motoru (Storage Engine)** ise veriyi okuma ağırlıklı işlerde 8–16 KB diske hizalı **B+Tree** sayfalarına, yoğun yazma akışlarında ise sıralı eklemeli **LSM-Tree** yapılarına yerleştirir.\n\n**WAL, Buffer Pool ve Çok Sürümlü Eşzamanlılık (MVCC):** Veri sayfaları yerinde değiştirilmeden önce her değişiklik sıralı günlük dosyasına (**Write-Ahead Log — WAL**) eklenip `fsync` ile diske mühürlenir; böylece çökme anında onaylı hiçbir işlem kaybolmaz. Sıcak disk sayfaları bellekteki **Buffer Pool** içinde önbelleklenirken, **MVCC (Multi-Version Concurrency Control)** satırların zaman damgalı sürümlerini tutarak okuyucularla yazıcıların birbirini kilitlemesini engeller.\n\n**İlişkisel, NoSQL ve Bellek İçi Sistem Uyumu:** İş yükünün niteliğine göre ilişkisel motorlar (PostgreSQL, MySQL) katı **ACID** bütünlüğü ve esnek **JOIN** yetenekleri sunar; dağıtık **NoSQL** sistemleri yatay bölümleme (**Sharding**) veya özel veri şekilleri (JSON belge, vektör) için tasarlanmıştır; **Redis/Valkey** gibi bellek içi depolar ise sıcak okumaları mikrosaniyede karşılayarak ana veritabanını korur.',
        en: '**Query Optimizer & Storage Engines:** When a declarative query arrives, a cost-based **Query Optimizer** inspects table statistics to choose the cheapest physical execution plan. Beneath it, the **Storage Engine** lays out bytes on SSDs—typically using page-aligned **B+Trees** for balanced point/range reads or append-only **LSM-Trees** for write-saturated ingestion.\n\n**WAL Durability, Buffer Pool & MVCC:** Before dirty data pages flush in place, changes append sequentially to a **Write-Ahead Log (WAL)** and seal via `fsync` so committed work survives crashes. Hot pages stay cached in an in-memory **Buffer Pool**, while **MVCC (Multi-Version Concurrency Control)** maintains timestamped tuple versions so readers never block writers.\n\n**Workload Fit Across Relational, NoSQL & In-Memory Stores:** Relational engines (PostgreSQL, MySQL) dominate when strict **ACID** invariants and multi-table **JOIN**s matter; **NoSQL** engines trade rigid schemas for horizontal **Sharding** or specialized shapes (documents, vectors); and in-memory stores (**Redis/Valkey**) absorb hot reads in sub-milliseconds.',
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
        tr: 'Bir e-ticaret sisteminde müşterinin adını ve teslimat adresini her sipariş kaydının içine kopyaladığını düşün. Müşteri taşınıp adresini değiştirdiğinde geçmişteki 50 ayrı sipariş kaydını tek tek bulup güncellemen gerekir; tek birini bile atlarsan aynı kişi için birbiriyle çelişen bilgiler oluşur.\n\n**İlişkisel Model (Relational Model)** bu kırılganlığı bilgiyi tekil kavramlara bölerek çözer: müşteriler bir tabloda, siparişler başka bir tabloda durur ve iki tablo birbirine yalnızca ortak bir kimlik numarasıyla bağlanır. Böylece her gerçek yalnızca tek bir yerde yaşar ve tek seferde güncellenir.\n\n**SQL** ise bu tablolarla konuşmanın bildirimsel (declarative) dilidir: veriyi toplamak için elle döngü adımları yazmaz, yalnızca hangi sonucu istediğini tarif edersin; en verimli yolu bulma işini veritabanının kendisine bırakırsın.',
        en: 'Imagine copying a customer’s full name and shipping address onto every single order record. The day they move, you would have to hunt down and update 50 separate rows—missing even one leaves contradictory facts behind.\n\nThe **Relational Model** eliminates that fragility by splitting entities into clean, separate tables: customers live in one place, orders in another, connected strictly by a shared ID reference. Every fact has a single authoritative home.\n\n**SQL** is the declarative language for asking questions across those tables. Instead of coding manual file loops step by step, you simply describe *what* result you want and let the engine figure out *how* to fetch and combine it.',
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
        tr: '**Normalizasyon (1NF–3NF) ve İlişkisel Bütünlük:** İlişkisel şema tasarımı, ekleme/güncelleme/silme anomalilerini önlemek için **Normalizasyon (1NF, 2NF, 3NF)** uygular; böylece anahtar dışı her sütun yalnızca tablonun birincil anahtarına bağımlı kalır. Tablolar arası bağlar motor düzeyinde **Yabancı Anahtar (Foreign Key)** kısıtlarıyla korunarak var olmayan bir `user_id` adına yetim satır yazılması engellenir.\n\n**Maliyet Tabanlı Sorgu Planlama ve Fiziksel Join Seçimi:** SQL cümlesi sunucuya geldiğinde ayrıştırıcı (**Parser**) sözdizimini doğrular; ardından **Query Optimizer**, `ANALYZE` ile toplanan satır ve histogram istatistiklerine bakarak en düşük I/O ve CPU maliyetli fiziksel operatörleri seçer. Seçici ve indeksli küçük eşleşmelerde **Nested Loop Join**, büyük sırasız tablolarda RAM’de karma tablo kuran **Hash Join**, iki akışın da önceden sıralı olduğu durumlarda ise **Merge Join** devreye girer.\n\n**`EXPLAIN ANALYZE` Doğrulaması ve Tip Güvenli ORM Katmanı:** Gerçek üretim yüklerinde sorgu planının tahmin edilen satır sayılarıyla örtüşüp örtüşmediği `EXPLAIN ANALYZE` ile doğrulanır. Uygulama tarafında **Prisma** veya **Drizzle** gibi tip güvenli ORM araçları SQL şemasını doğrudan TypeScript tiplerine bağlarken, döngü içi tembel yüklemelerin (**N+1 Query**) önlenmesi için ilişkilerin tek `JOIN` veya toplu `IN (...)` ile çekilmesi gerekir.',
        en: '**Normalization (1NF–3NF) & Referential Integrity:** Relational modeling applies **Normalization (1NF–3NF)** so non-key columns depend strictly on the primary key, eliminating update anomalies. Engine-enforced **Foreign Key** constraints guarantee referential integrity by blocking orphan child rows when parent records are missing or deleted.\n\n**Cost-Based Optimization & Physical Join Operators:** After parsing and binding SQL syntax, the cost-based **Query Optimizer** inspects table statistics (`ANALYZE`) to pick physical operators: **Nested Loop Join** for selective indexed lookups, **Hash Join** for large unsorted inputs, and **Merge Join** when both streams arrive sorted on the join key.\n\n**Plan Verification & Type-Safe Data Access:** Inspecting live execution with `EXPLAIN ANALYZE` exposes bad cardinality estimates and missing indexes early. In application code, type-safe ORMs (Prisma, Drizzle) project relational schemas straight into TypeScript types while requiring explicit eager loading (`JOIN` or batched `IN`) to prevent N+1 query loops.',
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
        tr: '1.000 sayfalık kalın bir kitapta belirli bir kavramın geçtiği yeri bulmak için 1. sayfadan başlayıp son sayfaya kadar tek tek okumazsın; kitabın sonundaki sıralı dizine bakar ve doğrudan ilgili sayfayı açarsın.\n\nHiçbir yönlendirme yapısı olmayan bir tabloda tek bir e-posta veya tarih kaydı aradığında veritabanı tam olarak o yavaş yolu izler: baştan sona her kaydı sırayla okumak zorunda kalır. Tabloda 100 kayıt varken bu fark edilmez, ama 10 milyon kayda ulaşınca tek bir arama saniyeler sürer ve tüm sistemi yavaşlatır.\n\n**Veritabanı İndeksi (Database Index)**, sık aranan sütundaki değerleri düzenli ve çok katmanlı bir rehber olarak ayrıca tutar. Böylece motor milyonlarca satırın tamamını taramak yerine yalnızca birkaç küçük adımda aradığın kaydın diskteki adresine milisaniyede ulaşır.',
        en: 'To look up a single topic inside a 1,000-page textbook, you never read from page 1 through page 1,000 cover-to-cover. You flip to the sorted index at the back and jump straight to the exact page.\n\nWithout an index, a database searching for a user’s email or order date has no choice but to read every single record from start to finish. Scanning 100 rows feels instant, yet once a table reaches 10 million rows, every lookup drags for seconds and saturates disk I/O.\n\nA **Database Index** maintains a compact, sorted auxiliary directory pointing directly to each record’s location. Instead of scanning millions of rows linearly, the engine follows just a handful of guided hops to pinpoint the target in milliseconds.',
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
        tr: '**Disk Sayfalarına Hizalı B+Tree Mimarisi:** İlişkisel motorlar (PostgreSQL, MySQL) `O(n)` **Full Table Scan** yerine `O(log n)` erişim için 8–16 KB disk bloklarına hizalı **B+Tree** yapısını kullanır. Klasik ikili ağaçtan farklı olarak her düğümde yüzlerce yönlendirme anahtarı (**Fanout ~400–500**) yer alır; bu yüksek dallanma sayesinde yalnızca 3–4 sayfa derinliğiyle yüz milyonlarca satır adreslenebilir.\n\n**Bağlı Yaprak Taraması ve Sargability:** Bir nokta veya aralık sorgusu (`WHERE price BETWEEN 100 AND 200`, `ORDER BY created_at`) geldiğinde B+Tree kökten aşağıya 3–4 sayfa inip başlangıç anahtarına ulaşır; tüm yaprak sayfalar çift yönlü bağlı liste halinde dizildiği için geriye tırmanmadan yan yana sıralı tarama yapar. Ancak indekslenmiş sütunu fonksiyonla sarmalamak (`WHERE LOWER(email) = ...`) veya `%kelime` gibi baştan joker kullanmak ağacın sıralamasını bozduğu için indeksi devre dışı bırakır.\n\n**Yazma Odaklı LSM-Tree (MemTable & SSTable):** RocksDB ve Cassandra gibi aşırı yazma hacmi alan sistemler rastgele disk sayfalarını yerinde değiştirmek yerine eklemeleri önce RAM’deki sıralı **MemTable** yapısına yazar. MemTable dolduğunda diske değiştirilemez sıralı **SSTable** dosyaları olarak dökülür ve arka planda **Compaction** işlemiyle birleştirilerek rastgele disk yazmaları sıralı akışa dönüştürülür.',
        en: '**Disk-Aligned B+Tree Page Layout:** Relational engines (PostgreSQL, MySQL) replace `O(n)` **Full Table Scans** with `O(log n)` **B+Tree** lookups aligned to 8–16 KB storage pages. Unlike binary trees, each internal page packs hundreds of separator keys (**fanout ~400–500**), keeping tree height to just 3–4 levels even across hundreds of millions of rows.\n\n**Linked-Leaf Range Scans & Query Sargability:** For range or sort queries (`WHERE price BETWEEN 100 AND 200`, `ORDER BY created_at`), the engine traverses 3–4 hops to the starting leaf and slides sequentially across doubly linked leaf pages. Note that wrapping an indexed column in a function (`WHERE LOWER(email) = ...`) or leading wildcards (`LIKE "%foo"`) breaks sort order and prevents B+Tree usage.\n\n**Write-Optimized LSM-Trees (MemTable, SSTable & Compaction):** High-ingest engines like RocksDB and Cassandra avoid random in-place B+Tree page mutations by buffering writes in an in-memory **MemTable**, flushing sorted immutable **SSTable** segments sequentially to disk, and merging levels asynchronously via background **Compaction**.',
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
        tr: 'Ali’nin hesabından 500 TL düşüp Veli’nin hesabına 500 TL aktaracaksın. Tam birinci adımı bitirmişken sunucunun elektriği kesilirse ya da ikinci adımda bir hata çıkarsa ne olur? Para sistemin ortasında buharlaşıp kaybolur!\n\n**Transaction (İşlem)**, birbiriyle bağlantılı birden fazla veri adımını tek bir bölünmez paket haline getirir. Kuralı basittir: ya paketteki tüm adımlar eksiksiz tamamlanıp kalıcı hale gelir, ya da en ufak bir aksaklıkta yapılan her şey başa sarılır ve sistem tertemiz kalır.\n\nAyrıca aynı anda binlerce kişinin bilet aldığı veya ödeme yaptığı sistemlerde, yarım kalmış bir işlemin ara sonuçları başka kullanıcılara asla gösterilmez; böylece para transferleri, stok sayımları ve siparişler güvende tutulur.',
        en: 'Suppose transferring $500 requires two steps: deducting $500 from Alice, then adding $500 to Bob. If power fails right after step one, or step two hits an error, $500 disappears into thin air.\n\nA **Transaction** groups related steps into a single indivisible unit. Its promise is simple: either every step succeeds and seals permanently together, or any failure cleanly rewinds all partial changes as if nothing ever ran.\n\nJust as importantly, while a multi-step update is halfway through, outside visitors never observe its half-finished intermediate state—keeping concurrent payments, bookings, and inventory accurate.',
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
        tr: '**ACID Garantilerinin Dört Sütunu:** **Atomicity (Bölünmezlik)** çok adımlı işlemlerin ya hep (`COMMIT`) ya hiç (`ROLLBACK`) olmasını, **Consistency (Tutarlılık)** `CHECK` ve `FOREIGN KEY` gibi şema kurallarının her işlemden sonra korunmasını, **Isolation (Yalıtım)** eşzamanlı oturumların birbirinin yarım kalmış değişikliklerini görmemesini, **Durability (Kalıcılık)** ise onaylanan verinin elektrik kesintisinden sağ çıkmasını sağlar.\n\n**WAL Mühürleme (`fsync`) ve MVCC Eşzamanlılığı:** `BEGIN ... COMMIT` bloğundaki her değişiklik, asıl tablo sayfaları güncellenmeden önce sıralı **Write-Ahead Log (WAL)** dosyasına eklenir. Eşzamanlı okuyucuların yazıcıları kilitlememesi için motorlar **MVCC (Multi-Version Concurrency Control)** ile satırların zaman damgalı sürümlerini korur; `COMMIT` anında WAL kaydının `fsync` ile kalıcı depolamaya yazılması kalıcılığı kesinleştirir.\n\n**İzolasyon Seviyeleri ve Atomik Kural Uygulaması:** Mühendisler hız ile sıkı doğruluk arasında `Read Committed`, `Repeatable Read` ve `Serializable` seviyelerinden birini seçer; katı seviyeler çakışma anında uygulama katmanında yeniden deneme (**Retry**) gerektirir. Bakiye kontrolünü uygulama kodunda okuyup sonra güncellemek yerine (`TOCTOU` hatası), `UPDATE ... WHERE balance >= 500` biçiminde atomik koşul yazılmalıdır.',
        en: '**The Four ACID Pillars:** **Atomicity** guarantees all-or-nothing execution (`COMMIT` vs `ROLLBACK`); **Consistency** preserves schema invariants (`CHECK`, `FOREIGN KEY`) across valid transitions; **Isolation** hides uncommitted edits from concurrent sessions; and **Durability** ensures committed data survives hardware crashes.\n\n**WAL Sealing (`fsync`) & MVCC Concurrency:** Inside `BEGIN ... COMMIT`, mutations first append sequentially to the **Write-Ahead Log (WAL)** before modifying table pages. To stop readers and writers from blocking each other, **MVCC (Multi-Version Concurrency Control)** retains timestamped row snapshots, while an `fsync` flush on `COMMIT` seals the WAL record onto durable media.\n\n**Isolation Tuning & Atomic Invariants:** Engines balance concurrency and strictness across `Read Committed`, `Repeatable Read`, and `Serializable`—with stricter tiers requiring application retry loops on conflict. Enforce balance checks inside the transaction via atomic predicates (`UPDATE ... WHERE balance >= 500`) to prevent check-then-act (`TOCTOU`) races.',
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
        tr: 'Düzenli satır ve sütunlardan oluşan tablolar çoğu iş verisi için harikadır, ancak her veri türü tek tip bir dikdörtgene kolayca sığmaz. Örneğin bir e-ticaret kataloğunda tişörtün bedeni ve kumaşı varken, bir dizüstü bilgisayarın işlemcisi ve ekran kartı vardır; hepsini aynı sabit sütunlara zorlamak çoğu hücreyi boş bırakır.\n\n**NoSQL** veritabanları tek tip tablo zorunluluğunu bırakıp verinin doğal şekline uyum sağlamak için ortaya çıkmıştır: kimi zaman iç içe esnek belgeler, kimi zaman tek bir kimlikle hemen çekilen değerler, kimi zaman da yapay zekanın metinlerden çıkardığı anlam koordinatları saklanır.\n\nÜstelik bu sistemlerin çoğu, trafik tek bir makinenin disk veya yazma sınırını aştığında veriyi kolayca birden fazla sunucuya paylaştıracak biçimde tasarlanmıştır.',
        en: 'Neat rows and columns fit standard business records well, yet not every dataset looks like a uniform spreadsheet. In a retail catalog, a t-shirt carries size and fabric while a laptop carries CPU, RAM, and battery specs—forcing every category into identical fixed columns leaves most cells blank.\n\n**NoSQL** databases trade rigid table schemas for specialized structures tailored to the data itself: flexible nested objects, instant ID-to-value lookups, massive event streams, or numeric coordinates representing AI meaning.\n\nJust as importantly, many non-relational engines are designed from day one to split records seamlessly across dozens of machines once storage or write volume outgrows a single server.',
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
        tr: '**Dört Ana NoSQL Veri Modeli:** 1) **Key-Value** (Redis, DynamoDB) anahtar karma değeriyle `O(1)` erişim sağlar; 2) **Document** (MongoDB, Firestore) iç içe JSON/BSON belgelerini alan bazında indeksler; 3) **Wide-Column** (Cassandra, ScyllaDB) lidersiz (**Leaderless**) düğümler ve LSM-Tree ile devasa yazma hacmini taşır; 4) **Graph & Vector** (Neo4j, Qdrant/pgvector) ağ ilişkilerini veya **HNSW** grafıyla en yakın anlamsal komşuları arar.\n\n**Yatay Bölümleme (Sharding) ve Consistent Hashing:** Tek makine sınırını aşmak için veri seçilen bir bölümleme anahtarına (**Partition / Shard Key**) göre küme düğümlerine dağıtılır. Düğüm eklenip çıkarılırken taşınan veriyi en aza indirmek için **Consistent Hashing** halkası kullanılır ve her parça hata toleransı için genellikle 3 düğüme çoğaltılır.\n\n**Schema-on-Read Takası ve Hibrit Alternatifler:** Şema doğrulamasını yazma anından okuma anına (**Schema-on-Read**) ertelemek ilk geliştirmeyi hızlandırır; ancak çoklu varlık arası `JOIN` veya sıkı bütünlük gerektiğinde ilişkisel PostgreSQL’in `JSONB` + `pgvector` uzantıları ayrı küme işletme maliyetini ortadan kaldırır.',
        en: '**Four Specialized NoSQL Engine Families:** 1) **Key-Value** (Redis, DynamoDB) delivers `O(1)` hash lookups; 2) **Document** (MongoDB, Firestore) indexes nested JSON/BSON trees; 3) **Wide-Column** (Cassandra, ScyllaDB) pairs leaderless nodes with LSM-Trees for high write ingest; and 4) **Graph/Vector** (Neo4j, Qdrant/pgvector) traverses graph edges or **HNSW** similarity indexes.\n\n**Horizontal Sharding & Consistent Hashing Topology:** To scale past a single server, records route across nodes by a **Partition (Shard) Key**. **Consistent Hashing** rings minimize key movement when nodes join or leave, while replicating each shard across 3 machines preserves availability.\n\n**Schema-on-Read Tradeoffs & Hybrid Alternatives:** Deferring schema enforcement to application code (**Schema-on-Read**) accelerates early iteration, though once cross-entity `JOIN`s appear, PostgreSQL (`JSONB` + `pgvector`) handles many hybrid document and vector workloads without separate cluster overhead.',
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
        tr: 'Bir haber sitesinin ana sayfasını aynı dakikada 100.000 kişi açtığında, herkesin gördüğü son dakika listesi aslında birebir aynıdır. Buna rağmen her ziyaretçi için veritabanına dönüp aynı ağır hesaplamayı sıfırdan tekrar yaptırmak kısa sürede sistemi kilitler.\n\n**Önbellekleme (Caching)**, sık sorulan ve üretilmesi zahmetli olan sonuçları diske inmeden çok hızlı geçici bellekte hazır tutma fikridir. Cevabı bir kez üretip elinin altında tutarsın; sonraki binlerce istek ana depoya hiç uğramadan yanıtını anında alır.\n\nElbette bu hızın doğal bir bedeli vardır: asıl kaynaktaki bilgi değiştiğinde bellekte bekleyen kopyanın da yenilenmesi veya bir süre sonra kendiliğinden silinmesi gerekir; aksi halde kullanıcılar bir süre eski bilgiyi görmeye devam eder.',
        en: 'When 100,000 visitors load the same homepage in a single minute, every single person is asking for the exact same front-page list. Recomputing that expensive query from disk 100,000 times in a row will quickly exhaust your database.\n\n**Caching** keeps answers to frequent, expensive lookups ready inside ultra-fast temporary memory. You compute the result once, park a copy right up front, and serve the next 99,999 callers almost instantly without touching disk.\n\nThe classic catch is freshness: whenever the underlying record changes, the memory copy must either expire or be refreshed so visitors do not keep reading stale snapshots.',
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
        tr: '**Cache-Aside Akışı ve TTL Yaşam Süresi:** Standart **Cache-Aside (Lazy Loading)** deseninde uygulama önce Redis’e bakar; anahtar bellekteyse (**Cache Hit**) ~0.5 ms’de yanıt döner. Anahtar yoksa (**Cache Miss**) ana veritabanından okur, sonucu belirli bir **TTL (Time-To-Live)** süresiyle Redis’e yazar ve istemciye iletir.\n\n**Bellek Atım Politikaları (LRU / LFU) ve `O(1)` Erişim:** RAM kapasitesi diskten çok daha dar olduğu için bellek dolduğunda eski kayıtların çıkarılması (**Eviction**) gerekir. **LRU (Least Recently Used)** en uzun süredir kullanılmayanı, **LFU (Least Frequently Used)** ise en seyrek isteneni atar; Redis bu yapıları bellek içi **Hash Tablosu** üzerinde `O(1)` karmaşıklıkta yönetir.\n\n**Thundering Herd Koruması (Singleflight & Jitter):** CDN katmanıyla birleşen Redis önbelleği ana veritabanı yükünü %80–95 azaltır. Ancak sıcak bir anahtarın TTL’i bittiği saniye binlerce eşzamanlı isteğin aynı anda DB’ye yüklenmesini (**Cache Stampede**) engellemek için istek birleştirme (**Singleflight**) ve toplu anahtarlarda rastgele **TTL Jitter** uygulanır.',
        en: '**Cache-Aside Flow & TTL Lifecycle:** In **Cache-Aside (Lazy Loading)**, the API checks Redis first: on a **Cache Hit**, it replies in ~0.5 ms; on a **Cache Miss**, it reads from the primary database, writes the serialized result into Redis with a **TTL (Time-To-Live)**, and returns it to the caller.\n\n**Memory Eviction Policies (LRU/LFU) & O(1) Internals:** Because RAM is expensive and bounded, full caches rely on **LRU (Least Recently Used)** or **LFU (Least Frequently Used)** eviction policies, backed by in-memory **Hash Tables** for `O(1)` lookups.\n\n**Thundering Herd Mitigation (Singleflight & TTL Jitter):** Pairing edge CDN caching with Redis routinely cuts primary database load by 80–95%. To prevent **Cache Stampedes** when a viral key expires under concurrency, engineers coalesce overlapping misses (**Singleflight**) and add random **TTL Jitter**.',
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

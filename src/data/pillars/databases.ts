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
        tr: 'Bir yazılım çalıştığında tuttuğun değişkenler, listeler ve nesneler yalnızca geçici çalışma belleğinde yaşar. Sunucu yeniden başlatıldığında, elektrik kesildiğinde ya da uygulama çöktüğünde o bellekteki her bilgi anında buharlaşır. Gerçek dünyadaki bankacılık, sağlık, e-ticaret veya sosyal medya uygulamaları ise kullanıcı hesaplarını, sipariş geçmişlerini ve bakiyeleri yıllarca güvenle saklamak zorundadır.\n\n**Veritabanları (Databases)** bu kalıcılık ihtiyacını karşılamanın yanında, günlük yazılımlarda sıkça gözden kaçan iki büyük problemi daha çözer. Birincisi, aynı anda binlerce kullanıcının yaptığı okuma ve yazma isteklerinin birbirini ezmesini önleyip veriyi her zaman tutarlı tutmaktır. İkincisi ise milyonlarca ya da milyarlarca kayıt biriktiğinde bile aradığın tek bir satırı tüm dosyayı baştan sona taramadan milisaniyeler içinde bulup getirmektir.\n\nVeritabanı olmadan her geliştirici kendi dosyalarını kilitlemek, çökme kurtarma mekanizmaları yazmak ve arama hızlandırma yöntemleri icat etmek zorunda kalırdı. Doğru veri katmanını seçmek ise bir ürünün kaderini belirler: kötü tasarlanmış bir veri yapısı küçük trafikte bile tüm uygulamayı kilitlerken, iyi kurulmuş bir veritabanı mimarisi milyonlarca kullanıcıya akıcı deneyim sunar.',
        en: 'Variables, arrays, and objects inside a running program live strictly in volatile working memory. The instant a server reboots, crashes, or loses power, every bit held there disappears. Real-world banking, healthcare, e-commerce, and social platforms cannot afford to lose user profiles, order histories, or account balances whenever hardware restarts.\n\n**Databases** deliver permanent durability while quietly solving two equally hard coordination problems. First, they allow thousands of concurrent users to read and update overlapping records without corrupting shared state. Second, they locate one specific record out of tens of millions in milliseconds rather than scanning an entire file from top to bottom.\n\nWithout a database engine, every engineering team would have to reinvent crash recovery, file locking, and fast search structures from scratch. Choosing and modeling the right data layer often separates systems that buckle under modest traffic from products that stay responsive at massive scale.',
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
        tr: 'Bir uygulama veritabanına bildirimsel bir sorgu (yani veriyi nasıl arayacağını değil, yalnızca ne istediğini söyleyen bir istek) gönderdiğinde, ilk olarak maliyet tabanlı **Sorgu Planlayıcı (Query Optimizer)** devreye girer. Planlayıcı, tablolardaki satır sayıları ve değer dağılımı gibi istatistiklere bakarak veriyi diskten en az okuma ve en düşük işlemci maliyetiyle getirecek fiziksel yürütme planını seçer. Alt katmandaki **Depolama Motoru (Storage Engine)** ise veriyi fiziksel SSD bloklarına yerleştirir; okuma ve aralık sorgularının ağır bastığı sistemlerde 8–16 KB sabit sayfalara hizalı **B+Tree** (her düğümde yüzlerce yönlendirme anahtarı tutan sığ ağaç yapısı) kullanılırken, saniyede yüz binlerce yazma alan sistemlerde değişiklikleri sıralı dosyalara ekleyen **LSM-Tree (Log-Structured Merge-Tree)** tercih edilir.\n\nVerinin elektrik kesintisinde kaybolmaması ve aynı anda çalışan kullanıcıların birbirini beklememesi için motorlar iki temel mekanizmayı birlikte işletir. İlk olarak asıl tablo sayfaları güncellenmeden önce her değişiklik **Write-Ahead Log (WAL)** adı verilen sıralı bir günlük dosyasına eklenir ve `fsync` sistem çağrısıyla (işletim sistemi tamponundan çıkıp kalıcı diske fiziksel olarak yazılmaya zorlanarak) mühürlenir; böylece çökme sonrası onaylı tüm işlemler eksiksiz kurtarılır. İkinci olarak sık erişilen disk sayfaları bellek içindeki **Buffer Pool** (veritabanının kendi RAM önbellek havuzu) içinde sıcak tutulurken, **MVCC (Multi-Version Concurrency Control)** satırların zaman damgalı eski ve yeni sürümlerini yan yana saklayarak okuyucuların yazıcıları kilitlemeden tutarlı bir anlık görüntü okumasını sağlar.\n\nGünümüz yazılım mimarileri tek bir veritabanı türünü her işe zorlamak yerine iş yüküne göre doğru motoru seçer. İlişkisel veritabanları (**PostgreSQL**, **MySQL**) katı **ACID** (bölünmezlik, tutarlılık, yalıtım, kalıcılık) bütünlüğü ve çoklu tablo birleştirmeleri (**JOIN**) gereken iş mantıklarında varsayılan omurgadır; dağıtık **NoSQL** sistemleri katı şemalar yerine yatay bölümleme (**Sharding** — veriyi birden fazla sunucuya paylaştırma) veya JSON belge ve yapay zekâ vektörü gibi özel veri biçimleri için tasarlanır; **Redis** ve **Valkey** gibi bellek içi (in-memory) depolar ise sıcak veriyi doğrudan RAM’den mikrosaniyede sunarak ana veritabanının üzerindeki yükü büyük ölçüde hafifletir.',
        en: 'When an application sends a declarative query—describing what result it wants rather than coding manual loops—a cost-based **Query Optimizer** inspects table statistics such as row counts and value histograms to select the lowest-cost physical execution plan. Beneath that planner, the **Storage Engine** organizes raw bytes on SSDs: read-balanced engines typically arrange records in 8–16 KB disk-aligned **B+Tree** pages (wide, shallow trees packing hundreds of routing keys per block), whereas write-heavy engines adopt append-only **LSM-Trees (Log-Structured Merge-Trees)** that convert random writes into fast sequential disk flushes.\n\nTo survive power failures without stalling concurrent users, storage engines combine two foundational safeguards. Before modifying scattered table pages in place, every change appends sequentially to a **Write-Ahead Log (WAL)** and seals via `fsync`—an operating-system flush call that forces bytes out of volatile buffers onto durable flash media so committed work survives crashes. Meanwhile, frequently accessed disk pages remain cached in an in-memory **Buffer Pool**, and **MVCC (Multi-Version Concurrency Control)** retains timestamped row versions side by side so active readers view consistent snapshots without blocking concurrent writers.\n\nModern backend architectures match engine families to workload shapes rather than forcing one store to do everything. Relational databases (**PostgreSQL**, **MySQL**) remain the default backbone whenever strict **ACID** guarantees (atomic, consistent, isolated, durable transactions) and multi-table **JOIN** queries matter; distributed **NoSQL** engines trade rigid schemas for horizontal **Sharding** (splitting datasets across many servers) or specialized formats like JSON documents and AI vectors; and in-memory stores (**Redis**, **Valkey**) serve hot reads directly from RAM in sub-milliseconds to shield primary disks from traffic spikes.',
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
        tr: 'Bir e-ticaret sisteminde müşterinin adını, telefonunu ve teslimat adresini her sipariş kaydının içine tek tek kopyaladığını düşün. Müşteri yeni bir eve taşınıp adresini güncellediğinde, geçmişteki 50 ayrı sipariş kaydını tek tek bulup değiştirmen gerekir; tek bir kaydı bile atlarsan aynı kişi için sistemde birbiriyle çelişen adresler kalır ve raporlar güvenilirliğini yitirir.\n\n**İlişkisel Model (Relational Model)** bu kırılganlığı veriyi mantıksal tekil kavramlara bölerek çözer: müşteriler ayrı bir tabloda, ürünler ayrı bir tabloda, siparişler ise başka bir tabloda durur. Sipariş tablosu müşterinin adını tekrar yazmak yerine yalnızca o müşterinin benzersiz kimlik numarasına işaret eder; böylece her gerçek tek bir yetkili merkezde yaşar ve tek seferde güncellenir.\n\n**SQL (Structured Query Language)** ise bu dağınık tabloları yeniden anlamlı sonuçlara dönüştürmenin bildirimsel dilidir. "Şu dosyayı aç, şu döngüyle satırları eşleştir" diye adım adım tarif yazmazsın; yalnızca hangi sonucu istediğini söylersin ve en hızlı erişim yolunu bulma işini veritabanının kendi planlayıcısına bırakırsın.\n\nBugün banka hesaplarından rezervasyon uygulamalarına kadar neredeyse tüm kurumsal yazılımlar bu modelin üzerine kuruludur; çünkü hem bilgi tekrarını önler hem de yıllar sonra bile yepyeni raporlama sorularını şemayı bozmadan yanıtlayabilir.',
        en: 'Imagine copying a customer’s full name, phone number, and street address onto every single order record they ever place. The day that customer moves to a new apartment, you would have to hunt down and rewrite 50 separate rows—missing even one leaves contradictory facts scattered across your system.\n\nThe **Relational Model** prevents that fragility by organizing information into separate, focused tables: customers live in one table, products in another, and orders in a third. Rather than repeating customer details everywhere, an order row simply references the customer’s unique ID number, giving every fact a single authoritative home.\n\n**SQL (Structured Query Language)** is the declarative language used to query and combine those linked tables. Instead of coding manual file loops and matching logic step by step, you declare *what* answer you want and let the database engine work out the fastest way to retrieve it.\n\nFrom banking ledgers and airline bookings to SaaS dashboards, relational SQL remains the backbone of everyday software because it eliminates contradictory duplicates while answering brand-new business questions cleanly.',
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
        tr: 'Sağlam bir ilişkisel şema tasarımı, ekleme, güncelleme ve silme sırasında oluşabilecek veri çelişkilerini önlemek için **Normalizasyon (1NF–3NF)** kurallarını uygular. Bu kurallar her hücrenin bölünmez tek değer taşımasını ve anahtar dışındaki sütunların yalnızca tablonun kendi **Birincil Anahtarına (Primary Key)** bağımlı olmasını sağlar. Tablolar arasındaki bağlantılar ise motor düzeyinde **Yabancı Anahtar (Foreign Key)** kısıtlarıyla korunur; böylece sistemde karşılığı olmayan bir `user_id` adına sahipsiz (orphan) sipariş satırı eklenmesi daha yazma anında engellenir.\n\nBir SQL cümlesi veritabanı sunucusuna ulaştığında önce **Ayrıştırıcı (Parser)** tarafından sözdizimi ve tablo izinleri açısından doğrulanır, ardından maliyet tabanlı **Sorgu Planlayıcı (Query Optimizer)** devreye girer. Planlayıcı, `ANALYZE` komutuyla güncellenen tablo satır sayıları ve sütun histogramlarına bakarak en düşük disk ve CPU maliyetli fiziksel yürütme operatörlerini seçer. Küçük ve indeksli eşleşmelerde **Nested Loop Join** (dış satır başına iç tablo indeksine inme), büyük sırasız tablolarda küçük tabloyu RAM’de geçici karma tabloya alan **Hash Join**, her iki veri akışının da zaten birleştirme anahtarına göre sıralı olduğu durumlarda ise fermuar gibi tek geçişte birleştiren **Sort-Merge Join** çalıştırılır.\n\nÜretim ortamında planlayıcının tahmin ettiği satır sayılarının gerçekle örtüşüp örtüşmediğini görmek için `EXPLAIN ANALYZE` çıktısı incelenir; yanlış satır tahminleri veya eksik indeksler burada anında görünür. Uygulama tarafında **Prisma** veya **Drizzle** gibi tip güvenli **ORM (Object-Relational Mapping)** araçları SQL şemasını doğrudan TypeScript tiplerine yansıtarak yazım hatalarını derleme anında yakalar; ancak geliştiriciler döngü içinde her satır için ayrı `SELECT` fırlatan **N+1 Sorgu** tuzağından kaçınmak için ilişkili verileri açıkça tek bir `JOIN` veya toplu `WHERE id IN (...)` sorgusuyla çekmelidir.',
        en: 'Sound relational schema design relies on **Normalization (1NF–3NF)** to prevent insert, update, and delete anomalies—ensuring every column holds atomic values and depends strictly on the table’s **Primary Key** rather than duplicating attributes from other entities. Cross-table links are enforced directly by the storage engine through **Foreign Key** constraints, automatically rejecting orphan child rows that point to a nonexistent parent ID.\n\nWhen a SQL statement arrives, a **Parser** validates syntax and permissions before handing off to the cost-based **Query Optimizer**. Inspecting row counts and value histograms maintained by `ANALYZE`, the optimizer chooses the lowest-cost physical join algorithm: **Nested Loop Join** when the outer query returns few rows and the inner key is indexed; **Hash Join** when joining large unsorted inputs by building an in-memory hash map on the smaller side; and **Sort-Merge Join** when both streams already arrive sorted on the join key.\n\nIn production, engineers verify whether optimizer estimates match reality using `EXPLAIN ANALYZE`, which exposes stale statistics, full table scans, and mischosen join operators. On the application side, type-safe **ORM (Object-Relational Mapping)** libraries such as **Prisma** and **Drizzle** project SQL schemas directly into compile-time TypeScript types—provided developers eagerly fetch relations with explicit `JOIN`s or batched `IN (...)` clauses instead of letting lazy loops trigger **N+1 Queries**.',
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
        tr: '1.000 sayfalık kalın bir tarih kitabında belirli bir olayın geçtiği yeri bulmak için 1. sayfadan başlayıp tek tek tüm sayfaları okumazsın. Kitabın sonundaki alfabetik dizine bakar, kavramın yanındaki sayfa numarasını görür ve tek hamlede doğrudan aradığın sayfayı açarsın.\n\nHiçbir yönlendirme yapısı bulunmayan bir veritabanı tablosunda tek bir e-posta veya tarih kaydı aradığında motor tam olarak o ilkel yolu izlemek zorunda kalır: ilk satırdan son satıra kadar her kaydı sırayla okur. Tabloda 100 satır varken bu gecikme hissedilmez; ancak kayıt sayısı 10 milyona ulaştığında tek bir arama saniyeler sürer, disk ve işlemci tükenir ve tüm uygulama kilitlenir.\n\n**Veritabanı İndeksi (Database Index)**, sık aranan sütunlardaki değerleri düzenli, hızlı taranabilir yardımcı bir rehber içinde saklar. Böylece motor milyonlarca satırı baştan sona gezmek yerine yalnızca birkaç küçük adımda hedef kaydın diskteki kesin adresine milisaniyede atlar.\n\nE-ticarette ürün aramasından bankada hesap hareketi filtrelemeye kadar hızlı hissettiğimiz her ekranın arkasında doğru kurulmuş indeksler vardır; öte yandan gereksiz her ekstra indeksin de yeni kayıt eklerken fazladan bakım maliyeti doğurduğu unutulmamalıdır.',
        en: 'To find a single topic inside a 1,000-page reference book, you never read page 1 through page 1,000 cover-to-cover. You flip to the sorted index at the back, read the exact page number, and jump straight to the answer.\n\nWithout an index, a database searching for one user’s email or order timestamp has no shortcut: it must inspect every single row in the table from top to bottom. Scanning 100 rows feels instantaneous, yet once a table grows to 10 million rows, every unindexed lookup drags for seconds and saturates disk I/O.\n\nA **Database Index** maintains a compact, sorted auxiliary directory mapping search values straight to each record’s physical location. Instead of scanning millions of rows linearly, the engine follows just a handful of guided steps to pinpoint the target in milliseconds.\n\nEvery snappy search bar, filtered order history, and login lookup relies on well-chosen indexes—though keeping too many extra indexes also slows down inserts and updates because every directory copy must stay synchronized.',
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
        tr: 'İlişkisel veritabanları (PostgreSQL, MySQL) `O(n)` maliyetli tam tablo taraması (**Full Table Scan**) yerine `O(log n)` erişim sunmak için disk bloklarına (genellikle 8–16 KB sayfalar) hizalı **B+Tree** indekslerini kullanır. Ders kitaplarındaki ikili ağaçların aksine her iç B+Tree düğümü yüzlerce yönlendirme anahtarını aynı sayfaya paketler (**Fanout ≈ 400–500**). Bu yüksek dallanma oranı ağacın derinliğini yüz milyonlarca satırda bile yalnızca 3–4 sayfa seviyesinde tutar ve üst düğümlerin neredeyse tamamı bellek havuzunda sıcak kalır.\n\nNokta aramalarının yanı sıra tarih veya fiyat aralığı sorgularında (`WHERE price BETWEEN 100 AND 200`, `ORDER BY created_at`) B+Tree kökten aşağıya 3–4 adımda ilk eşleşen yaprağa iner; ardından tüm yaprak sayfalar çift yönlü bağlı liste olarak dizildiği için köke geri dönmeden yan yana sıralı tarama yapar. Ancak indeksli bir sütunu fonksiyonla sarmalamak (`WHERE LOWER(email) = ...`) veya aramayı baştan jokerle açmak (`LIKE ’%kelime’`) ağacın sıralamasını bozduğu için (**Sargability** ihlali) planlayıcı indeksi kullanamaz ve tam taramaya düşer.\n\n**RocksDB**, **Cassandra** ve **ClickHouse** gibi saniyede yüz binlerce yazma alan sistemler ise rastgele B+Tree disk sayfalarını yerinde değiştirmek yerine yazma odaklı **LSM-Tree (Log-Structured Merge-Tree)** mimarisini seçer. Gelen yeni veriler önce RAM içindeki sıralı bir yapıya (**MemTable**) ve kurtarma günlüğüne eklenir; MemTable dolduğunda diske değiştirilemez sıralı **SSTable (Sorted String Table)** dosyaları olarak ardışık yazılır ve arka planda **Compaction** süreciyle birleştirilerek eski silinmiş/güncellenmiş kopyalar temizlenir.',
        en: 'Relational engines such as PostgreSQL and MySQL replace linear `O(n)` **Full Table Scans** with `O(log n)` **B+Tree** indexes aligned to 8–16 KB storage pages. Unlike textbook binary search trees that place one key per node, every internal B+Tree page packs hundreds of separator keys (**fanout ~400–500**). That wide branching keeps tree depth at just 3–4 levels even across hundreds of millions of rows, allowing the top levels to remain pinned in RAM.\n\nFor range filters or sorted queries (`WHERE price BETWEEN 100 AND 200`, `ORDER BY created_at`), the engine hops 3–4 pages down to the first matching leaf and then glides sideways across doubly linked leaf pages without climbing back up. Critically, wrapping an indexed column in a transformation (`WHERE LOWER(email) = ...`) or leading with a wildcard (`LIKE ’%term’`) breaks sort order—violating **Sargability** (Search Argument Able) and forcing the planner back into a slow sequential scan.\n\nWrite-saturated engines like **RocksDB**, **Cassandra**, and **ClickHouse** avoid mutating random B+Tree pages in place by adopting the **LSM-Tree (Log-Structured Merge-Tree)** layout. Incoming writes buffer inside an ordered in-memory **MemTable** (backed by a WAL), flush sequentially to disk as immutable sorted **SSTable (Sorted String Table)** segments once full, and merge asynchronously through background **Compaction** to reclaim stale or deleted versions.',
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
        tr: 'Ali’nin hesabından 500 TL düşüp Veli’nin hesabına 500 TL aktaracaksın. Tam birinci adımı bitirmişken sunucunun elektriği kesilirse, ağ bağlantısı koparsa ya da ikinci adımda bir hata çıkarsa ne olur? İlk hesaptan para düşülmüş ama ikinci hesaba hiç geçmemiş olur; yani 500 TL sistemin ortasında buharlaşıp kaybolur.\n\n**Transaction (İşlem)**, birbiriyle bağlantılı birden fazla veri adımını tek bir bölünmez paket haline getirir. Kuralı son derece nettir: ya paketteki tüm adımlar eksiksiz tamamlanıp kalıcı hale gelir, ya da en ufak bir aksaklıkta yapılan her şey başa sarılır ve hiçbir değişiklik uygulanmamış gibi tertemiz kalır.\n\nAyrıca aynı anda binlerce kişinin bilet aldığı veya ödeme yaptığı yoğun sistemlerde, bir işlemin henüz yarıda kalmış ara sonuçları başka kullanıcılara asla gösterilmez. Her ziyaretçi yalnızca tamamen bitmiş ve tutarlı durumları görür.\n\nBanka havalelerinden e-ticaret stok düşümüne, uçak koltuğu rezervasyonundan abonelik yenilemeye kadar hatanın affedilmediği her kritik iş akışı güvenliğini bu **"ya hep ya hiç"** sözleşmesine borçludur.',
        en: 'Suppose transferring 500 USD requires two steps: deducting 500 USD from Alice, then adding 500 USD to Bob. If power fails right after step one, or step two hits an error, 500 USD vanishes into thin air while Alice’s balance is already missing the funds.\n\nA **Transaction** groups related steps into a single indivisible unit. Its contract is unmistakable: either every step succeeds and seals permanently together, or any failure cleanly rewinds all partial edits as if the operation never started.\n\nJust as importantly, while a multi-step update is halfway through, outside visitors never glimpse its half-finished intermediate state. Concurrent users observe only clean, completed transitions rather than temporary contradictions.\n\nEvery critical workflow where half-done work would break trust—bank transfers, e-commerce checkout inventory, airline seat bookings, and double-entry ledgers—depends on this strict all-or-nothing guarantee.',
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
        tr: 'Güvenilir işlem yönetimi **ACID** adı verilen dört temel güvence üzerine kuruludur. **Atomicity (Bölünmezlik)** çok adımlı bir işlemin ya tamamen onaylanmasını (`COMMIT`) ya da tamamen geri alınmasını (`ROLLBACK`) sağlar; **Consistency (Tutarlılık)** `CHECK`, `UNIQUE` ve `FOREIGN KEY` gibi şema kurallarının her geçerli işlem sonunda korunmasını garanti eder; **Isolation (Yalıtım)** eşzamanlı oturumların birbirinin yarım kalmış değişikliklerini görmesini engeller; **Durability (Kalıcılık)** ise onaylanan verinin elektrik kesintisinden ve sunucu çökmesinden sağ çıkmasını güvence altına alır.\n\nBir `BEGIN ... COMMIT` bloğu içindeki her güncelleme, dağınık asıl tablo sayfalarına yazılmadan önce sıralı eklenen **Write-Ahead Log (WAL)** günlüğüne kaydedilir. Eşzamanlı okuma ve yazma isteklerinin birbirini gereksiz yere beklememesi için modern motorlar **MVCC (Multi-Version Concurrency Control)** kullanarak satırların zaman damgalı eski ve yeni sürümlerini bir arada tutar. İstemciye "işlem başarılı" yanıtı dönmeden hemen önce `COMMIT` kaydı `fsync` çağrısıyla işletim sistemi ara belleğinden kalıcı depolamaya fiziksel olarak mühürlenir.\n\nUygulama ihtiyaçlarına göre mühendisler hız ve sıkı doğruluk arasında denge kuran **İzolasyon Seviyelerinden** birini seçer: `Read Committed` (her cümle onaylanmış son veriyi görür), `Repeatable Read` (tüm işlem aynı anlık fotoğrafı okur) ve `Serializable` (tam seri çalışma eşdeğerliği). Katı seviyeler çakışma anında işlemin uygulama kodunda yeniden denenmesini (**Retry**) gerektirir. Ayrıca bakiyeyi önce uygulama kodunda okuyup sonra güncellemek **TOCTOU (Time-of-Check to Time-of-Use)** yarış hatasına yol açtığı için, kural doğrudan işlem içindeki atomik koşulla (`UPDATE ... WHERE balance >= 500`) uygulanmalıdır.',
        en: 'Reliable transaction processing rests on the four guarantees of **ACID**. **Atomicity** ensures a multi-step unit either succeeds completely (`COMMIT`) or reverts cleanly (`ROLLBACK`); **Consistency** enforces schema invariants such as `CHECK`, `UNIQUE`, and `FOREIGN KEY` constraints across every transition; **Isolation** prevents concurrent sessions from reading uncommitted intermediate edits; and **Durability** guarantees committed changes survive power loss or crashes.\n\nInside a `BEGIN ... COMMIT` block, every mutation appends sequentially to the **Write-Ahead Log (WAL)** before touching scattered table pages. To prevent readers and writers from stalling each other, **MVCC (Multi-Version Concurrency Control)** keeps timestamped versions of modified rows so queries inspect consistent snapshots without read locks, while `COMMIT` invokes `fsync` to seal the WAL record out of volatile memory onto permanent flash media.\n\nEngineers tune concurrency against strictness through **Isolation Levels**: `Read Committed` (each statement sees the latest committed rows), `Repeatable Read` (the entire transaction shares one snapshot), and `Serializable` (conflict-free serial equivalence, requiring client retry loops on contention). Crucially, checking a balance in application code and running a separate update afterward causes **TOCTOU (Time-of-Check to Time-of-Use)** double-spending races—always enforce invariants atomically inside the database via predicates like `UPDATE ... WHERE balance >= 500`.',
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
        tr: 'Düzenli satır ve sütunlardan oluşan ilişkisel tablolar çoğu iş verisi için harikadır, ancak dünyadaki her veri türü tek tip bir dikdörtgen tabloya kolayca sığmaz. Örneğin bir e-ticaret kataloğunda tişörtün bedeni ve kumaşı varken, bir dizüstü bilgisayarın işlemcisi, ekran kartı ve pil kapasitesi vardır; hepsini aynı sabit sütunlara zorladığında tablonun neredeyse tamamı boş hücrelerle dolar.\n\n**NoSQL** veritabanları tek tip tablo zorunluluğunu bırakıp verinin doğal şekline uyum sağlamak için ortaya çıkmıştır. Kimisi iç içe esnek JSON belgeleri saklar, kimisi tek bir anahtarla veriyi mikrosaniyede döndürür, kimisi saniyede milyonlarca sensör olayını yazar, kimisi de yapay zekânın metinlerden çıkardığı anlam koordinatlarını arar.\n\nAyrıca bu sistemlerin önemli bir kısmı daha ilk günden, veri tek bir sunucunun diskini veya yazma gücünü aştığında kayıtları birden fazla makineye kolayca paylaştıracak biçimde tasarlanmıştır.\n\nElbette bu esneklik bedelsiz değildir: veri yapısının doğruluğunu kontrol etme sorumluluğu çoğu zaman uygulama koduna kayar ve farklı kayıtları birbirine bağlamak ilişkisel sistemlerdeki kadar rahat olmaz.',
        en: 'Neat rows and columns fit standard business records very well, yet not every dataset looks like a uniform spreadsheet. In a retail catalog, a t-shirt carries size and fabric attributes while a laptop carries CPU, GPU, and battery specs—forcing every category into identical fixed columns leaves most cells empty.\n\n**NoSQL** databases trade rigid table schemas for specialized structures tailored to the shape of the problem: flexible nested documents, instant ID-to-value lookups, massive chronological telemetry streams, or numeric coordinates capturing AI semantic meaning.\n\nJust as importantly, many non-relational engines are built from day one to partition records cleanly across dozens of machines once storage or write traffic exceeds what any single server can handle.\n\nThat freedom comes with clear tradeoffs: validating record shapes often shifts into application code, and stitching together relationships across distinct collections becomes far harder than in relational tables.',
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
        tr: 'NoSQL şemsiyesi altında dört farklı mühendislik ailesi bulunur ve her biri belirli bir erişim kalıbını en hızlı hale getirir. **Key-Value** depoları (**Redis**, **DynamoDB**) bir anahtarın karma (hash) değeri üzerinden `O(1)` sabit sürede doğrudan okuma/yazma sunar. **Document** motorları (**MongoDB**, **Firestore**) iç içe JSON/BSON belgelerini tek kayıt olarak saklayıp alt alanları indeksler. **Wide-Column** sistemleri (**Cassandra**, **ScyllaDB**) tek bir lider sunucu olmadan (**Leaderless**) çalışan düğümlerle ve LSM-Tree motoruyla muazzam yazma akışlarını karşılar. **Graph ve Vector** veritabanları (**Neo4j**, **Qdrant**, **pgvector**) ise sırasıyla karmaşık ağ bağlantılarını veya **HNSW (Hierarchical Navigable Small World)** yakınlık grafıyla en benzer yapay zekâ vektörlerini arar.\n\nVeri ve yazma yükü tek bir makinenin sınırlarını aştığında yatay bölümleme (**Sharding**) devreye girer: her kayıt seçilen bir bölümleme anahtarına (**Partition / Shard Key**) göre küme içindeki belirli düğümlere yönlendirilir. Kümeye yeni sunucu eklendiğinde veya bir makine arızalandığında verilerin neredeyse tamamını baştan taşımamak için **Consistent Hashing** (düğümleri ve anahtarları sanal bir halka üzerine dağıtan yöntem) kullanılır ve her parça genellikle 3 farklı düğüme çoğaltılarak yüksek erişilebilirlik sağlanır.\n\nNoSQL motorlarının çoğu veri biçimini yazarken değil okurken yorumlayan **Schema-on-Read** yaklaşımını benimser; bu durum erken ürün geliştirmeyi hızlandırsa da zamanla aynı koleksiyonda birbiriyle uyumsuz belge sürümlerinin birikmesine yol açabilir. Üstelik farklı varlıklar arasında çoklu `JOIN` veya sıkı bütünlük ihtiyacı doğduğunda ilişkisel dünyada **PostgreSQL** (`JSONB` ve `pgvector` eklentileriyle) tek bir veritabanı içinde hem katı tabloları hem esnek belgeleri hem de vektör aramasını birleştirerek ayrı küme işletme maliyetini ortadan kaldırabilir.',
        en: 'The NoSQL umbrella spans four specialized engine families, each tuned for a distinct access pattern. **Key-Value** stores (**Redis**, **DynamoDB**) deliver constant `O(1)` lookups via a key’s hash. **Document** databases (**MongoDB**, **Firestore**) persist nested JSON/BSON trees together as one unit and index inner fields. **Wide-Column** engines (**Cassandra**, **ScyllaDB**) combine **Leaderless** multi-node topologies (no single primary bottleneck) with append-only LSM-Trees for extreme write throughput. **Graph and Vector** databases (**Neo4j**, **Qdrant**, **pgvector**) traverse dense edge relationships or search nearest semantic neighbors using **HNSW (Hierarchical Navigable Small World)** proximity graphs.\n\nWhen storage or write volume exceeds one server, horizontal **Sharding** partitions records across cluster nodes using a designated **Partition (Shard) Key**. To avoid shuffling nearly all keys whenever servers join or crash, clusters route partitions along a **Consistent Hashing** ring—a circular hash space where adding a node moves only its local slice—and replicate each shard across three nodes for fault tolerance.\n\nMost document and wide-column stores rely on **Schema-on-Read**, deferring structural validation until application code reads records back. While this speeds up early prototyping, it pushes backward-compatibility checks onto developers and makes cross-entity `JOIN`s expensive; for hybrid workloads that still need relational integrity, **PostgreSQL** (`JSONB` plus `pgvector`) often handles documents and embeddings inside one engine without extra cluster sprawl.',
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
        tr: 'Bir haber sitesinin ana sayfasını aynı dakikada 100.000 kişi açtığında, neredeyse herkesin ekranına gelen son dakika haberleri birebir aynıdır. Buna rağmen her ziyaretçi için ana veritabanına inip aynı ağır sorguyu ve birleştirmeleri sıfırdan 100.000 kez tekrar çalıştırmak kısa sürede tüm sistemi kilitler.\n\n**Önbellekleme (Caching)**, sık istenen ve üretilmesi zahmetli olan sonuçları yavaş diske inmeden çok daha hızlı geçici bellekte hazır tutma tekniğidir. Cevabı bir kez hesaplayıp elinin altında bekletirsin; sonraki binlerce istek ana veritabanını hiç yormadan yanıtını milisaniyenin altında teslim alır.\n\nElbette bu hızın doğal bir bedeli vardır: asıl kaynaktaki bilgi güncellendiğinde bellekte bekleyen kopyanın da yenilenmesi veya belirli bir süre sonra kendiliğinden düşürülmesi gerekir; aksi halde kullanıcılar bir süre bayat veriyi görmeye devam eder.\n\nOturum bilgilerinden popüler ürün listelerine, API hız sınırlama sayaçlarından küresel CDN kenar sunucularına kadar hızlı hissettiğimiz her web ve mobil uygulamanın önünde mutlaka bir önbellek katmanı durur.',
        en: 'When 100,000 readers open a breaking-news homepage within the same minute, nearly every visitor is requesting the exact same front-page article list. Running that heavy aggregation query and sorting logic from disk 100,000 times in a row will quickly exhaust CPU and lock up your primary database.\n\n**Caching** keeps answers to frequent, expensive lookups ready inside ultra-fast temporary memory. You compute the result once, park a copy right up front, and serve the next 99,999 callers in a fraction of a millisecond without ever touching slow disk storage.\n\nThe classic catch is freshness: whenever the authoritative source record changes, the memory copy must either be invalidated or expire after a bounded window so visitors do not keep reading stale snapshots.\n\nFrom user login sessions and trending product catalogs to API rate counters and global CDN edge nodes, almost every responsive web or mobile application relies on smart caching layers to absorb sudden traffic spikes effortlessly.',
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
        tr: 'Endüstride en yaygın kullanılan önbellek akışı **Cache-Aside (Lazy Loading)** desenidir. Uygulama sunucusu bir veriyi istediğinde önce **Redis** veya **Valkey** gibi bellek içi depoya bakar; anahtar bellekteyse (**Cache Hit**) yanıt ~0.5 ms içinde ağdan döner. Anahtar bulunamazsa (**Cache Miss**), uygulama ana veritabanından satırı okur, sonucu belirli bir **TTL (Time-To-Live — yaşam süresi)** değeriyle önbelleğe yazar ve istemciye iletir; böylece yalnızca gerçekten okunan sıcak veriler RAM’de yer kaplar.\n\nRAM kapasitesi SSD depolamaya göre hem daha dar hem daha pahalı olduğundan bellek dolduğunda eski kayıtların çıkarılması (**Eviction**) gerekir. **LRU (Least Recently Used)** en uzun süredir dokunulmayan anahtarı atarken, **LFU (Least Frequently Used)** erişim sıklığı en düşük olanı eler. Redis, anahtar-değer çiftlerini bellek içi **Hash Tablosu** üzerinde `O(1)` sürede bulur; ayrıca sıralı listeler ve **Sorted Set** gibi yapılarla liderlik tabloları ve kayan pencereli hız sınırlayıcıları (Rate Limiter) tek atomik komutta çalıştırır.\n\nUygulamanın önüne eklenen **CDN (Content Delivery Network)** kenar önbelleği ile Redis katmanı birleştiğinde ana veritabanı yükü çoğu zaman %80–95 oranında düşer. Ancak popüler bir anahtarın TTL süresi bittiği saniye binlerce eşzamanlı isteğin aynı anda boşluğu görüp veritabanına saldırmasını (**Cache Stampede / Thundering Herd**) önlemek için aynı anahtara gelen eşzamanlı istekleri tek sorguda birleştiren **Singleflight** mekanizması ve toplu anahtarların aynı saniyede ölmesini engelleyen rastgele **TTL Jitter** (süreye küçük rastgele sapma ekleme) mutlaka uygulanmalıdır.',
        en: 'The workhorse pattern in backend engineering is **Cache-Aside (Lazy Loading)**. On a read request, the application queries **Redis** or **Valkey** first: on a **Cache Hit**, the serialized payload returns in ~0.5 ms without touching primary storage; on a **Cache Miss**, the API fetches from the primary database, stores the result in memory with an explicit **TTL (Time-To-Live)** expiration window, and returns it to the caller so only genuinely hot records occupy RAM.\n\nBecause DRAM is far smaller and pricier than SSDs, caches enforce **Eviction Policies** once memory fills. **LRU (Least Recently Used)** discards the key untouched for the longest time, whereas **LFU (Least Frequently Used)** drops the least frequently accessed entry. Internally, Redis backs lookups with an in-memory **Hash Table** for `O(1)` access and pairs it with native data structures such as **Sorted Sets** for real-time leaderboards and atomic sliding-window rate limiters.\n\nCombining edge **CDN (Content Delivery Network)** caching with Redis routinely slashes primary database query volume by 80–95%. Still, engineers must guard against a **Cache Stampede (Thundering Herd)** when a viral key’s TTL expires under heavy traffic: coalesce overlapping misses into one backend query via **Singleflight**, and add small random offsets (**TTL Jitter**) so thousands of bulk keys never expire at the exact same second.',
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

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
        tr: 'Bir telefon rehberinin `(Soyad, Ad)` sırasıyla dizildiğini düşün. Yalnızca Soyad vererek ya da `Soyad + Ad` ikilisini birlikte vererek arama yaptığında rehberin doğrudan ilgili sayfasını açar ve aradığın kişiyi saniyeler içinde bulursun. Ancak rehberi açıp "Soyadını boşver, bana rehberdeki bütün `Ad = Ali` kayıtlarını bul" dersen, sıralama en soldaki sütuna göre yapıldığı için rehberi baştan sona sayfa sayfa taramak zorunda kalırsın.\n\nÇoklu sütun içeren indekslerde bu **En Sol Ön Ek Kuralı (Leftmost Prefix)** geçerlidir: sütunların indeks içindeki sırası en az indeksin varlığı kadar belirleyicidir.\n\nİkinci büyük hızlanma sırrı ise **Covering Index (Kapsayan İndeks)** fikridir. Normalde bir indeks sana aradığın satırın adresini verir; ardından veritabanı o satırdaki tutar veya durum gibi diğer bilgileri okumak için asıl büyük tabloya ikinci bir yolculuk daha yapar. Eğer sorgunun istediği birkaç küçük sütunu da doğrudan indeksin kendi yapraklarının yanına yazarsan, veritabanı asıl tabloya hiç uğramadan cevabı doğrudan indeksten alıp döner.\n\nÇok kiracılı SaaS panellerinde ve binlerce satırlık sipariş listelerinde bu iki teknik birleştiğinde disk okuma maliyeti kat kat düşer ve yanıt süreleri milisaniyeye iner.',
        en: 'Imagine a city phonebook sorted strictly by `(LastName, FirstName)`. Searching by `LastName` alone or by `LastName + FirstName` lets you jump straight to the right page in seconds. Yet asking for everyone named `FirstName = "John"` regardless of last name ignores the primary sort column and forces you to flip through the entire book cover-to-cover.\n\nMulti-column indexes follow that exact **Leftmost Prefix Rule**: the order in which columns appear inside the index matters just as much as having an index at all.\n\nA second dramatic speedup comes from **Covering Indexes**. Normally, finding a matching key inside an index only hands the engine a row pointer, forcing a second trip into the main table pages to read extra columns like order total or status. By tucking those few extra projected columns directly alongside the index entry, the database satisfies the entire query straight from the index without ever touching the main table.\n\nAcross busy multi-tenant SaaS dashboards and paginated order feeds, combining smart column ordering with covering projections slashes disk I/O and keeps list screens snappy.',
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
        tr: 'Bileşik (çok sütunlu) B+Tree indeksi tasarlarken **Leftmost Prefix Rule** (en sol ön ek kuralı) gereği sütun sırası **ESR Kuralına** göre belirlenir: önce **Equality (`=`)** eşitlik filtreleri, ardından **Sort (`ORDER BY`)** sıralama sütunları, en sona ise **Range (`>`, `<`, `BETWEEN`)** aralık filtreleri konur. Örneğin çok kiracılı bir SaaS uygulamasında `INDEX (tenant_id, created_at DESC)` kurulduğunda, aynı `tenant_id` değerine sahip satırların tamamı indeks içinde zaten tarih sırasındadır. Sorgu motoru önce `tenant_id` ile aralığın başına iner ve ekstra bellek içi sıralama (`Sort`) operatörü çalıştırmadan ilk 20 satırı doğrudan okuyup durur; sütun sırası ters kurulsaydı aynı hız elde edilemezdi.\n\nPostgreSQL’de `CREATE INDEX ... INCLUDE (total_cents, status)` sözdizimi anahtar olmayan sütunları yalnızca B+Tree yaprak sayfalarına yerleştirir; böylece iç yönlendirme düğümlerinin küçük kalıp yüksek **Fanout** (sayfa başına anahtar sayısı) sunması bozulmaz. Ancak gerçek bir **Index-Only Scan** yürütülürken motorun ana tablo **Heap** sayfalarına hiç inmemesi (`Heap Fetches: 0`) için MVCC görünürlük kontrolünün çözülebilmesi şarttır. PostgreSQL bunu her 8 KB sayfa için "bu sayfadaki tüm satırlar bütün aktif işlemlere görünürdür" bilgisini tutan **Visibility Map** bit dizisiyle sağlar; bu bitlerin güncel kalması için **Autovacuum** sürecinin sağlıklı çalışması gerekir.\n\nYüksek trafikli listeleme ve raporlama uçlarında Covering Index rastgele disk I/O’sunu ve Buffer Pool sayfa değişimini 3–10 kat azaltır. Buna karşılık her ekstra `INCLUDE` sütunu indeks boyutunu büyütür, RAM önbelleğinde daha çok yer tutar ve çok sık güncellenen bir sütunun indekse girmesi PostgreSQL’in indeks güncellemeden yerinde satır değiştiren **HOT (Heap-Only Tuple)** optimizasyonunu devre dışı bırakabilir. Ayrıca sorguda tembelce `SELECT *` yazmak indekste olmayan sütunlar yüzünden Covering Index avantajını tamamen sıfırlar.',
        en: 'When designing composite B+Tree indexes under the **Leftmost Prefix Rule**, engineers order columns using the **ESR Rule**: **Equality (`=`)** predicates first, **Sort (`ORDER BY`)** columns second, and **Range (`>`, `<`, `BETWEEN`)** predicates last. In a multi-tenant application, indexing `(tenant_id, created_at DESC)` groups all rows for a single tenant already sorted chronologically. The engine jumps straight to the matching `tenant_id` slice and streams the first 20 rows without running an extra in-memory `Sort` operator—a speedup that breaks if `created_at` precedes `tenant_id`.\n\nIn PostgreSQL, `CREATE INDEX ... INCLUDE (total_cents, status)` embeds non-key columns strictly inside B+Tree leaf pages while keeping internal routing pages lean so tree **Fanout** stays high. Even then, achieving zero main-table **Heap** lookups (`Heap Fetches: 0`) during an **Index-Only Scan** requires resolving MVCC row visibility without reading the heap. PostgreSQL solves this via the **Visibility Map**—a compact bitmap flagging pages whose tuples are visible to every active transaction—kept clean by background **Autovacuum**.\n\nOn read-heavy dashboards, Covering Indexes slash random disk reads and Buffer Pool churn by 3–10x. The tradeoff is index size and write maintenance: every `INCLUDE` column inflates leaf pages, occupies more RAM, and adding frequently updated fields disables PostgreSQL’s **HOT (Heap-Only Tuple)** optimization (which otherwise updates heap rows without touching indexes). Equally critical, issuing lazy `SELECT *` queries defeats Covering Indexes immediately because unindexed columns force heap fetches anyway.',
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
        tr: 'Bir hastanenin acil servis nöbet sisteminde kesin bir kural vardır: "Aynı anda en az 1 doktor acilde nöbetçi kalmalıdır." Şu an sistemde hem Ali hem de Veli nöbette görünüyor, yani nöbetçi sayısı 2. Tam aynı milisaniyede Ali ve Veli ikisi birden mobil uygulamadan "Nöbetten Çık" düğmesine dokunuyor.\n\nVeritabanındaki iki işlem de başlangıçtaki aynı temiz anlık fotoğrafa baktığı için aynı anda şu kararı veriyor: "Şu an 2 doktor nöbette, ben çıkarsam geriye 1 doktor kalır, kural bozulmuyor!" Ardından Ali yalnızca **kendi satırını**, Veli ise yalnızca **kendi satırını** pasif olarak güncelliyor.\n\nİkisi veritabanında aynı satıra dokunmadığı için sıradan satır çakışma kontrolleri ortada hiçbir çelişki görmez ve iki işlemi de onaylar. Sonuçta acilde **0 doktor** kalır! Ortak bir durumu okuyup birbirinden tamamen farklı satırlara yazarak iş kuralını sessizce bozan bu sinsi eşzamanlılık hatasına **Write Skew** denir.\n\nAynı tuzak konser bileti kotalarında, kullanıcı adına bağlı çift kayıtlarda veya ortak cüzdan çekim limitlerinde de ortaya çıkar; bu yüzden tek satır kilitlerinden daha akıllı bir koruma gerektirir.',
        en: 'Consider a hospital scheduling rule: "At least 1 doctor must remain on call at all times." Currently both Alice and Bob are on call (active count = 2). At the exact same millisecond, both tap "Leave Shift" in the mobile app.\n\nBecause both transactions read the same consistent snapshot at start time, both independently conclude: "2 doctors are currently on call, so stepping down leaves 1—safe to proceed!" Alice then updates **only her own row**, while Bob updates **only his own row**.\n\nSince neither transaction touched the other’s row, standard row-level conflict detection sees zero write overlap and commits both—leaving **0 doctors on call!** That subtle concurrency bug where transactions read a shared premise yet break an invariant by updating disjoint rows is known as **Write Skew**.\n\nThe exact same race strikes seat quotas, coupon redemption limits, and multi-account spending caps, requiring protections smarter than single-row conflict checks.',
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
        tr: 'Veritabanlarında MVCC tabanlı `Repeatable Read` (Snapshot Isolation) düzeyi, iki eşzamanlı işlemin **aynı satırı** değiştirmeye çalıştığı durumları **First-Committer-Wins** kuralıyla yakalayıp ikinci işlemi iptal eder. Ancak **Write Skew** senaryosunda işlemler aynı okuma koşulunu (**Read Set / Predicate**) paylaşıp birbirinden bağımsız farklı satırları güncellediği için yazma-yazma çakışma denetimini tamamen atlatır ve iş kuralını sessizce ihlal eder.\n\n**PostgreSQL SSI (`SERIALIZABLE` — Serializable Snapshot Isolation)** bu sorunu okuyucuları ağır kilitlerle durdurmadan çözer. Motor her işlemin okuduğu satır ve indeks aralıklarını **SIREAD** adı verilen hafif, bloklamayan ön-koşul izleriyle kaydeder. Eşzamanlı işlemler arasında birinin okuduğu aralığı diğerinin değiştirmesiyle oluşan okuma-yazma çakışma kenarları (`rw-antidependency`) seri çalışma eşdeğerliğini bozan tehlikeli bir döngü oluşturduğu anda, PostgreSQL işlemlerden birini `SQLSTATE 40001 (serialization_failure)` hatasıyla geri alır. Uygulama kodu bu hatayı yakalayıp kısa bir **Retry** döngüsüyle işlemi baştan çalıştırdığında doğru sonuç kesinleşir.\n\nAlternatif bir yaklaşım olan karamsar kilitleme (`SELECT ... FOR UPDATE`), başlangıçta okunan mevcut aday satırları işlem bitene dek kilitler ve var olan doktorların aynı anda çıkmasını engeller. Ancak `FOR UPDATE` henüz tabloda var olmayan yeni satır eklemelerini (**Phantom Insert**) tek başına kilitleyemez. Birden fazla satıra yayılan sıkı kota veya nöbet kurallarında mühendisler ya `SERIALIZABLE` + Retry kullanır ya da kuralı tek bir ortak ebeveyn özet satırına (`shift_summary`) bağlayarak tüm çakışmaları aynı satır kilidinde toplar (**Materializing Conflicts**).',
        en: 'Under MVCC Snapshot Isolation (`Repeatable Read`), the engine enforces **First-Committer-Wins** strictly when two concurrent transactions mutate the *same* row. In a **Write Skew** scenario, however, transactions share an overlapping read condition (**Read Set / Predicate**) yet write to completely disjoint rows—slipping past write-write conflict checks and silently breaking multi-row invariants.\n\n**PostgreSQL SSI (`SERIALIZABLE` — Serializable Snapshot Isolation)** stops Write Skew optimistically without blocking readers behind heavy locks. Rather than stalling queries, PostgreSQL tracks scanned ranges using lightweight non-blocking **SIREAD** predicate locks. Whenever concurrent `rw-antidependency` edges (one transaction writing into a range another transaction read) form a dangerous dependency cycle that violates serial equivalence, the engine aborts one transaction with `SQLSTATE 40001 (serialization_failure)`, letting the client cleanly **retry** from scratch.\n\nAn alternative pessimistic approach uses `SELECT ... FOR UPDATE` to lock matched rows until commit, stopping two existing doctors from leaving simultaneously. Crucially, `FOR UPDATE` only locks rows that already exist—it cannot guard against newly inserted **Phantom** rows violating a quota. For strict multi-row limits, engineers either adopt `SERIALIZABLE` with automatic retries or materialize conflicts onto one shared parent summary row (such as `shift_summary`) so concurrent checks serialize on the same lock.',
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
        tr: 'Bir e-ticaret uygulamasında ürün adı veya fiyatı güncellendiğinde bu değişikliğin arama motoruna (Elasticsearch), önbelleğe (Redis) ve analitik raporlama deposuna da yansıması gerekir. Uygulama kodundan bu sistemlere arka arkaya yazmaya çalışırsan (**Dual Write**), veritabanı kaydı onaylanıp ikinci ağ çağrısı zaman aşımına uğradığı anda sistemlerin birbiriyle kalıcı olarak çelişmeye başlar.\n\nBaşka bir yaygın yöntem olan "Her 5 saniyede bir veritabanına son değişen satırları sor" yaklaşımı da iki büyük sorun çıkarır: hem ana veritabanına sürekli gereksiz tarama yükü bindirir hem de tablodan tamamen silinen (`DELETE`) kayıtları hiçbir zaman yakalayamaz.\n\n**CDC (Change Data Capture)** çok daha temiz ve güvenilir bir yol izler: veritabanına dışarıdan tekrar tekrar soru sormak yerine doğrudan veritabanının kendi iç değişiklik akışının ucuna oturur. Onaylanan her ekleme, güncelleme ve silme adımı sıfır ek sorgu yüküyle yakalanıp diğer sistemlere gerçek zamanlı akar.\n\nBöylece arama indeksleri saniyeler içinde tazelenir, bayat önbellek anahtarları otomatik temizlenir ve mikroservisler arasında olay kaybı yaşanmaz.',
        en: 'When a product price or title updates in an e-commerce store, search indexes (Elasticsearch), caches (Redis), and analytics warehouses all need that change too. Updating multiple systems sequentially from application code (**Dual Writes**) is fragile: the moment the primary database commits and the second network call times out, systems drift permanently out of sync.\n\nPolling the database every five seconds for recently modified timestamps introduces two fresh headaches: it adds continuous query pressure to your primary engine and completely misses hard `DELETE` operations.\n\n**CDC (Change Data Capture)** takes a far cleaner route by listening directly to the database’s own internal commit log stream rather than querying tables repeatedly. Every committed insert, update, and delete flows downstream in exact commit order with virtually zero extra read load on primary queries.\n\nSearch indexes stay fresh within seconds, stale cache keys clear automatically, and downstream microservices stay reliably synchronized.',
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
        tr: 'Endüstri standardı **Debezium**, PostgreSQL’in **Logical Replication Slot (`pgoutput`)** kanalına veya MySQL’in **Binlog** akışına bağlanarak fiziksel disk baytları yerine mantıksal satır olaylarını okur. Bağlandığı ilk anda tablonun tutarlı bir başlangıç görüntüsünü (**Initial Snapshot**) çeker; ardından kaydettiği **LSN (Log Sequence Number)** konumundan itibaren yalnızca kesin `COMMIT` edilmiş değişiklikleri (`before` ve `after` durumlarını içeren standart bir olay zarfı biçiminde) **Kafka** topic’lerine aktarır ve geri alınmış (`ROLLBACK`) işlemleri tamamen yok sayar.\n\nMikroservis mimarilerinde "veritabanına yazdım ama mesaj kuyruğuna gönderemedim" şeklindeki **Dual Write** yarışını kesin biçimde çözmek için **Transactional Outbox** deseni CDC ile birleştirilir. Uygulama, iş tablosunu güncellediği aynı yerel ACID transaction içinde bir `outbox` tablosuna olay satırı ekler; Debezium bu `outbox` eklemelerini WAL üzerinden okuduğu için veritabanı durumu ile yayınlanan olay akışının birbirinden kopması matematiksel olarak imkânsız hale gelir.\n\nÜretimde kaynak tablo şeması zamanla yeni sütunlar aldığında tüketicilerin kırılmaması için olayların **Schema Registry (Avro veya Protobuf)** ile sürüm uyumluluğu korunur. Operasyonel tarafta ise en hayati izleme metriği **Replication Slot Lag** (okunmamış WAL birikmesi) alarmıdır: eğer Debezium durur ve PostgreSQL üzerindeki slot silinmeden bırakılırsa, veritabanı tüketicinin hâlâ okuyacağını varsayarak eski WAL dosyalarını asla temizlemez ve birkaç gün içinde disk %100 dolup tüm yazma işlemlerini durdurur.',
        en: 'In production architectures, **Debezium** attaches to PostgreSQL **Logical Replication Slots (`pgoutput`)** or MySQL’s **Binlog** stream to decode logical row events rather than raw storage pages. On initial startup, it captures a consistent **Initial Snapshot** of tracked tables and records the exact **LSN (Log Sequence Number)** position; from that point onward, only committed inserts, updates, and deletes (packaged with `before`/`after` payloads) stream into **Kafka** topics while rolled-back transactions are safely ignored.\n\nTo permanently eliminate **Dual Write** splits—where an app commits to Postgres yet crashes before publishing to Kafka—teams pair CDC with the **Transactional Outbox** pattern. Application code writes business state and an `outbox` event row inside the same local ACID transaction; Debezium then tails the `outbox` table straight from WAL, mathematically guaranteeing that published events and database commits never diverge.\n\nAs source schemas evolve with new columns, wrapping CDC payloads in **Avro** or **Protobuf** validated by a **Schema Registry** protects downstream search and warehouse consumers from breaking changes. Operationally, the single most critical safeguard is alerting on **Replication Slot Lag**: if a CDC connector stalls or is shut down while its PostgreSQL slot remains open, Postgres retains unconsumed WAL segments indefinitely until primary disk reaches 100% and halts all database writes.',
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
        tr: 'Veritabanının önüne çok hızlı bir önbellek kurdun, ancak bir gün kötü niyetli bir bot sistemde **hiç var olmayan** milyonlarca sahte kullanıcı kimliği istemeye başladı. Sahte kimlik önbellekte bulunamadığı için her istek doğrudan veritabanına iniyor; veritabanında da öyle bir kayıt olmadığı için önbelleğe hiçbir şey yazılmıyor ve bir sonraki sahte istek aynı şekilde yine veritabanını vuruyor.\n\nÖnbellek katmanını tamamen delip geçen bu saldırı veya hata durumuna **Cache Penetration** denir. 100 milyon geçerli kimliğin tamamını RAM içinde koca bir liste olarak saklamak ise gigabaytlarca bellek harcar; peki küçücük bir bellekle "Bu kimlik sistemde kesinlikle yok!" kararını nasıl verebilirsin?\n\n**Bloom Filter**, tam bu soruyu çözen son derece kompakt bir bit kontrol listesidir. Her geçerli kaydı yalnızca birkaç bitlik işarete çevirir ve sana tek yönlü bir garanti verir: eğer işaretlerden biri bile eksikse aranan kayıt **%100 yoktur** ve veritabanına hiç sorulmadan reddedilir; yalnızca "belki vardır" dediğinde istek içeri geçer.\n\nTarayıcıların zararlı web sitelerini kontrol etmesinden dev depolama motorlarının boşuna disk dosyası açmamasına kadar pek çok sistem bu minik olasılıksal bekçiyi kapıda kullanır.',
        en: 'Suppose you place a fast cache in front of your database, and one day an abusive bot starts requesting millions of **non-existent** user IDs. Every lookup misses the cache, hits the database, finds nothing to cache, and sends the next fake ID right back into the database again—bypassing your cache layer completely (**Cache Penetration**).\n\nHolding a full copy of all 100 million valid IDs in RAM just to reject fake probes burns gigabytes of expensive memory.\n\nA **Bloom Filter** solves this with a remarkably tiny bit checklist. It translates every valid key into a few bit markers and offers a strict one-sided promise: if even a single marker bit is missing, the key is **100% absent** and rejected immediately without touching storage; only rare "possibly present" checks pass through.\n\nFrom browser safe-browsing checks to storage engines skipping empty disk segments, Bloom Filters act as featherweight gatekeepers.',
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
        tr: 'Standart bir Bloom Filter, başlangıçta tüm bitleri `0` olan `m` bitlik kompakt bir dizi ile birbirinden bağımsız `k` adet kriptografik olmayan hızlı karma fonksiyonundan (örneğin **xxHash** veya **MurmurHash**) oluşur. Sisteme her yeni geçerli anahtar eklendiğinde, o anahtar için hesaplanan `k` ayrı bit indeksinin tamamı `1` olarak işaretlenir. Bellek verimliliği olağanüstüdür: 100 milyon anahtarı yalnızca **%1 yanlış pozitif (False Positive)** olasılığıyla temsil etmek için anahtar başına yaklaşık `9.6` bit, yani toplamda yalnızca **~120 MB RAM** yeterlidir (tam bir Hash Set olsaydı gigabaytlarca yer kaplardı).\n\nSorgulama anında gelen anahtar aynı `k` hash fonksiyonundan geçirilir ve işaret ettiği bitler `O(1)` sabit zamanda okunur. Bu `k` bitten tek bir tanesi bile `0` ise, o anahtarın daha önce filtreye hiç eklenmediği **%100 matematiksel kesindir** (**Zero False Negatives**); böylece sahte ID isteği veritabanına ya da **RocksDB / Cassandra** gibi LSM-Tree motorlarının disk üzerindeki **SSTable** dosyalarına hiç inmeden kapıda reddedilir. Tüm bitlerin `1` çıktığı durumların %99’u gerçekten mevcuttur; geri kalan ~%1 yanlış pozitifler ise güvenli biçimde alt katmana inip doğrulanır.\n\nAncak dikkat edilmesi gereken temel yapısal sınır şudur: farklı anahtarların ürettiği bit konumları zamanla çakışabildiği için tek bir biti tekrar `0` yapmak aynı biti paylaşan başka geçerli anahtarları bozar. Bu nedenle standart Bloom Filter’da **öğe silme (`DELETE`) desteklenmez** ve filtre kapasitesi aşılırsa bitlerin çoğu `1` olacağından yanlış pozitif oranı hızla yükselir. Öğe silmenin gerektiği dinamik kümelerde her konumda küçük sayaç tutan **Counting Bloom Filter** veya öğelerin kısa parmak izlerini tabloda tutup silmeyi destekleyen **Cuckoo Filter** tercih edilir.',
        en: 'A standard Bloom Filter combines an `m`-bit zero-initialized array with `k` fast, independent non-cryptographic hash functions (such as **xxHash** or **MurmurHash**). Inserting a valid key hashes it into `k` array indices and sets every one of those bits to `1`. The space savings are dramatic: representing 100 million keys at a **1% False Positive** rate requires only ~9.6 bits per element—fitting the entire index in **~120 MB of RAM** instead of multiple gigabytes.\n\nOn lookup, the queried key passes through the exact same `k` hashes in `O(1)` constant time. If even a single one of the `k` positions holds a `0`, the key was **100% never inserted** (**Zero False Negatives**). Abusive requests for non-existent IDs fail immediately before touching Postgres, and LSM-Tree engines like **RocksDB** or **Cassandra** skip opening disk **SSTable** files altogether. When all `k` bits read `1`, the ~1% false-positive rate simply falls through safely to authoritative storage for verification.\n\nOne structural limitation governs deployment: because distinct keys share overlapping bit positions, flipping a `1` bit back to `0` would corrupt other valid keys and break the zero-false-negative guarantee. Standard Bloom Filters therefore do **not support deletions**, and overfilling them saturates bits toward `1` and degrades accuracy. Whenever dynamic removals are needed, switch to a **Counting Bloom Filter** or a fingerprint-based **Cuckoo Filter**.',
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
        tr: 'Onlarca yıl boyunca internet şifrelemesi, iki dev asal sayıyı çarpıp sonucu geri ayırmanın klasik bilgisayarlar için imkânsız denecek kadar zor olmasına dayandı. Ancak bu yaklaşım güvenli kalabilmek için çok büyük ve hantal anahtarlar gerektiriyor, bağlantıları yavaşlatıyordu. Modern sistemler aynı güvenlik düzeyini çok daha küçük anahtarlarla ve kat kat yüksek hızla sağlayan eliptik eğri matematiğine (**ECC**) geçti.\n\nNe var ki ufukta köklü bir tehlike belirdi: gelecekte yeterince büyük ve hatadan arındırılmış kuantum bilgisayarlar inşa edildiğinde, bugünkü klasik açık anahtar algoritmalarının tamamını kolayca çözebilecekler. Bu durum yalnızca yarının sorunu değil; çünkü casuslar bugün internetten akan şifreli trafiği kaydedip saklayabilir ve yıllar sonra kuantum makineler çıktığında geçmişin tüm sırlarını açabilir.\n\nBu **"şimdi kaydet, sonra çöz"** riskini bugünden kapatmak için kriptograflar, kuantum bilgisayarların bile çözemediği çok boyutlu kafes (lattice) problemlerine dayanan yeni nesil **Kuantum Sonrası Kriptografi** yöntemlerini geliştiriyor.\n\nÜstelik tek bir yeni yönteme körü körüne güvenmek yerine bugünkü kanıtlanmış eliptik eğrilerle yeni kuantum dirençli kilitleri yan yana bağlayarak ikili bir kalkan kuruyorlar.',
        en: 'For decades, internet security relied on the fact that factoring the product of two huge prime numbers is practically impossible for classical computers. Yet staying safe forced keys to grow bulky and handshakes to slow down. Modern protocols moved to elliptic-curve mathematics (**ECC**), achieving equal protection with tiny keys at a fraction of the compute cost.\n\nHowever, a major shift looms on the horizon: once large, fault-tolerant quantum computers arrive, they will break today’s classical public-key algorithms efficiently. That threat matters right now—adversaries can capture encrypted traffic off the wire today, archive it, and unlock sensitive secrets years from now once quantum hardware matures.\n\nTo shut down that **"harvest now, decrypt later"** threat ahead of time, cryptographers have standardized **Post-Quantum Cryptography** rooted in high-dimensional lattice problems that even quantum algorithms cannot solve quickly.\n\nRather than gambling on a single brand-new algorithm overnight, browsers and cloud networks combine proven classical curves alongside post-quantum locks in a hybrid defense.',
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
        tr: 'Eski **RSA-2048** ve **RSA-4096** altyapılarının yerini alan **Eliptik Eğri Kriptografisi (ECC)**, eliptik eğriler üzerindeki Ayrık Logaritma Problemi sayesinde aynı klasik güvenlik seviyesini yalnızca 256 bitlik kompakt anahtarlarla sunar. Modern SSH ve API imzalarında standart olan **Ed25519**, giriş verisine bağlı dallanma yapmadan sabit zamanda (**Constant-Time**) çalışarak işlem süresi ölçen yan kanal (**Timing Attack**) sızıntılarını önler; **X25519** ise yalnızca 32 baytlık açık anahtarla ultra hızlı Diffie-Hellman anahtar anlaşması yürütür.\n\nGelecekte büyük kuantum bilgisayarların **Shor Algoritması** ile hem RSA’yı hem de ECC’yi polinomsal sürede kırabilmesine karşı NIST tarafından 2024’te standartlaştırılan **ML-KEM (eski adıyla Kyber)** anahtar kapsülleme ve **ML-DSA (Dilithium)** dijital imza algoritmaları, gürültülü çok boyutlu kafes (**Module-LWE**) denklemlerinin zorluğuna dayanır. Chrome ve Cloudflare gibi küresel altyapılar tek bir yeni standarda güvenmek yerine TLS 1.3 el sıkışmasında **hibrit `X25519MLKEM768`** çalıştırır; bu sayede iki matematiksel temelden biri gelecekte zayıflasa dahi oturum anahtarı kırılmaz (~1.1 KB anahtar boyutu tek TCP penceresine rahatça sığar).\n\nÖte yandan kuantum bilgisayarların her şifreyi aynı şekilde kırdığı düşüncesi yanlıştır: **Shor Algoritması** yalnızca açık anahtar matematiğini hedef alır. Simetrik şifreleme ve tek yönlü özet fonksiyonlarına karşı yalnızca karekök düzeyinde arama hızlandırması sağlayan **Grover Algoritması** uygulanabilir; bu da etkin bit güvenliğini yarıya indirir. Dolayısıyla **AES-256** (etkin 128-bit kuantum direnci) ve **SHA-256 / SHA-384** zaten kuantum sonrası dönem için güvenli kalmaya devam eder.',
        en: 'Replacing bulky **RSA-2048/4096** keys, **Elliptic Curve Cryptography (ECC)** leverages the Elliptic Curve Discrete Logarithm Problem to deliver equivalent classical strength in compact 256-bit keys. For signatures, **Ed25519** executes strictly in **Constant Time**—eliminating secret-dependent branches that leak bits through **Timing Side-Channel Attacks**—while **X25519** completes fast Diffie-Hellman key agreement using 32-byte public keys.\n\nBecause future large-scale quantum hardware running **Shor’s Algorithm** will efficiently break both RSA and ECC, NIST finalized post-quantum standards in 2024: **ML-KEM (formerly Kyber)** for key encapsulation and **ML-DSA (Dilithium)** for signatures, grounded in **Module-LWE** noisy lattice hardness. Rather than trusting a brand-new assumption alone, Chrome and Cloudflare deploy **hybrid `X25519MLKEM768`** inside TLS 1.3 handshakes; session keys remain secure if *either* classical ECC or lattice math holds, and the ~1.1 KB key exchange still fits cleanly inside initial TCP round trips.\n\nImportantly, quantum computers do not threaten symmetric cryptography in the same way. **Shor’s Algorithm** applies strictly to public-key algebraic structure, whereas symmetric ciphers and hash digests only face **Grover’s Algorithm**, which provides at most a quadratic search speedup—halving effective bit strength. As a result, **AES-256** (retaining 128-bit post-quantum security) and **SHA-256/384** remain resilient without switching algorithms.',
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
        tr: 'Web uygulamalarında görülen en kritik güvenlik açıklarının büyük çoğunluğu tek bir kök hatadan doğar: **kullanıcıdan gelen güvenilmez metni, sistemin çalıştırılabilir komutlarıyla aynı kutuya koymak!** Sistem "bu yalnızca bir veri parçası mı, yoksa bana verilen yeni bir komut mu?" ayrımını kaybettiği anda saldırgan kontrolü ele geçirir.\n\nKullanıcının yazdığı bir metni doğrudan SQL sorgusunun içine metin birleştirmeyle eklersen, saldırgan tırnak ve mantık sözcükleri yerleştirip sorgunun yapısını yeniden yazar ve tüm tabloları okuyabilir (**SQL Injection**). Aynı şekilde bir kullanıcının profiline veya yorumuna yazdığı ham metni temizlemeden doğrudan web sayfasına basarsan, başka ziyaretçilerin tarayıcısında gizli JavaScript kodları çalışır ve oturumları çalar (**XSS — Cross-Site Scripting**).\n\nÜçüncü klasik açık olan **CSRF (Cross-Site Request Forgery)** ise tarayıcının kullanıcıya kolaylık sağlayan otomatik çerez ekleme huyunu sömürür. Sen bankanda veya e-postanda oturumun açıkken kötü niyetli başka bir sekme arka planda bankana gizli bir transfer isteği yollar; tarayıcı da o alan adına ait oturum çerezini isteğe otomatik eklediği için sunucu işlemi senden gelmiş sanır.\n\nBu üç tehlikenin tamamını ortadan kaldırmanın ortak ilkesi basittir: veriyi komut kanalından kesin biçimde ayır, tarayıcı çıktılarını bağlama göre kaçır ve durum değiştiren isteklerin gerçekten kendi arayüzünden geldiğini doğrula.',
        en: 'Most severe web vulnerabilities stem from a single root mistake: **mixing untrusted user text inside the same channel as executable instructions.** The instant an engine or browser loses the boundary between plain data and active syntax, an attacker takes control.\n\nConcatenating raw user input straight into a database query string lets an attacker inject quotes and keywords that rewrite the query logic and dump entire tables (**SQL Injection**). Rendering unescaped user comments straight into an HTML page lets injected script tags run inside every visitor’s browser and hijack sessions (**XSS — Cross-Site Scripting**).\n\nA third classic attack, **CSRF (Cross-Site Request Forgery)**, abuses browser convenience instead: while you stay signed into your bank or email, a malicious tab quietly triggers a hidden request to that site, and because browsers attach cookies automatically, the server mistakes the forged action for your own click.\n\nStopping all three relies on clean separation: isolate data parameters from command syntax, escape output for its browser context, and verify that state-changing cookie requests genuinely originate from your own application.',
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
        tr: '**SQL Injection**’a karşı kara liste veya metin temizleme (`replace`) yöntemleri asla güvenilir değildir; tek kesin çözüm **Parameterized Queries (Prepared Statements)** kullanmaktır. `WHERE email = ?` gibi konumsal yer tutucularla gönderilen sorguda SQL şablonu (AST ağacı) ve kullanıcı parametre verisi veritabanına ayrı protokol çerçevelerinde ulaşır; böylece parametre değerinin içinde ne kadar tırnak veya SQL komutu olursa olsun motor bunu yalnızca düz metin verisi olarak işler. Parametre bağlamanın geçerli olmadığı dinamik `ORDER BY` sütun adı veya sıralama yönü gibi tanımlayıcılarda ise değer mutlaka sunucu tarafında sabit kodlanmış bir **Allowlist** listesinden geçirilmelidir.\n\n**XSS (Cross-Site Scripting)** savunması tek bir engele değil katmanlı korumaya (**Defense-in-Depth**) dayanır. İlk katman bağlama duyarlı çıktı kaçışıdır (**Context-Aware Escaping** — React JSX metin düğümlerini otomatik kaçırır); zengin metin editörü gibi ham HTML basılması zorunlu alanlar ise **DOMPurify** ile temizlenmelidir. İkinci katmanda oturum çerezlerine `HttpOnly` bayrağı koyarak herhangi bir script’in `document.cookie` üzerinden oturumu çalması engellenir. Üçüncü katmanda ise tarayıcıya yalnızca sunucunun her istek için ürettiği kriptografik `nonce` imzasını taşıyan scriptleri çalıştırmasını emreden sıkı bir **CSP (Content Security Policy)** başlığı gönderilir.\n\n**CSRF** saldırılarını durdurmak için durum değiştiren (`POST`, `PUT`, `DELETE`) tüm uçlarda üç önlem birlikte uygulanır: oturum çerezlerine `SameSite=Lax` (veya yüksek güvenlikli panellerde `Strict`) bayrağı eklenerek siteler arası gizli arka plan formlarında çerez gönderimi kesilir; form veya API mutasyonlarında kriptografik olarak tahmin edilemez **Anti-CSRF Token** doğrulanır ve sunucu tarafında gelen isteğin `Origin` / `Sec-Fetch-Site` başlıklarının kendi alan adıyla eşleştiği denetlenir.',
        en: 'Blacklists or regex string stripping can always be bypassed—the only definitive defense against **SQL Injection** is **Parameterized Queries (Prepared Statements)**. Using positional placeholders such as `WHERE email = ?` transmits the parsed SQL template and raw parameter values in separate protocol frames, guaranteeing user strings can never modify SQL syntax. For dynamic identifiers where parameter binding is unsupported—such as `ORDER BY` column names or sort directions—validate input strictly against a hardcoded server-side **Allowlist**.\n\nStopping **XSS (Cross-Site Scripting)** requires **Defense-in-Depth** across three layers. First, enforce **Context-Aware Output Escaping** (React JSX escapes interpolated text automatically), and sanitize any unavoidable rich HTML through a battle-tested parser such as **DOMPurify**. Second, mark session cookies `HttpOnly` so even if a third-party widget is compromised, JavaScript cannot read `document.cookie` to exfiltrate credentials. Third, send a strict **CSP (Content Security Policy)** response header requiring a fresh per-request cryptographic `nonce` on script tags so injected inline payloads refuse to execute.\n\nTo block **CSRF** across state-changing endpoints (`POST`, `PUT`, `DELETE`), combine three safeguards: flag cookies `SameSite=Lax` (or `Strict` for sensitive admin panels) so browsers omit session cookies on cross-site background requests, require unpredictable per-session **Anti-CSRF Tokens** on cookie-authenticated mutations, and verify incoming `Origin` or `Sec-Fetch-Site` headers on the server.',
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
        tr: 'On milyarlarca parametreye sahip dev bir dil modelini tam ondalık hassasiyetle çalıştırmak, tek bir ekran kartının video belleğine asla sığmayacak kadar büyük yer kaplar ve kelimeleri yavaş üretir. **Quantization (Niceleme)**, bu milyarlarca ağırlık sayısının gereksiz virgülden sonraki hassasiyet basamaklarını budayarak sayıları çok daha küçük kutulara sığdırır. Sonuçta modelin bellek ayak izi birkaç kat küçülür ve neredeyse hiç zekâ kaybı olmadan tek bir kartta çok daha hızlı çalışır.\n\nPeki bu dev modeli kendi sektörünün özel diline, şirketinin üslubuna veya katı bir çıktı biçimine uyarlamak istediğinde ne yaparsın? Modelin milyarlarca ağırlığını baştan sona yeniden eğitmek hem muazzam GPU bütçesi ister hem de modelin önceden bildiği genel becerileri bozup unutturabilir.\n\n**LoRA (Low-Rank Adaptation)** bunun yerine çok zekice bir kısayol sunar: dev ana modelin bütün ağırlıklarını tamamen dondurur, yanına toplam boyutun yüzde birinin bile altında kalan minik eğitilebilir adaptör eklentileri takar ve yalnızca o hafif eklentiyi eğitir.\n\nBu iki fikir birleştiğinde, eskiden dev veri merkezleri gerektiren modellerin dizüstü bilgisayarlarda veya mütevazı tek GPU sunucularda hem ucuza çalıştırılabilmesi hem de saatler içinde özelleştirilebilmesi mümkün hale gelir.',
        en: 'Running a massive language model with tens of billions of weights at full floating-point precision requires far more VRAM than a single GPU holds and slows token generation down. **Quantization** trims redundant decimal precision from those weights, packing numbers into far smaller bit widths so the model shrinks 2–4x in memory and streams much faster with barely noticeable quality loss.\n\nWhat if you also need to adapt that giant model to your industry’s terminology, house tone, or strict structured output style? Retraining all base parameters from scratch burns huge GPU budgets and risks overwriting useful general capabilities.\n\n**LoRA (Low-Rank Adaptation)** provides an elegant shortcut: freeze every weight in the giant base model, attach tiny trainable adapter layers totaling less than 1% of the original size, and fine-tune only those compact add-ons.\n\nTogether, quantization and LoRA shrink frontier-scale workflows down from multi-rack clusters onto modest single-GPU servers or even local laptops.',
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
        tr: 'Otoregresif LLM çıkarımının Decode fazı işlemci gücünden çok **VRAM Bellek Bant Genişliğiyle** sınırlıdır; çünkü üretilen her tek token için milyarlarca ağırlığın HBM bellekten çekirdeklere akması gerekir. Ağırlıkları 16-bit (`FP16` / `BF16`) yerine `FP8` veya blok/grup tabanlı `INT4` formatlarına (**AWQ**, **GPTQ**, yerel CPU/Apple Silicon için **GGUF**) sıkıştıran **Quantization**, token başına taşınan bayt miktarını 2–4 kat azaltarak doğrudan token/saniye hızını artırır; ağırlıklar hesaplamadan hemen önce GPU’nun hızlı yerel SRAM belleğinde anında geri ölçeklenir (dequantize edilir).\n\nİnce ayar tarafında **LoRA (Low-Rank Adaptation)**, dev `4096 × 4096` boyutlu bir ağırlık matrisini (`W`) doğrudan güncellemek yerine `W`’yi dondurur ve değişikliği `ΔW = A · B` biçiminde düşük rank’lı (`r = 8..64`) iki ince matris (`4096 × r` ve `r × 4096`) olarak öğrenir. Eğitilen parametre sayısı %1’in altına düştüğü için optimizer bellek durumu kat kat küçülür; dahası üretimde **vLLM Multi-LoRA** sunucuları tek paylaşılan temel modeli VRAM’de tutup gelen her müşteri isteği için yalnızca küçük adaptör ağırlıklarını anlık değiştirebilir.\n\n**QLoRA** bu iki tekniği tek potada birleştirir: dondurulmuş temel model ağırlıkları bellek verimli 4-bit **NF4 (NormalFloat4)** — sinir ağı ağırlıklarının normal dağılımına özel ölçeklenmiş 4-bit format — olarak VRAM’de tutulur, gradyanlar yalnızca `BF16` LoRA adaptörleri üzerinden geriye akıtılır ve sayfalanmış optimizer belleği kullanılarak 70 milyar parametreli modellerin bile tek bir 48–80 GB GPU üzerinde ince ayarlanması mümkün hale gelir. Unutulmamalıdır ki LoRA yeni davranış/biçim öğretir; günlük değişen gerçek bilgiler için her zaman **RAG** kullanılmalıdır.',
        en: 'Autoregressive LLM decoding is bottlenecked primarily by **VRAM Memory Bandwidth** rather than raw compute FLOPs, since generating every single token streams billions of weights from HBM memory to GPU cores. **Quantization** compresses weights from 16-bit (`FP16`/`BF16`) down to `FP8` or group-wise `INT4` formats (**AWQ**, **GPTQ**, and **GGUF** for local inference), cutting bytes read per token by 2–4x and boosting tokens/sec while dequantizing on the fly inside fast GPU SRAM.\n\nFor fine-tuning, **LoRA (Low-Rank Adaptation)** avoids updating a massive `4096 × 4096` weight matrix `W` directly. Instead, it freezes `W` and expresses the update as `ΔW = A · B`, a product of two narrow low-rank (`r = 8..64`) matrices (`4096 × r` and `r × 4096`). Because trainable parameters shrink below 1%, optimizer state VRAM drops dramatically—and in production, **vLLM Multi-LoRA** serving keeps one shared base model in memory while swapping tiny per-tenant adapters on the fly per request.\n\n**QLoRA** fuses quantization and LoRA into a single training workflow: frozen base weights stay compressed in 4-bit **NF4 (NormalFloat4)**—a 4-bit encoding tailored to normally distributed neural weights—while backpropagation updates strictly `BF16` LoRA adapters paired with paged optimizer memory, bringing 70B-class fine-tuning onto a single 48–80 GB GPU. Keep in mind that LoRA teaches style, structure, and skills, whereas changing factual knowledge always belongs in **RAG**.',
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
        tr: 'Bir RAG sisteminde 10 milyon şirket belgesi parçasını sayısal anlam vektörlerine çevirip sakladığında, kullanıcı bir soru sorduğunda bu soruyu 10 milyon vektörün tamamıyla tek tek kıyaslamak saniyeler sürer ve tüm sistemi yavaşlatır. **HNSW (Hierarchical Navigable Small World)**, bu aramayı milisaniyelere indirmek için vektörler arasında çok katmanlı bir ulaşım ağı kurar: en üst katmandaki seyrek ekspres bağlantılarla hızla doğru anlam bölgesine atlar, alt katmanlara indikçe daha yoğun sokaklarda yürüyerek en yakın komşulara ulaşır.\n\nAncak yalnızca anlam vektörleriyle arama yapmak her zaman kusursuz çalışmaz: bir kullanıcı tam bir hata kodunu, yasa maddesini veya ürün seri numarasını sorduğunda anlam benzerliği o kesin kodu kaçırabilir. Bu yüzden modern sistemler anlamsal aramayı klasik birebir kelime eşleştirmesiyle birleştiren **Hybrid Search** yaklaşımını kullanır.\n\nSon aşamada ise iki yöntemden toplanan en iyi birkaç düzine aday, soruyu ve metin parçasını yan yana dikkatle okuyan daha hassas bir ikinci modele (**Reranker**) gönderilir.\n\nBöylece büyük dil modeline gürültülü veya alakasız paragraflar yerine yalnızca en isabetli kanıtlar ulaşır ve halüsinasyon riski belirgin biçimde düşer.',
        en: 'Once a RAG archive stores 10 million embedded text chunks, comparing a user’s query vector brute-force against every stored vector drags on for seconds. **HNSW (Hierarchical Navigable Small World)** drops that lookup to milliseconds by organizing vectors into a multi-layer navigation network: sparse express links near the top leap rapidly into the right semantic neighborhood, then denser local streets at the bottom walk right up to the nearest matches.\n\nEven so, semantic vector search alone has a blind spot: when someone searches for an exact error string, statute number, or product SKU, meaning-based embeddings often miss exact tokens. Combining semantic retrieval with classic keyword matching (**Hybrid Search**) ensures both conceptual matches and literal terms make the candidate pool.\n\nFinally, passing those top few dozen candidates through a sharper second-stage **Reranker** lets a deeper model inspect the question and each passage side by side—filtering out noisy distractors before the LLM ever sees them.',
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
        tr: 'Yaklaşık en yakın komşu (ANN — Approximate Nearest Neighbor) aramasında standart olan **HNSW**, çok seviyeli Skip-List fikrini yüksek boyutlu vektörlere uyarlayan bir yakınlık grafıdır: üst katmanlar uzun mesafeli seyrek atlama bağlantıları tutarken taban katmanı (`Layer 0`) tüm vektörleri yerel komşularıyla bağlar. Mühendisler üç temel parametreyle hız ve doğruluk dengesini kurar: düğüm başına maksimum bağlantı sayısını belirleyen `M`, indeks kurulurken aday arama genişliğini yöneten `efConstruction` ve sorgu anında keşif penceresini ayarlayan `efSearch`. Bu sayede milyonlarca vektör içinde yaklaşık `O(log N)` adımda %98’in üzerinde geri çağırma (**Recall**) ile milisaniyede yanıt alınır.\n\nYoğun vektör aramasından gelen kosinüs benzerlik skorları (`0` ile `1` arası) ile tam metin arama motorlarının ürettiği **BM25** kelime skorları tamamen farklı ölçeklerdedir; bu yüzden iki listenin ham puanlarını doğrudan toplamak bir tarafın diğerini ezmesine yol açar. Üretim RAG boru hatları HNSW’den gelen ilk 50 aday ile BM25’ten gelen ilk 50 adayı yalnızca sıralama konumlarına bakan **RRF (Reciprocal Rank Fusion: `∑ 1 / (k + rank)`)** formülüyle harmanlar (genelde `k = 60` sabitidir); böylece hem anlamsal olarak yakın hem de kesin anahtar kelimeyi içeren belgeler öne çıkar.\n\nRRF’ten elde edilen ilk 50 aday, soruyu ve belge parçasını bağımsız vektörler olarak değil aynı dikkat penceresinde birlikte değerlendiren bir **Cross-Encoder Reranker** modeline girer (~30–60 ms ek gecikme) ve en net ilk 5 parça LLM’e sunulur. Öte yandan HNSW grafı yüksek hız için düğüm ve vektörleri RAM’de tuttuğundan milyonlarca vektörde yüksek bellek maliyeti doğurur; bu baskıyı azaltmak için vektörler **Scalar Quantization (INT8)** veya **Binary Quantization** ile sıkıştırılarak RAM kullanımı %75–90 oranında düşürülür.',
        en: 'The workhorse of Approximate Nearest Neighbor (ANN) vector search, **HNSW** builds a multi-layer proximity graph modeled on Skip-Lists: sparse upper layers provide long-range express hops across the embedding space, while `Layer 0` links every vector to its close local neighbors. Engineers tune quality versus latency and memory through three knobs: `M` (maximum links per node), `efConstruction` (beam width while building the graph), and `efSearch` (beam width at query time), routinely reaching >98% recall across millions of embeddings in `~O(log N)` hops.\n\nCombining dense vectors with lexical search requires careful score fusion because cosine similarities (`0..1`) and unbounded **BM25** keyword relevance scores sit on incompatible scales—adding raw numbers directly lets one signal drown out the other. Production **Hybrid Search** pipelines merge the top-50 dense HNSW hits and top-50 BM25 hits using **RRF (Reciprocal Rank Fusion: `∑ 1 / (k + rank)`, typically `k = 60`)**, relying strictly on rank positions so documents matching both meaning and exact codes rise naturally.\n\nThose fused top-50 candidates then pass through a **Cross-Encoder Reranker** (~30–60 ms latency) that reads the query and each chunk jointly inside one attention pass rather than via separate precomputed vectors, promoting only the clearest top-5 excerpts to the LLM. Because in-memory HNSW graphs consume substantial RAM at scale, engines apply **Scalar (INT8)** or **Binary Quantization** to shrink vector memory footprints by 75–90% while reranking preserves accuracy.',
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

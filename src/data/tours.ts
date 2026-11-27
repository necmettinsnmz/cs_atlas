import type { GuidedTour } from '../types/atlas';

export const GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'url-journey',
    title: {
      tr: 'Tarayıcıya URL Yazıp Enter’a Bastığında Ne Olur?',
      en: 'What Happens When You Type a URL & Press Enter?',
    },
    description: {
      tr: 'Ağlar, Güvenlik, Veritabanı ve Önbellek dallarının tek bir tıklamada nasıl el ele çalıştığını izle.',
      en: 'Watch Networking, Security, Caching, and Database pillars work together from one keystroke.',
    },
    steps: [
      {
        nodeId: 'dns',
        title: {
          tr: '1. İsimden IP Adresine (DNS)',
          en: '1. Name to IP (DNS)',
        },
        narrative: {
          tr: 'Tarayıcı `cs-atlas.dev` adresinin sayısal IP karşılığını önce kendi önbelleğinden, yoksa DNS çözümleyiciden (ör. 1.1.1.1) öğrenir.',
          en: 'Your browser resolves `cs-atlas.dev` to an IP address via local cache or a recursive DNS resolver (like 1.1.1.1).',
        },
      },
      {
        nodeId: 'tcp-udp',
        title: {
          tr: '2. Güvenilir Bağlantı (TCP El Sıkışması)',
          en: '2. Reliable Connection (TCP Handshake)',
        },
        narrative: {
          tr: 'Kayıpsız iletişim için tarayıcı ve sunucu arasında 3 adımlı `SYN -> SYN-ACK -> ACK` bağlantısı kurulur.',
          en: 'Client and server complete a 3-way `SYN -> SYN-ACK -> ACK` handshake to open a reliable socket.',
        },
      },
      {
        nodeId: 'auth-tls',
        title: {
          tr: '3. Şifreli Tünel (TLS / HTTPS)',
          en: '3. Encrypted Tunnel (TLS / HTTPS)',
        },
        narrative: {
          tr: 'Sunucunun gerçek olduğu CA sertifikasıyla doğrulanır ve trafik başkaları okumasın diye ortak anahtarla şifrelenir.',
          en: 'The server proves its identity via CA certificate and both sides establish an encrypted TLS tunnel.',
        },
      },
      {
        nodeId: 'http-https',
        title: {
          tr: '4. İstek Gönderimi (HTTP Request)',
          en: '4. Sending the HTTP Request',
        },
        narrative: {
          tr: 'Şifreli tünel içinden `GET /feed` HTTP isteği, Cookie/JWT kimlik başlıklarıyla birlikte yola çıkar.',
          en: 'Inside the encrypted tunnel, your browser sends an HTTP `GET /feed` request with auth headers.',
        },
      },
      {
        nodeId: 'load-balancing-queues',
        title: {
          tr: '5. Trafik Dağıtımı (Load Balancer)',
          en: '5. Routing via Load Balancer',
        },
        narrative: {
          tr: 'Kapıdaki Load Balancer isteğini boşta ve sağlıklı olan bir backend sunucusuna yönlendirir.',
          en: 'An edge Load Balancer terminates TLS and routes your request to a healthy backend worker.',
        },
      },
      {
        nodeId: 'caching-redis',
        title: {
          tr: '6. Önce RAM’e Bak (Redis Cache)',
          en: '6. Fast RAM Check (Redis Cache)',
        },
        narrative: {
          tr: 'Backend önce Redis’e sorar: sık istenen veri RAM’de hazırsa 1 milisaniyede cevap döner; değilse diske inilir.',
          en: 'The backend checks Redis first: on a Cache Hit, RAM replies in <1 ms; on a miss, it falls back to the DB.',
        },
      },
      {
        nodeId: 'db-indexing',
        title: {
          tr: '7. İndeksle Bul & Cevabı Dön (B+Tree)',
          en: '7. Index Lookup & Response (B+Tree)',
        },
        narrative: {
          tr: 'Veritabanı milyonlarca satırı taramadan B+Tree indeksiyle kaydı çeker; HTML/JSON yanıt tarayıcına dönüp ekranı çizer!',
          en: 'The database jumps straight to the row via a B+Tree index, returns JSON/HTML, and your browser renders the page!',
        },
      },
    ],
  },
  {
    id: 'code-to-electricity',
    title: {
      tr: 'Bir `x = a + b` Kodu Elektrik Sinyaline Nasıl Dönüşür?',
      en: 'How Does `x = a + b` Become Electrical Signals?',
    },
    description: {
      tr: 'Yazdığın bir satır kodun Derleyici, Assembly, Sanal Bellek, CPU ve Mantık Kapılarından geçip voltaja inişini izle.',
      en: 'Trace one line of source code down through Compilers, ISA, Virtual Memory, CPU Pipeline, and Logic Gates.',
    },
    steps: [
      {
        nodeId: 'compilers',
        title: {
          tr: '1. Kaynak Kodu Anlamlandır (Compiler)',
          en: '1. Parse Source Code (Compiler)',
        },
        narrative: {
          tr: 'Derleyici `x = a + b` metnini önce anlamlı token’lara (`x`, `=`, `a`, `+`, `b`) böler ve sözdizimini kontrol eder.',
          en: 'The compiler tokenizes `x = a + b` and validates types and grammar.',
        },
      },
      {
        nodeId: 'ast-bytecode-jit',
        title: {
          tr: '2. Ağaca Çevir & Optimize Et (AST / IR)',
          en: '2. Build AST & Optimize IR',
        },
        narrative: {
          tr: 'Kod Soyut Sözdizimi Ağacı (AST) ve LLVM IR aşamasından geçerken gereksiz adımlar sadeleştirilir.',
          en: 'The code transforms into an AST and IR where redundant operations are optimized away.',
        },
      },
      {
        nodeId: 'assembly-isa',
        title: {
          tr: '3. İşlemci Diline Çevir (`ADD R1, R2`)',
          en: '3. Emit Native ISA (`ADD R1, R2`)',
        },
        narrative: {
          tr: 'Derleyici çıktıyı hedef işlemcinin anlayacağı `ADD` makine komutuna ve ikili opcodelara dönüştürür.',
          en: 'The backend emits native `ADD` opcodes matching your x86-64 or ARM64 ISA.',
        },
      },
      {
        nodeId: 'virtual-memory',
        title: {
          tr: '4. Adresi Çevir (Virtual Memory / MMU)',
          en: '4. Translate Address (Virtual Memory)',
        },
        narrative: {
          tr: 'Programın `a` ve `b` değişkenlerinin sanal bellek adresleri CPU MMU ve TLB üzerinden fiziksel RAM’e eşlenir.',
          en: 'Virtual addresses for `a` and `b` map cleanly to physical RAM frames via the MMU & TLB.',
        },
      },
      {
        nodeId: 'cpu-pipeline',
        title: {
          tr: '5. Komut Döngüsü (Fetch-Decode-Execute)',
          en: '5. Fetch-Decode-Execute Cycle',
        },
        narrative: {
          tr: 'CPU komutu L1 Cache’ten çeker, çözer ve `a` ile `b`’yi ALU toplama birimine yönlendirir.',
          en: 'The CPU fetches the opcode from L1 Cache, decodes it, and dispatches values to the ALU.',
        },
      },
      {
        nodeId: 'digital-logic',
        title: {
          tr: '6. Voltaj ve Mantık Kapıları (`0 / 1`)',
          en: '6. Logic Gates & Voltage Pulses',
        },
        narrative: {
          tr: 'ALU içindeki milyonlarca `XOR` ve `AND` transistör kapısı saniyenin milyarda birinde elektrik sinyallerini toplayıp `x` sonucunu üretir!',
          en: 'Inside the ALU, `XOR` and `AND` transistor gates flip voltage levels in nanoseconds to produce `x`!',
        },
      },
    ],
  },
  {
    id: 'sql-to-disk',
    title: {
      tr: 'Bir SQL Sorgusu Diskteki Baytlara Nasıl Ulaşır?',
      en: 'How Does a SQL Query Reach Bytes on Disk?',
    },
    description: {
      tr: 'Bildirimsel bir `SELECT` sorgusunun Optimizer, B+Tree, MVCC, Bellek ve SSD katmanlarından yolculuğu.',
      en: 'Follow a declarative `SELECT` query through the SQL Planner, B+Tree Index, MVCC, OS Page Cache, and NVMe.',
    },
    steps: [
      {
        nodeId: 'relational-sql',
        title: {
          tr: '1. Sorguyu Ayrıştır & Planla (SQL)',
          en: '1. Parse & Optimize Query',
        },
        narrative: {
          tr: 'Veritabanı `SELECT * FROM orders JOIN users...` sorgusunu ayrıştırıp istatistiklere göre en ucuz yürütme planını kurar.',
          en: 'The SQL engine parses your query and builds the lowest-cost execution plan.',
        },
      },
      {
        nodeId: 'normalization-joins',
        title: {
          tr: '2. İlişkileri Birleştir (Hash / Index Join)',
          en: '2. Join Tables (Hash / Index Join)',
        },
        narrative: {
          tr: 'Tablolar normalleştirilmiş olduğu için Optimizer `orders` ve `users` tablolarını en uygun Join algoritmasıyla eşleştirir.',
          en: 'Normalized tables combine cleanly via Index Nested Loop or Hash Join.',
        },
      },
      {
        nodeId: 'btree-internals',
        title: {
          tr: '3. Milyonlar Arasında 3 Adım (B+Tree Index)',
          en: '3. 3-Hop Index Lookup (B+Tree)',
        },
        narrative: {
          tr: 'Tüm tabloyu taramak yerine B+Tree kök -> iç düğüm -> yaprak sayfası sırasıyla doğrudan aranan sayfa numarasına inilir.',
          en: 'Instead of a full scan, the B+Tree routes in 3–4 page hops straight to the leaf page.',
        },
      },
      {
        nodeId: 'isolation-mvcc',
        title: {
          tr: '4. Doğru Sürümü Seç (MVCC Snapshot)',
          en: '4. Pick Visible Version (MVCC)',
        },
        narrative: {
          tr: 'Başka kullanıcılar aynı anda güncelleme yapsa bile MVCC senin sorgu anındaki tutarlı sürümü seçip kilitsiz okumanı sağlar.',
          en: 'MVCC filters row versions so you read a clean consistent snapshot without writer locks.',
        },
      },
      {
        nodeId: 'page-table-tlb',
        title: {
          tr: '5. Bellek Çevirisi (Page Table & TLB)',
          en: '5. Memory Mapping (Page Table & TLB)',
        },
        narrative: {
          tr: 'Veritabanı buffer havuzundaki sanal adresler MMU ve TLB üzerinden fiziksel RAM çerçevelerine çevrilir.',
          en: 'Database buffer-pool addresses map through the CPU TLB and Page Tables to physical RAM.',
        },
      },
      {
        nodeId: 'memory-hierarchy',
        title: {
          tr: '6. RAM Page Cache veya NVMe SSD',
          en: '6. RAM Page Cache or NVMe SSD',
        },
        narrative: {
          tr: 'Sayfa zaten Shared Buffers / OS Page Cache’teyse ~80 ns’de okunur; yoksa DMA aracılığıyla NVMe SSD’den 16 KB sayfa çekilir!',
          en: 'If cached in RAM it returns in ~80 ns; on a miss, DMA fetches the page straight from NVMe SSD!',
        },
      },
    ],
  },
  {
    id: 'feature-to-prod',
    title: {
      tr: 'Bir Özelliğin Fikirden Canlıya (Production) Yolculuğu',
      en: 'From Idea to Production: How Real Teams Ship',
    },
    description: {
      tr: 'Tasarım belgesinden kod incelemesine, Canary yayınından izlemeye ve hata derslerine gerçek sektör akışı.',
      en: 'Follow one feature through Design Docs, Code Review, CI/CD Canary rollout, Observability, SLOs, and Postmortems.',
    },
    steps: [
      {
        nodeId: 'design-docs-rfc',
        title: {
          tr: '1. Önce 1 Sayfa Tasarım (RFC)',
          en: '1. Align with a Short RFC',
        },
        narrative: {
          tr: 'Ekip kod yazmaya dalmadan önce problemi, alternatifleri ve geri dönüş risklerini 1 sayfalık tasarım notunda tartışır.',
          en: 'Before writing heavy code, teammates align on scope, non-goals, and alternatives in a 1-page RFC.',
        },
      },
      {
        nodeId: 'code-review-pr',
        title: {
          tr: '2. Küçük PR & Kod İnceleme',
          en: '2. Small PR & Peer Review',
        },
        narrative: {
          tr: 'Değişiklikler ~200 satırlık odaklı Pull Request’ler halinde arkadaşların gözünden geçer; bug’lar daha birleşmeden yakalanır.',
          en: 'Focused ~200-line Pull Requests get reviewed early to catch blind spots and spread context.',
        },
      },
      {
        nodeId: 'cicd-deployment',
        title: {
          tr: '3. CI Testi & %5 Canary Yayın',
          en: '3. CI Gate & 5% Canary Rollout',
        },
        narrative: {
          tr: 'Otomatik testler geçince kod önce sadece %5 kullanıcıya (Canary) açılır; sorun çıkarsa tek tıkla 1 saniyede geri alınır.',
          en: 'Automated CI validates tests, then Canary deploys expose v2 to 5% of traffic first with instant rollback ready.',
        },
      },
      {
        nodeId: 'observability-pillars',
        title: {
          tr: '4. Canlı Röntgen (Metrics & Traces)',
          en: '4. Watch Logs, Metrics & Traces',
        },
        narrative: {
          tr: 'Yayın sırasında `p99` gecikme ve 500 hata sayaçları Grafana/Datadog üzerinden canlı takip edilir.',
          en: 'Dashboards track live `p99` tail latency, error counters, and distributed traces across services.',
        },
      },
      {
        nodeId: 'sla-slo-budget',
        title: {
          tr: '5. Hata Bütçesi Kontrolü (SLO)',
          en: '5. Check the SLO Error Budget',
        },
        narrative: {
          tr: 'Aylık %99.9 erişilebilirlik hedefinin hata bütçesi sağlıklıysa yeni özellikler güvenle tam %100’e çıkar.',
          en: 'While the monthly error budget stays healthy, traffic ramps confidently from 5% to 100%.',
        },
      },
      {
        nodeId: 'incident-postmortem',
        title: {
          tr: '6. Aksaklık Olursa Suçsuz Öğrenme',
          en: '6. Mitigate & Blameless Postmortem',
        },
        narrative: {
          tr: 'Eğer gizli bir bug kaçtıysa önce Rollback ile sistem kurtarılır, ardından kişileri suçlamadan emniyet kemeri eklenir!',
          en: 'If a bug slips through, mitigate first via rollback, then run a blameless postmortem to add automated guardrails!',
        },
      },
    ],
  },
];

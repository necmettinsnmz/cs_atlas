import type { ConceptNode } from '../../types/atlas';

export const INDUSTRY_NODES: ConceptNode[] = [
  {
    id: 'industry',
    parentId: 'root',
    pillarId: 'industry',
    depth: 1,
    title: {
      tr: 'Gerçek Dünya Mühendisliği & Sektör (Engineering Craft & Industry)',
      en: 'Engineering Craft & Industry Reality',
    },
    shortSummary: {
      tr: 'Üniversite derslerinin dışında gerçek şirketlerde yazılımın nasıl geliştirildiği, yayınlandığı ve ayakta tutulduğu.',
      en: 'How real teams collaborate, ship code safely to users, measure systems, and make career & business tradeoffs.',
    },
    tags: [
      'industry',
      'sektör',
      'kariyer',
      'mühendislik kültürü',
      'devops',
      'ci/cd',
      'production',
      'roller',
    ],
    intuition: {
      explanation: {
        tr: 'Okulda bir ödevi bitirince klasörü teslim edersin ve konu kapanır. Gerçek dünyada ise kod yazdığın gün **hikâye yeni başlar**: yazdığın kodu takım arkadaşların okur (**Code Review**), otomatik robotlar test edip canlı sunuculara yükler (**CI/CD**), gece yarısı bir hata çıkarsa alarm çalar ve sen hem kullanıcıyı hem bütçeyi koruyarak sistemi ayakta tutarsın.',
        en: 'At university, submitting an assignment ends the project. In industry, hitting save is just **day one**: teammates review your code, automated pipelines test and deploy it safely to millions of users, dashboards alert you if anything breaks at 3 AM, and every choice balances speed, reliability, and cloud cost.',
      },
      analogy: {
        title: { tr: 'Maket Uçak Yapmak vs Havayolu İşletmek', en: 'Building a Model Plane vs Running an Airline' },
        story: {
          tr: 'Derslerde tek başına çalışan temiz bir maket uçak yapmayı öğrenirsin. Sektör ise yüzlerce mühendisin aynı uçağı havadayken güvenli tutması, yakıt maliyetini hesaplaması ve yolcuları indirmeden motor parçası değiştirmesidir!',
          en: 'School teaches you how aerodynamics make a model plane fly. Industry is dozens of engineers keeping a jet flying safely with passengers aboard, tracking fuel bills, and replacing parts without crashing!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bu 9. sütun beş pratik ekseni kapsar: Yazılımdaki uzmanlık rolleri, ekip kültürü (PR, RFC, Postmortem), geliştirici araç ekosistemi (CLI, CI/CD, Observability), üretim ekonomisi (SLA/SLO, lisanslar, kapasite tahmini) ve yapay zeka destekli mühendislik dönüşümü.',
        en: 'This 9th pillar covers five practical dimensions: career specializations, team craft (PRs, RFCs, blameless postmortems), developer tooling (CLI, CI/CD, observability), production economics (SLOs, capacity math, licensing), and modern AI-assisted workflows.',
      },
      tradeoffs: {
        tr: 'Mükemmel mimariyi aylarca beklemek ürünü piyasada geç bırakır; hiç kural ve test olmadan hızlı gitmek ise 6 ay sonra sistemi geliştirilemez hale getirir.',
        en: 'Waiting months for "perfect" architecture misses the market; shipping with zero guardrails creates an unmaintainable mess six months later.',
      },
      pitfall: {
        tr: 'Bilgisayar mühendisliğini sadece "tek başına kod yazmak" sanmak! Gerçek projelerde zamanının en az yarısı kodu okumak, ekip içi iletişim kurmak, hata ayıklamak ve doğru aracı seçmekle geçer.',
        en: 'Assuming engineering is just typing code alone—in reality, half your job is reading code, debugging, writing clear design notes, and picking practical tradeoffs.',
      },
    },
    examples: [
      {
        name: 'GitHub Flow & Modern SaaS Stack',
        category: 'Engineering Workflow',
        usage: {
          tr: 'Küçük küçük dallarda kod geliştirme, otomatik test ve kademeli canlıya alma (Deploy) döngüsü.',
          en: 'Daily loop of small branches, peer review, automated CI checks, and safe gradual releases.',
        },
        alternatives: [
          {
            name: 'GitLab Duo / DevSecOps',
            note: {
              tr: 'Kod deposu, CI/CD otomasyonu ve güvenlik taramasını tek platformda birleştiren güçlü rakip.',
              en: 'All-in-one DevSecOps alternative combining Git hosting, CI runners, and security scans.',
            },
          },
          {
            name: 'Bitbucket + Jira',
            note: {
              tr: 'Büyük kurumsal şirketlerde görev takibi (Jira) ile kodu sıkı bağlayan Atlassian ekosistemi.',
              en: 'Atlassian stack popular in enterprises for tight Jira issue tracking + Git integration.',
            },
          },
        ],
      },
      {
        name: 'Linux Terminal + Containers',
        category: 'Production Foundation',
        usage: {
          tr: 'Neredeyse tüm sunucuların ortak çalışma ortamı: komut satırı ve taşınabilir konteyner kutuları.',
          en: 'Universal runtime backbone across laptops and cloud servers worldwide.',
        },
        alternatives: [
          {
            name: 'Podman (Docker İkamesi)',
            note: {
              tr: 'Docker ile aynı komutlara sahip ama arka planda root yetkili servis (daemon) istemeyen daha güvenli konteyner aracı.',
              en: 'Daemonless, rootless drop-in Docker alternative with the exact same CLI flags.',
            },
          },
        ],
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'git-vcs',
        relation: { tr: 'Ekip çalışması ve otomasyon Git dalları üzerinden yürür', en: 'Team reviews and CI pipelines trigger directly off Git branches' },
      },
      {
        targetId: 'software-architecture',
        relation: { tr: 'Temiz kod mimarisi takım hızını ve teknik borcu doğrudan belirler', en: 'Clean architecture shapes team velocity and technical debt' },
      },
    ],
    keyTakeaways: [
      { tr: 'Gerçek mühendislik sadece kod yazmak değil; okunabilir, test edilebilir ve izlenebilir sistemler yaşatmaktır.', en: 'Real engineering means keeping readable, tested, and observable systems alive—not just writing code.' },
      { tr: 'Her aracın bir ikamesi vardır: tek bir markaya değil, alttaki probleme ve kavrama odaklan.', en: 'Every popular tool has substitutes—master the underlying problem, not just one vendor logo.' },
    ],
  },

  // ==================== DEPTH 2: 5 MAIN INDUSTRY BRANCHES ====================
  {
    id: 'eng-roles',
    parentId: 'industry',
    pillarId: 'industry',
    depth: 2,
    title: {
      tr: 'Yazılım Rolleri & Uzmanlık Haritası (Software Roles)',
      en: 'Software Engineering Roles & Tracks',
    },
    shortSummary: {
      tr: 'Frontend, Backend, DevOps, Veri ve Yapay Zeka mühendisleri gerçek bir üründe tam olarak ne iş yapar?',
      en: 'What Frontend, Backend, DevOps/SRE, Data, and AI engineers actually do day-to-day.',
    },
    tags: ['roller', 'roles', 'kariyer', 'frontend', 'backend', 'devops', 'sre', 'ai engineer'],
    intuition: {
      explanation: {
        tr: 'Teknoloji dünyasında tek bir "yazılımcı" tipi yoktur. Tıpkı bir hastanede cerrah, radyolog ve acil doktorunun farklı işler yapması gibi; bir ürünün ekranını çizenler (**Frontend**), sunucu beynini kuranlar (**Backend**), sunucuları ayakta tutanlar (**DevOps/SRE**) ve veriden akıl üretenler (**Data/AI**) vardır.',
        en: 'Just as hospitals have surgeons, radiologists, and ER doctors, tech teams split responsibilities: screen builders (**Frontend**), server logic & data builders (**Backend**), reliability guardians (**DevOps/SRE**), and intelligence/data specialists (**Data/AI**).',
      },
      analogy: {
        title: { tr: 'Bir Restoranın Mutfağı ve Salonu', en: 'A Busy Restaurant Team' },
        story: {
          tr: '**Frontend** misafirin oturduğu masa, menü ve sunumdur; **Backend** siparişleri pişiren mutfak ve kasa sistemidir; **DevOps** mutfaktaki fırınların bozulmamasını sağlayan tesisat ekibidir; **Data/AI** ise hangi yemeğin daha çok sevildiğini analiz eden gurmedir.',
          en: '**Frontend** is the dining room and menu; **Backend** is the kitchen and cash register; **DevOps** keeps the ovens, power, and supply lines running; **Data/AI** predicts what dishes customers crave next.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Küçük girişimlerde (Startups) bir kişi hem ekranı hem sunucuyu yapabilir (**Full-Stack**). Şirket büyüdükçe uzmanlaşma derinleşir: Platform/Infra ekipleri diğer yazılımcıların hızlı çalışması için iç araçlar kurar; Security ve QA (Kalite) ekipleri ise güvenliği sağlar.',
        en: 'Early startups favor **Full-Stack** generalists covering UI to database. Larger orgs specialize into **Platform/Infrastructure** (internal developer tools), **SRE** (reliability budgets), **Data Engineering**, and **Product Security**.',
      },
      tradeoffs: {
        tr: 'Erken kariyerde Full-Stack bakış açısı sistemin bütününü görmeyi öğretir; uzmanlaşma (ör. Sadece Kernel veya AI) ise yüksek karmaşıklıklı problemlerde derin etki yaratır — en sağlıklısı **T-Shaped** (geniş temel + bir alanda derinlik) olmaktır.',
        en: 'Breadth helps you ship end-to-end; deep specialization solves hard bottlenecks. Aim for a **T-shaped** profile: broad CS literacy plus deep mastery in one pillar.',
      },
      pitfall: {
        tr: 'İlk günden sadece tek bir başlığa takılıp diğerlerini hiç merak etmemek! Ön yüz yazsan bile HTTP ve veritabanı mantığını, Backend yazsan bile tarayıcı sınırlarını bilmen gerekir.',
        en: 'Ignoring adjacent layers early on—great Frontend engineers understand HTTP caching, and great Backend engineers understand UI latency.',
      },
    },
    examples: [
      {
        name: 'T-Shaped Engineer Model',
        category: 'Career Framework',
        usage: {
          tr: 'Tüm CS temellerine aşina olup (yatay çizgi) bir-iki alanda derin uzmanlığa sahip mühendis profili.',
          en: 'Broad fluency across core CS layers combined with deep hands-on mastery in one chosen domain.',
        },
        alternatives: [
          {
            name: 'Full-Stack Generalist vs Deep Specialist',
            note: {
              tr: 'Genelciler küçük ekiplerde tek başına ürün çıkarır; derin uzmanlar büyük ölçekte performans ve mimari sorunlarını çözer.',
              en: 'Generalists ship whole features fast in small teams; specialists unlock scale & hard math in large orgs.',
            },
          },
        ],
      },
    ],
    prerequisites: ['industry'],
    crossLinks: [
      {
        targetId: 'software-architecture',
        relation: { tr: 'Rol sınırları genellikle sistem mimarisinin modüllerini takip eder (Conway Yasası)', en: 'Team roles often mirror system architecture boundaries (Conway’s Law)' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Ürün Odaklı Roller (Frontend / Full-Stack / Mobile)', en: 'Product-Facing (Frontend / Mobile / Full-Stack)' },
      rightTitle: { tr: 'Altyapı & Veri (Backend / SRE / Data & AI)', en: 'Systems & Data (Backend / SRE / Data & AI)' },
      rows: [
        {
          aspect: { tr: 'Ana Odak', en: 'Primary Focus' },
          left: { tr: 'Kullanıcı deneyimi, hız, erişilebilirlik, arayüz mantığı', en: 'User interaction, UI responsiveness, accessibility, state' },
          right: { tr: 'Veri bütünlüğü, yüksek trafik, güvenlik, model ve sunucu maliyeti', en: 'Throughput, data integrity, uptime, cost, ML pipelines' },
        },
        {
          aspect: { tr: 'Günlük Araçlar', en: 'Daily Tools' },
          left: { tr: 'TypeScript, React/Next.js, Swift/Kotlin, CSS', en: 'TypeScript, React, Swift/Kotlin, Browser DevTools' },
          right: { tr: 'Go/Rust/Python/Java, SQL, Docker, Linux, Prometheus', en: 'Go/Rust/Python/Java, SQL, Docker, Linux, Metrics' },
        },
        {
          aspect: { tr: 'Zorlandığı Yer', en: 'Hardest Challenge' },
          left: { tr: 'Onlarca ekran boyutu, tarayıcı uyumu ve akıcı animasyon', en: 'Dozen screen sizes, browser quirks, smooth state & animation' },
          right: { tr: 'Dağıtık hatalar, yavaş sorgular ve sıfır kesintiyle güncelleme', en: 'Distributed failures, slow queries, and zero-downtime upgrades' },
        },
      ],
    },
  },
  {
    id: 'eng-culture',
    parentId: 'industry',
    pillarId: 'industry',
    depth: 2,
    title: {
      tr: 'Mühendislik Kültürü & Takım Pratikleri (Engineering Culture)',
      en: 'Engineering Culture & Team Practices',
    },
    shortSummary: {
      tr: 'Onlarca mühendisin birbirinin kodunu bozmadan, kavgasız ve sürdürülebilir hızda birlikte çalışmasını sağlayan alışkanlıklar.',
      en: 'Team habits—code reviews, design docs, debt tracking, and blameless learning—that scale engineering without chaos.',
    },
    tags: ['kültür', 'culture', 'takım', 'agile', 'code review', 'rfc', 'postmortem'],
    intuition: {
      explanation: {
        tr: 'Tek başına 500 satır kod yazmak kolaydır; ama 20 kişinin aynı depoda 5 yıl boyunca birbirinin ayağına basmadan çalışması için kurallar gerekir. İyi mühendislik kültürü "kim hata yaptı?" diye suçlu aramak yerine "sistemin hangi açığı bu hataya izin verdi?" diye soran ve bilgiyi yazılı paylaşan kültürdür.',
        en: 'Writing 500 lines solo is easy. Letting 20 people edit the same codebase for 5 years without breaking each other’s work takes shared habits: reviewing changes early, writing plans down before big coding, and fixing root causes instead of blaming people.',
      },
      analogy: {
        title: { tr: 'Ortak Kullanılan Bir Marangoz Atölyesi', en: 'A Shared Woodworking Workshop' },
        story: {
          tr: 'Herkes testereyi kullanıp ortalıkta bırakırsa atölye 1 haftada çöplüğe döner. Herkes iş bitince aleti yerine koyar, büyük projeden önce tahtaya taslak çizer ve bir kaza olursa güvenlik kapağı ekler.',
          en: 'If everyone leaves saws on the floor, nobody can build safely. Good shops put tools back, sketch plans before cutting rare wood, and install safety guards after near-misses.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Güçlü yazılım ekiplerinin 4 temel taşı vardır: 1) Küçük ve yapıcı **Code Review (PR)**, 2) Kod yazmadan önce yazılan tasarım belgeleri (**RFC / Design Docs**), 3) Bilinçli **Teknik Borç (Tech Debt)** yönetimi, 4) Kesinti sonrası suçlayıcı olmayan **Blameless Postmortem** kültürü.',
        en: 'High-performing teams share four pillars: small constructive **Pull Requests**, pre-code **Design Docs (RFCs)**, explicit **Technical Debt** budgeting, and **Blameless Postmortems** after production incidents.',
      },
      tradeoffs: {
        tr: 'Aşırı bürokrasi (her 5 satırlık değişiklik için 3 toplantı ve 4 belge istemek) hızı öldürür; sıfır süreç ise kaosa ve "sadece Ahmet bu modülü anlıyor" (Bus Factor = 1) riskine yol açar.',
        en: 'Heavy bureaucracy kills velocity, while zero process leaves critical knowledge trapped in one engineer’s head (Bus Factor = 1).',
      },
      pitfall: {
        tr: 'Canlıda bir hata olduğunda hatayı yapan stajyeri veya mühendisi azarlamak! İnsanlar korkunca hataları gizler ve aynı sistem hatası bir sonraki ay tekrar yaşanır.',
        en: 'Blaming an engineer for pressing a bad button instead of asking why the deploy tool lacked a confirmation or safety check.',
      },
    },
    examples: [
      {
        name: 'Linear / Jira / Shortcut',
        category: 'Issue Tracking',
        usage: {
          tr: 'Büyük hedefleri küçük, takip edilebilir parçalara (Issues/Tickets) bölüp ekipçe koordine etmeyi sağlar.',
          en: 'Breaks big initiatives into small trackable tasks tied directly to Git branches and PRs.',
        },
        alternatives: [
          {
            name: 'GitHub Projects / Issues',
            note: {
              tr: 'Ekstra araç kurmadan kodun hemen yanında hafif görev panosu (Kanban) sunar.',
              en: 'Lightweight Kanban board built right next to your code repository.',
            },
          },
          {
            name: 'Notion / Confluence',
            note: {
              tr: 'Görev kartlarından ziyade ekip dokümanlarını, RFC’leri ve şirket hafızasını saklayan bilgi tabanları.',
              en: 'Living wikis where teams store design docs, onboarding guides, and runbooks.',
            },
          },
        ],
      },
    ],
    prerequisites: ['industry', 'git-vcs'],
    crossLinks: [
      {
        targetId: 'git-vcs',
        relation: { tr: 'Pull Request kültürü Git dallanma modeli üzerinde yaşar', en: 'Pull Request reviews sit directly atop Git branches' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'rfc', label: { tr: '1. Kısa Tasarım (RFC)', en: '1. Design Doc (RFC)' } },
        { id: 'pr', label: { tr: '2. Küçük PR & Review', en: '2. Small PR & Review' } },
        { id: 'ship', label: { tr: '3. Güvenli Yayın & İzleme', en: '3. Ship & Observe' } },
        { id: 'learn', label: { tr: '4. Postmortem & İyileştir', en: '4. Learn & Refine' } },
      ],
      edges: [
        { id: 'ec1', from: 'rfc', to: 'pr' },
        { id: 'ec2', from: 'pr', to: 'ship' },
        { id: 'ec3', from: 'ship', to: 'learn' },
        { id: 'ec4', from: 'learn', to: 'rfc', label: { tr: 'deneyim aktar', en: 'feed forward' } },
      ],
      steps: [
        {
          label: { tr: '1. Önce Tasarla', en: '1. Align Early' },
          description: { tr: 'Büyük işlerde 500 satır kod yazmadan önce 1 sayfalık kısa tasarım notuyla ekipçe anlaş.', en: 'For non-trivial work, align via a 1-page RFC before writing heavy code.' },
          activeNodeIds: ['rfc'],
        },
        {
          label: { tr: '2. Küçük Parçalarla İncele', en: '2. Review Small PRs' },
          description: { tr: 'Kodu 100-200 satırlık temiz PR’lar halinde inceletip hataları erkenden yakala.', en: 'Ship small reviewable Pull Requests so teammates catch bugs and share context.' },
          activeNodeIds: ['pr'],
          activeEdgeIds: ['ec1'],
        },
        {
          label: { tr: '3. Yayınla ve Öğren', en: '3. Ship & Learn' },
          description: { tr: 'Canlıda metrikleri izle; aksaklık çıkarsa kimseyi suçlamadan sistemi güçlendir.', en: 'Monitor live behavior and run blameless retros to harden safeguards.' },
          activeNodeIds: ['ship', 'learn'],
          activeEdgeIds: ['ec2', 'ec3'],
        },
      ],
    },
  },
  {
    id: 'dev-tooling',
    parentId: 'industry',
    pillarId: 'industry',
    depth: 2,
    title: {
      tr: 'Geliştirici Araç Ekosistemi (Developer Tooling — "Missing Semester")',
      en: 'Developer Tooling ("The Missing Semester")',
    },
    shortSummary: {
      tr: 'Derslerde pek öğretilmeyen ama her gün kullanılan temel alet çantası: Terminal, CI/CD, Gözlemlenebilirlik ve Debug.',
      en: 'The practical toolkit rarely taught in lectures: Terminal/CLI, automated CI/CD, Observability, and Profiling.',
    },
    tags: ['tooling', 'araçlar', 'terminal', 'cli', 'ci/cd', 'observability', 'debugging', 'missing semester'],
    intuition: {
      explanation: {
        tr: 'Birçok bilgisayar mühendisliği öğrencisi algoritmaları bilir ama terminale düşünce veya canlı sunucuda bir şey bozulunca eli ayağı dolaşır. Bu dal, marangozun çekici ve metresi gibidir: işini 10 kat hızlandıran komut satırı, otomatik test-yayın bantları (**CI/CD**) ve sistemin röntgenini çeken izleme araçları!',
        en: 'Many CS grads master algorithms yet feel lost in a Linux terminal or when debugging a slow production server. Tooling is a carpenter’s power saw and tape measure: CLI fluency, automated build/deploy belts (**CI/CD**), and live telemetry.',
      },
      analogy: {
        title: { tr: 'Usta Aşçının Bıçak Seti ve Termometresi', en: 'Chef’s Knives & Meat Thermometer' },
        story: {
          tr: 'Yemek tarifini (algoritma) ezbere bilsen bile keskin bıçağın (Terminal/CLI), otomatik fırın zamanlayıcın (CI/CD) ve iç sıcaklık ölçerin (Observability) yoksa restoran servisini yetiştiremezsin.',
          en: 'Even if you memorize recipes (algorithms), without sharp knives (CLI), automated timers (CI/CD), and thermometers (Observability), dinner service stalls.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Profesyonel geliştirici iş akışı dört araç ailesi üzerinde yükselir: kabuk/CLI otomasyonu (SSH, grep/ripgrep, pipe), sürekli entegrasyon & güvenli dağıtım (CI/CD + Canary/Feature Flags), gözlemlenebilirlik (Logs/Metrics/Traces) ve sistematik hata/performans analizi (Debugger & Flamegraphs).',
        en: 'Daily engineering productivity rests on four tooling pillars: shell & CLI composability, automated CI/CD & progressive rollouts, unified Observability (Logs/Metrics/Traces), and debugger/profiler mastery.',
      },
      tradeoffs: {
        tr: 'Araç öğrenmek ilk haftalarda zaman ister (ör. terminal kısayolları veya profiler okumak), ancak tüm kariyerin boyunca her tekil görevde katlanarak sana zaman kazandırır.',
        en: 'Tool mastery costs a small learning curve upfront, then compounds across every debugging and shipping cycle for years.',
      },
      pitfall: {
        tr: 'Sorun çıktığında rastgele kod satırlarını silip deneme-yanılma (`console.log` spam) yapmak yerine sistematik olarak log, metrik ve debugger kullanmamak.',
        en: 'Guessing blindly with random code edits instead of inspecting metrics, structured logs, or profiler flamegraphs.',
      },
    },
    examples: [
      {
        name: 'VS Code / Cursor',
        category: 'Code Editor / IDE',
        usage: {
          tr: 'Kod tamamlama, entegre terminal, adım adım debugger ve yapay zeka desteğini tek pencerede sunar.',
          en: 'Combines fast editing, integrated terminal, step-through debugger, and AI assistance.',
        },
        alternatives: [
          {
            name: 'JetBrains (IntelliJ / PyCharm / GoLand)',
            note: {
              tr: 'Özellikle Java, Kotlin, C# ve büyük projelerde çok derin kod analizi ve refactoring sunan tam donanımlı IDE ailesi.',
              en: 'Deeply semantic IDEs famous for unbeatable refactoring in Java, Kotlin, Python, and Go.',
            },
          },
          {
            name: 'Neovim / Zed',
            note: {
              tr: 'Fareye dokunmadan tamamen klavyeyle veya ultra hafif/hızlı GPU arayüzüyle kod yazmayı sevenlerin tercihi.',
              en: 'Ultra-fast keyboard-driven (Neovim) or GPU-accelerated (Zed) editors with near-zero latency.',
            },
          },
        ],
      },
    ],
    prerequisites: ['industry', 'os'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: 'Gelişmiş debug ve profiler araçları OS çekirdek verilerini okur', en: 'Profilers and tracing tools hook into OS kernel telemetry' },
      },
      {
        targetId: 'containers',
        relation: { tr: 'CI/CD hatları test ve yayını temiz Docker/Podman imajlarıyla yapar', en: 'CI pipelines build and ship reproducible container images' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'cli', label: { tr: 'Terminal & Kod', en: 'CLI & Local Dev' } },
        { id: 'ci', label: { tr: 'CI Test Bandı', en: 'CI Test Pipeline' } },
        { id: 'cd', label: { tr: 'Kademeli Yayın (CD)', en: 'Safe Deploy (CD)' } },
        { id: 'obs', label: { tr: 'İzleme & Debug', en: 'Observability & Debug' } },
      ],
      edges: [
        { id: 'dt1', from: 'cli', to: 'ci' },
        { id: 'dt2', from: 'ci', to: 'cd' },
        { id: 'dt3', from: 'cd', to: 'obs' },
      ],
      steps: [
        {
          label: { tr: '1. Yerelde Geliştir', en: '1. Build Locally' },
          description: { tr: 'Terminal ve debugger ile özelliği geliştir, yerelde birim testini çalıştır.', en: 'Develop cleanly using CLI tools, step debugger, and local tests.' },
          activeNodeIds: ['cli'],
        },
        {
          label: { tr: '2. Otomatik Doğrula (CI)', en: '2. Automated Gate (CI)' },
          description: { tr: 'Kod Git’e gidince robotlar derler, lint ve güvenlik kontrollerini yapar.', en: 'Every push triggers clean builds, tests, and lint checks in CI.' },
          activeNodeIds: ['ci'],
          activeEdgeIds: ['dt1'],
        },
        {
          label: { tr: '3. Kademeli Çık & İzle', en: '3. Rollout & Observe' },
          description: { tr: 'Kod kademeli olarak kullanıcılara açılırken hız ve hata grafikleri canlı izlenir.', en: 'Changes roll out gradually while Logs, Metrics, and Traces verify health.' },
          activeNodeIds: ['cd', 'obs'],
          activeEdgeIds: ['dt2', 'dt3'],
        },
      ],
    },
  },
  {
    id: 'production-mindset',
    parentId: 'industry',
    pillarId: 'industry',
    depth: 2,
    title: {
      tr: 'Üretim Gerçekleri & Mühendislik Ekonomisi (Production Reality)',
      en: 'Production Reality & Engineering Economics',
    },
    shortSummary: {
      tr: 'Sadece "çalışıyor" yetmez: ne kadar yük taşır, kaç saniye ayakta kalır (%99.9 SLA), sıfırdan mı yazmalı yoksa satın mı almalı?',
      en: 'Moving past "it runs on my laptop": capacity math, SLA/SLO uptime contracts, build vs buy, and software licenses.',
    },
    tags: ['production', 'üretim', 'sla', 'slo', 'kapasite', 'lisans', 'open source', 'build vs buy'],
    intuition: {
      explanation: {
        tr: 'Bir uygulamanın kendi bilgisayarında çalışması kolaydır; çünkü orada tek kullanıcı sensin ve elektrik faturanı düşünmezsin! Gerçek dünya ("Production") ise "Günde 1 milyon kullanıcı gelirse kaç sunucu ve kaç GB disk gerekir?", "Ayda en fazla kaç dakika kesinti hakkımız var?" ve "Bunu kendimiz mi yazalım yoksa hazır servis mi kullanalım?" sorularının dünyasıdır.',
        en: 'Running an app for one user (you) is forgiving. **Production** asks real economic questions: "How many gigabytes per day will 1M users generate?", "How many minutes of downtime breaks our customer contract?", and "Should we spend 3 months building auth, or buy an off-the-shelf tool?"',
      },
      analogy: {
        title: { tr: 'Evde Kahve Yapmak vs Kafe Zinciri İşletmek', en: 'Home Coffee vs Running a Cafe Chain' },
        story: {
          tr: 'Kendine 1 fincan kahve yaparken su biterse mutfağa yürürsün. Ama günde 5.000 müşteriye servis yapan kafede stok hesabı (**Kapasite Tahmini**), kahve makinesi bozulursa yedek plan (**SLA**) ve kahveyi kendin mi kavuracaksın hazır mı alacaksın (**Build vs Buy**) hesabını yapmak zorundasın.',
          en: 'Making one cup at home is trivial. Serving 5,000 cups daily requires bean math (**Capacity**), backup espresso machines (**SLA**), and deciding whether to roast beans yourself or buy them (**Build vs Buy**).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Üç ana karar ekseni: 1) **Back-of-the-Envelope Kapasite Tahmini** (QPS, bant genişliği, depolama), 2) **SLI / SLO / SLA** güvenilirlik sözleşmeleri ve **Error Budget**, 3) **Build vs Buy** ve **Açık Kaynak Lisansları** (MIT/Apache vs GPL/AGPL uyumluluğu).',
        en: 'Three core realities: 1) **Back-of-the-envelope capacity math** (QPS, storage, bandwidth), 2) **SLIs, SLOs, SLAs, and Error Budgets**, and 3) **Build vs Buy** economics plus **Open-Source Licensing** (MIT/Apache vs Copyleft).',
      },
      tradeoffs: {
        tr: '%99.9 yerine %99.999 ("5 dokuz") erişilebilirlik istemek altyapı maliyetini ve karmaşıklığı katbekat artırır; çoğu ürün için akıllıca olan %99.9 hedefleyip hızlı geliştirme bütçesi bırakmaktır.',
        en: 'Chasing 99.999% uptime over 99.9% can multiply cost 10x—smart teams match reliability targets to actual user pain.',
      },
      pitfall: {
        tr: 'Hiçbir temel ürün farkı yaratmayan yan işleri (ör. kendi fatura PDF motorunu veya ödeme ağ geçidini) sıfırdan yazıp aylarca asıl ürünü ihmal etmek.',
        en: 'Rebuilding commodity plumbing (billing, auth, video encoding) in-house instead of focusing engineering hours on your core product.',
      },
    },
    examples: [
      {
        name: 'AWS / Google Cloud / Hetzner Pricing',
        category: 'Infrastructure Economics',
        usage: {
          tr: 'Mühendislerin sistem tasarımı yaparken sunucu, ağ çıkışı (egress) ve yönetilen veritabanı maliyetlerini tarttığı gerçek fiyat modelleri.',
          en: 'Real cloud pricing models weighing compute, managed DB premiums, and network egress fees.',
        },
        alternatives: [
          {
            name: 'Managed PaaS (Vercel / Railway / Fly.io)',
            note: {
              tr: 'Kendi sunucunu kurma zahmetini alıp hızlı yayın sunan platformlar — trafik çok büyüdüğünde ham sunucudan pahalı olabilir.',
              en: 'Zero-ops deployment platforms trading raw server cost for rapid developer velocity.',
            },
          },
          {
            name: 'Bare-Metal / VPS (Hetzner / OVH)',
            note: {
              tr: 'Yüksek cloud faturalarından kaçmak isteyen ekiplerin kiraladığı, aynı fiyata 5-10 kat daha güçlü ham sunucular.',
              en: 'Direct VPS/bare-metal servers delivering massive CPU/bandwidth per dollar compared to hyperscalers.',
            },
          },
        ],
      },
    ],
    prerequisites: ['industry'],
    crossLinks: [
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Kapasite tahmini kaç sunucu ve kuyruk gerektiğini belirler', en: 'Capacity math drives load balancer and queue sizing' },
      },
      {
        targetId: 'databases',
        relation: { tr: 'Depolama ve IOPS maliyetleri veritabanı tasarımını şekillendirir', en: 'Storage and IOPS budgets shape database choices' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Kendin İnşa Et (Build In-House)', en: 'Build In-House' },
      rightTitle: { tr: 'Hazır Kullan / Açık Kaynak (Buy / OSS)', en: 'Buy SaaS / Adopt Open Source' },
      rows: [
        {
          aspect: { tr: 'Ne Zaman Mantıklı?', en: 'When It Wins' },
          left: { tr: 'Ürünün kalbi ve rekabet avantajıysa', en: 'Core product differentiator & unique IP' },
          right: { tr: 'Ödeme, e-posta, auth, loglama gibi standart işlerde', en: 'Commodity plumbing (payments, auth, logs, email)' },
        },
        {
          aspect: { tr: 'Gizli Maliyet', en: 'Hidden Cost' },
          left: { tr: 'Yıllarca süren bakım, güvenlik yaması ve mühendis maaşı', en: 'Years of maintenance, patching, and engineer hours' },
          right: { tr: 'Aylık fatura artışı ve sağlayıcıya bağımlılık (Vendor Lock-in)', en: 'Rising monthly usage bills and Vendor Lock-in' },
        },
        {
          aspect: { tr: 'Çıkış Hızı', en: 'Time to Market' },
          left: { tr: 'Haftalar veya aylar sürer', en: 'Takes weeks or months to stabilize' },
          right: { tr: 'Saatler içinde entegre edilip test edilir', en: 'Integrated and tested in hours' },
        },
      ],
    },
  },
  {
    id: 'modern-tech-shifts',
    parentId: 'industry',
    pillarId: 'industry',
    depth: 2,
    title: {
      tr: 'Güncel Teknoloji Yönelimleri: Hype vs Gerçek (Tech Shifts)',
      en: 'Modern Tech Shifts: Hype vs Reality',
    },
    shortSummary: {
      tr: 'Her yıl çıkan moda kelimelerin ("AI her şeyi yazacak", "Herkese Kubernetes") arkasındaki gerçek mühendislik dengesi.',
      en: 'Separating genuine engineering shifts (AI coding workflows, FinOps, Modular Monoliths) from industry buzzword hype.',
    },
    tags: ['trendler', 'trends', 'hype', 'ai coding', 'finops', 'monolith', 'cloud repatriation'],
    intuition: {
      explanation: {
        tr: 'Yazılım dünyasında her 2 yılda bir "Artık eskiler öldü, herkes şuna geçiyor!" rüzgarı eser. Deneyimli bir mühendis modaya kapılmaz; şu soruyu sorar: "Bu yeni teknoloji gerçekten bir derdimizi mi çözüyor, yoksa küçük bir projeye gereksiz karmaşıklık mı ekliyor?"',
        en: 'Every two years tech declares "Old ways are dead, rewrite everything in X!" Seasoned engineers filter hype by asking one grounded question: "Does this solve a bottleneck we actually have, or just add complexity we have to maintain?"',
      },
      analogy: {
        title: { tr: 'F1 Yarış Arabasıyla Markete Gitmek', en: 'Driving a Formula 1 Car to Get Groceries' },
        story: {
          tr: 'Google veya Netflix’in dev sorunları için icat ettiği karmaşık sistemleri (ör. 30 mikroservis + Kubernetes) daha 500 kullanıcısı olan bir startup’ta kurmak, markete F1 arabasıyla gitmeye benzer: tamir masrafından markete varamazsın!',
          en: 'Copying Netflix’s 40 microservices for a 500-user startup is taking an F1 pit crew to buy milk—you spend all day tuning tires instead of shipping.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'İki gerçek dönüşüm öne çıkıyor: 1) **Yapay Zeka Destekli Mühendislik** (AI kod yazımını hızlandırıyor ama okuma, mimari kurma ve doğrulama sorumluluğu mühendiste daha da büyüyor), 2) **Bulut Maliyet Bilinci (FinOps) & Sadelik Dönüşü** (gereksiz mikroservis ve aşırı bulut faturasından modüler monolit ve basit SQLite/Postgres’e dönüş).',
        en: 'Two real shifts define today’s craft: 1) **AI-Assisted Engineering** accelerates boilerplate while raising the bar for architecture, review, and verification; 2) **FinOps & Simplicity** favors modular monoliths and single-node Postgres over premature distributed sprawl.',
      },
      tradeoffs: {
        tr: 'Yeni araçları denemek kariyerini güncel tutar; ancak henüz olgunlaşmamış bir teknolojiyi şirketin kritik çekirdeğine koymak ("Resume-Driven Development") ekibi yıllarca kilitler.',
        en: 'Learning new tools keeps you sharp, yet choosing bleeding-edge tech just to pad a resume saddles the team with brittle maintenance.',
      },
      pitfall: {
        tr: '**Özgeçmiş Odaklı Geliştirme (Resume-Driven Development):** Projenin ihtiyacına göre değil, CV’de havalı duruyor diye en karmaşık veritabanını veya çerçeveyi seçmek.',
        en: '**Resume-Driven Development:** Picking hype tech because it sounds cool in interviews rather than because the problem needs it.',
      },
    },
    examples: [
      {
        name: 'Boring Technology Principle (Postgres + Monolith)',
        category: 'Engineering Wisdom',
        usage: {
          tr: 'Shopify, Stack Overflow ve Basecamp gibi devlerin çoğu zaman sade, kanıtlanmış teknolojilerle milyonlara hizmet vermesi.',
          en: 'Proven architectures (like Shopify’s modular monolith) scaling to billions of requests without hype sprawl.',
        },
        alternatives: [
          {
            name: 'Bleeding-Edge Serverless / Edge Mesh',
            note: {
              tr: 'Çok düşük trafikte sıfır maliyet veya küresel 20ms yanıt gereken özel durumlarda parlayan alternatif yaklaşım.',
              en: 'Shines for bursty zero-idle workloads or sub-20ms global edge routing when complexity is justified.',
            },
          },
        ],
      },
    ],
    prerequisites: ['industry'],
    crossLinks: [
      {
        targetId: 'deep-learning-llm',
        relation: { tr: 'AI kodlama araçlarının kalbinde LLM ve Attention mimarisi yatar', en: 'Modern AI coding workflows run on Transformer LLMs' },
      },
      {
        targetId: 'monolith-microservices',
        relation: { tr: 'Sadelik akımı çoğu ekip için Modüler Monolit değerini geri getirdi', en: 'Industry simplicity trends favor Modular Monoliths over premature microservices' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Sosyal Medya Hype’ı', en: 'Tech Twitter Hype' },
      rightTitle: { tr: 'Gerçek Mühendislik Dengesi', en: 'Pragmatic Engineering Reality' },
      rows: [
        {
          aspect: { tr: 'Yapay Zeka & Kodlama', en: 'AI Coding Assistants' },
          left: { tr: '"Mühendislik bitti, tek prompt ile ürün yap"', en: '"Engineers are obsolete, 1-prompt apps"' },
          right: { tr: 'Kod yazmak ucuzladı; okuma, test, güvenlik ve mimari çok daha değerli', en: 'Typing got cheaper; architecture, review, security & verification matter more' },
        },
        {
          aspect: { tr: 'Sistem Mimarisi', en: 'System Architecture' },
          left: { tr: '"İlk günden 15 mikroservis + Kubernetes kur"', en: '"Start with 15 microservices + K8s"' },
          right: { tr: 'Modüler Monolit + tek sağlam Postgres milyonlarca kullanıcıyı taşır', en: 'A Modular Monolith + well-indexed Postgres handles huge scale cleanly' },
        },
        {
          aspect: { tr: 'Teknoloji Seçimi', en: 'Tech Selection' },
          left: { tr: '"Dün çıkan framework’e her şeyi geçir"', en: '"Rewrite everything in yesterday’s framework"' },
          right: { tr: '"Sıkıcı ama kanıtlanmış" araçlarla başla, sadece gerçek darboğazda değiştir', en: 'Bet on boring proven tools; innovate only where your product uniquely needs it' },
        },
      ],
    },
  },

  // ==================== DEPTH 3: ROLES SUBTOPICS ====================
  {
    id: 'role-web-fullstack',
    parentId: 'eng-roles',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Frontend, Backend & Mobil Mühendisliği',
      en: 'Frontend, Backend & Mobile Engineering',
    },
    shortSummary: {
      tr: 'Kullanıcının gördüğü ekranlar, sunucudaki API ve iş mantığı ile cebe giren iOS/Android uygulamaları.',
      en: 'Building interactive screens (Frontend/Mobile) and the APIs, business logic, and databases behind them (Backend).',
    },
    tags: ['frontend', 'backend', 'mobile', 'fullstack', 'react', 'node', 'go', 'flutter'],
    intuition: {
      explanation: {
        tr: 'Bir uygulamaya baktığında gördüğün her düğme, animasyon ve sayfa geçişi **Frontend** veya **Mobil** mühendisinin eseridir. O düğmeye bastığında şifreni kontrol eden, parayı hesaplayan ve veritabanına kaydeden görünmez beyin ise **Backend** mühendisinin alanıdır.',
        en: 'Every button, chart, and animation you tap is crafted by **Frontend** or **Mobile** engineers. When you click "Pay", the invisible server logic checking your balance, charging your card, and saving the receipt is **Backend** engineering.',
      },
      analogy: {
        title: { tr: 'ATM Ekranı vs Banka Merkezi', en: 'ATM Screen vs Bank Vault & Core' },
        story: {
          tr: 'ATM’deki dokunmatik menünün okunaklı ve hızlı olması Frontend; kart şifreni doğrulayıp bakiyeyi hatasız düşen güvenli merkez sunucu ise Backend’dir.',
          en: 'The ATM touchscreen layout and buttons are Frontend; the core server checking your PIN and updating ledger balances safely is Backend.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Frontend state yönetimi, tarayıcı render performansı, Web Vitals ve erişilebilirlik (a11y) ile uğraşır. Backend eşzamanlı istek işleme, REST/GraphQL/gRPC API tasarımı, kimlik güvenliği ve SQL sorgu optimizasyonuna odaklanır. Mobil ise pil, zayıf ağ, çevrimdışı senkronizasyon ve mağaza onay süreçleriyle fark yaratır.',
        en: 'Frontend focuses on state sync, rendering speed, Core Web Vitals, and accessibility. Backend owns API contracts (REST/gRPC), auth, database throughput, and queues. Mobile adds battery limits, offline-first sync, and app-store release cycles.',
      },
      tradeoffs: {
        tr: 'Cross-platform mobil araçlar (React Native/Flutter) tek kodla hem iOS hem Android çıkarır ama çok ağır 3D/donanım erişiminde Native (Swift/Kotlin) kadar esnek değildir.',
        en: 'Cross-platform frameworks ship iOS + Android from one codebase, while native Swift/Kotlin unlocks tighter OS hardware integration.',
      },
      pitfall: {
        tr: 'Frontend’de yapılan fiyat veya yetki doğrulamasına güvenmek! Tarayıcıdaki her kod kullanıcı tarafından değiştirilebilir; kritik her kural mutlaka Backend’de tekrar doğrulanmalıdır.',
        en: 'Trusting client-side validation for prices or permissions—anyone can forge HTTP requests, so Backend must enforce every rule.',
      },
    },
    examples: [
      {
        name: 'React / Next.js',
        category: 'Frontend Web',
        usage: {
          tr: 'Modern web uygulamalarında bileşen tabanlı arayüz ve sunucu taraflı hızlı açılış (SSR) kurar.',
          en: 'Dominant component UI ecosystem for interactive web apps and server-rendered pages.',
        },
        alternatives: [
          {
            name: 'Vue / Svelte / Angular',
            note: {
              tr: 'Vue daha yumuşak öğrenme eğrisi, Svelte derleme anında sıfır yük, Angular ise büyük kurumsal ekipler için sıkı yapı sunar.',
              en: 'Vue for approachable ergonomics, Svelte for tiny compiled bundles, Angular for strict enterprise structure.',
            },
          },
        ],
      },
      {
        name: 'Node.js / Go / Spring Boot',
        category: 'Backend APIs',
        usage: {
          tr: 'Kullanıcı isteklerini karşılayıp veritabanı ve diğer servislerle konuşturan sunucu platformları.',
          en: 'Server runtimes handling HTTP requests, auth, background jobs, and database queries.',
        },
        alternatives: [
          {
            name: 'Python (FastAPI / Django) / .NET',
            note: {
              tr: 'FastAPI/Django AI entegrasyonu ve hızlı API için; C# .NET kurumsal yüksek performanslı servisler için yaygın tercih.',
              en: 'FastAPI/Django shines near AI stacks; C# .NET is a fast typed powerhouse in enterprise backends.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-roles', 'http-https'],
    crossLinks: [
      {
        targetId: 'http-https',
        relation: { tr: 'Frontend ve Backend birbiriyle HTTP API sözleşmeleri üzerinden konuşur', en: 'Frontend and Backend communicate across HTTP API boundaries' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'ui', label: { tr: 'Frontend / Mobil (UI)', en: 'Frontend / Mobile (UI)' } },
        { id: 'api', label: { tr: 'Backend API & Kurallar', en: 'Backend API & Logic' } },
        { id: 'db', label: { tr: 'Veritabanı & Kuyruk', en: 'Database & Queues' } },
      ],
      edges: [
        { id: 'rw1', from: 'ui', to: 'api', label: { tr: 'JSON / HTTP', en: 'JSON / HTTP' } },
        { id: 'rw2', from: 'api', to: 'db', label: { tr: 'SQL / Cache', en: 'SQL / Cache' } },
      ],
      steps: [
        {
          label: { tr: '1. Kullanıcı Etkileşimi', en: '1. User Interaction' },
          description: { tr: 'Kullanıcı butona basar; Frontend arayüzü günceller ve sunucuya istek gönderir.', en: 'User taps an action; Frontend renders loading state and calls an API.' },
          activeNodeIds: ['ui'],
        },
        {
          label: { tr: '2. Sunucu Doğrulaması', en: '2. Server Validation' },
          description: { tr: 'Backend kimlik ve yetkiyi kontrol eder, iş kurallarını işletir.', en: 'Backend authenticates the request and runs trusted business logic.' },
          activeNodeIds: ['api'],
          activeEdgeIds: ['rw1'],
        },
        {
          label: { tr: '3. Kalıcı Veri', en: '3. Persist Data' },
          description: { tr: 'Veritabanına yazılır ve Frontend’e yeni durum geri gönderilir.', en: 'Result persists to the DB and returns cleanly to update the UI.' },
          activeNodeIds: ['db'],
          activeEdgeIds: ['rw2'],
        },
      ],
    },
  },
  {
    id: 'role-systems-devops',
    parentId: 'eng-roles',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'DevOps, SRE & Platform Mühendisliği',
      en: 'DevOps, SRE & Platform Engineering',
    },
    shortSummary: {
      tr: 'Kodun geliştirici bilgisayarından canlı bulut sunucularına otomatik, güvenli ve kesintisiz taşınmasını sağlayan roller.',
      en: 'Automating cloud infrastructure, deployments, and reliability engineering so product teams ship safely.',
    },
    tags: ['devops', 'sre', 'platform', 'terraform', 'kubernetes', 'cloud', 'infra'],
    intuition: {
      explanation: {
        tr: 'Bir yazılımcı harika bir özellik kodladı—peki bu kod kendi kendine yüzlerce bulut sunucusuna nasıl gidecek, trafik 10 katına çıkınca yeni sunucu nasıl açılacak ve bir disk dolarsa gece kim haber alacak? **DevOps ve SRE (Site Reliability Engineering)** mühendisleri bütün bu otomasyon yolunu ve güvenlik ağını kurar.',
        en: 'Once a developer finishes a feature, how does it safely reach 100 cloud servers, scale up when traffic jumps 10x, and page someone before a full disk crashes the site? **DevOps, SRE, and Platform Engineers** automate the entire highway from commit to production.',
      },
      analogy: {
        title: { tr: 'Şehrin Elektrik, Su ve Otoyol Mühendisleri', en: 'City Power Grid & Highway Engineers' },
        story: {
          tr: 'Binalar (uygulama kodu) güzel olabilir ama elektrik şebekesi ve otoyol (DevOps/Platform) çalışmazsa şehir durur. SRE ekibi ayrıca jeneratörlerin arıza durumunda 1 saniyede devreye girmesini garanti eder.',
          en: 'Buildings (apps) look great, yet without roads, water, and backup power grids (Platform/SRE), the whole city stops.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Infrastructure as Code (IaC — Terraform/Pulumi)** ile sunucu ve ağlar tıklayarak değil kodla tanımlanır. **Platform Mühendisliği** geliştiricilere kendi kendine servis açabilecekleri iç portallar (Internal Developer Platform) sunar. **SRE** ise hata bütçesi (Error Budget) ve otomatik iyileştirme (Runbooks/Autoscaling) yönetir.',
        en: '**IaC (Terraform)** defines cloud networks and servers in versioned code instead of manual console clicks. **Platform Engineers** build self-service golden paths, while **SREs** enforce SLOs, capacity headroom, and automated incident recovery.',
      },
      tradeoffs: {
        tr: 'Her şeyi bulutta elle tıklayarak kurmak ilk gün hızlıdır ama ikinci ortamı (Staging) birebir kurmayı imkansızlaştırır; IaC başta çaba ister ama tekrar üretilebilirliği %100 garanti eder.',
        en: 'Clicking cloud consoles works once; Infrastructure-as-Code takes setup upfront yet makes staging/prod clones repeatable and auditable.',
      },
      pitfall: {
        tr: 'Tek bir kişinin bildiği manuel SSH kurulumlarıyla canlı sunucu yönetmek ("Snowflake Server") — o sunucu çöktüğünde yenisini ayağa kaldırmak günler sürebilir.',
        en: 'Hand-configuring "snowflake servers" over SSH—when hardware fails, nobody remembers every package installed over the last two years.',
      },
    },
    examples: [
      {
        name: 'Terraform / OpenTofu',
        category: 'Infrastructure as Code',
        usage: {
          tr: 'AWS, GCP veya Cloudflare altyapısını kod dosyalarıyla tanımlayıp tek komutla kurar ve günceller.',
          en: 'Declares cloud servers, VPCs, and databases as versioned configuration files.',
        },
        alternatives: [
          {
            name: 'Pulumi / Ansible',
            note: {
              tr: 'Pulumi aynı işi TypeScript/Python gibi gerçek dillerle yapmanı sağlar; Ansible ise mevcut sunucuların içine paket kurar.',
              en: 'Pulumi writes infra in TypeScript/Python; Ansible configures packages inside existing Linux machines.',
            },
          },
        ],
      },
      {
        name: 'Kubernetes',
        category: 'Container Orchestration',
        usage: {
          tr: 'Yüzlerce konteyneri birden çok sunucuya dağıtır, çökeni otomatik yeniden başlatır ve yük artınca kopya ekler.',
          en: 'Schedules containers across server fleets with self-healing restarts and autoscaling.',
        },
        alternatives: [
          {
            name: 'Docker Compose / Fly.io / Cloud Run',
            note: {
              tr: 'Küçük ve orta ekipler için Kubernetes karmaşası olmadan konteyner çalıştıran çok daha sade araçlar.',
              en: 'Much simpler container runners for small/mid teams that do not need full Kubernetes clusters.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-roles', 'containers'],
    crossLinks: [
      {
        targetId: 'containers',
        relation: { tr: 'Platform ve DevOps ekipleri uygulamaları konteynerlerle standartlaştırır', en: 'DevOps standardizes runtime packaging via containers' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'DevOps / Platform Mühendisi', en: 'DevOps / Platform Engineer' },
      rightTitle: { tr: 'SRE (Site Güvenilirlik Mühendisi)', en: 'SRE (Site Reliability Engineer)' },
      rows: [
        {
          aspect: { tr: 'Temel Soru', en: 'Core Question' },
          left: { tr: '"Geliştiriciler kodu canlıya nasıl en hızlı ve kolay atar?"', en: '"How do product devs deploy fast with minimal friction?"' },
          right: { tr: '"Sistem yük altında kesintisiz nasıl kalır ve ne kadar güvenilir?"', en: '"How reliable is prod, and what prevents recurring outages?"' },
        },
        {
          aspect: { tr: 'Başlıca Çıktılar', en: 'Key Deliverables' },
          left: { tr: 'CI/CD şablonları, IaC modülleri, iç geliştirici araçları', en: 'CI/CD golden paths, IaC templates, internal platforms' },
          right: { tr: 'SLO panoları, yük testleri, alarm ayarı ve kaos mühendisliği', en: 'SLOs/error budgets, load testing, on-call automation' },
        },
      ],
    },
  },
  {
    id: 'role-data-ai-sec',
    parentId: 'eng-roles',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Veri, AI & Güvenlik Mühendisliği (Data / AI / AppSec)',
      en: 'Data, AI & Security Engineering',
    },
    shortSummary: {
      tr: 'Veriyi temizleyip taşıyan Data Engineer, LLM/ML ürünleri kuran AI Engineer ve açıkları önleyen Güvenlik rolleri.',
      en: 'Data Engineers moving clean pipelines, AI Engineers wiring models into products, and Security Engineers guarding systems.',
    },
    tags: ['data engineer', 'ai engineer', 'mlops', 'security', 'appsec', 'etl', 'dbt', 'airflow'],
    intuition: {
      explanation: {
        tr: 'Yapay zekâ dünyasında herkes sadece model eğitmez! Bir şirkette ham tıklama ve ödeme verilerini temizleyip düzenleyen kişi **Data Engineer**, hazır büyük dil modellerini (LLM) ürünün içine güvenli ve hızlı şekilde bağlayan kişi **AI Engineer**, bütün bu veri ve API’lerin sızmamasını sağlayan kişi ise **Güvenlik Mühendisi**dir.',
        en: 'Not everyone trains models from scratch! **Data Engineers** clean and move messy event logs into reliable warehouses; **AI Engineers** build reliable apps, RAG search, and evals atop LLMs; **Security Engineers** find flaws before attackers do.',
      },
      analogy: {
        title: { tr: 'Su Arıtma Tesisi, Şef ve Kalite Kontrol', en: 'Water Plant, Head Chef & Safety Inspector' },
        story: {
          tr: 'Data Engineer çamurlu nehir suyunu (ham loglar) içilebilir temiz suya arıtır; AI Engineer bu temiz suyla akıllı tarifler (RAG/Ajanlar) pişirir; Güvenlik mühendisi ise kilitlerin ve filtrelerin sağlamlığını denetler.',
          en: 'Data Engineering purifies raw river water into clean pipelines; AI Engineering cooks smart products from it; Security verifies every lock and filter holds.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Data Engineering** ETL/ELT boru hatları (Airflow, dbt), veri ambarları (Snowflake, BigQuery, ClickHouse) ve veri kalitesi testleri kurar. **AI Engineering** prompt versiyonlama, otomatik değerlendirme (**Evals**), RAG indeksleme ve gecikme/maliyet optimizasyonu yapar. **AppSec/SecOps** ise tehdit modelleme, statik kod tarama (SAST) ve erişim denetimi (IAM) uygular.',
        en: '**Data Engineering** runs ELT pipelines (dbt, Airflow) into analytical warehouses (BigQuery, ClickHouse). **AI Engineering** focuses on RAG retrieval, structured outputs, automated **Evals**, and cost/latency tuning. **AppSec** runs threat modeling, SAST, and least-privilege IAM.',
      },
      tradeoffs: {
        tr: 'Modelleri kendi sunucunda sıfırdan eğitmek tam kontrol sağlar ama çok pahalı GPU ve veri ister; çoğu ürün için hazır LLM API + sağlam değerlendirme (Evals) + iyi veri boru hattı çok daha yüksek değer üretir.',
        en: 'Training custom models demands huge GPU clusters; most teams get far better ROI from strong data pipelines, RAG, and rigorous Evals atop frontier APIs.',
      },
      pitfall: {
        tr: 'AI özelliği yaparken sadece 3 örnek sohbete bakıp "harika çalışıyor" demek! En az 50-100 gerçekçi senaryodan oluşan bir **Eval seti** yoksa model kalitesinin bozulduğunu fark edemezsin.',
        en: 'Vibe-checking 3 AI prompts and shipping—without a repeatable **Eval suite**, prompt edits silently break edge cases.',
      },
    },
    examples: [
      {
        name: 'dbt & Apache Airflow',
        category: 'Data Pipelines',
        usage: {
          tr: 'Ham uygulama verilerini her gece veya anlık olarak temiz analitik tablolara dönüştürür.',
          en: 'Transforms raw app events into clean, tested analytics datasets on reliable schedules.',
        },
        alternatives: [
          {
            name: 'ClickHouse / BigQuery / Snowflake',
            note: {
              tr: 'Milyarlarca satır analitik veriyi saniyede özetleyen sütun tabanlı (columnar) analitik veritabanları.',
              en: 'Columnar data warehouses built to aggregate billions of analytics rows in seconds.',
            },
          },
        ],
      },
      {
        name: 'Langfuse / Braintrust (AI Evals)',
        category: 'AI Engineering',
        usage: {
          tr: 'LLM uygulamalarının doğruluk puanlarını, token maliyetlerini ve halüsinasyon oranlarını ölçer.',
          en: 'Tracks LLM eval scores, prompt diffs, latency, and token spend in production.',
        },
        alternatives: [
          {
            name: 'Promptfoo / OpenAI Evals',
            note: {
              tr: 'Her kod değişikliğinde yapay zekâ cevaplarını CI içinde otomatik test eden açık kaynak değerlendirme araçları.',
              en: 'Open-source test runners that grade LLM prompt outputs automatically inside CI.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-roles', 'machine-learning'],
    crossLinks: [
      {
        targetId: 'rag-agents',
        relation: { tr: 'AI Mühendisliğinin günlük işinin büyük kısmı RAG ve araç entegrasyonudur', en: 'AI Engineers build and evaluate RAG & agent workflows daily' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'raw', label: { tr: 'Ham Uygulama Verisi', en: 'Raw App Events' } },
        { id: 'de', label: { tr: 'Data Engineer (Temizle)', en: 'Data Engineer (ETL/dbt)' } },
        { id: 'ai', label: { tr: 'AI Engineer (Model & Eval)', en: 'AI Engineer (RAG & Evals)' } },
        { id: 'sec', label: { tr: 'Security (Guardrails & IAM)', en: 'Security (Guardrails)' } },
      ],
      edges: [
        { id: 'da1', from: 'raw', to: 'de' },
        { id: 'da2', from: 'de', to: 'ai' },
        { id: 'da3', from: 'ai', to: 'sec' },
      ],
      steps: [
        {
          label: { tr: '1. Veriyi Güvenilir Yap', en: '1. Curate Clean Data' },
          description: { tr: 'Kirli veriyle akıllı sistem kurulmaz; Data Engineer veriyi temizleyip modeller.', en: 'Garbage in, garbage out—Data Engineers normalize and validate source pipelines.' },
          activeNodeIds: ['raw', 'de'],
          activeEdgeIds: ['da1'],
        },
        {
          label: { tr: '2. Akıl & Değerlendirme', en: '2. Build & Measure AI' },
          description: { tr: 'AI Engineer temiz veriyi RAG ve Eval testleriyle güvenilir ürüne dönüştürür.', en: 'AI Engineers pair curated context with repeatable quality Evals.' },
          activeNodeIds: ['ai'],
          activeEdgeIds: ['da2'],
        },
        {
          label: { tr: '3. Yetki ve Güvenlik Kalkanı', en: '3. Enforce Guardrails' },
          description: { tr: 'Security mühendisi kişisel verilerin sızmamasını ve erişim sınırlarını denetler.', en: 'Security enforces PII redaction, least-privilege IAM, and audit trails.' },
          activeNodeIds: ['sec'],
          activeEdgeIds: ['da3'],
        },
      ],
    },
  },

  // ==================== DEPTH 3: CULTURE SUBTOPICS ====================
  {
    id: 'code-review-pr',
    parentId: 'eng-culture',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Kod İnceleme & Pull Request Kültürü (Code Review)',
      en: 'Code Review & Pull Request Craft',
    },
    shortSummary: {
      tr: 'Yazdığın kodun ana projeye girmeden önce başka bir mühendis tarafından okunup birlikte iyileştirilmesi.',
      en: 'Having teammates read your proposed changes before merging—catching bugs early and spreading team knowledge.',
    },
    tags: ['code review', 'pull request', 'pr', 'mr', 'merge request', 'nit', 'git'],
    intuition: {
      explanation: {
        tr: 'Bir makale yazdığında kendi yazım hatalarını çoğu zaman göremezsin çünkü beynin orada ne demek istediğini zaten bilir. Yazılımda da **Pull Request (PR)**, değişikliğini ana koda eklemeden önce takım arkadaşına "Şuna bir göz atar mısın?" dediğin inceleme durağıdır. Amaç puan kırmak değil, iki çift gözle hatayı erken yakalayıp ekipçe aynı dili konuşmaktır.',
        en: 'Writers rarely spot their own typos because their brain already knows what they meant. In software, a **Pull Request (PR)** asks a teammate for a second pair of eyes before merging into `main`—not to grade you, but to catch blind spots and share context.',
      },
      analogy: {
        title: { tr: 'Gazete Baskıya Gitmeden Editör Okuması', en: 'Editor Proofread Before Printing' },
        story: {
          tr: 'Bir haber gazeteye basılmadan önce editör başlığı ve mantık akışını kontrol eder. Böylece hem yanlış bilgi basılmaz hem de diğer yazarlar o haberden haberdar olur.',
          en: 'An editor checks clarity and facts before going to print—catching mistakes early and keeping the newsroom aligned.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'İyi bir PR küçük (ideal ~150-300 satır), tek amaçlıdır ve "Ne değişti?" kadar **"Neden böyle yapıldı?"** sorusunu yanıtlar. İnceleyen kişi ise "Ben olsam şöyle yazardım" zevk tartışması (`nit:`) ile gerçek hata/güvenlik riskini (`blocking:`) birbirinden ayırmalıdır.',
        en: 'Great PRs are small (<300 lines), focused on one concern, and explain *why* in the description. Good reviewers distinguish tiny style preferences (`nit:`) from real correctness or security blockers, and critique the code—never the author.',
      },
      tradeoffs: {
        tr: 'Her küçük PR için uzun inceleme beklemek teslimatı yavaşlatabilir; ama hiç incelemesiz `main` dalına push’lamak gizli bug’ları ve bilgi adacıklarını artırır.',
        en: 'Waiting days for a trivial PR hurts flow; skipping review altogether spikes hidden regressions and silos.',
      },
      pitfall: {
        tr: '1.500 satırlık dev PR açmak! İnceleyen kişi bunalır, baştan sona okuyamaz ve sadece `"LGTM 👍"` (Looks Good To Me) yazıp kritik bir hatayı onaylar.',
        en: 'Opening a 1,500-line monster PR—reviewers get fatigued and rubber-stamp `"LGTM 👍"` straight over hidden bugs.',
      },
    },
    examples: [
      {
        name: 'GitHub Pull Requests',
        category: 'Code Collaboration',
        usage: {
          tr: 'Satır bazlı yorumlar, otomatik CI test rozetleri ve onay kurallarıyla kod kalitesini korur.',
          en: 'Combines inline diff comments, automated CI status checks, and branch protection rules.',
        },
        alternatives: [
          {
            name: 'GitLab Merge Requests',
            note: {
              tr: 'PR kavramının GitLab dünyasındaki karşılığı; yerleşik CI/CD ve güvenlik tarama raporlarıyla gelir.',
              en: 'GitLab’s equivalent of Pull Requests with integrated pipeline and security widgets.',
            },
          },
          {
            name: 'Graphite / Gerrit (Stacked PRs)',
            note: {
              tr: 'Büyük özellikleri birbirinin üstüne binen minik, hızlı incelenebilir PR yığınlarına bölen gelişmiş akışlar.',
              en: 'Tools built for "stacked diffs" so big features split into tiny, fast-to-review slices.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-culture', 'git-vcs'],
    crossLinks: [
      {
        targetId: 'git-internals',
        relation: { tr: 'Her PR aslında iki Git dalı arasındaki farkın (diff) görselleştirilmiş halidir', en: 'A PR visualizes the diff and commit DAG between two Git branches' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Zayıf PR Alışkanlığı', en: 'Painful PR Habit' },
      rightTitle: { tr: 'Profesyonel PR Pratiği', en: 'Healthy PR Craft' },
      rows: [
        {
          aspect: { tr: 'Boyut & Kapsam', en: 'Size & Scope' },
          left: { tr: '3 farklı özelliği karıştıran 1.500 satır', en: '1,500 lines mixing 3 unrelated features' },
          right: { tr: 'Tek odaklı, testli ~200 satır değişiklik', en: 'Single-purpose ~200 lines with tests' },
        },
        {
          aspect: { tr: 'Açıklama', en: 'Context' },
          left: { tr: 'Boş başlık: "güncellemeler"', en: 'Empty body: "fix stuff"' },
          right: { tr: 'Neden değişti, nasıl test edildi + ekran görüntüsü', en: 'Why it changed, how verified + screenshot' },
        },
        {
          aspect: { tr: 'Yorum Tonu', en: 'Review Tone' },
          left: { tr: '"Bu kod çok kötü, neden böyle yazdın?"', en: '"This is awful, why did you do this?"' },
          right: { tr: '"Yarış koşulu olmaması için şurada transaction kullansak mı?"', en: '"Could we wrap this in a transaction to avoid races?"' },
        },
      ],
    },
    keyTakeaways: [
      { tr: '10 satırlık PR’da 10 hata bulunur; 1.000 satırlık PR’a herkes `"LGTM"` deyip geçer.', en: '10-line PRs get 10 thoughtful comments; 1,000-line PRs get rubber-stamped `"LGTM"`.' },
      { tr: 'Kodu eleştir, kişiyi değil — `nit:` ön ekiyle küçük tercihleri ayır.', en: 'Critique code, never people—label minor style notes clearly with `nit:`.' },
    ],
  },
  {
    id: 'design-docs-rfc',
    parentId: 'eng-culture',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Tasarım Belgeleri (Design Docs & RFC / ADR)',
      en: 'Design Docs, RFCs & Architecture Decisions',
    },
    shortSummary: {
      tr: 'Günlerce kod yazmadan önce fikri, alternatifleri ve riskleri 1-2 sayfada yazılı tartışıp ekipçe anlaşmak.',
      en: 'Writing down the problem, options, and tradeoffs in 1–2 pages before writing heavy production code.',
    },
    tags: ['design doc', 'rfc', 'adr', 'dokümantasyon', 'mimari karar', 'iletişim'],
    intuition: {
      explanation: {
        tr: 'Bir hafta boyunca harika bir kod yazdığını düşün—sonra toplantıda bir arkadaşın "Ama müşterilerin yarısı çevrimdışı çalışıyor, bu çözüm orada patlar!" diyor. Tüm emeğin çöpe gider! **Design Doc (Tasarım Belgesi)** veya **RFC (Request for Comments)**, daha tek satır kod yazmadan "Problem bu, şu 2 yolu düşündüm, bunu seçtim çünkü..." diye yazılı fikir almaktır.',
        en: 'Imagine coding for a week only to hear in demo review: "Half our users are offline—this approach won’t work!" A **Design Doc / RFC** prevents wasted weeks by putting the problem, rejected alternatives, and proposed plan on 1–2 pages *before* heavy coding.',
      },
      analogy: {
        title: { tr: 'İnşaattan Önce Mimar Çizimi', en: 'Blueprints Before Pouring Concrete' },
        story: {
          tr: 'Bir binanın kapısının yerini kağıt üzerinde silgiyle değiştirmek 5 saniye sürer; beton döküldükten sonra balyozla duvarı kırmak ise haftalar sürer.',
          en: 'Moving a doorway on a paper blueprint takes an eraser; moving it after concrete cures takes a jackhammer.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Kısa bir RFC 5 bölümden oluşur: 1) Bağlam & Hedefler (ve özellikle **Non-Goals / Kapsam Dışı**), 2) Önerilen Tasarım, 3) **Düşünülen Alternatifler** (neden reddedildi?), 4) Güvenlik/Maliyet/Geri Alma (Rollback) planı. Kalıcı kararlar ise depoda `docs/adr/` içinde **ADR (Architecture Decision Record)** olarak saklanır.',
        en: 'Strong RFCs stay concise: Context & Goals (plus explicit **Non-Goals**), Proposed Design, **Alternatives Considered**, and Failure/Rollback risks. Long-term architectural choices live alongside code as short **ADRs (Architecture Decision Records)**.',
      },
      tradeoffs: {
        tr: 'Her basit renk değişikliği için RFC yazılmaz; yalnızca geri dönüşü pahalı, birden çok ekibi etkileyen veya veri modelini değiştiren kararlarda yazılır.',
        en: 'Skip RFCs for trivial tweaks; reserve them for hard-to-reverse schemas, APIs, or cross-team designs.',
      },
      pitfall: {
        tr: 'Alternatifler bölümünü boş bırakmak veya belgede sadece seçtiğin çözümü övmek! İyi mühendis seçmediği ikamelerin neden uymadığını da dürüstçe yazar ki 1 yıl sonra yeni gelen biri aynı tartışmayı sıfırdan açmasın.',
        en: 'Omitting "Alternatives Considered"—without recording why option B was rejected, future hires waste weeks re-proposing it.',
      },
    },
    examples: [
      {
        name: 'Markdown ADRs in Git',
        category: 'Architecture Docs',
        usage: {
          tr: 'Kod deposunun içinde `adr-004-postgres-over-mongo.md` gibi sürüm kontrollü karar kayıtları tutar.',
          en: 'Stores lightweight decision records inside the repo right beside the code they explain.',
        },
        alternatives: [
          {
            name: 'Google Docs / Notion RFCs',
            note: {
              tr: 'İlk tartışma aşamasında satır içi yorumlaşma ve hızlı ekip geri bildirimi için ideal canlı belgeler.',
              en: 'Collaborative rich-text editors great for active inline discussion before finalizing decisions.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-culture'],
    crossLinks: [
      {
        targetId: 'software-architecture',
        relation: { tr: 'Mimari sınır kararları RFC ve ADR belgeleriyle kalıcı hale gelir', en: 'Architectural boundaries are documented and debated via RFCs/ADRs' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'ctx', label: { tr: 'Problem & Kapsam Dışı', en: 'Context & Non-Goals' } },
        { id: 'alt', label: { tr: 'Alternatifler & Takas', en: 'Alternatives & Tradeoffs' } },
        { id: 'rev', label: { tr: 'Ekip Yorumu (RFC)', en: 'Team Review' } },
        { id: 'adr', label: { tr: 'Kabul & Kodlama', en: 'Sign-Off & Build' } },
      ],
      edges: [
        { id: 'rf1', from: 'ctx', to: 'alt' },
        { id: 'rf2', from: 'alt', to: 'rev' },
        { id: 'rf3', from: 'rev', to: 'adr' },
      ],
      steps: [
        {
          label: { tr: '1. Sınırları Çiz', en: '1. Frame the Scope' },
          description: { tr: 'Neyi çözeceğini ve özellikle neyi ŞİMDİ çözmeyeceğini (Non-Goals) netleştir.', en: 'Clarify what problem you are solving and explicitly list Non-Goals.' },
          activeNodeIds: ['ctx'],
        },
        {
          label: { tr: '2. İkameleri Tart', en: '2. Compare Options' },
          description: { tr: 'En az 2 alternatif çözümü artı/eksileriyle masaya koy ve ekip görüşünü topla.', en: 'Weigh at least two realistic options honestly and invite peer feedback.' },
          activeNodeIds: ['alt', 'rev'],
          activeEdgeIds: ['rf1', 'rf2'],
        },
        {
          label: { tr: '3. Karar & İnşa', en: '3. Commit & Build' },
          description: { tr: 'Anlaşıldıktan sonra karar ADR olarak kaydedilir ve güvenle kodlamaya geçilir.', en: 'Once aligned, log the decision and execute without architectural surprises.' },
          activeNodeIds: ['adr'],
          activeEdgeIds: ['rf3'],
        },
      ],
    },
  },
  {
    id: 'tech-debt',
    parentId: 'eng-culture',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Teknik Borç Yönetimi (Technical Debt)',
      en: 'Managing Technical Debt',
    },
    shortSummary: {
      tr: 'Bugün hızlı çıkmak için alınan kestirme kararların yarın her yeni özelliği yavaşlatan "faiz" maliyetine dönüşmesi.',
      en: 'Taking deliberate shortcuts to ship faster today while paying ongoing maintenance "interest" until paid back.',
    },
    tags: ['tech debt', 'teknik borç', 'refactoring', 'legacy', 'bakım', 'maintainability'],
    intuition: {
      explanation: {
        tr: 'Bir müşteri demo yetiştirmek için bazen "Şimdilik bunu çabuk bağlayalım, sonra temizleriz" dersin. İşte bu tıpkı bankadan kredi çekmek gibidir: sana bugün zaman kazandırır (**Anapara**), ama temizlemezsen bundan sonra o dosyaya eklediğin her özellik daha uzun sürer ve daha sık bozulur (**Faiz**).',
        en: 'Taking a shortcut to hit an urgent launch is like taking a loan: it buys speed today, yet charges **interest**—every future change near that messy file takes twice as long and breaks more often until you pay the principal back via cleanup (refactoring).',
      },
      analogy: {
        title: { tr: 'Mutfak Tezgâhındaki Bulaşıkları Yığmak', en: 'Skipping Dishwashing Between Meals' },
        story: {
          tr: 'Akşam yemeğini hızlı servis etmek için tencereyi yıkamadan kenara itebilirsin (kasıtlı borç). Ama 4 gün hiç yıkamazsan mutfakta yemek pişirecek boş yer bile kalmaz (teknik iflas)!',
          en: 'Leaving dirty pans aside speeds up tonight’s dinner. Skipping cleanup for a week leaves zero counter space to cook tomorrow’s meal!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Teknik borç "kötü mühendislik" demek değildir; **bilinçli** alınan borç stratejik hız aracıdır. Önemli olan borcun yerini işaretlemek, sadece sık değişen sıcak modüllerdeki ("hotspots") borcu ödemek ve hiç değişmeyen eski koda gereksiz refactoring yapmamaktır (**İzcilik Kuralı: Kodu bulduğundan biraz daha temiz bırak**).',
        en: 'Not all debt is bad—*deliberate* debt ships faster when tracked and repaid. Focus refactoring on high-churn **hotspots** (files touched every week) rather than rewriting stable code nobody touches. Follow the Boy Scout Rule: leave code slightly cleaner than you found it.',
      },
      tradeoffs: {
        tr: '"Her şeyi durdurup 6 ay sıfırdan yeniden yazalım (Big Rewrite)" neredeyse her zaman felaketle biter; yerine eski sistemin yanında parça parça yeni modül geçiren **Strangler Fig** deseni kullanılır.',
        en: 'Stopping all features for a 6-month "ground-up rewrite" usually fails; prefer incremental refactoring or the **Strangler Fig** pattern.',
      },
      pitfall: {
        tr: 'Bozuk bir test ortamı veya karmaşık bir modülü ürün yöneticisine teknik jargondan bahsetmeden anlatamamak! Borcu "şu modülde değişiklik 3 gün yerine 10 gün sürüyor" diye iş etkisiyle ifade etmelisin.',
        en: 'Describing tech debt in abstract purity rather than business impact ("this coupling adds 3 extra days to every billing feature").',
      },
    },
    examples: [
      {
        name: 'SonarQube / ESLint / Dependabot',
        category: 'Code Health Automation',
        usage: {
          tr: 'Karmaşık fonksiyonları, kullanılmayan kodları ve eski güvenlik açığı olan paketleri otomatik raporlar.',
          en: 'Automatically flags rising complexity, dead code, and outdated vulnerable dependencies.',
        },
        alternatives: [
          {
            name: 'Renovate / CodeScene',
            note: {
              tr: 'Renovate bağımlılık güncellemelerini otomatiğe bağlar; CodeScene ise Git geçmişinden en sık hata çıkaran "sıcak nokta" dosyaları tespit eder.',
              en: 'Renovate automates dependency PRs; CodeScene analyzes Git churn to spot painful code hotspots.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-culture', 'software-architecture'],
    crossLinks: [
      {
        targetId: 'software-architecture',
        relation: { tr: 'Temiz modüler sınırlar teknik borcun bütün sisteme yayılmasını önler', en: 'Clean module boundaries keep technical debt localized' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Stratejik / Sağlıklı Borç Yönetimi', en: 'Healthy Debt Strategy' },
      rightTitle: { tr: 'Kontrolsüz Borç / Büyük Yeniden Yazım', en: 'Uncontrolled Debt / Big Rewrite' },
      rows: [
        {
          aspect: { tr: 'Nasıl Oluşur?', en: 'Origin' },
          left: { tr: 'Testi/kapsamı bilerek sadeleştirip takip kartı açmak', en: 'Conscious shortcut + logged cleanup ticket' },
          right: { tr: 'Testsiz kopyala-yapıştır ve "sonra bakarız" ihmali', en: 'Rushed copy-paste with zero tests or tracking' },
        },
        {
          aspect: { tr: 'Nasıl Ödenir?', en: 'Payback' },
          left: { tr: 'Sık değişen dosyalarda küçük, sürekli iyileştirmeler (Strangler Fig)', en: 'Continuous incremental cleanup on busy files' },
          right: { tr: 'Aylarca ürün geliştirmeyi durdurup sıfırdan yazmaya kalkışmak', en: 'Halting features for a risky "rewrite from scratch"' },
        },
      ],
    },
  },
  {
    id: 'incident-postmortem',
    parentId: 'eng-culture',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Kesinti Müdahalesi & Blameless Postmortem',
      en: 'Incident Response & Blameless Postmortem',
    },
    shortSummary: {
      tr: 'Canlı sistem çöktüğünde paniklemeden ilk müdahaleyi yapmak ve sonrasında "kim suçlu?" yerine "sistem neden izin verdi?" analizi yazmak.',
      en: 'Staying calm during live outages—stopping the bleeding fast, then learning systemically without blaming individuals.',
    },
    tags: ['incident', 'outage', 'postmortem', 'on-call', 'blameless', 'rollback', 'kesinti'],
    intuition: {
      explanation: {
        tr: 'Her büyük sistem — Google, AWS, bankalar dahil — bir gün çöker! Önemli olan çökme anında **panik yapmamaktır**: 1) Önce kanamayı durdur (ör. son güncellemeyi geri al / **Rollback**), kök sebebi daha sonra araştırırsın! 2) Sistem düzelince ekipçe oturup **Blameless Postmortem** (suçsuz otopsi) yazılır: insan hata yapabilir, ama sistemimiz bu hatayı yakalayacak emniyet kemerine sahip miydi?',
        en: 'Every major system fails eventually. During an outage, **Rule #1 is mitigate first, investigate later** (roll back the recent deploy immediately; diagnose afterward). Afterward, write a **Blameless Postmortem**: humans inevitably make mistakes, so ask why the system lacked a guardrail to catch it.',
      },
      analogy: {
        title: { tr: 'Havacılık Kara Kutu İncelemesi', en: 'Aviation Safety Board Review' },
        story: {
          tr: 'Uçaklarda bir arıza yaşandığında amaç pilotu hapse atmak değil, kara kutuyu açıp dünyanın tüm uçakları için kokpit uyarısını ve kontrol listesini iyileştirmektir. Yazılımda da havacılık güvenliğini örnek alırız.',
          en: 'Aviation safety reviews don’t just fire pilots—they inspect the black box and upgrade cockpit checklists so every future flight is safer.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Müdahale rolleri ayrılır: **Incident Commander (IC)** trafiği ve iletişimi yönetir (kod yazmaz!), ekip arkadaşları logları ve Rollback’i yürütür. Postmortem belgesi: Zaman Çizelgesi (Timeline), Etki, Kök Neden (5 Whys), **İyi Gidenler / Şanslı Olduklarımız** ve atanmış **Aksiyon Maddeleri** (Action Items) içerir.',
        en: 'Clear roles prevent chaos: an **Incident Commander** coordinates communication and timelines while responders execute rollback/fixes. Postmortems document timeline, user impact, **5 Whys**, and concrete **preventive action items**.',
      },
      tradeoffs: {
        tr: 'Kesinti anında "sebebini tam bulayım da öyle düzelteyim" diye uğraşmak müşterinin saatlerce kapalı kalmasına yol açar; önce Rollback/Failover ile sistemi açmak her zaman kazanır.',
        en: 'Hunting root cause while users see 500 errors wastes precious minutes; rolling back first restores service in seconds.',
      },
      pitfall: {
        tr: 'Postmortem aksiyon maddesi olarak "Bir daha daha dikkatli olalım" yazmak! "Dikkatli olmak" bir mühendislik çözümü değildir — çözüm otomatik test, onay uyarısı veya hız limiti eklemektir.',
        en: 'Writing "Be more careful next time" as an action item—human vigilance isn’t a safeguard; automated checks and safeguards are.',
      },
    },
    examples: [
      {
        name: 'PagerDuty / Opsgenie / Incident.io',
        category: 'On-Call & Incident Mgmt',
        usage: {
          tr: 'Kritik alarm çaldığında nöbetçi mühendise telefon/SMS çağrısı atar ve müdahale kanalını açar.',
          en: 'Routes critical production alerts to on-call responders and coordinates incident timelines.',
        },
        alternatives: [
          {
            name: 'Grafana OnCall / Better Stack',
            note: {
              tr: 'Açık kaynak veya daha sade bütçeli ekipler için nöbet rotasyonu, kesinti sayfası (Status Page) ve alarm yönetimi sunan alternatifler.',
              en: 'Lean or open-source alternatives bundling on-call schedules with public status pages.',
            },
          },
        ],
      },
    ],
    prerequisites: ['eng-culture', 'cicd-deployment'],
    crossLinks: [
      {
        targetId: 'cicd-deployment',
        relation: { tr: 'Hızlı Rollback mekanizması kesinti süresini (MTTR) dakikalardan saniyelere indirir', en: 'Fast CI/CD rollback drops Mean Time To Recovery (MTTR) to seconds' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'alert', label: { tr: '1. Alarm & Tespit (MTTD)', en: '1. Alert Fired (MTTD)' } },
        { id: 'mit', label: { tr: '2. Kanamayı Durdur (Rollback)', en: '2. Mitigate First (Rollback)' } },
        { id: 'root', label: { tr: '3. Kök Nedeni Bul', en: '3. Find Root Cause' } },
        { id: 'pm', label: { tr: '4. Suçsuz Postmortem + Kalkan', en: '4. Blameless Postmortem' } },
      ],
      edges: [
        { id: 'in1', from: 'alert', to: 'mit' },
        { id: 'in2', from: 'mit', to: 'root' },
        { id: 'in3', from: 'root', to: 'pm' },
      ],
      steps: [
        {
          label: { tr: '1. Hızlı Tespit', en: '1. Detect Fast' },
          description: { tr: 'Kullanıcı tweet atmadan önce kendi izleme alarmların sorunu yakalar.', en: 'Monitoring alerts page on-call before customers report it.' },
          activeNodeIds: ['alert'],
        },
        {
          label: { tr: '2. Önce Kullanıcıyı Kurtar', en: '2. Restore Service First' },
          description: { tr: 'Son değişikliği geri al (Rollback) veya yedek sunucuya geç; sebebini sonra incelersin!', en: 'Roll back or shift traffic away immediately—never debug while users bleed.' },
          activeNodeIds: ['mit'],
          activeEdgeIds: ['in1'],
        },
        {
          label: { tr: '3. Sistemik İyileştirme', en: '3. Harden the System' },
          description: { tr: 'Suçlu aramadan 5-Whys ile emniyet kemeri (yeni test, limit, alarm) ekle.', en: 'Run a blameless review and build automated guardrails against repeat outages.' },
          activeNodeIds: ['root', 'pm'],
          activeEdgeIds: ['in2', 'in3'],
        },
      ],
    },
  },

  // ==================== DEPTH 3: DEV TOOLING SUBTOPICS ====================
  {
    id: 'terminal-cli',
    parentId: 'dev-tooling',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Komut Satırı, Kabuk & Otomasyon (Terminal & CLI)',
      en: 'Terminal, Shell & CLI Mastery',
    },
    shortSummary: {
      tr: 'Fareyle tıklamadan dosya arama, metin filtreleme, uzak sunuculara bağlanma (SSH) ve küçük komutları boru hattında birleştirme.',
      en: 'Combining composable command-line tools, pipes, and SSH to inspect files and servers 10x faster than clicking.',
    },
    tags: ['terminal', 'cli', 'bash', 'zsh', 'powershell', 'ssh', 'grep', 'ripgrep', 'pipe'],
    intuition: {
      explanation: {
        tr: 'Bir klasörde 10.000 log dosyası içinde `"ERROR"` kelimesini ararken dosyaları tek tek açamazsın! **Terminal (Komut Satırı)**, bilgisayara doğrudan metinle emir verdiğin süper hızlı kokpittir. Üstelik **Pipe (`|`)** işaretiyle bir komutun çıktısını başka bir komuta Lego parçası gibi bağlayabilirsin.',
        en: 'You can’t double-click through 10,000 log files to find `"ERROR"`. The **Terminal (CLI)** lets you command your OS directly—and the **Pipe (`|`)** snaps small focused tools together like Lego blocks so one command’s output feeds the next.',
      },
      analogy: {
        title: { tr: 'Lego Parçalarından Fabrika Bandı Kurmak', en: 'Snapping Lego Tools into a Conveyor Belt' },
        story: {
          tr: 'Bir komut logları okur (`cat`), boru (`|`) ile sonraki komuta verir, o sadece hataları süzer (`rg ERROR`), boruyla sonrakine verir ve kaç kez tekrarlandığını sayar (`sort | uniq -c`). 3 saniyede iş biter!',
          en: 'Tool A reads logs (`cat`), pipes (`|`) into Tool B filtering errors (`rg ERROR`), which pipes into Tool C counting duplicates (`sort | uniq -c`)—done in 3 seconds!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Unix felsefesi **"Tek bir işi mükemmel yap ve standart metin akışı (`stdin`/`stdout`) ile konuş"** der. Çıkış kodları (`0` başarı, `!= 0` hata) CI/CD ve otomasyon betiklerinin temelidir. Uzak bulut makinelerine ise şifreli **SSH** tüneliyle bağlanılır.',
        en: 'The Unix philosophy chains small single-purpose programs over `stdin`/`stdout`/`stderr` streams. Exit codes (`0` = ok, non-zero = fail) drive automation scripts, while **SSH** provides encrypted remote server control.',
      },
      tradeoffs: {
        tr: 'Kabuk betikleri (Bash/PowerShell) hızlı otomasyon için harikadır ama 100 satırı geçip karmaşık veri yapıları gerektirdiğinde Python veya Go’ya geçmek çok daha bakımı kolaydır.',
        en: 'Shell scripts shine under ~100 lines; once complex logic or JSON parsing grows, switch to Python or Go.',
      },
      pitfall: {
        tr: 'İnternetten gördüğün `rm -rf` veya `curl ... | bash` gibi komutları ne yaptığını anlamadan yapıştırmak! Özellikle değişken boş geldiğinde `rm -rf /$VAR` tüm sistemi silebilir.',
        en: 'Running unverified commands with `rm -rf` or unquoted variables can wipe local files or compromise credentials.',
      },
    },
    examples: [
      {
        name: 'Bash / Zsh / PowerShell',
        category: 'Command Shells',
        usage: {
          tr: 'Geliştiricilerin günlük olarak kod derlediği, ortam değişkeni yönettiği ve sunucuları kontrol ettiği kabuk dilleri.',
          en: 'Everyday command interpreters powering developer workflows, scripts, and CI steps.',
        },
        alternatives: [
          {
            name: 'Fish / Nushell',
            note: {
              tr: 'Fish kutudan çıktığı gibi renkli otomatik tamamlama sunar; Nushell ise metin yerine yapılandırılmış tablolarla boru hattı kurar.',
              en: 'Fish gives instant smart autocomplete out of the box; Nushell passes structured tables across pipes.',
            },
          },
        ],
      },
      {
        name: 'ripgrep (`rg`) & `jq`',
        category: 'Modern CLI Utilities',
        usage: {
          tr: '`rg` milyonlarca kod satırını milisaniyede arar; `jq` dev JSON API yanıtlarını terminalde süzer.',
          en: '`rg` searches huge codebases in milliseconds; `jq` filters & reshapes JSON payloads cleanly.',
        },
        alternatives: [
          {
            name: 'grep / fzf / fd',
            note: {
              tr: 'Klasik POSIX `grep` her sunucuda hazırdır; `fzf` ise terminalde anında bulanık (fuzzy) arama menüsü açar.',
              en: '`grep` is ubiquitous on every Linux box; `fzf` adds interactive fuzzy filtering to any command.',
            },
          },
        ],
      },
    ],
    prerequisites: ['dev-tooling', 'kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'process-thread',
        relation: { tr: 'Terminaldeki her pipe `|` aslında paralel çalışan iki OS süreci arasında bellek tamponu kurar', en: 'Every shell pipe connects stdout/stdin of concurrent OS processes' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'src', label: { tr: 'app.log (100 MB)', en: 'app.log (100 MB)' } },
        { id: 'rg', label: { tr: 'rg "500 Error"', en: 'rg "500 Error"' } },
        { id: 'cut', label: { tr: 'Yolları Ayır (`awk`)', en: 'Extract Path (`awk`)' } },
        { id: 'top', label: { tr: 'En Sık Hata (`sort | uniq -c`)', en: 'Top Offenders (`uniq -c`)' } },
      ],
      edges: [
        { id: 'cl1', from: 'src', to: 'rg', label: { tr: 'oku', en: 'stream' } },
        { id: 'cl2', from: 'rg', to: 'cut', label: { tr: '| pipe', en: '| pipe' } },
        { id: 'cl3', from: 'cut', to: 'top', label: { tr: '| pipe', en: '| pipe' } },
      ],
      steps: [
        {
          label: { tr: '1. Süz (Filter)', en: '1. Filter Fast' },
          description: { tr: 'Devasa log dosyasından sadece `500 Error` satırları ayıklanır.', en: '`rg` filters only the lines containing `500 Error` in milliseconds.' },
          activeNodeIds: ['src', 'rg'],
          activeEdgeIds: ['cl1'],
        },
        {
          label: { tr: '2. Biçimlendir', en: '2. Extract Field' },
          description: { tr: 'Boru hattıyla gelen satırlardan yalnızca URL yolu çekilir.', en: 'Pipe extracts just the failing endpoint URL column.' },
          activeNodeIds: ['cut'],
          activeEdgeIds: ['cl2'],
        },
        {
          label: { tr: '3. Sırala & Say', en: '3. Rank Counts' },
          description: { tr: 'En çok hata veren endpoint tek bakışta ortaya çıkar.', en: '`sort | uniq -c` reveals which endpoint broke most frequently.' },
          activeNodeIds: ['top'],
          activeEdgeIds: ['cl3'],
        },
      ],
    },
    keyTakeaways: [
      { tr: 'Pipe (`|`) ile küçük araçları birleştirerek GUI programlardan çok daha hızlı analiz yapabilirsin.', en: 'Chaining focused CLI utilities with `|` solves ad-hoc data & log tasks in seconds.' },
      { tr: 'Çıkış kodu (`exit 0` vs `exit 1`) otomasyon boru hatlarına başarı/hata sinyali verir.', en: 'Exit codes (`0` vs non-zero) tell scripts and CI pipelines whether a step succeeded.' },
    ],
    codeSnippet: {
      language: 'bash',
      title: { tr: '3 Komutla En Çok Hata Veren Endpoint’i Bul', en: 'Find Top Failing Endpoints in 1 Pipeline' },
      code: `rg "HTTP 500" access.log | awk '{print $7}' | sort | uniq -c | sort -nr | head -5`,
    },
  },
  {
    id: 'cicd-deployment',
    parentId: 'dev-tooling',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'CI/CD & Güvenli Yayın Stratejileri (Canary & Blue-Green)',
      en: 'CI/CD Pipelines & Safe Deployments',
    },
    shortSummary: {
      tr: 'Kodu tek tıkla test edip canlıya alma otomasyonu ve yeni sürümde gizli hata varsa sadece %5 kullanıcıyı etkileyip 1 saniyede geri dönme.',
      en: 'Automating tests on every push (CI) and rolling out releases safely (Blue-Green / Canary) with instant rollback.',
    },
    tags: ['ci/cd', 'github actions', 'deploy', 'canary', 'blue-green', 'rollback', 'pipeline'],
    intuition: {
      explanation: {
        tr: '**CI (Continuous Integration):** Kodunu GitHub’a gönderdiğin an bir robot uyanıp tüm testleri çalıştırır—böylece bozuk kod ekibe karışmaz. **CD (Continuous Delivery/Deployment):** Testler geçerse kodu sunuculara yükler. Ama ya tüm testlerden kaçan gizli bir hata varsa? Yeni sürümü (**v2**) bütün dünyaya aynı anda basmak yerine önce sadece **%5 kullanıcıya (Canary)** açar, grafikler temizse %100’e çıkarırsın!',
        en: '**CI** wakes a robot on every push to build and run tests automatically so broken code never sneaks into `main`. **CD** ships passing code to servers. Instead of blasting a risky **v2** update to 100% of users at once, **Canary Deployment** routes just **5%** first—watching error rates before expanding.',
      },
      analogy: {
        title: { tr: 'Maden Kanaryası & Yedek Şerit', en: 'Canary in a Coal Mine & Parallel Bridge' },
        story: {
          tr: 'Eski madenciler zehirli gazı fark etmek için kafeste küçük bir kanarya taşırdı (**Canary Release**: tüm madenciler yerine %5’lik küçük alanda risk testi). **Blue-Green** ise eski köprü açıkken yanına yeni köprü inşa edip tek şalterle trafiği aktarmak gibidir—sorun çıkarsa 1 saniyede eski köprüye dönersin!',
          en: 'Miners sent a canary in first to spot bad air early (**Canary**: expose 5% before 100%). **Blue-Green** builds a whole second bridge beside the first—flip traffic in 1 second, and flip back just as fast if needed!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir CI hattı `lint -> typecheck -> unit/integration test -> build artifact -> security scan` aşamalarını koşturur. CD aşamasında **Rolling Update** sunucuları sırayla yeniler, **Blue-Green** iki özdeş ortam arasında DNS/Load Balancer yönlendirir, **Canary** ise ağırlıklı trafik bölme (`95% v1 / 5% v2`) + otomatik hata eşiğiyle Rollback tetikler.',
        en: 'CI pipelines run `lint -> typecheck -> tests -> container build`. CD deploys via **Rolling Updates**, **Blue-Green** router flips between two full fleets, or **Canary** weighted traffic splits (`95% v1 / 5% v2`) with automated rollback on error spikes.',
      },
      tradeoffs: {
        tr: 'Blue-Green en hızlı geri dönüşü verir ama geçici olarak 2 kat sunucu parası ödetir. Canary donanım tasarrufu sağlar ama veritabanı şema değişikliklerinde (`v1` ve `v2` aynı anda aynı tabloya yazarken!) geriye uyumlu **Expand-and-Contract** migrasyonları gerektirir.',
        en: 'Blue-Green gives instant switchback at 2x temporary infra cost. Canary saves hardware, yet requires backward-compatible DB migrations because `v1` and `v2` share the database simultaneously.',
      },
      pitfall: {
        tr: 'Veritabanından eski bir sütunu (`DROP COLUMN`) uygulama `v1` hâlâ çalışırken silmek! Eski sürüm o sütunu istediği anda canlı ortam çöker; önce yeni kodu yayınlayıp sütunu sonra silmelisin.',
        en: 'Running a destructive DB `DROP COLUMN` before the old app `v1` finishes draining breaks live requests mid-deploy.',
      },
    },
    examples: [
      {
        name: 'GitHub Actions',
        category: 'CI/CD Platform',
        usage: {
          tr: 'Her Pull Request ve push işleminde otomatik test, derleme ve bulut yayınlama iş akışlarını çalıştırır.',
          en: 'Runs declarative YAML build, test, and deployment workflows directly on GitHub events.',
        },
        alternatives: [
          {
            name: 'GitLab CI / CircleCI',
            note: {
              tr: 'GitLab CI aynı depo içinde çok güçlü paralel runner ağı sunar; CircleCI ise hız ve önbellekleme optimizasyonuyla bilinir.',
              en: 'GitLab CI integrates deeply inside GitLab repos; CircleCI specializes in fast cached pipeline runners.',
            },
          },
          {
            name: 'ArgoCD (GitOps)',
            note: {
              tr: 'Kubernetes kümeleri için Git deposundaki duruma bakıp canlıyı sürekli senkron tutan (GitOps) dağıtım aracı.',
              en: 'Declarative GitOps controller syncing Kubernetes clusters to match Git state continuously.',
            },
          },
        ],
      },
    ],
    prerequisites: ['dev-tooling', 'git-vcs'],
    crossLinks: [
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Canary ve Blue-Green geçişlerinde trafiği bölen parça Load Balancer’dır', en: 'Load Balancers split weighted Canary and Blue-Green traffic' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'canary-deploy',
    },
    keyTakeaways: [
      { tr: 'Testi geçmeyen kod `main` dalına hiç girememelidir (CI kapısı).', en: 'Broken tests should block merging into `main` automatically.' },
      { tr: 'Canary ile hata etki alanını (%5) sınırla ve tek tıkla geri alma (Rollback) yolunu hep sıcak tut.', en: 'Cap blast radius via Canary rollouts and always preserve instant rollback.' },
    ],
    codeSnippet: {
      language: 'yaml',
      title: { tr: 'Örnek GitHub Actions CI İş Akışı', en: 'Minimal GitHub Actions CI Workflow' },
      code: `on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test && npm run build`,
    },
  },
  {
    id: 'observability-pillars',
    parentId: 'dev-tooling',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Gözlemlenebilirlik: Logs, Metrics & Traces (Observability)',
      en: 'Observability: Logs, Metrics & Traces',
    },
    shortSummary: {
      tr: 'Sadece "sunucu açık mı?" değil, "şu an sistemin içinde tam olarak ne oluyor ve neden yavaşladı?" sorularına röntgen çekme.',
      en: 'Understanding why a live system is slow or failing by combining structured Logs, Metrics, and Distributed Traces.',
    },
    tags: ['observability', 'monitoring', 'logs', 'metrics', 'traces', 'prometheus', 'grafana', 'datadog'],
    intuition: {
      explanation: {
        tr: 'Bir araba sürerken gösterge panelindeki hız ve hararet ibreleri **Metrics (Metrikler)** gibidir: "Sorun var, motor ısınıyor!" der. **Logs (Kayıtlar)** ise kaputu açınca gördüğün ayrıntılı arıza mesajıdır ("3. silindirde ateşleme yok"). Bir istek 5 farklı servisten geçiyorsa **Traces (İzler)** hangi serviste 2 saniye beklendiğini gösteren GPS rotasıdır!',
        en: 'On a car dashboard, gauges are **Metrics** ("Engine temp is high!"). A **Log** is the detailed error event ("Cylinder 3 misfired at 14:02"). When one user click travels across 5 microservices, a **Trace** is the timeline showing which exact hop took 2 seconds.',
      },
      analogy: {
        title: { tr: 'Doktorun 3 Tahlili: Ateş Ölçer, Günlük ve MR', en: 'Thermometer, Medical Chart & X-Ray' },
        story: {
          tr: 'Ateş ölçer (**Metric**) hastanın ateşinin 39°C olduğunu anında gösterir; günlük (**Log**) saat kaçta ne yediğini söyler; röntgen/MR (**Trace**) ise vücudun tam neresinde tıkanıklık olduğunu gösterir.',
          en: 'A thermometer (**Metric**) catches the fever instantly; notes (**Logs**) tell the history; an X-Ray (**Trace**) pinpoints the exact blocked vessel.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Üç sütun birlikte çalışır: 1) **Metrics** (Prometheus / Zaman serisi sayaçları, `p95` ve `p99` gecikme yüzdelikleri — **asla sadece ortalamaya bakma!**), 2) **Structured Logs** (JSON formatında `trace_id`, `user_id` ile aranabilir kayıtlar), 3) **Distributed Traces** (istek başından sonuna span süreleri).',
        en: 'Three pillars work together: 1) **Metrics** (time-series counters and `p95`/`p99` tail-latency percentiles—never trust averages alone!), 2) **Structured JSON Logs** tagged with `trace_id`, and 3) **Distributed Traces** timing every RPC and SQL hop.',
      },
      tradeoffs: {
        tr: 'Her tekil isteğin dev log ve trace’ini %100 kaydetmek bulut faturasını patlatır; yüksek trafikte metrikler %100 toplanırken trace’lerde akıllı örnekleme (**Sampling — hatalı ve yavaş isteklerin %100’ü, normalin %1’i**) yapılır.',
        en: 'Saving 100% of logs/traces at huge scale explodes cloud bills; keep 100% of metrics and use tail-based **sampling** (keep 100% of slow/error traces, 1% of normal ones).',
      },
      pitfall: {
        tr: 'Ortalama yanıt süresine (`avg = 40ms`) bakıp sistem hızlı sanmak! 99 kişi 10ms alıp 1 kişi 3 saniye bekliyorsa ortalama güzel görünür ama her 100 işlemden biri sürünüyordur; bu yüzden **`p95` / `p99`** ölçülür.',
        en: 'Relying on average latency—if 99 users get 10 ms and 1 user stalls for 3 seconds, averages lie while `p99` exposes the pain.',
      },
    },
    examples: [
      {
        name: 'Prometheus + Grafana (+ Loki / Tempo)',
        category: 'Open-Source Telemetry',
        usage: {
          tr: 'Açık kaynak dünyanın standart gözlemlenebilirlik üçlüsü: metrik toplama, log arama ve canlı panolar.',
          en: 'Leading open-source observability stack uniting metrics, log queries, traces, and dashboards.',
        },
        alternatives: [
          {
            name: 'Datadog / New Relic',
            note: {
              tr: 'Kurulum gerektirmeyen, tek platformda her şeyi sunan popüler ticari SaaS çözümleri — yüksek hacimde maliyet takibi ister.',
              en: 'Turnkey commercial SaaS platforms unifying logs, APM traces, and dashboards with zero self-hosting.',
            },
          },
          {
            name: 'Sentry',
            note: {
              tr: 'Özellikle Frontend ve Backend kodlarındaki anlık uygulama çökmelerini (stack trace + kullanıcı adımları) yakalamakta uzman araç.',
              en: 'Error-tracking specialist capturing exact stack traces, breadcrumbs, and source maps on crashes.',
            },
          },
        ],
      },
    ],
    prerequisites: ['dev-tooling', 'http-https'],
    crossLinks: [
      {
        targetId: 'ebpf-observability',
        relation: { tr: 'Uygulamaya kod eklemeden çekirdek seviyesinde metrik almak için eBPF kullanılır', en: 'eBPF gathers low-overhead kernel telemetry underneath apps' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Metrics & Logs (Ne & Neden)', en: 'Metrics & Logs (What & Why)' },
      rightTitle: { tr: 'Traces & Percentiles (Nerede & Kime)', en: 'Traces & Percentiles (Where & Tail)' },
      rows: [
        {
          aspect: { tr: 'Veri Tipi', en: 'Signal Shape' },
          left: { tr: 'Metrics: ucuz sayılar (`http_500_count`) | Logs: JSON olay metni', en: 'Metrics: lightweight numbers | Logs: rich event payloads' },
          right: { tr: 'Trace: tek isteğin API -> Cache -> DB zaman ağacı', en: 'Trace: waterfall of spans across services & DB queries' },
        },
        {
          aspect: { tr: 'Cevapladığı Soru', en: 'Question Answered' },
          left: { tr: '"Şu an hata oranı arttı mı ve tam hata mesajı ne?"', en: '"Did error rate spike right now, and what threw?"' },
          right: { tr: '"İsteğin 800 ms’lik gecikmesi Redis’te mi yoksa SQL JOIN’de mi harcandı?"', en: '"Did 800 ms go into Redis, DNS, or a specific SQL query?"' },
        },
      ],
    },
    keyTakeaways: [
      { tr: 'Metrik haber verir, Log detayı söyler, Trace gecikmenin hangi durakta kaldığını gösterir.', en: 'Metrics alert you, Logs explain what broke, Traces show which hop stalled.' },
      { tr: 'Asla `ortalama` gecikmeye kanma; gerçek kullanıcı acısını **`p95` ve `p99`** gösterir.', en: 'Track `p95` and `p99` tail latency—averages hide slow outliers.' },
    ],
    codeSnippet: {
      language: 'json',
      title: { tr: 'İzlenebilir Yapısal Log (Structured JSON Log)', en: 'Searchable Structured JSON Log' },
      code: `{ "ts": "2026-11-27T18:10:02Z", "level": "error", "trace_id": "9f3a1c",
  "route": "POST /checkout", "status": 504, "db_ms": 2001 }`,
    },
  },
  {
    id: 'debugging-profiling',
    parentId: 'dev-tooling',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Sistematik Hata Ayıklama & Performans Analizi (Debugging & Profiling)',
      en: 'Systematic Debugging & Profiling',
    },
    shortSummary: {
      tr: 'Tahmin yürütüp rastgele satır silmek yerine bilimsel hipotez kurarak bug bulma ve Flamegraph ile CPU/bellek kaçağını görme.',
      en: 'Replacing guess-and-check edits with scientific reproduction, step debuggers, `git bisect`, and CPU Flamegraphs.',
    },
    tags: ['debugging', 'profiler', 'flamegraph', 'memory leak', 'git bisect', 'debugger', 'breakpoint'],
    intuition: {
      explanation: {
        tr: 'Acemi geliştirici hata görünce 10 satırı aynı anda değiştirip "bakalım düzeldi mi?" diye dener—böylece 2 yeni hata üretir! Usta mühendis ise bir dedektif gibi çalışır: önce hatayı **tekrarlanabilir (reproduce)** yapar, sonra `Breakpoint` ile kodu dondurup değişkenlerin içini canlı izler. Uygulama yavaşsa tahmin etmez, **Profiler** çalıştırıp CPU’nun hangi fonksiyonda tıkandığını **Flamegraph (Alev Grafiği)** ile görür!',
        en: 'Guess-and-check edits invent two new bugs while chasing one. Skilled engineers work like scientists: **reproduce** reliably first, pause execution with a **Step Debugger**, bisect regressions in `O(log n)` via `git bisect`, and run a **Profiler**—measuring where CPU or RAM actually goes instead of guessing.',
      },
      analogy: {
        title: { tr: 'Trafik Sıkışıklığına Helikopterden Bakmak', en: 'Helicopter View Over a Traffic Jam' },
        story: {
          tr: 'Arabada oturup "herhalde şuradaki kavşak tıkalı" diye tahmin etmek yerine **Flamegraph** ile tepeden bakarsın: tüm şeritlerin %85’inin tek bir bozuk gişede (ör. gereksiz JSON parse döngüsü) biriktiğini 5 saniyede görürsün!',
          en: 'Instead of guessing which street jammed the city, a **Flamegraph** gives a helicopter view: 85% of time is spent inside one tiny function!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bilimsel hata ayıklama döngüsü: **Reproduce -> Isolate (Binary Search / `git bisect`) -> Inspect (Step Debugger / Network Tab) -> Fix & Add Regression Test**. Performans sorunlarında ise asla erken optimizasyon yapma; **CPU Flamegraph** (en geniş yatay blok = en çok zaman yiyen fonksiyon) ve **Heap Snapshot** (bellek sızıntısı) kullan.',
        en: 'Scientific loop: **Reproduce deterministically -> Bisect (`git bisect`) -> Inspect live state (Breakpoints / DevTools) -> Fix + Regression Test**. For latency/OOM issues, capture **CPU Flamegraphs** (wide bars = hot code) and **Heap Snapshots** (retained objects).',
      },
      tradeoffs: {
        tr: 'Çok düşük ek yüklü örneklemeli (Sampling) profiler’lar canlı sunucularda bile (%1 CPU yüküyle) çalıştırılabilirken, her satırı sayan instrumentation profiler’lar sadece test ortamında açılır.',
        en: 'Sampling profilers run safely in production (~1% overhead); line-by-line instrumentation profilers belong in local/staging runs.',
      },
      pitfall: {
        tr: 'Sorunun nerede olduğunu ölçmeden "şurayı C++ yapalım" veya "şunu önbelleğe alalım" diye erken optimizasyona girişmek! Çoğu zaman yavaşlığın %90’ı hiç tahmin etmediğin tek bir yerde çıkar.',
        en: 'Optimizing cold code by gut instinct—90% of CPU or memory time is almost always hiding somewhere surprising.',
      },
    },
    examples: [
      {
        name: 'Chrome DevTools (Performance & Memory)',
        category: 'Browser & Node Profiler',
        usage: {
          tr: 'Frontend ve Node.js uygulamalarında Flamegraph çizer, ağ şelalesini (waterfall) ve bellek sızıntılarını gösterir.',
          en: 'Captures Flamegraphs, network waterfalls, and heap allocation snapshots for web & Node apps.',
        },
        alternatives: [
          {
            name: 'py-spy / Go `pprof` / Linux `perf`',
            note: {
              tr: 'Python, Go ve C/Rust sunucularını durdurmadan canlı ortamda anlık CPU ve bellek haritası çıkaran sistem araçları.',
              en: 'Zero-downtime sampling profilers built for Python (`py-spy`), Go (`pprof`), and native Linux (`perf`).',
            },
          },
        ],
      },
    ],
    prerequisites: ['dev-tooling', 'git-vcs'],
    crossLinks: [
      {
        targetId: 'search-sort',
        relation: { tr: '`git bisect` yüzlerce commit arasında hatalı olanı Binary Search ile O(log n) adımda bulur', en: '`git bisect` finds regression commits across history via Binary Search' },
      },
      {
        targetId: 'memory-management',
        relation: { tr: 'Heap profiler’lar serbest bırakılmayan bellek (Memory Leak) referans zincirlerini gösterir', en: 'Heap snapshots reveal dangling references causing Memory Leaks' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'rep', label: { tr: '1. Tekrar Üret (Reproduce)', en: '1. Reproduce Bug' } },
        { id: 'bis', label: { tr: '2. Daralt (`git bisect` / Measure)', en: '2. Isolate & Measure' } },
        { id: 'dbg', label: { tr: '3. Canlı İncele (Debugger / Profile)', en: '3. Inspect State / Flamegraph' } },
        { id: 'tst', label: { tr: '4. Düzelt + Kalıcı Test Yaz', en: '4. Fix + Regression Test' } },
      ],
      edges: [
        { id: 'db1', from: 'rep', to: 'bis' },
        { id: 'db2', from: 'bis', to: 'dbg' },
        { id: 'db3', from: 'dbg', to: 'tst' },
      ],
      steps: [
        {
          label: { tr: '1. Garanti Tekrar', en: '1. Reliable Repro' },
          description: { tr: 'Hatayı istendiğinde tekrar tetiklemeden düzeltmeye başlama—yoksa düzeldiğinden emin olamazsın.', en: 'Lock down minimal steps that trigger the bug reliably before editing code.' },
          activeNodeIds: ['rep'],
        },
        {
          label: { tr: '2. Hipotezi Daralt & Ölç', en: '2. Narrow & Profile' },
          description: { tr: 'Debugger veya Profiler ile sorunun hangi fonksiyon veya commit’te doğduğunu kanıtla.', en: 'Use breakpoints, `git bisect`, or a Flamegraph to pinpoint root cause.' },
          activeNodeIds: ['bis', 'dbg'],
          activeEdgeIds: ['db1', 'db2'],
        },
        {
          label: { tr: '3. Kalıcı Sigorta Ekle', en: '3. Fix & Guard' },
          description: { tr: 'Aynı bug’ın gelecek ay tekrar girmemesi için mutlaka test ekle.', en: 'Add an automated regression test so the exact bug never returns.' },
          activeNodeIds: ['tst'],
          activeEdgeIds: ['db3'],
        },
      ],
    },
  },

  // ==================== DEPTH 4: INDUSTRY SPECIALIZATIONS ====================
  {
    id: 'feature-flags-rollout',
    parentId: 'cicd-deployment',
    pillarId: 'industry',
    depth: 4,
    title: {
      tr: 'Feature Flags (Özellik Bayrakları) & Güvenli Açma/Kapama',
      en: 'Feature Flags & Progressive Rollouts',
    },
    shortSummary: {
      tr: 'Yeni kodu sunucuya yüklemek (Deploy) ile kullanıcılara açmayı (Release) ayırıp sorun çıkarsa yeniden deploy etmeden 1 ms’de kapatma.',
      en: 'Decoupling code deployment from feature release—flipping a remote switch in milliseconds without redeploying.',
    },
    tags: ['feature flag', 'toggle', 'a/b test', 'canary', 'kill switch', 'release', 'launchdarkly'],
    intuition: {
      explanation: {
        tr: 'Normalde yeni bir buton yazdığında kod sunucuya yüklendiği saniye herkes görür. Ya o buton sunucuyu kilitlerse? **Feature Flag**, kodunun etrafına koyduğun uzaktan kumandalı bir `if (yeniOdemeAcikMi)` anahtarıdır! Kodu Pazartesi akşamı sessizce sunucuya atarsın, Salı sabahı önce sadece kendi ekibine, sonra %10 müşteriye açarsın; hata çıkarsa yeni kod yüklemeden anahtarı kapatırsın (**Kill Switch**)!',
        en: 'Normally, deploying code exposes it to every user immediately. **Feature Flags** wrap new behavior inside a remote `if (flags.newCheckout)` switch! Deploy safely on Monday while the flag is OFF, enable it for internal staff on Tuesday, then roll out 5% -> 100%—and kill it in 1 second if anything misfires.',
      },
      analogy: {
        title: { tr: 'Elektrik Tesisatını Döşeyip Şalteri Sonra Kaldırmak', en: 'Wiring the Room Before Flipping the Breaker' },
        story: {
          tr: 'Avizeyi tavana asmak (**Deploy**) ile düğmeye basıp ışığı yakmak (**Release**) iki ayrı iştir. Ampul cızırdarsa avizeyi tavandan sökmeden sadece şalteri indirirsin!',
          en: 'Mounting the ceiling lamp (**Deploy**) is separate from flipping the wall switch (**Release**). If the bulb flickers, flip the switch off without tearing down drywall!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Feature Flag’ler kullanıcı ID’sinin hash’ine göre deterministik yüzde dağıtımı (`hash(userId) % 100 < rolloutPct`) ve A/B test deneyleri sağlar. Uzun süren özellik dalları (Merge Conflict kabusu!) yerine her gün `main`’e küçük bitmemiş parçaları bayrak arkasında birleştirmeye (**Trunk-Based Development**) imkan tanır.',
        en: 'Flags enable deterministic user bucketing (`hash(userId) % 100 < rolloutPct`), clean A/B experiments, and **Trunk-Based Development**—merging small dark-launched increments daily behind disabled flags instead of weeks-long branch hell.',
      },
      tradeoffs: {
        tr: 'Çok sayıda eski Feature Flag kodda unutulursa okunabilirliği bozar ("spagetti if’ler"); her flag için bir temizlik tarihi (expiration date) belirlenmelidir.',
        en: 'Stale flags left behind after 100% rollout clutter code with dead branches—schedule flag cleanup tickets from day one.',
      },
      pitfall: {
        tr: 'Kullanıcıya flag değerini her sayfa yenilemede rastgele vermek! A kullanıcı bir sayfada yeni arayüzü, yenileyince eskiyi görür—mutlaka `userId` üzerinden tutarlı hash kullanılmalıdır.',
        en: 'Rolling dice on every request flips UI under users mid-session—always hash deterministically on user/session ID.',
      },
    },
    examples: [
      {
        name: 'LaunchDarkly / Statsig',
        category: 'Feature Management',
        usage: {
          tr: 'Hedef kitle kuralları, A/B test istatistikleri ve milisaniyelik Kill Switch sunar.',
          en: 'Enterprise feature flag and A/B experimentation platforms with instant streaming updates.',
        },
        alternatives: [
          {
            name: 'Unleash / Flagsmith / PostHog',
            note: {
              tr: 'Kendi sunucunda barındırabileceğin (Self-Hosted) açık kaynak Feature Flag ve ürün analitiği alternatifleri.',
              en: 'Open-source & self-hostable Feature Flag + product analytics alternatives.',
            },
          },
        ],
      },
    ],
    prerequisites: ['cicd-deployment'],
    crossLinks: [
      {
        targetId: 'hash-tables',
        relation: { tr: 'Tutarlı kullanıcı yüzdeleri deterministik hash fonksiyonuyla hesaplanır', en: 'Sticky percentage rollouts rely on deterministic user-ID hashing' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Deploy = Release (Klasik Riskli Yol)', en: 'Coupled Deploy = Release' },
      rightTitle: { tr: 'Feature Flag (Deploy ≠ Release)', en: 'Decoupled with Feature Flags' },
      rows: [
        {
          aspect: { tr: 'Hata Çıkınca', en: 'On Bug' },
          left: { tr: 'Yeni build/rollback tamamlanana kadar herkes etkilenir', en: 'Wait for full build rollback while users fail' },
          right: { tr: 'Tek tık Kill Switch ile 1 saniyede eski davranışa dönülür', en: 'Toggle flag OFF globally in <1 second' },
        },
        {
          aspect: { tr: 'Ekip Hızı', en: 'Team Flow' },
          left: { tr: 'Haftalarca ayrı Git dalı biriktirip Merge Conflict yaşamak', en: 'Long-lived branches + painful merge conflicts' },
          right: { tr: 'Her gün küçük PR’ları kapalı bayrak arkasında `main`’e atmak', en: 'Daily small merges to `main` dark-launched behind flags' },
        },
      ],
    },
    keyTakeaways: [
      { tr: 'Deploy (kodu sunucuya koymak) ile Release (kullanıcıya açmak) ayrı kavramlardır.', en: 'Separate code deployment from user-facing feature release.' },
      { tr: 'İşin biten her Feature Flag’i birkaç hafta sonra koddan sil.', en: 'Clean up finished flags promptly so `if/else` toggles don’t fossilize.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Deterministik Feature Flag Kontrolü', en: 'Deterministic Rollout Guard' },
      code: `if (featureFlags.isEnabled('new-checkout-v2', { userId })) {
  return renderNewCheckout();
}
return renderLegacyCheckout();`,
    },
  },
  {
    id: 'opentelemetry-tracing',
    parentId: 'observability-pillars',
    pillarId: 'industry',
    depth: 4,
    title: {
      tr: 'Dağıtık İzleme & OpenTelemetry (Distributed Tracing)',
      en: 'Distributed Tracing & OpenTelemetry',
    },
    shortSummary: {
      tr: 'Tek bir kullanıcı tıklamasının 6 farklı mikroservis ve veritabanından geçiş süresini tek zaman çizelgesinde görmek.',
      en: 'Tracing one user request across multiple services, queues, and databases on a unified waterfall timeline.',
    },
    tags: ['opentelemetry', 'otel', 'tracing', 'span', 'traceparent', 'jaeger', 'tempo', 'mikroservis'],
    intuition: {
      explanation: {
        tr: 'Tek bir uygulama varken hatayı bulmak kolaydır. Ama sipariş verdiğinde istek sırasıyla **Auth -> Sepet -> Stok -> Ödeme -> E-posta** servislerinden geçiyorsa ve kullanıcı 4 saniye beklediyse, hangi servisin suçlu olduğunu nasıl bulursun? Her isteğin cebine girişte tek bir pasaport numarası (**`trace_id`**) koyarız; geçtiği her kapı çıkışta kendi saatini (**`Span`**) bu pasaporta damgalar!',
        en: 'When one tap crosses **Auth -> Cart -> Inventory -> Payment -> Email** and takes 4 seconds, which service stalled? **Distributed Tracing** stamps a unique passport ID (**`trace_id`**) onto the incoming request at the front door; every service logs a timed **Span** under that ID so you get one clean waterfall chart!',
      },
      analogy: {
        title: { tr: 'Kargo Barkoduyla Tüm Aktarma Merkezlerini Görmek', en: 'Package Tracking Across Sorting Hubs' },
        story: {
          tr: 'Kargon 4 günde geldiğinde barkod numarasına (`trace_id`) bakarsın: İstanbul’da 1 saat, Ankara aktarmada 3 gün, dağıtımda 2 saat beklemiş (`Span` süreleri)! Sorunun nerede olduğunu anında görürsün.',
          en: 'Your parcel tracking number (`trace_id`) shows 1 hr at Origin, 3 days stuck at Hub B (`Span`), and 2 hrs on delivery—instant bottleneck visibility!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**OpenTelemetry (OTel)** satıcıdan bağımsız açık standarttır (Datadog, Grafana Tempo, Jaeger hepsi OTel konuşur). HTTP başlığındaki W3C **`traceparent`** alanı `trace_id` ve `parent_span_id` değerlerini servisler ve Kafka/SQS mesaj kuyrukları arasında taşır.',
        en: '**OpenTelemetry (OTel)** is the vendor-neutral standard (accepted by Grafana Tempo, Jaeger, and Datadog alike). Propagating the W3C **`traceparent`** header stitches HTTP calls, gRPC RPCs, and async queue jobs into one causal tree.',
      },
      tradeoffs: {
        tr: 'OTel kullanmak seni tek bir pahalı izleme şirketine kilitlenmekten kurtarır (collector ayarını değiştirip backend değiştirebilirsin), ama başlangıçta bağlam yayılımını (context propagation) arka plan kuyruklarına taşımak özen ister.',
        en: 'OTel prevents vendor lock-in—swap backends without rewriting instrumentation—yet async queues require passing trace headers explicitly.',
      },
      pitfall: {
        tr: 'HTTP çağrılarında `traceparent` başlığını iletmeyi unutmak! Böyle olunca her mikroservis kopuk ayrı trace başlatır ve zincir ortadan ikiye bölünür.',
        en: 'Forgetting to propagate `traceparent` across outbound HTTP clients or queues breaks one waterfall into disconnected fragments.',
      },
    },
    examples: [
      {
        name: 'OpenTelemetry (OTel Collector)',
        category: 'Open Standard',
        usage: {
          tr: 'Kodunu tek bir firmaya bağlamadan Logs, Metrics ve Traces verilerini standart formatta toplayıp istediğin yere gönderir.',
          en: 'Collects and routes vendor-neutral traces, metrics, and logs to any observability backend.',
        },
        alternatives: [
          {
            name: 'Jaeger / Grafana Tempo / Honeycomb',
            note: {
              tr: 'OTel verilerini görselleştiren hedef izleme sistemleri: Jaeger klasik açık kaynak, Tempo ucuz S3/object-store tabanlı, Honeycomb ise yüksek boyutlu sorgulama uzmanıdır.',
              en: 'Popular trace backends: Jaeger (classic OSS), Tempo (cheap object storage), Honeycomb (wide-event querying).',
            },
          },
        ],
      },
    ],
    prerequisites: ['observability-pillars', 'monolith-microservices'],
    crossLinks: [
      {
        targetId: 'monolith-microservices',
        relation: { tr: 'Mikroservislere geçildiğinde OpenTelemetry olmadan hata ayıklamak kör uçuşa döner', en: 'Microservices become nearly impossible to debug without distributed tracing' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'gw', label: { tr: 'API Gateway (trace_id: #7A)', en: 'API Gateway (trace_id: #7A)' } },
        { id: 'ord', label: { tr: 'Order Service (45 ms)', en: 'Order Service (45 ms)' } },
        { id: 'pay', label: { tr: 'Payment API (920 ms!)', en: 'Payment API (920 ms!)' } },
        { id: 'col', label: { tr: 'OTel Waterfall Ekranı', en: 'OTel Waterfall View' } },
      ],
      edges: [
        { id: 'ot1', from: 'gw', to: 'ord', label: { tr: 'traceparent', en: 'traceparent' } },
        { id: 'ot2', from: 'ord', to: 'pay', label: { tr: 'traceparent', en: 'traceparent' } },
        { id: 'ot3', from: 'pay', to: 'col', label: { tr: 'span gönder', en: 'export spans' } },
      ],
      steps: [
        {
          label: { tr: '1. Kimliği Başlat', en: '1. Stamp Trace ID' },
          description: { tr: 'İlk kapıda isteğe benzersiz `#7A` kimliği atanır.', en: 'Edge Gateway assigns unique `#7A` trace ID to the request.' },
          activeNodeIds: ['gw'],
        },
        {
          label: { tr: '2. Başlıkla Taşı', en: '2. Propagate Context' },
          description: { tr: 'Her servis kendi süresini ölçer ve aynı `#7A` başlığını bir sonrakine geçirir.', en: 'Each service records its Span duration and passes `traceparent` downstream.' },
          activeNodeIds: ['ord', 'pay'],
          activeEdgeIds: ['ot1', 'ot2'],
        },
        {
          label: { tr: '3. Darboğazı Gör', en: '3. Spot the Slow Span' },
          description: { tr: 'Zaman çizelgesinde 920 ms’nin doğrudan Payment API’de harcandığı netleşir.', en: 'Unified waterfall highlights Payment API eating 920 ms instantly.' },
          activeNodeIds: ['col'],
          activeEdgeIds: ['ot3'],
        },
      ],
    },
  },

  // ==================== DEPTH 3: PRODUCTION MINDSET ====================
  {
    id: 'capacity-estimation',
    parentId: 'production-mindset',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Kapasite Tahmini & Kaba Hesaplar (Back-of-the-Envelope Math)',
      en: 'Capacity Estimation & Back-of-the-Envelope Math',
    },
    shortSummary: {
      tr: 'Kod yazmadan önce 2 dakikalık kaba matematikle sunucu, RAM, bant genişliği ve disk ihtiyacını kestirebilmek.',
      en: 'Quick 2-minute order-of-magnitude math to estimate QPS, RAM, bandwidth, and storage before choosing an architecture.',
    },
    tags: ['kapasite', 'capacity', 'qps', 'estimation', 'latency', 'maliyet', 'system design'],
    intuition: {
      explanation: {
        tr: 'Bir projeye başlarken "Acaba tüm veritabanını tek makinenin RAM’ine sığdırabilir miyiz, yoksa 20 sunucu mu lazım?" sorusunu 2 dakikada hesaplayabilirsin! Günde **86.400 saniye** (~100.000 saniye) vardır. Örneğin uygulamanı günde 1 milyon kişi 10 kez açarsa: `10M / 100.000 = saniyede ~100 istek (QPS)` — bu kadar küçük bir yükü tek bir orta boy sunucu bile gülerek taşır!',
        en: 'Before overbuilding, do 2 minutes of sanity math! A day has **86,400 seconds (~10⁵)**. If 1 million users tap your app 10 times/day, that is `10M / 10⁵ ≈ 100 requests/sec (QPS)`—easily handled by one well-tuned server! Order-of-magnitude math saves months of unnecessary complexity.',
      },
      analogy: {
        title: { tr: 'Etkinlikten Önce Sandviç & Sandalye Hesabı', en: 'Quick Party Food & Chair Math' },
        story: {
          tr: '200 davetli gelecekse kişi başı 2 sandviçten 400 sandviç yeter; stadyum mutfağı kiralamana gerek yoktur. Kapasite hesabı "stadyum mu lazım, mutfak masası mı?" sorusunu en baştan çözer.',
          en: 'If 200 guests arrive and eat 2 sandwiches each, order 400—don’t rent a stadium kitchen. Rough math tells you immediately what scale you are actually facing.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Altın yuvarlama sayıları: 1 gün ≈ `10⁵` sn (`86.400`), 1 ay ≈ `2.5M` sn. Tek bir PostgreSQL sunucusu indeksli okumalarda saniyede binlerce QPS kaldırabilir. Sıcak veri (ör. son 24 saatin %20’si) için RAM maliyeti hesaplanır; ayrıca zirve trafik (**Peak QPS ≈ Ortalama × 3-5**) mutlaka çarpana eklenir.',
        en: 'Cheat sheet: 1 day ≈ `10⁵` sec, 1 MB = `10⁶` B, 1 GB = `10⁹` B, 1 TB = `10¹²` B. Always size for **Peak QPS (3x–5x average)**, read-to-write ratio, and 5-year storage retention—including backups & indexes (~2x raw size).',
      },
      tradeoffs: {
        tr: 'Kaba hesaplar %100 kesin olmak zorunda değildir ("100 GB mı, 100 TB mı?" mertebesini bilmek yeter); ama hiç hesap yapmamak hem bütçe sürprizlerine hem gereksiz dağıtık mimariye yol açar.',
        en: 'You don’t need exact decimals—just knowing whether storage is 100 GB vs 100 TB prevents premature sharding or surprise bills.',
      },
      pitfall: {
        tr: 'Sadece günlük ortalamaya göre sunucu planlamak! Öğle arası veya maç saatinde trafik ortalamanın 5 katına sıçradığında sistem ortalama yükte değil, zirve (Peak) anda çöker.',
        en: 'Sizing hardware for 24-hour *average* traffic instead of Peak QPS causes outages right at noon rush hours.',
      },
    },
    examples: [
      {
        name: 'Numbers Every Programmer Should Know',
        category: 'Performance Mental Model',
        usage: {
          tr: 'RAM (~100 ns) vs NVMe SSD (~100 µs) vs Kıtalararası Ağ (~100 ms) arasındaki 1000x kat farklarını ezberlemeden hissetmek.',
          en: 'Jeff Dean & Peter Norvig’s latency ladder comparing L1 cache, RAM, SSD, and cross-region hops.',
        },
        alternatives: [
          {
            name: 'k6 / Locust / Vegeta (Load Testing)',
            note: {
              tr: 'Kağıt üzerindeki tahmini gerçek trafik simülasyonuyla test edip sunucunun tam nerede tıkandığını ölçen yük testi araçları.',
              en: 'Load-testing tools that blast synthetic QPS at staging to verify paper estimates empirically.',
            },
          },
        ],
      },
    ],
    prerequisites: ['production-mindset', 'memory-hierarchy'],
    crossLinks: [
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'Kapasite ve gecikme hesabı doğrudan RAM, SSD ve ağ hız katmanlarına dayanır', en: 'Latency estimation builds directly on CPU/RAM/SSD/Network speeds' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'dau', label: { tr: 'Günlük Aktif Kullanıcı (DAU)', en: 'Daily Users (DAU)' } },
        { id: 'qps', label: { tr: 'Ortalama & Peak QPS', en: 'Avg & Peak QPS' } },
        { id: 'sto', label: { tr: 'Disk (5 Yıl) & Sıcak RAM', en: '5-Yr Storage & Hot RAM' } },
        { id: 'arc', label: { tr: 'Doğru Ölçek Kararı', en: 'Right-Sized Architecture' } },
      ],
      edges: [
        { id: 'cp1', from: 'dau', to: 'qps', label: { tr: '/ 100.000 sn', en: '/ 100,000 sec' } },
        { id: 'cp2', from: 'qps', to: 'sto' },
        { id: 'cp3', from: 'sto', to: 'arc' },
      ],
      steps: [
        {
          label: { tr: '1. Trafiği Saniyeye Çevir', en: '1. Convert to QPS' },
          description: { tr: 'Günlük toplam isteği 100.000 saniyeye böl ve zirve için 3-5x ile çarp.', en: 'Divide daily requests by 100,000 sec, then multiply by 3–5x for peak hours.' },
          activeNodeIds: ['dau', 'qps'],
          activeEdgeIds: ['cp1'],
        },
        {
          label: { tr: '2. Veri Boyutunu Ölç', en: '2. Estimate Storage & RAM' },
          description: { tr: 'Kayıt başına byte x yıllık kayıt sayısı ile tek disk mi çoklu shard mı gerektiğini gör.', en: 'Bytes per row x yearly rows reveals whether data fits on one SSD or needs sharding.' },
          activeNodeIds: ['sto'],
          activeEdgeIds: ['cp2'],
        },
        {
          label: { tr: '3. Gereksiz Karmaşıklıktan Kaç', en: '3. Avoid Over-Engineering' },
          description: { tr: '100 QPS ve 50 GB için tek güçlü Postgres yeterliyse 10 mikroservise bölme!', en: 'If peak load is 100 QPS and 50 GB, keep one clean Postgres instead of premature sharding.' },
          activeNodeIds: ['arc'],
          activeEdgeIds: ['cp3'],
        },
      ],
    },
    codeSnippet: {
      language: 'text',
      title: { tr: '2 Dakikalık URL Kısaltıcı Kapasite Hesabı', en: '2-Minute Capacity Math Example' },
      code: `10M reads/day  / 100,000 sec = 100 avg QPS  (Peak ~400 QPS)
100K writes/day * 500 bytes  = 50 MB/day  (~90 GB in 5 years -> fits 1 SSD!)`,
    },
  },
  {
    id: 'sla-slo-budget',
    parentId: 'production-mindset',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Güvenilirlik Sözleşmeleri: SLI, SLO, SLA & Error Budget',
      en: 'SLI, SLO, SLA & Error Budgets',
    },
    shortSummary: {
      tr: 'Bir sistemin %100 kusursuz olamayacağını kabul edip "en fazla ayda 43 dakika kesinti" gibi ölçülebilir hedeflerle ürün hızını dengelemek.',
      en: 'Balancing uptime against shipping speed using measurable SLIs, internal SLO targets, customer SLAs, and Error Budgets.',
    },
    tags: ['sla', 'slo', 'sli', 'error budget', 'uptime', 'availability', '99.9', 'sre'],
    intuition: {
      explanation: {
        tr: '"Sistemimiz %100 hiç kesilmesin!" kulağa hoş gelir ama fiziksel olarak imkansızdır ve ona yaklaşmak bile sonsuz para ister. Bunun yerine ölçülebilir sözler veririz: **SLI** (ölçüm: başarılı istek oranı), **SLO** (iç hedefimiz: ör. %99.9 başarı = ayda max ~43 dakika kesinti hakkı), **SLA** (müşteriyle hukuki sözleşme: altına düşersek tazminat öderiz). İşte kalan o 43 dakikalık hak bizim **Error Budget (Hata Bütçemiz)**dir!',
        en: 'Aiming for 100% uptime leaves zero room to ship updates or absorb internet hiccups. Teams define three tiers: **SLI** (the metric you measure, e.g. % of fast HTTP 200s), **SLO** (your internal goal, e.g. 99.9% = ~43 min/month allowed downtime), and **SLA** (the legal customer contract with refunds if breached).',
      },
      analogy: {
        title: { tr: 'Aylık Cep Harçlığı Bütçesi (Error Budget)', en: 'Monthly Spending Budget for Risk' },
        story: {
          tr: 'Ayda 43 dakikalık hata bütçen varsa ve bu ay hiç kesinti yaşamadıysan, yeni riskli özellikleri güvenle yayınlayabilirsin! Ama ayın ilk haftasında 40 dakika kesinti olduysa bütçen bitmiştir: yeni özellik durur, herkes sistemi sağlamlaştırmaya odaklanır.',
          en: 'If your Error Budget is 43 minutes/month and you spent 0, ship new features boldly! If an outage burned 40 minutes in week one, freeze risky launches and focus on reliability.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**99%** ("two nines") = yılda 3.65 gün kesinti. **99.9%** ("three nines") = ayda 43.8 dakika. **99.99%** ("four nines") = ayda 4.38 dakika. Ürün ve SRE ekipleri arasında **Error Budget** politika anlaşması yapılır: bütçe tükenince özellik yayını değil hata azaltma önceliklendirilir.',
        en: '**99.9%** ("three nines") allows ~43.8 min downtime/month; **99.99%** ("four nines") allows only 4.38 min/month! Note your SLA is always looser than your internal SLO so alarms fire long before legal penalties trigger.',
      },
      tradeoffs: {
        tr: 'Her eklenen "9" (ör. 99.9 -> 99.99) çok bölgeli aktif-aktif veritabanı ve otomatik failover gerektirdiği için mühendislik ve bulut maliyetini katlar.',
        en: 'Each extra "9" of availability demands multi-region redundancy and steep operational complexity.',
      },
      pitfall: {
        tr: 'İç hedefi (SLO) ile müşteri sözleşmesini (SLA) aynı sayı yapmak! Bir kesintide iç hedefin saptığı saniye aynı anda yasal tazminat sınırını da aşmış olursun.',
        en: 'Setting external SLA equal to internal SLO leaves zero warning buffer before breaching customer contracts.',
      },
    },
    examples: [
      {
        name: 'Google SRE Book Framework',
        category: 'Reliability Engineering',
        usage: {
          tr: 'Ürün hızı (Product) ve kararlılık (Ops) arasındaki çatışmayı kişisel tartışmadan çıkarıp Error Budget matematiğine bağlar.',
          en: 'Turns feature-speed vs stability debates into objective Error Budget policy decisions.',
        },
        alternatives: [
          {
            name: 'Nobl9 / Datadog SLOs',
            note: {
              tr: 'Hata bütçesinin anlık yanma hızını (Burn Rate) hesaplayıp "bütçen 2 saatte tükenecek" diye erken alarm çalan araçlar.',
              en: 'Tools computing live SLO burn rates so alerts fire only when error budgets drain dangerously fast.',
            },
          },
        ],
      },
    ],
    prerequisites: ['production-mindset', 'observability-pillars'],
    crossLinks: [
      {
        targetId: 'incident-postmortem',
        relation: { tr: 'Error Budget tükendiğinde Postmortem aksiyon maddeleri en yüksek önceliği alır', en: 'Exhausted Error Budgets shift priority to Postmortem hardening items' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: '%99.9 (3 Dokuz — Çoğu SaaS)', en: '99.9% (Three Nines — Most SaaS)' },
      rightTitle: { tr: '%99.99 (4 Dokuz — Ödeme / Sağlık)', en: '99.99% (Four Nines — FinTech / Core)' },
      rows: [
        {
          aspect: { tr: 'Aylık Hata Bütçesi', en: 'Monthly Error Budget' },
          left: { tr: '43.8 dakika / ay', en: '43.8 minutes / month' },
          right: { tr: '4.38 dakika / ay', en: '4.38 minutes / month' },
        },
        {
          aspect: { tr: 'Gerekli Mimari', en: 'Required Architecture' },
          left: { tr: 'Tek bölge + Çoklu Availability Zone + Yedek DB', en: 'Single-region Multi-AZ + Primary/Replica DB' },
          right: { tr: 'Çoklu Coğrafi Bölge (Multi-Region) + Otomatik Failover', en: 'Multi-Region Active-Active + Sub-minute Failover' },
        },
        {
          aspect: { tr: 'Önerilen Kullanım', en: 'Best Fit' },
          left: { tr: 'B2B panolar, içerik, e-ticaret, öğrenci uygulamaları', en: 'Most SaaS, dashboards, e-commerce, content apps' },
          right: { tr: 'Kart geçitleri, telefon santrali, küresel DNS', en: 'Payment rails, emergency systems, global auth/DNS' },
        },
      ],
    },
  },
  {
    id: 'build-vs-buy-licenses',
    parentId: 'production-mindset',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Açık Kaynak Lisansları & Build vs Buy Kararı',
      en: 'Open-Source Licenses & Build vs Buy',
    },
    shortSummary: {
      tr: 'GitHub’dan aldığın kodu ticari üründe kullanabilir misin (MIT vs GPL)? Kendi kodunu yazmak mı, hazır servis satın almak mı?',
      en: 'What MIT, Apache 2.0, and GPL licenses actually require legally, plus when to build in-house vs buy SaaS.',
    },
    tags: ['lisans', 'license', 'mit', 'apache', 'gpl', 'agpl', 'open source', 'build vs buy'],
    intuition: {
      explanation: {
        tr: 'GitHub’da gördüğün her "ücretsiz kod" aynı kurallara tabi değildir! Eğer bir projede **LICENSE** dosyası yoksa yasal olarak o kodu kopyalaman bile yasaktır. Açık kaynak lisanslar iki ana kampa ayrılır: **İzin Verici (MIT / Apache 2.0)** — "İstediğin kapalı ticari üründe kullan, sadece telif satırını bırak"; **Copyleft (GPL / AGPL)** — "Benim kodumu ürüne katarsan senin ürününün kodunu da herkese açmak zorundasın!"',
        en: 'Free on GitHub does NOT mean free of legal terms! Missing a `LICENSE` file defaults to "all rights reserved." Open-source licenses split into **Permissive (MIT / Apache 2.0)** — "use freely even in closed commercial apps, just keep attribution" — and **Copyleft (GPL / AGPL)** — "share your modified source under the same open license."',
      },
      analogy: {
        title: { tr: 'Hediye Tuğla vs Ortak Mülk Koşulu', en: 'Free Brick vs Shared-Garden Rule' },
        story: {
          tr: '**MIT** lisansı "Al bu tuğlayı kendi özel villanda bile kullan, sadece ustamın adını tabelaya yaz" der. **GPL** ise "Bu tuğlayla ördüğün bütün duvarı mahalledeki herkesin ücretsiz girmesine ve kopyalamasına açacaksın" şartını koşar!',
          en: '**MIT** says "Use these bricks to build even a private mansion, just credit me." **GPL** says "Whatever house you build with these bricks must stay open to the whole neighborhood!"',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**MIT / BSD**: En sade izin verici lisans. **Apache 2.0**: MIT gibidir + katkıcıların **patent** davası açmayacağını garanti eder. **GPL v3**: Kodu dağıttığın zaman tüm kaynak kodunu açmanı ister. **AGPL v3**: Kodu sadece bulut sunucunda (SaaS) çalıştırsan bile kullanıcıya kaynak kodu sunmanı zorunlu kılar! **Build vs Buy**’da ise çekirdek işin olmayan (ödeme, video yayını, e-posta) kısımlar satın alınır.',
        en: '**MIT/BSD** allow closed commercial use with attribution. **Apache 2.0** adds explicit patent protection. **GPLv3** triggers source disclosure on binary distribution; **AGPLv3** triggers it even over a network SaaS! Pair license hygiene with **Build vs Buy**: own your differentiator, rent commodity plumbing.',
      },
      tradeoffs: {
        tr: 'Hazır SaaS (ör. Auth0, Stripe) 1 günde yayına çıkmanı sağlar ama kullanıcı sayısı 100 kat büyüyünce fatura yükselebilir (Vendor Lock-in riski); arayüzü soyutlamak geçişi kolaylaştırır.',
        en: 'Third-party SaaS gets you live in a day yet risks rising bills and lock-in—wrap vendor SDKs behind a small internal interface.',
      },
      pitfall: {
        tr: 'Bir projeye farkında olmadan `AGPL` lisanslı bir kütüphane eklemek ve şirket avukatlarının ya tüm ürünü açık kaynak yap ya da o modülü çöpe at demesiyle karşılaşmak!',
        en: 'Pulling an `AGPL` dependency into a closed commercial SaaS without legal review can force a painful emergency rewrite.',
      },
    },
    examples: [
      {
        name: 'MIT / Apache 2.0 (React, Linux, Postgres)',
        category: 'Open Source Ecosystems',
        usage: {
          tr: 'Ticari ve açık kaynak tüm yazılımların üzerinde güvenle inşa edildiği temel lisans standartları.',
          en: 'Permissive and foundational licenses enabling global commercial + OSS adoption.',
        },
        alternatives: [
          {
            name: 'GPL / AGPL & Source-Available (BSL)',
            note: {
              tr: 'GPL özgür yazılım ekosistemini (ör. Linux çekirdeği) korur; BSL/SSPL ise dev bulut şirketlerinin kodu alıp rakip servis satmasını engellemek için kullanılır.',
              en: 'GPL protects open derivatives (Linux); Source-Available (BSL) lets users run code while blocking rival cloud hosting.',
            },
          },
        ],
      },
    ],
    prerequisites: ['production-mindset'],
    crossLinks: [
      {
        targetId: 'auth-tls',
        relation: { tr: 'Auth ve ödeme gibi kritik alanlar Build vs Buy kararının en klasik örneğidir', en: 'Auth and payments are the classic Build vs Buy decision boundary' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'İzin Verici (MIT / Apache 2.0)', en: 'Permissive (MIT / Apache 2.0)' },
      rightTitle: { tr: 'Copyleft (GPL / AGPL)', en: 'Copyleft (GPL / AGPL)' },
      rows: [
        {
          aspect: { tr: 'Kapalı Ticari Ürün', en: 'Closed Commercial Use' },
          left: { tr: 'Evet, tamamen serbest (sadece telif notu ekle)', en: 'Allowed freely (just keep license notice)' },
          right: { tr: 'Hayır — birleşen ürünün kodunu da aynı lisansla açmalısın', en: 'Must release combined derivative source under same license' },
        },
        {
          aspect: { tr: 'Bulut SaaS Farkı', en: 'SaaS / Network Trigger' },
          left: { tr: 'Ekstra şart yok', en: 'No extra disclosure obligations' },
          right: { tr: 'GPL sadece dağıtımda; AGPL sunucuda çalıştırsan bile tetikler!', en: 'GPL on distribution; AGPL triggers even over SaaS networks!' },
        },
        {
          aspect: { tr: 'Örnek Projeler', en: 'Famous Examples' },
          left: { tr: 'React, TypeScript, Kubernetes, PostgreSQL', en: 'React, TypeScript, Kubernetes, PostgreSQL' },
          right: { tr: 'Linux Kernel (GPLv2), Git (GPLv2), MongoDB/Redis (özel)', en: 'Linux Kernel (GPLv2), Git (GPLv2), GCC' },
        },
      ],
    },
  },

  // ==================== DEPTH 3: MODERN TECH SHIFTS ====================
  {
    id: 'ai-assisted-eng',
    parentId: 'modern-tech-shifts',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Yapay Zeka Destekli Mühendislik (AI-Assisted Engineering)',
      en: 'AI-Assisted Software Engineering',
    },
    shortSummary: {
      tr: 'AI kodlama ajanlarıyla hızlı üretirken doğrulama, güvenlik, mimari düşünme ve "Vibe Coding" tuzaklarından kaçınma.',
      en: 'Multiplying productivity with AI coding agents while avoiding "vibe coding" pitfalls via tests, review, and strong fundamentals.',
    },
    tags: ['ai coding', 'coding agent', 'copilot', 'cursor', 'antigravity', 'vibe coding', 'verification'],
    intuition: {
      explanation: {
        tr: 'Artık yapay zeka birkaç saniyede 200 satır çalışan kod üretebiliyor. Peki bu "CS öğrenmeye gerek kalmadı" demek mi? **Tam tersi!** Kod yazmak ucuzladıkça **kod okumak, hatayı görmek, doğru mimariyi kurmak ve güvenlik açıklarını yakalamak** 10 kat daha değerli oldu. Kodu anlamadan her çıkan şeye "kabul et" demek ("Vibe Coding"), pilot lisansı olmadan otomatik pilottaki uçağı fırtınaya sokmaya benzer.',
        en: 'AI agents generate 200 lines in seconds—does that make CS fundamentals obsolete? **The exact opposite!** As typing gets cheap, **reading, verifying, architecting, and spotting subtle security/concurrency bugs** becomes 10x more valuable. Shipping code you don’t understand ("vibe coding") works for throwaway demos—and explodes in real products.',
      },
      analogy: {
        title: { tr: 'Çok Hızlı Bir Stajyer ile Çalışan Kıdemli Mühendis', en: 'Managing a Super-Fast Junior Assistant' },
        story: {
          tr: 'Yanında saniyede 10 sayfa taslak yazan çok çalışkan ama bazen uyduran (halüsinasyon) bir asistan var. Eğer konuyu bilmiyorsan asistanın yazdığı gizli hatayı onaylarsın; konuyu biliyorsan 5 kat hızlı harika sistemler kurarsın!',
          en: 'You have an ultra-fast assistant who occasionally invents non-existent APIs or skips edge cases. Without fundamentals you ship their bugs; with fundamentals you review and ship 5x faster.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Etkili AI mühendislik döngüsü: 1) Büyük isteği küçük, test edilebilir görevlere böl, 2) AI’ya önce plan ve kısıtları ver, 3) Üretilen **her** kodu satır satır oku, çalıştır ve **otomatik test / linter** ile doğrula, 4) Gizli anahtar (`.env`), SQL Injection ve lisans riskini kontrol et.',
        en: 'Effective AI workflow: break big features into verifiable chunks, provide clear context & constraints, read **every line** of the diff, guard against hallucinated packages (slopsquatting) or SQL/XSS flaws, and enforce automated tests + type checks.',
      },
      tradeoffs: {
        tr: 'Tekrarlı şablon işlerde (test yazımı, CRUD, veri dönüşümü) dev hız kazandırır; ancak karmaşık durum makineleri ve güvenlik sınırlarında körlemesine güvenmek teknik borcu hızla şişirir.',
        en: 'Huge leverage on tests, scaffolding, and migrations; blind acceptance on security or distributed state compounds hidden tech debt fast.',
      },
      pitfall: {
        tr: 'AI çıktısını hiç okumadan "çalışıyor gibi" deyip commit’lemek! Özellikle kimlik doğrulama, yetki kontrolü ve silme işlemlerinde AI sessizce kritik açıklar bırakabilir.',
        en: 'Accepting AI diffs blindly without reading—especially around auth checks, concurrency locks, and destructive database queries.',
      },
    },
    examples: [
      {
        name: 'Antigravity / Cursor / Claude Code',
        category: 'Agentic Coding Tools',
        usage: {
          tr: 'Sadece tek satır tamamlamakla kalmayıp tüm kod tabanını okuyabilen, komut çalıştıran ve test doğrulayan ajansal geliştirme ortamları.',
          en: 'Agentic coding tools able to read codebases, plan multi-file edits, and verify via tests.',
        },
        alternatives: [
          {
            name: 'GitHub Copilot / Windsurf / Cline',
            note: {
              tr: 'IDE içi anlık otomatik tamamlama, sohbet ve açık kaynak eklenti odaklı yapay zekâ kodlama yardımcıları.',
              en: 'Inline autocomplete + IDE chat assistants and open-source VS Code agent extensions.',
            },
          },
        ],
      },
    ],
    prerequisites: ['modern-tech-shifts', 'deep-learning-llm'],
    crossLinks: [
      {
        targetId: 'code-review-pr',
        relation: { tr: 'AI ile üretilen kodu incelemek en az insan kodunu incelemek kadar kritik bir beceriye dönüştü', en: 'Code Review discipline is the essential safeguard for AI-generated diffs' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Kör "Vibe Coding"', en: 'Blind "Vibe Coding"' },
      rightTitle: { tr: 'Mühendis + AI İşbirliği', en: 'Disciplined AI Engineering' },
      rows: [
        {
          aspect: { tr: 'Yaklaşım', en: 'Workflow' },
          left: { tr: 'Kodu okumadan her öneriye Accept basmak', en: 'Smash Accept without reading diffs' },
          right: { tr: 'Önce planla, küçük parça üret, diff’i tek tek incele', en: 'Specify plan/constraints, review every line of diff' },
        },
        {
          aspect: { tr: 'Doğrulama', en: 'Verification' },
          left: { tr: '"Ekranda hata yok gibi"', en: '"Looks like it runs once"' },
          right: { tr: 'Type check, Unit/E2E test ve güvenlik kontrolü şart', en: 'Strict types, automated tests & security checks pass' },
        },
        {
          aspect: { tr: '6 Ay Sonra', en: '6 Months Later' },
          left: { tr: 'Kimsenin anlamadığı kırılgan spagetti yığını', en: 'Fragile unmaintainable spaghetti nobody owns' },
          right: { tr: 'Ekipçe anlaşılan, testli ve hızlı büyüyen ürün', en: 'Clean, tested codebase shipping at 3x speed' },
        },
      ],
    },
    keyTakeaways: [
      { tr: 'AI senin yerine hızla yazar, ama mimari, güvenlik ve son onay sorumluluğu daima sendedir.', en: 'AI writes drafts fast; architecture, security, and final accountability remain yours.' },
      { tr: 'Testler (Verification) olmadan AI hızı sadece daha hızlı hata üretmektir.', en: 'Without automated tests, AI speed just ships bugs faster.' },
    ],
  },
  {
    id: 'cloud-finops-simplicity',
    parentId: 'modern-tech-shifts',
    pillarId: 'industry',
    depth: 3,
    title: {
      tr: 'Bulut Maliyeti (FinOps) & Sadelik Mühendisliği',
      en: 'Cloud Economics (FinOps) & Simplicity',
    },
    shortSummary: {
      tr: 'Sunucu parasının gereksiz mimari, unutulmuş kaynaklar ve veri çıkış (egress) ücretleriyle nasıl şiştiğini görüp sistemi sade tutmak.',
      en: 'Understanding real cloud bills (egress, idle instances, managed markups) and why simpler architectures save money.',
    },
    tags: ['finops', 'cloud cost', 'bulut maliyeti', 'egress', 'serverless', 'simplicity', 'repatriation'],
    intuition: {
      explanation: {
        tr: 'Bulut (AWS/GCP) kullanmak "kullandığın kadar öde" olduğu için harikadır—ta ki bir döngü hatası yüzünden bir gecede \$5.000 fatura gelene kadar! Bulut faturalarının büyük kısmı pahalı CPU’dan değil; unutulan boş sunuculardan, sürekli dışarı gönderilen veri trafiğinden (**Egress**) ve gereksiz yere parçalanmış karmaşık servislerden çıkar.',
        en: 'Cloud pay-as-you-go feels magical—until a runaway retry loop or forgotten GPU racks up \$5,000 overnight! Real cloud bills often hurt not from CPU, but from **egress bandwidth fees**, idle managed clusters, and chatty over-engineered services.',
      },
      analogy: {
        title: { tr: 'Evdeki Tüm Işıkları ve Muslukları Açık Bırakmak', en: 'Leaving Every Faucet & AC Running in a Hotel' },
        story: {
          tr: 'Kendi evinde sobayı kapatmayı unutursan sadece odan ısınır; otelde musluğu ve klimayı sonuna kadar açıp gidersen (Cloud) ay sonu her saniye için ayrı fatura kesilir.',
          en: 'At home you pay flat utilities; in a pay-per-minute cloud hotel, every forgotten GPU and cross-region network transfer stays on the meter.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**FinOps** mühendislerin yazdığı kodun dolar karşılığını görebilmesidir. Temel kurallar: 1) Veri çekme bedava ama bulut dışına gönderme (**Egress**) pahalıdır, 2) Aynı bölge (`us-east-1a` vs `1b`) dışına ağ trafiği bile ücretlidir, 3) Maliyet alarmı (Billing Alert) proje açıldığı gün kurulur, 4) Sade **Modüler Monolit** ağ serileştirme ve koordinasyon faturasını keser.',
        en: '**FinOps** ties architecture directly to cost per request: cross-AZ/egress network traffic adds hidden fees, autoscalers need hard **max-replica caps**, billing alerts go up on day zero, and **Modular Monoliths** avoid internal JSON/RPC tax.',
      },
      tradeoffs: {
        tr: 'Tam yönetilen bulut servisleri (Managed RDS, Serverless) küçük ekiplerde dev maaşından tasarruf ettirir; yüksek sabit yükte ise kendi VPS/Bare-Metal sunucuna dönmek faturayı %70 düşürebilir.',
        en: 'Managed cloud services save engineering headcount early; at steady high scale, bare-metal or reserved instances cut bills up to 70%.',
      },
      pitfall: {
        tr: 'Bütçe limiti ve alarmı koymadan Open-Ended (sınırsız) Serverless/AI API döngüsü veya Kubernetes Autoscaler açmak.',
        en: 'Shipping unbounded serverless triggers, LLM loops, or autoscalers with no hard spending caps or billing alerts.',
      },
    },
    examples: [
      {
        name: 'Cloudflare R2 / Hetzner / Reserved Instances',
        category: 'Cost-Smart Infra',
        usage: {
          tr: 'R2 sıfır veri çıkış (Egress) ücretiyle S3 faturasını düşürür; Reserved/Hetzner ise öngörülebilir sabit sunucu maliyeti sağlar.',
          en: 'Cloudflare R2 eliminates S3 egress fees; reserved/VPS hardware slashes steady compute bills.',
        },
        alternatives: [
          {
            name: 'AWS S3 / GCS (Cloud Object Storage)',
            note: {
              tr: 'Tüm bulut servisleriyle derin entegre standart obje depolama — sadece yüksek dışa indirme (egress) maliyetine dikkat edilmelidir.',
              en: 'Industry-standard object storage with deep cloud integration—just watch outbound egress pricing.',
            },
          },
        ],
      },
    ],
    prerequisites: ['modern-tech-shifts', 'capacity-estimation'],
    crossLinks: [
      {
        targetId: 'monolith-microservices',
        relation: { tr: 'Her servis ayrımı ek ağ ve sunucu faturası üretir', en: 'Splitting into extra microservices adds network & container cost' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'alrt', label: { tr: '1. Gün: Bütçe Alarmı', en: 'Day 0: Billing Alert' } },
        { id: 'mon', label: { tr: 'Sade Mimari (Monolit)', en: 'Keep Simple (Monolith)' } },
        { id: 'cch', label: { tr: 'Cache & İndeksle Azalt', en: 'Cut DB/AI Calls via Cache' } },
        { id: 'opt', label: { tr: 'Gerçek Yükte Ölç & Seç', en: 'Right-Size at Scale' } },
      ],
      edges: [
        { id: 'fn1', from: 'alrt', to: 'mon' },
        { id: 'fn2', from: 'mon', to: 'cch' },
        { id: 'fn3', from: 'cch', to: 'opt' },
      ],
      steps: [
        {
          label: { tr: '1. Emniyet Kemeri Tak', en: '1. Cap Spending Risk' },
          description: { tr: 'İlk sunucuyu açtığın gün sert bütçe alarmı ve kota limiti tanımla.', en: 'Set billing alerts and max concurrency caps on day one.' },
          activeNodeIds: ['alrt'],
        },
        {
          label: { tr: '2. Gereksiz Trafiği Önle', en: '2. Trim Waste' },
          description: { tr: 'Doğru indeks, önbellek (Cache) ve tek bölge içi mimari hem hızı artırır hem faturayı yarıya indirir.', en: 'Proper indexes, caching, and co-located monoliths boost speed while cutting cloud waste.' },
          activeNodeIds: ['mon', 'cch'],
          activeEdgeIds: ['fn1', 'fn2'],
        },
        {
          label: { tr: '3. Ölçeğe Göre Optimize Et', en: '3. Optimize Empirically' },
          description: { tr: 'Büyüyünce 1-3 yıllık indirim (Reserved) veya daha ucuz egress seçeneklerini değerlendir.', en: 'Once traffic stabilizes, lock reserved capacity or zero-egress storage.' },
          activeNodeIds: ['opt'],
          activeEdgeIds: ['fn3'],
        },
      ],
    },
  },
];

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
        tr: 'Okulda bir programlama ödevini bitirince klasörü teslim edersin, notunu alırsın ve o kod bir daha asla açılmaz. Gerçek yazılım sektöründe ise kodu yazıp kaydettiğin gün hikâye daha yeni başlar: yazdığın kod aylarca, hatta yıllarca binlerce kullanıcının gerçek parası, verisi ve zamanıyla temas halinde yaşamak zorundadır.\n\nBu yüzden endüstride tek başına hızlıca çalışan bir dosya üretmek yetmez. Yazdığın kodu başka bir mühendis okuyup onaylar (**Code Review / Kod İncelemesi**), otomatik robotlar kodunu her değişiklikte test edip canlı sunuculara güvenle yükler (**CI/CD**) ve gece yarısı bir hata oluştuğunda sistem seni uyandıracak alarmlar gönderir.\n\nKısacası sektör mühendisliği, "benim bilgisayarımda çalışıyor" noktasından çıkıp ekiple uyumlu, hataya dayanıklı, bütçe dostu ve sürdürülebilir sistemler inşa etme sanatıdır. Bu temel zihniyeti kazanmak, hangi programlama dilini bilirsen bil seni gerçek bir mühendise dönüştürür.',
        en: 'At university, submitting a coding assignment ends the story—you get a grade and rarely open that folder again. In real software engineering, hitting save is merely day one: your code must stay alive for months or years while handling real user data, traffic spikes, and evolving business rules.\n\nBecause of that longevity, writing code that works once on your laptop is never enough. Teammates read and challenge your changes (**Code Review**), automated pipelines test and roll them out gradually (**CI/CD**), and live monitoring alerts on-call engineers if latency or errors spike at 3 AM.\n\nMastering industry craft means bridging the gap between textbook algorithms and living production systems. Every decision balances delivery speed, team readability, system reliability, and real cloud bills.',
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
        tr: '**Temel Mekanizma (5 Ana Eksen):** Gerçek dünya mühendisliği kod yazmanın etrafını saran beş pratik eksen üzerine kuruludur: uzmanlık rolleri (Frontend, Backend, SRE, Data/AI), ekip içi mühendislik kültürü, geliştirici araç ekosistemi (Tooling), üretim ekonomisi (Production Economics) ve yapay zekâ destekli modern iş akışları.\n\n**Perde Arkasında Yaşam Döngüsü:** Bir özellik fikirden kullanıcıya ulaşana kadar şu hattan geçer: kısa bir tasarım notuyla (**RFC**) ekipçe uzlaşılır, küçük **Pull Request (PR)** parçalarıyla kod incelenir, otomatik test ve güvenlik taramaları (**CI**) geçilir, kademeli dağıtımla (**Canary Rollout**) canlıya açılır ve **Log/Metric/Trace** sinyalleriyle doğrulanır.\n\n**Ölçek ve Sürdürülebilirlik Etkisi:** Üniversite projelerinde kodun ömrü 2 haftadır ve tek yazarı sensindir. Üretim sistemlerinde ise 5 yıl boyunca 30 farklı mühendis aynı depoya dokunur; bu yüzden **Kapasite Tahmini (Capacity Estimation)**, **Erişilebilirlik Hedefleri (SLO)** ve **Teknik Borç (Technical Debt)** yönetimi doğrudan şirketin hayatta kalmasını belirler.',
        en: '**Core Mechanism (Five Pillars):** Real-world engineering wraps code inside five practical pillars: specialized engineering roles, collaborative team culture, developer tooling fluency, production economics, and AI-assisted workflows.\n\n**Under the Hood Lifecycle:** Before any feature reaches millions of users, it flows through a disciplined pipeline: teams align via short **Design Docs (RFCs)**, ship small **Pull Requests** for peer review, pass automated **CI** gates, roll out gradually via **Canary** or **Feature Flags**, and verify health through **Logs, Metrics, and Traces**.\n\n**Scale & Practical Impact:** School projects live for two weeks with one author; production systems evolve over five years with dozens of contributors. Balancing **SLOs**, cloud budgets, open-source licenses, and maintainable code is what keeps velocity high year after year.',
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
        tr: 'Dışarıdan bakıldığında herkes bilgisayar başında kod yazıyor gibi görünür; oysa teknoloji dünyasında tek bir "yazılımcı" tipi yoktur. Tıpkı bir hastanede cerrah, radyolog ve acil doktorunun farklı uzmanlıkları olması gibi, bir yazılım ürününde de her katmanı üstlenen farklı mühendislik rolleri vardır.\n\nKullanıcının tıkladığı ekranı, renkleri ve akıcı geçişleri **Ön Yüz (Frontend)** ve **Mobil** mühendisleri tasarlar. Düğmeye bastığında şifreni kontrol eden, ödemeyi işleyen ve veriyi kaydeden sunucu beynini **Arka Yüz (Backend)** geliştirir. Bütün bu sunucuları otomatik ve kesintisiz ayakta tutanlar **DevOps / SRE**, veriden anlam ve yapay zekâ ürünleri çıkaranlar ise **Data / AI** mühendisleridir.\n\nBu haritayı bilmek hem kariyer yolunu seçerken neye odaklanacağını netleştirir hem de bir ekipte çalışırken diğer arkadaşlarının hangi kısıtlarla boğuştuğunu anlamanı sağlar.',
        en: 'From the outside, everyone in tech looks like they are simply typing code—yet there is no single "one-size-fits-all" software developer. Just as hospitals divide expertise among surgeons, radiologists, and ER physicians, software teams split responsibilities across specialized engineering tracks.\n\nScreen builders (**Frontend** and **Mobile** engineers) craft the buttons, layouts, and responsive interactions users touch. Server builders (**Backend** engineers) run the invisible APIs, business rules, and databases behind every click. Meanwhile, **DevOps/SRE** teams keep cloud infrastructure healthy, and **Data/AI** engineers turn raw logs into reliable pipelines and smart features.\n\nUnderstanding this map helps you pick a career path deliberately and collaborate smoothly with teammates working on adjacent layers of the stack.',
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
        tr: '**Temel Mekanizma (Genelci vs Uzman):** Küçük bir girişimde (Startup) 3 kişilik ekip hem arayüzü hem sunucuyu hem de kurulumu üstlenir; buna **Full-Stack (Tam Yığın)** çalışma denir. Şirket ve trafik büyüdükçe tek kişinin her katmanda en derin sorunları çözmesi zorlaşır ve roller ayrışır.\n\n**Ölçekte Uzmanlaşma Katmanları:** Büyük organizasyonlarda **Platform Mühendisliği** diğer yazılımcıların tek komutla servis açabileceği iç araçlar kurar; **SRE (Site Reliability Engineering)** kesinti bütçelerini ve otomatik ölçeklemeyi yönetir; **AppSec (Uygulama Güvenliği)** kodlardaki açıkları denetler; **Data/AI Mühendisliği** ise veri ambarları ile büyük dil modeli (**LLM**) hatlarını kurar.\n\n**T-Shaped (T-Tipi) Yetkinlik Modeli:** En dayanıklı kariyer profili **T-Shaped** olandır: yatay çizgi tüm temel bilgisayar bilimleri katmanlarına (HTTP, SQL, Git, Linux) aşinalığı temsil eder; dikey çizgi ise seçtiğin tek bir alanda derin ustalığı ifade eder. Böylece hem kendi alanında zor problemleri çözer hem de komşu ekiplerle aynı dili konuşursun.',
        en: '**Core Mechanism (Generalist vs Specialist):** In early startups, a small team of **Full-Stack** engineers handles everything from UI buttons to database schemas to cloud deploys. As user traffic and codebase size multiply, deep bottlenecks appear in every layer, driving role specialization.\n\n**Specialization Layers at Scale:** Larger organizations split into **Frontend/Mobile**, **Backend**, **Platform Engineering** (building self-service internal developer tools), **SRE** (enforcing reliability budgets), **AppSec** (threat modeling and access control), and **Data/AI Engineering** (analytics warehouses and LLM pipelines).\n\n**The T-Shaped Profile:** The most resilient career shape is **T-shaped**: the horizontal bar represents broad fluency across HTTP, SQL, Git, and OS basics, while the vertical bar represents deep mastery in one chosen domain. You solve hard niche problems without being blind to the rest of the system.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kariyerinin başında Full-Stack projelerle tüm katmanları tanımak istediğinde veya şirket 20+ mühendise ulaşıp net sahiplik sınırları (Ownership) gerektirdiğinde uzmanlık rollerine ayır.',
          en: 'Embrace Full-Stack breadth early in your career or in small startups; split into dedicated Frontend/Backend/SRE/Data tracks once team size and domain depth create clear bottlenecks.',
        },
        avoidWhen: {
          tr: '5 kişilik bir erken aşama ekipte "Ben sadece Kubernetes’e bakarım, API yazmam" diyerek yapay rol duvarları örmekten kaçın; küçük ekipte teslim hızı esneklik ister.',
          en: 'Avoid rigid role silos in tiny teams—forbidding a Backend dev from tweaking CSS or an infra fix slows delivery to a crawl.',
        },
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
        tr: 'Tek başına 500 satırlık bir proje yazmak kolaydır; çünkü her değişkenin nerede olduğunu ve neden oraya konduğunu zaten aklında tutarsın. Ama 20 veya 100 mühendisin aynı kod tabanında 5 yıl boyunca birbirinin işini bozmadan çalışması için ortak alışkanlıklar şarttır.\n\n**Mühendislik Kültürü (Engineering Culture)**, bu ortak çalışma kurallarının bütünüdür. Kodun ana projeye girmeden önce başkası tarafından okunmasını, büyük kararların önce kâğıda dökülmesini ve bir hata yaşandığında "kimin suçu?" demek yerine sistemin nasıl daha güvenli hale getirileceğini konuşmayı içerir.\n\nSağlıklı bir kültürde bilgi tek bir kıdemli kişinin kafasına hapsolmaz. Yeni başlayan bir mühendis bile ilk haftasında güvenli korkuluklar sayesinde canlı sisteme güvenle kod gönderebilir ve herkes birbirinin kodundan öğrenir.',
        en: 'Writing 500 lines of code solo is straightforward because the entire mental map lives in your head. Getting 20 or 100 engineers to edit the same codebase for five years without breaking each other’s work requires shared team habits.\n\n**Engineering Culture** is that operating system for people. It relies on reviewing changes before merging, sketching designs in writing before heavy coding, budgeting time to clean up messy shortcuts, and treating production outages as learning opportunities rather than witch hunts.\n\nIn a healthy culture, knowledge isn’t trapped in one veteran’s head. Even a new hire can ship safely in week one because automated checks, clear docs, and constructive teammates act as guardrails.',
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
        tr: '**Temel Mekanizma (4 Kültür Taşı):** Yüksek performanslı yazılım ekipleri dört pratik üzerine oturur: 1) Küçük ve yapıcı **Kod İncelemesi (Code Review / PR)**, 2) Kodlamadan önce fikir birliği sağlayan **Tasarım Belgeleri (RFC / Design Docs)**, 3) Planlı **Teknik Borç (Technical Debt)** temizliği ve 4) Suçlayıcı olmayan **Kesinti Analizi (Blameless Postmortem)**.\n\n**Perde Arkasında İşleyiş:** Büyük bir özellik geldiğinde önce 1–2 sayfalık bir RFC yazılır; böylece yanlış mimariyi haftalarca kodladıktan sonra değil, 30 dakikalık okumayla en başta yakalarsın. Ardından iş 150–250 satırlık küçük PR’lara bölünür; her PR otomatik testlerden ve en az bir takım arkadaşının onayından geçer.\n\n**Ölçek ve İnsan Faktörü:** Kültür, **Otobüs Faktörü (Bus Factor)** riskini düşürür (tek bir kişi ayrılınca ekibin kilitlenmesini önler). Bir kesinti yaşandığında insanları cezalandırmak yerine sisteme otomatik koruma (örneğin veritabanı silme kilidi veya hız limiti) eklemek uzun vadede hızı artırır.',
        en: '**Core Mechanism (Four Pillars):** High-performing engineering teams share four concrete habits: small constructive **Pull Requests**, pre-code **Design Docs (RFCs)**, explicit **Technical Debt** repayment, and **Blameless Postmortems** after incidents.\n\n**Under the Hood Workflow:** Before writing heavy code for a major change, an author shares a short RFC to align on goals and rejected options. Implementation then moves in focused 150–250 line PRs backed by automated tests, spreading context naturally across reviewers.\n\n**Scale & Practical Impact:** Healthy culture lowers the **Bus Factor** (preventing critical knowledge from living in just one person’s head) and builds psychological safety. When outages happen, teams fix missing guardrails—like deploy confirmations or canary checks—instead of blaming individuals who will then hide future mistakes.',
      },
      whenToUse: {
        useWhen: {
          tr: 'İki veya daha fazla mühendisin aynı kod tabanını paylaştığı ve ürünün birkaç aydan uzun süre yaşayacağı her ekipte bu pratikleri hafif ve net biçimde uygula.',
          en: 'Adopt lightweight code reviews, short design notes, and blameless retros as soon as two or more engineers share a long-lived codebase.',
        },
        avoidWhen: {
          tr: '48 saatlik bir hackathon prototipinde veya tek kişilik deneysel bir script’te resmi RFC toplantıları ve çoklu onay kuralları koyarak üretimi kilitleme.',
          en: 'Avoid heavy RFC committees or multi-approver gates for throwaway 48-hour hackathon prototypes or solo scratch scripts.',
        },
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
        tr: 'Birçok bilgisayar mühendisliği öğrencisi veri yapılarını ve algoritmaları iyi bilir ama gerçek bir şirkette terminale düşünce veya canlı sunucuda bir şey yavaşlayınca eli ayağı dolaşır. Çünkü üniversite müfredatında genellikle "işini 10 kat hızlandıran günlük alet çantası" pek öğretilmez.\n\n**Geliştirici Araç Ekosistemi (Developer Tooling)** — literatürde sıkça *"Missing Semester"* (Eksik Dönem) diye anılır — bir marangozun keskin testeresi, metresi ve su terazisi gibidir. Metin tabanlı **Terminal / Komut Satırı (CLI)** ile binlerce dosyayı saniyede taramayı, **CI/CD** robotlarıyla kodu otomatik test edip yayınlamayı kapsar.\n\nAyrıca bir hata çıktığında tahmin yürütmek yerine sistemin nabzını ölçen **Gözlemlenebilirlik (Observability)** panellerini ve kodun içini canlı izleyen **Hata Ayıklayıcı (Debugger)** araçlarını kullanmayı da içerir. Bu araçlara hakim olduğunda hem daha az yorulursun hem de sorunları dakikalar içinde çözersin.',
        en: 'Many CS students master algorithms yet feel lost when dropped into a Linux terminal or asked why a live server suddenly slowed down. Traditional classes rarely teach the practical daily toolkit—often nicknamed **"The Missing Semester."**\n\n**Developer Tooling** is like a master carpenter’s power tools and laser level: fluent **Terminal / CLI** usage to inspect files without clicking around, automated **CI/CD** pipelines to test and ship code reliably, live **Observability** dashboards to see inside running systems, and step-by-step **Debuggers**.\n\nInstead of guessing blindly when something breaks, these tools let you measure, isolate, and fix root causes in minutes—compounding your speed across every project you touch.',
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
        tr: '**Temel Mekanizma (Dört Araç Ailesi):** Profesyonel geliştirici iş akışı dört birbirine bağlı araç ailesi üzerinde yükselir: 1) Komut satırı ve kabuk otomasyonu (**CLI / Shell**), 2) Sürekli entegrasyon ve kademeli dağıtım (**CI/CD**), 3) Canlı sistem izleme (**Observability: Logs, Metrics, Traces**) ve 4) Sistematik **Debugging & Profiling**.\n\n**Perde Arkasında Adım Adım Akış:** Geliştirici yerelde **Debugger** veya hızlı testlerle kodu doğrular; kodu **Git** ile gönderdiğinde **CI** robotu temiz bir konteynerde tüm testleri ve tip kontrollerini çalıştırır. **CD** aşaması yeni sürümü önce trafiğin küçük bir kısmına (**Canary**) açarken **Observability** araçları hata oranını ve `p99` gecikmesini izler.\n\n**Ölçek ve Pratik Etki:** Küçük bir betikte `print()` ile hata aramak idare edebilir; ancak 50 sunuculu dağılmış bir sistemde yapısal JSON logları, **Flamegraph (Alev Grafiği)** CPU profilleri ve dağıtık izleme (**Tracing**) olmadan darboğazları bulmak neredeyse imkânsızdır.',
        en: '**Core Mechanism (Four Tool Families):** Daily engineering productivity rests on four integrated pillars: 1) **Shell & CLI** composability (`rg`, `jq`, `ssh`, pipes), 2) automated **CI/CD** and safe progressive rollouts, 3) unified **Observability** (Logs, Metrics, Traces), and 4) scientific **Debugging & Profiling**.\n\n**Under the Hood Flow:** You build locally using step-through debuggers and unit tests, then push to Git. A clean **CI** runner verifies lint, types, and tests; **CD** gradually shifts live traffic while **Metrics** and **Traces** watch tail latency (`p99`) and error spikes.\n\n**Scale & Practical Impact:** Printing debug lines works in a 50-line script, yet across dozens of cloud containers you need structured logs, **CPU Flamegraphs**, and distributed tracing to pinpoint bottlenecks without guessing.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tekrarladığın her manuel adımı (test çalıştırma, log arama, sunucuya dosya kopyalama) otomatize etmek ve canlı sistemlerde tahmine dayalı hata aramayı bitirmek istediğinde bu araçları standartlaştır.',
          en: 'Standardize CLI automation, CI gates, and structured telemetry on every project that runs beyond your local laptop or has more than one contributor.',
        },
        avoidWhen: {
          tr: 'Tek seferlik 10 satırlık bir veri dönüştürme betiği için karmaşık bir Kubernetes CI/CD ve Tam Observability yığını kurmaya kalkışma; aracın maliyeti işin kendisinden büyük olmamalıdır.',
          en: 'Avoid installing heavy observability suites or complex CI pipelines for a one-off 10-line local script where setup takes longer than the task.',
        },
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
        tr: 'Bir uygulamanın kendi bilgisayarında sorunsuz çalışması güzeldir ama kolaydır; çünkü orada tek kullanıcı sensin, internetin kesilmez ve ay sonunda elektrik faturanı düşünmezsin. Gerçek kullanıcıların önüne çıkan canlı ortam (**Production**) ise bambaşka sorular sorar.\n\nÖrneğin: "Günde 1 milyon kullanıcı girerse kaç sunucu ve ne kadar disk alanı gerekecek?", "Sistem ayda en fazla kaç dakika kapalı kalabilir?", "Ödeme veya giriş sistemini sıfırdan kendimiz mi yazmalıyız yoksa hazır bir servis mi kiralamalıyız?"\n\n**Üretim Gerçekleri & Mühendislik Ekonomisi**, kodu sadece "çalışır" halde bırakmayıp onu finansal olarak mantıklı, yasal olarak uyumlu (lisanslar) ve kullanıcıya verdiği sözü tutacak kadar güvenilir hale getirme bakış açısıdır.',
        en: 'Running an app for a single user on your laptop is forgiving—there are no traffic surges, surprise cloud bills, or angry customers. **Production** is the real world where engineering meets economics, uptime promises, and legal rules.\n\nReal teams constantly ask practical questions: "How many gigabytes per day will 1 million users create?", "How many minutes of downtime breaks our customer contract?", and "Should we spend three months building billing ourselves or pay for an existing service?"\n\nAdopting a production mindset means weighing server costs, developer time, reliability targets, and open-source licenses before writing thousands of lines of code.',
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
        tr: '**Temel Mekanizma (Üç Ekonomik Ekseni):** Üretim mühendisliği üç somut karar etrafında döner: 1) **Kaba Kapasite Tahmini (Back-of-the-Envelope Estimation)**, 2) **SLI / SLO / SLA Güvenilirlik Sözleşmeleri** ve 3) **Kendin Yap vs Satın Al (Build vs Buy)** ile **Açık Kaynak Lisans Hijyeni**.\n\n**Perde Arkasında Hesaplama:** Yeni bir özellik tasarlanırken önce saniyedeki istek sayısı (**QPS**), zirve yük (**Peak QPS**) ve 5 yıllık disk büyümesi kabaca hesaplanır. Ardından bu sistemin ne kadar süre ayakta kalması gerektiği (%99.9 gibi bir **SLO**) ve kalan **Hata Bütçesi (Error Budget)** belirlenir.\n\n**Ölçek ve Stratejik Etki:** Her projede mühendislik saati en pahalı kaynaktır. Ürünün rekabet avantajı olmayan yan işleri (kimlik doğrulama, e-posta, ödeme) hazır servislerle çözmek; buna karşın çekirdek iş mantığını **MIT / Apache 2.0** gibi ticari uyumlu kütüphanelerle içeride sahiplenmek şirketin hem hızını hem kârlılığını korur.',
        en: '**Core Mechanism (Three Economic Pillars):** Production engineering balances three hard constraints: 1) **Back-of-the-Envelope Capacity Math** (QPS, bandwidth, storage), 2) **SLI / SLO / SLA Reliability Contracts** with **Error Budgets**, and 3) **Build vs Buy** plus **Open-Source Licensing**.\n\n**Under the Hood Decision Flow:** Before building, engineers estimate average and peak requests per second along with multi-year storage needs. They then set realistic internal reliability targets (e.g., 99.9% **SLO**, leaving ~43 minutes/month of Error Budget for safe deploys) and audit third-party dependencies to ensure licenses like **AGPL** do not create legal exposure.\n\n**Scale & Practical Impact:** Engineering hours are usually costlier than servers. Renting commodity infrastructure (payments, auth, email) lets small teams focus their finite time on unique product differentiation while avoiding premature distributed infrastructure.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yeni bir ürün mimarisi tasarlarken, bulut bütçesi planlarken veya üçüncü parti bir kütüphane/SaaS seçerken daha ilk günden bu ekonomik çerçeveyi uygula.',
          en: 'Apply capacity math, SLO scoping, and Build-vs-Buy checks at the start of any new product architecture, cloud budget review, or vendor selection.',
        },
        avoidWhen: {
          tr: 'Öğrenme amaçlı kişisel bir hobi projesinde sırf deneyim kazanmak için kendi mini auth veya veritabanı motorunu yazıyorsan "Build vs Buy" kuralını katı uygulama; öğrenme hedefi ticari hızdan farklıdır.',
          en: 'Don’t let Build-vs-Buy stop you from building toy auth or mini engines in personal learning projects where educational depth—not shipping speed—is the goal.',
        },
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
        tr: 'Yazılım dünyasında neredeyse her iki yılda bir "Eski yöntemler öldü, artık herkes buna geçiyor!" rüzgârı eser. Sosyal medyada bir gün mikroservisler, ertesi gün sunucusuz (Serverless) yapılar veya "artık kod yazmaya gerek yok" manşetleri parlar.\n\nDeneyimli bir mühendis bu rüzgâra kapılmaz; her yeni trend karşısında sakin kalıp şu soruyu sorar: **"Bu araç veya mimari benim şu an gerçekten yaşadığım bir darboğazı mı çözüyor, yoksa küçük bir projeye gereksiz bakım yükü mü ekliyor?"**\n\nGerçek teknoloji dönüşümleri gürültülü sloganlardan ziyade sessizce verimlilik getiren alışkanlıklarda gizlidir: yapay zekâ araçlarını sıkı testlerle birleştirmek ve karmaşık bulut yapıları yerine sade, hesaplı mimarilere dönmek gibi.',
        en: 'Every couple of years, the tech world declares that old tools are dead and everyone must rewrite everything in the newest trend. One season it is forty microservices, the next it is serverless edge functions or claims that human engineers are obsolete.\n\nSeasoned engineers filter hype from signal by asking one grounded question: **"Does this shift solve a real bottleneck we actually face, or does it just add operational complexity we have to maintain at 3 AM?"**\n\nTrue industry shifts happen quietly where economics and productivity meet—such as pairing AI coding assistants with strict automated verification, and moving away from inflated cloud sprawl back toward simple, cost-aware architectures.',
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
        tr: '**Temel Mekanizma (İki Kalıcı Dönüşüm):** Gürültünün ötesinde modern yazılım mühendisliğini gerçekten dönüştüren iki ana akım vardır: **Yapay Zekâ Destekli Mühendislik (AI-Assisted Engineering)** ve **Bulut Maliyet Bilinciyle Sadelik Dönüşü (FinOps & Simplicity)**.\n\n**Perde Arkasında Gerçek Etki:** AI ajanları tekrarlı şablon kodları saniyeler içinde üretir; ancak üretilen kodda gizli güvenlik açıkları, yanlış kütüphane varsayımları ve mimari dağınıklık riski artar. Bu yüzden kıdemli mühendislerin değeri kod yazma hızında değil, **kod okuma, otomatik test tasarlama ve sistem sınırlarını çizme** becerisinde katlanır.\n\n**Ölçek ve Sadelik Dengesi:** Öte yandan büyük şirketlerde bile gereksiz dağıtık ağ çağrılarından (**RPC/JSON serileştirme vergisi**) ve dev Kubernetes kümelerinden kaçıp **Modüler Monolit** artı iyi indekslenmiş tek bir **PostgreSQL** sunucusuna dönen ekipler hem geliştirme hızını artırıyor hem bulut faturasını %50–70 düşürüyor.',
        en: '**Core Mechanism (Two Lasting Shifts):** Beneath the social media noise, two genuine forces reshape modern engineering: **AI-Assisted Engineering** and **FinOps-Driven Architectural Simplicity**.\n\n**Under the Hood Impact:** AI assistants make generating boilerplate and CRUD endpoints nearly free, yet they also increase the risk of subtle logic bugs, insecure defaults, and bloated diffs. Consequently, core engineering leverage shifts toward **architectural framing, rigorous code review, and automated test suites**.\n\n**Scale & Simplicity Balance:** Meanwhile, rising cloud bills pushed teams away from premature microservice sprawl. Returning to **Modular Monoliths** backed by well-indexed single-node **PostgreSQL** eliminates network serialization overhead, slashes latency, and often cuts cloud infrastructure costs by 50–70% without sacrificing scale.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yeni bir teknoloji veya trendi değerlendirirken "Bu araç ekip hızımızı ölçülebilir biçimde artırıyor mu ve bakım maliyetini düşürüyor mu?" sorusuna evet yanıtı aldığında benimse.',
          en: 'Adopt new industry tools or AI workflows when they measurably cut cycle time or cloud waste and pass strict verification checks.',
        },
        avoidWhen: {
          tr: 'Bir teknolojiyi sırf özgeçmişinde havalı dursun diye (**Resume-Driven Development**) veya büyük teknoloji devleri kullanıyor diye kendi küçük/orta ölçekli projenin çekirdeğine sokmaktan kaçın.',
          en: 'Avoid adopting bleeding-edge distributed tech merely for resume appeal (**Resume-Driven Development**) or mimicking hyperscaler complexity at startup scale.',
        },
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
        tr: 'Bir telefon veya web uygulamasını açtığında gördüğün her düğme, form, grafik ve akıcı sayfa geçişi **Ön Yüz (Frontend)** veya **Mobil** mühendisinin eseridir. Onların temel görevi, kullanıcının ekranda ne yapacağını hiç düşünmeden anlamasını ve arayüzün takılmadan tepki vermesini sağlamaktır.\n\nSen o ekrandaki "Ödeme Yap" düğmesine bastığın anda bayrak **Arka Yüz (Backend)** mühendisine geçer. Backend kullanıcının ekranında görünmez ama arka plandaki sunucuda çalışır: şifreni doğrular, hesabında bakiye olup olmadığını kontrol eder, parayı düşer ve faturayı veritabanına kaydeder.\n\nBu iki taraf birbirinden kopuk değildir; birbiriyle **API (Uygulama Programlama Arayüzü)** dediğimiz ortak sözleşmeler üzerinden haberleşir. Bir restoranda salon ile mutfağın sipariş fişiyle anlaşması gibi, Frontend ile Backend de JSON veri paketleriyle konuşur.',
        en: 'Whenever you open an app or website, every button, input box, chart, and smooth transition is built by **Frontend** or **Mobile** engineers. Their goal is to make interfaces intuitive, accessible across dozens of screen sizes, and snappy under your fingers.\n\nThe moment you tap "Pay Now," the baton passes to **Backend** engineering. Running silently on remote servers, the backend verifies your login token, checks your account balance, enforces security rules, and writes the transaction safely into a database.\n\nThese roles communicate across well-defined **APIs** (typically HTTP JSON or gRPC). Much like waiters passing clear order tickets to a kitchen, Frontend and Backend collaborate around strict data contracts.',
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
        tr: '**Temel Mekanizma (İstemci vs Sunucu Sorumluluğu):** **Frontend** tarayıcıda çalışan durum yönetimini (**State Management**), bileşen ağacını yeniden çizme performansını, **Core Web Vitals** (LCP, INP gibi hız metrikleri) değerlerini ve ekran okuyucu uyumlu erişilebilirliği (**Accessibility / a11y**) yönetir.\n\n**Perde Arkasında Sunucu & Mobil Detayları:** **Backend** mühendisleri REST, GraphQL veya gRPC API sözleşmelerini tasarlar, kimlik doğrulama ve yetkilendirme (**AuthN / AuthZ**) uygular, veritabanı indekslerini hızlandırır ve ağır işleri arka plan kuyruklarına (**Message Queues**) aktarır. **Mobil** mühendisliği bunlara ek olarak pil tüketimini, zayıf hücresel bağlantıyı, çevrimdışı önbellek senkronizasyonunu ve App Store / Play Store onay süreçlerini yönetir.\n\n**Güvenlik Sınırı ve Ölçek Etkisi:** İstemci tarafındaki (tarayıcı veya telefon) her kod kullanıcı tarafından incelenebilir ve değiştirilebilir. Bu nedenle fiyat hesaplama, yetki kontrolü ve veri doğrulama gibi kritik kurallar Frontend’de sadece kullanıcıya hızlı geri bildirim vermek için gösterilir; gerçek doğrulama mutlaka sunucu tarafında (**Backend**) yeniden yapılır.',
        en: '**Core Mechanism (Client vs Server Split):** **Frontend** engineers manage client **State Synchronization**, browser rendering pipelines, **Core Web Vitals** (page load and interaction latency), and keyboard/screen-reader **Accessibility (a11y)**.\n\n**Under the Hood Across Tiers:** **Backend** engineers design **REST/GraphQL/gRPC** contracts, enforce authentication and permissions, prevent N+1 SQL bottlenecks, and offload slow tasks to background queues. **Mobile** engineers layer on battery budgets, flaky cellular retries, offline local-first databases, and multi-day app-store review cycles.\n\n**Security Boundary & Practical Impact:** Any code running inside a browser or phone can be inspected or forged by an attacker. Client-side validation is strictly for instant UX feedback; every price, quota, and permission rule must be re-verified authoritatively on the **Backend**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kullanıcı etkileşimli web veya mobil ürünlerde arayüz karmaşıklığı ile sunucu veri güvenliği arasında net bir API sınırı çizmek gerektiğinde rol ve katmanları bu şekilde ayır.',
          en: 'Split Frontend/Mobile and Backend responsibilities whenever building interactive user products that need crisp UX responsiveness backed by secure server state.',
        },
        avoidWhen: {
          tr: 'Sadece iç ekip için basit bir veri tablosu veya sunucuda üretilen statik HTML raporu gerektiğinde ağır bir tek-sayfa uygulama (SPA) + ayrı API mimarisi kurmaktan kaçın.',
          en: 'Avoid spinning up a heavy client-side SPA plus separate API layer when simple server-rendered HTML or an internal admin tool suffices.',
        },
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
        tr: 'Bir yazılım mühendisi harika bir özellik kodladı diyelim. Peki bu kod kendi kendine yüzlerce bulut sunucusuna nasıl gidecek, akşam maç saatinde trafik 10 katına çıkınca yeni sunucular nasıl otomatik açılacak ve bir disk dolmaya başladığında gece yarısı birileri nasıl haberdar edilecek?\n\nİşte **DevOps**, **SRE (Site Güvenilirlik Mühendisliği)** ve **Platform Mühendisliği** tam olarak bu soruları çözer. Onların işi tek tek ürün ekranı çizmek değil; yazılımın geliştirici bilgisayarından canlı ortama güvenle akmasını sağlayan otoyolu ve güvenlik ağını inşa etmektir.\n\nBu roller sayesinde ürün ekipleri "sunucu ayarı bozuldu mu, sertifika süresi doldu mu" diye korkmadan hızlıca yeni özellik geliştirmeye odaklanabilir.',
        en: 'Suppose a developer finishes writing a great feature. How does that code safely reach 100 cloud servers, spin up extra capacity when evening traffic jumps 10x, and warn someone before a full disk crashes the site?\n\n**DevOps**, **SRE (Site Reliability Engineering)**, and **Platform Engineers** solve that invisible operational puzzle. Instead of building user-facing buttons, they automate the paved highway that takes code from a laptop commit to resilient, monitored production servers.\n\nWith strong platform and reliability teams in place, product engineers can ship updates dozens of times a day without fearing manual server configuration errors.',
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
        tr: '**Temel Mekanizma (Kod Olarak Altyapı — IaC):** Modern bulut ortamları AWS veya Google Cloud panelinden elle tıklayarak değil, **Infrastructure as Code (IaC)** araçlarıyla (Terraform, OpenTofu, Pulumi) sürüm kontrollü metin dosyaları olarak tanımlanır. Böylece test ortamı ile canlı ortam birebir aynı şablondan kurulur.\n\n**Platform vs SRE Ayrımı:** **Platform Mühendisleri**, diğer geliştiricilerin kendi başlarına veritabanı veya servis açabilmesi için **"Altın Yollar" (Golden Paths / Internal Developer Platform)** ve CI/CD şablonları hazırlar. **SRE** ekipleri ise yazılımı mühendislik gözüyle işletir: erişilebilirlik hedeflerini (**SLO**), hata bütçelerini (**Error Budget**), otomatik ölçeklemeyi (**Autoscaling**) ve kesinti müdahale rehberlerini (**Runbooks**) yönetir.\n\n**Ölçek ve Dayanıklılık Etkisi:** Elle kurulan sunuculara **Kar Tanesi Sunucu (Snowflake Server)** denir; çünkü içinde ne yüklü olduğunu kimse tam bilmez ve çöktüğünde yenisi kurulamaz. Konteynerler, değişmez imajlar (Immutable Images) ve IaC ile her sunucu saniyeler içinde sıfırdan üretilebilir hale gelir.',
        en: '**Core Mechanism (Infrastructure as Code):** Modern teams never click through cloud web consoles to build production networks. Using **IaC** tools like Terraform or Pulumi, servers, firewalls, and databases live as versioned code files—guaranteeing staging and production match identically.\n\n**Platform vs SRE Split:** **Platform Engineers** reduce cognitive load for product teams by providing self-service **Internal Developer Platforms (IDPs)** and paved CI/CD templates. **SREs** apply software engineering to operations: enforcing **SLOs**, tracking **Error Budgets**, tuning autoscaling policies, and automating recovery runbooks.\n\n**Scale & Practical Impact:** Hand-tweaked **Snowflake Servers** break unpredictably and take days to rebuild. Combining immutable container images with declarative IaC lets fleets recover or scale across regions in minutes with full audit history.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla ortam (Staging/Prod) yönettiğinde, ekip büyüyüp manuel deploy hataları arttığında veya yüksek erişilebilirlik hedefleri gerektiğinde IaC ve özel DevOps/SRE pratiklerine geç.',
          en: 'Invest in IaC, self-service platform tooling, and dedicated SRE practices once managing multiple environments, frequent deploys, or strict uptime SLAs.',
        },
        avoidWhen: {
          tr: 'Henüz ürün-pazar uyumu arayan 2 kişilik bir erken aşama üründe özel Kubernetes operatörleri ve karmaşık iç portallar yazma; yönetilen PaaS (Vercel, Render, Fly.io) ile başla.',
          en: 'Avoid building bespoke Kubernetes platforms for a 2-person pre-launch MVP—lean on managed PaaS platforms until traffic or compliance demands custom infra.',
        },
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
        tr: 'Yapay zekâ ve veri denince birçok kişi herkesin sıfırdan dev sinir ağları eğittiğini sanır; oysa şirketlerde bu ekosistem üç net role ayrılır. Uygulamadan akan dağınık tıklama ve ödeme kayıtlarını temizleyip düzenli tablolara dönüştüren kişi **Veri Mühendisi (Data Engineer)**dir.\n\nBu temiz veriyi veya şirket belgelerini alıp büyük dil modellerine (**LLM**) bağlayan, arama destekli üretim (**RAG**) ve akıllı ajan özellikleri kuran kişi ise **Yapay Zekâ Mühendisi (AI Engineer)**dir. O, modelin hızlı, ucuz ve doğru cevap vermesinden sorumludur.\n\nBütün bu verilerin ve yapay zekâ kapılarının kötü niyetli kişilere karşı kilitli kalmasını, kişisel verilerin sızmamasını ve yetkisiz erişimlerin engellenmesini sağlayan koruyucu ise **Güvenlik Mühendisi (Security / AppSec Engineer)**dir.',
        en: 'Data and AI work in real companies is rarely just training neural networks from scratch. Instead, three distinct roles work hand in hand. **Data Engineers** collect messy clickstreams, logs, and payment records and turn them into clean, trustworthy tables.\n\n**AI Engineers** take that curated data and connect frontier **Large Language Models (LLMs)** into real products—building semantic search (**RAG**), tool-calling agents, and automated quality checks so answers stay fast, accurate, and affordable.\n\nMeanwhile, **Security Engineers (AppSec)** guard the entire pipeline, ensuring sensitive customer data stays masked, prompt injections are blocked, and every API enforces strict permissions.',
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
        tr: '**Temel Mekanizma (Veri Temeli & Model Entegrasyonu):** **Data Engineering** tarafında ham olaylar (**Events**) Airflow gibi zamanlayıcılarla çekilir, **dbt** ile SQL dönüşümlerinden geçer ve **BigQuery, Snowflake veya ClickHouse** gibi sütun tabanlı (**Columnar**) veri ambarlarında modellenir.\n\n**Perde Arkasında AI & Güvenlik Pratikleri:** **AI Engineering** prompt mühendisliğinden çok sistem tasarımıdır: belgeler parçalara bölünüp vektör veritabanlarına indekslenir (**RAG**), çıktıların JSON şemasına uyması zorlanır ve her güncellemede en az 50–100 senaryoluk otomatik **Değerlendirme Setleri (Evals)** çalıştırılır. **AppSec** ise tehdit modelleme (**Threat Modeling**), statik kod güvenlik taraması (**SAST**), gizli anahtar yönetimi ve en az yetki ilkesiyle (**Least-Privilege IAM**) açıkları kapatır.\n\n**Ölçek ve Maliyet Dengesi:** Sıfırdan özel bir dil modeli eğitmek milyonlarca dolar ve dev GPU kümeleri gerektirir. Ekiplerin %95’i için temiz veri boru hattı, güçlü Eval testleri ve sıkı güvenlik korkulukları kurmak çok daha yüksek ürün değeri üretir.',
        en: '**Core Mechanism (Data Backbone & Model Wiring):** **Data Engineering** orchestrates **ETL/ELT** pipelines with tools like Airflow and **dbt**, transforming raw events into tested analytical models inside columnar warehouses (**BigQuery, Snowflake, ClickHouse**).\n\n**Under the Hood in AI & Security:** **AI Engineering** treats LLMs as unreliable components that need engineering rigor: chunking documents for **RAG** retrieval, enforcing typed JSON outputs, caching embeddings, and gating every prompt change behind automated **Eval** suites of 50–100+ real test cases. **AppSec** adds **Threat Modeling**, automated **SAST** dependency scans, PII redaction, and **Least-Privilege IAM** policies.\n\n**Scale & ROI Impact:** Training proprietary foundation models costs millions in GPU compute. For 95% of companies, clean data hygiene, measurable Evals, and defense-in-depth security deliver far greater return.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Analitik kararlar ham uygulama veritabanını kilitlemeye başladığında Data Engineering’e; ürün içine güvenilir LLM/RAG özellikleri eklerken Eval odaklı AI Engineering’e; hassas veri veya ödeme işlerken baştan AppSec’e yatırım yap.',
          en: 'Invest in Data pipelines when analytics slows down prod DBs, adopt Eval-driven AI Engineering for LLM features, and embed AppSec from day one when handling PII or payments.',
        },
        avoidWhen: {
          tr: 'Günde yalnızca birkaç bin satır verin varken dev Spark/Airflow kümeleri kurmaktan veya birkaç hafta içinde denenebilecek basit bir kural tabanlı filtre yerine pahalı bir LLM ajanı koymaktan kaçın.',
          en: 'Avoid spinning up heavy Airflow/Spark clusters for a few megabytes of data, or using expensive LLM calls where deterministic SQL or regex solves the problem in 1 ms.',
        },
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
        tr: 'Bir makale veya e-posta yazdığında kendi yazım hatalarını çoğu zaman fark etmezsin; çünkü beynin o cümlede ne demek istediğini zaten bilir ve boşlukları zihninde tamamlar. Başka biri metni okuduğunda ise mantık kopukluğunu saniyesinde yakalar.\n\nYazılımda da **Pull Request (PR)** ve **Kod İnceleme (Code Review)** tam olarak bu mantıkla çalışır. Değişikliğini ana koda (`main` dalına) birleştirmeden önce takım arkadaşlarına "Şu problemi böyle çözdüm, bir göz atar mısınız?" diye açtığın bir inceleme durağıdır.\n\nBuradaki amaç birbirine not vermek veya egoları yarıştırmak değildir. İki çift gözle gözden kaçan kenar durumları (Edge Cases) erken yakalamak, kodun okunabilirliğini artırmak ve ekip içindeki herkesin sistemin nasıl değiştiğinden haberdar olmasını sağlamaktır.',
        en: 'Authors rarely catch their own typos because their brain already knows what they meant to write and auto-fills missing words. A fresh reader spots an awkward sentence or logic gap in seconds.\n\nIn software teams, a **Pull Request (PR)** and **Code Review** serve that exact role. Before merging your edits into the shared `main` branch, you open a PR asking teammates to read the diff and verify the logic.\n\nGood code review is never about ego or grading teammates. It is a collaborative safety net that catches subtle edge cases before production, keeps style consistent, and spreads knowledge of how the codebase evolves.',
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
        tr: '**Temel Mekanizma (Küçük ve Odaklı Farklar):** Sağlıklı bir PR ideali ~150–300 satır aralığında, tek bir amaca odaklanan ve otomatik testlerle desteklenen değişikliktir. PR açıklaması yalnızca "Ne değişti?" sorusunu değil, **"Neden bu yaklaşım seçildi ve nasıl test edildi?"** sorusunu yanıtlar.\n\n**Perde Arkasında İnceleme Disiplini:** Deneyimli bir inceleyici önce otomasyonun işini (format, lint, tip kontrolü) robotlara bırakır, ardından mimari sınırlara, yarış koşullarına (**Race Conditions**), hata yönetimine ve güvenliğe odaklanır. Kişisel stil tercihlerini (`nit:` ön ekiyle) engelleyici gerçek hatalardan (`blocking:`) net biçimde ayırır ve daima **kodu eleştirir, yazarı değil**.\n\n**Ölçek ve Hız Etkisi:** 1.500 satırlık dev bir PR açıldığında inceleyen kişi yorulur ve detayları okuyamadan `"LGTM"` (Looks Good To Me) yazıp geçer. Buna karşılık büyük işleri küçük **Yığılmış PR’lara (Stacked PRs)** bölmek hem inceleme süresini saatlerden dakikalara indirir hem de hata yakalama oranını katlar.',
        en: '**Core Mechanism (Small, Focused Diffs):** High-leverage PRs stay compact (ideally 150–300 lines), target a single logical concern, and include tests. A crisp description explains *why* the change was structured this way and how it was verified.\n\n**Under the Hood Review Craft:** Effective reviewers let automated linters and formatters handle whitespace debates so human attention goes straight to edge cases, concurrency races, error handling, and security boundaries. Reviewers clearly label optional style tweaks (`nit:`) separately from true blockers, and always critique the code—never the author.\n\n**Scale & Flow Impact:** A 1,500-line monster PR causes reviewer fatigue, leading to rubber-stamped `"LGTM"` approvals over hidden bugs. Splitting large features into small, sequential **Stacked PRs** keeps turnaround fast and bug detection high.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Ekipçe paylaşılan her ana kod dalında (`main`) PR incelemesini zorunlu kıl; özellikle veri modeli, kimlik doğrulama ve ödeme gibi kritik değişikliklerde mutlaka ikinci bir göz onayı al.',
          en: 'Require peer PR reviews on every shared production branch—especially for database migrations, auth, billing, and public API changes.',
        },
        avoidWhen: {
          tr: 'Sadece bir belgedeki bariz yazım hatasını düzeltirken veya canlıda sistemi kurtaran acil bir geri alma (Rollback) yaparken 24 saatlik resmi onay kuyruğu bekleyip akışı tıkamaktan kaçın.',
          en: 'Avoid blocking trivial typo fixes or emergency production rollbacks behind slow multi-reviewer queues; use post-merge review when seconds matter.',
        },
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
        tr: 'İki hafta boyunca geceni gündüzüne katıp harika görünen bir özellik kodladığını hayal et. Demo gününde ekibinden biri çıkıp "Ama müşterilerimizin yarısı uçakta çevrimdışı çalışıyor, bu çözüm orada hiç çalışmaz!" diyor. Bütün emeğin ve iki haftan bir anda boşa gider.\n\n**Tasarım Belgesi (Design Doc)** veya **RFC (Request for Comments — Yorum Talebi)** tam bu pişmanlığı önlemek için vardır. Daha tek satır ağır kod yazmadan önce 1–2 sayfalık kısa bir not kaleme alırsın: "Çözeceğimiz sorun şu, düşündüğüm iki alternatif bunlar, şu sebeple ikinci yolu öneriyorum" deyip ekip arkadaşlarından erken görüş alırsın.\n\nAyrıca büyük mimari seçimlerin (örneğin neden MongoDB yerine PostgreSQL seçildiği) kalıcı olarak kaydedildiği kısa belgelere **ADR (Architecture Decision Record)** denir. Böylece 1 yıl sonra ekibe katılan yeni biri aynı tartışmayı sıfırdan açmak zorunda kalmaz.',
        en: 'Imagine coding tirelessly for two weeks, only to hear during demo day: "Half our users are offline on airplanes—this design completely breaks for them!" Two weeks of careful engineering instantly go in the trash.\n\nA **Design Doc** or **RFC (Request for Comments)** stops that waste before it starts. Before writing heavy production code, you spend a few hours writing 1–2 clear pages explaining the problem, the realistic options you compared, and why you recommend one path—inviting teammates to poke holes early.\n\nOnce a major architectural decision is settled (such as choosing PostgreSQL over MongoDB), teams often store a concise summary right inside the Git repo as an **ADR (Architecture Decision Record)** so future hires understand *why* things were built that way.',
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
        tr: '**Temel Mekanizma (Kısa RFC Anatomisi):** İyi bir tasarım belgesi roman uzunluğunda olmaz; genellikle 5 net bölümden oluşur: 1) **Bağlam & Hedefler (Goals)**, 2) **Kapsam Dışı Olanlar (Non-Goals)** — yani şu aşamada neyi *bilerek* çözmeyeceğimiz, 3) **Önerilen Mimari & Veri Akışı**, 4) **Düşünülen Alternatifler (Alternatives Considered)** ve 5) **Riskler, Maliyet & Geri Alma Planı (Rollback)**.\n\n**Perde Arkasında İnceleme Süreci:** Yazar belgeyi Notion, Google Docs veya Git PR olarak paylaşır; diğer ekipler satır içi yorumlarla görünmeyen bağımlılıkları (örneğin bir veritabanı tablosunun zaten saniyede 10.000 yazma aldığını) erkenden işaretler. Uzlaşı sağlandığında kalıcı kararlar depodaki `docs/adr/` klasörüne **ADR (Architecture Decision Record)** olarak eklenir.\n\n**Ölçek ve Uzun Ömür Etkisi:** Bir Design Doc kod yazma süresini uzatmaz, aksine yanlış yönde harcanacak haftaları önleyerek teslimatı hızlandırır. Özellikle "Reddedilen Alternatifler" bölümü, 18 ay sonra ekibe giren kıdemli bir mühendisin "Neden bunu basitçe şöyle yapmadınız?" diye aynı çıkmaz sokağa girmesini engeller.',
        en: '**Core Mechanism (Anatomy of a Crisp RFC):** Strong design docs stay tight (1–3 pages) across five sections: 1) **Context & Goals**, 2) explicit **Non-Goals** (what you are intentionally *not* solving yet), 3) **Proposed Architecture & Schemas**, 4) **Alternatives Considered** (and why rejected), and 5) **Failure Modes, Cost & Rollback Plan**.\n\n**Under the Hood Alignment:** Sharing the draft via Notion, Google Docs, or a Git PR lets cross-functional peers spot hidden constraints—like an upstream service rate limit or a billing edge case—in 20 minutes of reading rather than two weeks of refactoring. Finalized architectural choices are archived in `docs/adr/` as **ADRs** right beside the code.\n\n**Scale & Longevity Impact:** Skipping design docs feels fast on day one, yet causes costly mid-sprint pivots when teams discover incompatible assumptions late. Recording *why* rejected alternatives fell short preserves institutional memory as engineers rotate.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Geri dönüşü pahalı bir veritabanı şeması değiştirirken, yeni bir genel API sözleşmesi tasarlarken veya birden fazla ekibin işini etkileyecek büyük bir özellikten önce mutlaka 1–2 sayfalık RFC yaz.',
          en: 'Write a 1–2 page RFC before hard-to-reverse schema migrations, public API designs, multi-team integrations, or multi-week architectural investments.',
        },
        avoidWhen: {
          tr: 'Basit bir arayüz metni değişikliği, tek modül içi küçük bir bug düzeltmesi veya 1–2 saatte yazılıp silinebilecek küçük işler için tasarım belgesi yazıp zaman kaybetme.',
          en: 'Skip formal design docs for UI copy tweaks, isolated bug fixes, or small single-file features that take less time to build and review than to document.',
        },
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
        tr: 'Acil bir müşteri sunumunu yetiştirmek için bazen "Şimdilik bunu hızlıca bağlayalım, testini ve temizliğini gelecek hafta yaparız" dersin. Yazılımda bu bilinçli kestirme karara **Teknik Borç (Technical Debt)** denir; çünkü çalışma mantığı tıpkı bankadan kredi çekmeye benzer.\n\nBugün hızlı yayın yaparak zaman kazanırsın (kredinin **anaparası**). Ancak o karmaşık kodu temizlemediğin her hafta, o modüle dokunan her yeni özellik daha uzun sürmeye, daha çok hata çıkarmaya ve yeni gelen mühendislerin kafasını karıştırmaya başlar. İşte ödediğin bu ekstra zaman kaybı borcun **faizidir**.\n\nÖnemli bir nokta şudur: teknik borç her zaman kötü değildir. Bazen piyasaya erken çıkmak için kasıtlı borç almak çok akıllıcadır; tehlikeli olan borç aldığını unutup faizin tüm geliştirme hızını kilitlemesine izin vermektir.',
        en: 'To hit an urgent customer launch, teams sometimes say: "Let’s hardcode this shortcut for now and clean it up next sprint." In software, that deliberate shortcut is called **Technical Debt**—because it behaves remarkably like a financial loan.\n\nThe shortcut buys speed today (the **principal**). Yet until you clean it up, every future feature touching that tangled module takes longer to build, breaks more easily, and confuses newcomers. That ongoing slowdown is the **interest** you pay every week.\n\nCrucially, technical debt is not always a mistake—taking a conscious loan to test a market fast can be brilliant strategy. Trouble starts when debt goes untracked and compounding interest grinds the team to a halt.',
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
        tr: '**Temel Mekanizma (Kasıtlı vs Kazara Borç):** Her dağınık kod stratejik borç değildir; testsiz aceleyle yapıştırılmış kopyala-yapıştır kodlar **kazara borçtur**. Sağlıklı ekipler sadece bilinçli kararlarla borç alır, bunu mutlaka takip sisteminde kayıt altına alır ve sık değişen sıcak modüllere (**Hotspots** — Git geçmişinde her hafta değiştirilen dosyalar) öncelik vererek öder.\n\n**Perde Arkasında Temizlik Stratejileri:** Hiç değişmeyen, kararlı çalışan eski bir modülü sırf estetik için yeniden yazmak zaman israfıdır. Bunun yerine **İzcilik Kuralı (Boy Scout Rule: Kodu bulduğundan biraz daha temiz bırak)** uygulanır. Büyük eski sistemleri yenilerken ise her şeyi durdurmak yerine eski sistemin yanına yeni modüller kurup trafiği parça parça kaydıran **Boğucu İncir Deseni (Strangler Fig Pattern)** kullanılır.\n\n**Ölçek ve İş İletişimi:** Ürün yöneticilerine "kodu temizlememiz lazım" demek soyut kalır ve reddedilir. Borcu somut iş etkisiyle ifade et: *"Ödeme modülündeki bu sıkı bağımlılık her yeni kampanya özelliğini 2 gün yerine 7 güne çıkarıyor ve son 3 kesintinin ikisi buradan çıktı."* Bu yaklaşım temizlik bütçesi almayı kolaylaştırır.',
        en: '**Core Mechanism (Deliberate vs Reckless Debt):** Not all messy code is strategic debt—rushed copy-pasting without tests is simply accidental chaos. Healthy teams track deliberate shortcuts explicitly and focus cleanup on high-churn **Hotspots** (files modified every week in Git history) while leaving stable, rarely touched legacy code alone.\n\n**Under the Hood Payback Patterns:** Halting all product work for a six-month "Big Rewrite" almost always stalls and fails. Instead, engineers pay debt down incrementally via the **Boy Scout Rule** (leave every file slightly cleaner than you found it) or the **Strangler Fig Pattern**—building clean new modules beside the legacy core and migrating routes piece by piece.\n\n**Business Alignment:** Never pitch refactoring in abstract aesthetic terms. Translate interest into delivery impact: *"Coupling inside billing turns every 2-day promo feature into a 7-day risk and caused two outages last quarter."* Concrete metrics win engineering time to repay principal.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bir özelliği kritik bir teslim tarihine yetiştirmek için kasıtlı sadeleştirme yaparken borcu bir görev kartıyla kaydet; ardından sık değişen sıcak modüllerde düzenli olarak temizlik zamanı ayır.',
          en: 'Take deliberate, documented shortcuts to validate urgent launches fast, and schedule continuous incremental cleanup whenever a high-churn hotspot slows down feature delivery.',
        },
        avoidWhen: {
          tr: 'Temiz ve kararlı çalışan, aylardır kimsenin değiştirmediği eski bir modülü sırf daha yeni bir sözdizimiyle yazmak için "Büyük Yeniden Yazım (Big Rewrite)" projesine kalkışma.',
          en: 'Avoid stopping product delivery for a risky ground-up rewrite of stable legacy modules that rarely change and already serve users reliably.',
        },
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
        tr: 'Dünyadaki her büyük yazılım sistemi — bankalar, bulut devleri ve sosyal medya uygulamaları dahil — bir gün mutlaka kesintiye uğrar. Önemli olan hiç hata yapmamak değil, sistem çöktüğü anda ekibin paniklemeden nasıl hareket ettiğidir.\n\nKesinti anındaki altın kural şudur: **Önce kanamayı durdur, sebebi daha sonra araştır!** Yani az önce yapılan bir güncelleme sistemi bozduysa satır satır hata ayıklamak yerine saniyeler içinde bir önceki sağlam sürüme geri dön (**Rollback**). Kullanıcıları ayağa kaldırdıktan sonra sakin kafayla neyin ters gittiğini incelersin.\n\nOrtam sakinleştiğinde ekip **Suçlayıcı Olmayan Kesinti Analizi (Blameless Postmortem)** yazar. Burada "Ahmet yanlış tuşa bastı" diye suçlu aranmaz; "Sistemimiz tek bir yanlış tuşla canlı veritabanını silecek kadar korumasızsa, hangi güvenlik kilidini eklemeliyiz?" diye sorulur.',
        en: 'Every major software system—including banks and global cloud providers—experiences outages eventually. What separates resilient teams from chaotic ones is how they respond when alarms go off at 2 AM.\n\nThe golden rule during a live incident is: **Stop the bleeding first, investigate root cause afterward.** If a recent deploy broke checkout, don’t debug live while customers see error screens—immediately roll back to the last healthy version, then diagnose calmly once traffic recovers.\n\nAfter service is restored, teams hold a **Blameless Postmortem**. Instead of punishing the engineer who clicked deploy, everyone asks: "Since humans inevitably make mistakes under fatigue, why didn’t our tooling or safeguards catch this automatically?"',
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
        tr: '**Temel Mekanizma (Net Müdahale Rolleri):** Canlı kesinti anında herkesin aynı anda sunuculara bağlanıp farklı komutlar çalıştırması krizi büyütür. Bu yüzden roller ayrılır: **Olay Komutanı (Incident Commander — IC)** iletişimi, zaman çizelgesini ve durum sayfasını yönetir (kesinlikle kod yazmaz); diğer müdahaleciler logları inceler, trafiği kaydırır veya **Geri Alma (Rollback)** uygular.\n\n**Perde Arkasında Postmortem Anatomisi:** Kesinti bittikten sonraki 24–48 saat içinde yazılan Postmortem belgesi beş ana bölümden oluşur: 1) Dakika dakika **Zaman Çizelgesi (Timeline)**, 2) Kullanıcı/gelir etkisi ve **Tespit/Kurtarma Süreleri (MTTD / MTTR)**, 3) **5 Neden (5 Whys)** tekniğiyle kök neden analizi, 4) Şans eseri iyi çalışan noktalar ve 5) Sahibi ile tarihi atanmış **Önleyici Aksiyon Maddeleri (Action Items)**.\n\n**Ölçek ve Güvenlik Kültürü:** Suçlayıcı olmayan kültür, mühendislerin yaptığı hataları gizlemeden hemen bildirmesini sağlar; bu da **Ortalama Kurtarma Süresini (MTTR)** saatlerden dakikalara indirir. "Bir daha daha dikkatli olalım" yazmak yasaktır; aksiyon maddesi mutlaka otomatik test, onay kilidi, oran sınırlama (**Rate Limit**) veya canary eşiği gibi mekanik bir kalkan olmalıdır.',
        en: '**Core Mechanism (Clear Incident Roles):** During a live outage, ten people SSHing into servers simultaneously makes things worse. Structured teams assign an **Incident Commander (IC)** who owns coordination, status updates, and timelines (never typing fixes), while dedicated responders inspect logs, shift traffic, or execute **Rollback**.\n\n**Under the Hood Postmortem Structure:** Written within 24–48 hours while memory is fresh, a blameless postmortem captures: 1) minute-by-minute **Timeline**, 2) customer impact plus **MTTD** (Mean Time to Detect) and **MTTR** (Mean Time to Recover), 3) **5 Whys** systemic root-cause chain, 4) what worked well or got lucky, and 5) assigned, dated **Action Items**.\n\n**Scale & Safety Impact:** Blameless culture ensures engineers report anomalies immediately instead of hiding them out of fear—cutting recovery time dramatically. Action items must never say "be more careful"; every fix must install a mechanical guardrail such as an automated CI check, circuit breaker, or confirmation prompt.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kullanıcıları etkileyen her önemli kesintide, veri kaybı tehlikesinde veya kıl payı atlatılan kritik olayda (Near-Miss) mutlaka kısa ve suçsuz bir Postmortem düzenle.',
          en: 'Run structured incident command and a blameless postmortem after any customer-facing outage, data integrity scare, or high-severity near-miss.',
        },
        avoidWhen: {
          tr: 'Yalnızca geliştirici test ortamında çıkan sıradan bir derleme hatası için tam kapsamlı olay komutanı ve uzun postmortem belgesi açmaya gerek yoktur; hafif bir ekip notu yeterlidir.',
          en: 'Skip formal Incident Commanders and multi-page postmortems for minor local or staging hiccups; save heavy process for real production impact or scary near-misses.',
        },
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
        tr: 'Bir klasör dolusu 10.000 adet log dosyasının içinde `"ERROR"` kelimesini ararken dosyaları fareyle tek tek çift tıklayıp açamazsın; saatlerin boşa gider. **Terminal (Komut Satırı / CLI)**, işletim sistemine doğrudan klavyeyle kesin ve yıldırım hızında emirler verdiğin mühendis kokpitidir.\n\nTerminaldeki asıl süper güç, **Boru Hattı (`|` / Pipe)** adı verilen küçük işarettir. Tek başına küçük bir iş yapan bir komutu, boru işaretiyle başka bir küçük komuta Lego parçası gibi bağlayabilirsin: birinci araç dosyayı okur, ikinci araç sadece hataları süzer, üçüncü araç ise bunları sayıp sıralar.\n\nAyrıca buluttaki uzak sunucuların çoğunda fare veya masaüstü ekranı hiç yoktur. Bu yüzden terminale ve uzaktan güvenli bağlantı sağlayan **SSH** komutuna alışmak, tüm yazılım kariyerin boyunca elini çok güçlendirir.',
        en: 'You cannot double-click through 10,000 log files one by one to find which line says `"ERROR"`. The **Terminal (Command-Line Interface / CLI)** is your high-speed cockpit for instructing the operating system directly via text commands.\n\nThe real superpower in the terminal is the **Pipe (`|`)** operator. Just like snapping Lego bricks together, a pipe feeds the output of one small, focused command directly into the input of the next: Tool A streams logs, Tool B filters errors, and Tool C counts the top offenders in seconds.\n\nMoreover, almost every cloud server you ever touch runs headless Linux with zero graphical desktop. Becoming comfortable in the shell and connecting remotely over encrypted **SSH** unlocks 10x faster inspection and automation.',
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
        tr: '**Temel Mekanizma (Unix Felsefesi & Standart Akışlar):** Unix kabuk felsefesi iki ilkeye dayanır: *"Her araç tek bir işi mükemmel yapsın"* ve *"Araçlar birbirine düz metin akışlarıyla bağlansın."* İşletim sistemi her sürece üç standart kanal verir: girdi (**`stdin`**), normal çıktı (**`stdout`**) ve hata çıktısı (**`stderr`**). Boru (`|`), bir sürecin `stdout` kanalını bellek tamponu üzerinden diğerinin `stdin` kanalına bağlar.\n\n**Perde Arkasında Çıkış Kodları & SSH:** Her komut işini bitirince arkadaki betiğe gizli bir sayı döndürür (**Exit Code**): `0` tam başarıyı, `0` dışındaki her sayı (`1`, `2`, `127`) hatayı bildirir. `&&` operatörü (ör. `npm test && npm run build`) yalnızca ilk komut `0` dönerse ikinciyi çalıştırır; tüm CI/CD boru hatları bu kurala dayanır. Uzak sunuculara ise açık anahtar şifrelemesiyle (**Public-Key Auth**) çalışan **SSH (Secure Shell)** tüneliyle bağlanılır.\n\n**Ölçek ve Araç Seçimi:** Modern CLI araçları eski POSIX muadillerine göre dev hız farkı yaratır: `ripgrep` (`rg`) `.gitignore` kurallarını tanıyıp çoklu çekirdek kullanarak milyonlarca satırı milisaniyede tarar; `jq` karmaşık JSON API yanıtlarını satır içi sorgularla filtreler. Ancak kabuk betiği 100 satırı geçip karmaşık veri yapılarına dönüştüğünde Bash yerine Python veya Go’ya geçmek bakımı çok kolaylaştırır.',
        en: '**Core Mechanism (Unix Philosophy & Standard Streams):** Shell composability rests on two rules: *"Write programs that do one thing well"* and *"wire them via text streams."* The OS attaches three streams to every process: standard input (**`stdin`**), standard output (**`stdout`**), and standard error (**`stderr`**). A pipe (`|`) connects one process’s `stdout` straight into the next process’s `stdin` without temporary files.\n\n**Under the Hood Exit Codes & SSH:** Every command returns a numeric **Exit Code** upon finishing (`0` = success, non-zero = failure). Chaining with `&&` (such as `npm test && npm run build`) halts immediately on failure—forming the backbone of every CI runner. For remote servers, **SSH (Secure Shell)** establishes an encrypted terminal tunnel authenticated via public/private key pairs.\n\n**Scale & Practical Boundaries:** Modern Rust/Go CLI utilities like `ripgrep` (`rg`) and `jq` parse gigabytes of code or JSON in milliseconds. Still, once an automation script grows past ~100 lines or needs rich error handling and nested data structures, switch from Bash to Python or Go.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Hızlı log filtreleme, toplu dosya yeniden adlandırma, Git geçmişi tarama, JSON inceleme (`jq`) ve uzak sunuculara SSH üzerinden teşhis koyma işlerinde terminali kullan.',
          en: 'Use the CLI for rapid log slicing, bulk file operations, `jq` JSON inspection, CI build scripts, and fast remote diagnostics over SSH.',
        },
        avoidWhen: {
          tr: 'Karmaşık iş mantığı, çoklu API çağrıları ve kapsamlı birim testleri gerektiren 100+ satırlık bir uygulamayı karmaşık Bash/Zsh betikleriyle yazmaya çalışma; Python veya Go seç.',
          en: 'Avoid writing complex 100+ line business logic, retries, or nested JSON transformations in raw Bash; graduate to Python, Node, or Go for maintainability.',
        },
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
        tr: 'Eskiden ekipler haftalarca kod yazar, Cuma akşamı sunucuya elle dosya kopyalar ve hafta sonunu çıkan hataları söndürerek geçirirdi. **CI/CD** bu korkuyu ortadan kaldıran otomatik montaj bandıdır.\n\n**CI (Sürekli Entegrasyon / Continuous Integration)** kısmında, kodunu GitHub’a gönderdiğin saniye temiz bir test robotu uyanır; kodunu derler ve tüm testleri çalıştırır. Testten geçemeyen kodun ana projeye girmesine izin verilmez.\n\n**CD (Sürekli Teslimat / Dağıtım)** ise testlerden geçen kodu güvenli biçimde canlı sunuculara taşır. Ancak testlerden kaçan gizli bir hata ihtimaline karşı yeni sürümü (**v2**) tek seferde herkesin önüne atmak yerine önce sadece kullanıcıların **%5’ine (Canary)** açar, hata çıkmazsa kademeli olarak %100’e çıkarırsın.',
        en: 'Years ago, teams manually uploaded zip files to servers on Friday nights and spent the weekend fighting surprise crashes. **CI/CD** replaces that manual gamble with a reliable, automated assembly line.\n\n**CI (Continuous Integration)** wakes up a clean runner on every push or Pull Request—compiling your code, checking types, and running automated tests so broken edits never sneak into `main`.\n\n**CD (Continuous Delivery/Deployment)** ships passing builds straight to production. To protect users from bugs that slip past tests, smart teams avoid blasting **v2** to 100% of traffic at once: **Canary Rollouts** send just **5%** of users to the new version first, expanding to 100% only after live metrics stay green.',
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
        tr: '**Temel Mekanizma (CI Kapısı):** Her Pull Request ve `main` dalı güncellemesinde çalışan bir CI boru hattı şu sırayı izler: temiz bağımlılık kurulumu (`npm ci`) -> biçim & statik analiz (`lint` / `typecheck`) -> birim & entegrasyon testleri -> güvenlik açığı taraması -> değişmez **Docker/OCI İmajı (Artifact)** üretimi.\n\n**Perde Arkasında 3 Güvenli Dağıtım Stratejisi:** 1) **Rolling Update (Sıralı Güncelleme):** Sunucular tek tek yenilenir, ekstra sunucu masrafı çıkmaz ama geri dönüş birkaç dakika sürer. 2) **Blue-Green:** Eski (`Blue`) ve yeni (`Green`) tam ortam yan yana hazırlanır; Yük Dengeleyici (**Load Balancer**) trafiği tek anahtarla yönlendirir ve 1 saniyede geri dönebilir. 3) **Canary:** Ağırlıklı yönlendirme ile trafiğin `%5 -> %25 -> %100` dilimleri yeni sürüme aktarılır; HTTP 5xx hata oranı eşiği aşarsa sistem otomatik **Rollback** yapar.\n\n**Veritabanı Şeması Gerçeği:** Rolling veya Canary sırasında `v1` ve `v2` aynı anda aynı veritabanına bağlanır. Bu nedenle sütun silme (`DROP COLUMN`) gibi yıkıcı değişiklikler tek seferde yapılmaz; önce geriye uyumlu ekleme yapılıp eski kod tamamen kapandıktan sonra temizlik yapılan **Genişlet ve Daralt (Expand-and-Contract)** yöntemi uygulanır.',
        en: '**Core Mechanism (The CI Gate):** Every commit triggers a reproducible CI pipeline: locked dependency install -> lint and type checking -> unit and integration tests -> vulnerability scanning -> building an immutable **Artifact** (such as a tagged container image).\n\n**Under the Hood Deployment Strategies:** 1) **Rolling Update** replaces instances one by one (zero extra hardware cost, slower rollback). 2) **Blue-Green** runs two full identical fleets side by side and flips the **Load Balancer** router in one step for instant switchback. 3) **Canary** shifts weighted traffic (`5% -> 25% -> 100%`) while watching live error rates, auto-aborting back to `v1` if 5xx errors or latency spike.\n\n**Database Migration Constraint:** During Canary or Rolling deploys, both `v1` and `v2` read the same database concurrently. Destructive changes like `DROP COLUMN` must follow the **Expand-and-Contract** pattern: add new columns compatibly first, deploy `v2`, wait for `v1` to drain, and only then drop legacy columns.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Canlıya çıkan her serviste otomatik CI test kapısı kur; yüksek trafikli kritik ürünlerde kesintisiz ve düşük riskli yayın için Canary veya Blue-Green stratejisi uygula.',
          en: 'Enforce automated CI gates on every repository, and use Canary or Blue-Green rollouts for high-traffic production services where downtime or regressions are costly.',
        },
        avoidWhen: {
          tr: 'Henüz canlı kullanıcısı olmayan erken prototiplerde karmaşık çok bölgeli Canary otomasyonu kurma; tek aşamalı basit bir otomatik deploy başlangıç için yeterlidir.',
          en: 'Skip multi-stage weighted Canary meshes on pre-launch prototypes or low-stakes internal dashboards where a simple automated rolling deploy works fine.',
        },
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
        tr: 'Bir araba sürerken gösterge paneline bakmak sistemin sağlıklı olup olmadığını anlamanın ilk adımıdır. Yazılımda sadece "sunucu açık mı?" sorusunu sormak yetmez; kullanıcılar sayfanın yavaş açıldığını söylediğinde içeride tam olarak ne olduğunu görmek gerekir. İşte **Gözlemlenebilirlik (Observability)** bu röntgeni üç sinyalle çeker.\n\n**Metrikler (Metrics)** gösterge panelindeki hız ve hararet ibreleri gibidir: saniyede kaç istek geldiğini ve hata oranının yükselip yükselmediğini ucuz sayılarla anlık gösterir. **Kayıtlar (Logs)** ise kaputu açınca okuduğun ayrıntılı arıza mesajıdır: "Saat 14:02’de 98 numaralı ödeme isteği zaman aşımına uğradı."\n\nBir kullanıcı tıklaması arka planda 5 farklı servisten geçiyorsa, **İzler (Traces)** bu yolculuğun kronometreli haritasını çıkarır. Böylece 2 saniyelik gecikmenin hangi serviste veya veritabanı sorgusunda harcandığını saniyesinde görürsün.',
        en: 'Monitoring a live server only to see if it is "up or down" isn’t enough when customers complain the checkout button feels sluggish. **Observability** gives you X-ray vision into running systems using three complementary signals.\n\n**Metrics** act like a car dashboard’s gauges—lightweight numbers tracking requests per second, CPU usage, and error spikes in real time. **Logs** are the detailed event diary under the hood, recording exact context like `"Payment #98 timed out after 2000ms"`.\n\nWhen a single click travels across multiple microservices and databases, **Traces** stitch the entire journey onto one timeline so you immediately see which exact hop burned two seconds.',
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
        tr: '**Temel Mekanizma (Üç Sinyalin Görev Bölümü):** 1) **Metrics** (Prometheus gibi zaman serisi veritabanlarında saklanan sayaç ve histogramlar) hafif olduğu için her isteğin %100’ünde toplanır ve alarm kurmaya yarar. 2) **Structured Logs** (düz metin yerine JSON formatında yazılan, `trace_id`, `user_id` ve `duration_ms` içeren kayıtlar) hata nedenini aranabilir kılar. 3) **Distributed Traces**, bir isteğin servisler ve SQL sorguları arasındaki tüm adımlarını (**Span**) ağaç yapısında zamanlar.\n\n**Neden Ortalama Yalan Söyler (`p95` & `p99`):** 99 kullanıcı 15 ms’de yanıt alıp 1 kullanıcı 4 saniye bekliyorsa ortalama ~55 ms çıkar ve her şey harika görünür! Bu yüzden mühendisler **Kuyruk Gecikmesi (Tail Latency)** yüzdeliklerine bakar: **`p95`** isteklerin %95’inin, **`p99`** ise %99’unun altında kaldığı süredir; en yavaş %1–5 dilimi gerçek müşteri acısını ortaya çıkarır.\n\n**Ölçek ve Maliyet Kontrolü:** Saniyede 50.000 istek alan bir sistemde her başarılı isteğin dev JSON logunu ve trace’ini %100 saklamak devasa bulut faturası doğurur. Pratikte metrikler %100 tutulur; log ve trace’lerde ise **Kuyruk Tabanlı Örnekleme (Tail-Based Sampling)** uygulanır: normal 200 OK isteklerin yalnızca %1’i, hatalı (`5xx`) veya yavaş (`>500 ms`) isteklerin ise %100’ü kaydedilir.',
        en: '**Core Mechanism (Dividing the Three Signals):** 1) **Metrics** (counters, gauges, and latency histograms stored in time-series DBs like Prometheus) stay cheap enough to collect at 100% and power alerts. 2) **Structured JSON Logs** attach searchable fields (`trace_id`, `route`, `db_ms`) instead of unparseable plain text. 3) **Distributed Traces** measure every RPC and database **Span** along a request’s path.\n\n**Why Averages Lie (`p95` & `p99`):** If 99 requests finish in 15 ms and 1 stalls for 4 seconds, the mean looks deceptive (~55 ms). Engineers therefore alert on **Tail Latency** percentiles: **`p95`** and **`p99`** expose the worst 5% and 1% of user experiences where slow queries or lock contention hide.\n\n**Scale & Cost Control:** Storing verbose logs and full traces for 50,000 requests/sec can cost more than the application servers themselves. Keep 100% of metrics, then apply **Tail-Based Sampling** to traces: retain 100% of errors and slow outliers while sampling just 1% of fast healthy traffic.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Canlı kullanıcılara hizmet veren her üretim uygulamasında en azından yapısal JSON loglama + temel HTTP/DB `p95` metrikleri + hata alarmı bulundur; çoklu servislerde Trace ekle.',
          en: 'Instrument every production service with structured JSON logs, `p95`/`p99` latency metrics, and error alerts; add distributed traces once calls span multiple services.',
        },
        avoidWhen: {
          tr: 'Küçük bir CLI aracına veya günde 50 istek alan tek sunuculu hobi projesine karmaşık Prometheus + Tempo + Loki kümesi kurup bakım yükü alma; sade hata takibi (ör. Sentry) yeterlidir.',
          en: 'Avoid self-hosting heavy Prometheus, Loki, and Tempo clusters for a tiny hobby app or CLI tool—start with lightweight structured logs and simple crash tracking like Sentry.',
        },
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
        tr: 'Acemi geliştiriciler kodda bir hata gördüğünde panikleyip aynı anda 5 farklı satırı değiştirir ve "Bakalım şimdi düzeldi mi?" diye dener. Bu tahmin oyunu genellikle mevcut hatayı çözmediği gibi üstüne iki yeni hata daha ekler.\n\nDeneyimli mühendisler ise bir dedektif veya bilim insanı gibi sistematik çalışır. Önce hatayı **istendiğinde tekrarlanabilir (Reproduce)** hale getirirler; sonra kodu adım adım donduran **Hata Ayıklayıcı (Step Debugger)** ile değişkenlerin gerçek değerlerini görürler veya `git bisect` ile hatanın hangi değişiklikte girdiğini ikili aramayla bulurlar.\n\nAynı disiplin performans sorunlarında da geçerlidir. "Herhalde şurası yavaştır" diye tahmin yürütmek yerine **Profiler** aracı çalıştırıp CPU ve belleğin tam olarak hangi fonksiyonda harcandığını **Alev Grafiği (Flamegraph)** üzerinden gözle görürsün.',
        en: 'When a bug hits, beginners often change five lines randomly and hope it magically disappears—usually inventing two new bugs in the process.\n\nSkilled engineers debug like scientists. First, they lock down minimal steps to **reproduce** the bug reliably. Next, they narrow down where state diverges using a **Step Debugger** (pausing execution at breakpoints to inspect variables) or run `git bisect` to pinpoint the exact commit that broke things.\n\nThe exact same rule applies to slow code: never optimize by guesswork. Run a **Profiler** and read its **Flamegraph** to see with hard numbers which function is actually burning CPU or leaking memory.',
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
        tr: '**Temel Mekanizma (4 Adımlı Bilimsel Döngü):** Sistematik hata ayıklama sırası şudur: 1) **Tekrar Üret (Reproduce)** — hatayı tetikleyen en küçük girdiyi sabitle; 2) **İzole Et (Isolate)** — `git bisect` kullanarak 1.000 commit içinden hatayı sokan tek commit’i İkili Arama (**Binary Search**) ile `O(log n)` adımda (yaklaşık 10 denemede) bul; 3) **İncele (Inspect)** — Breakpoint, Call Stack ve Network/SQL panelleriyle varsayımını sına; 4) **Kalıcı Testle Düzelt** — hatayı kapatıp aynı senaryoyu otomatik regresyon testine ekle.\n\n**Perde Arkasında Profiling & Flamegraph Okuma:** **CPU Profiler** milisaniyede bir programın çağrı yığınını (**Call Stack**) örnekler ve bunu **Flamegraph** olarak çizer. Dikey eksen çağrı derinliğini, **yatay genişlik** ise o fonksiyonun toplam CPU süresinden aldığı payı gösterir; en geniş yatay plato gerçek darboğazdır. Bellek sürekli şişiyorsa (**Memory Leak**) iki ayrı **Heap Snapshot** alınıp serbest bırakılmayan nesne referansları karşılaştırılır.\n\n**Ölçek ve Pratik Etki:** Örneklemeli (**Sampling**) profiler’lar (`pprof`, `py-spy`, Linux `perf`) yalnızca ~%1 CPU yükü bindirdiği için canlı üretim sunucularında bile güvenle açılabilir. Buna karşılık her satırın giriş-çıkışını sayan **Instrumentation** profiler’lar çok yavaşlatıcıdır ve yalnızca yerel test ortamında kullanılır.',
        en: '**Core Mechanism (Four-Step Scientific Loop):** Systematic debugging follows four steps: 1) **Reproduce** deterministically with minimal input; 2) **Isolate** the regression—for instance using `git bisect`, which searches 1,000 commits via Binary Search in ~10 steps; 3) **Inspect** live variables via Breakpoints, Call Stacks, or Network tabs; 4) **Fix + Regression Test** so the exact bug can never return.\n\n**Under the Hood Flamegraphs & Heap Snapshots:** A **CPU Profiler** samples the active **Call Stack** hundreds of times per second and renders a **Flamegraph**: vertical height is stack depth, while **horizontal bar width** shows percentage of total CPU time—the widest flat plateau is your real bottleneck. For **Memory Leaks**, comparing two **Heap Snapshots** exposes retained objects held alive by forgotten listeners or caches.\n\n**Scale & Production Safety:** Low-overhead **Sampling Profilers** (`pprof`, `py-spy`, Linux `perf`) add roughly ~1% CPU cost and run safely in live production. Heavy **Instrumentation Profilers** that trace every single call belong strictly in local or staging benchmarks.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kök nedeni net görünmeyen her karmaşık bug’da, sonradan bozulan özelliklerde (`git bisect`) ve sistem beklenmedik şekilde yavaşladığında veya RAM şiştiğinde (Profiler / Flamegraph) mutlaka uygula.',
          en: 'Use step debuggers, `git bisect`, and CPU/Heap profilers whenever a bug isn’t immediately obvious, a regression slipped into history, or latency/memory spikes unexpectedly.',
        },
        avoidWhen: {
          tr: 'Basit bir yazım hatası veya açıkça görülen null referans hatası gibi 10 saniyede okunan durumlarda ağır profiler oturumları başlatmaya gerek yoktur; aynı şekilde profiler ölçümü almadan tahminle kod "optimize" etme.',
          en: 'Skip heavy profiling setups for obvious syntax or null-pointer errors—and equally, never rewrite code for "performance" without profiling measurements proving where time actually goes.',
        },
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
        tr: 'Normalde yeni bir ödeme ekranı kodlayıp sunucuya yüklediğin (**Deploy**) saniye bütün kullanıcılar o yeni ekranı görmeye başlar. Peki ya binlerce kişi aynı anda tıkladığında gizli bir hata ortaya çıkarsa? Kodu geri almak için yeni bir derleme beklemek dakikalarca müşteriyi mağdur edebilir.\n\n**Feature Flag (Özellik Bayrağı)**, kodu sunucuya yüklemek (**Deploy**) ile kullanıcılara açmayı (**Release**) birbirinden ayırır. Yeni kodunu `if (flags.yeniOdemeAcikMi)` şeklinde uzaktan kumandalı bir anahtarın içine sararsın.\n\nBöylece kodu Pazartesi günü bayrak **KAPALI** halde güvenle sunucuya yüklersin. Salı günü önce sadece kendi ekibine, Çarşamba %5 kullanıcıya açarsın; en ufak bir aksaklıkta yeniden kod derlemeden 1 saniye içinde bayrağı kapatırsın (**Kill Switch**)!',
        en: 'Normally, the moment you **deploy** new code to servers, every user sees it right away. If a hidden bug triggers under real traffic, waiting for a full rebuild and rollback leaves customers stranded for minutes.\n\n**Feature Flags** decouple **Deploy** (putting code on servers) from **Release** (turning it on for users). You wrap the new behavior inside a remote `if (flags.newCheckout)` switch controlled from a live dashboard.\n\nYou can safely deploy half-finished work on Monday with the flag OFF, turn it on only for internal staff on Tuesday, roll out 5% -> 100% on Wednesday, and flip the **Kill Switch** off in under a second if anything misfires.',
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
        tr: '**Temel Mekanizma (Deterministik Hash & Kural Motoru):** Bayrağın aynı kullanıcıya her sayfa yenilemede tutarlı görünmesi için rastgele sayı (`Math.random()`) kullanılmaz. Bunun yerine kullanıcının kimliği özetlenir (**Deterministic Hashing**): `hash("checkout-v2:" + userId) % 100 < rolloutPct`. Böylece %10 açılım yaptığında aynı kullanıcı her cihazda hep aynı grubun içinde kalır.\n\n**Perde Arkasında Trunk-Based Development & A/B Testleri:** Feature Flag’ler haftalarca açık kalan ve sonu **Merge Conflict (Birleştirme Çakışması)** kabusuyla biten uzun Git dallarını ortadan kaldırır. Geliştiriciler her gün küçük, henüz bitmemiş parçaları kapalı bayrak arkasında güvenle `main` dalına birleştirir (**Trunk-Based Development**). Aynı altyapı, iki farklı tasarımın dönüşüm oranını ölçen **A/B Testleri** için de temel oluşturur.\n\n**Ölçek ve Temizlik Disiplini:** Bayrak değerleri SDK içinde bellekte önbelleğe alınır ve SSE/WebSocket akışıyla sunuculara milisaniyede dağıtılır; böylece her `if` kontrolü ağ isteği atmadan ~0.01 ms sürer. Tek risk, %100 açıldıktan sonra unutulan eski bayrakların kodu `if/else` spagettisine çevirmesidir; bu yüzden her bayrağa baştan bir silme tarihi yazılır.',
        en: '**Core Mechanism (Deterministic Bucketing):** Flags never use `Math.random()`, which would flicker UI mid-session on page reload. Instead, SDKs compute a deterministic hash: `hash("flagKey:" + userId) % 100 < rolloutPercentage`. At 10% rollout, a given user stays consistently in the same cohort across sessions and devices.\n\n**Under the Hood Trunk-Based Flow & A/B Tests:** Flags eliminate long-lived Git feature branches and painful merge conflicts. Teams practice **Trunk-Based Development**, merging small dark-launched increments into `main` daily behind disabled flags. The exact same bucketing engine powers **A/B Experiments** comparing conversion or latency across variants.\n\n**Scale & Flag Hygiene:** Flag rules sync via streaming updates into in-memory SDK caches so evaluating a flag takes microseconds with zero per-request network overhead. However, leaving stale flags in code after 100% rollout creates dead-code clutter—enforce expiration dates and cleanup tickets for every temporary flag.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Riskli büyük özellikleri kademeli açarken, anında kapatılabilir Kill Switch gerektiren dış servis entegrasyonlarında, A/B testlerinde ve Trunk-Based Development akışında kullan.',
          en: 'Use feature flags for progressive rollouts of risky features, instant Kill Switches around third-party integrations, A/B experiments, and Trunk-Based Development.',
        },
        avoidWhen: {
          tr: 'Küçük görsel düzeltmeler veya tek satırlık basit bug fix’ler için bayrak açıp kodu gereksiz koşullarla doldurma; ayrıca veritabanı şema değişikliklerini tek başına bayrakla yönetmeye kalkışma.',
          en: 'Avoid wrapping trivial bug fixes or tiny CSS tweaks in feature flags—and remember that flags alone cannot isolate incompatible database schema changes.',
        },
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
        tr: 'Tek bir sunucu üzerinde çalışan sade bir uygulamada bir isteğin neden yavaşladığını bulmak kolaydır. Ancak modern sistemlerde kullanıcı "Sipariş Ver" butonuna bastığında o istek sırasıyla **API Kapısı -> Sepet -> Stok -> Ödeme -> E-posta** gibi 5–6 farklı servisten geçebilir. Kullanıcı 4 saniye beklediyse hangi durağın suçlu olduğunu tek tek log dosyası açarak nasıl bulacaksın?\n\n**Dağıtık İzleme (Distributed Tracing)** bu karmaşayı pasaport damgası mantığıyla çözer. İstek sisteme girdiği ilk kapıda cebine benzersiz bir kimlik numarası (**`trace_id`**) konur. İstek hangi servise veya veritabanına uğrarsa o durak giriş-çıkış saatini (**Span**) bu ortak kimlik altına kaydeder.\n\n**OpenTelemetry (OTel)** ise bütün şirketlerin ve açık kaynak araçların bu kayıtları aynı evrensel dilde yazmasını sağlayan ortak standarttır. Sonuçta tek tıklamanın tüm yolculuğunu tek bir şelale (Waterfall) grafiğinde görürsün.',
        en: 'In a single-process app, finding what slowed down a request is straightforward. Yet in microservice architectures, clicking "Place Order" may hop through **Gateway -> Cart -> Inventory -> Payment -> Email** across separate machines. When a user waits 4 seconds, digging through six separate log files is hopeless.\n\n**Distributed Tracing** solves this with a digital passport. At the front door, the incoming request receives one globally unique **`trace_id`**. Every downstream service, queue, or SQL query records a timed step called a **Span** linked to that shared ID.\n\n**OpenTelemetry (OTel)** is the universal, vendor-neutral standard for creating and shipping those spans—rendering one clean waterfall timeline showing the exact millisecond spent at every hop.',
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
        tr: '**Temel Mekanizma (`trace_id`, `Span` ve W3C `traceparent`):** Bir iz ağacı kök **Span** ile başlar ve alt çağrılar `parent_span_id` ile ona bağlanır. Servisler arasında bağlamı kaybetmemek için HTTP isteklerine W3C standardı olan **`traceparent`** başlığı (`00-<trace_id>-<span_id>-01`) eklenir; böylece bir servisin çıktısı diğerinin alt dalı olarak eşleşir.\n\n**Perde Arkasında OpenTelemetry Collector & Satıcı Bağımsızlığı:** Eskiden Datadog kullanıyorsan onun özel SDK’sını koduna gömmen gerekirdi; başka araca geçmek aylarca sürerdi. **OpenTelemetry (OTel)** tek bir açık kaynak SDK sunar; kodun OTel formatında veri üretir, ortadaki **OTel Collector** ise ayar dosyasını değiştirerek veriyi istediğin hedefe (Jaeger, Grafana Tempo, Datadog veya Honeycomb) yönlendirir.\n\n**Ölçek ve Asenkron Kuyruk Detayı:** HTTP/gRPC kütüphaneleri `traceparent` başlığını otomatik taşısa da Kafka veya RabbitMQ gibi mesaj kuyruklarında üretici (**Producer**) ile tüketici (**Consumer**) aynı anda bağlı değildir. Bağlamın kopmaması için mesaj başlıklarına (`headers`) `traceparent` değerini açıkça enjekte edip tüketici tarafında geri çıkarmak gerekir.',
        en: '**Core Mechanism (`trace_id`, `Span`, and W3C `traceparent`):** Every distributed trace forms a tree rooted at the entry **Span**, with child calls referencing `parent_span_id`. Across network boundaries, services propagate the W3C **`traceparent`** HTTP header (`00-<trace_id>-<span_id>-01`) so downstream RPCs attach cleanly under the exact parent call.\n\n**Under the Hood Vendor Neutrality:** Historically, switching telemetry vendors meant rewriting instrumentation across every service. **OpenTelemetry (OTel)** standardizes SDKs and wire protocols (`OTLP`): applications emit OTel once into an **OTel Collector**, which filters, samples, and exports traces to any backend (Grafana Tempo, Jaeger, Honeycomb, Datadog) via config alone.\n\n**Scale & Async Queue Gotcha:** While HTTP clients propagate headers automatically, async message brokers like Kafka or SQS decouple sender and worker. You must explicitly inject `traceparent` into message metadata on publish and extract it on consume—otherwise one logical flow splits into disconnected traces.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bir kullanıcı isteğinin birden fazla ağ servisi, API ağ geçidi veya asenkron iş kuyruğundan geçtiği dağıtık sistemlerde ve tedarikçi kilidinden (Vendor Lock-in) kaçınmak istediğinde kullan.',
          en: 'Adopt OpenTelemetry tracing whenever user requests cross multiple microservices, external APIs, or async message queues, and whenever you want vendor-neutral telemetry.',
        },
        avoidWhen: {
          tr: 'Tüm iş mantığının tek bir süreç içinde ve tek bir veritabanıyla çalıştığı sade bir monolit uygulamada ağır dağıtık izleme altyapısı kurma; basit istek süresi logları ve tekil SQL profili yeterlidir.',
          en: 'Skip distributed tracing infrastructure for a simple single-process monolith talking to one local database—per-request duration logs and slow-query logs give 95% of the insight.',
        },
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
        tr: 'Yeni bir proje veya sistem tasarlarken mühendislerin yaptığı en yaygın hatalardan biri, hiçbir sayısal hesap yapmadan "Bize kesin 10 tane sunucu ve dağıtık veritabanı lazım" diye karmaşık sistemler kurmaktır. Oysa 2 dakikalık kaba bir matematikle (**Back-of-the-Envelope Math**) gerçekte neyle karşı karşıya olduğunu hemen görebilirsin.\n\nİşte sihirli yuvarlama: bir günde `86.400` saniye vardır; zihinden bölmeyi kolaylaştırmak için bunu **`100.000` (`10⁵`) saniye** kabul ederiz. Örneğin uygulamanı günde 1 milyon kişi 10 kez açıyorsa toplam istek `10 milyon`dur. `10.000.000 / 100.000 = saniyede ~100 istek (QPS)` eder.\n\nSaniyede 100 istek kulağa dev gibi gelse de orta boy tek bir PostgreSQL sunucusu bile bunu rahatlıkla karşılar! Yani 2 dakikalık hesap, seni aylarca gereksiz yere 15 sunucu yönetmekten kurtarır.',
        en: 'One of the costliest mistakes in software design is guessing hardware needs by gut feeling—"Better spin up 10 servers and sharded databases!" Two minutes of **Back-of-the-Envelope Math** reveals the true order of magnitude before you write a line of code.\n\nHere is the handy shortcut: one day has `86,400` seconds, which rounds cleanly to **`100,000` (`10⁵`) seconds** for mental division. If 1 million users open your app 10 times daily, that is `10M / 100,000 ≈ 100 requests per second (QPS)`.\n\nA hundred QPS sounds huge on paper, yet one well-indexed PostgreSQL machine handles thousands of reads per second effortlessly. Rough sanity math prevents months of needless distributed complexity—or catches a real bottleneck early.',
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
        tr: '**Temel Mekanizma (Zihinden Ölçek Sabitleri):** Mühendisler hızlı tahmin için temel güçleri aklında tutar: 1 gün ≈ `10⁵` sn, 1 ay ≈ `2.5 × 10⁶` sn; `1 MB = 10⁶` byte, `1 GB = 10⁹` byte, `1 TB = 10¹²` byte. Donanım tarafında ise bellekten okuma **~100 nanosaniye**, NVMe SSD’den okuma **~100 mikrosaniye** (1.000 kat yavaş), kıtalararası ağ gidiş-dönüşü ise **~100 milisaniye** (1.000.000 kat yavaş) sürer.\n\n**Perde Arkasında 4 Adımlı Kapasite Hesabı:** 1) **Ortalama & Zirve QPS:** Günlük isteği `10⁵`’e böl ve akşam/kampanya yoğunluğu için **Peak çarpanı (3x–5x)** ile çarp. 2) **Okuma/Yazma Oranı:** Sistem `100:1` okuma ağırlıklıysa Redis önbellek büyük fark yaratır; yazma ağırlıklıysa kuyruk veya disk IOPS belirleyici olur. 3) **5 Yıllık Depolama:** Satır başına byte × günlük yeni satır × `1.825` gün, ardından indeksler ve yedekler için **~2x** ile çarp. 4) **Sıcak RAM (80/20 Kuralı):** Son 24 saatteki trafiğin %80’ini oluşturan %20’lik sıcak veriyi RAM’e sığdıracak bellek boyutunu çıkar.\n\n**Ölçek ve Doğrulama Etkisi:** Kâğıt üzerindeki tahmin yalnızca başlangıçtır ("50 GB mı, 50 TB mı?"). Gerçek sınırlar her zaman **k6** veya **Locust** gibi yük testi araçlarıyla staging ortamına sentetik QPS basılarak ampirik olarak doğrulanmalıdır.',
        en: '**Core Mechanism (Mental Constants):** Engineers keep round anchors handy: 1 day ≈ `10⁵` sec, 1 month ≈ `2.5 × 10⁶` sec; `1 MB = 10⁶ B`, `1 GB = 10⁹ B`, `1 TB = 10¹² B`. Across hardware tiers, RAM takes **~100 ns**, NVMe SSD takes **~100 µs** (1,000x slower), and cross-continent network round-trips take **~100 ms**.\n\n**Under the Hood 4-Step Sizing:** 1) **Average & Peak QPS:** Divide daily requests by `10⁵`, then multiply by a **3x–5x Peak factor** for rush hours. 2) **Read/Write Ratio:** A `100:1` read-heavy workload thrives on Redis caching, whereas heavy writes bottleneck on disk IOPS or locks. 3) **5-Year Storage:** Bytes per row × daily new rows × `1,825` days, doubled (~2x) for B-Tree indexes and backups. 4) **Hot RAM (80/20 Rule):** Size cache memory to hold the hottest 20% of daily active objects.\n\n**Empirical Verification:** Paper math gives the order of magnitude (50 GB vs 50 TB) so you neither under-provision nor over-engineer. Once built, always validate limits empirically using synthetic load tests like **k6**, **Locust**, or **Vegeta** against staging.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yeni bir sistem tasarımına başlamadan, veritabanı veya önbellek boyutu seçmeden ve bulut bütçesi çıkarırken ilk 5 dakika içinde mutlaka kaba hesap yap.',
          en: 'Run 2-minute capacity math before designing a new service, picking database tiers, sizing Redis caches, or estimating annual cloud storage budgets.',
        },
        avoidWhen: {
          tr: 'Kaba hesabı virgülden sonra üç basamak hassasiyetinde kesin gerçek sanma; sistem yayına yaklaştıkça gerçek yük testleri (`k6`, `Locust`) yapmadan sadece kâğıt üzerindeki sayıya güvenme.',
          en: 'Avoid treating rough paper estimates as exact numbers down to the megabyte—always verify real bottlenecks with staging load tests once code exists.',
        },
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
        tr: '"Sistemimiz %100 hiç kesilmesin!" cümlesi kulağa harika gelir ama gerçek dünyada fiziksel olarak imkânsızdır; ona yaklaşmaya çalışmak bile maliyeti göklere çıkarır ve hiçbir yeni güncelleme yapamaman anlamına gelir. Bunun yerine güvenilirliği üç ölçülebilir basamağa böleriz.\n\n**SLI (Hizmet Düzeyi Göstergesi)** ölçtüğümüz gerçek sayıdır: örneğin *"son 30 günde 300 ms altında yanıt veren başarılı HTTP 200 isteklerinin oranı."* **SLO (Hizmet Düzeyi Hedefi)** kendi iç hedefimizdir: *"Bu oran en az %99.9 olsun."* **SLA (Hizmet Düzeyi Sözleşmesi)** ise müşteriyle imzalanan hukuki taahhüttür: *"Örneğin %99.5’in altına düşersek fatura iadesi öderiz."*\n\n%99.9 hedef koyduğunda ayda yaklaşık **43.8 dakikalık** bir hata payın kalır. İşte bu paya **Hata Bütçesi (Error Budget)** denir ve yeni özellik çıkarma hızı ile sistem kararlılığı arasındaki tartışmayı adil bir matematiğe bağlar.',
        en: 'Promising "100% uptime forever" sounds reassuring, yet it is physically impossible—internet fiber cuts, hardware fails, and every software release carries some risk. Instead, reliable teams manage uptime through three clear tiers.\n\nFirst, an **SLI (Service Level Indicator)** is the concrete measurement—such as *"percentage of checkout requests returning HTTP 200 under 300 ms."* Second, an **SLO (Service Level Objective)** is your internal engineering target, like **99.9%**. Third, an **SLA (Service Level Agreement)** is the external legal contract promising refunds if uptime drops below a looser threshold such as 99.5%.\n\nA 99.9% monthly SLO leaves roughly **43.8 minutes** of allowed failure per month. That allowance is your **Error Budget**—an objective currency trading off feature launch speed against reliability.',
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
        tr: '**Temel Mekanizma ("Dokuzlar" Matematiği):** Erişilebilirlik hedefleri şu kesinti sürelerine denk gelir: **%99** ("iki dokuz") yılda 3.65 gün, **%99.9** ("üç dokuz") ayda 43.8 dakika, **%99.99** ("dört dokuz") ayda yalnızca 4.38 dakika kesinti hakkı tanır. Dış **SLA** her zaman iç **SLO**’dan daha gevşek seçilir (ör. SLO %99.9, SLA %99.5); böylece yasal tazminat tetiklenmeden çok önce iç alarmlar ekibi uyarır.\n\n**Perde Arkasında Yanma Hızı (Burn Rate) & Hata Bütçesi Politikası:** Modern SRE ekipleri yalnızca "ay sonunda %99.9 tuttu mu?" diye beklemez; **Yanma Hızı (Burn Rate)** hesaplar. Eğer 30 günlük bütçenin %10’u sadece 1 saatte eriyorsa alarm hemen çalar. Bütçe sıfırlandığında ürün ve SRE arasındaki önceden imzalanmış **Error Budget Policy** devreye girer: yeni özellik yayınları durdurulur ve tüm ekip test, otomasyon ve kararlılık işlerine geçer.\n\n**Ölçek ve Maliyet Gerçeği:** %99.9’dan %99.99’a çıkmak, tek bölgeden (**Multi-AZ**) çıkıp kıtalararası aktif-aktif (**Multi-Region**) veritabanı replikasyonu ve saniyeler içinde çalışan otomatik **Failover** kurmayı gerektirir. Bu sıçrama altyapı ve mühendislik maliyetini kolayca 5–10 katına çıkarabilir; bu yüzden her servis iş etkisine göre hedef almalıdır.',
        en: '**Core Mechanism (The Math of Nines):** Availability percentages translate directly into downtime budgets: **99%** ("two nines") allows 3.65 days/year, **99.9%** ("three nines") allows 43.8 minutes/month, and **99.99%** ("four nines") shrinks to just 4.38 minutes/month. Always keep external **SLA** looser than internal **SLO** (e.g., 99.5% SLA vs 99.9% SLO) so internal alarms fire long before legal penalties hit.\n\n**Under the Hood Burn Rate & Policy:** Rather than waiting until month-end, SRE teams monitor **Error Budget Burn Rate**—alerting immediately if a spike burns 5–10% of the monthly budget in a single hour. When the budget hits zero, a pre-agreed **Error Budget Policy** freezes risky feature launches and shifts sprint capacity exclusively to reliability fixes and postmortem action items.\n\n**Scale & Cost Reality:** Jumping from 99.9% to 99.99% isn’t a config tweak—it requires **Multi-Region** active-active databases, automated sub-minute **Failover**, and strict dependency isolation, often multiplying cloud and operational costs 5x–10x.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla ekibin teslim hızı ile sistem kararlılığı arasında tartışma yaşadığı canlı SaaS ürünlerinde ve B2B müşteri sözleşmelerinde somut SLI/SLO + Error Budget tanımla.',
          en: 'Define clear SLIs, internal SLOs, and Error Budgets on live SaaS platforms and B2B APIs to settle feature-velocity vs stability debates objectively.',
        },
        avoidWhen: {
          tr: 'Henüz ödeme yapan kullanıcısı olmayan erken prototiplerde veya iç araştırma araçlarında %99.99 hedefi koyup pahalı çok bölgeli altyapı kurma; sade tek bölge mimariyle hızlı öğren.',
          en: 'Avoid chasing 99.99% multi-region SLOs for pre-launch MVPs or internal tools where an occasional 10-minute restart is harmless and speed of iteration matters most.',
        },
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
        tr: 'GitHub’da gördüğün her "ücretsiz ve herkese açık" kod aynı hukuki kurallara tabi değildir. Hatta bir depoda **LICENSE (Lisans)** dosyası hiç yoksa, varsayılan telif hukuku gereği o kodu ticari bir üründe kopyalayıp kullanman teknik olarak yasaktır.\n\nAçık kaynak dünyası iki ana kampa ayrılır. **İzin Verici (Permissive — MIT, Apache 2.0)** lisanslar *"Bu kodu alıp kendi kapalı ticari üründe bile satabilirsin, yeter ki benim telif notumu bırak"* der. **Copyleft (GPL, AGPL)** lisanslar ise *"Benim kodumu kendi ürününe katarsan, ortaya çıkan yeni ürünün kodunu da aynı özgür lisansla herkese açmak zorundasın"* şartını koşar.\n\nBunun yanında mühendislikte bir de **Kendin Yap vs Satın Al (Build vs Buy)** kararı vardır: şirketini rakiplerinden ayıran çekirdek özelliği kendin yazarsın; ama e-posta gönderimi, kredi kartı ödeme altyapısı veya kimlik girişi gibi standart işleri sıfırdan yazmak yerine hazır servislerden alırsın.',
        en: 'Seeing public code on GitHub does NOT automatically make it free to copy into any commercial product. In fact, a repository with no `LICENSE` file defaults to "all rights reserved," meaning reuse is legally prohibited.\n\nOpen-source licenses fall into two broad families. **Permissive licenses (MIT, BSD, Apache 2.0)** let you embed the code inside closed, commercial software as long as you preserve the copyright notice. **Copyleft licenses (GPL, AGPL)** require that any combined derivative software you ship must also share its source code under that same open license.\n\nAlongside license hygiene sits the **Build vs Buy** decision: invest your scarce engineering hours in the core product features that make your company unique, while buying or adopting battle-tested SaaS/OSS for commodity plumbing like payments, transactional email, or auth.',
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
        tr: '**Temel Mekanizma (Lisans Aileleri ve Tetikleyiciler):** **MIT ve BSD** en yalın izin verici lisanslardır; yalnızca telif bildiriminin korunmasını ister. **Apache 2.0** buna ek olarak katkıcıların kullanıcıya **patent** davası açmayacağına dair açık bir patent koruması verir. **GPLv3** kodu ikili dosya (Binary) olarak dağıttığında kaynak kodu açma yükümlülüğü doğururken, **AGPLv3** kodu dağıtmadan yalnızca kendi bulut sunucunda (**SaaS**) çalıştırıp ağ üzerinden sunsan bile kaynak kodunu kullanıcıya açmanı zorunlu kılar.\n\n**Perde Arkasında Kaynak-Açık (Source-Available) & Otomatik Denetim:** Son yıllarda dev bulut sağlayıcılarının açık kaynak veritabanlarını alıp rakip servis olarak satmasını engellemek için **BSL (Business Source License)** veya **SSPL** gibi *Source-Available* modeller yaygınlaştı; bunlar kodu okumanı sağlar ama ticari barındırma hakkını kısıtlar. Büyük ekipler CI boru hattına otomatik lisans tarayıcıları (**FOSSA**, `license-checker`) ekleyerek projeye yanlışlıkla `AGPL` paket girmesini engeller.\n\n**Build vs Buy ve Soyutlama Sınırı:** Ödeme (Stripe), kimlik doğrulama (Auth0/Clerk) veya video işleme gibi alanlarda "Satın Al" kararı aylarca mühendislik zamanı kazandırır. Tek risk **Satıcıya Kilitlenme (Vendor Lock-in)** durumudur; bu yüzden dış servisin SDK’sını tüm dosyalara yaymak yerine küçük bir iç arayüz (**Adapter/Wrapper**) arkasına sarmak gelecekte sağlayıcı değiştirmeyi kolaylaştırır.',
        en: '**Core Mechanism (License Families & Triggers):** **MIT and BSD** permit closed commercial reuse with minimal attribution. **Apache 2.0** adds an explicit **patent grant**, protecting adopters against contributor patent claims. By contrast, **GPLv3** requires sharing derivative source whenever binaries are distributed, while **AGPLv3** closes the cloud loophole—triggering source disclosure even if you only run the software on your own server as a network **SaaS**.\n\n**Under the Hood Source-Available & CI Audits:** To prevent hyperscalers from reselling open-source projects as competing managed clouds, several vendors adopted **Source-Available** licenses like **BSL** or **SSPL**—code is visible, yet commercial hosting is restricted. Mature teams automate dependency license scanning (e.g., `license-checker`, FOSSA) inside CI so an `AGPL` package never slips in unnoticed.\n\n**Build vs Buy Architecture:** Buying commodity tools (Stripe for payments, Resend/SES for email) saves months of compliance and edge-case work. To mitigate **Vendor Lock-in** and future price hikes, wrap third-party SDKs behind a thin internal **Adapter** interface rather than coupling business logic directly to one vendor.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Ticari bir ürüne yeni bir açık kaynak kütüphane eklemeden önce lisansını kontrol et (`MIT`/`Apache 2.0` güvenlidir); şirketin temel rekabet avantajı olmayan ödeme, e-posta, auth gibi altyapılarda Build yerine Buy seç.',
          en: 'Audit licenses (`MIT`/`Apache 2.0` for closed commercial apps) before adding new packages, and choose Buy/SaaS for non-differentiating plumbing like billing, email, or auth.',
        },
        avoidWhen: {
          tr: 'Ticari kapalı kaynaklı bir SaaS içine hukuk onayı olmadan `AGPL` lisanslı kod katma; ayrıca ürünün asıl değerini ve gizli algoritmasını dış bir SaaS sağlayıcısına teslim edip çekirdeğini dışa bağımlı bırakma.',
          en: 'Never pull `AGPL` dependencies into closed commercial SaaS without legal sign-off, and avoid outsourcing your core proprietary product differentiator to an external black-box vendor.',
        },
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
        tr: 'Yapay zekâ kodlama asistanları ve ajanları artık birkaç saniyede 200 satır çalışan kod yazabiliyor. Bu durum birçok öğrencinin aklına şu soruyu getiriyor: *"Acaba artık veri yapılarını, işletim sistemlerini veya mimariyi öğrenmeye gerek kalmadı mı?"* Gerçekte olan bunun **tam tersidir**.\n\nKod yazmak (tuşlara basmak) ucuzladıkça **kod okumak, gizli hataları görmek, sistem sınırlarını tasarlamak ve güvenliği doğrulamak** 10 kat daha değerli hale geldi. Yapay zekâ olasılığa göre bir sonraki kelimeyi tahmin ettiği için kulağa çok mantıklı gelen ama gerçekte var olmayan bir kütüphane adı uydurabilir (**Halüsinasyon**) ya da yetkilendirme kontrolünü sessizce atlayabilir.\n\nÜretilen kodu hiç okumadan ve test etmeden "çalışıyor gibi" deyip onaylamaya (**Vibe Coding**) kalkışmak tek kullanımlık bir hafta sonu demosunda işe yarar; ama gerçek kullanıcı verisi taşıyan bir üründe aylarca sürecek güvenlik ve bakım krizine yol açar.',
        en: 'AI coding assistants and autonomous agents can now generate 200 lines of working code in seconds. That speed tempts beginners to wonder: *"Do I even need CS fundamentals anymore?"* In reality, the exact opposite is true.\n\nAs typing boilerplate becomes nearly free, the value of **reading code critically, designing clean system boundaries, and spotting subtle bugs** multiplies tenfold. Because language models predict probable tokens rather than reasoning physically about production state, they can confidently invent non-existent APIs (**Hallucinations**) or silently omit an authorization check.\n\nBlindly clicking Accept without reading diffs or running tests—often dubbed **"Vibe Coding"**—can produce a neat weekend prototype, yet in real production software it rapidly builds a fragile mess nobody understands or dares to modify.',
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
        tr: '**Temel Mekanizma (Mühendislik Döngüsünde AI):** Disiplinli AI destekli geliştirme dört adımlı bir döngüdür: 1) Büyük bir işi **küçük, bağımsız doğrulanabilir görevlere** böl; 2) Modele yalnızca ne istediğini değil, mimari kısıtları, örnek dosyaları ve kapsamdışı sınırları (**Context & Constraints**) net ver; 3) Üretilen **diff’in her satırını** tıpkı bir Pull Request inceler gibi oku; 4) **Tip kontrolü (Typecheck), linter ve otomatik birim/entegrasyon testlerini** geçmeden değişikliği asla kabul etme.\n\n**Perde Arkasında Güvenlik Tuzakları:** AI modellerinin en sık ürettiği tehlikeli açıklar şunlardır: saldırganların sahte paket yayınlayıp faydalandığı uydurma kütüphane isimleri (**Slopsquatting**), parametreli sorgu yerine string birleştirme yapan **SQL Injection** açıkları, sunucu tarafı yetki kontrolünü (`userId === ownerId`) unutan uç noktalar ve `.env` gizli anahtarlarını koda gömen taslaklar.\n\n**Ölçek ve Verimlilik Etkisi:** Birim test şablonları, veri dönüşüm betikleri, SQL şeması taslakları ve dokümantasyon gibi tekrarlı işlerde AI ajanları mühendise 3x–5x hız kazandırır. Ancak test paketi (Verification Harness) zayıfsa AI hızı sadece üretim ortamına daha hızlı hata göndermeye yarar; en güçlü kaldıraç daima **sağlam testler + temiz modüler sınırlar** ile gelir.',
        en: '**Core Mechanism (The Disciplined AI Loop):** Effective AI-assisted engineering runs on a tight four-step loop: 1) break large goals into **small, verifiable tasks**; 2) feed clear **context, constraints, and existing patterns** before asking for code; 3) review **every line of the generated diff** just like a teammate’s PR; and 4) gate acceptance behind automated **type checks, linters, and tests**.\n\n**Under the Hood Security Risks:** Common AI failure modes include hallucinated package names (exploited by **Slopsquatting** attackers), string-concatenated **SQL Injection** queries, missing server-side ownership checks (`req.user.id === record.ownerId`), race conditions in concurrent updates, and accidentally hardcoded secrets or overly permissive CORS rules.\n\n**Scale & Leverage Reality:** AI excels at scaffolding unit tests, schema migrations, repetitive CRUD endpoints, and exploring unfamiliar codebases—delivering 3x–5x speedups. Yet without a strong automated verification suite, AI velocity simply accelerates technical debt; strong CS fundamentals turn you from a passive prompt-typer into a high-leverage reviewer and architect.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Test yazımı, tekrarlı şablon (boilerplate) üretimi, yabancı kod tabanlarını hızlı anlama, hata mesajı analizi ve küçük iyi tanımlı modüllerde sıkı test doğrulamasıyla birlikte kullan.',
          en: 'Leverage AI coding agents for test scaffolding, boilerplate, migrations, log triage, and well-scoped modules backed by strict type checks and automated tests.',
        },
        avoidWhen: {
          tr: 'Üretilen kodu okumadan kabul etmekten ("Vibe Coding"), kimlik doğrulama/ödeme/şifreleme mantığını test etmeden AI çıktısına bırakmaktan ve anlamadığın karmaşık dağıtık kilit kodlarını körlemesine birleştirmekten kaçın.',
          en: 'Avoid "Vibe Coding" without reading diffs—especially around authentication, billing, cryptography, or concurrency locks where subtle AI bugs silently endanger users.',
        },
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
        tr: 'Bulut bilişim (AWS, Google Cloud, Azure) sunucu satın almadan "kullandığın kadar öde" modeliyle başlamayı kolaylaştırdığı için büyüleyicidir—ta ki sonsuz bir yeniden deneme döngüsü veya unutulmuş bir GPU makinesi yüzünden sabah \$5.000 faturayla uyanana kadar!\n\nGerçek dünyada bulut faturalarını şişiren şey çoğu zaman CPU gücü değildir. En büyük sürprizler; kimsenin kapatmayı akıl etmediği boş sunuculardan, bulut dışına indirilen her gigabyte için kesilen **Veri Çıkış (Egress)** ücretlerinden ve gereksiz yere parçalanmış mikroservisler arasındaki iç ağ trafiğinden gelir.\n\n**FinOps (Bulut Finansal Operasyonları)** ve **Sadelik Mühendisliği**, mühendisin yazdığı her kodun ve kurduğu her mimarinin dolar karşılığını görebilmesidir. Bazen 12 servisi tek bir düzenli uygulamada birleştirmek hem hızı iki katına çıkarır hem de faturayı yarıya indirir.',
        en: 'Cloud platforms feel magical because you can rent servers in seconds on a pay-as-you-go meter—until a runaway retry loop or forgotten GPU cluster rings up a \$5,000 bill overnight.\n\nSurprisingly, raw CPU time is rarely the main culprit behind painful cloud invoices. Most waste comes from idle managed clusters left running 24/7, steep **Network Egress** fees charged whenever data leaves a cloud region to users, and chatty over-engineered microservices paying network fees just to talk to each other.\n\n**FinOps** and **Simplicity Engineering** tie architectural choices directly to unit economics. Keeping systems simple—like a clean Modular Monolith with good database indexes and caching—often runs faster and costs a fraction of sprawling cloud setups.',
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
        tr: '**Temel Mekanizma (Gizli Bulut Maliyet Kalemleri):** Büyük bulut sağlayıcılarında veri yüklemek (**Ingress**) genellikle ücretsizdir, ancak buluttan internete veri çıkarmak (**Egress**, GB başına ~\$0.08–\$0.12) ve hatta aynı bölgedeki farklı veri merkezleri (**Cross-AZ**) arasında bile veri taşımak ücretlidir. Büyük video, görsel veya veri seti sunan uygulamalarda egress faturası sunucu parasını kolayca geçer.\n\n**Perde Arkasında Maliyet Emniyet Kemerleri:** Sağlam FinOps dört kuralı ilk günden uygular: 1) Hesap açıldığı gün **Faturalandırma Alarmı (Billing Alert)** ve sert kota sınırları koy; 2) Otomatik ölçekleyicilere (**Autoscaler / Serverless**) mutlaka üst sınır (`maxInstances` / `maxConcurrency`) tanımla ki DDoS veya sonsuz döngü bütçeyi yakmasın; 3) Sık okunan sorguları Redis ve indekslerle azaltarak pahalı veritabanı büyütmeyi önle; 4) **Modüler Monolit** ile servisler arası JSON/gRPC serileştirme ve ek konteyner maliyetini sıfırla.\n\n**Ölçek ve Buluttan Dönüş (Cloud Repatriation) Dengesi:** Sıfırdan başlarken yönetilen bulut servisleri (RDS, Serverless) mühendis maaşından büyük tasarruf ettirir. Ancak trafik öngörülebilir yüksek bir seviyeye oturduğunda, 1–3 yıllık **Rezerve Kapasite (Reserved Instances)** almak, sıfır-egress obje depolamaya (Cloudflare R2) geçmek veya sabit yükü yüksek performanslı **Bare-Metal / VPS** sunuculara (Hetzner, OVH) taşımak faturayı %50–70 düşürebilir.',
        en: '**Core Mechanism (Hidden Cloud Bill Drivers):** Hyperscalers make uploading data (**Ingress**) free, yet charge steeply for outbound internet traffic (**Egress**, often ~\$0.08–\$0.12/GB) and even traffic crossing Availability Zones (**Cross-AZ**) inside the same region. Media-heavy or analytics products routinely spend more on network transfer and managed DB markups than on raw CPU.\n\n**Under the Hood Cost Guardrails:** Practical FinOps enforces four day-zero safeguards: 1) configure hard **Billing Alerts** and budget caps immediately; 2) always set **max-replica / max-concurrency caps** on autoscalers and serverless triggers so bug loops or traffic floods cannot bankrupt you; 3) trim database IOPS and AI API spend with smart SQL indexes and caching; and 4) keep a **Modular Monolith** to eliminate cross-service serialization and orchestration overhead.\n\n**Scale & Cloud Repatriation Economics:** Managed services save precious engineering hours early on. Yet once load becomes steady and predictable, locking 1–3 year **Reserved Capacity**, adopting zero-egress storage like **Cloudflare R2**, or moving steady workloads onto high-value **Bare-Metal / VPS** hosts can cut infrastructure bills by 50–70%.',
      },
      whenToUse: {
        useWhen: {
          tr: 'İlk bulut hesabını açtığın gün bütçe alarmı ve kota limiti koy; aylık bulut faturan ürün gelirine oranla hızla tırmanmaya veya gereksiz servis karmaşası büyümeye başladığında FinOps optimizasyonu yap.',
          en: 'Set billing alarms and concurrency caps on day zero of any cloud account, and run FinOps right-sizing once steady bills, egress fees, or microservice overhead start eating margins.',
        },
        avoidWhen: {
          tr: 'Aylık sunucu faturan 20–50 dolar düzeyindeyken birkaç dolar kısmak için haftalarca mühendislik zamanı harcama; unutma ki birkaç günlük mühendis maaşı yıllık küçük sunucu faturasından katbekat pahalıdır.',
          en: 'Avoid spending weeks of engineering time to shave \$20 off a tiny monthly bill—engineer salaries dwarf small cloud expenses until scale actually hurts.',
        },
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

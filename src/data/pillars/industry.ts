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
        tr: 'Okulda bir programlama ödevini bitirip teslim ettiğinde hikâye kapanır; notunu alırsın ve o dosyayı bir daha kimse açmaz. Gerçek yazılım dünyasında ise kodu kaydettiğin gün her şey daha yeni başlar: yazdığın program aylar ve yıllar boyunca gerçek insanların verisini, parasını ve zamanını taşır.\n\nBu kadar uzun ömürlü sistemlerde tek başına hızlıca çalışan bir dosya üretmek yetmez. Aynı kod tabanına onlarca kişi dokunduğu için yazdıklarının başkaları tarafından kolayca okunması, her değişikliğin canlıya çıkmadan önce otomatik sınanması ve gece yarısı beklenmedik bir sorun oluştuğunda ekibe erken uyarı gitmesi gerekir.\n\nSektör mühendisliği, "benim bilgisayarımda çalışıyor" rahatlığından çıkıp ekiplerle uyumlu, maliyeti hesaplanmış ve yıllarca ayakta kalabilen ürünler inşa etme olgunluğudur. Bu zihniyet, hangi dili veya aracı kullanırsan kullan seni gerçek bir mühendise dönüştürür.',
        en: 'At university, submitting a coding assignment ends the story—you get a grade and rarely open that folder again. In real software engineering, hitting save is merely day one: your code must live on for months or years while carrying real customer data, money, and expectations.\n\nBecause of that longevity, hacking together something that runs once on your laptop is never enough. Multiple teammates must be able to read and safely modify your work, automated checks have to guard every change before users see it, and live systems need early warnings if anything degrades at 3 AM.\n\nIndustry craft means bridging the gap between textbook exercises and living products. Every technical choice balances delivery speed, team readability, reliability, and real-world operating costs.',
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
        tr: '**Uzmanlık Sınırları ve Teslimat Hattı (Delivery Pipeline):** Üretim kalitesinde yazılım geliştirmek, kodun etrafını saran beş pratik ekseni koordine etmeyi gerektirir: uzmanlık rolleri (Frontend, Backend, SRE, Data/AI), ekip kültürü, geliştirici araç ekosistemi, üretim ekonomisi ve yapay zekâ destekli iş akışları. Yeni bir özellik kodlanmadan önce kısa bir **RFC (Tasarım Belgesi)** ile mimari sınırlar üzerinde uzlaşılır, ardından küçük **Pull Request (PR)** parçaları eşler arası incelemeden (**Code Review**) ve otomatik **CI** test kapılarından geçirilir.\n\n**Aşamalı Yayınlama ve Canlı Telemetri (Progressive Rollouts):** Testlerden geçen derleme çıktısı tüm kullanıcılara tek seferde açılmaz; **Canary Rollout** veya **Feature Flag** anahtarlarıyla trafiğin küçük bir yüzdesine yönlendirilir. Canlı sağlık durumu ise üç telemetri sinyaliyle doğrulanır: düşük maliyetli sayaç/gecikme göstergeleri (**Metrics**), aranabilir yapısal olay kayıtları (**Logs**) ve çoklu servis geçişlerini zamanlayan dağıtık izler (**Traces**).\n\n**Üretim Ekonomisi ve Uzun Vadeli Bakım (Production Economics):** 5 yıl boyunca 30 mühendisin değiştireceği sistemlerde **Kapasite Tahmini (Capacity Estimation)** ile QPS ve depolama mertebeleri baştan hesaplanır. Erişilebilirlik hedefleri (**SLO**) ve **Teknik Borç (Technical Debt)** temizliği planlı yürütülerek hem bulut bütçesi hem de ürün geliştirme hızı korunur.',
        en: '**Specialization Boundaries & The Delivery Pipeline:** Production software wraps code inside five operational pillars: specialized roles, collaborative culture, tooling fluency, unit economics, and AI-assisted workflows. Before heavy implementation begins, teams align on constraints via concise **RFCs**, ship small **Pull Requests** for peer review, and enforce automated **CI** gates covering types, tests, and vulnerability scans.\n\n**Progressive Rollouts & Live Telemetry:** Passing builds are never blasted to 100% of users blindly; **Canary** routing and **Feature Flags** expose changes to a small cohort first. Engineers verify production health through three complementary signals: lightweight counters and latency percentiles (**Metrics**), searchable structured event records (**Logs**), and cross-service request waterfalls (**Traces**).\n\n**Unit Economics & Long-Term Maintainability:** When dozens of contributors evolve a codebase over five years, **Capacity Estimation** prevents premature distributed complexity, **SLOs** balance release velocity against stability, and deliberate **Technical Debt** repayment plus license hygiene protect both engineering speed and cloud margins.',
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
        tr: 'Dışarıdan bakıldığında teknoloji şirketlerindeki herkes bilgisayar başında aynı işi yapıyor gibi görünür; oysa büyük bir hastanede cerrah, radyolog ve acil doktorunun farklı görevleri olması gibi yazılım ekiplerinde de sorumluluklar katmanlara bölünür. Bir ürün büyüdükçe tek bir kişinin hem görsel arayüzü hem sunucu güvenliğini hem de veri altyapısını en derin düzeyde aynı anda yürütmesi imkânsızlaşır.\n\nBir grup mühendis kullanıcının dokunduğu ekranların anlaşılır ve akıcı olmasına odaklanırken, başka bir grup arka plandaki sunucularda kuralları işletip verileri korur. Diğer ekipler ise bu makinelerin kesintisiz çalışmasını sağlar ya da biriken ham verilerden anlamlı analizler ve akıllı özellikler çıkarır.\n\nBu iş bölümünü baştan tanımak hem kendi kariyer yolunu seçerken neye odaklanacağını netleştirir hem de takımdaki diğer arkadaşlarının hangi kısıtlarla uğraştığını bilerek çok daha uyumlu çalışmanı sağlar.',
        en: 'From the outside, everyone in tech looks like they are doing the exact same job—typing code on a laptop. Yet just as a hospital divides care among surgeons, radiologists, and emergency physicians, growing software products span distinct layers that become too deep for one person to master simultaneously.\n\nOne group focuses on making the screens people touch clear and responsive, while another builds the invisible server rules and databases behind every click. Meanwhile, infrastructure specialists keep cloud machines healthy and automated, and data specialists turn raw activity into reliable insights and smart product features.\n\nSeeing how these tracks fit together helps you choose a deliberate career direction and collaborate smoothly with teammates working on neighboring parts of the stack.',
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
        tr: '**Full-Stack Genelcilikten Katmanlı Uzmanlaşmaya Geçiş:** Erken aşama girişimlerde 3–5 kişilik ekipler arayüzden veritabanı şemasına ve bulut dağıtımına kadar tüm yığını üstlenen **Full-Stack (Tam Yığın)** modelle hız kazanır. Organizasyon 20+ mühendisi aşıp trafik arttıkça, her katmandaki derin darboğazlar ve **Conway Yasası (Conway’s Law)** gereği sahiplik sınırları rolleri Frontend, Mobile, Backend, Platform, SRE, AppSec ve Data/AI kulvarlarına ayırır.\n\n**Altyapı ve Güvenlik Katmanları (Platform, SRE & AppSec):** Büyük ölçekte **Platform Mühendisliği**, ürün geliştiricilerin bilişsel yükünü azaltmak için tek komutla servis ve veritabanı açılan self-servis **İç Geliştirici Platformları (IDP / Golden Paths)** kurar. **SRE (Site Reliability Engineering)** erişilebilirlik hedeflerini (**SLO**), hata bütçelerini ve otomatik ölçeklemeyi yönetirken; **AppSec (Uygulama Güvenliği)** tehdit modelleme, erişim denetimi ve bağımlılık taramalarını yürütür.\n\n**T-Tipi (T-Shaped) Yetkinlik Matrisi:** En dayanıklı mühendislik profili **T-Shaped** olandır: yatay eksen HTTP, SQL, Git, Linux ve temel bilgisayar bilimleri okuryazarlığını; dikey eksen ise seçilen tek bir alandaki derin uzmanlığı temsil eder. Bu denge sayesinde kendi alanında karmaşık sorunları çözerken komşu ekiplerin kısıtlarına da kör kalmazsın.',
        en: '**From Full-Stack Generalism to Layered Specialization:** Early startups rely on 3–5 **Full-Stack** generalists shipping end-to-end across UI, APIs, and deployments without handoff friction. Once teams pass ~20 engineers and traffic scales, deep layer-specific bottlenecks—and **Conway’s Law** ownership boundaries—split tracks into Frontend, Mobile, Backend, Platform, SRE, AppSec, and Data/AI.\n\n**Infrastructure, Reliability & Security Tracks (Platform, SRE, AppSec):** At scale, **Platform Engineers** lower cognitive load by building self-service **Internal Developer Platforms (IDPs)** and paved **Golden Paths** for provisioning services. **SREs** apply software engineering to operations through **SLOs**, **Error Budgets**, and automated scaling, while **AppSec** owns threat modeling, IAM boundaries, and dependency audits.\n\n**The T-Shaped Competency Matrix:** The most resilient career architecture is **T-shaped**: a broad horizontal bar covering HTTP, SQL, Git, and OS fundamentals paired with a deep vertical bar of mastery in one domain. You solve hard niche bottlenecks while communicating fluently across neighboring teams.',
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
        tr: 'Tek başına birkaç yüz satırlık bir proje yazarken her şey kolaydır; çünkü neyin nerede olduğunu ve neden öyle yazıldığını zaten aklında tutarsın. Ama aynı kod tabanında onlarca kişinin yıllarca birbirinin işini bozmadan, kavga etmeden ve yavaşlamadan üretebilmesi için ortak alışkanlıklara ihtiyaç vardır.\n\nSağlıklı ekipler kodu ortak alana sokmadan önce başka birinin gözünden geçirir, büyük değişikliklere başlamadan önce fikri kısaca yazılı olarak paylaşır ve aceleyle bırakılan dağınıklıkları düzenli aralıklarla temizler. Canlı sistemde bir sorun çıktığında ise suçlu aramak yerine sistemin o hataya neden izin verdiğini birlikte düzeltirler.\n\nBu ortak kurallar sayesinde bilgi tek bir kıdemli çalışanın kafasına hapsolmaz; ekibe yeni katılan biri bile ilk haftasından itibaren güvenli korkuluklar eşliğinde katkı sunabilir.',
        en: 'Writing a few hundred lines solo feels effortless because the entire mental map lives inside your own head. Keeping dozens of engineers editing the same codebase for years without breaking each other’s features or grinding to a halt requires shared team habits.\n\nHealthy teams ask a second pair of eyes to review edits before merging, sketch large ideas on paper before heavy coding begins, and schedule time to tidy up rushed shortcuts. When live systems fail, they strengthen missing guardrails rather than hunting for someone to punish.\n\nWith these habits in place, vital context never stays locked inside one veteran’s head—even a brand-new hire can ship safely during week one.',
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
        tr: '**Eşler Arası İnceleme ve Ön Tasarım (Pull Requests & RFCs):** Yüksek performanslı ekiplerde büyük değişiklikler kodlanmadan önce 1–2 sayfalık bir **RFC / Design Doc** ile tartışılır; böylece yanlış mimari kararlar haftalarca kodlandıktan sonra değil, 20 dakikalık okumayla en başta yakalanır. Uygulama aşamasında ise iş 150–250 satırlık küçük **Pull Request (PR)** dilimlerine bölünerek hem hata yakalama oranı artırılır hem de ekip içi bilgi yayılır.\n\n**Otobüs Faktörü ve Teknik Borç Bütçelemesi (Bus Factor & Tech Debt):** Kritik bir modülü yalnızca tek bir mühendisin anlaması (**Bus Factor = 1**) şirket için ciddi operasyonel risktir; zorunlu kod incelemesi ve açık dokümantasyon bu tekil bağımlılığı kırar. Eş zamanlı olarak ekipler stratejik kestirmeleri kayıt altında tutar ve sürekli değişen sıcak modülleri planlı iyileştirme bütçesiyle temizler.\n\n**Suçlayıcı Olmayan Kesinti Öğrenimi (Blameless Postmortem & Guardrails):** İnsan hatasını kaçınılmaz kabul eden ekipler, kesinti sonrasında bireyleri azarlamak yerine sisteme mekanik korumalar ekler. Yanlışlıkla canlı veritabanını silmeyi engelleyen onay kilitleri, otomatik geri alma eşikleri (**Auto-Rollback**) ve hız limitleri (**Rate Limiting**) uzun vadeli teslim hızını psikolojik güvenle birlikte büyütür.',
        en: '**Peer Review & Upfront Design Alignment (PRs & RFCs):** High-performing teams align on non-trivial changes using concise 1–2 page **Design Docs (RFCs)** so flawed assumptions get caught in a 20-minute read rather than after weeks of coding. Implementation then flows in focused 150–250 line **Pull Requests**, boosting defect detection and spreading architectural context across reviewers.\n\n**Reducing Bus Factor & Budgeting Technical Debt:** Letting vital subsystems live inside one engineer’s head (**Bus Factor = 1**) creates severe operational fragility; shared reviews and living ADRs eliminate single points of failure. Teams also track deliberate shortcuts explicitly and allocate continuous sprint capacity to pay down debt in high-churn modules.\n\n**Blameless Postmortems & Mechanical Guardrails:** Assuming humans inevitably slip under fatigue, blameless teams respond to outages by installing mechanical safeguards rather than punishing individuals. Automated CI gates, destructive-action confirmations, and canary auto-rollbacks raise long-term velocity alongside psychological safety.',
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
        tr: 'Birçok bilgisayar mühendisliği öğrencisi algoritmaları ve dil sözdizimini iyi öğrenir ama ilk iş gününde siyah bir komut ekranıyla karşılaşınca veya canlı sunucu yavaşlayınca ne yapacağını şaşırır. Çünkü geleneksel derslerde kodu yazdıktan sonra onu hızla aramayı, otomatik sınamayı ve çalışırken izlemeyi sağlayan günlük alet çantası pek anlatılmaz.\n\nBu alet çantası bir marangozun keskin testeresi, metresi ve su terazisi gibidir: fareyle klasör klasör gezmek yerine klavyeden saniyeler içinde binlerce dosyayı taramana, her değişiklikte kontrol robotlarını otomatik çalıştırmana ve bir arıza çıktığında tahmin yürütmek yerine doğrudan ölçüm yapmana yarar.\n\nGünlük mühendislik araçlarına hâkim olduğunda hem her görevde katlanarak zaman kazanırsın hem de canlı sistemlerdeki sorunları soğukkanlılıkla dakikalar içinde çözersin.',
        en: 'Many CS students master algorithms yet feel lost on their first job when dropped into a blank terminal or asked why a live service suddenly stalled. Lectures rarely cover the practical daily workbench for inspecting, testing, and diagnosing software.\n\nThink of this toolkit like a carpenter’s sharp saws, tape measure, and spirit level: tools that let you search thousands of files from the keyboard in seconds, trigger automated checks on every edit, and inspect live execution instead of guessing blindly when something breaks.\n\nFluency with your daily workbench compounds across every language and project you touch, turning frantic trial-and-error into calm, repeatable problem solving.',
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
        tr: '**Kabuk Birleştirilebilirliği ve Komut Satırı Akışları (CLI & Pipes):** Profesyonel iş akışının ilk ayağı, metin akışlarını (`stdin` / `stdout`) boru hatlarıyla (`|`) bağlayan komut satırı ustalığıdır. `ripgrep` (`rg`), `jq`, `awk` ve şifreli uzak erişim (**SSH**) kombinasyonu, masaüstü arayüzü olmadan gigabaytlarca logu ve JSON API çıktısını saniyeler içinde filtrelemeyi sağlar.\n\n**Otomatik Doğrulama ve Kademeli Dağıtım (CI/CD Gates):** Her Git gönderiminde temiz bir konteynerde çalışan **CI** robotları kilitli bağımlılıkları kurar, statik tip kontrolünü, linter kurallarını ve testleri doğrular. Geçen derlemeler **CD** hattıyla önce trafiğin küçük bir dilimine (**Canary**) açılırken hata oranı eşikleri anlık izlenir.\n\n**Canlı Telemetri, Adım Adım Hata Ayıklama ve Profilleme (Observability & Flamegraphs):** Üretimde **Logs, Metrics ve Traces** üçlüsüyle kuyruk gecikmeleri (`p95`, `p99`) takip edilir; yerelde veya testte ise tahminle `print()` eklemek yerine adım adım **Debugger** ve CPU **Flamegraph** profilleri kullanılarak darboğazların gerçek yüzdesi ölçülür.',
        en: '**Shell Composability & Command-Line Streams (CLI & Pipes):** The first pillar of daily tooling is composing focused Unix utilities (`rg`, `jq`, `awk`) across standard streams (`stdin`/`stdout`) with pipes (`|`) alongside encrypted **SSH** sessions—slicing gigabytes of logs or JSON payloads in seconds without a GUI.\n\n**Automated Verification & Progressive Delivery (CI/CD Gates):** Every push wakes clean **CI** runners that install locked dependencies and enforce lint, type checks, and test suites. Passing immutable builds advance through **CD** pipelines using **Canary** or **Blue-Green** traffic shifting guarded by automated rollback thresholds.\n\n**Live Telemetry, Step Debuggers & CPU Flamegraphs:** In production, unified **Logs, Metrics, and Traces** expose `p95`/`p99` tail latency rather than misleading averages; locally and in staging, step-through debuggers, `git bisect`, and sampling **CPU Flamegraphs** replace guesswork with hard measurements.',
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
        tr: 'Bir uygulamanın kendi bilgisayarında sorunsuz çalışması güzeldir ama aldatıcı derecede kolaydır; çünkü orada tek kullanıcı sensin, internetin kesilmez ve ay sonunda kimse sana sunucu faturası veya yasal kesinti cezası kesmez. Yazılımı gerçek kullanıcıların önüne çıkardığın canlı ortam ise bambaşka kurallarla işler.\n\nCanlı dünyada mühendisler yalnızca "kod çalışıyor mu?" diye sormaz: "Bir milyon kişi aynı anda girerse kaç makine ve ne kadar disk gerekecek?", "Sistem ayda en fazla kaç dakika kapalı kalabilir?" ve "Bu özelliği sıfırdan kendimiz yazmaya aylar harcamak yerine hazır bir hizmet kullanmak daha mı kârlı?" sorularını da yanıtlarlar.\n\nÜretim bilinci, teknik kararları her zaman gerçek maliyet, geliştirici zamanı, güvenilirlik sözleri ve yasal lisans sınırlarıyla birlikte tartabilme olgunluğudur.',
        en: 'Running an app smoothly on your own laptop is comforting yet forgiving—you are the only user, traffic never surges, and nobody hands you a cloud invoice or legal penalty for downtime. Real **Production** environments operate under strict constraints of economics, uptime, and law.\n\nBefore shipping to live customers, engineers must answer practical questions: how much hardware and disk will a million daily users demand, how many minutes of outage break customer promises, and is it wiser to rent an existing service than burn months rebuilding commodity plumbing from scratch?\n\nA production mindset connects every technical choice to real cloud budgets, engineering hours, reliability contracts, and open-source licensing rules.',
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
        tr: '**Mertebe Hesabı ve Kapasite Planlaması (Back-of-the-Envelope Math):** Mimarî seçime geçmeden önce günlük trafik `10⁵` saniyeye bölünerek ortalama ve `3x–5x` **Peak QPS** çıkarılır; okuma/yazma oranı belirlenir ve satır boyutu × 5 yıllık büyüme × `~2x` indeks payıyla veritabanının tek diske mi yoksa dağıtık parçalara (**Sharding**) mı ihtiyaç duyduğu hesaplanır.\n\n**Güvenilirlik Sözleşmeleri ve Hata Bütçesi (SLI, SLO, SLA & Error Budget):** Her servis ölçülebilir bir gösterge (**SLI**), bu göstergeden daha sıkı bir iç hedef (**SLO**, ör. `%99.9` = ayda 43.8 dk kesinti payı) ve müşteriyle imzalanan daha gevşek bir hukuki sözleşme (**SLA**, ör. `%99.5`) tanımlar. Kalan **Error Budget**, ürün hızı ile sistem kararlılığı arasındaki kararı nesnel matematiğe bağlar.\n\n**Satın Alma Ekonomisi ve Açık Kaynak Lisans Hijyeni (Build vs Buy & Licenses):** Mühendislik saati en pahalı kaynak olduğu için ürünün benzersiz rekabet avantajı olmayan kimlik doğrulama, ödeme ve e-posta gibi emtia işler SaaS veya olgun açık kaynakla çözülür. Kullanılan tüm paketler **MIT / Apache 2.0** (ticari uyumlu) ve **GPL / AGPL** (kaynak açma tetikleyicili) ayrımıyla CI’da denetlenir.',
        en: '**Order-of-Magnitude Capacity Math (QPS, Storage & Hot RAM):** Before committing to distributed infrastructure, engineers divide daily requests by `10⁵` seconds to estimate average and `3x–5x` **Peak QPS**, weigh read/write ratios, and multiply row bytes by 5-year growth (`×2` for indexes/backups) to see whether one SSD suffices or sharding is truly needed.\n\n**Reliability Contracts & Error Budgets (SLI / SLO / SLA):** Teams measure concrete **SLIs** (e.g., successful requests under 300 ms), set internal **SLOs** (like `99.9%`, yielding 43.8 minutes/month of **Error Budget**), and keep external **SLAs** looser (e.g., `99.5%`) so internal alarms fire long before financial penalties trigger.\n\n**Build vs Buy Economics & Open-Source License Hygiene:** Because engineering salaries outweigh most server bills, teams buy or adopt proven tools for commodity plumbing (auth, payments, email) and focus custom code on core IP—while scanning dependencies in CI to keep permissive **MIT/Apache 2.0** packages distinct from **GPL/AGPL** obligations.',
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
        tr: 'Teknoloji dünyasında neredeyse her iki yılda bir "Eski yöntemler öldü, artık herkes buna geçiyor!" rüzgârı eser. Sosyal medyada bir dönem her uygulamanın onlarca mikro parçaya bölünmesi gerektiği savunulur, başka bir dönem ise artık kimsenin kod yazmasına gerek kalmayacağı manşetleri parlar.\n\nDeneyimli bir mühendis bu gürültüye kapılmaz; karşısına çıkan her yeni trendde sakin kalıp tek bir pratik soru sorar: "Bu yaklaşım benim şu an gerçekten yaşadığım bir tıkanıklığı mı çözüyor, yoksa küçük bir ürüne gereksiz bakım yükü ve karmaşa mı ekliyor?"\n\nKalıcı sektör dönüşümleri gürültülü sloganlarda değil, gerçek verimlilik ve maliyet dengesinin buluştuğu sessiz alışkanlıklarda ortaya çıkar: akıllı kod asistanlarını sıkı doğrulama ile kullanmak ve abartılı bulut yapıları yerine sade mimarilere dönmek gibi.',
        en: 'Nearly every two years, the tech world announces that classic practices are dead and everyone must rewrite everything around the latest trend. One season pushes splitting small apps into dozens of services; the next claims human software engineers are obsolete.\n\nExperienced engineers filter hype from signal by asking one grounded question: "Does this shift solve a real bottleneck we actually face today, or does it just bolt on operational complexity we have to maintain at 3 AM?"\n\nLasting industry shifts happen quietly where developer leverage meets real economics—pairing modern AI workflows with strict verification and trading bloated cloud sprawl for clean, cost-aware simplicity.',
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
        tr: '**AI Destekli Geliştirmede Darboğazın Kodlamadan Doğrulamaya Kayması:** Büyük dil modelleri şablon kodları ve CRUD uç noktalarını neredeyse sıfır maliyetle üretir; ancak halüsinasyonlu paketler, eksik yetki kontrolleri ve dağınık diff riskini artırır. Bu nedenle mühendislik kaldıracı kod yazma hızından **mimari sınır çizme, satır içi diff inceleme ve otomatik test paketi (Verification Harness)** kurmaya kaymıştır.\n\n**Dağıtık Vergisinden Kaçış ve Modüler Monolit Dönüşü:** Erken aşamada onlarca mikroservise bölünen sistemler her işlemde JSON/gRPC serileştirme maliyeti, ağ gecikmesi ve dağıtık hata ayıklama zorluğu (**Distributed Tax**) öder. Birçok ekip iç sınırları temiz tutulmuş **Modüler Monolit** + iyi indekslenmiş tek **PostgreSQL** mimarisine dönerek hem geliştirme hızını hem `p99` gecikmesini iyileştirir.\n\n**FinOps ve Pragmatik Teknoloji Seçimi (Boring Technology):** Yönetilen bulut servisleri, veri çıkış (**Egress**) ücretleri ve gereksiz konteyner kümeleri faturayı şişirdiğinde ekipler **FinOps** ve sabit yükte **Cloud Repatriation (Bare-Metal/VPS)** ile %50–70 tasarruf sağlar. Özgeçmişe havalı görünsün diye kanıtlanmamış araç seçmek (**Resume-Driven Development**) yerine "sıkıcı ama güvenilir" teknolojilere yaslanılır.',
        en: '**The Verification Shift in AI-Assisted Engineering:** Language models make generating boilerplate and CRUD endpoints nearly free, yet they introduce subtle logic regressions, missing auth checks, and hallucinated APIs. Consequently, engineering leverage shifts away from raw typing speed toward **architectural framing, strict diff review, and automated verification suites**.\n\n**Escaping the Distributed Tax via Modular Monoliths:** Splitting small-to-mid systems prematurely into dozens of microservices imposes heavy **Distributed Tax**—network serialization overhead, partial failures, and multi-hop debugging. Returning to cleanly bounded **Modular Monoliths** backed by well-indexed single-node **PostgreSQL** slashes latency while keeping deployments simple.\n\n**FinOps Discipline & Pragmatic "Boring Technology" Bets:** As cloud egress fees, idle managed clusters, and cross-AZ traffic inflate invoices, teams apply **FinOps** caps or **Cloud Repatriation** onto predictable bare-metal/VPS hosts for 50–70% savings—rejecting **Resume-Driven Development** in favor of proven, boring tools.',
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
        tr: 'Telefonunda veya tarayıcında bir uygulamayı açtığında karşına çıkan her düğme, form kutusu, renk ve akıcı geçiş **Ön Yüz (Frontend)** ya da **Mobil** geliştiricilerin işidir. Onların temel amacı, kullanıcının ne yapacağını hiç düşünmeden anlamasını ve ekranın parmağının altında takılmadan akmasını sağlamaktır.\n\nSen o ekrandaki "Ödeme Yap" düğmesine bastığın anda bayrağı **Arka Yüz (Backend)** devralır. Kullanıcı onu hiç görmez ama uzak bir sunucuda çalışarak gerçekten sen misin diye kontrol eder, hesabındaki bakiyeyi doğrular ve işlemi kalıcı olarak kaydeder.\n\nBu iki taraf birbirinden kopuk değildir; tıpkı bir restoranın salonu ile mutfağının yazılı sipariş fişleriyle anlaşması gibi, net veri sözleşmeleri üzerinden sürekli haberleşirler.',
        en: 'Whenever you open a web or mobile app, every button, input field, chart, and smooth transition is built by **Frontend** or **Mobile** engineers. Their goal is making interfaces effortless to understand and snappy under your fingers across dozens of screen sizes.\n\nThe instant you tap "Pay Now," the baton passes to **Backend** engineering. Running silently on remote servers, the backend confirms your identity, enforces business rules, checks balances or inventory, and saves records safely.\n\nClient screens and backend servers never work in isolation: just like a dining room passing clear order tickets to a kitchen, they collaborate continuously across strict data contracts.',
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
        tr: '**İstemci Durumu, Tarayıcı Çizim Hattı ve Erişilebilirlik (Frontend & a11y):** Frontend mühendisliği yalnızca görsel yerleşim değil, istemci **State Yönetimi**, bileşen ağacı yeniden çizim maliyeti, **Core Web Vitals** (`LCP` yükleme, `INP` etkileşim gecikmesi, `CLS` kayma) optimizasyonu ve klavye/ekran okuyucu uyumu (**Accessibility / a11y**) demektir.\n\n**Sunucu Sözleşmeleri ve Mobil Cihaz Kısıtları (APIs, N+1 & Offline Sync):** Backend katmanı **REST, GraphQL veya gRPC** sözleşmelerini tasarlar, **AuthN/AuthZ** uygular, veritabanında `N+1` sorgu darboğazlarını önler ve ağır işleri arka plan kuyruklarına aktarır. Mobil mühendisler bunlara ek olarak pil bütçesini, kesintili hücresel bağlantılarda yerel önbellek senkronizasyonunu (**Offline-First**) ve App Store / Play Store inceleme döngülerini yönetir.\n\n**Güvenilmez İstemci İlkesi ve Yetki Sınırı (Client-Server Trust Boundary):** Tarayıcı veya telefonda çalışan her kod kullanıcı tarafından incelenebilir, durdurulabilir ve sahte isteklerle değiştirilebilir. İstemci tarafındaki form kontrolleri yalnızca anlık kullanıcı deneyimi içindir; fiyat, indirim, kota ve sahiplik yetkisi gibi her kritik kural **Backend** sunucusunda sıfırdan yeniden doğrulanmalıdır.',
        en: '**Client State, Rendering Pipelines & Accessibility (Frontend & a11y):** Modern Frontend engineering spans synchronized client **State Management**, avoiding wasted DOM/component re-renders, optimizing **Core Web Vitals** (`LCP`, `INP`, `CLS`), and guaranteeing semantic keyboard and screen-reader **Accessibility (a11y)**.\n\n**Server API Contracts & Mobile Hardware Constraints:** Backend engineers design **REST/GraphQL/gRPC** schemas, enforce **AuthN/AuthZ**, eliminate `N+1` SQL bottlenecks, and offload slow work to async queues. Mobile engineers layer on strict battery budgets, flaky cellular retry backoff, local-first offline syncing, and multi-day app-store release gates.\n\n**The Untrusted Client Security Boundary:** Anything executing inside a user’s browser or phone can be inspected, modified, or forged with custom HTTP clients. Client-side validation exists solely for instant UX feedback; every price, quota, and ownership rule must be enforced authoritatively on the **Backend**.',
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
        tr: 'Bir yazılımcı harika bir özellik kodlayıp bitirdiğinde işin yarısı tamamlanmıştır; çünkü o kodun gerçek kullanıcılara ulaşması için bulut sunucularına taşınması, akşam saatlerinde trafik katlanınca yeni makinelerin devreye girmesi ve bir arıza çıktığında sistemin kendi kendini toparlaması gerekir.\n\n**DevOps**, **SRE** ve **Platform Mühendisleri** tam olarak bu görünmez otoyolu inşa eder. Kullanıcıya tek tek ekran çizmek yerine, kodun geliştirici bilgisayarından canlı sunuculara tek bir manuel hata şansı bırakmadan güvenle akmasını sağlayan otomatik sistemler kurarlar.\n\nBu ekipler sayesinde ürün geliştiren yazılımcılar "Sunucu ayarı bozulur mu, disk dolar mı?" diye endişelenmeden her gün güvenle yeni özellik yayınlayabilir.',
        en: 'Finishing a feature on a laptop is only half the journey—someone must deliver that code safely onto cloud servers, add capacity automatically when evening traffic surges, and wake up healthy backups if a machine fails.\n\n**DevOps**, **SRE**, and **Platform Engineers** build and guard that invisible delivery highway. Rather than designing user-facing screens, they automate infrastructure so code moves from a developer’s commit to resilient production fleets without error-prone manual server tweaks.\n\nWith strong infrastructure automation in place, product engineers can ship improvements dozens of times a day without fearing fragile server setups.',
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
        tr: '**Bildirimsel Altyapı ve Değişmez Sunucular (IaC & Immutable Images):** Bulut konsolundan elle tıklayarak kurulan ve içinde ne yüklü olduğu unutulan makinelere **Kar Tanesi Sunucu (Snowflake Server)** denir; çöktüğünde yenisini kurmak günler alır. Modern ekipler ağları, güvenlik duvarlarını ve veritabanlarını **Terraform, OpenTofu veya Pulumi** gibi **Infrastructure as Code (IaC)** dosyalarıyla tanımlar ve uygulamaları değişmez konteyner imajlarıyla sıfırdan üretilebilir kılar.\n\n**Platform Mühendisliği ve Altın Yollar (IDP & Golden Paths):** Platform ekipleri her ürün ekibinin aynı CI/CD ve bulut ayarlarını sıfırdan icat etmesini önler. Geliştiricilerin tek komutla veya şablonla güvenli servis, loglama ve veritabanı açabildiği self-servis **İç Geliştirici Platformları (IDP)** ve standartlaştırılmış **Golden Paths** sunar.\n\n**Site Güvenilirlik Mühendisliği (SRE) ve Küme Orkestrasyonu:** **SRE** ekipleri operasyonel sorunları yazılımla çözer: **SLO** hedefleri ile **Error Budget** dengesini korur, yük artışında **Autoscaling** kurallarını ayarlar, kesinti müdahale rehberlerini (**Runbooks**) otomatikleştirir ve çoklu sunuculu filolarda **Kubernetes** veya sade konteyner çalıştırıcılarıyla sıfır kesintili güncellemeler yürütür.',
        en: '**Declarative Infrastructure as Code (IaC) vs Snowflake Servers:** Hand-configured **Snowflake Servers** built by clicking cloud web consoles drift over time and take days to rebuild after hardware failure. Modern teams declare networks, IAM, and databases as versioned **IaC** files (**Terraform, OpenTofu, Pulumi**) paired with immutable container images so any environment recreates identically.\n\n**Platform Engineering & Self-Service Golden Paths:** Platform teams eliminate repetitive infra toil for product squads by maintaining **Internal Developer Platforms (IDPs)** and paved **Golden Paths**—standardized templates that provision CI pipelines, telemetry, and databases safely via self-service.\n\n**Site Reliability Engineering (SRE) & Fleet Orchestration:** **SREs** treat operations as a software problem: governing **SLOs** and **Error Budgets**, tuning **Autoscaling** thresholds, automating **Runbooks**, and orchestrating self-healing container restarts and rolling upgrades across fleets via **Kubernetes** or leaner managed runners.',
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
        tr: 'Şirketlerde veri ve yapay zekâ dendiğinde pek çok kişi herkesin sıfırdan karmaşık matematik modelleri icat ettiğini düşünür; oysa gerçek projelerde işler birbiriyle el ele veren üç ayrı uzmanlığa ayrılır. İlk grup, uygulamanın ürettiği dağınık tıklama ve ödeme izlerini toplayıp temiz, güvenilir tablolara dönüştürür.\n\nİkinci grup, bu düzenli veriyi ve şirket belgelerini alıp akıllı dil modellerine bağlar; kullanıcı sorularına hızlı, tutarlı ve bütçeye uygun yanıtlar üreten özellikler kurar. Üçüncü grup ise bütün bu veri akışının kilitli kalmasını, kişisel bilgilerin sızmamasını ve kötü niyetli kişilerin sistemi kandıramamasını sağlar.\n\nTemiz veri olmadan yapay zekâ doğru çalışamaz; sağlam güvenlik duvarları olmadan da her iki katman ciddi tehlikeye açık kalır.',
        en: 'When people picture data and AI teams, they often imagine everyone inventing neural networks from scratch. In real companies, production work splits across three tightly coupled roles. The first collects messy clickstreams, logs, and transactions and turns them into clean, reliable datasets.\n\nThe second wires that curated knowledge into large language models to build fast, accurate, cost-aware product features. The third guards the entire stack so sensitive customer records never leak and attackers cannot trick either APIs or models.\n\nWithout clean data pipelines, AI produces unreliable answers; without strong security boundaries, both data and models become major liabilities.',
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
        tr: '**Analitik Veri Boru Hatları (ETL/ELT, dbt & Columnar Warehouses):** **Data Engineering** tarafında ham olay akışları Airflow gibi orkestratörlerle çekilir, **dbt** ile sürüm kontrollü SQL testlerinden geçirilerek modellenir ve milyarlarca satırı saniyede toplayabilen **BigQuery, Snowflake veya ClickHouse** gibi sütun tabanlı (**Columnar**) veri ambarlarına yazılır.\n\n**Üretim AI Mühendisliği (RAG, Yapısal Çıktı ve Otomatik Evals):** **AI Engineering**, modelleri güvenilmez bir bileşen gibi ele alıp mühendislik korkulukları kurar: belgeler parçalara bölünüp vektör aramayla (**RAG**) bağlama eklenir, JSON çıktı şemaları zorlanır, maliyet düşürmek için önbellekleme yapılır ve her prompt değişikliği 50–100+ gerçek senaryoluk otomatik **Eval** testlerinden geçirilir.\n\n**Uygulama Güvenliği (Threat Modeling, SAST & Least-Privilege IAM):** **AppSec** ekipleri özellik tasarımında **Tehdit Modelleme (Threat Modeling)** uygular, CI boru hattında statik güvenlik ve bağımlılık taramaları (**SAST / SCA**) çalıştırır, kişisel verileri (**PII**) maskeler ve **En Az Yetki İlkesiyle (Least-Privilege IAM)** servislerin ile modellerin yalnızca izinli kaynaklara erişmesini garanti eder.',
        en: '**Analytical Data Pipelines (ETL/ELT, dbt & Columnar Warehouses):** **Data Engineers** schedule **ETL/ELT** ingestion with orchestrators like Airflow, transform raw events into tested models via **dbt**, and load columnar analytics warehouses (**BigQuery, Snowflake, ClickHouse**) optimized for fast multi-billion-row aggregations.\n\n**Production AI Engineering (RAG, Typed Outputs & Automated Evals):** **AI Engineers** treat LLMs as probabilistic components requiring strict engineering harnesses: chunking and indexing documents for **RAG** retrieval, enforcing schema-validated JSON outputs, caching embeddings, and gating prompt updates behind automated **Eval** suites of 50–100+ test cases.\n\n**Application Security (Threat Modeling, SAST & Least-Privilege IAM):** **AppSec** integrates **Threat Modeling** into design reviews, runs automated **SAST** and dependency scans inside CI, enforces PII redaction and prompt-injection defenses, and locks down **Least-Privilege IAM** permissions across services.',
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
        tr: 'Uzun bir yazı veya e-posta kaleme aldığında kendi yazım hatalarını çoğu zaman fark etmezsin; çünkü beynin o cümlede ne demek istediğini zaten bilir ve eksik kalan kelimeleri zihninde otomatik tamamlar. Başka biri aynı metni okuduğunda ise mantık kopukluğunu birkaç saniyede yakalar.\n\nYazılım ekiplerinde yeni değişikliklerin ortak projeye eklenmeden önce takım arkadaşlarının önüne getirilmesi tam olarak bu ikinci göz kontrolünü sağlar. Değişikliği hazırlayan kişi neyi neden yaptığını kısaca açıklar, arkadaşları da satırları okuyarak gözden kaçan durumları işaretler.\n\nBu alışkanlığın amacı birbirine not vermek ya da üstünlük kurmak değildir; hataları canlı sisteme girmeden durdurmak ve ekipteki herkesin kodun nasıl evrildiğinden haberdar olmasını sağlamaktır.',
        en: 'Authors rarely notice their own typos because their brains already know what they meant to say and quietly fill in missing gaps. A fresh reader spots a confusing jump or logic slip within seconds.\n\nSoftware teams build that second pair of eyes directly into daily collaboration: before merging edits into the shared codebase, you open a focused proposal explaining what changed and why so teammates can walk through the lines together.\n\nHealthy review is never about ego or grading peers—it is a friendly safety net that traps subtle edge-case bugs early while spreading knowledge of the system across the whole team.',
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
        tr: '**Odaklı Diff Boyutu ve Yığılmış PR Akışı (PR Scope & Stacked Diffs):** Sağlıklı inceleme hızı için her **Pull Request** tek bir mantıksal amaca odaklanmalı ve ~150–300 satır aralığında tutulmalıdır. 1.500 satırlık dev diff’ler inceleyen kişide yorgunluk yaratıp tehlikeli `"LGTM"` onaylarına yol açtığından, büyük özellikler **Graphite veya Gerrit** gibi akışlarla birbirini izleyen küçük **Stacked PRs** dilimlerine bölünür.\n\n**Otomasyon vs İnsan İncelemesi Ayrımı (Linters vs Logic Review):** Noktalı virgül, girinti veya basit tip uyuşmazlıkları gibi mekanik kontroller tamamen CI içindeki formatter/linter robotlarına devredilir. İnsan inceleyici dikkati ise yalnızca makinenin göremediği alanlara yoğunlaşır: yarış koşulları (**Race Conditions**), eksik veritabanı indeksleri, sınır durumlar (**Edge Cases**) ve yetki kontrolleri.\n\n**Yapıcı Geri Bildirim Protokolü (`nit:` vs `blocking:`):** Etkili incelemeciler kişisel stil tercihlerini (`nit:` ön ekiyle isteğe bağlı) gerçek hata veya mimari risklerden (`blocking:`) net biçimde ayırır. Tüm yorumlar **kodu hedefler, yazarı değil**; ayrıca PR açıklaması yalnızca "ne değişti"yi değil, "neden bu yol seçildi ve nasıl test edildi" bilgisini taşır.',
        en: '**Bounded Diff Sizing & Stacked PR Workflows:** Effective **Pull Requests** stay focused on a single logical concern within ~150–300 changed lines. Because 1,500-line monster diffs trigger reviewer fatigue and rubber-stamped `"LGTM"` approvals, teams split large initiatives into sequential **Stacked PRs** (using tools like Graphite or Gerrit) so every slice stays fast to audit.\n\n**Separating Automated Linting from Deep Logic Review:** Formatting, import order, and basic lint checks belong to automated CI bots—never human comments. Reviewers save finite cognitive energy for issues machines miss: concurrency **Race Conditions**, missing SQL transactions or indexes, boundary edge cases, and authorization leaks.\n\n**Actionable Review Taxonomy (`nit:` vs `blocking:`):** Clear reviewers distinguish optional style suggestions (`nit:`) from true merge blockers (`blocking:`), always critiquing the code rather than the person—while authors write crisp PR summaries explaining *why* the design fits and *how* it was verified.',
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
        tr: 'İki hafta boyunca büyük bir heyecanla kod yazıp yeni bir özelliği tamamladığını hayal et. Tam tanıtım günü ekipten biri çıkıp "İyi güzel ama müşterilerimizin yarısı uçakta çevrimdışı çalışıyor, bu yöntem orada hiç işlemez" dediğinde bütün iki haftalık emeğin bir anda boşa düşer.\n\nİşte bu pahalı pişmanlıkları önlemek için deneyimli ekipler ağır kodlamaya girişmeden önce fikri birkaç sayfalık kısa bir taslağa döker. "Çözmek istediğimiz sorun şu, düşündüğüm iki yol bunlar, şu sebeple ikinci yolu öneriyorum" diyerek daha işin başında ekip arkadaşlarının eleştirilerini toplarlar.\n\nBüyük yön kararları kesinleştiğinde ise neden o yolun seçildiği kısa bir kayıt olarak proje klasöründe saklanır; böylece bir yıl sonra gelen yeni çalışanlar da geçmiş kararların mantığını sıfırdan sormadan anlar.',
        en: 'Imagine spending two intense weeks coding a major feature, only to hear during demo day: "Half our users work offline on planes—this entire approach breaks for them!" Two weeks of careful work instantly go to waste.\n\nTo catch blind spots before pouring concrete, experienced teams sketch a short 1–2 page plan before writing heavy code. Laying out the problem, realistic options, and why one path makes sense lets teammates poke holes in twenty minutes rather than after weeks of rework.\n\nOnce a major directional choice settles, storing a brief summary beside the project gives future hires clear context on *why* things were built that way.',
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
        tr: '**RFC Şablonunun Beş Zorunlu Bölümü (Goals, Non-Goals & Alternatives):** Pratik bir **Design Doc / RFC** 1–3 sayfayı aşmaz ve beş net bölümden oluşur: 1) **Bağlam ve Hedefler (Goals)**, 2) Bilerek *şimdi* çözülmeyecek olan **Kapsam Dışı Alanlar (Non-Goals)**, 3) **Önerilen Mimari ve Veri/API Şeması**, 4) **Düşünülen Alternatifler (Alternatives Considered)** ve 5) **Hata Senaryoları, Maliyet ve Rollback Planı**.\n\n**Asenkron Yorumlaşma ve Çapraz Ekip Bağımlılıkları:** Belgeyi Google Docs, Notion veya Git PR üzerinde paylaşmak, farklı ekiplerdeki kıdemli mühendislerin kendi zamanlarında satır içi yorum bırakmasını sağlar. Bu sayede gizli bir API hız limiti, günde 10 milyon yazma alan bir tablo kilidi veya fatura artışı daha tek satır üretim kodu yazılmadan yakalanır.\n\n**Mimari Karar Kayıtları (ADRs) ile Kurumsal Hafıza:** Karar onaylandığında kalıcı sonuçlar depo içindeki `docs/adr/` klasörüne **ADR (Architecture Decision Record)** olarak kaydedilir. Özellikle **reddedilen alternatiflerin neden uymadığını** belgelemek, 18 ay sonra ekibe katılan yeni mühendislerin aynı çıkmaz sokağı tekrar önerip haftalar kaybetmesini önler.',
        en: '**The Five-Part RFC Anatomy (Goals, Non-Goals & Alternatives):** High-signal **Design Docs (RFCs)** stay crisp at 1–3 pages across five sections: 1) **Context & Goals**, 2) explicit **Non-Goals** preventing scope creep, 3) **Proposed Architecture & API/Schema Changes**, 4) **Alternatives Considered** with honest pros/cons, and 5) **Failure Modes, Cost & Rollback Plan**.\n\n**Async Peer Critique & Cross-Team Dependency Discovery:** Circulating drafts in Google Docs, Notion, or a Git PR lets cross-team peers leave asynchronous inline comments—surfacing hidden rate limits, high-write table contention, or billing surprises in 20 minutes of reading instead of mid-sprint pivots.\n\n**Architecture Decision Records (ADRs) & Institutional Memory:** Once aligned, teams archive permanent architectural choices inside `docs/adr/` as versioned **ADRs**. Recording *why rejected options fell short* prevents future hires from re-proposing the exact same dead-end architecture a year later.',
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
        tr: 'Çok acil bir teslimatı yetiştirmek için bazen "Şimdilik burayı hızlıca bağlayalım, temizliğini gelecek hafta yaparız" diye karar verirsin. Yazılımda bu bilinçli kestirmeye borç benzetmesi yapılır; çünkü işleyişi tıpkı bankadan kredi çekmeye benzer.\n\nKestirme yol bugün sana değerli bir zaman kazandırır. Ama o karmaşık kısmı temizlemeden bıraktığın her hafta, o alana dokunan her yeni özellik daha yavaş ilerler, beklenmedik hatalar çıkarır ve yeni gelen ekip arkadaşlarını zorlar. Ödediğin bu ekstra zaman kaybı borcun faizidir.\n\nÖnemli olan şudur: hız kazanmak için bilinçli borç almak bazen çok akıllıca bir hamledir; tehlikeli olan borç aldığını unutup faizin bütün geliştirme hızını kilitlediği noktaya gelmektir.',
        en: 'To meet a critical launch deadline, teams sometimes decide: "Let’s take a quick shortcut here and clean it up next sprint." In software, that conscious tradeoff is compared to debt because it behaves remarkably like a financial loan.\n\nThe shortcut buys valuable speed today. Yet until you pay down the mess, every future feature touching that tangled module takes longer to build, breaks more easily, and confuses newcomers—that ongoing drag is the compounding interest.\n\nCrucially, taking a deliberate shortcut isn’t always wrong; smart teams borrow speed intentionally, keep track of what they owe, and repay it before interest grinds delivery to a halt.',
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
        tr: '**Kasıtlı Stratejik Borç vs Kazara Kaos & Git Hotspot Tespiti:** Testsiz kopyala-yapıştır kodlar stratejik borç değil, kazara kaostur; gerçek teknik borç ise takip kartıyla kayıt altına alınan bilinçli sadeleştirmedir. Ekipler **CodeScene** veya Git geçmişi (**Git Churn**) analiziyle her hafta değiştirilen sıcak dosyaları (**Hotspots**) hedefler; aylardır hiç değişmeyen kararlı eski kodları sırf estetik için ellemekten kaçınır.\n\n**Kademeli Geri Ödeme Desenleri (Boy Scout Rule & Strangler Fig):** Tüm ürün geliştirmeyi durdurup 6 ay sıfırdan yeniden yazmaya kalkışmak (**Big Rewrite**) neredeyse her zaman teslimatı kilitler. Bunun yerine her görevde dosyayı bulduğundan biraz daha temiz bırakan **Boy Scout Rule** ve eski sistemin yanına yeni modül kurup trafiği rota rota kaydıran **Strangler Fig Pattern** uygulanır.\n\n**Borcu İş Etkisiyle Ölçme ve Önceliklendirme:** Ürün yönetimine "kodu güzelleştirmemiz lazım" demek soyut kalır; temizlik bütçesi alabilmek için faizi iş diline çevirmek gerekir (*"Ödeme modülündeki bağımlılık her kampanya özelliğini 2 günden 7 güne çıkarıyor ve son 3 kesintinin ikisini doğurdu"*). **SonarQube, ESLint ve Renovate/Dependabot** ise karmaşıklık ve eski paket borcunu sürekli görünür kılar.',
        en: '**Deliberate Debt vs Reckless Chaos & Git Hotspot Triage:** Rushed copy-pasting without tests is accidental chaos, not strategic debt; healthy teams log deliberate shortcuts as tracked tickets. Using Git commit churn analysis (**Hotspots** via tools like CodeScene), engineers prioritize refactoring high-churn files touched weekly while leaving stable, rarely edited legacy code alone.\n\n**Incremental Payback Patterns (Boy Scout Rule & Strangler Fig):** Halting product delivery for a six-month **Big Rewrite** almost always stalls and fails. Instead, teams repay principal incrementally via the **Boy Scout Rule** (leave touched files slightly cleaner) and the **Strangler Fig Pattern** (build clean new modules beside legacy code and migrate routes gradually).\n\n**Translating Code Coupling into Delivery Metrics:** Abstract pleas for "cleaner code" rarely win sprint time; frame interest in concrete business terms (*"Coupling in billing turns 2-day promo tasks into 7-day efforts and caused two outages"*), backed by **SonarQube** and **Renovate** tracking complexity and dependency drift.',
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
        tr: 'Dünyanın en büyük bankaları ve bulut devleri dahil her yazılım sistemi bir gün mutlaka kesintiye uğrar. Güvenilir bir ekibi dağınık bir ekipten ayıran şey hiç hata yapmamak değil, alarmlar çaldığında paniklemeden nasıl hareket ettiğidir.\n\nKesinti anındaki altın kural şudur: önce kanamayı durdur, sebebini daha sonra araştır! Son yapılan güncelleme sistemi bozduysa kullanıcılar hata ekranı görürken satır satır hata ayıklamak yerine saniyeler içinde bir önceki sağlam duruma geri dönülür.\n\nOrtam sakinleştiğinde ise ekip "Kim yanlış düğmeye bastı?" diye suçlu aramaz; "İnsanlar yorgunken hata yapabilir, sistemimiz bu hatayı neden otomatik yakalayıp durduramadı?" sorusunu sorarak bir sonraki kazayı önleyecek kalkanlar ekler.',
        en: 'Even the largest banks and global cloud providers experience outages eventually. What distinguishes resilient engineering teams from chaotic ones isn’t perfection—it is how calmly they act when alarms sound at 2 AM.\n\nThe golden rule during a live incident is simple: stop the bleeding first, investigate root cause afterward. If a fresh change broke checkout, don’t debug live while customers stare at error pages—restore the last healthy version immediately, then diagnose calmly once traffic recovers.\n\nOnce service stabilizes, teams run a blame-free review. Rather than punishing the engineer who clicked deploy, everyone asks why automated guardrails didn’t catch a predictable human slip before users felt it.',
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
        tr: '**Kriz Anı Komuta Zinciri (Incident Commander & Fast Mitigation):** Canlı kesinti sırasında on kişinin aynı anda sunuculara SSH bağlanıp farklı komutlar çalıştırması kaosu büyütür. Yapılandırılmış müdahalede **Incident Commander (IC)** iletişimi, durum sayfasını ve zaman çizelgesini yönetir (kesinlikle kod yazmaz); teknik müdahaleciler ise yalnızca trafiği kaydırmaya, **Rollback** veya **Failover** ile sistemi ayağa kaldırmaya odaklanır.\n\n**Suçsuz Postmortem Anatomisi (MTTD, MTTR & 5 Whys):** Olaydan sonraki 24–48 saat içinde yazılan **Blameless Postmortem** beş parçadan oluşur: 1) Dakika dakika **Timeline**, 2) Kullanıcı/gelir etkisiyle birlikte **MTTD** (tespit süresi) ve **MTTR** (kurtarma süresi) ölçümleri, 3) **5 Whys** zinciriyle sistemik kök neden analizi, 4) Şans eseri iyi giden noktalar ve 5) Sahibi/tarihi net **Action Items**.\n\n**Mekanik Emniyet Kemerleri İnşa Etme (Actionable Guardrails):** Postmortem belgesine "Bir daha daha dikkatli olalım" yazmak yasaktır; çünkü dikkat ölçeklenmez. Her aksiyon maddesi otomatik bir CI kapısı, yıkıcı veritabanı komutlarına onay kilidi, **Rate Limit**, **Circuit Breaker** veya daha sıkı bir **Canary** geri alma eşiği gibi mekanik bir koruma eklemelidir.',
        en: '**Live Command Structure (Incident Commander & Fast Mitigation):** Ten responders SSHing into production simultaneously worsens outages. Structured response separates roles: an **Incident Commander (IC)** coordinates communications, status pages, and timelines (never typing fixes), while dedicated responders inspect telemetry and execute **Rollback** or traffic failover immediately.\n\n**Anatomy of a Blameless Postmortem (MTTD, MTTR & 5 Whys):** Completed within 24–48 hours, a blameless postmortem documents five sections: 1) minute-by-minute **Timeline**, 2) customer impact plus **MTTD** (Mean Time to Detect) and **MTTR** (Mean Time to Recover), 3) systemic **5 Whys** causal chain, 4) where response went well or got lucky, and 5) assigned, dated **Action Items**.\n\n**Replacing Human Vigilance with Mechanical Guardrails:** Writing "be more careful next time" is forbidden because human vigilance does not scale. Every action item must install a mechanical safeguard—automated CI checks, confirmation locks on destructive CLI/DB actions, **Rate Limits**, or stricter **Canary** abort thresholds.',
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
        tr: 'On bin adet kayıt dosyasının içinde belirli bir hata cümlesini ararken fareyle klasörleri tek tek çift tıklayıp açamazsın; saatlerin boşa gider. Komut satırı, bilgisayara grafik menüler olmadan doğrudan klavyeyle kesin ve yıldırım hızında talimatlar verdiğin mühendis kokpitidir.\n\nBu ekranın asıl süper gücü, tek başına küçük bir işi iyi yapan komutları uç uca bağlayan **boru hattı** mantığındadır. Tıpkı bir fabrikadaki taşıma bandı gibi: ilk araç dosyayı okur, ikinci araç yalnızca hatalı satırları ayıklar, üçüncü araç ise bunları sayıp sıraya dizer.\n\nAyrıca bulut sunucularının neredeyse tamamında fare veya masaüstü penceresi hiç yoktur. Klavye komutlarına ve uzak makinelere güvenli metin bağlantısı kurmaya alışmak tüm kariyerin boyunca elini çok hızlandırır.',
        en: 'You cannot double-click through ten thousand log files by hand to find which line threw an error. The command line is your high-speed cockpit for giving the operating system exact, repeatable instructions straight from the keyboard.\n\nIts real superpower is chaining small, single-purpose commands together along a conveyor belt: the first tool streams raw text, the second keeps only matching lines, and a third counts and ranks them in seconds without opening a heavy editor.\n\nFurthermore, almost every remote cloud server runs headless with zero graphical desktop—becoming fluent in shell pipelines and secure remote sessions multiplies your speed on every project.',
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
        tr: '**Unix Standart Akışları ve Boru Tamponu (`stdin`, `stdout`, `stderr`, `|`):** İşletim sistemi her sürece üç dosya tanımlayıcısı verir: girdi (**`stdin`** / `0`), standart çıktı (**`stdout`** / `1`) ve hata akışı (**`stderr`** / `2`). Boru operatörü (`|`), geçici disk dosyası yaratmadan bir sürecin `stdout` akışını çekirdek içi bellek tamponu üzerinden sonraki sürecin `stdin` kanalına bağlayarak paralel akış sağlar.\n\n**Çıkış Kodları (`Exit Codes`), `&&` Zincirleme ve SSH Anahtar Tüneli:** Her komut tamamlandığında kabuğa sayısal bir **Exit Code** döndürür (`0` başarı, `0` dışı herhangi bir sayı hata). `&&` operatörü (ör. `npm test && npm run build`) ilk adım `0` dönmezse zinciri hemen durdurarak tüm CI/CD adımlarını korur. Uzak makinelerde ise açık/özel anahtar çiftli **SSH (Public-Key Auth)** şifreli tünel kurar.\n\n**Modern Yüksek Hızlı Araçlar (`rg`, `jq`) ve Betik Sınırı:** Rust/Go tabanlı modern araçlardan `ripgrep` (`rg`) `.gitignore` kurallarını tanıyıp çoklu çekirdekle milyonlarca satırı milisaniyede tarar; `jq` karmaşık JSON yanıtlarını filtreler; `fzf` etkileşimli arama sunar. Yine de bir kabuk betiği ~100 satırı aşıp karmaşık hata yönetimi veya iç içe veri yapıları gerektirdiğinde Python veya Go’ya geçmek bakımı katlar.',
        en: '**Standard Streams & Process Pipes (`stdin`, `stdout`, `stderr`):** The OS attaches three streams to every process: `stdin` (`0`), `stdout` (`1`), and `stderr` (`2`). The pipe operator (`|`) wires one process’s `stdout` straight into the next process’s `stdin` through a kernel memory buffer, letting concurrent stages stream gigabytes without temporary files.\n\n**Exit Codes, Short-Circuit Chaining (`&&`) & SSH Key Tunnels:** Every command exits with a numeric status (`0` for success, non-zero for failure). Chaining commands with `&&` (e.g., `npm test && npm run build`) aborts immediately on any non-zero exit—forming the safety backbone of CI scripts—while **SSH** establishes encrypted remote shells using asymmetric public/private keys.\n\n**Modern Rust/Go CLI Tooling (`rg`, `jq`) & Scripting Thresholds:** Modern utilities like `ripgrep` (`rg`) scan multi-core across `.gitignore`-filtered trees in milliseconds, `jq` slices nested JSON cleanly, and `fzf` adds interactive fuzzy selection. Once automation exceeds ~100 lines or needs rich data structures and unit tests, graduate from Bash to Python or Go.',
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
        tr: 'Eskiden yazılım ekipleri haftalarca kod biriktirir, Cuma akşamı dosyaları sunucuya elle yükler ve hafta sonunu çıkan sürpriz hataları tamir ederek geçirirdi. Modern otomasyon sistemleri bu stresli kumarı güvenilir bir fabrika montaj bandına dönüştürdü.\n\nYeni kod paylaşıldığı anda temiz bir kontrol robotu uyanır; kodun derlenip derlenmediğini ve tüm otomatik sınamalardan geçip geçmediğini denetler. Testi geçemeyen hiçbir değişikliğin ortak ana projeye girmesine izin verilmez.\n\nKontrolü geçen kodu gerçek kullanıcılara açarken bile tedbir elden bırakılmaz: yeni sürüm tek seferde herkesin önüne atılmak yerine önce çok küçük bir kullanıcı dilimine gösterilir, her şey yolunda giderse adım adım tüm kitleye yayılır.',
        en: 'Years ago, software teams batched weeks of edits, uploaded bundles to servers by hand on Friday nights, and spent weekends firefighting surprise crashes. Modern delivery automation replaces that stressful gamble with a reliable assembly line.\n\nThe moment you push new code, a clean verification runner wakes up to compile it and run automated checks—blocking broken edits from ever entering the shared main branch.\n\nEven after tests pass, teams avoid exposing every user to a brand-new release at once: updates open to a tiny fraction of traffic first, expanding to 100% only while live health metrics stay green.',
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
        tr: '**CI Kapısı ve Değişmez Derleme Çıktısı (Immutable Artifacts):** Her Pull Request ve `main` birleştirmesinde tetiklenen **CI** boru hattı deterministik bir sıra izler: kilitli bağımlılık kurulumu (`npm ci`), biçim ve statik tip kontrolü (`lint` / `typecheck`), birim/entegrasyon testleri, güvenlik açığı taraması ve sürüm etiketli değişmez **Docker/OCI Artifact** üretimi.\n\n**Kademeli Yayın Stratejileri (Rolling, Blue-Green & Weighted Canary):** **Rolling Update** örnekleri tek tek yenileyerek sıfır ek sunucu maliyeti sunar ama geri dönüşü dakikalar sürer. **Blue-Green** iki özdeş ortamı yan yana tutup **Load Balancer** anahtarıyla 1 saniyede switchback sağlar (geçici 2x maliyetle). **Canary** ise trafiği `%5 -> %25 -> %100` ağırlıkla yeni sürüme kaydırır ve `5xx` veya `p99` eşiği aşılırsa otomatik **Rollback** yapar.\n\n**Geriye Uyumlu Şema Evrimi (Expand-and-Contract Migrations):** Rolling veya Canary geçişi sırasında `v1` ve `v2` aynı anda aynı veritabanına bağlanır. Eski kod hâlâ okurken yıkıcı `DROP COLUMN` veya uyumsuz yeniden adlandırma yapmak canlı trafiği çökertir; bu yüzden önce yeni sütunun uyumlu eklendiği, kod tamamen geçtikten sonra eskinin temizlendiği **Expand-and-Contract** migrasyonları uygulanır.',
        en: '**The CI Verification Gate & Immutable Build Artifacts:** Every commit runs through a clean, reproducible **CI** pipeline: locked dependency install (`npm ci`), lint and type checks, unit/integration suites, security scans, and packaging into a tagged, immutable **Docker/OCI Artifact**.\n\n**Deployment Topologies (Rolling, Blue-Green & Weighted Canary):** **Rolling Updates** swap instances sequentially with zero extra hardware cost, though rollback takes minutes. **Blue-Green** runs two identical fleets side by side so the **Load Balancer** flips traffic and switches back in ~1 second (at 2x temporary infra cost). **Canary** shifts weighted traffic (`5% -> 25% -> 100%`) while monitoring `5xx` errors and `p99` spikes for automatic **Rollback**.\n\n**Zero-Downtime Schema Evolution (Expand-and-Contract):** During Rolling or Canary deploys, `v1` and `v2` query the same database concurrently. Running destructive `DROP COLUMN` changes while `v1` is alive breaks live requests; teams instead apply **Expand-and-Contract** migrations—adding compatible columns first, draining `v1`, and dropping legacy columns last.',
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
        tr: 'Bir araba sürerken yalnızca motorun çalışıp çalışmadığına bakmak yetmez; hızını, hararetini ve arıza ışıklarını da görmen gerekir. Yazılımda da sadece "sunucu açık mı?" sorusu yeterli değildir; kullanıcılar sayfanın yavaşladığını söylediğinde içeride tam olarak ne olduğunu görebilmek şarttır.\n\nBu yüzden canlı sistemler üç farklı açıdan izlenir. İlk sinyal hafif sayaçlarla sistemin anlık trafiğini ve hata oranını gösterir. İkinci sinyal önemli her olayın ayrıntılı metin kaydını tutar.\n\nBir kullanıcı tıklaması arka planda birden fazla servisten ve veritabanından geçiyorsa, üçüncü sinyal tüm bu yolculuğu kronometreli bir haritaya dökerek gecikmenin tam hangi adımda harcandığını ortaya çıkarır.',
        en: 'Driving a car by only checking whether the engine is "on or off" isn’t enough—you need speed, temperature, and warning lights. Similarly, knowing a server is "up" won’t tell you why customers complain checkout feels sluggish.\n\nLive software exposes three complementary views into what is happening inside. One tracks lightweight live numbers for overall traffic and error spikes. Another records detailed event diaries explaining specific failures.\n\nWhenever a single user click hops across multiple services and databases, a third view stitches the entire trip onto a timed map so you immediately spot which step stalled.',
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
        tr: '**Üç Telemetri Sinyalinin Mekanik Ayrımı (Metrics, Structured Logs, Traces):** **Metrics** (Prometheus gibi zaman serisi veritabanlarında saklanan sayaç ve histogramlar) çok hafif olduğu için %100 toplanır ve alarm kurmaya yarar. **Structured Logs** düz metin yerine JSON formatında `trace_id`, `route` ve `duration_ms` alanlarıyla yazılır. **Traces** ise tek bir isteğin servisler ve SQL sorguları içindeki her adımını (**Span**) zaman ağacı olarak bağlar.\n\n**Ortalama Yanılgısı ve Kuyruk Gecikmesi (`p95` & `p99` Tail Latency):** 99 istek 15 ms’de bitip 1 istek 4 saniye takılıyorsa ortalama ~55 ms çıkar ve sorunu gizler. Bu yüzden mühendisler histogram kovalarından hesaplanan **Kuyruk Gecikmesi (Tail Latency)** yüzdeliklerine bakar: **`p95`** ve **`p99`**, en yavaş %5 ve %1’lik kullanıcı deneyimini ortaya çıkararak kilit çekişmelerini ve yavaş sorguları yakalar.\n\n**Yüksek Trafikte Örnekleme ve Maliyet Kontrolü (Tail-Based Sampling):** Saniyede 50.000 istekte her başarılı isteğin tam JSON logunu ve trace’ini saklamak uygulama sunucularından pahalıya mal olur. Pratikte metrikler %100 toplanırken, iz ve loglarda **Tail-Based Sampling** uygulanır: sağlıklı `200 OK` trafiğin yalnızca %1’i, hatalı (`5xx`) veya yavaş (`>500 ms`) isteklerin ise %100’ü kaydedilir.',
        en: '**Signal Mechanics (Time-Series Metrics, JSON Logs & Span Trees):** **Metrics** (counters, gauges, and latency histograms in time-series DBs like Prometheus) stay cheap enough to collect at 100% for alerting. **Structured JSON Logs** emit machine-queryable fields (`trace_id`, `route`, `db_ms`) instead of unparsed text, while **Traces** link every RPC and SQL step (**Span**) into a causal tree.\n\n**Tail Latency Percentiles (`p95` & `p99`) Over Deceptive Averages:** When 99 requests finish in 15 ms and 1 stalls for 4 seconds, the arithmetic mean (~55 ms) hides real pain. Histogram-derived **Tail Latency** metrics—**`p95`** and **`p99`**—isolate the slowest 5% and 1% of traffic where lock contention and slow queries lurk.\n\n**Telemetry Cost Control via Tail-Based Sampling:** Retaining verbose logs and full traces for 50,000 QPS can exceed compute bills. Keep 100% of lightweight metrics while applying **Tail-Based Sampling** to traces: retain 100% of error (`5xx`) and slow outlier traces while sampling just ~1% of fast healthy traffic.',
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
        tr: 'Kodda bir hata çıktığında acemi geliştiriciler çoğu zaman panikleyip aynı anda birkaç satırı değiştirir ve "Bakalım şimdi düzeldi mi?" diye şansını dener. Bu tahmin oyunu genellikle asıl hatayı gizler ve üstüne iki yeni hata daha ekler.\n\nDeneyimli mühendisler ise bir dedektif gibi adım adım ilerler: önce hatayı her istendiğinde tekrar ortaya çıkarabilecek en küçük senaryoyu sabitlerler. Ardından kodu dondurup içindeki değişken değerlerine bakar ya da geçmiş değişiklikler arasında hızlı eleme yaparak sorunun ne zaman girdiğini bulurlar.\n\nAynı disiplin yavaş çalışan yazılımlar için de geçerlidir. "Herhalde şurası yavaştır" diye tahmin yürütmek yerine işlemci ve belleğin tam nerede harcandığını ölçen araçlarla gerçek darboğazı gözle görürsün.',
        en: 'When a bug strikes, beginners often tweak five lines at once and hope the error magically vanishes—usually burying the real cause beneath fresh bugs.\n\nSkilled engineers investigate like scientists. First, they lock down minimal steps to reproduce the bug reliably on demand. Next, they pause execution step-by-step to inspect live state or binary-search past commits to isolate the exact change that broke things.\n\nThe exact same rule governs slow software: never optimize by guesswork. Measuring where processor time and memory actually go exposes the true bottleneck immediately.',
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
        tr: '**Dört Adımlı Bilimsel Hata Ayıklama & `git bisect` İkili Araması:** Sistematik akış şudur: 1) **Reproduce** — en küçük girdiyi sabitle; 2) **Isolate** — `git bisect` ile 1.000 commit içinden regresyonu sokan tek commit’i İkili Arama (**Binary Search**) kullanarak `O(log n)` (~10) adımda bul; 3) **Inspect** — Breakpoint, Call Stack ve Network/SQL izleriyle varsayımı doğrula; 4) **Regression Test** ile kalıcı olarak kapat.\n\n**Alev Grafiği (Flamegraph) ve Yığın Anlık Görüntüsü (Heap Snapshot) Okuma:** **CPU Profiler** milisaniyede bir **Call Stack** örneği alıp **Flamegraph** çizer: dikey eksen çağrı derinliğini, **yatay genişlik** ise o fonksiyonun toplam CPU süresindeki yüzdesini gösterir—en geniş yatay tepe gerçek darboğazdır. **Memory Leak** analizinde ise iki **Heap Snapshot** karşılaştırılarak serbest bırakılmayan referans zincirleri yakalanır.\n\n**Örneklemeli vs Enstrümantasyon Profiler Seçimi (Sampling vs Instrumentation):** `pprof`, `py-spy` ve Linux `perf` gibi **Sampling** profiler’lar yaklaşık ~%1 CPU yüküyle canlı üretim sunucularında bile güvenle çalıştırılır. Her fonksiyon giriş-çıkışını sayan **Instrumentation** profiler’lar ise yüksek ek yükü nedeniyle yalnızca yerel veya staging benchmark’larında kullanılır.',
        en: '**Four-Step Scientific Isolation & `git bisect` Binary Search:** Disciplined debugging follows four steps: 1) **Reproduce** deterministically with minimal input; 2) **Isolate** regressions—running `git bisect` finds the guilty commit among 1,000+ commits via Binary Search in `O(log n)` (~10) steps; 3) **Inspect** live state via Breakpoints and Call Stacks; 4) **Fix + Regression Test** permanently.\n\n**Reading CPU Flamegraphs & Diffing Heap Snapshots:** A **CPU Profiler** samples the active **Call Stack** hundreds of times per second into a **Flamegraph**: vertical height shows stack depth while **horizontal width** represents percentage of total CPU time—the widest flat plateau is your hotspot. For **Memory Leaks**, diffing two **Heap Snapshots** exposes retained object graphs held by forgotten listeners or caches.\n\n**Sampling Profilers (`pprof`, `perf`) vs Instrumentation Overhead:** Low-overhead **Sampling Profilers** (`pprof`, `py-spy`, Linux `perf`) add ~1% CPU cost and run safely on live production servers, whereas heavy **Instrumentation Profilers** tracing every function call belong strictly in local or staging benchmarks.',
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
        tr: 'Geleneksel yazılımda yeni bir özelliği sunucuya yüklediğin an bütün kullanıcılar o özelliği görmeye başlar. Gerçek trafikte beklenmedik bir sorun çıkarsa, kodu düzeltip yeniden derleyip yüklemek dakikalarca müşterilerin mağdur olmasına yol açar.\n\nBu riski ortadan kaldırmanın yolu, kodu sunucuya koymak ile kullanıcılara açmayı birbirinden ayırmaktır. Yeni özelliği uzaktan yönetilen bir açık/kapalı anahtarının arkasına yerleştirirsin.\n\nBöylece kod sunucuya güvenle yüklenir ama kimseye görünmez; önce yalnızca ekibe, sonra küçük bir kullanıcı yüzdesine açılır. En ufak aksaklıkta yeni bir yükleme beklemeden bir saniyede anahtarı kapatırsın.',
        en: 'Traditionally, pushing new code to production servers exposes every user at once. If a subtle bug surfaces under live traffic, rebuilding and rolling back leaves customers facing broken screens for minutes.\n\nSmart teams separate placing code onto servers from turning a feature on for people. Wrapping new behavior inside a remotely controlled switch lets code sit quietly on production servers behind a closed door.\n\nYou can enable it only for internal staff today, open it to a tiny slice of users tomorrow, and flip the switch off globally in under a second if anything misfires—with zero redeploy.',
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
        tr: '**Deterministik Kümeleme ve Tutarlı Hash (Deterministic Bucketing):** Yüzdelik açılımlarda `Math.random()` kullanılırsa kullanıcı her sayfa yenilemede farklı sürüm görür. Bunun yerine `hash("flagKey:" + userId) % 100 < rolloutPct` formülüyle **Deterministik Hashing** uygulanır; böylece aynı kullanıcı tüm oturumlarda tutarlı grupta kalır ve aynı motorla sağlıklı **A/B Testleri** yürütülür.\n\n**Ana Dalda Geliştirme ve Çakışma Önleme (Trunk-Based Development):** Özellik bayrakları haftalarca açık kalan dallarda biriken **Merge Conflict** kabusunu ortadan kaldırır. Geliştiriciler henüz bitmemiş işleri bile kapalı bayrak arkasında her gün `main` dalına birleştirir (**Trunk-Based Development**) ve dış entegrasyonları anlık **Kill Switch** korumasına alır.\n\n**Bellek İçi Önbellek Senkronizasyonu ve Bayrak Temizliği (Streaming SDK & Flag Hygiene):** Modern SDK’lar kural güncellemelerini SSE/WebSocket üzerinden bellekteki yerel önbelleğe aktarır; böylece kod içindeki her bayrak kontrolü ağ isteği atmadan mikrosaniyede (`~0.01 ms`) çalışır. %100 açıldıktan sonra unutulan bayraklar `if/else` spagettisi biriktireceğinden her bayrağa baştan son kullanma tarihi ve temizlik kartı atanır.',
        en: '**Deterministic User Bucketing via Consistent Hashing:** Rolling random dice per request flips UI mid-session on reload. SDKs instead hash identifiers deterministically (`hash("flagKey:" + userId) % 100 < rolloutPct`), keeping every user pinned to one cohort across devices and powering unbiased **A/B Experiments**.\n\n**Enabling Trunk-Based Development & Instant Kill Switches:** Feature flags eliminate long-lived Git branches and painful merge conflicts. Engineers practice **Trunk-Based Development**, merging small dark-launched slices into `main` daily behind disabled flags while wrapping risky third-party calls in instant **Kill Switches**.\n\n**In-Memory Streaming Evaluation & Stale Flag Hygiene:** Streaming updates (SSE/WebSocket) sync flag rules into in-memory SDK caches so evaluation takes microseconds with zero per-request network latency. To prevent dead `if/else` clutter from fossilizing after 100% rollout, every temporary flag gets an explicit expiration ticket.',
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
        tr: 'Tek bir program içinde bir işlemin neden yavaşladığını bulmak kolaydır. Ancak modern büyük sistemlerde kullanıcı tek bir düğmeye bastığında istek arka planda sepet, stok, ödeme ve bildirim gibi yarım düzine farklı servisten geçebilir. Kullanıcı dört saniye beklediyse hangi durağın suçlu olduğunu ayrı ayrı günlük dosyalarını açarak bulamazsın.\n\nDağıtık izleme bu sorunu kargo barkodu mantığıyla çözer. İstek ilk kapıdan girdiği anda cebine benzersiz bir takip numarası konur; uğradığı her durak giriş ve çıkış süresini bu ortak numara altına kaydeder.\n\nEvrensel açık standartlar sayesinde farklı programlar ve araçlar aynı zaman çizelgesi dilinde konuşur; böylece tek tıklamanın tüm duraklardaki yolculuğunu tek bir grafikte görürsün.',
        en: 'Tracing why one standalone program slowed down is straightforward. Yet in modern distributed apps, clicking one button may travel through cart, inventory, payment, and notification services on separate machines—making isolated log files useless for spotting where four seconds vanished.\n\nDistributed tracing works like a parcel tracking barcode. At the front door, the request receives one unique passport number, and every service or database along the way stamps its start and finish times onto that shared record.\n\nOpen industry standards ensure every component speaks the same timeline format, turning a complex multi-hop request into one clear waterfall view.',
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
        tr: '**İz Ağacı ve W3C `traceparent` Bağlam Yayılımı (Context Propagation):** Her dağıtık iz kök bir **Span** ile başlar ve alt RPC/SQL çağrıları `parent_span_id` ile ağaç yapısında bağlanır. Servis sınırları geçilirken HTTP başlıklarına W3C **`traceparent`** (`00-<trace_id>-<span_id>-01`) eklenerek ayrı makinelerdeki işlemler tek `trace_id` altında birleştirilir.\n\n**OpenTelemetry (OTel) Collector ve Satıcı Bağımsızlığı (OTLP):** Geçmişte izleme firması değiştirmek kod tabanındaki tüm özel SDK çağrılarını baştan yazmayı gerektirirdi. **OpenTelemetry (OTel)** evrensel **OTLP** protokolü ve tek açık SDK sunar; uygulama telemetriyi ortadaki **OTel Collector** servisine yollar, verinin Jaeger, Grafana Tempo, Honeycomb veya Datadog’a aktarımı yalnızca Collector ayarından değiştirilir.\n\n**Asenkron Mesaj Kuyruklarında Bağlam Taşıma (Async Queue Propagation):** HTTP ve gRPC istemci kütüphaneleri `traceparent` başlığını çoğu zaman otomatik iletse de Kafka, RabbitMQ veya SQS gibi mesaj kuyruklarında üretici (**Producer**) ile tüketici (**Consumer**) zamanca ayrıktır. İz zincirinin ortadan kopmaması için `traceparent` değerini mesaj başlıklarına (**Headers/Metadata**) açıkça enjekte edip tüketici tarafında geri çıkarmak şarttır.',
        en: '**Span Trees & W3C `traceparent` Header Propagation:** Every distributed trace forms a tree rooted at the ingress **Span**, with downstream RPCs and DB queries linked via `parent_span_id`. Propagating the W3C **`traceparent`** header (`00-<trace_id>-<span_id>-01`) across HTTP/gRPC hops stitches calls across machines into one unified timeline.\n\n**Vendor Neutrality via OTLP & the OpenTelemetry Collector:** Historically, switching APM vendors required rewriting instrumentation across every codebase. **OpenTelemetry (OTel)** standardizes SDKs and the **OTLP** wire protocol: services emit once to an **OTel Collector**, which filters, samples, and routes telemetry to Jaeger, Grafana Tempo, Honeycomb, or Datadog via config alone.\n\n**Bridging Disconnected Traces Across Async Message Queues:** While HTTP/gRPC middleware often propagates headers automatically, async brokers like Kafka, RabbitMQ, or SQS decouple sender and worker. You must explicitly inject `traceparent` into message metadata on publish and extract it on consume so one logical workflow does not split into orphan traces.',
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
        tr: 'Yeni bir uygulama tasarlarken sık düşülen tuzaklardan biri, hiçbir sayısal hesap yapmadan "Kesin on sunucuya ve parçalanmış veritabanlarına ihtiyacımız var" diyerek aşırı karmaşık sistemler kurmaktır. Oysa iki dakikalık kaba bir kâğıt-kalem hesabı neyle karşı karşıya olduğunu hemen ortaya koyar.\n\nGünlük kullanıcı ve işlem sayısını kabaca bir gündeki saniye sayısına bölerek trafiğin gerçek yoğunluğunu, kayıt başına düşen boyutu yıllarla çarparak da disk ihtiyacını mertebe olarak görürsün.\n\nÇoğu zaman kulağa devasa gelen sayılar aslında tek bir güçlü makinenin rahatlıkla taşıyacağı boyuttadır; bu basit ön hesap hem gereksiz karmaşıklıktan hem de sürpriz masraflardan korur.',
        en: 'A classic software design mistake is guessing hardware needs by gut instinct—"Better spin up ten servers and sharded databases!"—before checking a single number. Two minutes of rough order-of-magnitude arithmetic reveals your real scale immediately.\n\nDividing daily activity by the seconds in a day estimates live traffic intensity, while multiplying record size by multi-year growth reveals whether data fits on one drive or requires a cluster.\n\nOften, numbers that sound huge on paper turn out to run comfortably on a single well-indexed machine—saving months of needless distributed complexity or catching real limits early.',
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
        tr: '**Zihinden Ölçek Sabitleri ve Donanım Gecikme Merdiveni (Powers of 10 & Latency Numbers):** Hızlı tahmin için mühendisler yuvarlak sabitler kullanır: 1 gün ≈ `10⁵` sn (`86.400`), 1 ay ≈ `2.5 × 10⁶` sn; `1 MB = 10⁶ B`, `1 GB = 10⁹ B`, `1 TB = 10¹² B`. Donanım katmanları arasında RAM okuma **~100 ns**, NVMe SSD okuma **~100 µs** (1.000x yavaş) ve kıtalararası ağ gidiş-dönüşü **~100 ms** (1.000.000x yavaş) mertebesindedir.\n\n**Dört Adımlı Boyutlandırma Hesabı (Peak QPS, 5-Yıllık Disk & 80/20 Hot RAM):** 1) Günlük isteği `10⁵`’e bölüp yoğun saatler için `3x–5x` çarpanıyla **Peak QPS** çıkar; 2) `100:1` okuma/yazma gibi oranlarla önbellek vs disk IOPS ihtiyacını gör; 3) Satır byte × günlük yazma × `1.825` gün × `~2x` indeks/yedek payıyla 5 yıllık depolamayı bul; 4) **80/20 Kuralı** ile günlük aktif verinin sıcak %20’si için RAM boyutu ayır.\n\n**Kaba Tahminden Ampirik Yük Testine Geçiş (`k6`, `Locust`, `Vegeta`):** Kâğıt üzerindeki hesap virgülden sonra kesinlik iddiası taşımaz; yalnızca 50 GB mı yoksa 50 TB mı mertebesinde olduğunu gösterir. Uygulama çalışır hale geldiğinde staging ortamına **k6, Locust veya Vegeta** ile sentetik Peak QPS basılarak gerçek kilit ve gecikme sınırları ölçülür.',
        en: '**Mental Scale Anchors & The Hardware Latency Ladder:** Engineers rely on crisp power-of-ten anchors: 1 day ≈ `10⁵` sec (`86,400`), 1 month ≈ `2.5 × 10⁶` sec; `1 MB = 10⁶ B`, `1 GB = 10⁹ B`, `1 TB = 10¹² B`. Across hardware tiers, RAM access takes **~100 ns**, NVMe SSD takes **~100 µs** (1,000x slower), and cross-continent network round-trips take **~100 ms** (1,000,000x slower).\n\n**Four-Step Sizing (Peak QPS, 5-Year Disk & 80/20 Hot RAM):** 1) Divide daily requests by `10⁵` and multiply by a `3x–5x` rush-hour factor for **Peak QPS**; 2) check read/write ratios (`100:1` thrives on Redis caching; heavy writes bottleneck on IOPS); 3) multiply bytes/row × daily writes × `1,825` days × `~2x` for B-Tree indexes/backups; 4) size cache RAM for the hottest 20% of daily keys (**80/20 Rule**).\n\n**Validating Paper Estimates with Empirical Load Testing (`k6`, `Locust`):** Back-of-the-envelope math establishes order of magnitude (50 GB vs 50 TB), never exact decimals. Once code runs, blast synthetic Peak QPS against staging with **k6, Locust, or Vegeta** to uncover real locks and tail latency.',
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
        tr: '"Sistemimiz yüzde yüz hiç kesilmeyecek" sözü kulağa güven verici gelse de gerçek dünyada fiziksel olarak imkânsızdır; fiber kablolar kopar, donanımlar bozulur ve her yeni güncelleme küçük bir risk taşır. Kusursuzluğa yaklaşmaya çalışmak bile maliyetleri katlar ve ürün geliştirmeyi dondurur.\n\nBu yüzden ekipler güvenilirliği ölçülebilir basamaklarla yönetir: önce hız veya başarı oranı gibi somut bir gösterge ölçülür, ardından ekip kendi içinde yüksek bir kalite hedefi koyar ve müşteriye biraz daha esnek bir yasal söz verilir.\n\nBu ölçüm, ekibe her ay kontrollü ve küçük bir hata payı bırakır. Pay henüz dolmamışsa yeni özellikler cesurca yayınlanır; pay tükenirse yeni işler durur ve herkes sistemi sağlamlaştırmaya odaklanır.',
        en: 'Promising "100% uptime forever" sounds reassuring yet defies physics—undersea cables snap, disks fail, and every software release carries nonzero risk. Chasing perfection multiplies costs and freezes product improvements.\n\nInstead, teams govern reliability through clear tiers: measuring concrete live health numbers, setting a strict internal quality bar, and signing a looser legal customer promise that preserves a safety buffer.\n\nThat internal target grants teams a small monthly allowance for acceptable hiccups—creating an objective rule for when to ship new features boldly and when to pause and harden stability.',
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
        tr: '**"Dokuzlar" Matematiği ve SLI / SLO / SLA Katmanlaşması:** Erişilebilirlik hedefleri somut kesinti sürelerine karşılık gelir: **%99** ("iki dokuz") yılda 3.65 gün, **%99.9** ("üç dokuz") ayda 43.8 dakika, **%99.99** ("dört dokuz") ayda yalnızca 4.38 dakika hata payı tanır. Ölçülen **SLI** üzerinden tanımlanan iç **SLO** (ör. `%99.9`), yasal tazminat doğuran dış **SLA**’dan (ör. `%99.5`) her zaman daha sıkı tutularak erken tampon bırakılır.\n\n**Hata Bütçesi Yanma Hızı (Burn Rate) ve Dondurma Politikası:** SRE ekipleri ay sonunu beklemek yerine **Burn Rate** alarmları kurar; örneğin 30 günlük bütçenin %5–10’u tek bir saatte tükeniyorsa alarm anında çalar. **Error Budget** sıfırlandığında ürün ve operasyon arasında önceden kararlaştırılmış politika devreye girer: riskli özellik yayınları dondurulur ve sprint kapasitesi test/kararlılık işlerine kaydırılır.\n\n**Ekstra Her "9"un Mimari Bedeli (Multi-AZ vs Multi-Region Active-Active):** `%99.9` hedefi tek bir coğrafi bölge içindeki çoklu veri merkezi (**Multi-AZ**) ve yedek veritabanıyla karşılanabilir. Buna karşın `%99.99` ve üzeri için kıtalararası aktif-aktif (**Multi-Region**) replikasyon, saniyeler içinde otomatik **Failover** ve katı bağımlılık izolasyonu gerekir; bu da maliyeti 5x–10x artırır.',
        en: '**The Math of Nines & Separating SLIs, SLOs, and SLAs:** Availability percentages map directly to monthly downtime budgets: **99%** allows 3.65 days/year, **99.9%** ("three nines") leaves 43.8 minutes/month, and **99.99%** ("four nines") shrinks to 4.38 minutes/month. Keep internal **SLOs** measured on concrete **SLIs** stricter than legal **SLAs** (e.g., `99.9%` SLO vs `99.5%` SLA) so teams react well before contract penalties.\n\n**Error Budget Burn-Rate Alerting & Freeze Policies:** Rather than checking compliance at month-end, SREs alert on **Burn Rate**—paging immediately if a spike burns 5–10% of the 30-day budget in one hour. When the **Error Budget** hits zero, a pre-signed policy halts risky feature releases and dedicates sprint capacity to reliability hardening.\n\n**The Exponential Cost of Extra Nines (Multi-AZ vs Multi-Region):** Reaching `99.9%` is achievable with single-region **Multi-AZ** deployments and primary/replica databases. Jumping to `99.99%` requires active-active **Multi-Region** data replication, sub-minute automated **Failover**, and strict fault isolation—easily multiplying cloud and engineering costs 5x–10x.',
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
        tr: 'İnternette kaynak kodu herkese açık duran her yazılımı alıp kendi ticari ürününün içine koyabileceğini sanmak yaygın bir yanılgıdır. Hatta üzerinde hiçbir kullanım izni belgesi bulunmayan açık kodlar, varsayılan telif kuralları gereği ticari projelerde kullanıma kapalı kabul edilir.\n\nAçık kaynak izinleri temelde iki yaklaşıma ayrılır: bir grup *"Kodu al, kendi özel ticari ürününde bile kullan, yeter ki adımı koru"* derken, diğer grup *"Benim kodumu eklersen ortaya çıkan yeni ürünün kodunu da aynı özgürlükle paylaşmalısın"* şartını koyar.\n\nHukuki kuralların yanında bir de mühendislik zamanı bütçesi vardır: ekibin enerjisini ürünü rakiplerden ayıran özgün fikirlere ayırmak varken ödeme veya e-posta gibi standart işleri sıfırdan yazmak yerine hazır servislerden yararlanmak gerekir.',
        en: 'Seeing public source code online does not automatically mean you can copy it into a commercial product—in fact, a repository with no license file defaults to "all rights reserved," barring commercial reuse.\n\nOpen-source terms split into two main philosophies: permissive rules allow folding code into private commercial apps as long as you keep the credit notice, while share-alike rules require any combined derivative you ship to remain open under those same terms.\n\nAlongside legal compliance sits a practical resource choice: invest scarce engineering hours in the unique core that sets your product apart, and adopt proven off-the-shelf tools for commodity plumbing like payments or transactional email.',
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
        tr: '**İzin Verici, Copyleft ve Kaynak-Açık Lisans Tetikleyicileri (MIT, Apache 2.0, GPLv3, AGPLv3, BSL):** **MIT ve BSD** yalnızca telif bildiriminin korunmasını ister; **Apache 2.0** buna katkıcılardan gelen açık bir **patent koruması** ekler. **GPLv3** derlenmiş yazılımı dağıttığında kaynak kod paylaşımı zorunluluğu doğururken, **AGPLv3** kodu dağıtmadan yalnızca kendi bulut sunucunda **SaaS** olarak sunsan bile kaynak kodunu açmanı şart koşar; **BSL / SSPL** gibi *Source-Available* lisanslar ise kodu okuma izni verip ticari bulut rekabetini yasaklar.\n\n**CI İçi Otomatik Bağımlılık Lisans Denetimi (FOSSA & `license-checker`):** Tek bir npm veya pip paketinin alt bağımlılık ağacında gizli bir `AGPL` kütüphane bulunabilir. Profesyonel ekipler CI boru hattına otomatik lisans tarayıcıları ekleyerek izin verilen beyaz liste (`MIT`, `Apache-2.0`, `BSD`, `ISC`) dışındaki paketlerin `main` dalına girmesini baştan engeller.\n\n**Satıcı Kilitlenmesine Karşı Adaptör Katmanı (Vendor Lock-in & Adapter Pattern):** Ödeme (Stripe), kimlik doğrulama (Auth0/Clerk) veya e-posta altyapısında **Buy** seçildiğinde aylarca uyum ve bakım maliyeti kazanılır. Gelecekteki fiyat artışlarına ve **Vendor Lock-in** riskine karşı üçüncü parti SDK’yı doğrudan tüm sayfalara yaymak yerine ince bir iç arayüz (**Adapter / Wrapper**) arkasında izole etmek gerekir.',
        en: '**Permissive, Copyleft & Source-Available Triggers (MIT, Apache 2.0, AGPLv3, BSL):** **MIT and BSD** permit closed commercial reuse with attribution, while **Apache 2.0** adds an explicit contributor **patent grant**. **GPLv3** triggers source disclosure upon binary distribution, whereas **AGPLv3** closes the SaaS loophole by triggering over network access alone; **Source-Available** licenses like **BSL/SSPL** keep source readable while blocking competing commercial cloud hosting.\n\n**Automated CI Dependency License Auditing (`license-checker`, FOSSA):** Deep transitive dependency trees can pull an `AGPL` package quietly under the hood. Mature teams run automated license checks in CI against an allowlist (`MIT`, `Apache-2.0`, `BSD`, `ISC`) to block incompatible dependencies before merge.\n\n**Mitigating Vendor Lock-in with Thin Adapter Boundaries:** Choosing **Buy** for commodity plumbing (Stripe, Clerk/Auth0, SES) saves months of compliance and edge-case engineering. To guard against future pricing hikes or **Vendor Lock-in**, wrap external SDKs behind a thin internal **Adapter** interface rather than coupling business modules directly to one vendor.',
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
        tr: 'Yapay zekâ kodlama yardımcıları birkaç saniyede yüzlerce satır çalışan kod üretebiliyor. Bu hız pek çok öğrencinin aklına "Acaba artık temel bilgisayar bilimi ve mimari öğrenmeye gerek kalmadı mı?" sorusunu getiriyor; oysa pratikte bunun tam tersi geçerlidir.\n\nKod yazmanın kendisi ucuzladıkça **kodu eleştirel gözle okumak, gizli mantık açıklarını sezmek ve sistemi doğru parçalara bölmek** çok daha değerli hale gelir. Dil modelleri olasılığa göre sonraki kelimeyi tahmin ettiği için gerçekte olmayan bir özelliği varmış gibi uydurabilir ya da kritik bir güvenlik kontrolünü sessizce atlayabilir.\n\nÜretilen kodu hiç okumadan "çalışıyor gibi" deyip onaylamak tek kullanımlık hafta sonu denemelerinde idare eder; ama gerçek kullanıcı verisi taşıyan bir üründe kimsenin anlayamadığı kırılgan bir karmaşa yaratır.',
        en: 'Modern AI coding tools can generate hundreds of lines in seconds, tempting newcomers to wonder whether learning CS fundamentals still matters. In practice, the exact opposite is true.\n\nAs typing syntax gets nearly free, reading code critically, designing clean module boundaries, and spotting subtle logic flaws multiply in value. Because language models predict probable text rather than reasoning physically about live state, they can convincingly invent non-existent APIs or quietly drop an essential security check.\n\nAccepting generated code blindly because "it looks like it runs" might pass a weekend demo, yet in production software it rapidly creates a fragile tangle nobody understands or dares to change.',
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
        tr: '**Kısıtlı Bağlam ve Doğrulama Döngüsü (Scoped Tasks & Verification Harness):** Disiplinli AI destekli mühendislikte büyük hedefler **küçük, bağımsız doğrulanabilir görevlere** bölünür; modele yalnızca istek değil mevcut mimari desenler ve kapsam dışı sınırlar (**Constraints / Non-Goals**) verilir. Üretilen her **diff** tıpkı bir takım arkadaşının PR’ı gibi satır satır okunur ve tip kontrolü, linter ile otomatik test kapısından (**Verification Harness**) geçmeden kabul edilmez.\n\n**AI Üretimi Kodun Tipik Güvenlik Açıkları (Slopsquatting, SQLi & Auth Bypass):** Dil modellerinin sıkça ürettiği riskler arasında saldırganların sahte paket yayınlayıp faydalandığı uydurma kütüphane isimleri (**Slopsquatting**), parametreli sorgu yerine string birleştirme yapan **SQL Injection** açıkları, sunucu tarafı sahiplik kontrolünü (`userId === ownerId`) unutan uç noktalar, eşzamanlı yarış koşulları ve koda gömülen gizli anahtarlar yer alır.\n\n**Yüksek Kaldıraç Alanları vs Mimari Sahiplik (Tests/CRUD vs Distributed State):** Birim test şablonları, şema migrasyonları, veri dönüşüm betikleri ve yabancı kod tabanlarını haritalama işlerinde AI ajanları 3x–5x hız kazandırır. Buna karşılık test paketi zayıfsa AI hızı yalnızca teknik borcu katlar; dağıtık kilitler, ödeme/yetki sınırları ve mimari sahiplik daima insan mühendiste kalır.',
        en: '**Scoped Context Prompts & The Automated Verification Harness:** Disciplined AI-assisted development breaks large goals into **small, verifiable tasks**, feeds explicit architectural constraints and example patterns, reviews **every line of the generated diff** like a peer PR, and gates acceptance behind automated type checks, linters, and test suites.\n\n**Common AI Vulnerability Patterns (Slopsquatting, SQLi & Missing AuthZ):** Language models routinely introduce hallucinated package names (targeted by **Slopsquatting** supply-chain attacks), string-concatenated **SQL Injection**, missing server-side ownership checks (`req.user.id === record.ownerId`), race conditions, and overly permissive CORS or hardcoded secrets.\n\n**Where AI Compounds Leverage vs Where Ownership Remains Human:** AI agents deliver 3x–5x speedups on unit-test scaffolding, schema migrations, repetitive CRUD endpoints, and codebase exploration. Yet without a strong automated verification suite, AI velocity simply accelerates technical debt—leaving architecture, concurrency locks, and security boundaries squarely under human ownership.',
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
        tr: 'Bulut platformları kredi kartıyla saniyeler içinde sunucu kiralamayı kolaylaştırdığı için büyüleyici görünür; ta ki sonsuz bir hata döngüsü ya da açık unutulmuş güçlü bir makine yüzünden sabah devasa bir faturayla uyanana kadar.\n\nÇoğu zaman bulut faturalarını kabartan şey işlemci gücü değildir. Asıl gizli masraflar gece gündüz boşuna açık bırakılan makinelerden, verilerin kullanıcıya indirilmesi sırasında kesilen ağ aktarım ücretlerinden ve gereksiz yere bölünmüş parçaların birbiriyle konuşma trafiğinden doğar.\n\nMaliyet bilinci ve sadelik mühendisliği, her mimari kararın arkasındaki gerçek bedeli görebilmektir. Bazen gereksiz parçaları sadeleştirip tek bir düzenli çatı altında toplamak hem sistemi hızlandırır hem faturayı yarıya indirir.',
        en: 'Cloud platforms feel magical because you can rent servers on demand in seconds—until a runaway retry loop or forgotten compute cluster rings up a shocking overnight invoice.\n\nSurprisingly, raw processor time rarely dominates wasted cloud spend. The biggest culprits are idle managed instances running 24/7, steep network fees charged whenever data leaves a cloud region toward users, and chatty over-split services billing you just to talk to each other.\n\nCost-conscious engineering ties every architecture box directly to unit economics: keeping systems lean, well-indexed, and simple often doubles responsiveness while cutting monthly bills in half.',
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
        tr: '**Gizli Bulut Fatura Sürücüleri (`Ingress` vs `Egress` ve `Cross-AZ` Trafik):** Büyük bulut sağlayıcılarında içeri veri yüklemek (**Ingress**) ücretsizdir; buna karşın internet dışına veri çıkarmak (**Egress**, GB başına ~$0.08–$0.12) ve hatta aynı bölge içindeki farklı veri merkezleri (**Cross-AZ**) arasında veri taşımak ücretlidir. Medya veya yüksek hacimli veri sunan sistemlerde ağ çıkışı ve yönetilen veritabanı farkları ham CPU maliyetini kolayca aşar.\n\n**Sıfırıncı Gün Maliyet Emniyet Kemerleri (Billing Alerts, Concurrency Caps & Caching):** Sağlam **FinOps** ilk günden dört kural uygular: 1) Sert **Billing Alert** ve bütçe kotaları koy; 2) Autoscaler ve Serverless tetikleyicilere mutlaka üst sınır (`maxInstances` / `maxConcurrency`) ekle ki sonsuz döngü veya DDoS bütçeyi yakmasın; 3) Doğru SQL indeksleri ve Redis önbellekle DB IOPS ile LLM çağrılarını azalt; 4) **Modüler Monolit** ile servisler arası serileştirme maliyetini sıfırla.\n\n**Ölçekte Maliyet Optimizasyonu (Reserved Capacity, Zero-Egress & Repatriation):** Erken aşamada yönetilen servisler mühendis maaşından tasarruf ettirir. Trafik öngörülebilir sabit bir seviyeye oturduğunda ise 1–3 yıllık **Reserved Instances** almak, sıfır-egress obje depolamaya (**Cloudflare R2**) geçmek veya sabit yükü yüksek performanslı **Bare-Metal / VPS** sunuculara taşımak (**Cloud Repatriation**) altyapı faturasını %50–70 düşürür.',
        en: '**Hidden Cloud Bill Drivers (`Ingress` vs `Egress` & `Cross-AZ` Charges):** Hyperscalers keep inbound **Ingress** free while charging steeply for outbound internet **Egress** (often ~$0.08–$0.12/GB) and even traffic crossing Availability Zones (**Cross-AZ**) inside one region. Media-heavy or high-throughput apps routinely pay more for network transfer and managed DB markups than for raw CPU.\n\n**Day-Zero Spending Guardrails (Billing Alerts, Concurrency Caps & Caching):** Practical **FinOps** installs four safeguards on day zero: 1) hard **Billing Alerts** and budget caps; 2) strict `maxInstances`/`maxConcurrency` limits on autoscalers and serverless loops; 3) proper SQL indexes and Redis caching to trim DB IOPS and LLM token spend; and 4) **Modular Monoliths** avoiding cross-service serialization overhead.\n\n**Unit Economics at Steady Scale (Reserved Capacity, Zero-Egress & Repatriation):** Managed clouds save valuable engineering hours early on. Once load stabilizes at scale, committing to 1–3 year **Reserved Capacity**, adopting zero-egress storage like **Cloudflare R2**, or moving steady workloads onto high-value **Bare-Metal / VPS** hosts (**Cloud Repatriation**) cuts infrastructure bills by 50–70%.',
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

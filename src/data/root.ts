import type { ConceptNode } from '../types/atlas';

export const ROOT_NODE: ConceptNode = {
  id: 'root',
  parentId: null,
  pillarId: 'root',
  depth: 0,
  title: {
    tr: 'Bilgisayar Bilimi (Computer Science)',
    en: 'Computer Science',
  },
  shortSummary: {
    tr: 'Bilgiyi temsil etme, işleme, saklama ve güvenli biçimde iletme biliminin tamamı.',
    en: 'The science of representing, processing, storing, and reliably communicating information.',
  },
  tags: ['cs', 'computer science', 'bilgisayar mühendisliği', 'atlas', 'müfredat'],
  intuition: {
    explanation: {
      tr: 'Telefonundan tek bir mesaj gönderdiğinde ya da bir video açtığında, görünmeyen onlarca parça aynı saniye içinde uyumla çalışır. Çoğu kişi Bilgisayar Bilimi’ni yalnızca ekrana "kod yazmak" sanır; oysa asıl mesele karmaşık bir insan problemini, hiçbir belirsizlik bırakmadan bilgisayarın adım adım izleyebileceği net bir modele dönüştürebilmektir.\n\nBu yolculuk mantıksal kurallar ve düzenli veri yapılarıyla başlar, ardından programlama dilleriyle ifade edilir. Alt tarafta ise görev paylaşımını yöneten işletim sistemleri, bilgiyi kalıcı olarak koruyan veritabanları, elektrik sinyallerini işleyen donanım ve uzak makineleri birbirine bağlayan iletişim ağları sessizce görev yapar.\n\nYalnızca tek bir çerçeveyi veya aracı ezberleyip bu katmanları görmezden geldiğinde, sistem biraz büyüdüğü anda "kod doğru görünüyor ama neden yavaşladı, neden kilitlendi?" sorularının içinde kaybolursun. Hatanın hangi katmandan sızdığını göremediğin için çözümler deneme yanılmaya döner.\n\nBu haritadaki 9 ana dalı bir bütün olarak kavradığında, banka ödemelerinden harita navigasyonuna, arama motorlarından oyunlara kadar günlük kullandığın tüm yazılımların en tepeden en altındaki fiziksel katmana kadar neden öyle davrandığını görmeye başlarsın.',
      en: 'Every time you send a chat message or press play on a streaming video, dozens of invisible pieces cooperate within milliseconds. Many people picture Computer Science as merely "typing code," yet the real craft is breaking messy human goals into unambiguous, step-by-step models that a machine can follow without guessing.\n\nThose steps begin as logical rules and organized data structures, then take shape inside a programming language. Beneath your code, operating systems share processor time and memory, databases guard records safely across power loss, silicon chips execute tiny electrical pulses, and communication networks move results across continents.\n\nIf you only memorize one trendy framework while ignoring what sits underneath, software feels like magic until the day it slows to a crawl or locks up under real traffic. Without a cross-layer picture, debugging turns into blind guesswork because you cannot tell which layer is struggling.\n\nSeeing how these 9 pillars connect turns isolated recipes into one clear mental map. Whether you use a search engine, ride-hailing app, or cloud workspace, you gain the foundation to understand why software behaves the way it does—and pick up any new stack rapidly.',
    },
    analogy: {
      title: { tr: 'Dev Bir Şehir Planlamak', en: 'Planning a Giant City' },
      story: {
        tr: 'Bir şehri ayakta tutan şey sadece binalar (kod) değildir: yollar ve trafik kuralları (Ağlar), depolar ve adres defterleri (Veritabanları), belediye yönetimi (İşletim Sistemleri), inşaat malzemesi (Donanım) ve şehir mühendisliği matematiği (Algoritmalar & Kuram) birlikte çalışır.',
        en: 'A city is not just buildings (code): roads and traffic rules (Networking), warehouses and address books (Databases), city hall (Operating Systems), raw materials (Hardware), and structural math (Algorithms & Theory) all work together.',
      },
    },
  },
  engineering: {
    explanation: {
      tr: 'Modern bilgisayar sistemleri, her katmanın kendi altındaki karmaşıklığı gizleyip üst katmana dar ve güvenilir bir sözleşme (**Interface Contract**) sunduğu katmanlı bir mimariyle ölçeklenir. Örneğin bir web isteğini işleyen kod yazarken, ağ paketlerinin boyutunu ayarlayan **TCP** penceresini veya programın kullandığı bellek adreslerini fiziksel RAM’e eşleyen **Sayfa Tablolarını (Page Tables)** elle yönetmezsin. Ancak bir sistem üretimde aniden kilitlendiğinde, kök neden neredeyse her zaman **Sızdıran Soyutlamalarda (Leaky Abstractions)**—yani alt katmanın gizlediği maliyetin üst katmana beklenmedik bir yavaşlama veya hata olarak taşmasında—ortaya çıkar.\n\nTek bir kullanıcı isteğinin yaşam döngüsü bu 9 dalın tamamından geçer. Önce algoritma ve veri yapısı seçimi (`O(1)` sabit süreli **Hash** araması mı, yoksa `O(log n)` adımda inen **B-Tree** ağaç gezintisi mi?) yapılacak iş miktarını sınırlar. Ardından bir **Derleyici** veya program çalışırken sıcak kodları hızlandıran **JIT (Just-In-Time)** motoru, insan metnini işlemcinin anlayacağı makine komutlarına çevirir.\n\nAlt katmanda işletim sistemi, programın çökmeden izole kalması için **Sanal Bellek (Virtual Memory)** adreslerini paylaştırır ve iş parçacıklarını (**Threads**) işlemci çekirdekleri arasında sıraya sokar. Son aşamada ağ ve depolama katmanları baytları **TLS** (internet trafiğini şifreleyen güvenlik protokolü) ile korur, ağ soketlerinden geçirir ve veriyi yüksek hızlı **NVMe** katı hal disk kuyruklarına kalıcı olarak yazar.\n\nÜst katmanda alınan küçük bir tasarım kararı, alt katmanların ödeyeceği faturayı katlayarak büyütür. Veritabanında eksik bırakılan tek bir indeks ya da bellekte dağınık ayrılan nesneler, alt katmanda 100 kat fazla disk okuması veya işlemcinin hızlı **Önbelleğinde (CPU Cache)** veriyi bulamayıp ana RAM’e gitmek zorunda kaldığı **Cache Miss** gecikmeleri olarak patlar. Gerçek sistem mühendisliği, tek bir aracı ezberlemek yerine tüm atlas boyunca gecikme, bellek, tutarlılık ve güvenlik bütçesini bilinçli biçimde dengelemektir.',
      en: 'Modern computing systems scale through strict layering, where each tier hides messy mechanics behind a narrow **Interface Contract**. When writing an HTTP web handler, you do not manually flip bits inside **Page Tables** (the OS lookup maps translating app addresses to physical RAM) or tune **TCP** congestion windows (the network protocol pacing reliable packet delivery). Yet whenever production systems stall or crash, the root cause almost always surfaces as a **Leaky Abstraction**—lower-level constraints spilling upward as sudden tail latency or resource exhaustion.\n\nA single user request walks across every pillar on this map. First, algorithmic and data-structure choices—such as an `O(1)` constant-time **Hash** lookup versus an `O(log n)` **B-Tree** index walk—set the theoretical work ceiling. Next, a **Compiler** or **JIT (Just-In-Time)** runtime translates source code into native CPU instructions, while the operating system isolates processes via **Virtual Memory** and schedules **Threads** (concurrent execution lanes) across physical CPU cores.\n\nAt the bottom of the stack, storage and network subsystems serialize structures into bytes, wrap them in **TLS** (Transport Layer Security, the cryptographic shield behind HTTPS) to prevent tampering, and flush durable records down to **NVMe** flash storage queues. Every abstraction layer trades a tiny slice of overhead for safety and developer productivity.\n\nDecisions made near the top dictate the hardware bill paid below. Forgetting one database index or scattering heap objects randomly across RAM can trigger 100× more disk I/O or **CPU Cache Misses** (stalls where the processor cannot find data in its ultra-fast on-chip cache and must wait on slower main memory). Strong systems engineering means reasoning across all nine pillars to manage latency, memory footprint, consistency, and security budgets intentionally.',
    },
    tradeoffs: {
      tr: 'Soyutlama geliştirme hızını artırır ama her ekstra katman bellek, gecikme (latency) veya hata ayıklama zorluğu ekler.',
      en: 'Abstractions speed up development, but every extra layer adds memory overhead, latency, or debugging opacity.',
    },
    pitfall: {
      tr: 'Sadece tek bir programlama dili veya framework ezberleyip altındaki temel kavramları (bellek, ağ, indeksleme) atlamak, sistem büyüdüğünde çözülemeyen performans ve güvenlik duvarlarına çarpmaya yol açar.',
      en: 'Memorizing a single framework while skipping fundamentals (memory, networking, indexing) leads to unsolvable performance and security bottlenecks at scale.',
    },
  },
  examples: [
    {
      name: 'Web Search Engine',
      category: 'Full Stack CS',
      usage: {
        tr: 'Tek bir arama sorgusu; graf tarama, ters indeks (inverted index), dağıtık önbellek, TLS ve sıralama modellerini milisaniyeler içinde çalıştırır.',
        en: 'A single search query coordinates graph crawling, inverted indexes, distributed caches, TLS, and ranking models in milliseconds.',
      },
    },
    {
      name: 'Cloud Microservices',
      category: 'Industry',
      usage: {
        tr: 'Konteynerler (OS), yük dengeleyiciler (Networking), ACID veritabanları (Data) ve otomatik ölçekleme bu atlasın kesişimidir.',
        en: 'Containers (OS), load balancers (Networking), ACID databases (Data), and autoscaling sit at the intersection of this entire map.',
      },
    },
  ],
  prerequisites: [],
  crossLinks: [],
  visual: {
    type: 'flow',
    nodes: [
      { id: 'problem', label: { tr: 'Problem & Matematik', en: 'Problem & Math' } },
      { id: 'code', label: { tr: 'Algoritma & Kod', en: 'Algorithm & Code' } },
      { id: 'os', label: { tr: 'OS & Bellek', en: 'OS & Memory' } },
      { id: 'hw', label: { tr: 'CPU & Donanım', en: 'CPU & Hardware' } },
      { id: 'net', label: { tr: 'Ağ & Veri', en: 'Network & Data' } },
    ],
    edges: [
      { id: 'e1', from: 'problem', to: 'code' },
      { id: 'e2', from: 'code', to: 'os' },
      { id: 'e3', from: 'os', to: 'hw' },
      { id: 'e4', from: 'os', to: 'net' },
    ],
    steps: [
      {
        label: { tr: '1. Soyutla', en: '1. Abstract' },
        description: {
          tr: 'Gerçek dünya problemini matematiksel ve mantıksal bir modele dönüştürürüz.',
          en: 'We translate a messy real-world problem into a clean logical model.',
        },
        activeNodeIds: ['problem'],
      },
      {
        label: { tr: '2. Tasarla', en: '2. Design' },
        description: {
          tr: 'Doğru veri yapısı ve algoritma ile çözümün adımlarını yazarız.',
          en: 'We express the solution using suitable data structures and algorithms.',
        },
        activeNodeIds: ['code'],
        activeEdgeIds: ['e1'],
      },
      {
        label: { tr: '3. Çalıştır', en: '3. Execute' },
        description: {
          tr: 'İşletim sistemi bellek ve işlemci zamanı verir; CPU komutları elektrik sinyaline çevirir.',
          en: 'The OS allocates memory and CPU time; hardware turns instructions into electrical pulses.',
        },
        activeNodeIds: ['os', 'hw'],
        activeEdgeIds: ['e2', 'e3'],
      },
      {
        label: { tr: '4. Bağla & Sakla', en: '4. Connect & Persist' },
        description: {
          tr: 'Sonuçlar diskte güvenle saklanır ve ağ üzerinden dünyadaki diğer makinelere ulaşır.',
          en: 'Results are safely persisted to storage and delivered across networks worldwide.',
        },
        activeNodeIds: ['net'],
        activeEdgeIds: ['e4'],
      },
    ],
  },
};

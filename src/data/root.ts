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
      tr: 'Telefonundan bir mesaj gönderdiğinde ya da bir video açtığında, görünmeyen onlarca parça aynı anda uyum içinde çalışır. Çoğu kişi Bilgisayar Bilimi’ni yalnızca ekrana "kod yazmak" sanır; oysa asıl mesele karmaşık bir insan problemini bilgisayarın hiç tereddüt etmeden izleyebileceği net adımlara bölebilmektir.\n\nBu adımlar önce mantıksal bir modele ve düzenli yapılara dönüşür, ardından programlama dilleriyle ifade edilir. Alt tarafta ise görev paylaşımını yöneten sistemler, bilgiyi kalıcı olarak saklayan depolar, elektrik sinyallerini işleyen donanım ve uzak makineleri birbirine bağlayan iletişim hatları devrededir.\n\nBu haritadaki 9 ana dalı birlikte kavradığında, sadece tek bir aracı kullanmayı değil, yazılımın en tepeden en altındaki fiziksel katmana kadar neden öyle davrandığını görmeye başlarsın. Bu bütüncül zihin haritası, karşılaştığın yeni teknolojileri ezberlemek yerine saatler içinde anlamanı sağlar.',
      en: 'Every time you send a message or stream a video, dozens of hidden pieces cooperate behind the screen. Many people picture Computer Science as merely "typing code," yet the real craft is breaking messy human problems into crystal-clear steps a machine can execute without ambiguity.\n\nThose steps start as logical models and organized structures, then take shape in a programming language. Beneath your code, coordinating systems share computing resources, storage engines preserve information safely, physical electronics carry out tiny signals, and communication channels move results across the world.\n\nSeeing how these 9 pillars connect turns isolated recipes into one coherent mental map. Instead of memorizing today’s passing tools, you gain the foundation to understand why software behaves the way it does—and pick up any new stack rapidly.',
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
      tr: '**Katmanlı Soyutlama ve Sözleşme Sınırları (Layered Abstraction & Contracts):** Modern bilgisayar sistemleri, her katmanın altındaki donanımsal ve algoritmik karmaşıklığı gizleyip üst katmana dar bir arayüz (Contract) sunduğu katmanlı mimariyle ölçeklenir. Bir HTTP işleyicisi yazarken sayfa tablolarını veya TCP pencere boyutunu elle yönetmezsin; ancak bir sistem darboğaza girdiğinde ya da kilitlendiğinde kök neden neredeyse her zaman bu soyutlama sınırlarının sızdırdığı (Leaky Abstraction) yan etkilerde ortaya çıkar.\n\n**İstek Yaşam Döngüsü: Kuramdan Silikona (Execution Path: Theory to Silicon):** Tek bir kullanıcı isteği yığının tamamından geçer. Önce algoritma ve veri yapısı seçimi (örneğin `O(1)` hash araması veya `O(log n)` B-Tree gezintisi) iş miktarını belirler. Ardından derleyici veya JIT çalışma zamanı kodu işlemci komutlarına indirger; işletim sistemi sanal bellek haritalaması ve iş parçacığı (Thread) zamanlamasıyla çekirdekleri paylaştırır; son olarak ağ ve depolama yığını baytları şifreleyip (TLS) soket ve NVMe disk kuyruklarına iletir.\n\n**Katmanlar Arası Maliyet ve Güvenilirlik Bütçesi (Cross-Layer Resource Budgets):** Üst katmanda alınan küçük bir tasarım kararı, alt katmanların ödeyeceği faturayı katlayarak büyütür. Veritabanında eksik bırakılan bir indeks ya da bellekte dağınık ayrılan nesneler, alt katmanda 100 kat fazla disk G/Ç (I/O) okuması veya CPU önbellek ıskalaması (Cache Miss) olarak patlar. Gerçek sistem mühendisliği, tek bir katmanı ezberlemek yerine tüm atlas boyunca gecikme, bellek, tutarlılık ve güvenlik bütçesini bilinçli dengelemektir.',
      en: '**Layered Abstraction & Contract Boundaries:** Computing systems scale through strict layering, where each tier hides lower-level state behind a well-defined contract. Writing an HTTP endpoint does not require manually toggling page-table bits or TCP congestion windows—yet whenever production systems stall or crash, the root cause almost always leaks across those layer boundaries.\n\n**End-to-End Execution Path: From Theory to Silicon:** A single user request traverses the entire stack. First, algorithmic and data-structure choices (`O(1)` hash lookups versus `O(log n)` B-Tree walks) bound total work. Next, a compiler or JIT runtime lowers code into CPU instructions; the OS schedules threads across cores and maps virtual memory; finally, storage and network stacks serialize, encrypt (TLS), and flush bytes across sockets and NVMe queues.\n\n**Cross-Layer Latency, Memory & Reliability Budgets:** Decisions made at the top set the bill paid below. Missing a database index or scattering objects unpredictably across heap memory can trigger 100x more disk I/O or CPU cache misses down the stack. Strong systems engineering means reasoning across all 9 pillars to manage latency, memory footprint, consistency, and security intentionally.',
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

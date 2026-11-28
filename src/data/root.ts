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
      tr: 'Günlük hayatta telefonundan bir mesaj gönderdiğinde ya da bir video açtığında arkada görünmeyen bir orkestra çalışır. Çoğu kişi Bilgisayar Bilimi’ni yalnızca ekrana "kod yazmak" sanır; oysa asıl mesele karmaşık bir insan problemini bilgisayarın hiç şaşırmadan izleyebileceği net adımlara bölebilmektir.\n\nBu adımlar önce matematiksel bir modele ve akıllı veri düzenlerine dönüşür, ardından programlama dilleriyle koda dökülür. İşletim sistemi bu koda bellek ve işlemci zamanı ayırır, donanım bunu milyarlarca minik elektrik sinyaline çevirir, ağlar ve veritabanları ise sonucu dünyanın öbür ucundaki kullanıcılara güvenle ulaştırır.\n\nBu haritadaki 9 ana dalı öğrendiğinde, sadece tek bir aracın nasıl kullanıldığını değil, yazılımın en tepeden en altındaki silikona kadar neden öyle davrandığını görmeye başlarsın. Bu bütüncül bakış açısı, karşılaştığın her yeni teknolojiyi haftalar yerine saatler içinde anlamanı sağlar.',
      en: 'Every time you send a message or stream a video on your phone, an invisible orchestra springs into action. Many people think Computer Science is just "typing code," yet the real craft is breaking messy human problems into crystal-clear steps a machine can follow without ambiguity.\n\nThose steps begin as mathematical models and clever ways of organizing data, then become code written in a programming language. The operating system hands that code memory and processor time, hardware turns instructions into billions of tiny electrical pulses, and networks and databases safely carry the result across the globe.\n\nOnce you see how these 9 pillars connect—from abstract logic all the way down to silicon—you stop memorizing isolated recipes. Instead, you gain a mental map that helps you pick up any new framework or solve mysterious bugs in hours instead of weeks.',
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
      tr: '**Temel Mekanizma:** Modern bilgisayar sistemleri, her katmanın altındaki karmaşıklığı gizleyip yukarıya sade bir arayüz sunduğu **Katmanlı Soyutlama (Layered Abstraction)** prensibiyle çalışır. Bir web geliştiricisi HTTP isteği atarken transistör voltajlarını düşünmez; ancak sistem yavaşladığında veya çöktüğünde sorun tam da bu katmanlar arasındaki gizli maliyetlerden doğar.\n\n**Perde Arkasında Adım Adım:** Kullanıcı bir istek gönderdiğinde süreç Kuram ve Algoritma katmanında başlar: seçtiğin veri yapısı (ör. Hash Tablosu veya B-Tree) kaç işlem yapılacağını belirler. Derleyici veya çalışma zamanı (Runtime) bu kodu makine komutlarına çevirir; İşletim Sistemi (OS) sanal bellek ve iş parçacığı (Thread) planlamasıyla CPU çekirdeklerini yönetir. Son olarak ağ yığını (TCP/TLS) veriyi paketleyip diske veya uzak sunucuya taşır.\n\n**Ölçek ve Pratik Etki:** Bir katmanda alınan tasarım kararı—örneğin veritabanında indeks eksikliği veya bellekte dağınık nesne yerleşimi—alt katmanlarda 100 kat daha fazla disk okuması (I/O) ya da işlemci önbellek ıskalaması (Cache Miss) olarak patlar. Gerçek sistem mühendisliği, tek bir katmanı ezberlemek yerine bu katmanlar arası bütçeyi (gecikme, bellek, tutarlılık, güvenlik) bilinçli yönetebilmektir.',
      en: '**Core Mechanism:** Modern computing works through **Layered Abstraction**, where each layer hides the messy details beneath it behind a clean contract. When you send an HTTP request, you do not manually toggle transistor voltages—yet whenever a system stalls or crashes, the root cause almost always crosses layer boundaries.\n\n**Under the Hood Step-by-Step:** A single user action travels down the entire stack. First, theory and algorithms decide how many operations your data structure requires (for example, O(1) hash lookup vs O(n) scan). Next, a compiler or runtime turns your source code into CPU instructions; the Operating System allocates virtual memory and schedules threads onto cores; and finally, networking and database engines serialize, encrypt, and persist the bytes across disks and wires.\n\n**Scale & Practical Impact:** A decision made in one layer directly sets the bill paid by the layers below it. Missing a database index or scattering objects across RAM can trigger 100x more disk I/O or CPU cache misses down the stack. Strong engineering comes from reasoning across all 9 pillars to balance latency, memory, consistency, and security intentionally.',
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

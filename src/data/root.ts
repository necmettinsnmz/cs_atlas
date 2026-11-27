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
      tr: 'Bilgisayar Bilimi sadece "kod yazmak" değildir. Bir problemi adım adım çözülebilir küçük parçalara bölmek, bu adımları elektrik sinyallerine indirgemek, milyonlarca bilgisayarı konuşturmak ve tüm bunları hızlı, güvenli ve hatasız yapmaktır.',
      en: 'Computer Science is not just "writing code." It is breaking problems into clear steps, turning those steps into electrical signals, coordinating millions of machines, and keeping everything fast, reliable, and secure.',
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
      tr: 'Modern sistem mühendisliği bu 9 sütunun katmanlı soyutlamaları (abstraction layers) üzerine kuruludur. Bir katmanda aldığın tasarım kararı (ör. veri yapısı seçimi veya tutarlılık modeli) diğer katmanların maliyetini doğrudan belirler.',
      en: 'Modern systems engineering rests on layered abstractions across these 9 pillars. A design choice in one layer (such as a data structure or consistency model) directly dictates performance and cost in the others.',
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

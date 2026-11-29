import type { ConceptNode } from '../../types/atlas';

export const DSA_NODES: ConceptNode[] = [
  {
    id: 'dsa',
    parentId: 'root',
    pillarId: 'dsa',
    depth: 1,
    title: {
      tr: 'Veri Yapıları & Algoritmalar (DSA)',
      en: 'Data Structures & Algorithms (DSA)',
    },
    shortSummary: {
      tr: 'Veriyi bellekte nasıl düzenleyeceğimiz ve üzerinde en hızlı nasıl işlem yapacağımız.',
      en: 'How we organize data in memory and step-by-step recipes to process it efficiently.',
    },
    tags: ['dsa', 'veri yapıları', 'algoritmalar', 'data structures', 'algorithms'],
    intuition: {
      explanation: {
        tr: 'On binlerce kitaptan oluşan bir arşivi tek bir yığın halinde yere bırakırsan, aradığın tek bir sayfayı bulmak için her cildi tek tek açıp bakmak zorunda kalırsın. Buna karşılık kitapları düzenli raflara yerleştirip yanına bir indeks defteri koyduğunda, elinle koymuş gibi doğrudan doğru rafa yürürsün.\n\nBilgisayar yazılımlarında **Veri Yapısı (Data Structure)**, bilginin bellekte nasıl düzenleneceğini ve birbirine nasıl bağlanacağını belirleyen kalıptır; **Algoritma** ise o düzen içindeki bilgiyi aramak, sıralamak veya dönüştürmek için izlenen adım adım tariftir. İkisi birbirinden ayrı düşünülemez: elinde ne kadar akıllı bir tarif olursa olsun dağınık yığılmış bir veride ağır kalırsın.\n\nDoğru yerleşim ve doğru adımları seçmek, bir uygulamanın bin kullanıcıda donup kalmasıyla milyonlarca isteği akıcı biçimde karşılaması arasındaki ince çizgidir. Anlık arama sonuçları, hızlı harita rotaları ve kesintisiz kullanıcı arayüzleri bu temel uyumun üzerine kuruludur.',
        en: 'If you dump ten thousand books into one giant heap on the floor, finding a single chapter forces you to inspect book after book from scratch. When you instead shelve them in a deliberate layout with a matching catalog, you walk straight to the right spot in moments.\n\nIn software, a **Data Structure** defines how information is arranged and connected inside memory, while an **Algorithm** is the step-by-step recipe for searching, sorting, or transforming that information. The two are inseparable: even the cleverest recipe stalls if it has to fight a chaotic pile of data.\n\nChoosing the right pairing is often what separates a prototype that freezes at a thousand users from a system that scales smoothly to millions. Instant search bars, live map routing, and responsive interfaces all rely on matching memory layout to the work at hand.',
      },
      analogy: {
        title: { tr: 'Kıyafet Dolabı Düzeni', en: 'Organizing Your Closet' },
        story: {
          tr: 'Her sabah giyeceğin çorabı tek bir büyük sepete atarsan her gün 5 dakika karıştırırsın. Bölmeli çekmece (Hash/Array) kullanırsan gözün kapalı 1 saniyede alırsın.',
          en: 'Toss every sock into one giant bin and every morning takes 5 minutes. Use labeled dividers (Hash/Array) and you grab a pair in 1 second.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Bellek Yerleşimi ve Önbellek Satırları (Contiguous vs Pointer-Based):** Veri yapıları fiziksel RAM üzerinde ya tek bir bitişik blok halinde ya da işaretçiler (pointer) aracılığıyla dağınık düğümler olarak yerleşir. Modern işlemciler belleği tek bayt olarak değil 64 baytlık önbellek satırları (Cache Line) halinde çektiği için, ardışık bellek düzeni teorik adım sayısı eşit olsa bile dağınık düğümlerden katbekat hızlı işlenir.\n\n**İşlem Profili ve Yapı Seçimi (Workload-Driven Selection):** Tasarım aşamasında baskın erişim kalıbı belirlenir: saniyede milyonlarca tekil anahtar eşleşmesi gerekiyorsa `Hash Table` ortalama `O(1)` erişim sağlar; sıralı gezinme ve aralık sorguları (`BETWEEN`, `ORDER BY`) baskınsa dengeli bir `B+Tree` logaritmik `O(log n)` maliyetle hem arama hem sıralı tarama sunar.\n\n**Asimptotik Büyüme ve Alan-Zaman Takası (Asymptotic Scaling & Space-Time Tradeoff):** Yüksek saat hızına sahip bir işlemci kötü bir `O(n²)` algoritmayı kurtaramaz; 100.000 kayıtta iç içe iki döngü 10 milyar karşılaştırma yaparken, `O(n log n)` bir yaklaşım yaklaşık 1,7 milyon adımda tamamlanır. Çoğu optimizasyon, hesaplama süresini düşürmek için ekstra indeks veya önbellek belleği (Space) ayırma dengesine dayanır.',
        en: '**Contiguous vs. Pointer-Based Memory Layouts:** Data structures occupy RAM either as contiguous byte blocks or as scattered heap nodes linked by pointers. Because modern CPUs fetch memory in 64-byte Cache Lines rather than single bytes, sequential memory layouts frequently outperform pointer-heavy structures even when theoretical operation counts look identical.\n\n**Workload-Driven Structure Selection:** Engineering design starts by profiling the dominant access pattern: exact key-value lookups run in average `O(1)` via a `Hash Table`, whereas ordered iteration and range scans (`BETWEEN`, `ORDER BY`) require balanced trees like a `B+Tree` for `O(log n)` traversal without sorting on every read.\n\n**Asymptotic Scaling & Space-Time Tradeoffs:** Fast silicon cannot rescue quadratic growth: on 100,000 records, nested `O(n²)` loops perform 10 billion comparisons while an `O(n log n)` algorithm completes in ~1.7 million steps. Almost every practical speedup trades auxiliary index or lookup memory for drastically lower CPU latency.',
      },
      tradeoffs: {
        tr: 'Neredeyse her veri yapısı zaman (CPU) ve alan (RAM) arasında bir takas yapar: daha hızlı arama için genelde indeks veya ekstra bellek harcarsın.',
        en: 'Nearly every structure trades Space for Time: faster lookups usually cost extra index memory.',
      },
      pitfall: {
        tr: 'Küçük test verisinde (100 kayıt) milisaniyede çalışan O(n²) iç içe döngü, canlıda 100.000 kayıtta servisi tamamen durdurur.',
        en: 'An O(n²) nested loop that feels instant on 100 test rows freezes production at 100,000 rows.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL / SQLite',
        category: 'Database Engine',
        usage: {
          tr: 'Milyonlarca satırı saniyenin binde birinde bulmak için B+Tree ve Hash indeksler kullanır.',
          en: 'Uses B+Trees and Hash indexes to locate rows in milliseconds among millions.',
        },
      },
      {
        name: 'React Virtual DOM / Fiber',
        category: 'Frontend',
        usage: {
          tr: 'Ağaç (Tree) karşılaştırma ve öncelik kuyruğu (Priority Queue) algoritmalarıyla ekranı akıcı günceller.',
          en: 'Uses tree diffing and priority scheduling queues to keep UI rendering smooth.',
        },
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'db-indexing',
        relation: { tr: 'Veritabanı indeksleri ağaç ve hash yapılarıdır', en: 'Database indexes are disk-backed trees and hashes' },
      },
    ],
  },
  {
    id: 'big-o',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Big-O Karmaşıklık Analizi (Time & Space)',
      en: 'Big-O Complexity Analysis',
    },
    shortSummary: {
      tr: 'Veri boyutu (n) büyüdükçe bir algoritmanın çalışma süresinin nasıl patladığını veya sabit kaldığını ölçer.',
      en: 'Measures how an algorithm’s runtime or memory grows as input size `n` scales up.',
    },
    tags: ['big o', 'karmaşıklık', 'time complexity', 'space complexity', 'o(1)', 'o(log n)', 'o(n^2)'],
    intuition: {
      explanation: {
        tr: '"Bu kod benim bilgisayarımda iki milisaniyede bitti" demek yanıltıcı bir güvencedir; çünkü yarın daha yavaş bir telefonda veya yüz kat daha kalabalık bir müşteri listesinde aynı kod dakikalarca donabilir. Bir algoritmanın verimliliğini bilgisayarın hızından bağımsız ölçen ortak bir ölçüye ihtiyacımız vardır.\n\n**Big-O Analizi**, kronometre tutmak yerine iş yükünün büyüme eğrisini sorar: "Elimizdeki veri on katına çıktığında yapacağımız iş kaç kat artar?" Veri büyüse bile tek adımda biten işler sabit kalır, her öğeye bir kez bakan işler veriyle doğru orantılı uzar; buna karşılık her öğeyi diğer tüm öğelerle kıyaslayan yaklaşımlar veri büyüdükçe katlanarak patlar.\n\nBu sezgi yazılımcıya erken uyarı radarı kazandırır. Elli kişilik test listesinde göze çarpmayan bir yavaşlama, canlı sistemde yüz binlerce kullanıcı biriktiğinde sistemi kilitlemeden önce daha tasarım masasında yakalanabilir.',
        en: 'Saying "this code finished in two milliseconds on my laptop" gives false comfort—tomorrow it may run on a slower phone or face a hundred times more customers and grind to a halt. Engineers need a hardware-independent ruler to judge how an algorithm behaves as data grows.\n\n**Big-O Analysis** ignores raw clock speed and asks about growth shape: "If the input grows tenfold, how many times more work do we do?" Some tasks take the exact same effort regardless of list size, others grow in lockstep with the list, and approaches that compare every item against every other item explode steeply as volume rises.\n\nThis perspective gives developers an early-warning radar. A pattern that feels effortless on fifty test entries can silently freeze a live product once real traffic arrives, and Big-O exposes that cliff while the code is still on the whiteboard.',
      },
      analogy: {
        title: { tr: 'Sınıfta İsim Yoklaması', en: 'Classroom Roll Call' },
        story: {
          tr: 'Öğretmen tahtadan "Herkes kendi sırasına baksın" derse öğrenci sayısı 1000 olsa bile aynı anda biter: **O(1)**. Tek tek isim okursa kişi sayısı kadar uzar: **O(n)**. Her öğrencinin sınıftaki diğer herkesle tokalaşması ise patlar: **O(n²)**.',
          en: 'Asking "everyone check your own desk" takes the same time for 10 or 1,000 students: **O(1)**. Calling every name takes **O(n)**. Everyone shaking hands with everyone else explodes: **O(n²)**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Asimptotik Üst Sınır ve Baskın Terim (Asymptotic Upper Bound):** Big-O, girdi boyutu `n` sonsuza giderken çalışma süresinin veya bellek tüketiminin büyüme üst sınırını ifade eder. Örneğin `3n + 20` adım süren bir işlemde sabit çarpan `3` ve düşük dereceli `20` terimi elenerek yalnızca baskın terim olan `O(n)` bırakılır; çünkü büyük `n` değerlerinde eğrinin davranışını yalnızca en hızlı büyüyen terim belirler.\n\n**Temel Karmaşıklık Sınıfları ve Bellek Maliyeti (Time & Space Classes):** En kötü durum (Worst-Case) analizinde doğrudan indeks erişimi `O(1)`, her adımda arama uzayını yarılayan İkili Arama (Binary Search) `O(log n)` (1 milyon öğede ~20 adım), tek geçişli taramalar `O(n)`, verimli karşılaştırmalı sıralamalar `O(n log n)` ve iç içe bağımlı döngüler `O(n²)` üretir. Aynı anda ek bellek kullanımı (Space Complexity) de ölçülür; örneğin bir `Set` ayırmak `O(n)` RAM karşılığında çalışma süresini `O(n²)`’den `O(n)`’e düşürür.\n\n**Sabit Çarpanlar ve Donanım Gerçekliği (Constant Factors & Cache Effects):** Asimptotik notasyon sabit çarpanları atsa da küçük ve orta ölçekli girdilerde donanım belirleyicidir. Örneğin `n = 1.000` düzeyinde CPU önbelleğine tam sığan ardışık bir `O(n)` dizi taraması, RAM’de işaretçi kovalayan bir `O(log n)` ağaç aramasından daha hızlı çalışabilir; ancak `n` milyonlara ulaştığında asimptotik eğri her donanım avantajını geride bırakır.',
        en: '**Asymptotic Upper Bounds & Dominant Terms:** Big-O formalizes the upper growth bound as input size `n` approaches infinity. In a cost expression like `3n + 20`, leading constant multipliers and lower-order terms are dropped to leave `O(n)`, because at large scale only the fastest-growing term governs the curve’s trajectory.\n\n**Core Complexity Classes & Auxiliary Space:** Worst-case analysis classifies common patterns: direct slot access is `O(1)`, halving a sorted space via Binary Search is `O(log n)` (~20 steps for 1 million items), single-pass scans are `O(n)`, efficient comparison sorts run in `O(n log n)`, and dependent nested loops hit `O(n²)`. Space complexity tracks extra RAM allocated—such as spending `O(n)` memory for a `Set` to collapse an `O(n²)` duplicate check down to `O(n)`.\n\n**Constant Factors & Hardware Reality:** Dropping constants asymptotically does not erase them in production. At small inputs (`n = 1,000`), a sequential `O(n)` array scan that saturates CPU prefetching can beat pointer-chasing `O(log n)` tree hops; once `n` reaches millions, however, the asymptotic curve overwhelms every constant factor.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük veya büyümesi beklenen veri setlerinde (10.000+ kayıt) algoritma seçerken ve API gecikme patlamalarını önceden teşhis ederken uygula.',
          en: 'Apply whenever choosing algorithms for medium-to-large datasets (10k+ items) or diagnosing scaling bottlenecks before production traffic hits.',
        },
        avoidWhen: {
          tr: 'Girdi boyutu kesin olarak çok küçük ve sabit olduğunda (ör. en fazla 10 öğe) Big-O tek başına belirleyici değildir; o ölçekte CPU cache uyumu ve kod sadeliği daha önemlidir.',
          en: 'Avoid relying solely on Big-O when input size is strictly tiny and bounded (e.g. <= 10 items), where CPU cache locality and code simplicity dominate.',
        },
      },
      complexityOrMetrics: {
        tr: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
        en: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
      },
      tradeoffs: {
        tr: 'Ön hesaplama veya ekstra bellek (Space) kullanarak O(n²) bir işlemi O(n)’e düşürmek en yaygın mühendislik iyileştirmesidir.',
        en: 'Trading extra memory (Space) via lookup tables often drops O(n²) algorithms down to O(n).',
      },
      pitfall: {
        tr: 'Bir `for` döngüsünün içinde dizi üzerinde `.includes()` veya `.indexOf()` çağırmak gizli bir `O(n²)` oluşturur!',
        en: 'Calling `.includes()` or linear search inside a `for` loop creates a hidden `O(n²)` bottleneck.',
      },
    },
    examples: [
      {
        name: 'Timsort (Python / Java)',
        category: 'Sorting',
        usage: {
          tr: 'Gerçek dünya verilerinde O(n log n) garantisi verirken kısmen sıralı dizilerde O(n)’e yaklaşır.',
          en: 'Guarantees O(n log n) worst-case while running near O(n) on partially sorted real data.',
        },
      },
      {
        name: 'Redis Hash Lookups',
        category: 'Cache',
        usage: {
          tr: 'Milyonlarca anahtar içinde O(1) sürede değer okuyarak mikrosaniye yanıt verir.',
          en: 'Fetches keys in O(1) average time across millions of entries.',
        },
      },
    ],
    prerequisites: ['dsa'],
    crossLinks: [
      {
        targetId: 'computability',
        relation: { tr: 'P ve NP sınıfları Big-O büyüme farkına dayanır', en: 'P vs NP separates polynomial from exponential Big-O' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'big-o',
    },
    keyTakeaways: [
      { tr: 'Big-O gerçek milisaniyeyi değil, `n` büyüdükçe büyüme hızını ölçer.', en: 'Big-O measures scaling growth rate as `n` grows, not raw milliseconds.' },
      { tr: 'Döngü içinde dizi araması (`includes`) gizli `O(n²)` tuzağıdır; `Set` kullan.', en: 'Linear search inside a loop creates hidden `O(n²)`—swap for a `Set`.' },
      { tr: 'Sabit çarpanlar elenir ama pratikte CPU cache yerelliği yine de belirleyicidir.', en: 'Constants drop asymptotically, yet CPU cache locality matters hugely in practice.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'O(n²) yerine O(n) Tekrar Kontrolü', en: 'O(n) Duplicate Check vs O(n²)' },
      code: `const seen = new Set<string>();
for (const id of userIds) {
  if (seen.has(id)) return true; // O(1) per lookup -> O(n) total!
  seen.add(id);
}`,
    },
  },
  {
    id: 'arrays-linked-lists',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Diziler & Bağlı Listeler (Arrays & Linked Lists)',
      en: 'Arrays & Linked Lists',
    },
    shortSummary: {
      tr: 'Veriyi RAM’de yan yana dizmek mi, yoksa oklarla (pointer) birbirine bağlamak mı?',
      en: 'Storing items side-by-side in contiguous RAM vs linking scattered nodes via pointers.',
    },
    tags: ['array', 'dizi', 'linked list', 'bağlı liste', 'pointer', 'cache locality', 'vector'],
    intuition: {
      explanation: {
        tr: 'Program içinde binlerce öğeyi sırayla saklaman gerektiğinde önünde iki temel yerleşim yolu vardır: tüm öğeleri yan yana bitişik odalara dizmek ya da her öğeyi boş bulduğun bir yere koyup yanına bir sonrakinin adresini gösteren bir ok eklemek.\n\n**Dizi (Array)**, numaralı sinema koltukları gibidir: ellinci koltuğa tek hamlede gidersin, ama en öne yeni birini sıkıştırmak istersen arkasındaki herkesi birer koltuk kaydırman gerekir. **Bağlı Liste (Linked List)** ise her durağın yalnızca bir sonraki durağın yerini bildiği bir zincirdir: iki halka arasına yeni bir parça eklemek için sadece bağlantıları değiştirirsin, fakat ellinci halkaya ulaşmak için ilk kırk dokuzunu tek tek gezmek zorundasın.\n\nÜstelik modern işlemciler yan yana duran veriyi tek seferde taşımayı sevdiği için, gerçek yazılımlarda bitişik diziler çoğu senaryoda beklenenden çok daha hızlı çalışır.',
        en: 'When a program needs to keep thousands of items in order, it chooses between two fundamental layouts: pack items side-by-side in adjacent slots, or place each item wherever space is free and attach an arrow pointing to the next one.\n\nAn **Array** acts like numbered theater seats: walking straight to seat fifty is immediate, yet squeezing a newcomer into the middle forces everyone behind them to shift down. A **Linked List** acts like a chain of clues where each item points to the next: splicing a new link between two known spots only updates two connections, yet reaching the fiftieth link means walking through the first forty-nine.\n\nBecause physical computer hardware loves reading neighboring locations together, contiguous arrays frequently run dramatically faster in practice than pointer-linked chains.',
      },
      analogy: {
        title: { tr: 'Tren Vagonları vs Otopark Sırası', en: 'Numbered Parking vs Scavenger Hunt' },
        story: {
          tr: 'Otoparkta tüm arabalar yan yana durur; 12 numaralı arabaya doğrudan yürürsün. Hazine avında ise her not sadece sonraki notun yerini bilir.',
          en: 'Numbered parking lets you walk straight to spot #12. A scavenger hunt forces you to read clue #1 to find clue #2.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Bitişik Adresleme ve Dinamik Büyüme (Contiguous Addressing & Dynamic Resizing):** Dizi tek bir bitişik bellek bloğu kapladığından `i.` elemanın fiziksel adresi `taban_adres + i * eleman_boyutu` hesabıyla doğrudan `O(1)` zamanda bulunur. Dinamik diziler (`std::vector`, `ArrayList`, JS `Array`) kapasite dolduğunda genellikle 1.5x–2x büyüklüğünde yeni blok ayırıp öğeleri kopyalayarak sona eklemede amortize `O(1)` performans verir.\n\n**İşaretçi Ek Yükü ve Önbellek Satırı Davranışı (Pointer Overhead & Cache Behavior):** Bağlı listelerde her düğüm yük verisine ek olarak 8 baytlık adres işaretçileri (`next`, çift yönlüyse `prev`) tutar ve heap üzerinde dağınık tahsis edilir. Dizide sıralı okuma tek 64-byte önbellek satırıyla (Cache Line) birden fazla öğeyi ~1 ns L1 önbelleğe çekip donanım Prefetcher’ını tetiklerken, bağlı listede her düğüm atlaması ~80 ns RAM Cache Miss riski doğurur.\n\n**Pratik Seçim ve Hibrit Kullanım (memmove vs Node Splicing):** Ortaya ekleme teoride Bağlı Listede `O(1)`, Dizide `O(n)` olsa da birkaç bin öğeye kadar bitişik baytları `memmove` ile kaydırmak işaretçi kovalamaktan daha hızlıdır. Bu nedenle genel amaçlı koleksiyonlarda dinamik dizi varsayılandır; Çift Yönlü Bağlı Liste ise özellikle bir Hash Map ile eşleştirilen LRU Cache gibi, düğüm referansı eldeyken `O(1)` yer değiştirme gereken yapılarda tercih edilir.',
        en: '**Contiguous Addressing & Dynamic Resizing:** Because an array occupies one contiguous RAM region, index `i` resolves directly via `base_address + i * element_size` in `O(1)`. Dynamic arrays (`std::vector`, `ArrayList`, JS `Array`) allocate a 1.5x–2x block on overflow and copy elements over, achieving amortized `O(1)` appends.\n\n**Pointer Overhead & Cache-Line Behavior:** Every linked-list node carries 8-byte `next` (and `prev`) pointers alongside its payload and sits scattered across the heap. Scanning an array pulls multiple adjacent items per 64-byte Cache Line (~1 ns L1 access) and engages hardware prefetching, whereas traversing a linked list chases pointers that incur ~80 ns RAM Cache Misses.\n\n**Practical Container Choice & Node Splicing:** Even though mid-list insertion is theoretically `O(1)` with a node handle vs `O(n)` shifting, shifting contiguous bytes with `memmove` beats pointer chasing for thousands of elements. Dynamic arrays remain the default sequence container, while Doubly Linked Lists shine alongside Hash Maps in LRU Caches for `O(1)` node promotion.',
      },
      whenToUse: {
        useWhen: {
          tr: 'İndeksle hızlı erişim, sıralı tarama ve yüksek CPU cache performansı istediğinde varsayılan olarak Dinamik Dizi; elinde düğüm referansı varken listeden O(1) çıkarma/taşıma gerektiğinde (ör. LRU Cache) Çift Yönlü Bağlı Liste kullan.',
          en: 'Default to Dynamic Arrays for indexed access, iteration, and cache speed; use Doubly Linked Lists when holding direct node handles that need O(1) splice/move (e.g., LRU Cache).',
        },
        avoidWhen: {
          tr: 'Sürekli dizinin en başına ekleme/silme (`unshift`/`shift`) yapıyorsan düz Dizi’den kaçın (O(n) kaydırma yapar); sadece sıralı tarama yapacaksan bellek parçalanması yaratan Bağlı Liste’den kaçın.',
          en: 'Avoid plain Arrays if you repeatedly insert/delete at index 0 (`unshift`); avoid Linked Lists for general iteration or when memory overhead per item matters.',
        },
      },
      complexityOrMetrics: {
        tr: 'Array Erişim: O(1) | Ortaya Ekleme: O(n) — LinkedList Erişim: O(n) | Başa Ekleme: O(1)',
        en: 'Array Index: O(1) | Mid Insert: O(n) — LinkedList Index: O(n) | Head Insert: O(1)',
      },
      tradeoffs: {
        tr: 'Teoride araya ekleme için Linked List iyi görünse de, modern CPU’larda küçük/orta dizileri kaydırmak cache dostu olduğu için çoğu zaman daha hızlıdır.',
        en: 'Even with O(n) shifts, contiguous arrays often beat linked lists in practice due to CPU cache lines.',
      },
      pitfall: {
        tr: 'Dev bir dizinin sürekli başına eleman eklemek (`array.unshift()`), her seferinde tüm elemanları sağa kaydırarak O(n²) performans çöküşüne yol açar.',
        en: 'Repeatedly inserting at index 0 of an array (`unshift`) shifts every element each time, turning a loop into O(n²).',
      },
    },
    examples: [
      {
        name: 'C++ std::vector / Rust Vec',
        category: 'Core Containers',
        usage: {
          tr: 'CPU önbellek hızından faydalanmak için varsayılan koleksiyon olarak bitişik dinamik dizi kullanır.',
          en: 'Default sequence container in systems languages thanks to contiguous cache efficiency.',
        },
      },
      {
        name: 'LRU Cache (Doubly Linked List)',
        category: 'Caching',
        usage: {
          tr: 'En son kullanılan öğeyi O(1) sürede en öne taşımak için Hash Map + Çift Yönlü Bağlı Liste birlikte kullanılır.',
          en: 'Pairs a Doubly Linked List with a Hash Map to promote recently used items in O(1).',
        },
      },
    ],
    prerequisites: ['big-o'],
    crossLinks: [
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'Diziler bitişik bellek sayesinde CPU Cache dostudur', en: 'Contiguous arrays maximize CPU cache-line hits' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Dizi (Array / Vector)', en: 'Array / Dynamic Array' },
      rightTitle: { tr: 'Bağlı Liste (Linked List)', en: 'Linked List' },
      rows: [
        {
          aspect: { tr: 'Bellek Yerleşimi', en: 'Memory Layout' },
          left: { tr: 'RAM’de bitişik bloklar', en: 'Contiguous block in RAM' },
          right: { tr: 'Dağınık düğümler + `next` pointer', en: 'Scattered nodes + `next` pointers' },
        },
        {
          aspect: { tr: 'i. Elemana Erişim', en: 'Random Access [i]' },
          left: { tr: 'O(1) — doğrudan adres hesabı', en: 'O(1) — direct offset math' },
          right: { tr: 'O(n) — baştan yürümek gerekir', en: 'O(n) — must traverse from head' },
        },
        {
          aspect: { tr: 'CPU Cache Uyumu', en: 'Cache Locality' },
          left: { tr: 'Mükemmel (donanım önceden yükler)', en: 'Excellent (hardware prefetcher loves it)' },
          right: { tr: 'Zayıf (her adımda pointer atlaması)', en: 'Poor (pointer chasing causes cache misses)' },
        },
      ],
    },
  },
  {
    id: 'stack-queue',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Stack & Queue (Yığın & Kuyruk)',
      en: 'Stack & Queue',
    },
    shortSummary: {
      tr: 'Son giren ilk çıkar (LIFO) vs İlk giren ilk çıkar (FIFO) sıralı işleme disiplinleri.',
      en: 'Last-In First-Out (LIFO) vs First-In First-Out (FIFO) sequential processing structures.',
    },
    tags: ['stack', 'queue', 'lifo', 'fifo', 'yığın', 'kuyruk', 'call stack', 'undo'],
    intuition: {
      explanation: {
        tr: 'Bazı işlerde veriyi saklamak kadar onu hangi uçtan alıp çıkaracağımız da katı bir kurala bağlı olmalıdır. Tarayıcıda geri tuşuna bastığında en son açtığın sayfaya dönmek istersin, ama bir yazıcıya sırayla gönderilen belgelerde ilk gönderilen belgenin önce basılması gerekir.\n\n**Stack (Yığın)** üst üste konulan tabaklar gibidir: en son koyduğun tabak en üstte durur ve ilk olarak o alınır (Son Giren İlk Çıkar). **Queue (Kuyruk)** ise bir bilet gişesi sırasıdır: sıraya ilk giren kişi işlemini ilk tamamlar ve önden çıkar (İlk Giren İlk Çıkar). Her iki yapıda da ortadan rastgele eleman çekilmesine izin verilmez.\n\nBu kısıtlama bir eksiklik değil, düzen garantisidir: iç içe açılan işlerin sırasını kaybetmeden geri dönmesini Stack, bekleyen taleplerin adil biçimde sırayla işlenmesini ise Queue sağlar.',
        en: 'In many workflows, storing items matters less than enforcing which end items enter and leave. Clicking Back in a browser should return to the most recent page, whereas documents sent to an office printer must come out in the order they arrived.\n\nA **Stack** works like a pile of dinner plates: the last plate placed on top is always the first one picked up (Last-In, First-Out). A **Queue** works like a checkout line: whoever steps in first gets served first and leaves from the front (First-In, First-Out). Neither structure lets you pull arbitrarily from the middle.\n\nThese strict boundaries create reliable order: Stacks let programs unwind nested tasks cleanly back to where they started, while Queues ensure incoming requests are processed fairly without cutting in line.',
      },
      analogy: {
        title: { tr: 'Tarayıcı Geri Tuşu vs Yazıcı Sırası', en: 'Browser Back Button vs Printer Line' },
        story: {
          tr: 'Web’de A -> B -> C sayfasına gidip "Geri"ye basarsan en son girdiğin C’den B’ye dönersin (Stack). Ofisteki yazıcıya belge yollarsan ilk gönderen ilk çıktıyı alır (Queue).',
          en: 'Clicking Back in your browser pops the most recent page you visited (Stack). Sending docs to an office printer prints the earliest request first (Queue).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Dizi Tabanlı Stack ve Dairesel Halka Tampon (Ring Buffer):** Hem Stack (`push`/`pop`/`peek`) hem Queue (`enqueue`/`dequeue`) uç işlemlerini `O(1)` sürede yapar. Stack tek bir tepe işaretçisiyle bitişik dizi üzerinde doğrudan çalışır; Queue ise baştan eleman çıkarırken `O(n)` kaydırma yapmamak için baş-kuyruk indekslerini kapasite moduna göre saran dairesel **Ring Buffer (Circular Array)** veya baş-kuyruk işaretçili Bağlı Liste ile kurulur.\n\n**Çağrı Yığını ve Olay Döngüsü Kuyrukları (Call Stack & Event Loop):** İşletim sistemi her thread’e donanım destekli bir **Call Stack** ayırır; bir fonksiyon başka bir fonksiyonu çağırdığında yerel değişkenler ve dönüş adresi yeni bir Stack Çerçevesi (Stack Frame) olarak itilir ve dönüşte temizlenir. Asenkron çalışma zamanları (ör. JavaScript Event Loop) ve web işçileri ise ani istek dalgalarını tamponlamak için FIFO görev kuyrukları kullanır.\n\n**Sınırlı Kapasite ve Geri Basınç (Bounded Queues & Backpressure):** Üretim sistemlerinde tüketim hızı üretim hızının gerisinde kaldığında sınırsız büyüyen bir kuyruk tüm belleği tüketip `OOM` çöküşü yaratır. Bu nedenle sağlam kuyruklar sabit kapasite sınırı uygular ve dolduğunda üreticiyi yavaşlatan veya `429 Too Many Requests` ile reddeden **Backpressure** mekanizmasını devreye alır.',
        en: '**Array-Backed Stacks & Circular Ring Buffers:** Both Stack (`push`/`pop`/`peek`) and Queue (`enqueue`/`dequeue`) complete boundary operations in `O(1)`. Stacks map cleanly onto a contiguous array with a single top index, whereas Queues avoid `O(n)` front-shift penalties by wrapping head and tail cursors modulo capacity inside a **Circular Ring Buffer** or linking head/tail pointers.\n\n**Call Stacks & Async Event Queues:** Every OS thread maintains a hardware-assisted **Call Stack**: nested function calls push local variables and return addresses as stack frames and pop them upon return. Meanwhile, async runtimes (like the JavaScript Event Loop) and worker pools buffer bursty arrivals in FIFO task queues so consumers drain work steadily.\n\n**Bounded Capacities & Backpressure:** An unbounded queue whose producers outpace consumers leaks memory until the process crashes with OOM. Production queues enforce strict capacity limits and propagate **Backpressure**—blocking producers, dropping stale work, or rejecting callers with `429 Too Many Requests`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Geri alma (Undo), parantez/sözdizimi ayrıştırma ve Derinlik Öncelikli Arama (DFS) için Stack; görev kuyrukları, üretici-tüketici tamponları ve Genişlik Öncelikli Arama (BFS) için Queue kullan.',
          en: 'Use a Stack for undo history, expression parsing, and DFS; use a Queue for job scheduling, producer-consumer buffers, and BFS.',
        },
        avoidWhen: {
          tr: 'Ortadaki öğelere rastgele indeksle erişmen gerekiyorsa ya da ilk gelen yerine en acil/en yüksek öncelikli öğeyi çekmen gerekiyorsa (`Priority Queue / Heap` gerekir) düz Stack/Queue kullanma.',
          en: 'Avoid plain Stacks/Queues when you need random middle access or must serve highest-priority items before earlier arrivals (use a Heap / Priority Queue instead).',
        },
      },
      complexityOrMetrics: {
        tr: 'Push / Pop / Enqueue / Dequeue: O(1)',
        en: 'Push / Pop / Enqueue / Dequeue: O(1)',
      },
      tradeoffs: {
        tr: 'Kuyruğu basit bir dizide `shift()` ile kurmak O(n) kaydırma yaratır; gerçek kuyruklar Ring Buffer (Circular Array) veya Linked List kullanır.',
        en: 'Implementing a queue with `array.shift()` costs O(n) per dequeue; real queues use circular ring buffers or linked nodes.',
      },
      pitfall: {
        tr: 'Kuyruk tüketim hızı üretim hızından düşükse ve maksimum sınır (backpressure) konulmazsa kuyruk tüm RAM’i doldurup sunucuyu çökertir.',
        en: 'An unbounded queue whose consumers fall behind producers will silently consume all RAM until OOM crash.',
      },
    },
    examples: [
      {
        name: 'JavaScript Event Loop & Task Queue',
        category: 'Runtime',
        usage: {
          tr: 'Call Stack senkron fonksiyonları yürütürken, asenkron callback’ler Task/Microtask Queue’da sıra bekler.',
          en: 'Executes synchronous frames on the Call Stack while async callbacks wait in FIFO task queues.',
        },
      },
      {
        name: 'Redis Lists / Kafka',
        category: 'Backend Queues',
        usage: {
          tr: 'Arka plan e-posta veya video işleme görevlerini kuyruklamak için kullanılır.',
          en: 'Queues background email, billing, or video-encoding jobs safely.',
        },
      },
    ],
    prerequisites: ['arrays-linked-lists'],
    crossLinks: [
      {
        targetId: 'memory-management',
        relation: { tr: 'Fonksiyon çağrıları Stack belleğinde çerçeveler açar', en: 'Function calls push frames onto the Call Stack' },
      },
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Dağıtık mesaj kuyrukları Queue mantığını ölçekler', en: 'Distributed message brokers scale Queue semantics' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'stack-queue',
    },
  },
  {
    id: 'hash-tables',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Hash Tablosu (Hash Table / Map)',
      en: 'Hash Tables (Hash Maps)',
    },
    shortSummary: {
      tr: 'Bir anahtarı matematiksel bir parmak iziyle dizi indeksine çevirip O(1) sürede veriye ulaşma.',
      en: 'Turning any key into an array index via a hash function for O(1) average lookup.',
    },
    tags: ['hash table', 'hashmap', 'dictionary', 'object', 'collision', 'o(1)', 'hashing'],
    intuition: {
      explanation: {
        tr: 'Kalın bir sözlükte bir kelimeyi ararken ilk sayfadan başlayıp tek tek okumazsın; doğrudan ilgili harfin bölümünü açarsın. Yazılımda da milyonlarca kullanıcı arasından birini e-postasıyla bulmak istediğinde tüm listeyi taramak yerine doğrudan kaydın durduğu rafa atlamak istersin.\n\n**Hash Tablosu (Hash Table / Map)** bu sıçramayı iki adımla sağlar: verdiğin anahtar önce onu belirli bir raf numarasına çeviren matematiksel bir dönüştürücüden geçer, ardından değer doğrudan o numaralı kutuya konur. Aynı anahtar tekrar sorulduğunda aynı formül yine aynı raf numarasını ürettiği için arama tek hamlede biter.\n\nİki farklı anahtarın şans eseri aynı rafa denk gelmesi durumunda ise kutunun içinde küçük bir ek liste tutularak ya da yandaki ilk boş rafa geçilerek karışıklık önlenir. Bu hız sayesinde neredeyse tüm modern programlama dillerinin sözlük ve harita yapıları bu temele dayanır.',
        en: 'When looking up a word in a thick dictionary, you never read from page one—you flip straight to the matching section. Similarly, when software searches millions of accounts by email, scanning from top to bottom is far too slow; you want to jump straight to the right drawer.\n\nA **Hash Table (Hash Map)** enables that instant jump in two steps: a deterministic translator turns any key into a specific slot number, and the value is placed directly in that slot. Next time you ask for the same key, the translator produces the exact same slot number and fetches your data in one hop.\n\nWhenever two distinct keys happen to land on the same slot, the table resolves the tie cleanly by keeping a tiny group there or stepping into the next open slot—making hash maps the default fast lookup tool across modern programming languages.',
      },
      analogy: {
        title: { tr: 'Vestiyer Numaratörü', en: 'Smart Coat Check' },
        story: {
          tr: 'İsminin harflerini toplayıp 6’ya bölen bir vestiyer görevlisi düşün: `"Ahmet"` hep 4 numaralı askıya gider. Eğer `"Can"` da şans eseri 4’e denk gelirse (**Collision / Çakışma**), 4 numaralı askının yanına küçük bir kanca daha eklenir.',
          en: 'Imagine a coat check that turns your name into a hook number: `"Alice"` always maps to hook #4. If `"Bob"` also lands on #4 (a **Collision**), they share a small chain at hook #4.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Hash Fonksiyonu ve Kova Eşleme (Hash Mapping & Avalanche Effect):** Hash Tablosu anahtarı `hash(key) % capacity` hesabıyla altta yatan dizinin bir kovasına (Bucket) yönlendirerek arama, ekleme ve silmeyi ortalama `O(1)` zamanda yürütür. Üretimde kullanılan `SipHash`, `MurmurHash` veya `Wyhash` gibi fonksiyonlar, benzer anahtarların aynı kovaya yığılmasını önlemek için tek bitlik değişimde çıktıyı kökten değiştiren çığ etkisine (Avalanche Effect) sahiptir.\n\n**Çakışma Çözümü ve Yeniden Boyutlandırma (Collision Resolution & Rehashing):** İki anahtar aynı kovaya düştüğünde **Separate Chaining** her kovada bağlı liste (Java `HashMap`’te 8 düğüm aşılınca Red-Black Tree) tutarken, **Open Addressing** (Python `dict`, Rust `hashbrown`) tüm girdileri tek düz dizide saklayıp komşu boş yuvaları yoklar. Doluluk oranı (**Load Factor** = öğe sayısı / kova sayısı) genellikle `0.75`’i geçince dizi 2x büyütülür ve tüm öğeler yeni kapasiteye göre yeniden hash’lenir (Rehash).\n\n**Hash DoS Güvenliği ve Sıralama Sınırı (Hash Flooding & Unordered Storage):** Saldırganlar aynı kovaya düşen binlerce anahtar gönderirse performans `O(n)`’e çökebileceği için (**Hash DoS**), modern diller her süreçte rastgele gizli bir tohum (`HashSeed`) ile hash hesaplar. Ayrıca hashing anahtar sırasını yok ettiği için `BETWEEN` veya sıralı gezinme gereken sorgularda B+Tree tercih edilir.',
        en: '**Hash Mapping & the Avalanche Effect:** A Hash Table routes keys into a backing array bucket via `hash(key) % capacity`, yielding `O(1)` average lookup, insertion, and deletion. Non-cryptographic hashes like `SipHash`, `MurmurHash`, and `Wyhash` exhibit strong avalanche properties so even near-identical keys scatter evenly across buckets.\n\n**Collision Strategies & Dynamic Rehashing:** Collisions resolve via **Separate Chaining**—linking entries per bucket (or treeifying into a Red-Black Tree past 8 items in Java `HashMap`)—or **Open Addressing** (Python `dict`, Rust `hashbrown`), which probes neighboring slots inside one cache-friendly flat array. Once the **Load Factor** (`items / capacity`) crosses ~0.75, the table doubles capacity and rehashes every key.\n\n**Hash DoS Protection & Ordering Limits:** Because crafted colliding keys can degrade lookups to `O(n)` (**Hash Flooding DoS**), runtimes seed hashes randomly per process. Finally, hashing destroys key order: it handles exact equality brilliantly, but cannot support sorted scans or range queries without switching to a B+Tree.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tekil anahtarlarla anında O(1) eşleşme, frekans sayımı, tekilleştirme (deduplication), önbellekleme (cache) ve iki veri kümesini hızlıca birleştirme (Hash Join) gerektiğinde kullan.',
          en: 'Use whenever you need O(1) exact-key lookups, frequency counting, deduplication, in-memory caching, or fast Hash Joins.',
        },
        avoidWhen: {
          tr: 'Veriyi sıralı gezmen, en küçük/en büyük aralığı (`ORDER BY`, `BETWEEN 10 AND 50`) sorgulaman veya önek (`startsWith`) araması yapman gerekiyorsa Hash Tablosu yerine B+Tree veya Trie seç.',
          en: 'Avoid when you need sorted order, range queries (`BETWEEN`, `>=`), or prefix matching (`startsWith`)—choose a B+Tree or Trie instead.',
        },
      },
      complexityOrMetrics: {
        tr: 'Ortalama: O(1) | En Kötü Durum (Hash DoS / tüm anahtarlar aynı kova): O(n)',
        en: 'Average: O(1) | Worst-case (all keys collide): O(n)',
      },
      tradeoffs: {
        tr: 'Aralık sorguları (range query: "10 ile 50 arasını getir") ve sıralı gezinme için uygun değildir; sıralama gerekiyorsa Ağaç (B-Tree) gerekir.',
        en: 'Hash tables cannot do range queries ("find values between 10 and 50") or sorted iteration—use Trees for that.',
      },
      pitfall: {
        tr: 'Değişebilen (mutable) bir nesneyi anahtar yapıp sonra içeriğini değiştirmek, o kaydı tabloda bir daha bulunamaz hale getirir.',
        en: 'Using a mutable object as a hash key and then mutating it makes the entry unreachable inside its own map.',
      },
    },
    examples: [
      {
        name: 'Python dict / JS Map',
        category: 'Language Built-ins',
        usage: {
          tr: 'Neredeyse her modern programlama dilinin kalbindeki `Map`/`dict` veri yapısı Hash Tablosudur.',
          en: 'Core `dict`, `Map`, and `HashMap` types in Python, JS, Go, and Java are hash tables.',
        },
      },
      {
        name: 'Redis Key-Value Store',
        category: 'Database / Cache',
        usage: {
          tr: 'Bellekte dev bir hash tablosu tutarak oturum, önbellek ve sayaç verilerini mikrosaniyede döner.',
          en: 'Maintains an in-memory hash table for sub-millisecond session and cache lookups.',
        },
      },
    ],
    prerequisites: ['arrays-linked-lists'],
    crossLinks: [
      {
        targetId: 'caching-redis',
        relation: { tr: 'Bellek içi önbellekler O(1) için Hash Tablosu kullanır', en: 'In-memory caches rely on hash tables for O(1) speed' },
      },
      {
        targetId: 'cryptography',
        relation: { tr: 'Kriptografik hash’ler çakışma direnci ve geri döndürülemezlik ekler', en: 'Cryptographic hashes add collision resistance & preimage security' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'hash-table',
    },
    keyTakeaways: [
      { tr: 'Ortalama O(1) arama/ekleme verir; sıralama veya aralık sorgusu yapmaz.', en: 'O(1) average lookup/insert, but no sorted iteration or range scans.' },
      { tr: 'Çakışmalar Chaining veya Open Addressing (SwissTable) ile çözülür.', en: 'Collisions resolve via Chaining or Open Addressing (SwissTable).' },
      { tr: 'Load Factor > ~0.75 olduğunda tablo büyütülüp yeniden hash’lenir.', en: 'Rehashes to 2x capacity once Load Factor passes ~0.75.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'O(1) Frekans Haritası', en: 'O(1) Frequency Map' },
      code: `const freq = new Map<string, number>();
for (const word of tokens) {
  freq.set(word, (freq.get(word) ?? 0) + 1);
}`,
    },
  },
  {
    id: 'trees-heaps',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Ağaçlar & Yığınlar (BST, B-Tree & Heap)',
      en: 'Trees & Heaps (BST, B-Tree & Heap)',
    },
    shortSummary: {
      tr: 'Hiyerarşik veriyi dengeli dallarda tutarak arama, sıralama ve "en acili seçme" işlemlerini hızlandırır.',
      en: 'Storing hierarchical or sorted data in balanced branches for fast range queries and priority picks.',
    },
    tags: ['tree', 'ağaç', 'bst', 'b-tree', 'heap', 'priority queue', 'trie'],
    intuition: {
      explanation: {
        tr: 'Bilgileri düz bir çizgi halinde sıraladığında yeni bir kayıt eklemek veya büyük bir listede aralık taramak ağırlaşır. Veriyi dallanan bir ağaç biçiminde düzenlediğinde ise her kavşakta yanlış yönün tamamını tek bakışta eleyip çok daha az adımda hedefe ulaşırsın.\n\n**Arama Ağaçları**, solda küçük sağda büyük kuralıyla veriyi her zaman düzenli dallarda tutar; veritabanları ise disklerin çalışma biçimine uyum sağlamak için her düğümü yüzlerce anahtar taşıyan geniş dallı ağaçlara dönüştürür. **Heap (Yığın)** ise bambaşka bir amaca odaklanır: bütün öğeleri baştan sona sıralamakla uğraşmaz, yalnızca "şu an en yüksek veya en acil öğe hangisi?" sorusunun cevabını her zaman ağacın tepesinde hazır bekletir.\n\nBu dallanan yapılar sayesinde veritabanları milyarlarca kayıt içinden belli bir tarih veya fiyat aralığını anında süzerken, işletim sistemleri sıradaki en kritik görevi beklemeden seçer.',
        en: 'Keeping records in a flat line makes updates and range searches slow, whereas organizing information into branching trees lets every decision skip entire sub-groups at once and reach targets in a handful of hops.\n\n**Search Trees** keep smaller values to the left and larger ones to the right so keys remain ordered; disk-based databases widen each branch to hold hundreds of keys per stop for efficient storage reads. A **Heap** solves a different problem: instead of sorting every item completely, it only guarantees that the single highest-priority (or smallest) item always sits right at the top.\n\nTogether, balanced trees and heaps form the backbone of database range queries and operating-system task schedulers across modern computing.',
      },
      analogy: {
        title: { tr: 'Turnuva Eleme Tablosu & Acil Servis', en: 'Tournament Bracket & ER Triage' },
        story: {
          tr: 'İkili Arama Ağacı (BST) "20 Soruda Sayı Bulma" oyunudur: büyük mü küçük mü diye sorup her seferinde yarıyı elersin. Heap ise hastane acil servisidir: ilk gelen değil, en kritik hasta her zaman tepeden alınır.',
          en: 'A Binary Search Tree is the High-Low guessing game—each comparison cuts remaining options in half. A Heap is hospital triage: the most urgent patient always sits at the root.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Dengeli Arama Ağaçları ve Dizi Tabanlı Heap (Self-Balancing BST & Array Heap):** AVL ve Red-Black gibi dengeli BST’ler ekleme/silme sonrasında düğüm döndürmeleri (Rotation) uygulayarak ağaç yüksekliğini `O(log n)` sınırında tutar. **Binary Heap** ise tam ikili ağacı hiç işaretçi kullanmadan bitişik bir dizi içine paketler (`parent = (i - 1) / 2`, `children = 2i + 1, 2i + 2`); böylece en tepeyi okuma `O(1)`, kökü alıp yeniden düzenleme (Heapify) `O(log n)` sürer.\n\n**Disk Sayfalarına Uyumlu B+Tree ve Önek Ağaçları (B+Tree Fanout & Tries):** SSD ve diskler veriyi 4–16 KB’lık sayfalar (Page) halinde okuduğu için 2-dallı bir BST diskte onlarca rastgele I/O gerektirirdi. **B+Tree** her iç düğüme yüzlerce anahtar sığdırarak dallanma faktörünü (Fanout) büyütür, 100 milyon satırı 3–4 seviyeye indirir ve yaprak düğümleri birbirine bağlayarak `BETWEEN` / `ORDER BY` taramalarını hızlandırır. Metin önekleri içinse karakter bazlı **Trie** yapısı kullanılır.\n\n**Dengesiz Çöküş ve Üretim Kullanımları (Skewed Degeneration & Engine Choices):** Dengelenmeyen düz bir BST’ye sıralı anahtar eklendiğinde tek yönlü bağlı listeye (`O(n)`) çöker. Bu yüzden RAM içi sıralı haritalarda Red-Black Tree (Linux CFS zamanlayıcısı, `std::map`), kalıcı disk indekslerinde B+Tree (PostgreSQL, InnoDB) ve öncelik kuyruklarıyla Top-K akışlarında Binary Heap standarttır.',
        en: '**Self-Balancing BSTs & Pointer-Free Array Heaps:** Balanced BSTs (AVL, Red-Black Trees) perform rotations after insertions or deletions to lock height at `O(log n)`. A **Binary Heap** embeds a complete binary tree inside a flat array (`parent = (i - 1) / 2`, `children = 2i + 1, 2i + 2`) with zero pointer overhead, delivering `O(1)` root peek and `O(log n)` heapify updates.\n\n**High-Fanout B+Trees & Prefix Tries:** Because SSDs fetch 4–16 KB pages per I/O, a binary tree on disk would trigger dozens of random reads. **B+Trees** pack hundreds of keys per node (high fanout) to index 100 million rows in just 3–4 levels, while linking leaves sequentially for fast `BETWEEN` and `ORDER BY` scans. String-prefix lookups instead use character-branched **Tries**.\n\n**Unbalanced Degeneration & Production Selection:** Feeding sorted keys into an unbalanced BST collapses it into an `O(n)` linked list. Production engines therefore standardize on Red-Black Trees for in-memory ordered maps (Linux CFS scheduler, `std::map`), B+Trees for disk storage (PostgreSQL, InnoDB), and Binary Heaps for priority queues and top-K streaming.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sıralı veri saklamak ve aralık sorguları (`>=`, `BETWEEN`) çalıştırmak için Dengeli Ağaç / B+Tree; her adımda sadece en büyük/en küçük öncelikli öğeyi çekmek için Heap (Priority Queue) kullan.',
          en: 'Use Balanced Trees / B+Trees for sorted storage and range queries (`BETWEEN`, `ORDER BY`), and Heaps (Priority Queues) when you repeatedly extract the min/max priority item.',
        },
        avoidWhen: {
          tr: 'Sıralama veya aralık sorgusu hiç gerekmiyor, yalnızca tekil anahtarla birebir eşleşme arıyorsan `O(log n)` ağaç yerine `O(1)` Hash Tablosu kullan; tüm listeyi tek seferde sıralayacaksan Heap yerine `O(n log n)` QuickSort/Timsort daha hızlıdır.',
          en: 'Avoid trees when you only need exact single-key lookups (Hash Maps are O(1) vs O(log n)); avoid heaps if you simply need a one-shot full sort.',
        },
      },
      complexityOrMetrics: {
        tr: 'Dengeli Ağaç Arama/Ekleme: O(log n) | Heap En Tepeyi Okuma: O(1), Çıkarma: O(log n)',
        en: 'Balanced Tree Search/Insert: O(log n) | Heap Peek: O(1), Pop: O(log n)',
      },
      tradeoffs: {
        tr: 'Dengelenmemiş düz bir BST’ye sıralı veri eklersen tek bacaklı bir Linked List’e dönüşür ve O(n) hızına çöker!',
        en: 'Inserting sorted keys into an unbalanced BST degenerates into a linked list with O(n) lookup.',
      },
      pitfall: {
        tr: 'Veritabanı indeksinde neden Hash yerine B+Tree seçildiğini bilmemek: B+Tree `WHERE age BETWEEN 20 AND 30` gibi aralık sorgularını desteklerken Hash desteklemez.',
        en: 'Forgetting why databases default to B+Trees over Hash indexes: Hash cannot answer range queries (`BETWEEN`, `ORDER BY`).',
      },
    },
    examples: [
      {
        name: 'PostgreSQL / MySQL InnoDB',
        category: 'Database Index',
        usage: {
          tr: 'Birincil indekslerini disk bloklarına tam oturan B+Tree yapısında saklar.',
          en: 'Stores primary indexes as page-aligned B+Trees on disk.',
        },
      },
      {
        name: 'Linux CFS Scheduler',
        category: 'Operating System',
        usage: {
          tr: 'En az CPU süresi almış işlemi hızlıca seçmek için Red-Black Tree kullanır.',
          en: 'Uses a Red-Black Tree to pick the process with the lowest virtual runtime.',
        },
      },
    ],
    prerequisites: ['arrays-linked-lists', 'graph-theory'],
    crossLinks: [
      {
        targetId: 'db-indexing',
        relation: { tr: 'B+Tree veritabanı indekslerinin omurgasıdır', en: 'B+Trees power modern database indexes' },
      },
      {
        targetId: 'cpu-scheduling',
        relation: { tr: 'OS zamanlayıcıları öncelik kuyruğu (Heap/RB-Tree) kullanır', en: 'Schedulers pick next tasks via Priority Queues / RB-Trees' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'n50', label: { tr: '50 (Kök)', en: '50 (Root)' } },
        { id: 'n25', label: { tr: '25 (<50)', en: '25 (<50)' } },
        { id: 'n75', label: { tr: '75 (>50)', en: '75 (>50)' } },
        { id: 'n60', label: { tr: '60 (<75)', en: '60 (<75)' } },
      ],
      edges: [
        { id: 't1', from: 'n50', to: 'n25', label: { tr: 'sol', en: 'left' } },
        { id: 't2', from: 'n50', to: 'n75', label: { tr: 'sağ', en: 'right' } },
        { id: 't3', from: 'n75', to: 'n60', label: { tr: 'sol', en: 'left' } },
      ],
      steps: [
        {
          label: { tr: '1. 60’ı Ara', en: '1. Search 60' },
          description: { tr: 'Kökten başlarız: 60 > 50 olduğu için sol dalın tamamını (25 ve altı) hiç bakmadan eleriz.', en: 'Start at 50: since 60 > 50, discard the entire left subtree immediately.' },
          activeNodeIds: ['n50'],
        },
        {
          label: { tr: '2. Sağa İn', en: '2. Go Right' },
          description: { tr: '75 düğümüne geldik: 60 < 75 olduğu için sola yöneliriz.', en: 'At 75: since 60 < 75, branch left.' },
          activeNodeIds: ['n75'],
          activeEdgeIds: ['t2'],
        },
        {
          label: { tr: '3. Bulundu!', en: '3. Found!' },
          description: { tr: 'Sadece 3 karşılaştırmada 60’a ulaştık.', en: 'Located 60 in just 3 comparisons.' },
          activeNodeIds: ['n60'],
          activeEdgeIds: ['t3'],
        },
      ],
    },
  },
  {
    id: 'search-sort',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Arama & Sıralama (Binary Search & Sorting)',
      en: 'Searching & Sorting (Binary Search)',
    },
    shortSummary: {
      tr: 'Sıralı veriyi her adımda ikiye bölerek milyarlarca kaydı ~30 adımda tarama gücü.',
      en: 'Halving sorted data on each step to search billions of items in ~30 comparisons.',
    },
    tags: ['binary search', 'linear search', 'quicksort', 'mergesort', 'ikili arama', 'sıralama'],
    intuition: {
      explanation: {
        tr: 'Bir listede aradığın kaydı bulmak için baştan sona tek tek kontrol etmek listenin uzunluğu kadar zaman alır; liste büyüdükçe bekleme de aynı oranda uzar. Oysa elindeki liste önceden düzenlenmişse, her seferinde tam ortadaki kayda bakarak kalan olasılıkların yarısını tek hamlede çöpe atabilirsin.\n\n**İkili Arama (Binary Search)** bu sürekli ikiye bölme fikrine dayanır: milyarlarca kişilik bir rehberde bile her soruda ihtimallerin yarısı elendiği için hedefe yalnızca birkaç on adımda ulaşılır. Tek şartı, arama yapılmadan önce verinin sıralanmış olmasıdır.\n\nBu yüzden **Sıralama (Sorting)** algoritmaları bilgisayar biliminde kilit bir hazırlık adımıdır: veriyi bir kez düzenli sıraya soktuğunda, sonrasında yapılacak milyonlarca aramayı ışık hızına çıkarırsın.',
        en: 'Finding an entry by checking an unsorted list from start to finish takes time proportional to the entire list. When the list is already arranged in order, however, checking the middle entry lets you throw away half of all remaining possibilities in a single step.\n\n**Binary Search** repeats that midpoint split until the target appears—even across billions of entries, discarding half each turn shrinks the search down to a few dozen checks. The single prerequisite is that the data must be sorted beforehand.\n\nThat prerequisite is why **Sorting** algorithms are foundational across computing: pay the organizational cost up front, and every lookup or boundary query afterward becomes dramatically faster.',
      },
      analogy: {
        title: { tr: 'Telefon Rehberi Açmak', en: 'Opening a Paper Dictionary' },
        story: {
          tr: 'Bir ismi ararken kitabı tam ortasından açarsın; aradığın harf sonraysa ilk yarıyı kapatıp kalanın ortasından açarsın. 4 milyar kayıtlık bir dünyada bile bu yöntem sadece 32 adım sürer.',
          en: 'You open a dictionary in the middle; if your word comes later, you discard the first half and split the rest. Even across 4 billion items, it takes at most 32 splits.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**İkili Arama Sınırları ve Taşma Güvenliği (Binary Search Bounds & Overflow Safety):** Binary Search, sıralı dizide `left` ve `right` sınırlarını daraltarak `O(log n)` zamanda ve `O(1)` ek bellekte çalışır. Tip güvenli dillerde `(left + right) / 2` toplamı tam sayı taşmasına (Integer Overflow) yol açabileceği için `left + Math.floor((right - left) / 2)` kullanılır; ayrıca `lower_bound` ve `upper_bound` varyantları aralık başlangıçlarını bulur.\n\n**Karşılaştırmalı Sıralama Algoritmaları (QuickSort, MergeSort & Timsort):** Genel karşılaştırmalı sıralamaların alt sınırı `O(n log n)`dir. **QuickSort** yerinde (In-Place) ve CPU önbellek dostudur ancak kötü pivot seçiminde `O(n²)`’ye düşebilir (üretimde Introsort ile korunur); **MergeSort** kesin `O(n log n)` ve **Kararlı (Stable)** sıralama verir ama `O(n)` ek tampon ister. Python, Java ve V8’in kullandığı **Timsort** ise verideki hazır sıralı alt dizileri (Runs) algılayıp birleştirir.\n\n**Disk Taşması ve Dinamik Veri Tercihi (External Sort & Mutating Datasets):** RAM’e sığmayan veritabanı `ORDER BY` sorguları ardışık disk I/O yapan **External MergeSort** ile çalışır; `git bisect` ve RocksDB SSTable segmentleri ise Binary Search kullanır. Veri sürekli eklenip siliniyorsa düz diziyi her seferinde sıralamak `O(n)` kaydırma üreteceğinden B+Tree veya Hash Map’e geçilir.',
        en: '**Binary Search Bounds & Overflow-Safe Midpoints:** Binary Search narrows `left` and `right` bounds in `O(log n)` time and `O(1)` extra space. To prevent signed integer overflow on large indices, engineers compute `left + Math.floor((right - left) / 2)`, and use `lower_bound`/`upper_bound` variants to locate insertion boundaries across duplicate keys.\n\n**Comparison Sorts: QuickSort, MergeSort & Timsort:** Comparison-based sorting has an `O(n log n)` lower bound. **QuickSort** runs in-place with strong cache locality yet risks `O(n²)` on adversarial pivots (mitigated by Introsort); **MergeSort** guarantees `O(n log n)` **stability** (preserving relative order of equal keys) at `O(n)` auxiliary RAM; **Timsort** (Python, Java, V8) detects pre-sorted runs in real data for fast stable merges.\n\n**External Disk Sorting & Write-Heavy Tradeoffs:** When `ORDER BY` or Spark shuffles exceed RAM, **External MergeSort** wins via sequential disk passes, while immutable LSM-Tree SSTables and `git bisect` rely on Binary Search. If records mutate continuously, maintaining a sorted flat array costs `O(n)` shifts per write—making B+Trees or Hash Maps the better choice.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Statik veya seyrek değişen sıralı dizilerde/dosya indekslerinde `O(log n)` arama ve sınır bulma (`lower_bound`, ilk hata tespiti / `git bisect`) için Binary Search; nesne listelerini kararlı sıralamak için Timsort/MergeSort kullan.',
          en: 'Use Binary Search on static or read-heavy sorted arrays/indexes (`lower_bound`, `git bisect`, SSTables), and `O(n log n)` sorting before repeated batch queries.',
        },
        avoidWhen: {
          tr: 'Veri her saniye sürekli eklenip siliniyorsa düz diziyi her seferinde yeniden sıralayıp Binary Search yapma (B+Tree veya Hash Map kullan); 20–50 elemandan küçük dizilerde ise basit Insertion Sort veya doğrusal tarama daha hızlıdır.',
          en: 'Avoid re-sorting a flat array on every write when data mutates constantly (use a B+Tree or Hash Map); on tiny arrays (<32 items), linear scan or Insertion Sort beats Binary Search overhead.',
        },
      },
      complexityOrMetrics: {
        tr: 'Binary Search: O(log n) | MergeSort / Timsort: O(n log n)',
        en: 'Binary Search: O(log n) | MergeSort / Timsort: O(n log n)',
      },
      tradeoffs: {
        tr: 'Veri sık değişiyor ve nadiren aranıyorsa sıralı tutma maliyeti O(n log n) boşa gider; çok sık aranıyorsa bir kez sıralayıp Binary Search yapmak muazzam hız kazandırır.',
        en: 'If data changes constantly and is rarely queried, sorting overhead isn’t worth it; for read-heavy datasets, sorting once unlocks logarithmic search.',
      },
      pitfall: {
        tr: 'Binary Search yazarken `mid = (left + right) / 2` formülü çok büyük dizilerde tam sayı taşmasına (Integer Overflow) yol açabilir; doğrusu `left + Math.floor((right - left) / 2)` olmalıdır.',
        en: 'Writing `mid = (left + right) / 2` risks integer overflow in typed languages; use `left + (right - left) / 2` and watch off-by-one bounds.',
      },
    },
    examples: [
      {
        name: 'Git Bisect',
        category: 'Developer Tools',
        usage: {
          tr: 'Hatalı commit’i bulmak için commit tarihçesi üzerinde Binary Search çalıştırır.',
          en: 'Runs Binary Search across commit history to isolate regressions.',
        },
      },
      {
        name: 'LSM-Tree SSTables (RocksDB)',
        category: 'Storage Engines',
        usage: {
          tr: 'Diskteki sıralı blok indekslerinde anahtarları Binary Search ile bulur.',
          en: 'Locates keys inside sorted immutable disk files using Binary Search.',
        },
      },
    ],
    prerequisites: ['big-o', 'arrays-linked-lists'],
    crossLinks: [
      {
        targetId: 'git-vcs',
        relation: { tr: '`git bisect` hata avında Binary Search kullanır', en: '`git bisect` uses Binary Search on commit logs' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'binary-search',
    },
  },
  {
    id: 'dynamic-programming',
    parentId: 'dsa',
    pillarId: 'dsa',
    depth: 2,
    title: {
      tr: 'Özyineleme & Dinamik Programlama (Recursion & DP)',
      en: 'Recursion & Dynamic Programming',
    },
    shortSummary: {
      tr: 'Büyük problemi kendisinin küçük kopyalarına bölüp, aynı alt soruyu bir daha hesaplamamak için cevabı not alma.',
      en: 'Breaking problems into self-similar subproblems and caching answers so nothing is solved twice.',
    },
    tags: ['recursion', 'özyineleme', 'dynamic programming', 'dp', 'memoization', 'fibonacci'],
    intuition: {
      explanation: {
        tr: 'Büyük bir problemi tek hamlede çözmek zor olduğunda onu kendisinin daha küçük bir kopyasına böleriz—tıpkı bir klasörün toplam boyutunu bulmak için önce içindeki alt klasörlerin boyutunu toplamak gibi. Bir işin daha küçük girdiyle kendini tekrar çağırdığı bu yaklaşıma **Özyineleme (Recursion)** denir.\n\nAncak dikkatli olunmazsa özyineleme aynı küçük parçayı milyonlarca kez baştan hesaplayabilir; bir soruyu çözüp cevabını unutmak, beş dakika sonra aynı hesabı sıfırdan tekrar yapmaya benzer. **Dinamik Programlama (DP)** buna sade bir kural ekler: "Bir alt soruyu bir kez çözdüysem sonucunu bir kenara not alayım; bir daha sorulursa yeniden hesaplamak yerine nottan okuyayım."\n\nBu basit hatırlama alışkanlığı, bilgisayarın yıllarca uğraşıp bitiremeyeceği hesapları saniyenin küçük bir kesrine indirir ve dosya farkı çıkarmadan rota planlamaya kadar pek çok günlük aracı mümkün kılar.',
        en: 'When a big problem feels overwhelming all at once, you can split it into smaller copies of itself—like finding a folder’s total size by summing the sizes of its subfolders. When a procedure solves a problem by calling itself on smaller pieces, that is **Recursion**.\n\nLeft unchecked, however, naive recursion often solves the exact same small subproblem millions of times over, like re-doing the same arithmetic from scratch every few minutes. **Dynamic Programming (DP)** adds one simple habit: once you compute an answer for a subproblem, jot it down in a notebook and read it back whenever needed again.\n\nThat single "remember what you already solved" idea collapses impossibly slow branching work into split-second lookups, powering file diff tools, spellcheckers, and optimal routing.',
      },
      analogy: {
        title: { tr: 'Kağıda Not Almak', en: 'Writing `1+1+1+1+1` on Paper' },
        story: {
          tr: 'Birine "1+1+1+1+1 kaç eder?" diye sorup "5" cevabını aldıktan sonra yanına `+1` eklersen, baştan saymazsın—az önceki "5"i hatırlayıp `5+1 = 6` dersin. DP tam olarak budur!',
          en: 'If you compute `1+1+1+1+1 = 5` and someone adds `+1` at the end, you don’t recount from zero—you remember `5` and say `6`. That is Dynamic Programming.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**DP Uygulanabilirlik Koşulları (Optimal Substructure & Overlapping Subproblems):** Dinamik Programlama yalnızca iki özelliğin birlikte bulunduğu problemlerde avantaj sağlar: küresel en iyi çözümün alt problemlerin en iyi çözümlerinden kurulabilmesi (**Optimal Substructure**) ve özyineleme ağacının aynı durumları tekrar ziyaret etmesi (**Overlapping Subproblems**). Alt problemler örtüşmüyorsa (ör. MergeSort) DP tablosu gereksizdir.\n\n**Top-Down Memoization vs. Bottom-Up Tabulation:** **Memoization** doğal özyineleme yapısını koruyup bir `memo` haritası/dizisiyle yalnızca ulaşılan durumları tembel biçimde önbellekler; ancak derin girdilerde Call Stack taşması (**Stack Overflow**) riski taşır. **Tabulation** ise en küçük temel durumlardan (`dp[0]`, `dp[1]`, yani Base Case) başlayıp `for` döngüsüyle tabloyu sırayla doldurur; çoğu problemde yalnızca son 1–2 satır tutularak (**Rolling Array**) bellek `O(n)`’den `O(1)`’e indirilir.\n\n**Üstel Çöküşten Polinom Hıza (Exponential Collapse & Production Engines):** Durumları önbelleklemek, naif özyinelemeli Fibonacci gibi `O(2ⁿ)` patlamaları `O(n)` zamana düşürür. Üretimde `git diff`’in Myers algoritması, Levenshtein düzenleme mesafesi, Viterbi gizli Markov çözümü ve bulut kaynak paketleme motorları DP durum-geçiş (State Transition) tabloları üzerinde çalışır.',
        en: '**Optimal Substructure & Overlapping Subproblems:** Dynamic Programming applies when two mathematical conditions hold: an optimal global solution composes from optimal subproblem solutions (**Optimal Substructure**), and the recursion tree revisits identical states repeatedly (**Overlapping Subproblems**). When subproblems never overlap (as in MergeSort), plain Divide & Conquer needs no memo table.\n\n**Top-Down Memoization vs. Bottom-Up Tabulation:** **Memoization** keeps recursive structure and lazily caches visited states, though deep chains risk **Stack Overflow** and missing base cases break termination. **Tabulation** seeds base cases (`dp[0]`, `dp[1]`) and fills a table iteratively via loops, enabling **Rolling Array** space compression (e.g., shrinking `O(n)` or `O(n²)` down to `O(1)` or `O(n)`) with zero stack-limit risk.\n\n**Collapsing Exponential Work in Production:** Caching overlapping states turns exponential `O(2ⁿ)` trees into linear or polynomial `O(n)` / `O(n·m)` passes. Production engines rely on DP state transitions for Myers `git diff`, Levenshtein spellchecking, Viterbi sequence decoding, and constrained bin-packing.',
      },
      whenToUse: {
        useWhen: {
          tr: 'En kısa yol, en yüksek değer veya kaç farklı yol olduğu gibi karar problemlerinde aynı alt durumlar tekrar tekrar hesaplanıyorsa (Knapsack, Edit Distance, yol sayımı) DP kullan.',
          en: 'Use DP for optimization or counting problems where subproblems overlap and optimal sub-answers combine into the global optimum (Knapsack, Edit Distance, sequence alignment).',
        },
        avoidWhen: {
          tr: 'Alt problemler birbiriyle hiç örtüşmüyorsa (ör. MergeSort’ta her yarı bağımsızdır) DP tablosu boşuna bellek harcar; ayrıca yerel en iyi seçim her zaman global en iyiyi veriyorsa daha basit olan Greedy (Açgözlü) yaklaşımı seç.',
          en: 'Avoid DP when subproblems never overlap (plain Divide & Conquer like MergeSort needs no memo table) or when a simpler Greedy choice is provably optimal.',
        },
      },
      complexityOrMetrics: {
        tr: 'Naif Özyinelemeli Fibonacci: O(2ⁿ) -> DP Memoization: O(n)',
        en: 'Naive Recursive Fibonacci: O(2ⁿ) -> DP Memoized: O(n)',
      },
      tradeoffs: {
        tr: 'Top-Down yazması doğaldır ama çok derin girdilerde Call Stack taşabilir. Bottom-Up biraz daha kurgulama ister ama Stack Overflow riskini sıfırlar ve çoğu zaman belleği O(1)’e sıkıştırabilir.',
        en: 'Top-Down feels intuitive but risks Stack Overflow on deep inputs. Bottom-Up avoids call-stack limits and often optimizes space down to O(1).',
      },
      pitfall: {
        tr: 'Özyinelemeli bir fonksiyonda durma koşulunu (Base Case) unutmak veya problemi gerçekten küçültmemek anında Stack Overflow hatası verir.',
        en: 'Missing or unreachable base cases in recursion immediately crash with Stack Overflow.',
      },
    },
    examples: [
      {
        name: 'Git Diff / Myers Algorithm',
        category: 'Developer Tools',
        usage: {
          tr: 'İki dosya arasındaki en kısa satır farkını (Edit Distance / LCS) Dinamik Programlama ile bulur.',
          en: 'Finds minimal line changes between file versions using DP-based Edit Distance / LCS.',
        },
      },
      {
        name: 'Viterbi / Speech Recognition',
        category: 'AI / NLP',
        usage: {
          tr: 'Ses ve metin dizilerinde en olası kelime yolunu DP tablosuyla çözer.',
          en: 'Finds the most probable sequence of states/words via dynamic programming.',
        },
      },
    ],
    prerequisites: ['big-o', 'stack-queue'],
    crossLinks: [
      {
        targetId: 'memory-management',
        relation: { tr: 'Her özyineleme çağrısı Stack belleğinde yeni çerçeve açar', en: 'Each recursive call allocates a new Stack frame' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'f4', label: { tr: 'fib(4)', en: 'fib(4)' } },
        { id: 'f3', label: { tr: 'fib(3)', en: 'fib(3)' } },
        { id: 'f2', label: { tr: 'fib(2) [CACHE]', en: 'fib(2) [CACHED]' } },
        { id: 'res', label: { tr: 'Sonuç: 3', en: 'Result: 3' } },
      ],
      edges: [
        { id: 'd1', from: 'f4', to: 'f3' },
        { id: 'd2', from: 'f3', to: 'f2', label: { tr: 'hesapla & kaydet', en: 'compute & save' } },
        { id: 'd3', from: 'f4', to: 'f2', label: { tr: 'tekrar okuma O(1)', en: 'cache hit O(1)' } },
        { id: 'd4', from: 'f3', to: 'res' },
      ],
      steps: [
        {
          label: { tr: '1. Böl', en: '1. Split' },
          description: { tr: '`fib(4)` hesaplamak için `fib(3)` ve `fib(2)` gerekir.', en: '`fib(4)` needs `fib(3)` and `fib(2)`.' },
          activeNodeIds: ['f4'],
        },
        {
          label: { tr: '2. Kaydet (Memoize)', en: '2. Memoize' },
          description: { tr: '`fib(3)` inerken `fib(2)` hesaplanır ve tabloya not edilir.', en: 'While solving `fib(3)`, `fib(2)` is computed once and cached.' },
          activeNodeIds: ['f3', 'f2'],
          activeEdgeIds: ['d1', 'd2'],
        },
        {
          label: { tr: '3. Hazırdan Oku', en: '3. Reuse Cache' },
          description: { tr: '`fib(4)` sıra `fib(2)`’ye geldiğinde tekrar hesaplamaz, nottan O(1) okur!', en: 'When `fib(4)` asks for `fib(2)` again, it reads the cached answer in O(1)!' },
          activeNodeIds: ['f4', 'f2', 'res'],
          activeEdgeIds: ['d3', 'd4'],
        },
      ],
    },
  },
];

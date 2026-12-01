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
        tr: 'On binlerce kitaptan oluşan bir arşivi tek bir yığın halinde yere bırakırsan, aradığın tek bir sayfayı bulmak için her cildi tek tek açıp bakmak zorunda kalırsın. Buna karşılık kitapları düzenli raflara yerleştirip yanına bir indeks defteri koyduğunda, elinle koymuş gibi doğrudan doğru rafa yürürsün.\n\nBilgisayar yazılımlarında **Veri Yapısı (Data Structure)**, bilginin bellekte nasıl düzenleneceğini ve birbirine nasıl bağlanacağını belirleyen kalıptır; **Algoritma** ise o düzen içindeki bilgiyi aramak, sıralamak veya dönüştürmek için izlenen adım adım tariftir. İkisi birbirinden ayrı düşünülemez: elinde ne kadar akıllı bir tarif olursa olsun dağınık yığılmış bir veride ağır kalır, en özenli düzen bile yanlış adımlarla boşa harcanır.\n\nDoğru veri yerleşimi ile doğru adımları eşleştirmek, bir uygulamanın bin kullanıcıda donup kalmasıyla milyonlarca isteği akıcı biçimde karşılaması arasındaki ince çizgidir. Anlık arama kutuları, canlı harita rotaları, sosyal medya akışları ve kesintisiz kullanıcı arayüzleri bu temel uyumun üzerine kuruludur.',
        en: 'If you dump ten thousand books into one giant heap on the floor, finding a single chapter forces you to inspect book after book from scratch. When you instead shelve them in a deliberate layout with a matching catalog, you walk straight to the right spot in moments.\n\nIn software, a **Data Structure** defines how information is arranged and connected inside memory, while an **Algorithm** is the step-by-step recipe for searching, sorting, or transforming that information. The two are inseparable: even the cleverest recipe stalls when fighting a chaotic pile of data, and even a tidy layout wastes effort if paired with clumsy steps.\n\nChoosing the right pairing is often what separates a prototype that freezes at a thousand users from a production system that scales smoothly to millions. Instant search bars, live map routing, recommendation feeds, and responsive interfaces all depend on matching how data lives to how the program reads and updates it.',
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
        tr: 'Veri yapıları fiziksel ana bellek (RAM) üzerinde iki temel biçimde yaşar: ya tek bir bitişik bellek bloğu halinde yan yana dizilirler ya da her biri bir sonrakinin bellek adresini tutan işaretçiler (**pointer**, başka bir bellek hücresinin adresini saklayan referans) aracılığıyla dağınık düğümler olarak bağlanırlar. Modern işlemciler belleği tek tek bayt olarak değil, **önbellek satırı (Cache Line)** adı verilen 64 baytlık paketler halinde çektiği için bitişik bellek düzeni, teorik adım sayısı aynı görünse bile dağınık düğümlerden çoğu zaman katbekat hızlı işlenir.\n\nMühendislikte yapı seçimi, sistemin baskın erişim profiline göre yapılır. Saniyede milyonlarca tekil anahtar eşleşmesi gerekiyorsa **Hash Table** (anahtarı matematiksel bir özetle doğrudan dizi yuvasına yönlendiren tablo) ortalama `O(1)` sabit zamanda erişim sunar; buna karşılık sıralı gezinme ve aralık sorguları (`BETWEEN`, `ORDER BY`) baskınsa veriyi dallarda sıralı tutan **B+Tree** (disk ve bellek sayfalarına uyumlu çok dallı arama ağacı) logaritmik `O(log n)` maliyetle hem hızlı arama hem kesintisiz sıralı tarama sağlar.\n\nAlgoritmik büyüme hızı donanım gücüyle telafi edilemez; çünkü yüksek saat hızına sahip bir işlemci kötü bir `O(n²)` çözümü kurtaramaz. Yüz bin kayıtta iç içe iki döngü on milyar karşılaştırma yaparken, `O(n log n)` bir algoritma aynı işi yaklaşık 1,7 milyon adımda tamamlar. Bu nedenle pratik optimizasyonların büyük bölümü **alan-zaman takası (Space-Time Tradeoff)** üzerine kuruludur: hesaplama süresini dramatik biçimde düşürmek için önbellek veya indeks amaçlı fazladan bellek ayrılır.',
        en: 'Data structures live in physical **RAM** (main working memory) in two fundamental layouts: either packed side-by-side inside one contiguous block of bytes, or scattered across memory and linked by **pointers** (variables that store the memory address of another node). Because modern CPUs fetch memory in 64-byte chunks called **Cache Lines** rather than one byte at a time, contiguous layouts routinely outperform pointer-heavy structures even when both appear to perform the same number of abstract steps.\n\nEngineering design starts by profiling how the application reads and writes data. When a service needs millions of exact key lookups per second, a **Hash Table** (a structure that maps each key through a deterministic math formula into an array slot) delivers average `O(1)` constant-time reads; when ordered iteration or range scans (`BETWEEN`, `ORDER BY`) dominate, a balanced **B+Tree** (a wide, multi-branch sorted tree built to match disk and memory pages) gives `O(log n)` lookups without re-sorting on every read.\n\nFast silicon cannot rescue poor algorithmic scaling: across 100,000 records, nested `O(n²)` loops perform 10 billion comparisons while an `O(n log n)` approach finishes in roughly 1.7 million steps. Consequently, most real-world optimizations rely on a **Space-Time Tradeoff**—spending extra RAM on auxiliary indexes, lookup tables, or caches to slash CPU latency by orders of magnitude.',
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
        tr: '“Bu kod benim bilgisayarımda iki milisaniyede bitti” demek yanıltıcı bir güvencedir; çünkü yarın daha yavaş bir telefonda veya yüz kat daha kalabalık bir müşteri listesinde aynı kod dakikalarca donabilir. Bir algoritmanın verimliliğini bilgisayarın donanım hızından ve programlama dilinden bağımsız ölçen ortak bir ölçüye ihtiyacımız vardır.\n\n**Big-O Analizi**, kronometre tutmak yerine iş yükünün büyüme eğrisini sorar: “Elimizdeki veri on katına çıktığında yapacağımız iş kaç kat artar?” Veri büyüse bile tek adımda biten işler sabit kalır, her öğeye bir kez bakan işler veriyle doğru orantılı uzar; buna karşılık her öğeyi diğer tüm öğelerle kıyaslayan yaklaşımlar veri büyüdükçe dik bir uçurum gibi patlar.\n\nBu sezgi yazılımcıya güçlü bir erken uyarı radarı kazandırır. Elli kişilik test listesinde göze çarpmayan masum bir döngü, canlı sistemde yüz binlerce kullanıcı biriktiğinde sunucuyu kilitleyebilir; Big-O sayesinde bu tehlikeyi daha tasarım masasında görüp önleyebilirsin. Gerçek dünyadaki veritabanı indekslerinden arama motorlarına kadar tüm ölçeklenebilir yazılımlar bu büyüme bilincine göre şekillenir.',
        en: 'Saying “this code finished in two milliseconds on my laptop” gives false comfort—tomorrow it may run on an older phone or face a hundred times more customers and grind to a halt. Engineers need a hardware-independent ruler to judge how an algorithm behaves as input volume scales up.\n\n**Big-O Analysis** ignores raw clock speed and asks about growth shape: “If the input grows tenfold, how many times more work do we perform?” Some tasks take the exact same effort regardless of list size, others grow smoothly in lockstep with the list, and approaches that compare every item against every other item explode steeply as volume rises.\n\nWithout this lens, teams repeatedly ship code that feels effortless on fifty test entries yet silently freezes production servers once real traffic arrives. Big-O gives developers an early-warning radar right at the whiteboard, shaping everything from search engines and database query planners to responsive mobile feeds.',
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
        tr: 'Big-O notasyonu, girdi boyutu `n` sonsuza yaklaşırken bir algoritmanın çalışma süresinin veya bellek tüketiminin **asimptotik üst sınırını** (büyük ölçeklerde büyümeyi belirleyen en baskın eğriyi) ifade eder. Örneğin toplam adım sayısı `3n + 20` ise sabit çarpan olan `3` ve küçük `20` terimi atılarak yalnızca `O(n)` bırakılır; çünkü `n` milyonlara ulaştığında toplam maliyeti belirleyen tek şey `n` ile orantılı büyüme hızıdır.\n\nEn kötü durum (**Worst-Case**, girdinin algoritmayı en çok zorladığı senaryo) analizinde başlıca karmaşıklık sınıfları net bir hiyerarşi oluşturur: doğrudan dizi hücresine erişim `O(1)` sabit sürede biter; her adımda sıralı arama uzayını yarılayan **İkili Arama (Binary Search)** bir milyon öğeyi yaklaşık 20 adımda (`O(log n)`) tarar; tek geçişli taramalar `O(n)`, verimli karşılaştırmalı sıralamalar `O(n log n)` ve iç içe bağımlı döngüler `O(n²)` üretir. Aynı anda **Space Complexity** (algoritmanın ek olarak ayırdığı geçici RAM miktarı) de ölçülür; örneğin bir `Set` (benzersiz değerleri hızlı sorgulayan küme yapısı) ayırmak `O(n)` ek bellek karşılığında `O(n²)` tekrar kontrolünü `O(n)`’e indirir.\n\nAsimptotik analiz sabit çarpanları görmezden gelse de küçük ve orta ölçekli girdilerde donanım gerçekliği belirleyicidir. Örneğin `n = 1.000` düzeyinde işlemcinin **L1/L2 önbelleğine** (RAM’den onlarca kat hızlı küçük çip içi bellek) tam sığan ardışık bir `O(n)` dizi taraması, bellekte dağınık işaretçi kovalayan bir `O(log n)` ağaç aramasından daha hızlı çalışabilir; ancak `n` milyonlara tırmandığında asimptotik eğri her donanım avantajını geride bırakır.',
        en: 'Big-O notation formalizes the **asymptotic upper bound** of runtime or memory as input size `n` grows toward infinity—meaning the dominant curve that governs cost at large scale. In an operation count such as `3n + 20`, leading constant multipliers and lower-order terms are dropped to leave `O(n)`, because once `n` reaches millions only the fastest-growing term controls the trajectory.\n\nUnder **Worst-Case** analysis (the input arrangement that stresses the algorithm hardest), core complexity classes form a clear ladder: direct array slot access runs in constant `O(1)` time; **Binary Search** halves a sorted search space per step to inspect one million items in ~20 checks (`O(log n)`); single-pass scans run in `O(n)`; efficient comparison sorts take `O(n log n)`; and dependent nested loops hit `O(n²)`. **Space Complexity** simultaneously tracks auxiliary RAM allocated—such as spending `O(n)` memory on a `Set` (a hash-backed collection of unique keys) to collapse an `O(n²)` duplicate scan into `O(n)`.\n\nAlthough asymptotic bounds discard constant factors, hardware reality still matters on modest inputs. At `n = 1,000`, a contiguous `O(n)` array loop that saturates the CPU’s **hardware prefetcher** (circuitry that guesses and preloads neighboring bytes into fast L1/L2 cache) can beat a pointer-chasing `O(log n)` tree lookup; once `n` scales to millions, however, the asymptotic curve overwhelms every constant factor.',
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
        tr: 'Program içinde binlerce öğeyi sırayla saklaman gerektiğinde önünde iki temel yerleşim yolu vardır: tüm öğeleri yan yana bitişik odalara dizmek ya da her öğeyi boş bulduğun bir yere koyup yanına bir sonrakinin adresini gösteren bir ok eklemek. Bu iki yerleşim biçimi, erişim hızı ile ekleme esnekliği arasındaki en eski dengeyi temsil eder.\n\n**Dizi (Array)**, numaralı sinema koltukları gibidir: ellinci koltuğa tek hamlede gidersin, ama en öne yeni birini sıkıştırmak istersen arkasındaki herkesi birer koltuk kaydırman gerekir. **Bağlı Liste (Linked List)** ise her durağın yalnızca bir sonraki durağın yerini bildiği bir zincirdir: iki halka arasına yeni bir parça eklemek için sadece bağlantıları değiştirirsin, fakat ellinci halkaya ulaşmak için ilk kırk dokuzunu baştan sona tek tek gezmek zorundasın.\n\nYanlış yapıyı seçmek günlük yazılımlarda büyük yavaşlamalar doğurur: örneğin dev bir dizinin sürekli en başına öğe eklemek her adımda bütün listeyi kaydırarak uygulamayı kilitler. Öte yandan modern işlemciler yan yana duran veriyi tek seferde topluca okumayı sevdiği için, çoğu gerçek uygulamada bitişik diziler beklenenden çok daha hızlı çalışır; e-ticaret sepetlerinden tarayıcı sekme geçmişlerine kadar pek çok liste bu iki yapının doğru seçimiyle akıcı kalır.',
        en: 'When a program needs to keep thousands of items in order, it chooses between two fundamental layouts: pack items side-by-side in adjacent slots, or place each item wherever space is free and attach an arrow pointing to the next one. That choice captures software’s classic tension between instant random lookup and effortless mid-list rearrangement.\n\nAn **Array** acts like numbered theater seats: walking straight to seat fifty is immediate, yet squeezing a newcomer into the front row forces everyone behind them to shift down. A **Linked List** acts like a chain of clues where each item points to the next: splicing a new link between two known spots only updates two connections, yet reaching the fiftieth link means walking through the first forty-nine from the start.\n\nPicking the wrong layout breaks real apps quickly—repeatedly prepending to a giant array shifts every element over and over until the interface stalls. Conversely, because computer hardware reads neighboring locations together in bulk, contiguous arrays run dramatically faster than pointer chains in everyday lists, playlists, and rendering buffers.',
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
        tr: 'Bir dizi RAM üzerinde tek bir bitişik bellek bloğu kapladığından `i.` elemanın fiziksel adresi `taban_adres + i × eleman_boyutu` hesabıyla doğrudan `O(1)` sürede bulunur. Sabit boyutlu ham dizilerin ötesinde, C++ `std::vector`, Java `ArrayList` ve JavaScript `Array` gibi **dinamik diziler** ayrılan kapasite dolduğunda genellikle 1.5×–2× büyüklüğünde yeni bir blok ayırıp eski öğeleri oraya kopyalar; böylece nadir kopyalamalar uzun vadeye yayılarak sona ekleme **amortize `O(1)`** (uzun vadeli ortalama sabit maliyet) hızında kalır.\n\nBağlı listelerde ise her düğüm asıl verinin yanında 8 baytlık adres işaretçileri (`next`, çift yönlüyse ayrıca `prev`) taşır ve **heap** (dinamik olarak tahsis edilen dağınık bellek havuzu) üzerinde farklı bölgelere dağılır. Bir diziyi sırayla okurken işlemci 64 baytlık tek bir **Cache Line** (önbellek satırı) çekişinde birden fazla öğeyi ~1 ns hızındaki L1 önbelleğe alır ve donanım **Prefetcher** birimi sıradaki blokları önceden yükler; buna karşılık bağlı listede her düğüm atlaması rastgele bir adrese sıçrayarak ~80 ns süren **Cache Miss** (önbellekte bulamayıp yavaş ana belleğe gitme) cezası doğurabilir.\n\nTeoride elinizde düğüm referansı varken ortaya ekleme bağlı listede `O(1)`, dizide `O(n)` görünse de birkaç bin öğeye kadar bitişik baytları `memmove` (donanım hızlandırmalı blok kopyalama) ile kaydırmak işaretçi kovalamaktan daha hızlıdır. Bu yüzden genel amaçlı koleksiyonlarda dinamik dizi varsayılandır; **Çift Yönlü Bağlı Liste** ise özellikle bir `Hash Map` ile birleştirilen **LRU Cache** (en az kullanılan öğeyi atan önbellek) gibi düğüm referansı elinizdeyken `O(1)` sürede yer değiştirme gereken yapılarda parlar.',
        en: 'Because an array occupies one contiguous block of RAM, the physical address of element `i` resolves directly via `base_address + i × element_size` in `O(1)` time. Beyond fixed-size arrays, **dynamic arrays** such as C++ `std::vector`, Java `ArrayList`, and JavaScript `Array` allocate a 1.5×–2× larger block whenever capacity fills and copy existing items over, spreading rare resizes out so appends stay **amortized `O(1)`** (constant average cost over time).\n\nBy contrast, each linked-list node carries 8-byte address pointers (`next`, plus `prev` when doubly linked) alongside its payload and sits scattered across the **heap** (the dynamic memory pool for variable-lived allocations). Scanning an array pulls several neighboring items per 64-byte **Cache Line** into ~1 ns L1 cache and engages the CPU’s **hardware prefetcher**, whereas walking a linked list chases pointers across memory and risks ~80 ns **Cache Misses** (stalls waiting on main DRAM) at every hop.\n\nEven though splicing at a known node handle is theoretically `O(1)` vs `O(n)` array shifting, moving contiguous bytes via `memmove` (bulk block-copy instructions) outperforms pointer chasing for thousands of elements. Dynamic arrays are therefore the default general-purpose container, while Doubly Linked Lists shine when paired with a `Hash Map` inside an **LRU Cache** (evicting least-recently-used items) where direct node handles require `O(1)` promotion.',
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
        tr: 'Bazı işlerde veriyi saklamak kadar onu hangi uçtan alıp çıkaracağımız da katı bir kurala bağlı olmalıdır. Tarayıcıda geri tuşuna bastığında veya metin editöründe “Geri Al” dediğinde en son yaptığın adıma dönmek istersin; buna karşılık bir yazıcıya sırayla gönderilen belgelerde ilk gönderilen belgenin önce basılması gerekir.\n\n**Stack (Yığın)** üst üste konulan tabaklar gibidir: en son koyduğun tabak en üstte durur ve ilk olarak o alınır (**LIFO** — Son Giren İlk Çıkar). **Queue (Kuyruk)** ise bir bilet gişesi sırasıdır: sıraya ilk giren kişi işlemini ilk tamamlar ve önden çıkar (**FIFO** — İlk Giren İlk Çıkar). Her iki yapıda da ortadan rastgele eleman çekilmesine izin verilmez.\n\nBu kısıtlama bir eksiklik değil, aksine güvenilir bir düzen garantisidir; aksi halde geri alma geçmişin karışır ya da erken gelen müşteriler sonsuza dek beklerdi. İç içe açılan fonksiyon çağrılarının sırasını koruyup geri dönmesini Stack, restoran siparişlerinden e-posta gönderim kuyruklarına kadar bekleyen taleplerin adil biçimde işlenmesini ise Queue sağlar.',
        en: 'In many workflows, storing items matters less than strictly enforcing which end items enter and leave. Clicking Back in a browser or pressing Undo in an editor should return to your most recent action, whereas documents sent to an office printer must come out in the order they arrived.\n\nA **Stack** works like a pile of dinner plates: the last plate placed on top is always the first one picked up (**LIFO** — Last-In, First-Out). A **Queue** works like a checkout line: whoever steps in first gets served first and exits from the front (**FIFO** — First-In, First-Out). Neither structure lets callers reach arbitrarily into the middle.\n\nThose strict rules are a strength, not a limitation: without them, undo history would scramble or early requests could starve behind newer ones. Stacks let programs unwind nested tasks back to where they started, while Queues keep background jobs, print spools, and support tickets moving fairly in order.',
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
        tr: 'Hem Stack (`push`/`pop`/`peek`) hem Queue (`enqueue`/`dequeue`) uç işlemlerini `O(1)` sabit zamanda yapar. Stack, bitişik bir dizi ve tek bir tepe indeksiyle kolayca kurulur; buna karşılık Queue’yu düz bir dizide `shift()` ile kurmak baştan öğe çıktığında kalan tüm öğeleri bir adım sola kaydıracağı için `O(n)` cezası üretir. Gerçek kuyruklar bunu önlemek için baş ve kuyruk imleçlerini kapasite moduna göre dairesel saran **Ring Buffer (Circular Array)** veya baş-kuyruk işaretçili Bağlı Liste kullanır; iki uçtan da ekleme-çıkarma yapabilen **Deque** (Double-Ended Queue) ise her iki yapının esnekliğini birleştirir.\n\nİşletim sistemi her çalışma iş parçacığına (thread) donanım destekli bir **Call Stack (Çağrı Yığını)** ayırır. Bir fonksiyon başka bir fonksiyonu çağırdığında yerel değişkenler, parametreler ve dönüş adresi yeni bir **Stack Frame** (yığın çerçevesi) olarak tepeye itilir; fonksiyon bittiğinde çerçeve temizlenip çağıran noktaya dönülür (bu yüzden sonsuz özyineleme `Stack Overflow` hatası verir). Asenkron çalışma zamanları (örneğin JavaScript **Event Loop** — tek iş parçacıklı olay döngüsü) ve arka plan işçi havuzları ise ani istek dalgalarını tamponlayıp sırayla işlemek için FIFO görev kuyrukları yürütür.\n\nÜretim sistemlerinde tüketim hızı üretim hızının gerisinde kaldığında sınırsız büyüyen bir kuyruk tüm RAM’i tüketip **OOM (Out-of-Memory)** bellek tükenmesi çöküşüne yol açar. Sağlam kuyruklar sabit kapasite sınırı uygular ve dolduğunda üreticiyi yavaşlatan, eski işi düşüren veya HTTP `429 Too Many Requests` ile reddeden **Backpressure (Geri Basınç)** mekanizmasını devreye alır.',
        en: 'Both Stack (`push`/`pop`/`peek`) and Queue (`enqueue`/`dequeue`) perform boundary operations in `O(1)` time. Stacks map trivially onto a contiguous array using a single top cursor, whereas implementing a Queue with `array.shift()` shifts every remaining element left on each removal (`O(n)`). Production queues avoid this penalty by wrapping head and tail indices modulo buffer size inside a **Circular Ring Buffer**, linking nodes with dedicated head/tail pointers, or using a **Deque** (Double-Ended Queue) when both ends need `O(1)` updates.\n\nEvery operating-system thread maintains a hardware-assisted **Call Stack**. Whenever a function invokes another function, its local variables, arguments, and return address are pushed as a **Stack Frame** (an isolated activation record) and popped cleanly on return—which is why runaway recursion crashes with `Stack Overflow`. Meanwhile, async runtimes—such as the JavaScript **Event Loop** (the scheduler dispatching callbacks on a single main thread)—and worker pools buffer bursty arrivals inside FIFO task queues so consumers drain work steadily.\n\nIn production services, an unbounded queue whose producers outpace consumers silently eats all available RAM until the process crashes with **OOM (Out-of-Memory)**. Resilient systems enforce bounded queue capacities and apply **Backpressure**—blocking or slowing producers, shedding stale items, or rejecting callers with HTTP `429 Too Many Requests`.',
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
        tr: 'Kalın bir sözlükte bir kelimeyi ararken ilk sayfadan başlayıp tek tek okumazsın; doğrudan ilgili harfin bölümünü açarsın. Yazılımda da milyonlarca kullanıcı arasından birini e-postasıyla veya kullanıcı adıyla bulmak istediğinde tüm listeyi baştan sona taramak yerine doğrudan kaydın durduğu rafa atlamak istersin.\n\n**Hash Tablosu (Hash Table / Map)** bu tek adımlı sıçramayı iki aşamayla sağlar: verdiğin anahtar önce onu belirli bir raf numarasına dönüştüren deterministik bir formülden geçer, ardından değer doğrudan o numaralı kutuya konur. Aynı anahtar tekrar sorulduğunda aynı formül yine aynı raf numarasını ürettiği için arama listenin büyüklüğünden bağımsız biçimde tek hamlede biter.\n\nİki farklı anahtarın şans eseri aynı rafa denk gelmesi durumunda ise kutunun içinde küçük bir ek liste tutularak ya da yandaki ilk boş rafa geçilerek karışıklık önlenir. Bu hız ve öngörülebilirlik sayesinde Python’dan JavaScript’e kadar neredeyse tüm modern programlama dillerinin sözlük ve harita yapıları, ayrıca önbellek sistemleri bu temele dayanır.',
        en: 'When looking up a word in a thick dictionary, you never read from page one—you flip straight to the matching section. Similarly, when software searches millions of accounts by email or username, scanning from top to bottom is far too slow; you want to jump straight to the right drawer.\n\nA **Hash Table (Hash Map)** enables that instant jump in two steps: a deterministic translator converts any key into a specific slot number, and the value is placed directly inside that slot. The next time you ask for the same key, the translator produces the exact same slot number and fetches your data in one hop, regardless of whether the table holds a hundred entries or ten million.\n\nWhenever two distinct keys happen to land on the same slot, the table resolves the tie cleanly by keeping a tiny group there or stepping into the next open slot—making hash maps the default fast lookup tool behind dictionaries, session stores, and caches across modern software.',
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
        tr: 'Hash Tablosu, verilen anahtarı `hash(key) % capacity` hesabıyla altta yatan dizinin bir kovasına (**Bucket**, tablonun tek bir raf yuvası) yönlendirerek arama, ekleme ve silmeyi ortalama `O(1)` zamanda yürütür. Üretimde kullanılan `SipHash`, `MurmurHash` veya `Wyhash` gibi kriptografik olmayan hash fonksiyonları, birbirine çok benzeyen anahtarların aynı kovaya yığılmasını önlemek için **çığ etkisine (Avalanche Effect)** sahiptir: girdide tek bir bit değiştiğinde bile çıktı bitlerinin yarısı değişerek veriyi tablo geneline dengeli dağıtır.\n\nİki farklı anahtar aynı kovaya düştüğünde (**Collision / Çakışma**) iki ana çözüm stratejisi uygulanır. **Separate Chaining** her kovada bağlı liste tutar (Java `HashMap` tek kovadaki düğüm sayısı 8’i aşınca en kötü durumu iyileştirmek için burayı otomatik olarak bir `Red-Black Tree`’ye çevirir); **Open Addressing** ise (Python `dict`, Rust `hashbrown`) hiç ek düğüm oluşturmadan tüm çiftleri düz bir dizide saklar ve çakışmada komşu boş yuvaları yoklar. Tablodaki **Load Factor** (doluluk oranı = öğe sayısı / kova sayısı) genellikle `0.75`’i geçtiğinde, dizi 2× büyütülür ve tüm öğeler yeni kapasiteye göre yeniden hash’lenir (**Rehashing**).\n\nKötü niyetli saldırganlar aynı kovaya düşen binlerce anahtar gönderirse arama `O(n)` hızına çökebileceği için (**Hash Flooding DoS**), modern çalışma zamanları her süreç başlatıldığında rastgele gizli bir tohum (**HashSeed**) ekleyerek çıktıların tahmin edilmesini engeller. Ayrıca hashing anahtarların doğal sırasını yok ettiği için `BETWEEN` veya sıralı gezinme gereken sorgularda Hash Tablosu yerine `B+Tree` tercih edilir; değişebilen (mutable) nesneleri anahtar yapıp sonradan değiştirmek de kaydı kendi tablosunda ulaşılmaz kılar.',
        en: 'A Hash Table routes each key into a slot (**Bucket**) of an underlying array via `hash(key) % capacity`, yielding `O(1)` average lookup, insertion, and deletion. Production non-cryptographic hashes such as `SipHash`, `MurmurHash`, and `Wyhash` exhibit a strong **Avalanche Effect**—flipping even a single input bit scrambles roughly half the output bits so near-identical keys scatter uniformly across buckets rather than piling up.\n\nWhen two keys land on the same bucket (**Collision**), two strategies dominate. **Separate Chaining** links colliding entries in a per-bucket chain (Java `HashMap` automatically upgrades chains past 8 nodes into a `Red-Black Tree` to bound worst-case lookups), whereas **Open Addressing** (Python `dict`, Rust `hashbrown`) keeps all entries inside one cache-friendly flat array and probes neighboring slots on collision. Once the **Load Factor** (`items / capacity`) crosses ~0.75, the table doubles capacity and re-indexes every key (**Rehashing**).\n\nBecause crafted colliding keys can degrade lookups to `O(n)` (**Hash Flooding DoS**, a denial-of-service slowdown), modern runtimes mix a per-process random **HashSeed** so attackers cannot predict bucket collisions. Finally, hashing destroys sort order—meaning range queries (`BETWEEN`, `ORDER BY`) require a `B+Tree`—and mutating an object after inserting it as a key strands the entry at an unreachable bucket.',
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
        tr: 'Bilgileri düz bir çizgi halinde sıraladığında yeni bir kayıt eklemek bütün listeyi kaydırmayı gerektirir, büyük bir listede aralık taramak da ağırlaşır. Veriyi dallanan bir ağaç biçiminde düzenlediğinde ise her kavşakta yanlış yönün tamamını tek bakışta eleyip çok daha az adımda hedefe ulaşırsın.\n\n**Arama Ağaçları**, solda küçük sağda büyük kuralıyla veriyi her zaman düzenli dallarda tutar; veritabanları ise disklerin çalışma biçimine uyum sağlamak için her düğümü yüzlerce anahtar taşıyan geniş dallı ağaçlara dönüştürür. **Heap (Yığın)** ise bambaşka bir amaca odaklanır: bütün öğeleri baştan sona sıralamakla uğraşmaz, yalnızca “şu an en yüksek veya en acil öğe hangisi?” sorusunun cevabını her zaman ağacın tepesinde hazır bekletir.\n\nEğer bir ağaç tek yöne doğru kontrolsüz uzarsa dengesini kaybedip sıradan bir zincir kadar yavaşlayabilir; bu yüzden gerçek sistemler dalları otomatik dengeler. Bu dallanan yapılar sayesinde veritabanları milyarlarca kayıt içinden belli bir tarih veya fiyat aralığını anında süzerken, işletim sistemleri sıradaki en kritik görevi beklemeden seçer.',
        en: 'Keeping records in a flat line makes updates and range searches slow, whereas organizing information into branching trees lets every decision skip entire sub-groups at once and reach targets in a handful of hops.\n\n**Search Trees** keep smaller values to the left and larger ones to the right so keys remain sorted; disk-based databases widen each branch to hold hundreds of keys per stop so storage reads stay minimal. A **Heap** solves a different problem: instead of sorting every item completely, it only guarantees that the single highest-priority (or smallest) item always sits right at the top.\n\nWithout deliberate balance, a naive tree can grow lopsided down one branch and slow right back down to a flat list—so real systems rebalance branches automatically. Together, balanced trees and heaps form the backbone of database range queries, autocomplete catalogs, and operating-system task schedulers across modern computing.',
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
        tr: 'AVL ve Red-Black gibi kendi kendini dengeleyen İkili Arama Ağaçları (**Balanced BST**), ekleme ve silme sonrasında düğümler arası bağlantıları yerel olarak döndürerek (**Rotation**) ağaç yüksekliğini `O(log n)` sınırında tutar; böylece bir milyon öğe bile en fazla yaklaşık 20 karşılaştırmada bulunur. **Binary Heap** ise her ebeveyn düğümün çocuklarından büyük (Max-Heap) veya küçük (Min-Heap) olduğu tam bir ikili ağacı hiç işaretçi kullanmadan bitişik bir dizi içine paketler (`parent = (i - 1) / 2`, `children = 2i + 1, 2i + 2`); böylece en tepeyi okuma `O(1)`, kökü çıkarıp aşağı veya yukarı kaydırarak düzeni onarma (**Heapify**) `O(log n)` sürer.\n\nSSD ve diskler veriyi 4–16 KB’lık **sayfalar (Page)** halinde okuduğu için 2-dallı bir BST diskte onlarca rastgele okuma gerektirirdi. Veritabanlarının kullandığı **B+Tree**, her iç düğüme yüzlerce anahtar sığdırarak dallanma faktörünü (**Fanout**, tek düğümden çıkan dal sayısı) büyütür, 100 milyon satırı yalnızca 3–4 seviyeye indirir ve tüm yaprak düğümleri birbirine bağlayarak `BETWEEN` ile `ORDER BY` aralık taramalarını hızlandırır. Metin önekleri (`startsWith`) ve otomatik tamamlama içinse kenarların karakter taşıdığı **Trie** yapısı tercih edilir.\n\nDengelenmeyen düz bir BST’ye sıralı anahtar eklendiğinde ağaç tek bacaklı bağlı listeye (`O(n)`) çöker. Bu nedenle RAM içi sıralı haritalarda **Red-Black Tree** (Linux CFS işlem zamanlayıcısı, C++ `std::map`), kalıcı disk indekslerinde **B+Tree** (PostgreSQL, MySQL InnoDB) ve öncelik kuyruklarıyla **Top-K** (en büyük/küçük `K` öğeyi bulma) akışlarında **Binary Heap** standart yapı taşlarıdır.',
        en: 'Self-balancing Binary Search Trees (**Balanced BSTs** such as AVL and Red-Black Trees) perform local pointer **Rotations** after insertions or deletions so tree height never drifts past `O(log n)`—locating any key among a million items in roughly 20 comparisons. A **Binary Heap** embeds a complete binary tree—where every parent beats its children in priority (Min-Heap or Max-Heap)—inside a pointer-free flat array (`parent = (i - 1) / 2`, `children = 2i + 1, 2i + 2`), delivering `O(1)` root peek and `O(log n)` **Heapify** (sift-up/sift-down) updates.\n\nBecause SSDs read storage in 4–16 KB **Pages** rather than single bytes, a two-branch binary tree on disk would trigger dozens of slow random reads. Database **B+Trees** pack hundreds of keys per internal node—achieving a wide **Fanout** (branches per node) that indexes 100 million rows in just 3–4 levels—while chaining leaf pages sequentially for rapid `BETWEEN` and `ORDER BY` range scans. String-prefix lookups (`startsWith`) and autocomplete instead rely on character-branched **Tries**.\n\nFeeding sorted keys into an unbalanced BST collapses it into a single `O(n)` chain. Production systems therefore standardize on **Red-Black Trees** for in-memory ordered maps (Linux CFS scheduler, C++ `std::map`), **B+Trees** for disk indexes (PostgreSQL, MySQL InnoDB), and **Binary Heaps** for priority queues, Dijkstra shortest paths, and streaming **Top-K** selection.',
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
        tr: 'Dağınık bir listede aradığın kaydı bulmak için baştan sona tek tek kontrol etmek listenin uzunluğu kadar zaman alır; liste on kat büyüdüğünde bekleme süresi de on kat uzar. Oysa elindeki liste önceden sıraya konmuşsa, her seferinde tam ortadaki kayda bakarak kalan olasılıkların yarısını tek hamlede çöpe atabilirsin.\n\n**İkili Arama (Binary Search)** bu sürekli ikiye bölme fikrine dayanır: milyarlarca kişilik bir rehberde bile her adımda ihtimallerin yarısı elendiği için hedefe yalnızca birkaç on adımda ulaşılır. Tek şartı, arama yapılmadan önce verinin sıralanmış olmasıdır; sırasız bir listede ortadan bölme kestirmesi hedefi ıskalayarak tamamen yanlış sonuç verir.\n\nBu yüzden **Sıralama (Sorting)** algoritmaları bilgisayar biliminde kilit bir hazırlık adımıdır: veriyi bir kez düzenli sıraya soktuğunda, sonrasında yapılacak milyonlarca aramayı, fiyat filtrelemeyi ve tarih aralığı sorgusunu ışık hızına çıkarırsın. E-ticaret ürün kataloglarından tablo sıralamalarına ve sürüm geçmişi hata avına kadar pek çok günlük araç hızını bu ikiliye borçludur.',
        en: 'Finding an entry by checking an unsorted list from start to finish takes time proportional to the entire list; when the catalog grows tenfold, waiting grows tenfold too. When the list is already arranged in order, however, checking the middle entry lets you throw away half of all remaining possibilities in a single step.\n\n**Binary Search** repeats that midpoint split until the target appears—even across billions of entries, discarding half each turn shrinks the search down to a few dozen checks. Its only requirement is that the items are sorted first; running midpoint splits on unsorted data breaks completely and misses valid matches.\n\nThat prerequisite is why **Sorting** algorithms are foundational across computing: pay the organizational cost up front, and every subsequent lookup, price filter, and date-range check runs dramatically faster across catalogs, spreadsheets, and commit-history tools.',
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
        tr: 'Binary Search, sıralı bir dizide `left` ve `right` sınırlarını her adımda yarıya daraltarak `O(log n)` zamanda ve `O(1)` ek bellekte hedefi bulur. C, Rust veya Java gibi sabit genişlikli tam sayı kullanan dillerde `(left + right) / 2` toplamı çok büyük dizilerde **Integer Overflow** (tam sayı taşması) üretebileceği için orta nokta `left + Math.floor((right - left) / 2)` ile hesaplanır; tekrarlayan değerlerde ilk ve son eşleşmeyi bulmak içinse `lower_bound` ve `upper_bound` sınır arama varyantları uygulanır.\n\nGenel amaçlı karşılaştırmalı sıralama algoritmalarının bilgi-teorik alt sınırı `O(n log n)`dir. **QuickSort** veriyi bir **pivot** (bölme ekseni) etrafında yerinde böler ve ardışık bellek erişimiyle CPU önbelleğinde çok hızlı akar, fakat kötü pivot seçiminde `O(n²)`’ye düşebilir (C++ `std::sort` derinliği izleyen **Introsort** ile bunu önler). **MergeSort** kesin `O(n log n)` en kötü durum garantisi ve **kararlılık (Stability** — eşit anahtarların orijinal sırasını koruma) sunarken `O(n)` ek tampon bellek ister; Python, Java ve V8’in kullandığı **Timsort** ise verideki doğal sıralı parçaları (**Runs**) algılayıp kararlı biçimde birleştirir.\n\nRAM’e sığmayan dev SQL `ORDER BY` sorgularında ardışık disk erişimi yapan **External MergeSort** rakipsizdir; `git bisect` ve RocksDB **SSTable** (değişmez sıralı disk dosyası) indeksleri de Binary Search kullanır. Veri sürekli eklenip siliniyorsa düz diziyi her seferinde sıralamak `O(n)` kaydırma maliyeti doğuracağından dinamik yapılarda `B+Tree` veya `Hash Map` seçilir.',
        en: 'Binary Search narrows `left` and `right` boundaries by half each iteration, locating targets in `O(log n)` time and `O(1)` extra space. In languages with fixed-width signed integers, `(left + right) / 2` can trigger **Integer Overflow** on huge indices, so engineers compute `left + Math.floor((right - left) / 2)` and apply `lower_bound` / `upper_bound` boundary-search variants to pinpoint where duplicate keys begin and end.\n\nGeneral comparison-based sorting faces a mathematical lower bound of `O(n log n)`. **QuickSort** partitions items around a chosen **pivot** in-place (`O(log n)` stack space) with strong CPU cache locality, yet degrades to `O(n²)` on adversarial pivots (production **Introsort** such as C++ `std::sort` switches to HeapSort if recursion grows too deep). **MergeSort** guarantees `O(n log n)` worst-case runtime and **Stability** (preserving original relative order among equal keys) at `O(n)` auxiliary buffer cost, while **Timsort** (Python, Java, V8) detects already-sorted **Runs** in real inputs and merges them cleanly.\n\nWhen SQL `ORDER BY` queries exceed RAM, **External MergeSort** wins through sequential disk passes, while immutable LSM-Tree **SSTables** (Sorted String Tables in RocksDB) and `git bisect` rely on Binary Search. If records mutate continuously, re-sorting flat arrays costs `O(n)` shifts per update—making `B+Trees` or `Hash Maps` the right choice.',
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
        tr: 'Büyük bir problemi tek hamlede çözmek zor olduğunda onu kendisinin daha küçük bir kopyasına böleriz—tıpkı bir klasörün toplam boyutunu bulmak için önce içindeki alt klasörlerin boyutunu toplamak gibi. Bir işin daha küçük girdiyle kendini tekrar çağırdığı ve en küçük durma noktasında geri döndüğü bu yaklaşıma **Özyineleme (Recursion)** denir.\n\nAncak dikkatli olunmazsa özyineleme aynı küçük parçayı milyonlarca kez baştan hesaplayabilir; bir soruyu çözüp cevabını unutmak, beş dakika sonra aynı hesabı sıfırdan tekrar yapmaya benzer. Bu tekrar yüzünden basit görünen bir görev bile veri büyüdükçe yıllarca bitmeyecek kadar ağırlaşabilir.\n\n**Dinamik Programlama (DP)** buna sade ama güçlü bir kural ekler: “Bir alt soruyu bir kez çözdüysem sonucunu bir kenara not alayım; bir daha sorulursa yeniden hesaplamak yerine nottan okuyayım.” Bu basit hatırlama alışkanlığı, imkânsız görünen hesapları saniyenin küçük bir kesrine indirerek dosya farkı çıkarmadan yazım denetimine ve rota planlamaya kadar pek çok günlük aracı mümkün kılar.',
        en: 'When a big problem feels overwhelming all at once, you can split it into smaller copies of itself—like finding a folder’s total size by summing the sizes of its subfolders until you hit empty folders. Solving a task by having a procedure call itself on smaller inputs until reaching a trivial stopping case is **Recursion**.\n\nLeft unchecked, however, naive recursion often solves the exact same small subproblem millions of times over, like re-doing identical arithmetic from scratch every few minutes. Because each branch splits again and again, even a modest input can balloon into work that would take years to finish.\n\n**Dynamic Programming (DP)** adds one simple habit: once you compute an answer for a subproblem, jot it down in a notebook and read it back whenever needed again. That single “remember what you already solved” principle collapses impossibly slow branching work into split-second lookups, powering file diff tools, spellcheckers, and optimal routing.',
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
        tr: 'Dinamik Programlama yalnızca iki özelliğin birlikte bulunduğu problemlerde gerçek fark yaratır: küresel en iyi çözümün alt problemlerin en iyi çözümlerinden kurulabilmesi (**Optimal Substructure**) ve özyineleme ağacının aynı ara durumları tekrar tekrar ziyaret etmesi (**Overlapping Subproblems**). Örneğin MergeSort’ta her iki yarı tamamen bağımsız alt dizilerden oluştuğu için alt problemler örtüşmez ve DP tablosuna gerek duyulmaz.\n\nDP çözümleri iki temel yaklaşımla yazılır. **Top-Down Memoization**, doğal özyineleme yapısını korur ve yalnızca gerçekten ulaşılan durumları bir `memo` haritasına veya dizisine tembel biçimde kaydeder; ancak on binlerce adımlık derin zincirlerde her çağrı yeni bir yığın çerçevesi açtığından **Stack Overflow** (çağrı yığını taşması) riski taşır ve **Base Case** (durma koşulu) eksikse sonsuz döngüde çöker. **Bottom-Up Tabulation** ise en küçük başlangıç değerlerinden (`dp[0]`, `dp[1]`) başlayıp `for` döngüleriyle tabloyu adım adım doldurur; çoğu problemde yalnızca son bir veya iki satır tutularak (**Rolling Array**) bellek `O(n)`’den `O(1)`’e indirilebilir.\n\nTekrarlanan durumları önbelleklemek, naif özyinelemeli Fibonacci gibi `O(2ⁿ)` üstel patlamaları `O(n)` doğrusal zamana düşürür. Üretim yazılımlarında `git diff`’in Myers fark algoritması, **Levenshtein** yazım denetimi mesafesi, konuşma tanımada **Viterbi** (en olası durum dizisini bulan gizli Markov çözücüsü) ve bulut kaynak paketleme motorları doğrudan DP durum-geçiş (**State Transition**) tabloları üzerine kuruludur.',
        en: 'Dynamic Programming pays off when two structural properties appear together: an optimal overall answer can be assembled from optimal answers to smaller pieces (**Optimal Substructure**), and the recursion tree visits identical intermediate states repeatedly (**Overlapping Subproblems**). When subproblems never overlap—such as independent halves in MergeSort—plain Divide & Conquer needs no memo table.\n\nEngineers implement DP in two styles. **Top-Down Memoization** keeps the recursive shape and lazily caches visited states in a `memo` map or array, though chains deeper than thousands of calls risk **Stack Overflow** (exhausting the thread’s Call Stack) and missing **Base Cases** (stopping conditions) crash immediately. **Bottom-Up Tabulation** seeds base entries (`dp[0]`, `dp[1]`) and fills a table iteratively with `for` loops; when each row only reads the previous row, a **Rolling Array** overwrites old rows to shrink space from `O(n)` or `O(n²)` down to `O(1)` or `O(n)`.\n\nCaching overlapping states collapses exponential `O(2ⁿ)` trees—like naive recursive Fibonacci—into linear `O(n)` or polynomial `O(n·m)` passes. Production engines rely on DP **State Transitions** (rules linking one subproblem answer to the next) inside Myers `git diff`, **Levenshtein** spellcheckers, **Viterbi** speech decoders (finding the likeliest sequence of hidden states), and constrained cloud bin-packing.',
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

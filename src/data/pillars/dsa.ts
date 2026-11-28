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
        tr: 'Aynı kitaplardan oluşan on binlerce ciltlik bir kütüphane düşün: kitapları rastgele bir odaya yığarsan tek bir romanı bulman saatler sürer, çünkü her kitaba tek tek bakmak zorunda kalırsın. Buna karşılık kitapları yazar adına göre alfabetik raflara dizersen aradığını birkaç saniyede elinle koymuş gibi bulursun.\n\n**Veri Yapısı (Data Structure)**, bilgiyi bilgisayarın belleğinde nasıl rafladığın ve düzenlediğinle ilgilidir; **Algoritma** ise o raftaki bilgiyi aramak, sıralamak veya dönüştürmek için izlediğin adım adım tariftir. İkisi birbirinin ayrılmaz parçasıdır: harika bir tarifin olsa bile dağınık bir rafta yavaş kalırsın.\n\nGerçek yazılımlarda doğru veri yapısı ve algoritma seçimi, bir uygulamanın bin kullanıcıda mı çökeceğini yoksa milyonlarca kullanıcıyı akıcı biçimde mi taşıyacağını belirler. Google’da saniyenin binde birinde sonuç çıkması veya harita uygulamasının en kısa yolu anında çizmesi tamamen bu temele dayanır.',
        en: 'Imagine a library with ten thousand books dumped into one giant pile on the floor: finding a single novel takes hours because you have to inspect books one by one. If you instead shelve them alphabetically by author and keep a catalog, you can walk straight to the right shelf in seconds.\n\nA **Data Structure** is the way you organize and lay out information inside computer memory, while an **Algorithm** is the step-by-step recipe you follow to search, sort, or transform that data. They work hand in hand: even a clever recipe cannot run fast if your data is stored in a messy pile.\n\nIn real software, choosing the right structure and algorithm decides whether an app freezes at a thousand users or scales smoothly to millions. Instant web search results, responsive user interfaces, and real-time map routing all rest on picking the right layout and steps for the job.',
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
        tr: '**Temel Mekanizma:** Veri yapıları ve algoritmalar (DSA), verinin RAM içinde bitişik mi yoksa işaretçilerle (pointer) dağınık mı yerleşeceğini ve her işlemin girdi boyutuyla kaç adım tüketeceğini belirler. Modern işlemciler veriyi RAM’den tek bayt olarak değil 64 baytlık önbellek satırları (Cache Line) halinde çektiği için bellek düzeni ham işlem sayısından bile kritik olabilir.\n\n**Perde Arkasında Adım Adım:** Bir mühendislik problemi geldiğinde önce hangi işlemlerin sık yapılacağı ölçülür: saniyede milyonlarca kez tam eşleşme araması mı yapılacak, yoksa aralık sorgusu ve sıralı okuma mı? İlk durumda `Hash Table` ortalama sabit zamanda (`O(1)`) yanıt verirken, ikinci durumda dengeli bir `B+Tree` logaritmik sürede (`O(log n)`) sıralı gezinme sunar.\n\n**Ölçek ve Pratik Etki:** Hızlı bir işlemci yanlış seçilmiş bir `O(n²)` algoritmayı kurtaramaz; örneğin 100.000 öğede iç içe iki döngü 10 milyar adım demekken, `O(n log n)` bir çözüm yaklaşık 1,7 milyon adımda biter. Bu fark sunucu faturasından kullanıcı deneyimine kadar her katmanı doğrudan belirler.',
        en: '**Core Mechanism:** Data Structures and Algorithms (DSA) govern how bytes sit in RAM—either packed contiguously or linked via pointers—and how operation counts scale as input size grows. Because modern CPUs fetch memory in 64-byte Cache Lines rather than single bytes, physical memory layout matters just as much as theoretical step counts.\n\n**Under the Hood Step-by-Step:** When designing a component, you start by profiling the dominant workload: do you need millions of exact key lookups per second, or ordered range scans? A `Hash Table` answers exact lookups in constant average time (`O(1)`), whereas a balanced `B+Tree` supports sorted iteration and range queries in logarithmic time (`O(log n)`).\n\n**Scale & Practical Impact:** Fast silicon cannot rescue a quadratic `O(n²)` algorithm at scale. On 100,000 records, nested loops perform 10 billion comparisons, while an `O(n log n)` approach finishes in ~1.7 million steps—turning multi-second freezes into millisecond responses.',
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
        tr: '"Bu kod benim bilgisayarımda 2 milisaniyede çalıştı" demek tek başına yanıltıcıdır; çünkü yarın daha yavaş bir telefonda veya 1.000 kat büyük bir müşteri listesinde işler tamamen değişebilir. Bir algoritmanın hızını donanımdan bağımsız ölçmek için ortak bir dile ihtiyacımız vardır.\n\n**Big-O Gösterimi**, tam süreyi değil, girdi sayısı (`n`) büyüdükçe iş yükünün büyüme hızını sorar: "Liste 10 katına çıkarsa yapacağım adım sayısı kaç kat artar?" Liste büyüse bile tek adımda bitiyorsa `O(1)`, 10 kat artıyorsa doğrusal `O(n)`, her eleman diğer tüm elemanlarla kıyaslandığı için 100 katına fırlıyorsa karesel `O(n²)` deriz.\n\nBu bakış açısı yazılımcıya geleceği görme gücü verir. Küçük test verisinde fark edilmeyen `O(n²)` bir döngü, gerçek üretimde kullanıcı sayısı artınca sistemi kilitler; Big-O sayesinde sorunu henüz kod yazarken fark edip önleyebilirsin.',
        en: 'Saying "this function ran in 2 milliseconds on my laptop" does not tell you how it behaves on a slower phone or with 1,000x more customers. We need a hardware-independent way to predict how runtime and memory grow when data gets huge.\n\n**Big-O Notation** ignores raw clock speed and asks: "As input size `n` grows, how fast does the number of steps climb?" If work stays constant regardless of size, it is `O(1)`; if 10x data means 10x work, it is linear `O(n)`; if comparing every pair shoots work up 100x, it is quadratic `O(n²)`.\n\nThis mental model acts like an early-warning radar for engineers. A nested loop that feels instant on 50 test rows will quietly lock up production at 100,000 rows, and Big-O helps you spot and fix that bottleneck before shipping.',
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
        tr: '**Temel Mekanizma:** Big-O, bir algoritmanın girdi boyutu `n` sonsuza yaklaşırken zaman (Time) veya bellek (Space) tüketiminin asimptotik üst sınırını (Asymptotic Upper Bound) tanımlar. `3n + 20` adımda biten bir döngüde başındaki `3` çarpanı ve `+20` sabiti elenir, yalnızca baskın terim olan `O(n)` bırakılır; çünkü büyük `n` değerlerinde büyüme eğrisinin şeklini sadece en hızlı büyüyen terim belirler.\n\n**Perde Arkasında Adım Adım:** Analiz yaparken en kötü durum (Worst-Case) esas alınır. Tek döngü veriyi bir kez tarıyorsa `O(n)`, her adımda arama alanını yarıya bölen İkili Arama (Binary Search) `O(log n)` (1 milyon öğede sadece ~20 adım), karşılaştırmalı verimli sıralamalar `O(n log n)`, iç içe iki bağımlı döngü ise `O(n²)` üretir. Aynı anda fonksiyonun ayırdığı ekstra bellek de (`Space Complexity`) ölçülür; örneğin bir `Set` tutmak hızı `O(n)` yaparken belleği `O(n)` artırır.\n\n**Ölçek ve Pratik Etki:** Sabit çarpanların atılması pratikte önemsiz oldukları anlamına gelmez. `n = 1.000` gibi küçük boyutlarda CPU önbelleğine (Cache) tam sığan ardışık bir `O(n)` tarama, bellek üzerinde sürekli rastgele zıplayan bir `O(log n)` ağaç aramasından daha hızlı olabilir; ancak `n` milyonlara çıktığında asimptotik eğri her donanım avantajını ezer.',
        en: '**Core Mechanism:** Big-O expresses the asymptotic upper bound on time or memory growth as input size `n` approaches infinity. Leading constant multipliers and lower-order terms (such as `3n + 20`) are dropped, leaving `O(n)`, because at large scale the dominant growth term dictates performance.\n\n**Under the Hood Step-by-Step:** Engineers typically evaluate worst-case complexity: a single pass is `O(n)`, halving the search space each step (Binary Search) is `O(log n)` (~20 steps for 1 million items), efficient comparison sorts run in `O(n log n)`, and nested dependent loops hit `O(n²)`. Space complexity tracks auxiliary RAM allocated beyond the input—for example, trading `O(n)` memory for a `Set` to drop runtime from `O(n²)` to `O(n)`.\n\n**Scale & Practical Impact:** Dropping constants asymptotically does not mean constants vanish in production. On small inputs (`n = 1,000`), a cache-friendly sequential `O(n)` scan can beat pointer-chasing `O(log n)` trees due to hardware prefetching; yet once `n` reaches millions, the asymptotic curve overwhelms every constant factor.',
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
        tr: 'Programın içinde binlerce öğeyi sırayla tutman gerektiğinde önünde iki temel yerleşim yolu vardır: ya hepsini bellekte yan yana bitişik odalara dizersin ya da her öğeyi boş bulduğun bir yere koyup yanına "bir sonraki öğenin adresi şurası" diye bir ok eklersin.\n\n**Dizi (Array)** sinemadaki yan yana numaralı koltuklar gibidir: 50. koltuğun nerede olduğunu tek bir çarpma işlemiyle bilir ve anında oturursun. Ancak en başa veya ortaya yeni birini sıkıştırmak istersen, yanındaki herkesi birer koltuk sağa kaydırmak zorunda kalırsın. **Bağlı Liste (Linked List)** ise bir hazine avıdır: her ipucu kâğıdı bir sonrakinin adresini (pointer) taşır; araya yeni bir ipucu eklemek için sadece iki oku değiştirirsin ama 50. ipucuna ulaşmak için ilk 49’unu tek tek yürümek zorundasın.\n\nModern bilgisayarlarda bu fark sadece teorik adım sayısından ibaret değildir; işlemciler yan yana duran veriyi tek seferde önbelleğe çekmeyi çok sevdiği için çoğu gerçek senaryoda diziler beklenenden çok daha hızlı çalışır.',
        en: 'When you need to store thousands of items in sequence, you face two fundamental memory layouts: pack every item side-by-side in contiguous slots, or place each item wherever space is free and attach an arrow pointing to the next item.\n\nAn **Array** works like numbered cinema seats: jumping straight to seat #50 takes one quick calculation, but squeezing someone into the middle forces everyone after them to shift over one seat. A **Linked List** works like a scavenger hunt: each node stores a pointer to the next clue, making insertions at a known spot trivial by rewiring two pointers, yet reaching item #50 requires walking through the first 49 clues.\n\nIn real hardware, this layout difference goes beyond step counts: CPUs preload adjacent memory automatically, which makes contiguous arrays surprisingly fast even when theoretical shifts look costly.',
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
        tr: '**Temel Mekanizma:** Dizi bellekte tek bir bitişik blok kapladığı için `i.` elemanın adresi `taban_adres + i * eleman_boyutu` formülüyle doğrudan `O(1)` sürede hesaplanır. Dinamik diziler (`std::vector`, `ArrayList`, JS `Array`) kapasite dolduğunda genellikle 1.5x–2x büyüklüğünde yeni blok ayırıp veriyi kopyalayarak sona eklemede amortize `O(1)` performans verir.\n\n**Perde Arkasında Adım Adım:** Bağlı listelerde her düğüm hem veriyi hem de 8 baytlık bellek adresini (`next`, çift yönlüyse `prev` işaretçisi) tutar; bu da küçük öğelerde ciddi RAM ek yükü yaratır. Dizide tarama yaparken işlemci tek bir 64-byte Cache Line okuduğunda birden fazla ardışık elemanı L1 önbelleğe (~1 ns) yükler ve donanım Prefetcher bir sonraki bloğu önceden çeker. Bağlı listede ise her düğüm RAM’in farklı bir sayfasında olabileceğinden her adımda ~80 ns süren bir Cache Miss (işaretçi kovalama) yaşanır.\n\n**Ölçek ve Pratik Etki:** Teoride ortaya ekleme Bağlı Listede `O(1)`, Dizide `O(n)` görünse de, birkaç bin öğeye kadar bitişik belleği `memmove` ile kaydırmak bile işaretçi kovalamaktan daha hızlı olabilir. Bu nedenle sistem dillerinde varsayılan sıralı koleksiyon neredeyse her zaman dinamik dizidir; Bağlı Liste daha çok LRU Cache gibi düğüm referansının dışarıda tutulduğu ve O(1) yer değiştirme gereken yapılarda parlar.',
        en: '**Core Mechanism:** Because an array occupies one contiguous block of RAM, the address of index `i` is computed directly via `base_address + i * element_size` in `O(1)`. Dynamic arrays (`std::vector`, `ArrayList`, JS `Array`) double capacity on overflow, delivering amortized `O(1)` appends.\n\n**Under the Hood Step-by-Step:** In a linked list, every node stores both payload and 8-byte pointers (`next`/`prev`), adding memory overhead and scattering nodes across the heap. Scanning an array pulls multiple adjacent items into a single 64-byte CPU Cache Line (~1 ns access) and activates hardware prefetching. Traversing a linked list chases scattered pointers, triggering ~80 ns RAM Cache Misses on almost every hop.\n\n**Scale & Practical Impact:** Even though mid-list insertion is theoretically `O(1)` with a node pointer vs `O(n)` array shifting, moving contiguous bytes (`memmove`) often beats pointer chasing for thousands of items. Dynamic arrays are the default sequence container in modern engines, while doubly linked lists shine when paired with a Hash Map (as in LRU caches) for `O(1)` node promotion.',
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
        tr: 'Bazı işlerde veriyi sadece bir listeye koymak yetmez; sıranın hangi ucundan alacağımız kurallara bağlı olmalıdır. Örneğin tarayıcıda "Geri" tuşuna bastığında en son açtığın sayfaya dönmek istersin, ama bir yazıcıya aynı anda 5 kişi belge gönderdiğinde ilk gönderenin belgesi önce basılmalıdır.\n\n**Stack (Yığın)** üst üste dizilmiş tabaklar gibidir: en son koyduğun tabağı ilk alırsın (**LIFO** — Son Giren İlk Çıkar). **Queue (Kuyruk)** ise kahve dükkanı sırasıdır: sıraya ilk giren kişi kahvesini ilk alır ve çıkar (**FIFO** — İlk Giren İlk Çıkar). Her iki yapıda da ortadan eleman çekilmesine izin verilmez; sadece uçlardan işlem yapılır.\n\nBu katı kurallar bir kısıtlama gibi görünse de yazılımda düzen ve güven sağlar: fonksiyon çağrılarının birbirini bozmadan geri dönmesini Stack, arka plan işlerinin adil ve sırayla işlenmesini ise Queue garanti eder.',
        en: 'Often storing items in a list is not enough—you need strict rules about which end items enter and leave. When you click the browser Back button you expect the most recent page, whereas when five coworkers print documents, the earliest request should print first.\n\nA **Stack** behaves like a pile of plates: the last plate placed on top is the first one picked up (**LIFO** — Last-In, First-Out). A **Queue** behaves like a coffee shop line: the first person in line gets served first (**FIFO** — First-In, First-Out). Neither lets you pull arbitrarily from the middle.\n\nFar from being limiting, these strict rules guarantee order across computing: Stacks track nested function calls and undo history cleanly, while Queues keep background tasks and network packets flowing fairly.',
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
        tr: '**Temel Mekanizma:** Hem Stack (`push`/`pop`/`peek`) hem Queue (`enqueue`/`dequeue`) uç işlemleri `O(1)` zamanda gerçekleştirir. Stack genellikle tek bir indeks işaretçisi (Stack Pointer) kullanan bitişik bir dizi üzerinde çalışır; Queue ise baştan eleman çıkarırken tüm diziyi kaydırmamak için dairesel halka tampon (**Ring Buffer / Circular Array**) veya baş-kuyruk işaretçili Bağlı Liste olarak uygulanır.\n\n**Perde Arkasında Adım Adım:** İşletim sistemi her thread için bir **Call Stack** ayırır: `A()` fonksiyonu `B()`’yi çağırdığında parametreler ve dönüş adresi yeni bir Stack çerçevesi (Frame) olarak tepeye eklenir; `B()` bitince çerçeve atılır ve `A()` kaldığı yerden devam eder. Kuyruklar ise üreticiler ile tüketiciler arasındaki hız farkını yumuşatır; örneğin bir web sunucusu ani trafik dalgasını kuyruğa alıp işçilere (Worker) sabit tempoda dağıtır.\n\n**Ölçek ve Pratik Etki:** Kuyruk tasarımında en kritik mühendislik parametresi **Geri Basınç (Backpressure)** ve kapasite sınırıdır. Tüketiciler yetişemediğinde sınırsız büyüyen bir kuyruk tüm RAM’i tüketerek `Out-Of-Memory (OOM)` çökmesine yol açar; bu yüzden üretim sistemleri sabit boyutlu Ring Buffer veya `429 Too Many Requests` reddi kullanır.',
        en: '**Core Mechanism:** Both Stack (`push`/`pop`/`peek`) and Queue (`enqueue`/`dequeue`) execute boundary operations in `O(1)`. Stacks map naturally onto a contiguous array with a single top pointer, while Queues avoid `O(n)` array shifting by using a **Circular Ring Buffer** (wrapping head/tail indices modulo capacity) or a head-tail linked list.\n\n**Under the Hood Step-by-Step:** Every running thread relies on a hardware-assisted **Call Stack**: when `A()` calls `B()`, local variables and the return address are pushed as a stack frame, then popped on return. Queues decouple producers from consumers—buffering bursty web requests or asynchronous callbacks (like JavaScript’s Event Loop task queue) so workers drain them at a steady pace.\n\n**Scale & Practical Impact:** At scale, an unbounded queue without **Backpressure** is a memory leak waiting to happen. If producers outpace consumers, memory grows until an OOM crash; production queues enforce bounded capacities and either drop, block, or return `429 Too Many Requests`.',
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
        tr: 'Kalın bir sözlükte "Zürafa" kelimesini ararken ilk sayfadan başlayıp tek tek okumazsın; parmağını doğrudan kitabın sonundaki Z bölümüne koyarsın. Yazılımda da bir kullanıcının adını verip telefon numarasını milyonlarca kayıt arasından beklemek istemeyiz.\n\n**Hash Tablosu (Hash Table / Map)** bunun için iki basit adımla çalışır: önce bir **Hash Fonksiyonu** verdiğin anahtarı (örneğin `"ali"`) matematiksel bir formülden geçirip `3` gibi tam bir raf numarasına dönüştürür; ardından veri doğrudan dizinin `3.` kutusuna konur. Bir daha `"ali"` sorulduğunda baştan sona arama yapılmaz—aynı formül tekrar `3` üretir ve tek adımda sonuca ulaşılır.\n\nEğer iki farklı anahtar şans eseri aynı raf numarasına düşerse buna **Çakışma (Collision)** denir; bu da ya o rafın içine küçük bir liste asarak ya da yandaki ilk boş rafa geçerek kolayca çözülür. Bu sayede `Map` ve `dict` yapıları neredeyse her modern dilin en hızlı arama aracına dönüşür.',
        en: 'When looking up "Zebra" in a paper dictionary, you never read from page 1—you flip straight to the Z section. In software, looking up a user’s profile by email across millions of records needs that same instant jump.\n\nA **Hash Table (Hash Map)** achieves this in two steps: a **Hash Function** deterministically converts any key (such as `"alice"`) into a fixed integer, and a modulo operation maps that number directly to an array bucket index (say, slot `3`). Next time you ask for `"alice"`, the function produces `3` again and grabs the value in one hop.\n\nSometimes two distinct keys land on the same slot—a **Collision**. Hash tables handle collisions cleanly either by hanging a small list off that bucket or probing the next free slot, keeping lookups near-instant across millions of entries.',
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
        tr: '**Temel Mekanizma:** Hash Tablosu, anahtarı `hash(key) % capacity` formülüyle altta yatan bir dizinin kovasına (Bucket) eşleyerek arama, ekleme ve silme işlemlerini ortalama `O(1)` sürede gerçekleştirir. İyi bir hash fonksiyonu (ör. SipHash, MurmurHash, Wyhash) küçük girdi değişikliklerinde bile bitleri tamamen farklı dağıtarak (Avalanche Effect) kümelenmeyi önler.\n\n**Perde Arkasında Adım Adım:** İki anahtar aynı kovaya düştüğünde iki ana çözüm vardır: **Separate Chaining** her kovada bağlı liste veya (uzun zincirlerde, ör. Java `HashMap` > 8 öğe) Red-Black Tree tutar; **Open Addressing** ise (Python `dict`, Rust `hashbrown`) tüm veriyi tek düz dizide saklayıp çakışmada sonraki boş yuvayı yoklar. Tablodaki doluluk oranı (**Load Factor** = eleman sayısı / kova sayısı) genellikle `0.75` eşiğini aşınca dizi 2x büyütülür ve tüm öğeler yeni kapasiteye göre yeniden hash’lenir (**Rehash**).\n\n**Ölçek ve Pratik Etki:** Kötü niyetli saldırganlar aynı kovaya düşen binlerce anahtar gönderirse (**Hash Flooding / DoS**) performans `O(n)`’e çökebilir; bu yüzden modern diller başlangıçta rastgele bir gizli tohum (`HashSeed`, SipHash) kullanır. Ayrıca hash tablosu anahtarları sırasız dağıttığı için `BETWEEN` veya sıralı gezinme gibi sorgulara cevap veremez.',
        en: '**Core Mechanism:** A Hash Table maps arbitrary keys into a backing array via `hash(key) % capacity`, yielding `O(1)` average lookup, insert, and delete. Strong non-cryptographic hashes (SipHash, Wyhash) exhibit the avalanche effect so even similar keys spread evenly across buckets.\n\n**Under the Hood Step-by-Step:** Collisions resolve through two strategies: **Separate Chaining** stores a linked list—or a Red-Black Tree once bucket length exceeds 8 in Java `HashMap`—per slot, while **Open Addressing** (Python `dict`, Rust `SwissTable`) keeps entries inside one cache-friendly flat array and probes neighboring slots. When the **Load Factor** (`items / capacity`) crosses ~0.75, the array doubles and every key is rehashed into its new slot.\n\n**Scale & Practical Impact:** Predictable hash functions are vulnerable to **Hash DoS** attacks where crafted keys all collide into one `O(n)` bucket, so runtimes seed hashes randomly per process. Remember that hashing destroys key ordering: you get instant exact matches, but lose sorted iteration and range scans.',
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
        tr: 'Bilgileri düz bir çizgi halinde sıraladığında yeni bir kayıt eklemek veya aramak zorlaşır; oysa veriyi dallanan bir ağaç şeklinde düzenlediğinde her adımda yanlış dalların tamamını hiç bakmadan eleyebilirsin. İkili bir karar ağacında 1 milyon kayıt arasından tek bir değeri bulmak sadece 20 adımda biter.\n\n**İkili Arama Ağacı (BST)** her düğümde "benden küçükler sol dala, büyükler sağ dala" kuralını uygular; **B+Tree** ise disklerin çalışma şekline uyacak biçimde her düğümde yüzlerce anahtar tutan çok dallı geniş bir ağaçtır. **Heap (Yığın)** ise bambaşka bir ağaçtır: tüm elemanları sıraya dizmez ama "şu an en büyük (veya en acil) öğe hangisi?" sorusuna her zaman kök düğümde anında cevap verir.\n\nBu ağaç yapıları sayesinde hem veritabanları milyarlarca satır içinde aralık sorgularını milisaniyede çalıştırır hem de işletim sistemleri sıradaki en öncelikli görevi anında seçer.',
        en: 'Storing data in a flat line forces slow linear scans or costly shifts, whereas organizing it into balanced branches lets every comparison discard huge portions of the search space at once. In a binary tree, searching 1 million items takes roughly 20 hops.\n\nA **Binary Search Tree (BST)** keeps smaller values left and larger values right; a **B+Tree** widens each node to hold hundreds of keys so disk-based databases read whole pages efficiently. A **Heap**, by contrast, does not fully sort everything—it only guarantees that the single largest (or smallest) priority item always sits right at the root.\n\nTogether, balanced trees and heaps power almost every search index and scheduler in modern software, from SQL `BETWEEN` queries to operating-system task queues.',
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
        tr: '**Temel Mekanizma:** Dengeli İkili Arama Ağaçları (AVL, Red-Black Tree) ekleme ve silme sonrası dalları döndürerek (Rotation) ağaç yüksekliğini `O(log n)` sınırında tutar. **Heap** ise aslında bir ikili ağacı işaretçi kullanmadan düz bir dizi içinde tutar (`parent = (i-1)/2`, `children = 2i+1, 2i+2`), böylece tepeyi okumak `O(1)`, tepeyi alıp ağacı yeniden düzenlemek (Heapify) `O(log n)` sürer.\n\n**Perde Arkasında Adım Adım:** Disk ve SSD’lerde her okuma 4–16 KB’lık bloklar (Page) halinde yapıldığı için 2-dallı bir BST diskte 20 ayrı rastgele okuma gerektirirdi. **B+Tree** her iç düğüme yüzlerce anahtar sığdırarak dallanma faktörünü (Fanout) büyütür ve 100 milyon satırlık bir veritabanı tablosunu sadece 3–4 seviyeli bir ağaçla indeksler; tüm yaprak düğümler birbirine bağlı olduğu için aralık taramaları (`BETWEEN`, `ORDER BY`) ardışık akar. Metin önekleri içinse her katmanda tek bir karakteri temsil eden **Trie** kullanılır.\n\n**Ölçek ve Pratik Etki:** Düz bir BST’ye sıralı veri eklendiğinde dengelenmezse tek yönlü bağlı listeye (`O(n)`) çöker. Üretim sistemleri bu yüzden RAM içinde Red-Black Tree (Linux CFS zamanlayıcısı, `std::map`), disk üzerinde B+Tree (PostgreSQL, InnoDB) ve "en büyük K öğe" / zamanlayıcı kuyrukları için Binary Heap tercih eder.',
        en: '**Core Mechanism:** Self-balancing BSTs (AVL, Red-Black Trees) rotate branches on insert/delete to lock tree height at `O(log n)`. A **Binary Heap** packs a complete binary tree into a flat contiguous array (`parent = (i-1)/2`, `children = 2i+1, 2i+2`) with zero pointer overhead, supporting `O(1)` root peek and `O(log n)` push/pop via heapify.\n\n**Under the Hood Step-by-Step:** Because SSDs fetch 4–16 KB pages at a time, a 2-way BST on disk would trigger 20 random page reads. **B+Trees** pack hundreds of keys per node (high fanout), indexing 100 million rows in just 3–4 levels, while linking leaf nodes sequentially for blazing `BETWEEN` and `ORDER BY` range scans. For string prefixes, **Tries** branch character-by-character independent of dictionary size.\n\n**Scale & Practical Impact:** An unbalanced BST fed sorted keys degenerates into an `O(n)` linked list. Real engines pair Red-Black Trees for in-memory ordered maps (Linux CFS scheduler), B+Trees for persistent storage (PostgreSQL, InnoDB), and Heaps for priority queues and top-K streaming.',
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
        tr: '1’den 1.000’e kadar tuttuğum bir sayıyı tahmin etmeye çalışırken "1 mi, 2 mi, 3 mü?" diye sırayla sormak **Doğrusal Arama (Linear Search)** demektir ve şanssızsan 1.000 soru sürer. Oysa hep tam ortadan "500’den büyük mü?" diye sorarsan tek bir cevapla 500 ihtimali birden çöpe atarsın!\n\n**İkili Arama (Binary Search)** tam olarak bu ikiye bölme stratejisidir: her soruda kalan seçeneklerin tam yarısını eler. Bu sayede 1.000 öğeyi en fazla 10 adımda, dünyadaki tüm insanların bulunduğu 8 milyarlık bir listeyi ise sadece 33 adımda tarayabilirsin.\n\nAncak bu süper gücün tek bir şartı vardır: listenin **önceden sıralı (Sorted)** olması gerekir. Bu yüzden bilgisayar biliminde veri bir kez sıralanır (**Sorting**) ki sonrasında milyonlarca arama ışık hızında yapılabilsin.',
        en: 'Trying to guess a secret number from 1 to 1,000 by asking "Is it 1? 2? 3?" is **Linear Search**—up to 1,000 tedious guesses. Asking "Is it higher than 500?" throws away half the possibilities with a single question.\n\n**Binary Search** repeats that exact midpoint split: every comparison discards half of what remains. That cuts 1,000 items down to at most 10 checks, and even a sorted list of 8 billion people down to just 33 comparisons.\n\nThere is only one catch: the data must already be **sorted**. That is why efficient **Sorting** algorithms are so central—pay the cost to organize data once, and every search afterward runs at logarithmic speed.',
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
        tr: '**Temel Mekanizma:** Binary Search, sıralı bir dizi üzerinde `left` ve `right` sınırlarını tutup her adımda ortadaki `mid` elemanına bakarak arama uzayını yarılar (`O(log n)` zaman, `O(1)` ek bellek). Karşılaştırmalı genel sıralama algoritmaları ise (MergeSort, QuickSort, Timsort) karar ağacı alt sınırı olan `O(n log n)` hızında çalışır.\n\n**Perde Arkasında Adım Adım:** Bir sıralama algoritması seçilirken üç özellik tartılır: yerinde mi çalışıyor (**In-Place**), eşit elemanların orijinal sırasını koruyor mu (**Stable**) ve en kötü durumda bile garanti veriyor mu? Örneğin **QuickSort** yerinde ve CPU önbelleğiyle çok uyumlu çalışır ama kötü pivot seçilirse `O(n²)` düşebilir; **MergeSort** kesin `O(n log n)` ve kararlıdır ama `O(n)` ekstra dizi ister. **Timsort** (Python, Java, V8) ise verideki hazır sıralı parçaları (run) bulup birleştirerek gerçek dünya verilerinde çok hızlı akar.\n\n**Ölçek ve Pratik Etki:** Arama yalnızca statik veya nadiren güncellenen dizilerde yapılıyorsa bir kez `O(n log n)` sıralayıp ardından `O(log n)` Binary Search (veya `lower_bound` / `upper_bound` aralık bulma) yapmak mükemmeldir. Veri sürekli eklenip siliniyorsa sıralı diziyi her eklemede kaydırmak `O(n)` tutacağı için dinamik yapılara (B+Tree veya Hash Table) geçilir.',
        en: '**Core Mechanism:** Binary Search maintains `left` and `right` bounds on a sorted array, inspecting `mid` to halve the search space each iteration (`O(log n)` time, `O(1)` extra space). General comparison-based sorting algorithms (MergeSort, QuickSort, Timsort) hit the information-theoretic `O(n log n)` lower bound.\n\n**Under the Hood Step-by-Step:** Engineers weigh three traits when picking a sort: in-place memory, **stability** (preserving relative order of equal keys), and worst-case guarantees. **QuickSort** is cache-friendly and in-place (`O(log n)` stack) though vulnerable to bad pivots without randomization/Introsort; **MergeSort** guarantees `O(n log n)` stability at `O(n)` RAM cost; **Timsort** exploits pre-sorted runs common in real datasets.\n\n**Scale & Practical Impact:** Binary Search shines on read-heavy sorted arrays and immutable disk segments (such as LSM-Tree SSTables) or debugging history (`git bisect`). If records are inserted and deleted constantly, keeping a flat array sorted costs `O(n)` shifts per write, signaling time to switch to a B+Tree or Hash Map.',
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
        tr: 'Karmaşık bir problemi tek hamlede çözmeye çalışmak yerine onu kendisinin daha küçük bir kopyasına bölersin; örneğin bir klasörün boyutunu bulmak için içindeki her alt klasörün boyutunu toplarsın. Bir fonksiyonun daha küçük girdiyle kendini çağırdığı bu yönteme **Özyineleme (Recursion)** denir.\n\nAncak dikkat etmezsen özyineleme aynı küçük soruyu milyonlarca kez tekrar hesaplayabilir! Örneğin Fibonacci dizisinde `fib(5)`’i bulmak için `fib(3)`’ü iki kez, `fib(2)`’yi üç kez baştan hesaplarsın; sayı 50’ye çıkınca bilgisayar kilitlenir. **Dinamik Programlama (DP)** buna çok insani bir çözüm getirir: "Bir alt soruyu bir kez çözdüysem cevabını bir deftere not alayım; bir daha lazım olursa yeniden hesaplamak yerine defterden okuyayım."\n\nBu basit "hatırlama" fikri, yıllar sürecek üstel (`O(2ⁿ)`) hesaplamaları bir anda milisaniyelere (`O(n)`) indirir ve `git diff`’ten rota optimizasyonuna kadar pek çok aracın temelini oluşturur.',
        en: 'Instead of tackling a complex problem all at once, you can break it into smaller copies of the exact same problem—like computing a folder’s size by summing the sizes of its subfolders. When a function calls itself on a smaller input, that is **Recursion**.\n\nNaive recursion, however, often wastes energy solving the exact same subproblem millions of times. Computing `fib(5)` recomputes `fib(3)` twice and `fib(2)` three times; by `fib(50)`, the branching explodes into billions of redundant calls. **Dynamic Programming (DP)** fixes this with one simple rule: once you solve a subproblem, write its answer in a notebook (cache) and look it up next time instead of recomputing.\n\nTurning redundant exponential work (`O(2ⁿ)`) into linear or polynomial table lookups (`O(n)`) makes real-world tools like `git diff`, spellcheckers, and shortest-path routers fast and practical.',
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
        tr: '**Temel Mekanizma:** Dinamik Programlama iki matematiksel koşul sağlayan problemlerde çalışır: **Optimal Altyapı (Optimal Substructure)** — büyük problemin en iyi çözümü alt problemlerin en iyi çözümlerinden kurulabilir — ve **Örtüşen Alt Problemler (Overlapping Subproblems)** — özyineleme ağacı aynı durumları tekrar tekrar ziyaret eder.\n\n**Perde Arkasında Adım Adım:** DP iki biçimde kodlanır. **Top-Down (Memoization)** yönteminde özyinelemeli fonksiyon her çağrıda önce bir `memo` tablosuna bakar; değer varsa `O(1)` döner, yoksa hesaplayıp kaydeder. **Bottom-Up (Tabulation)** yönteminde ise özyineleme tamamen kaldırılır: en küçük temel durumlardan (`dp[0]`, `dp[1]`) başlayıp `for` döngüsüyle tablo sırayla doldurulur; hatta çoğu zaman sadece son 1–2 satır saklanarak bellek kullanımı `O(n)`’den `O(1)`’e sıkıştırılır.\n\n**Ölçek ve Pratik Etki:** Örneğin `O(2ⁿ)` süren naif özyinelemeli Fibonacci DP ile `O(n)` zamana iner. Üretimde `git diff`’in arkasındaki Myers fark algoritması, metin düzenleme mesafesi (Levenshtein Edit Distance) ve bulut kaynak paketleme (Knapsack) tamamen bu durum-geçiş (State Transition) tablolarına dayanır.',
        en: '**Core Mechanism:** Dynamic Programming applies when a problem exhibits **Optimal Substructure** (optimal global answers build from optimal sub-answers) and **Overlapping Subproblems** (the recursion tree visits identical states repeatedly).\n\n**Under the Hood Step-by-Step:** DP is implemented in two ways. **Top-Down (Memoization)** keeps natural recursion and checks a cache map/array before recursing, storing each computed state once. **Bottom-Up (Tabulation)** eliminates recursion altogether by seeding base cases (`dp[0]`, `dp[1]`) and iterating upward through a table—often compressing memory via rolling rows from `O(n)` or `O(n²)` down to `O(1)` or `O(n)`.\n\n**Scale & Practical Impact:** Caching overlapping states collapses exponential `O(2ⁿ)` explosions down to `O(n)` or `O(n·m)`. Production systems rely on DP state tables for Myers `git diff`, Levenshtein fuzzy spellchecking, Viterbi decoding, and constrained resource packing.',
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

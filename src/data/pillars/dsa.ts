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
        tr: 'Aynı kitaplardan oluşan bir kütüphane düşün: kitapları yere yığarsan aradığını bulman 2 saat sürer; alfabetik rafa dizersen 10 saniye. **Veri Yapısı** raflama şeklidir, **Algoritma** ise kitabı bulma yöntemindir.',
        en: 'Think of a library: dump 10,000 books in a pile and finding one takes hours; shelf them alphabetically and it takes seconds. **Data Structures** are how you organize; **Algorithms** are how you search and transform.',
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
        tr: 'DSA seçimi, CPU cache yerelliğini (locality), bellek tüketimini ve üstel ölçekte yanıt süresini belirler. İyi bir donanım bile yanlış algoritmayı (ör. O(n²) yerine O(n log n)) kurtaramaz.',
        en: 'DSA choices govern CPU cache locality, memory footprint, and how latency scales with data size. Fast hardware cannot rescue an O(n²) algorithm on million-item inputs.',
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
        tr: '"Bu kod 2 milisaniye sürdü" demek bilgisayar hızına göre değişir; oysa **Big-O** şunu sorar: "Veri 10 kat büyürse iş yüküm kaç kat artar?" Aynı kalıyorsa O(1), 10 kat artıyorsa O(n), 100 kat artıyorsa O(n²) demektir.',
        en: 'Saying "it took 2ms" depends on your laptop. **Big-O** asks: "If input grows 10x, how much more work do we do?" Constant = O(1), 10x = O(n), 100x = O(n²).',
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
        tr: 'Big-O en kötü durum (worst-case) asimptotik üst sınırını ifade eder; sabit çarpanlar atılır. Pratikte küçük `n` değerlerinde CPU cache dostu O(n) bazen yüksek sabit maliyetli O(log n)’den hızlı olabilir, ama ölçek büyüdükçe eğri her şeyi ezer.',
        en: 'Big-O describes the asymptotic upper bound, dropping constant factors. On tiny inputs, cache-friendly O(n) can beat O(log n), yet at scale the growth curve dominates everything.',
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
        tr: '**Dizi (Array)** sinemadaki yan yana numaralı koltuklardır: 5. koltuğa bir saniyede oturursun ama araya yeni arkadaş sıkıştırmak için herkesi kaydırman gerekir. **Bağlı Liste (Linked List)** ise hazine avıdır: her ipucu bir sonrakinin adresini söyler; araya yeni ipucu eklemek kolaydır ama 50. ipucuna ulaşmak için ilk 49’unu takip etmelisin.',
        en: 'An **Array** is a row of numbered cinema seats: jumping to seat #5 is instant, but squeezing someone into the middle shifts everyone. A **Linked List** is a treasure hunt: each clue points to the next—inserting is easy, but reaching item #50 means walking through 49 clues.',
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
        tr: 'Dinamik diziler (`ArrayList`, `std::vector`, JS `Array`) dolduğunda 2x büyüyerek amortize O(1) ekleme yapar ve bitişik bellek sayesinde CPU L1 Cache’e mükemmel uyar. Bağlı listeler O(1) uçtan ekleme/silme yapar ama pointer kovalamaca yüzünden cache miss üretir.',
        en: 'Dynamic arrays double capacity on resize for amortized O(1) append and exploit CPU cache prefetching. Linked lists offer O(1) splice with a node reference, but suffer poor cache locality.',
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
        tr: '**Stack (Yığın)** üst üste dizilmiş tabaklar gibidir: en son koyduğun tabağı ilk alırsın (LIFO). **Queue (Kuyruk)** ise market kasası sırasıdır: sıraya ilk giren ilk öder ve çıkar (FIFO).',
        en: 'A **Stack** is a pile of plates: the last plate placed on top is the first one grabbed (LIFO). A **Queue** is a coffee shop line: first in line gets served first (FIFO).',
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
        tr: 'Her ikisi de temel işlemleri `O(1)` zamanda yapar. Stack; fonksiyon çağrı yığını (Call Stack), Ctrl+Z geri alma ve DFS için kullanılır. Queue; iş kuyrukları, BFS ve üretici-tüketici (Producer-Consumer) tamponları için temeldir.',
        en: 'Both perform push/pop or enqueue/dequeue in `O(1)`. Stacks drive Call Stacks, Undo history, and DFS. Queues power task buffers, BFS, and producer-consumer pipelines.',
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
        tr: 'Bir sözlükte "Zürafa" kelimesini ararken A harfinden tek tek saymazsın; doğrudan Z bölümüne açarsın. **Hash Fonksiyonu**, verdiğin bir kelimeyi (ör. `"ali"`) alıp `3` gibi bir raf numarasına dönüştüren sihirli formüldür; böylece milyonlarca kayıt içinde bile tek hamlede doğru rafa gidersin.',
        en: 'When looking up "Zebra" in a dictionary, you don’t read from page 1—you jump straight to Z. A **Hash Function** turns any key (like `"alice"`) into an exact shelf number (like `3`), giving instant lookups even across millions of items.',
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
        tr: 'Ortalama O(1) arama/ekleme/silme sağlar. Çakışmalar Separate Chaining (kova içi liste/ağaç) veya Open Addressing (Linear/Robin Hood probing) ile çözülür. Doluluk oranı (Load Factor > ~0.75) aşıldığında tablo büyütülüp yeniden hash’lenir (rehash).',
        en: 'Provides average O(1) insert/lookup/delete. Collisions resolve via Separate Chaining or Open Addressing. Once load factor exceeds ~0.75, the table resizes and rehashes entries.',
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
        tr: 'Bir bilgiyi tek bir düz çizgi yerine dallanan bir ağaçta tutarsan her adımda seçeneklerin yarısını (veya B-Tree’de %99’unu) eleyebilirsin. **Heap** ise özel bir ağaçtır: her şeyi sıralamaz ama "en büyük/en küçük eleman hangisi?" sorusuna her an tepede cevap verir.',
        en: 'Organizing data into balanced branches lets every step eliminate half (or 99% in B-Trees) of the search space. A **Heap** is a special tree that always keeps the highest-priority item right at the top.',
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
        tr: 'Dengeli BST’ler (AVL, Red-Black Tree) yüksekliği `O(log n)` sınırında tutar. Disk tabanlı veritabanları SSD blok okumalarını azaltmak için her düğümde yüzlerce anahtar tutan **B+Tree** kullanır. **Trie** ise otomatik tamamlama (autocomplete) için harf ağacıdır.',
        en: 'Self-balancing BSTs (AVL, Red-Black) guarantee `O(log n)` height. Disk databases use wide **B+Trees** (hundreds of keys per node) to minimize SSD page reads. **Tries** index string prefixes.',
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
        tr: '1’den 1000’e kadar tuttuğum sayıyı tahmin etmeye çalışırken "1 mi, 2 mi, 3 mü?" diye sormak **Linear Search** (en kötü 1000 soru) demektir. Bunun yerine hep tam ortadan "500’den büyük mü?" diye sorarsan (**Binary Search**), her seferinde yarısını çöpe atar ve 1000 sayıyı en fazla 10 soruda bulursun!',
        en: 'Guessing a number from 1 to 1,000 by asking "Is it 1? 2? 3?" is **Linear Search** (up to 1,000 tries). Asking "Is it higher than 500?" (**Binary Search**) cuts half the options each turn—finding any number in at most 10 tries!',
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
        tr: 'Binary Search `O(log n)` zaman alır ama **verinin sıralı olmasını** gerektirir. Genel amaçlı sıralama algoritmaları (MergeSort, Timsort, QuickSort) karşılaştırma tabanlı alt sınır olan `O(n log n)` hızında çalışır.',
        en: 'Binary Search runs in `O(log n)` but strictly requires **sorted data**. General comparison sorts (MergeSort, QuickSort, Timsort) achieve the theoretical `O(n log n)` lower bound.',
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
        tr: '**Özyineleme (Recursion)** bir fonksiyonun daha küçük bir girdiyle kendini çağırmasıdır (matruşka bebekler gibi). Ama bazen aynı küçük parçayı milyonlarca kez tekrar tekrar hesaplarsın! **Dinamik Programlama (DP)** "Çözdüğüm alt cevabı bir deftere (cache) yazayım, bir daha sorulursa oradan okuyayım" demektir.',
        en: '**Recursion** solves a problem by calling itself on smaller slices (like Russian nesting dolls). Yet naive recursion often re-solves the exact same subproblem millions of times. **Dynamic Programming** simply writes solved sub-answers in a notebook (memoization) so each is computed only once.',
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
        tr: 'DP iki şart arar: Optimal Altyapı (Optimal Substructure) ve Örtüşen Alt Problemler (Overlapping Subproblems). İki şekilde uygulanır: Top-Down (Recursion + Memoization) ve Bottom-Up (Tabulation tablosu doldurma).',
        en: 'DP applies when a problem has Optimal Substructure and Overlapping Subproblems. Implemented either Top-Down (Recursion + Memoization) or Bottom-Up (iterative table filling).',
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

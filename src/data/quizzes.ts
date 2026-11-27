import type { ConceptQuiz } from '../types/atlas';

export const CONCEPT_QUIZZES: ConceptQuiz[] = [
  // Theory
  {
    nodeId: 'discrete-math',
    question: {
      tr: 'De Morgan kuralına göre `!(A && B)` ifadesinin mantıksal eşiti hangisidir?',
      en: 'By De Morgan’s law, what is logically equivalent to `!(A && B)`?',
    },
    options: [
      { tr: '`!A && !B`', en: '`!A && !B`' },
      { tr: '`!A || !B`', en: '`!A || !B`' },
      { tr: '`A || !B`', en: '`A || !B`' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'De Morgan’a göre parantez dışındaki DEĞİL içeri dağılırken `&&` operatörü `||` olur: `!A || !B`.',
      en: 'Distributing `!` flips `&&` into `||`, yielding `!A || !B`.',
    },
  },
  {
    nodeId: 'graph-theory',
    question: {
      tr: 'Ağırlıksız (her kenarın eşit olduğu) bir arkadaşlık ağında en az aktarmalı yolu hangi algoritma garanti eder?',
      en: 'In an unweighted social graph, which traversal guarantees the fewest hops?',
    },
    options: [
      { tr: 'BFS (Genişlik Öncelikli Arama)', en: 'BFS (Breadth-First Search)' },
      { tr: 'DFS (Derinlik Öncelikli Arama)', en: 'DFS (Depth-First Search)' },
      { tr: 'QuickSort', en: 'QuickSort' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'BFS düğümleri mesafe halkaları halinde gezdiği için hedefe ilk ulaştığı yol kesinlikle en az kenarlı yoldur.',
      en: 'BFS explores ring-by-ring by distance, so the first time it sees the target is guaranteed minimum hops.',
    },
  },
  {
    nodeId: 'automata',
    question: {
      tr: 'Bir sipariş sisteminde "İptal edildi" durumunun aynı anda "Kargolandı" olmasını en güvenilir nasıl engellersin?',
      en: 'What is the cleanest way to make impossible states like "Canceled & Shipped simultaneously" unreachable?',
    },
    options: [
      { tr: '5 ayrı boolean flag (`isCanceled`, `isShipped`...) tutmak', en: 'Use 5 separate boolean flags' },
      { tr: 'Tek durumlu Sonlu Durum Makinesi (FSM) kurmak', en: 'Model states with a Finite State Machine (FSM)' },
      { tr: 'Her yerde `try/catch` eklemek', en: 'Wrap UI buttons in `try/catch`' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'FSM ile sistem aynı anda yalnızca tek bir geçerli durumda bulunur ve izin verilen geçişler dışında hareket edemez.',
      en: 'An FSM enforces a single active state and explicit valid transitions.',
    },
  },

  // Programming
  {
    nodeId: 'memory-management',
    question: {
      tr: 'Fonksiyon döndüğü anda içindeki yerel değişkenlerin otomatik temizlendiği çok hızlı bellek bölgesi hangisidir?',
      en: 'Which ultra-fast memory region automatically reclaims local variables when a function returns?',
    },
    options: [
      { tr: 'Heap (Öbek)', en: 'Heap' },
      { tr: 'Stack (Yığın)', en: 'Stack' },
      { tr: 'Swap Disk', en: 'Swap Disk' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Stack bellek yalnızca tek bir pointer kaydırarak çerçeve açar ve fonksiyon bitince anında geri alır.',
      en: 'Stack memory allocates and frees frames in one pointer move on function entry/exit.',
    },
  },
  {
    nodeId: 'git-vcs',
    question: {
      tr: 'Ekip arkadaşlarınla ortak kullandığın `main` dalını neden `git rebase` ile yeniden yazmamalısın?',
      en: 'Why should you avoid running `git rebase` on a shared branch like `main`?',
    },
    options: [
      { tr: 'Commit hash’lerini yeniden yazarak diğerlerinin geçmişini çakıştırır', en: 'It rewrites commit hashes and diverges teammates’ history' },
      { tr: 'Git tüm dosyaları diskten siler', en: 'Git deletes untracked folders' },
      { tr: 'Sadece Python projelerinde çalışır', en: 'Rebase only works on Python files' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Rebase commit tarihçesini yeni hash’lerle yeniden oluşturur; bu yüzden sadece kendi özel feature dalında kullanılmalıdır.',
      en: 'Rebase produces new commit IDs—keep it to local/private feature branches.',
    },
  },
  {
    nodeId: 'rust-ownership',
    question: {
      tr: 'Rust Borrow Checker aynı veriye aynı anda kaç adet değiştirilebilir (`&mut T`) referansa izin verir?',
      en: 'How many active mutable (`&mut T`) references to the same data does Rust’s Borrow Checker allow at once?',
    },
    options: [
      { tr: 'Sınırsız', en: 'Unlimited' },
      { tr: 'En fazla 1 (exclusive)', en: 'At most 1 (exclusive)' },
      { tr: 'CPU çekirdeği kadar', en: 'One per CPU core' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Tek yazar (`&mut T`) veya çoklu okuyucu (`&T`) kuralı Data Race hatalarını derleme anında imkansız kılar.',
      en: 'Allowing either one mutable writer OR multiple immutable readers stops data races at compile time.',
    },
  },

  // DSA
  {
    nodeId: 'big-o',
    question: {
      tr: 'Bir `for` döngüsünün içinde başka bir dizide lineer arama (`array.includes()`) çağırmak toplam karmaşıklığı ne yapar?',
      en: 'Calling a linear `array.includes()` scan inside a `for` loop yields what total time complexity?',
    },
    options: [
      { tr: 'O(n)', en: 'O(n)' },
      { tr: 'O(n log n)', en: 'O(n log n)' },
      { tr: 'O(n²)', en: 'O(n²)' },
    ],
    correctIndex: 2,
    explanation: {
      tr: 'Her `n` adımda `O(n)` tarama yapıldığı için gizli bir iç içe döngü (`O(n²)`) oluşur; `Set` kullanmak `O(n)`’e düşürür.',
      en: 'Running an `O(n)` scan inside an `O(n)` loop multiplies to `O(n²)`; swap the array for a `Set` to get `O(n)`.',
    },
  },
  {
    nodeId: 'hash-tables',
    question: {
      tr: 'Milyonlarca kullanıcı ID’sini `O(1)` sürede aramak için Hash Table harikadır. Peki `WHERE age BETWEEN 20 AND 30` sorgusu için neden uygun değildir?',
      en: 'Hash Tables excel at `O(1)` exact key lookups, yet fail at `WHERE age BETWEEN 20 AND 30` range queries. Why?',
    },
    options: [
      { tr: 'Hash fonksiyonu komşu sayıları rastgele kovalara dağıtıp sıralamayı bozar', en: 'Hashing scatters nearby keys across random buckets, destroying order' },
      { tr: 'Hash Tabloları tam sayı saklayamaz', en: 'Hash Tables cannot store integers' },
      { tr: 'RAM’de çalışmazlar', en: 'Hash Tables only work on SSDs' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sıralı aralık sorguları için anahtarların sırasını koruyan **B+Tree** veya dengeli ağaçlar gerekir.',
      en: 'Range queries need ordered structures like **B+Trees** since hashing intentionally scrambles order.',
    },
  },
  {
    nodeId: 'search-sort',
    question: {
      tr: '1 milyar sıralı kayıt içinde Binary Search en fazla yaklaşık kaç karşılaştırmada sonuca ulaşır?',
      en: 'Roughly how many comparisons at most does Binary Search need in 1 billion sorted items?',
    },
    options: [
      { tr: '~30 adım (`log₂ 10⁹`)', en: '~30 steps (`log₂ 10⁹`)' },
      { tr: '~500.000 adım', en: '~500,000 steps' },
      { tr: '1.000.000 adım', en: '1,000,000 steps' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Her adımda arama alanını yarıya böldüğü için `2³⁰ > 1 milyar` olduğundan yalnızca ~30 adım sürer!',
      en: 'Halving the search space each step reaches 1 billion items in ~30 comparisons (`2³⁰ > 1B`)!',
    },
  },
  {
    nodeId: 'trees-heaps',
    question: {
      tr: 'Veritabanı indekslerinde ikili BST yerine neden her düğümde yüzlerce anahtar tutan **B+Tree** tercih edilir?',
      en: 'Why do disk databases choose wide **B+Trees** over narrow binary BSTs?',
    },
    options: [
      { tr: 'Ağaç derinliğini 3-4’e indirip yavaş SSD sayfa okumalarını en aza indirmek için', en: 'To shrink tree depth to 3–4 and minimize slow SSD page reads' },
      { tr: 'B+Tree hiç bellek kullanmadığı için', en: 'Because B+Trees use zero memory' },
      { tr: 'İkili ağaçlar sadece metin tutabildiği için', en: 'Because binary trees cannot hold strings' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Geniş dallanma (fanout) sayesinde tek bir 8 KB disk sayfasında yüzlerce yönlendirme anahtarı sığar ve ağaç çok sığ kalır.',
      en: 'High fanout packs hundreds of routing keys per 8 KB disk page, keeping disk hops tiny.',
    },
  },

  // Architecture
  {
    nodeId: 'cpu-pipeline',
    question: {
      tr: 'CPU boru hattında (Pipeline) öngörülemeyen çok sayıda `if/else` dallanması neden performansı düşürür?',
      en: 'Why do unpredictable `if/else` branches hurt pipelined CPU performance?',
    },
    options: [
      { tr: 'Tahmin yanlış çıkınca boru hattındaki yarım işler boşaltılır (Pipeline Flush)', en: 'Mispredictions force flushing in-flight speculative instructions' },
      { tr: 'CPU elektriği keser', en: 'The CPU turns off L1 cache' },
      { tr: 'SSD’ye yazma yapar', en: 'It triggers an SSD write' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Branch Misprediction yaşandığında spekülatif işlenen ~15-20 döngülük komutlar çöpe atılır.',
      en: 'Mispredicting a branch discards ~15–20 cycles of speculative pipeline work.',
    },
  },
  {
    nodeId: 'memory-hierarchy',
    question: {
      tr: 'L1 Cache erişimi ~1 nanosaniyeyse, tipik bir RAM ve NVMe SSD erişimi sırasıyla hangi mertebededir?',
      en: 'If L1 Cache access is ~1 ns, what ballpark are RAM and NVMe SSD accesses?',
    },
    options: [
      { tr: 'RAM ~80 ns, NVMe SSD ~50.000 ns (50 µs)', en: 'RAM ~80 ns, NVMe SSD ~50,000 ns (50 µs)' },
      { tr: 'İkisi de 2 ns', en: 'Both are 2 ns' },
      { tr: 'RAM daha yavaştır', en: 'RAM is slower than SSD' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'RAM L1’den ~80 kat, SSD ise RAM’den yüzlerce kat yavaştır; bu yüzden bitişik Cache Locality çok değerlidir.',
      en: 'RAM is ~80x slower than L1 cache, and SSDs are hundreds of times slower than RAM.',
    },
  },
  {
    nodeId: 'twos-complement-ieee754',
    question: {
      tr: 'Finansal sistemlerde ürün fiyatlarını veya bakiyeleri `float`/`double` yerine neden tam sayı (kuruş/cent) olarak tutarız?',
      en: 'Why do financial backends store money as integer cents instead of IEEE 754 `float`/`double`?',
    },
    options: [
      { tr: 'IEEE 754 `0.1 + 0.2` gibi ondalıkları 2’lik tabanda kesin tutamayıp yuvarlama hatası üretir', en: 'Binary IEEE 754 floats suffer rounding drift on decimals like `0.1 + 0.2`' },
      { tr: 'Float sayılar negatif olamaz', en: 'Floats cannot represent negatives' },
      { tr: 'JSON float desteklemez', en: 'JSON does not support decimals' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '`0.1` sayısı 2’lik tabanda sonsuz devirli olduğu için yuvarlanır; kuruşu tam sayı tutmak kaymayı önler.',
      en: '`0.1` repeats infinitely in binary floating point; integer cents stay 100% exact.',
    },
  },

  // OS
  {
    nodeId: 'kernel-syscalls',
    question: {
      tr: 'Bir döngü içinde her tek bayt için `write()` sistem çağrısı yapmak neden çok yavaştır?',
      en: 'Why is calling an unbuffered `write()` syscall byte-by-byte inside a loop slow?',
    },
    options: [
      { tr: 'Her çağrıda User Space <-> Kernel Space yetki geçişi (Context/Mode Switch) maliyeti ödenir', en: 'Every call pays a User <-> Kernel privilege mode switch overhead' },
      { tr: 'Kernel tek bayt yazamaz', en: 'The kernel refuses 1-byte writes' },
      { tr: 'CPU saat hızı düşer', en: 'It throttles CPU clock speed' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Buffered I/O veriyi önce User Space’te biriktirip binlerce baytı tek bir syscall’da çekirdeğe teslim eder.',
      en: 'Buffered I/O batches thousands of bytes into a single syscall transition.',
    },
  },
  {
    nodeId: 'process-thread',
    question: {
      tr: 'Google Chrome’da bir sekme çöktüğünde diğer sekmelerin açık kalmasının temel mimari sebebi nedir?',
      en: 'Why doesn’t one crashed Chrome tab bring down all your other open tabs?',
    },
    options: [
      { tr: 'Sekmeler izole sanal bellek alanına sahip ayrı OS Process’leri olarak çalışır', en: 'Tabs run in separate OS Processes with isolated virtual memory' },
      { tr: 'JavaScript tek thread olduğu için', en: 'Because JavaScript is single-threaded' },
      { tr: 'Tüm sekmeler UDP ile konuşur', en: 'Because tabs communicate via UDP' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Process’ler ayrı sanal adres alanlarına sahiptir; biri çökse diğer Process’in belleği etkilenmez.',
      en: 'Processes isolate address spaces and crash blast radii completely.',
    },
  },
  {
    nodeId: 'concurrency-deadlock',
    question: {
      tr: 'İki thread’in iki kilidi ters sırada alıp sonsuza kadar birbirini beklemesini (Deadlock) önlemenin en pratik yolu nedir?',
      en: 'What is the cleanest way to prevent two threads from deadlocking over two locks?',
    },
    options: [
      { tr: 'Tüm thread’lerin kilitleri her zaman aynı küresel sırayla (ör. önce Lock 1, sonra Lock 2) alması', en: 'Enforce a consistent global Lock Ordering (always Lock 1 before Lock 2)' },
      { tr: 'Kilitleri hiç serbest bırakmamak', en: 'Never unlock mutexes' },
      { tr: 'RAM miktarını 2 katına çıkarmak', en: 'Double system RAM' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sabit kilit sırası **Circular Wait (Döngüsel Bekleme)** şartını kırarak Deadlock’u matematiksel olarak engeller.',
      en: 'Global lock ordering breaks Circular Wait, making deadlock impossible.',
    },
  },
  {
    nodeId: 'virtual-memory',
    question: {
      tr: 'Bir programın erişmek istediği sanal bellek sayfası fiziksel RAM’de henüz yoksa oluşan olaya ne denir?',
      en: 'What happens when a process accesses a virtual memory page not currently loaded in physical RAM?',
    },
    options: [
      { tr: 'TLB Hit', en: 'TLB Hit' },
      { tr: 'Page Fault (OS sayfayı diskten/swap’tan RAM’e yükler)', en: 'Page Fault (OS traps and loads the page from disk into RAM)' },
      { tr: 'Branch Misprediction', en: 'Branch Misprediction' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Page Fault bir çökme değildir (geçerli bir sayfaysa): çekirdek sayfayı RAM’e bağlar ve komutu yeniden başlatır.',
      en: 'A valid Page Fault traps to the kernel, maps a physical frame, and resumes the instruction seamlessly.',
    },
  },
  {
    nodeId: 'containers',
    question: {
      tr: 'Linux’ta bir Docker konteynerinin "sadece kendi süreçlerini ve ağını görmesini" ve "en fazla 512 MB RAM yemesini" sağlayan iki çekirdek özelliği hangileridir?',
      en: 'Which two Linux kernel primitives isolate container visibility and cap CPU/RAM usage?',
    },
    options: [
      { tr: 'Namespaces (görünürlük) & cgroups (kaynak limiti)', en: 'Namespaces (visibility) & cgroups (resource caps)' },
      { tr: 'BIOS & Swap', en: 'BIOS & Swap' },
      { tr: 'DNS & DHCP', en: 'DNS & DHCP' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Namespaces PID/ağ/dosya ağacını izole ederken, cgroups RAM ve CPU sınırlarını uygular.',
      en: 'Namespaces isolate what a container sees; cgroups cap what it can consume.',
    },
  },

  // Networking
  {
    nodeId: 'dns',
    question: {
      tr: 'Sunucu IP’sini değiştirmeden saatler önce DNS **TTL** değerini neden düşük bir süreye (ör. 60 sn) çekeriz?',
      en: 'Why do engineers lower a domain’s DNS **TTL** (e.g., to 60s) hours before migrating servers?',
    },
    options: [
      { tr: 'Dünya çapındaki resolver önbellekleri hızlıca yenilensin ve kullanıcılar eski IP’ye takılmasın diye', en: 'So global resolver caches expire quickly and route users to the new IP' },
      { tr: 'TLS şifrelemesini hızlandırmak için', en: 'To speed up TLS encryption' },
      { tr: 'TCP port sayısını artırmak için', en: 'To increase TCP port numbers' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Yüksek TTL (ör. 24 saat) önbellekleri eski IP’de tutar; geçiş öncesi TTL’i düşürmek kesintiyi önler.',
      en: 'Long TTLs pin resolvers to the old IP; lowering TTL early makes cutovers nearly instant.',
    },
  },
  {
    nodeId: 'tcp-udp',
    question: {
      tr: 'Canlı sesli/görüntülü aramalarda (WebRTC) veya rekabetçi oyunlarda neden TCP yerine **UDP** tercih edilir?',
      en: 'Why do live voice/video calls (WebRTC) and fast-paced games prefer **UDP** over TCP?',
    },
    options: [
      { tr: 'Eski kaybolmuş 1 kareyi bekleyip tüm canlı akışı dondurmamak (HoL blocking olmaması) için', en: 'To avoid freezing live audio/frames waiting to retransmit one dropped old packet' },
      { tr: 'UDP tüm paketlerin %100 ulaşmasını garanti ettiği için', en: 'Because UDP guarantees 100% delivery' },
      { tr: 'TCP port kullanamadığı için', en: 'Because TCP does not support ports' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Gerçek zamanlı akışta 200 ms önceki kayıp ses paketini tekrar göndermek yerine yola devam etmek çok daha akıcıdır.',
      en: 'In live media, skipping a dropped millisecond packet beats stalling the real-time stream.',
    },
  },
  {
    nodeId: 'distributed-cap',
    question: {
      tr: 'Banka bakiye transferi sisteminde iki veri merkezi arasındaki ağ bağlantısı koparsa (Partition) CAP teoremine göre hangisi seçilmelidir?',
      en: 'During a network partition in a bank ledger system, which CAP tradeoff should be chosen?',
    },
    options: [
      { tr: 'CP (Tutarlılık): Çift harcamayı önlemek için azınlık tarafında yazmayı reddet', en: 'CP (Consistency): reject writes on the minority side to prevent double-spend' },
      { tr: 'AP (Erişilebilirlik): İki taraf da birbirinden habersiz bakiye düşsün', en: 'AP (Availability): allow both sides to spend independently' },
      { tr: 'Her iki sunucuyu da kapat', en: 'Format both nodes' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Finansal doğruluk için CP (quorum) şarttır; sosyal beğeni sayacı gibi alanlarda ise AP seçilebilir.',
      en: 'Ledgers require CP quorum consistency; social counters can choose AP.',
    },
  },
  {
    nodeId: 'consistent-hashing',
    question: {
      tr: '10 önbellek sunucusuna `hash(key) % 10` ile veri dağıtırken 11. sunucuyu eklersen neden büyük önbellek çöküşü olur?',
      en: 'Why does adding an 11th cache server with `hash(key) % 10` cause a massive cache miss storm?',
    },
    options: [
      { tr: 'Neredeyse tüm anahtarların `% 11` sonucu değişip yanlış sunucuya gider; Consistent Hashing bunu önler', en: 'Modulo `% 11` remaps ~90% of keys; Consistent Hashing limits movement to ~1/N' },
      { tr: 'Mod alma işlemi CPU’yu kilitler', en: 'Modulo arithmetic crashes the CPU' },
      { tr: '11 asal sayı olduğu için', en: 'Because 11 is prime' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Consistent Hashing halkasında yeni sunucu yalnızca komşusundan ~1/N kadar anahtar alır.',
      en: 'On a consistent hash ring, adding one node only moves ~1/N of keys.',
    },
  },

  // Databases
  {
    nodeId: 'relational-sql',
    question: {
      tr: '100 siparişi çektikten sonra döngü içinde her biri için ayrı `SELECT * FROM users WHERE id = ?` atmak hangi bilinen performans hatasıdır?',
      en: 'Fetching 100 orders and running 100 separate `SELECT user` queries inside a loop is known as what?',
    },
    options: [
      { tr: 'N+1 Sorgu Problemi', en: 'The N+1 Query Problem' },
      { tr: 'Stack Overflow', en: 'Stack Overflow' },
      { tr: 'Cache Stampede', en: 'Cache Stampede' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '101 ayrı ağ gidiş-gelişi yerine tek bir `JOIN` veya `WHERE id IN (...)` sorgusu atılmalıdır.',
      en: 'Replace 101 round-trips with a single `JOIN` or `WHERE id IN (...)` query.',
    },
  },
  {
    nodeId: 'db-indexing',
    question: {
      tr: '`email` sütununda B+Tree indeksi varken `WHERE LOWER(email) = ...` yazarsan genellikle ne olur?',
      en: 'What usually happens to a standard B+Tree index on `email` if you query `WHERE LOWER(email) = ...`?',
    },
    options: [
      { tr: 'Fonksiyon indeksi bozduğu için veritabanı Full Table Scan yapar (functional index yoksa)', en: 'Wrapping the column in a function bypasses the index into a Full Table Scan' },
      { tr: 'Sorgu 10 kat hızlanır', en: 'The query runs 10x faster' },
      { tr: 'Veritabanı otomatik siler', en: 'Postgres drops the table' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Ham `email` indeksli olsa da `LOWER(email)` farklı değerdir; ya veriyi küçük harf kaydet ya da Expression Index (`CREATE INDEX ON users (LOWER(email))`) aç.',
      en: 'Normalize case on write or create a functional index `ON users (LOWER(email))`.',
    },
  },
  {
    nodeId: 'acid-transactions',
    question: {
      tr: 'Elektrik kesilse bile onaylanmış (`COMMIT`) verilerin kaybolmamasını (**Durability**) veritabanları en hızlı nasıl sağlar?',
      en: 'How do databases guarantee **Durability** across crashes without flushing random disk pages on every write?',
    },
    options: [
      { tr: 'Write-Ahead Logging (WAL): Önce sıralı log dosyasına yazıp `fsync` ile mühürler', en: 'Write-Ahead Logging (WAL): append sequentially and `fsync` before acknowledging' },
      { tr: 'Her şeyi sadece RAM’de tutar', en: 'Keep everything only in RAM' },
      { tr: 'Kullanıcıdan tekrar göndermesini ister', en: 'Ask the client to retry next boot' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sıralı WAL eklemesi çok hızlıdır; çökme sonrası veritabanı WAL’ı tekrar oynatarak tüm commit’leri kurtarır.',
      en: 'Sequential WAL appends are fast and replay cleanly on crash recovery.',
    },
  },
  {
    nodeId: 'caching-redis',
    question: {
      tr: 'Çok popüler bir Redis anahtarının TTL süresi dolduğu saniye binlerce isteğin aynı anda DB’ye saldırmasına ne ad verilir?',
      en: 'What do we call thousands of requests hitting the DB at once when a hot Redis key expires?',
    },
    options: [
      { tr: 'Cache Stampede / Thundering Herd', en: 'Cache Stampede / Thundering Herd' },
      { tr: 'SQL Injection', en: 'SQL Injection' },
      { tr: 'Deadlock', en: 'Deadlock' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Çözümü: istek birleştirme (`singleflight` kilidi), erken yenileme veya TTL’e rastgele jitter eklemektir.',
      en: 'Mitigate via `singleflight` request coalescing, probabilistic early refresh, or TTL jitter.',
    },
  },

  // AI & Security
  {
    nodeId: 'cryptography',
    question: {
      tr: 'Kullanıcı parolalarını veritabanında neden düz SHA-256 yerine **Salt + Argon2id / bcrypt** ile saklamalıyız?',
      en: 'Why must passwords use **Salted Argon2id / bcrypt** instead of plain fast SHA-256?',
    },
    options: [
      { tr: 'GPU’lar saniyede milyarlarca SHA-256 dener; Salt + yavaş KDF kaba kuvvet saldırısını boğar', en: 'GPUs brute-force billions of SHA-256 hashes/sec; unique Salts + slow KDFs stop cracking' },
      { tr: 'Argon2id parolaları geri döndürebilir', en: 'Argon2id allows password decryption' },
      { tr: 'SHA-256 sayıları hash’leyemez', en: 'SHA-256 only accepts letters' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Salt aynı şifrelerin aynı hash çıkmasını önler; Argon2id bellek-yoğun yapısıyla GPU kırmayı aşırı pahalı hale getirir.',
      en: 'Salts stop rainbow tables, and memory-hard KDFs throttle GPU guessing.',
    },
  },
  {
    nodeId: 'auth-tls',
    question: {
      tr: 'Bir JWT token’ın gövdesindeki (`payload`) verileri şifrelenmemiş olmasına rağmen sunucu sahtekârlığı nasıl anlar?',
      en: 'If a standard JWT payload is only Base64-encoded (not encrypted), how does the server detect tampering?',
    },
    options: [
      { tr: '3. kısımdaki kriptografik imzayı (`HMAC` veya `EdDSA/RSA`) doğrulayarak', en: 'By verifying the cryptographic signature in the 3rd segment' },
      { tr: 'Token uzunluğunu sayarak', en: 'By checking string length' },
      { tr: 'Tarayıcı geçmişine bakarak', en: 'By inspecting browser history' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Payload değiştirildiği an imza uyuşmaz ve sunucu token’ı reddeder—ancak içine asla gizli sır yazma!',
      en: 'Any payload edit breaks the signature check—yet never put secret data inside a plain JWT.',
    },
  },
  {
    nodeId: 'machine-learning',
    question: {
      tr: 'Modelin eğitim verisinde %99.5 doğruluk alıp gerçek test verisinde %62’ye düşmesi neyi gösterir?',
      en: 'A model hitting 99.5% on Training data but only 62% on unseen Test data indicates what?',
    },
    options: [
      { tr: 'Overfitting (Model örüntüyü öğrenmek yerine eğitim verisini ezberlemiş)', en: 'Overfitting (the model memorized training noise instead of generalizing)' },
      { tr: 'Underfitting', en: 'Underfitting' },
      { tr: 'Hardware Cache Miss', en: 'Hardware Cache Miss' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Çözüm: daha fazla çeşitli veri, Regularization/Dropout, basit model veya Early Stopping.',
      en: 'Combat with more data, regularization/dropout, simpler models, or early stopping.',
    },
  },
  {
    nodeId: 'deep-learning-llm',
    question: {
      tr: 'LLM’lerin sohbet üretirken her yeni kelimede önceki tüm kelimelerin hesaplarını sıfırdan yapmasını önleyen mekanizma nedir?',
      en: 'What mechanism prevents LLMs from recomputing attention over all past tokens for every single generated word?',
    },
    options: [
      { tr: 'KV-Cache (Key/Value tensörlerini VRAM’de saklama)', en: 'KV-Cache (reusing stored Key/Value tensors in VRAM)' },
      { tr: 'DNS TTL', en: 'DNS TTL' },
      { tr: '2-Way Handshake', en: '2-Way Handshake' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'KV-Cache önceki token’ların K ve V temsillerini saklayarak adım başına üretimi `O(n²)`’den `O(n)`’e indirir.',
      en: 'KV-Cache caches past K/V tensors to avoid quadratic recomputation per decode step.',
    },
  },

  // Engineering Craft & Industry (9th Pillar)
  {
    nodeId: 'cicd-deployment',
    question: {
      tr: 'Riskli yeni bir `v2` sürümünü aynı anda tüm sunuculara basmak yerine önce **%5 Canary** ile açmanın temel avantajı nedir?',
      en: 'What is the main benefit of a **5% Canary rollout** before pushing `v2` to 100% of users?',
    },
    options: [
      {
        tr: 'Gizli bir hata varsa etki alanını (Blast Radius) %5 ile sınırlar ve anında geri alma (Rollback) sağlar',
        en: 'Caps blast radius to 5% if a bug slips through and enables instant rollback',
      },
      { tr: 'Sunucuların elektrik tüketimini sıfırlar', en: 'Eliminates all server electricity usage' },
      { tr: 'Veritabanı indeksine gerek bırakmaz', en: 'Removes the need for database indexes' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Canary yayınında `v1` sıcak beklediği için hata grafiği yükseldiği an trafik saniyeler içinde `v1`’e döndürülür.',
      en: 'Because `v1` stays running alongside the 5% canary, traffic shifts back to `v1` in seconds on any spike.',
    },
  },
  {
    nodeId: 'observability-pillars',
    question: {
      tr: '99 kullanıcı yanıtı 10 ms alıp 1 kullanıcı 4 saniye bekliyorsa, sistemdeki gerçek acıyı ortalama yerine hangi metrik yakalar?',
      en: 'If 99 requests finish in 10 ms and 1 request stalls for 4 seconds, which metric exposes the hidden user pain?',
    },
    options: [
      { tr: '`p99` Kuyruk Gecikmesi (Tail Latency)', en: '`p99` Tail Latency' },
      { tr: 'Ortalama Yanıt Süresi (Mean)', en: 'Mean Average Latency' },
      { tr: 'Toplam CPU Çekirdek Sayısı', en: 'CPU Core Count' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Ortalama (~50 ms) yanıltıcı derecede güzel görünürken `p99` (4.000 ms) en kötü %1’in yaşadığı donmayı net gösterir.',
      en: 'Averages (~50 ms) hide outliers, whereas `p99` (4,000 ms) immediately reveals the slowest 1% stall.',
    },
  },
  {
    nodeId: 'sla-slo-budget',
    question: {
      tr: 'Aylık **%99.9** ("Three Nines") erişilebilirlik hedefi bir sisteme ayda yaklaşık ne kadar kesinti (**Error Budget**) hakkı tanır?',
      en: 'Roughly how much downtime (**Error Budget**) does a **99.9%** monthly availability SLO permit?',
    },
    options: [
      { tr: 'Yaklaşık ~43 dakika / ay', en: 'Roughly ~43 minutes / month' },
      { tr: 'Tam 0 saniye', en: 'Zero seconds ever' },
      { tr: 'Haftada 3 gün', en: '3 days per week' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '30 günde 43.200 dakikanın %0.1’i ≈ 43.2 dakikadır; hiç hata harcamadıysan yeni özellikleri cesurca yayınlayabilirsin!',
      en: '0.1% of ~43,200 minutes in a month is ~43.2 minutes of safe budget for deploys and blameless learning.',
    },
  },
  {
    nodeId: 'incident-postmortem',
    question: {
      tr: 'Canlı sistem çöktüğünde **Blameless Postmortem** (suçsuz inceleme) kültürünün ilk adımı ve temel amacı nedir?',
      en: 'During and after a live outage, what is the core principle of Incident Response & Blameless Postmortems?',
    },
    options: [
      {
        tr: 'Önce Rollback ile sistemi ayağa kaldır, sonra "sistem neden izin verdi?" diyerek otomatik koruma ekle',
        en: 'Mitigate/rollback first to restore service, then add systemic guardrails without blaming individuals',
      },
      { tr: 'Hemen hatayı yapan mühendisi işten çıkar', en: 'Immediately fire whoever ran the last deploy' },
      { tr: 'Kullanıcılar fark etmeden veritabanını sil', en: 'Drop the database before users notice' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'İnsan hata yapar; sağlam mühendislik o hatayı üretim öncesi yakalayacak otomatik emniyet kemerleri inşa eder.',
      en: 'Humans inevitably make mistakes—resilient systems rely on automated guardrails, never fear.',
    },
  },
];

export const QUIZ_MAP: Record<string, ConceptQuiz> = Object.fromEntries(
  CONCEPT_QUIZZES.map((q) => [q.nodeId, q]),
);

import type { ConceptNode } from '../../../types/atlas';

export const OS_AND_NET_DEPTH3: ConceptNode[] = [
  // ================= OS (6) =================
  {
    id: 'interrupts-io',
    parentId: 'kernel-syscalls',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Kesmeler & Asenkron I/O (Interrupts, epoll & io_uring)',
      en: 'Interrupts & Async I/O (epoll & io_uring)',
    },
    shortSummary: {
      tr: 'CPU’nun "Veri geldi mi?" diye sürekli sorması (Polling) yerine iş bitince kapının çalınması (Interrupt).',
      en: 'Replacing wasteful CPU polling with hardware interrupts and scalable `epoll`/`io_uring` event loops.',
    },
    tags: ['interrupt', 'epoll', 'kqueue', 'io_uring', 'non-blocking', 'async io'],
    intuition: {
      explanation: {
        tr: 'Fırına kek koyup her 2 saniyede bir kapağı açıp "Pişti mi?" diye bakmak (**Polling**) bütün vaktini öldürür. Bunun yerine alarmı kurup (**Interrupt**) başka işini yaparsın; kek pişince alarm çalar! Linux’ta **`epoll`** ve **`io_uring`** tam olarak bunu binlerce ağ bağlantısı için aynı anda yapar.',
        en: 'Opening the oven every 2 seconds asking "Done yet?" (**Polling**) wastes your day. Setting a timer (**Interrupt**) lets you work until it rings! **`epoll`** and **`io_uring`** scale that exact idea to 100,000 concurrent sockets.',
      },
      analogy: {
        title: { tr: 'Kapıda Beklemek vs Zil Çalması', en: 'Staring at the Door vs Doorbell' },
        story: {
          tr: 'Kargoyu beklerken 2 saat kapı deliğinden bakmak Polling; kargo gelince kapı zilinin çalması Interrupt / epoll’dür.',
          en: 'Peeking out the door every second is Polling; reading a book until the doorbell rings is Interrupts / `epoll`.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Eski `select`/`poll` her çağrıda tüm soket listesini `O(n)` tarardı (C10K sorunu). Linux `epoll` (macOS `kqueue`) yalnızca hazır olan soketleri `O(1)` döner. `io_uring` ise paylaşılan ring buffer ile syscall geçişlerini de ortadan kaldırır.',
        en: 'Legacy `select()`/`poll()` scanned every socket in `O(n)` (the C10K bottleneck). `epoll` / `kqueue` notify only ready sockets in `O(1)`; `io_uring` adds shared submission/completion ring buffers for near-zero syscalls.',
      },
      tradeoffs: {
        tr: 'Non-blocking I/O tek thread ile 100k bağlantıyı yönetir; ancak callback veya ağır CPU işi araya girerse tüm olay döngüsünü tıkar.',
        en: 'Non-blocking I/O handles 100k idle/active sockets on one thread, yet any CPU-heavy block stalls everyone.',
      },
      pitfall: {
        tr: 'Asenkron bir sunucuda (Node.js/FastAPI async) dosya veya ağ için senkron (`Sync`) bir fonksiyon çağırmak Event Loop’u dondurur.',
        en: 'Calling synchronous blocking I/O inside an async `epoll`-driven server stalls every concurrent client.',
      },
    },
    examples: [
      {
        name: 'NGINX / Node.js libuv',
        category: 'High-Concurrency Servers',
        usage: {
          tr: 'Her bağlantı için thread açmadan `epoll`/`kqueue` üzerinden yüz binlerce isteği karşılar.',
          en: 'Handles hundreds of thousands of concurrent connections via `epoll`/`kqueue`.',
        },
      },
      {
        name: 'TigerBeetle / Modern Rust (`tokio-uring`)',
        category: 'Ultra-Low Latency',
        usage: {
          tr: 'Disk ve ağ işlerini `io_uring` ile sıfır bekleme ve en az syscall ile işler.',
          en: 'Runs disk & socket queues through `io_uring` rings with minimal kernel transitions.',
        },
      },
    ],
    prerequisites: ['kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'event-loop-async',
        relation: { tr: 'Event Loop altyapısı OS `epoll`/`kqueue` bildirimlerini dinler', en: 'Event loops listen directly to OS `epoll`/`kqueue` readiness' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Blocking / Polling (Eski)', en: 'Blocking / Polling' },
      rightTitle: { tr: 'Interrupt / epoll / io_uring', en: 'Interrupt / epoll / io_uring' },
      rows: [
        {
          aspect: { tr: 'Bekleme Şekli', en: 'Waiting Model' },
          left: { tr: 'Thread donar veya sürekli sorar', en: 'Thread blocks or busy-polls' },
          right: { tr: 'Sadece hazır soketlerde uyanır', en: 'Kernel wakes loop only on ready I/O' },
        },
        {
          aspect: { tr: '100.000 Bağlantı', en: '100k Connections' },
          left: { tr: 'RAM ve context switch ile çöker', en: 'Exhausts RAM & thread scheduler' },
          right: { tr: 'Birkaç thread ile rahatça taşır', en: 'Handled smoothly on a few threads' },
        },
      ],
    },
  },
  {
    id: 'filesystems-inodes',
    parentId: 'kernel-syscalls',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Dosya Sistemleri & Inode Yapısı (Filesystems & Inodes)',
      en: 'Filesystems, Inodes & Journaling',
    },
    shortSummary: {
      tr: 'Dosyaların diskte isimle değil `Inode` numarasıyla nasıl tutulduğu, Hard/Soft Link farkı ve elektrik kesintisi koruması.',
      en: 'How disks track files via Inode numbers, hard vs soft links, and crash-safe journaling.',
    },
    tags: ['filesystem', 'inode', 'ext4', 'apfs', 'symlink', 'hard link', 'journaling'],
    intuition: {
      explanation: {
        tr: 'Bilgisayarında `rapor.pdf` adını verdiğin dosya, diskte aslında adıyla değil bir **Inode numarasıyla** (ör. `#48219`) saklanır! Klasör dediğimiz şey sadece "İsim -> Inode No" eşleştiren küçük bir listedir. Bu yüzden bir dosyayı başka klasöre taşıdığında (aynı diskte) 10 GB dosya bile 1 milisaniyede taşınır—sadece isim listesi güncellenir!',
        en: 'On Linux/macOS, `report.pdf` is actually tracked by an **Inode number** (e.g. `#48219`), not its filename! Folders are just tiny tables mapping `Name -> Inode`. That is why moving a 10 GB file on the same drive finishes in 1 millisecond—only the directory entry changes!',
      },
      analogy: {
        title: { tr: 'Kitap Kodu vs Raf Etiketi', en: 'ISBN Number vs Shelf Label' },
        story: {
          tr: 'Hard Link aynı kitaba (Inode) iki farklı raf etiketi yapıştırmaktır; birini silsen bile kitap durur. Symlink (kısayol) ise "Kitap şu rafta" yazan bir yönlendirme kartıdır—asıl kitap silinirse kart boşa çıkar!',
          en: 'A **Hard Link** puts two labels on the same physical book (Inode); delete one label and the book survives. A **Symlink** is just a pointer card saying "look over there"—delete the original and it breaks!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Inode dosya boyutunu, izinlerini (`chmod`), zaman damgalarını ve SSD blok adreslerini tutar (dosya adını değil!). **Journaling** (ext4) veya **Copy-on-Write** (ZFS, Btrfs, APFS) dosya işlemi sırasında fiş çekilirse dosya sisteminin bozulmasını önler.',
        en: 'An Inode stores permissions, timestamps, size, and block pointers (never the filename). **Journaling** (ext4) or **Copy-on-Write** (APFS, ZFS, Btrfs) prevents filesystem corruption on sudden power loss.',
      },
      tradeoffs: {
        tr: 'Journaling yazmalarda ekstra metadata yazar ama `fsck` ile saatlerce disk taramayı önler. Çok fazla 1 KB’lık küçük dosya oluşturmak diskin %30’u doluyken bile **Inode tükenmesine** yol açabilir.',
        en: 'Journaling adds tiny metadata writes to prevent hours-long crash recovery. Millions of tiny files can exhaust Inodes even with gigabytes free.',
      },
      pitfall: {
        tr: 'Çalışan bir servisin açık log dosyasını `rm` ile silmek, proses hâlâ o Inode’u açık tuttuğu için disk alanını **boşaltmaz**—proses kapanana veya dosya truncate edilene kadar disk dolu kalır!',
        en: 'Running `rm` on an open log file removes its directory link, yet the kernel keeps the disk blocks allocated until the process closes that file descriptor!',
      },
    },
    examples: [
      {
        name: 'Docker OverlayFS Layers',
        category: 'Containers',
        usage: {
          tr: 'Salt okunur imaj katmanlarını altta paylaşırken yalnızca değişen dosyaları Copy-on-Write üst katmana yazar.',
          en: 'Unions read-only image layers with a writable CoW upper layer using filesystem primitives.',
        },
      },
      {
        name: 'ext4 / APFS / NTFS',
        category: 'OS Storage',
        usage: {
          tr: 'Linux, macOS ve Windows dosya hiyerarşisini ve anlık snapshot’ları yönetir.',
          en: 'Manages OS file hierarchies, permissions, and crash-safe snapshots.',
        },
      },
    ],
    prerequisites: ['kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'wal-recovery',
        relation: { tr: 'Dosya sistemi Journaling mantığı veritabanı WAL ile aynı ilkedir', en: 'Filesystem journaling mirrors database Write-Ahead Logging' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'dir', label: { tr: 'Klasör (/docs/a.txt -> #42)', en: 'Dir (/docs/a.txt -> #42)' } },
        { id: 'ino', label: { tr: 'Inode #42 (İzin, Boyut)', en: 'Inode #42 (Meta)' } },
        { id: 'blk', label: { tr: 'Disk Veri Blokları', en: 'SSD Data Blocks' } },
      ],
      edges: [
        { id: 'fs1', from: 'dir', to: 'ino' },
        { id: 'fs2', from: 'ino', to: 'blk' },
      ],
      steps: [
        {
          label: { tr: '1. İsimden Inode’a', en: '1. Name to Inode' },
          description: { tr: 'Klasör tablosu `a.txt` adını Inode `#42` numarasına çevirir.', en: 'Directory entry resolves filename `a.txt` to Inode `#42`.' },
          activeNodeIds: ['dir'],
        },
        {
          label: { tr: '2. Metadata & Yetki', en: '2. Metadata Check' },
          description: { tr: 'Kernel Inode `#42`’deki okuma iznini doğrular ve veri blok adreslerini alır.', en: 'Kernel verifies permissions inside Inode `#42` and locates block pointers.' },
          activeNodeIds: ['ino'],
          activeEdgeIds: ['fs1'],
        },
        {
          label: { tr: '3. Blokları Oku', en: '3. Read Disk Blocks' },
          description: { tr: 'SSD’den yalnızca ilgili veri blokları Page Cache’e okunur.', en: 'Actual file bytes are read from those blocks into OS Page Cache.' },
          activeNodeIds: ['blk'],
          activeEdgeIds: ['fs2'],
        },
      ],
    },
  },
  {
    id: 'event-loop-async',
    parentId: 'process-thread',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Event Loop & Asenkron Programlama (Async/Await)',
      en: 'Event Loop & Async/Await Concurrency',
    },
    shortSummary: {
      tr: 'Tek bir ana işçiyle bekleme sürelerini (ağ, DB) boşa harcamadan binlerce işi dönüşümlü yürütme modeli.',
      en: 'Interleaving thousands of I/O-bound tasks on a single thread without blocking.',
    },
    tags: ['event loop', 'async', 'await', 'promise', 'nodejs', 'asyncio', 'concurrency'],
    intuition: {
      explanation: {
        tr: 'Tek bir garson aynı anda 20 masaya bakabilir: 1. masanın siparişini mutfağa verir, yemek pişerken boş durup masanın başında beklemez—2., 3., 4. masanın siparişini alır; mutfak zili çaldığı an (Promise/Future çözülünce) yemeği 1. masaya götürür. İşte `async/await` ve **Event Loop** budur!',
        en: 'One waiter easily serves 20 tables: send Table 1’s order to the kitchen, don’t stand frozen by the stove—take orders from Tables 2, 3, and 4, and deliver Table 1’s plate as soon as the kitchen bell rings. That is the **Event Loop**!',
      },
      analogy: {
        title: { tr: 'Zeki Tek Garson (Concurrency ≠ Parallelism)', en: 'One Nimble Waiter (Concurrency vs Parallelism)' },
        story: {
          tr: 'Tek garson birden çok masayı dönüşümlü idare ederse bu **Concurrency (Eşzamanlılık)**tır; mutfağa 4 garson daha alırsan bu **Parallelism (Paralellik)**tir.',
          en: 'One waiter juggling 20 tables is **Concurrency**; hiring 4 waiters working simultaneously is **Parallelism**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Call Stack boşaldığında Event Loop önce **Microtask Queue**’yu (`Promise.then`, `await` devamları), ardından **Macrotask / Timer Queue**’yu ve OS `epoll` I/O olaylarını tüketir. Cooperative Multitasking modelidir: bir görev `await` diyerek sırayı bırakana kadar kimse onu kesemez.',
        en: 'Once the Call Stack clears, the Event Loop drains the **Microtask Queue** (`Promise.then` / `await` continuations), then polls timers and OS `epoll` I/O callbacks. Because it is cooperative, tasks must `await` or yield voluntarily.',
      },
      tradeoffs: {
        tr: 'I/O ağırlıklı işlerde (API gateway, chat, DB proxy) çok az RAM ve sıfır kilit hatasıyla harika ölçeklenir; CPU ağırlıklı işlerde (şifreleme, video, ağır JSON) mutlaka Worker Thread’e atılmalıdır.',
        en: 'Ideal for I/O-heavy APIs with minimal RAM and zero mutex locks; CPU-heavy loops must offload to Worker Threads/Processes.',
      },
      pitfall: {
        tr: 'JS/Python async sunucuda `JSON.parse(50MB)` veya `bcrypt` gibi ağır senkron iş yapmak Event Loop’u saniyelerce dondurur ve sağlık kontrollerini (Health Check) düşürür.',
        en: 'Running heavy CPU loops (`bcrypt`, giant regex/JSON parsing) on the main Event Loop blocks all other requests.',
      },
    },
    examples: [
      {
        name: 'Node.js / Deno / Bun',
        category: 'Web Runtimes',
        usage: {
          tr: 'Tek Event Loop + libuv thread havuzuyla yüksek eşzamanlı API’ler çalıştırır.',
          en: 'Drives high-concurrency web APIs on a non-blocking JS Event Loop.',
        },
      },
      {
        name: 'Python FastAPI (asyncio) / Rust Tokio',
        category: 'Backend Frameworks',
        usage: {
          tr: '`async/await` coroutine state machine’leriyle veritabanı ve HTTP çağrılarını beklerken CPU’yu verimli tutar.',
          en: 'Compiles `async/await` functions into zero-overhead coroutine state machines.',
        },
      },
    ],
    prerequisites: ['process-thread', 'stack-queue'],
    crossLinks: [
      {
        targetId: 'interrupts-io',
        relation: { tr: 'Event Loop bekleyen ağ olaylarını OS `epoll`/`kqueue` üzerinden alır', en: 'Event loops consume ready sockets from OS `epoll`/`kqueue`' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'stack', label: { tr: 'Call Stack', en: 'Call Stack' } },
        { id: 'io', label: { tr: 'OS / Web APIs (`await`)', en: 'OS / Web APIs (`await`)' } },
        { id: 'micro', label: { tr: 'Microtask Queue', en: 'Microtask Queue' } },
        { id: 'loop', label: { tr: 'Event Loop', en: 'Event Loop' } },
      ],
      edges: [
        { id: 'ev1', from: 'stack', to: 'io', label: { tr: 'başlat', en: 'start async' } },
        { id: 'ev2', from: 'io', to: 'micro', label: { tr: 'hazır!', en: 'resolved!' } },
        { id: 'ev3', from: 'micro', to: 'loop' },
        { id: 'ev4', from: 'loop', to: 'stack', label: { tr: 'Stack boşsa çalıştır', en: 'push when empty' } },
      ],
      steps: [
        {
          label: { tr: '1. Beklemeyi Devret', en: '1. Offload Wait' },
          description: { tr: '`await fetch()` geldiğinde ağ isteği OS’e bırakılır; Stack diğer kodlara devam eder.', en: '`await fetch()` hands I/O to the OS so the stack stays unblocked.' },
          activeNodeIds: ['stack', 'io'],
          activeEdgeIds: ['ev1'],
        },
        {
          label: { tr: '2. Kuyruğa Al', en: '2. Enqueue Continuation' },
          description: { tr: 'Veri geldiğinde devam kodu Microtask Queue’ya yerleşir.', en: 'Once data arrives, the `await` continuation enters the Microtask Queue.' },
          activeNodeIds: ['micro'],
          activeEdgeIds: ['ev2'],
        },
        {
          label: { tr: '3. Geri Al & Yürüt', en: '3. Loop Dispatch' },
          description: { tr: 'Event Loop Stack’in boşaldığını görünce kuyruktaki devam kodunu Stack’e alır.', en: 'When Call Stack empties, Event Loop moves the microtask onto the stack.' },
          activeNodeIds: ['loop', 'stack'],
          activeEdgeIds: ['ev3', 'ev4'],
        },
      ],
    },
  },
  {
    id: 'mutex-semaphore-atomic',
    parentId: 'concurrency-deadlock',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Mutex, Semaphore & Atomik İşlemler (Locks Lab)',
      en: 'Mutex, Semaphore, Atomics & Deadlock Lab',
    },
    shortSummary: {
      tr: 'Aynı kaynağa erişen thread’leri senkronize eden kilit çeşitleri ve interaktif Deadlock laboratuvarı.',
      en: 'Synchronization primitives (Mutex, Semaphore, CAS Atomics) and interactive Deadlock lab.',
    },
    tags: ['mutex', 'semaphore', 'atomic', 'cas', 'deadlock', 'lock', 'kilitlenme'],
    intuition: {
      explanation: {
        tr: '**Mutex** tek kişilik tuvalet anahtarı gibidir: içeride kim varsa kilidi sadece o açar. **Semaphore** ise "içeride en fazla 5 araba olabilir" diyen otopark bariyeridir. **Atomics (CAS)** ise kilit bile almadan donanımın tek nefeste "değer hâlâ 10 ise 11 yap" demesidir!',
        en: 'A **Mutex** is a single-key bathroom—only the holder unlocks it. A **Semaphore** is a parking gate counting up to `N` cars. **Atomics (CAS)** skip locks entirely by letting the CPU swap a value in one uninterruptible instruction!',
      },
      analogy: {
        title: { tr: 'Tek Anahtar vs N Kişilik Bilet vs Anlık Takas', en: 'Single Key vs N Permits vs Instant Swap' },
        story: {
          tr: '1 kişilik toplantı odası **Mutex**, 10 bağlantılık DB havuzu **Semaphore**, çetele tahtasına anlık +1 çizmek **Atomic**tir.',
          en: 'A 1-person booth is a **Mutex**; a 10-slot DB pool is a **Semaphore**; a hardware clicker counter is an **Atomic**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Spinlock kısa beklemelerde context switch yapmaz ama CPU yakar; OS Mutex bekleyen thread’i uyutur (futex). Lock-free yapılar donanım `Compare-And-Swap (CAS)` komutunu kullanır. Çoklu kilitlerde **Lock Ordering** Deadlock’u matematiksel olarak imkansız kılar.',
        en: 'Modern OS mutexes (`futex`) spin briefly then sleep threads in kernel queues. Lock-free counters rely on hardware `CAS`. Enforcing a strict global **Lock Ordering** breaks Circular Wait and prevents Deadlocks.',
      },
      tradeoffs: {
        tr: 'Atomik/Lock-Free yapılar kilit çekişmesi altında ölçeklenir ama karmaşık veri yapılarında ABA problemi gibi ince hatalara açıktır; çoğu iş için temiz Mutex/Channel daha güvenlidir.',
        en: 'Lock-free CAS scales under contention yet is notoriously subtle (ABA problem); Mutexes or message channels are safer defaults.',
      },
      pitfall: {
        tr: 'Lock tutarken yavaş bir ağ isteği (HTTP/DB) atmak tüm diğer thread’lerin o kilidin arkasında kuyruk olup sistemi felç etmesine yol açar.',
        en: 'Holding a Mutex across a network or disk I/O call stalls every waiting thread behind it.',
      },
    },
    examples: [
      {
        name: 'Database Connection Pools (PgBouncer)',
        category: 'Semaphores',
        usage: {
          tr: 'Aynı anda veritabanına açılan aktif bağlantı sayısını Semaphore izniyle sınırlar.',
          en: 'Caps max concurrent database connections using a counting Semaphore.',
        },
      },
      {
        name: 'Go Channels / Rust `std::sync::atomic`',
        category: 'Concurrency',
        usage: {
          tr: 'Sayaçlarda `AtomicUsize`, koordinasyonda kanal veya Mutex kullanır.',
          en: 'Combines hardware atomics for counters with mutexes/channels for state.',
        },
      },
    ],
    prerequisites: ['concurrency-deadlock'],
    crossLinks: [
      {
        targetId: 'isolation-mvcc',
        relation: { tr: 'Veritabanları satır kilitleri ve MVCC ile yarış koşullarını çözer', en: 'Databases combine row locks and MVCC to isolate transactions' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'deadlock',
    },
  },
  {
    id: 'page-table-tlb',
    parentId: 'virtual-memory',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Page Table, TLB & Page Fault (Canlı Simülatör)',
      en: 'Page Tables, TLB & Page Fault Simulator',
    },
    shortSummary: {
      tr: 'Sanal bellek adreslerinin donanım TLB önbelleği ve Page Table üzerinden fiziksel RAM’e çevrilme mekaniği.',
      en: 'How the CPU MMU translates virtual addresses via the TLB cache, Page Table, and Page Faults.',
    },
    tags: ['tlb', 'page table', 'page fault', 'mmu', 'virtual memory', 'hugepages'],
    intuition: {
      explanation: {
        tr: 'Her bellek okumasında RAM’deki büyük adres defterine (Page Table) bakmak hızı yarı yarıya düşürürdü! Bu yüzden CPU içinde son kullanılan çevirileri tutan süper hızlı minik bir **TLB** önbelleği vardır: TLB’de varsa **1 ns**, RAM’deki defterde varsa **80 ns**, diskteyse **Page Fault (50.000 ns)**!',
        en: 'Walking a RAM Page Table on every memory read would halve CPU speed! So the CPU caches recent translations in an ultra-fast **TLB**: TLB Hit (~1 ns), Page Table Walk (~80 ns), or SSD Page Fault (~50,000 ns)!',
      },
      analogy: {
        title: { tr: 'Hızlı Arama Tuşları vs Kalın Rehber', en: 'Speed Dial vs Thick Phonebook' },
        story: {
          tr: 'En son aradığın 4 arkadaşın numarası **Hızlı Arama (TLB)** tuşunda durur (1 saniye). Orada yoksa kalın **Rehbere (Page Table)** bakarsın; o da boşsa arşivden (SSD) getirtirsin.',
          en: 'Your last 4 contacts sit on **Speed Dial (TLB)**. Miss that and you flip the **Phonebook (Page Table)**; miss RAM and you haul it from the **Warehouse (SSD)**.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '64-bit x86/ARM sistemler belleği 4-seviyeli (4 KB sayfa) Radix Page Table ağaçlarıyla haritalar. Büyük veri tabanları TLB’ye daha çok alan sığsın diye 2 MB’lık **HugePages** kullanır; aksi halde TLB Thrashing oluşur.',
        en: '64-bit CPUs use 4-level radix Page Tables over 4 KB pages. Databases enable 2 MB **HugePages** so the fixed-size TLB covers gigabytes of memory without constant TLB misses.',
      },
      complexityOrMetrics: {
        tr: 'TLB Hit: ~1 ns | Page Table Walk (4-level): ~80 ns | Disk Page Fault: ~50,000+ ns',
        en: 'TLB Hit: ~1 ns | Page Table Walk: ~80 ns | Disk Page Fault: ~50,000+ ns',
      },
      tradeoffs: {
        tr: 'Çok seviyeli Page Table boş sanal adresler için hiç RAM harcamaz; ancak her TLB Miss’te 4 kata kadar ekstra bellek erişimi yaptırır.',
        en: 'Multi-level page tables save RAM on sparse address spaces, at the cost of up to 4 memory hops per TLB miss.',
      },
      pitfall: {
        tr: 'Büyük JVM veya PostgreSQL sunucularında HugePages ve `vm.swappiness` ayarını yapmamak rastgele TLB/Page Fault gecikme sıçramalarına yol açar.',
        en: 'Skipping HugePages or leaving aggressive swap enabled on high-RAM databases triggers unpredictable latency spikes.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL / Oracle HugePages',
        category: 'Databases',
        usage: {
          tr: 'Onlarca gigabaytlık Shared Buffers alanını 2 MB sayfalarla TLB’de tutar.',
          en: 'Maps gigabytes of Shared Buffers using 2 MB HugePages to slash TLB misses.',
        },
      },
      {
        name: 'Lazy Memory Allocation (`malloc`)',
        category: 'OS Kernel',
        usage: {
          tr: '`malloc(1GB)` dediğinde Linux hemen 1 GB fiziksel RAM vermez; sayfaya ilk dokunduğun an Minor Page Fault ile bağlar.',
          en: 'Allocates virtual pages lazily and backs them with physical RAM frames only on first write.',
        },
      },
    ],
    prerequisites: ['virtual-memory'],
    crossLinks: [
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'TLB, Page Table çevirileri için özelleşmiş L1 hızında bir cache’tir', en: 'The TLB is a dedicated L1-speed cache for address translations' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'virtual-memory',
    },
  },
  {
    id: 'linux-namespaces-cgroups',
    parentId: 'containers',
    pillarId: 'os',
    depth: 3,
    title: {
      tr: 'Linux Namespaces, cgroups & OverlayFS',
      en: 'Linux Namespaces, cgroups & OverlayFS',
    },
    shortSummary: {
      tr: 'Docker konteynerlerinin arkasındaki gerçek çekirdek sihirleri: görünürlük izolasyonu, kaynak limiti ve katmanlı disk.',
      en: 'The three Linux kernel building blocks powering every Docker and Kubernetes container.',
    },
    tags: ['namespaces', 'cgroups', 'overlayfs', 'docker', 'linux', 'oomkill'],
    intuition: {
      explanation: {
        tr: 'Bir Linux bilgisayarın içinde "Docker konteyneri" diye özel bir donanım yoktur! Çekirdek sadece üç basit kural uygular: 1) **Namespaces**: "Sadece kendi PID’lerini ve dosyalarını gör" (gözlük takar). 2) **cgroups**: "En fazla 512 MB RAM ve 1 CPU çekirdeği yakabilirsin" (sayaç koyar). 3) **OverlayFS**: "Ortak temel imajı okunur paylaş, sadece kendi değişikliğini üst kata yaz."',
        en: 'There is no "container chip" in Linux—just three kernel tricks: **Namespaces** limit what a process can *see* (private PIDs, network, mounts); **cgroups** cap what it can *consume* (max CPU & RAM); **OverlayFS** shares read-only base layers while writing diffs to a thin top layer.',
      },
      analogy: {
        title: { tr: 'At Gözlüğü + Elektrik Sayacı + Şeffaf Asetat', en: 'Blinders + Utility Meter + Tracing Paper' },
        story: {
          tr: '**Namespace** komşunun dairesini görmeni engelleyen duvar, **cgroup** sigortayı attıran elektrik limiti, **OverlayFS** ise ortak haritanın üstüne serdiğin şeffaf not kâğıdıdır.',
          en: '**Namespaces** are walls hiding neighbors, **cgroups** are circuit breakers capping power, and **OverlayFS** is tracing paper layered over a shared blueprint.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Başlıca Namespaces: `pid`, `net`, `mnt`, `uts`, `ipc`, `user`. `cgroups v2` bellek limitini aşan konteyneri `OOMKilled (Exit 137)` ile sonlandırır; CPU limitini ise CFS kota periyotlarıyla kısıtlar (CPU throttling).',
        en: 'Key Namespaces isolate `pid`, `net`, `mnt`, `uts`, `ipc`, and `user`. `cgroups v2` enforces hard RAM limits (`OOMKilled` exit code 137) and CPU quota throttling.',
      },
      tradeoffs: {
        tr: 'Katmanlı imajlar disk ve indirme süresinden büyük tasarruf sağlar; ancak konteyner içinde yoğun geçici dosya yazmak OverlayFS üzerinde ek maliyet yaratır (Volume kullanılmalıdır).',
        en: 'Layered OverlayFS saves gigabytes across images, yet heavy ephemeral writes inside containers belong on mounted Volumes.',
      },
      pitfall: {
        tr: 'Konteyner içindeki uygulamanın `os.cpus()` veya `/proc/meminfo`’ya bakıp fiziksel host makinenin 64 GB RAM’ini görmesi ve cgroup limitini (ör. 512 MB) aşıp `OOMKilled` yemesi.',
        en: 'Apps reading host `/proc/meminfo` instead of cgroup limits allocate too much memory and crash with `OOMKilled (137)`.',
      },
    },
    examples: [
      {
        name: 'Kubernetes Pod Limits',
        category: 'Orchestration',
        usage: {
          tr: 'Her Pod’un `resources.limits` değerini doğrudan Linux `cgroups` dosya sistemine yazar ve aynı Pod içindeki konteynerlere ortak `net` Namespace verir.',
          en: 'Translates Pod `limits` to `cgroups` and shares one `net` namespace across sidecar containers.',
        },
      },
      {
        name: 'Rootless Containers (Podman)',
        category: 'Security',
        usage: {
          tr: '`user` Namespace ile konteyner içinde `root` görünen işlemi host makinede sıradan yetkisiz kullanıcı olarak çalıştırır.',
          en: 'Maps container UID 0 (`root`) to an unprivileged host UID via User Namespaces.',
        },
      },
    ],
    prerequisites: ['containers'],
    crossLinks: [
      {
        targetId: 'filesystems-inodes',
        relation: { tr: 'OverlayFS katmanlı dosya sistemi ve Inode kopyalama üzerine kuruludur', en: 'OverlayFS merges filesystem directories with Copy-on-Write' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'img', label: { tr: 'Dockerfile Katmanları (OverlayFS)', en: 'Image Layers (OverlayFS)' } },
        { id: 'ns', label: { tr: 'Namespaces (İzole Görünüm)', en: 'Namespaces (Isolated View)' } },
        { id: 'cg', label: { tr: 'cgroups (CPU / RAM Limiti)', en: 'cgroups (CPU / RAM Cap)' } },
      ],
      edges: [
        { id: 'cn1', from: 'img', to: 'ns' },
        { id: 'cn2', from: 'ns', to: 'cg' },
      ],
      steps: [
        {
          label: { tr: '1. Dosya Sistemini Bağla', en: '1. Mount Layers' },
          description: { tr: 'Salt okunur imaj katmanları ve ince yazılabilir üst katman birleşir.', en: 'Read-only base layers + thin writable layer mount via OverlayFS.' },
          activeNodeIds: ['img'],
        },
        {
          label: { tr: '2. Görünürlüğü İzole Et', en: '2. Isolate View' },
          description: { tr: 'PID=1 süreci sadece kendi konteyner ağını ve işlemlerini görür.', en: 'Namespaces give PID 1 its own private process tree and virtual network.' },
          activeNodeIds: ['ns'],
          activeEdgeIds: ['cn1'],
        },
        {
          label: { tr: '3. Kaynakları Sınırla', en: '3. Cap Resources' },
          description: { tr: 'cgroups komşu konteynerlerin CPU ve RAM’ini çalmasını engeller.', en: 'cgroups prevent noisy neighbors from starving the host.' },
          activeNodeIds: ['cg'],
          activeEdgeIds: ['cn2'],
        },
      ],
    },
  },

  // ================= NETWORKING (7) =================
  {
    id: 'ip-nat-subnetting',
    parentId: 'osi-tcpip',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'IP Adresleme, CIDR & NAT (Ev Ağından İnternete)',
      en: 'IP Addressing, CIDR Subnetting & NAT',
    },
    shortSummary: {
      tr: '`192.168.1.5` özel adresli ev cihazlarının tek bir genel IP üzerinden dünyayla nasıl konuştuğu.',
      en: 'How private `192.168.x.x` devices share one public IP via CIDR subnets and NAT routers.',
    },
    tags: ['ip', 'cidr', 'subnet', 'nat', 'ipv4', 'ipv6', 'router'],
    intuition: {
      explanation: {
        tr: 'Dünyada sadece 4.3 milyar IPv4 adresi var ama 20+ milyar cihaz internete bağlı! Bunu **NAT (Ağ Adres Çevirisi)** ile çözdük: evindeki veya ofisindeki tüm cihazlar `192.168.x.x` gibi **Özel (Private)** dahili numaralar alır; modeminiz (Router) ise tüm aileyi tek bir **Genel (Public)** IP adresi arkasından dışarı çıkarır!',
        en: 'Only 4.3 billion IPv4 addresses exist for 20+ billion devices! **NAT** solves this: every device inside your home gets a private internal number (`192.168.x.x`), and your router translates all outbound traffic behind one shared public IP!',
      },
      analogy: {
        title: { tr: 'Şirket Santrali ve Dahili Hatlar', en: 'Office Switchboard & Extensions' },
        story: {
          tr: 'Şirketin dışarıdaki tek telefon numarası Public IP’dir; içerideki herkesin 101, 102 diye dahili numarası (Private IP) vardır. Santral (NAT) kimin dışarıyı aradığını not edip gelen cevabı doğru dahiliye aktarır.',
          en: 'A company shares one public phone number while staff use private extensions (101, 102). The switchboard (NAT) tracks outbound calls and routes replies back to the right desk.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**CIDR** (`10.0.0.0/24`) ilk 24 bitin ağ öneki, kalan 8 bitin (`2^8 - 2 = 254` cihaz) host adresi olduğunu belirtir. NAT gelen cevabı ayırt etmek için Port numaralarını eşler (**PAT / NAT Table**). Bulut ağlarında (AWS VPC) Public/Private subnet ayrımı doğrudan CIDR ve NAT Gateway ile kurulur.',
        en: '**CIDR** (`10.0.0.0/24`) splits network prefix bits from host bits (`254` usable hosts). Routers use **PAT** (port mapping in a NAT table) to multiplex thousands of private connections onto one public IP; **IPv6** eliminates NAT needs with 128-bit addresses.',
      },
      tradeoffs: {
        tr: 'NAT IPv4 kıtlığını çözdü ve iç ağı varsayılan olarak dış bağlantılara kapattı; ama iki NAT arkasındaki cihazın doğrudan Peer-to-Peer (WebRTC) bağlanmasını zorlaştırır (STUN/TURN gerekir).',
        en: 'NAT saves IPv4 addresses and hides LAN hosts, yet breaks direct P2P connections—forcing WebRTC to use STUN/TURN traversal.',
      },
      pitfall: {
        tr: 'Bulut VPC kurarken `/16` yerine çok küçük `/28` subnet açmak kısa sürede Kubernetes Pod veya RDS IP adreslerinin tükenmesine neden olur.',
        en: 'Sizing cloud VPC subnets too small (`/28`) quickly exhausts available IPs when autoscaling Kubernetes pods.',
      },
    },
    examples: [
      {
        name: 'AWS VPC / Kubernetes Pod Networking',
        category: 'Cloud Architecture',
        usage: {
          tr: 'Veritabanlarını internete kapalı Private Subnet’e (`10.0.2.0/24`), Load Balancer’ları Public Subnet’e koyar.',
          en: 'Isolates databases in Private CIDR subnets while keeping Load Balancers in Public subnets.',
        },
      },
      {
        name: 'WebRTC STUN / TURN',
        category: 'Real-Time Media',
        usage: {
          tr: 'Ev modemlerindeki NAT duvarlarını aşarak iki telefon arasında görüntülü görüşme kurar.',
          en: 'Traverses home NAT routers to establish direct peer-to-peer video calls.',
        },
      },
    ],
    prerequisites: ['osi-tcpip'],
    crossLinks: [
      {
        targetId: 'trie-prefix-tree',
        relation: { tr: 'CIDR yönlendirme tabloları Radix Trie ile en uzun öneki seçer', en: 'CIDR routing tables resolve longest prefixes via Radix Tries' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'lan', label: { tr: 'Telefon (192.168.1.5:5201)', en: 'Phone (192.168.1.5:5201)' } },
        { id: 'nat', label: { tr: 'NAT Router (Çeviri Tablosu)', en: 'NAT Router (Mapping)' } },
        { id: 'pub', label: { tr: 'Sunucu (88.241.x.x:40001)', en: 'Server sees 88.241.x.x:40001' } },
      ],
      edges: [
        { id: 'na1', from: 'lan', to: 'nat' },
        { id: 'na2', from: 'nat', to: 'pub' },
      ],
      steps: [
        {
          label: { tr: '1. Yerel İstek', en: '1. Private Packet' },
          description: { tr: 'Telefon yerel ağda kendi özel IP’sinden paket çıkarır.', en: 'Phone emits packet from private LAN IP `192.168.1.5`.' },
          activeNodeIds: ['lan'],
        },
        {
          label: { tr: '2. NAT Tablosuna Yaz', en: '2. Translate & Map Port' },
          description: { tr: 'Router `192.168.1.5:5201 <-> Public:40001` kaydını tabloya yazar ve kaynak IP’yi değiştirir.', en: 'Router records `192.168.1.5:5201 <-> Public:40001` and rewrites packet headers.' },
          activeNodeIds: ['nat'],
          activeEdgeIds: ['na1'],
        },
        {
          label: { tr: '3. Yanıt Doğru Cihaza Döner', en: '3. Reverse Lookup' },
          description: { tr: 'Sunucu cevabı `:40001` portuna yollar; NAT tabloya bakıp telefona teslim eder.', en: 'Reply returns to `:40001`; NAT maps it straight back to the phone.' },
          activeNodeIds: ['pub', 'lan'],
          activeEdgeIds: ['na2'],
        },
      ],
    },
  },
  {
    id: 'dns-records-anycast',
    parentId: 'dns',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'DNS Kayıt Türleri & Anycast Yönlendirme',
      en: 'DNS Record Types & Anycast Routing',
    },
    shortSummary: {
      tr: '`A`, `AAAA`, `CNAME`, `MX`, `TXT` kayıtlarının ne işe yaradığı ve tek IP’nin dünyada 300 şehirde nasıl yaşadığı.',
      en: 'Inside `A`/`CNAME`/`MX`/`TXT` records and how Anycast routes users to the nearest edge server.',
    },
    tags: ['dns', 'a record', 'cname', 'mx', 'txt', 'anycast', 'bgp', 'cdn'],
    intuition: {
      explanation: {
        tr: 'DNS sadece IP vermez; her alan adının farklı amaçlı kartvizitleri vardır: **`A`** IPv4 adresi, **`CNAME`** takma ad ("beni `cdn.site.com`’a yönlendir"), **`MX`** e-postaların gideceği posta kutusu, **`TXT`** ise "bu alan adı benimdir" doğrulama notudur. **Anycast** ise aynı IP adresini dünyanın 300 şehrinde birden yayınlayıp kullanıcının otomatik olarak en yakın kopyaya bağlanmasını sağlar!',
        en: 'DNS stores specialized records: **`A`** (IPv4), **`AAAA`** (IPv6), **`CNAME`** (alias), **`MX`** (mail servers), and **`TXT`** (domain ownership / SPF security). Meanwhile, **Anycast** announces the exact same IP from 300 cities so BGP routes you to the closest data center automatically!',
      },
      analogy: {
        title: { tr: 'Aynı Telefonla En Yakın Ambulansa Bağlanmak (112)', en: 'Dialing 911 / 112 Anywhere' },
        story: {
          tr: 'İzmir’de de İstanbul’da da 112’yi ararsın ama hat seni her zaman bulunduğun ildeki en yakın merkeze bağlar—**Anycast** (`1.1.1.1`) internette tam olarak bunu yapar!',
          en: 'Dialing 911/112 uses one number nationwide yet connects to your nearest dispatch center—that is **Anycast** routing for `1.1.1.1`!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'BGP (Border Gateway Protocol) Anycast en kısa AS-Path rotasını seçer. Dikkat: kök alan adında (`example.com` apex) standart RFC kuralları gereği `CNAME` kullanılamaz (çünkü `NS` ve `SOA` kayıtlarıyla çakışır); bunun yerine Cloudflare CNAME Flattening veya `ALIAS` kullanılır.',
        en: 'Anycast relies on BGP routing to reach the topologically closest PoP. RFC rules forbid `CNAME` at the zone apex (`example.com`), which CDNs solve via `ALIAS` / CNAME Flattening.',
      },
      tradeoffs: {
        tr: 'Anycast DNS ve CDN gecikmesini dramatik biçimde düşürür ve DDoS saldırılarını yerel merkezlere dağıtıp emer.',
        en: 'Anycast slashes global DNS/CDN latency and absorbs DDoS floods locally across edge PoPs.',
      },
      pitfall: {
        tr: 'E-posta güvenliği için `TXT` kayıtlarında SPF/DKIM/DMARC tanımlamamak, gönderdiğin doğrulama maillerinin doğrudan Spam klasörüne düşmesine yol açar.',
        en: 'Missing `SPF`, `DKIM`, and `DMARC` `TXT` records causes transactional emails to land straight in Spam.',
      },
    },
    examples: [
      {
        name: 'Cloudflare 1.1.1.1 & Root DNS Servers',
        category: 'Anycast Infrastructure',
        usage: {
          tr: 'Dünya genelinde yüzlerce şehirde aynı `1.1.1.1` IP’sini BGP Anycast ile yayınlar.',
          en: 'Broadcasts `1.1.1.1` via BGP Anycast from hundreds of global edge locations.',
        },
      },
      {
        name: 'Vercel / Netlify Custom Domains',
        category: 'Hosting',
        usage: {
          tr: '`www` alt alan adlarını `CNAME` ile kendi CDN uç noktalarına bağlar.',
          en: 'Maps custom `www` domains via `CNAME` records to global edge networks.',
        },
      },
    ],
    prerequisites: ['dns'],
    crossLinks: [
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Anycast ve Geo-DNS küresel ölçekte ilk yük dengeleme katmanıdır', en: 'Anycast and Geo-DNS act as the first global load-balancing layer' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Temel DNS Kayıtları', en: 'Core DNS Records' },
      rightTitle: { tr: 'Ne İşe Yarar?', en: 'Purpose' },
      rows: [
        {
          aspect: { tr: 'A / AAAA', en: 'A / AAAA' },
          left: { tr: '`example.com -> 93.184.216.34`', en: '`example.com -> 93.184.216.34`' },
          right: { tr: 'Alan adını doğrudan IPv4/IPv6’ya bağlar', en: 'Maps domain directly to IPv4/IPv6' },
        },
        {
          aspect: { tr: 'CNAME', en: 'CNAME' },
          left: { tr: '`www -> app.cdn.net`', en: '`www -> app.cdn.net`' },
          right: { tr: 'Başka bir alan adına yönlendiren takma ad', en: 'Alias pointing to another domain' },
        },
        {
          aspect: { tr: 'MX / TXT', en: 'MX / TXT' },
          left: { tr: 'Mail sunucusu & SPF/DKIM', en: 'Mail server & SPF/DKIM' },
          right: { tr: 'E-posta yönlendirme ve alan adı doğrulama', en: 'Mail routing and domain verification' },
        },
      ],
    },
  },
  {
    id: 'quic-http3',
    parentId: 'tcp-udp',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'QUIC & HTTP/3 (UDP Üzerinde Modern İnternet)',
      en: 'QUIC & HTTP/3 (Modern Transport)',
    },
    shortSummary: {
      tr: 'TCP + TLS’in el sıkışma gecikmesini ve Head-of-Line bloklamasını UDP üzerine yeni nesil taşıma kurarak aşma.',
      en: 'Eliminating TCP Head-of-Line blocking and cutting handshake latency by running TLS inside UDP.',
    },
    tags: ['quic', 'http3', 'udp', 'tcp', 'hol blocking', '0-rtt', 'connection migration'],
    intuition: {
      explanation: {
        tr: 'Eski HTTP/2 tek bir TCP borusundan 10 dosyayı aynı anda çekerken tek 1 paket kaybolsa, geri kalan 9 dosyanın sağlam paketleri bile kapıda beklemek zorundaydı (**Head-of-Line Blocking**). **QUIC (HTTP/3)** UDP üzerinde bağımsız şeritler kurar: bir şerit takılsa diğer 9 şerit akar ve Wi-Fi’dan 5G’ye geçerken bağlantın kopmaz!',
        en: 'Over TCP, HTTP/2 multiplexes 10 files in one pipe—so losing 1 packet stalls all 9 other files (**Head-of-Line Blocking**). **QUIC (HTTP/3)** builds independent encrypted streams over UDP: one lost packet stalls only its own stream, and switching from Wi-Fi to 5G keeps your connection alive!',
      },
      analogy: {
        title: { tr: 'Tek Şeritli Tünel vs 10 Şeritli Otoyol', en: 'Single-Lane Tunnel vs 10-Lane Highway' },
        story: {
          tr: 'Tek şeritli tünelde (TCP) en öndeki araba bozulursa arkasındaki her şerit durur. 10 şeritli otoyolda (QUIC) sadece 1 şerit yavaşlar, diğer 9 şerit tam gaz devam eder.',
          en: 'One stalled car in a single-lane tunnel (TCP) blocks everyone behind it. On a 10-lane highway (QUIC), other streams cruise right past.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'QUIC, Transport + TLS 1.3 el sıkışmasını tek 1-RTT’de (tanıdık sunucuda 0-RTT) birleştirir. TCP’nin aksine bağlantı IP+Port yerine **Connection ID** ile takip edilir; böylece mobil cihaz IP değiştirse bile akış kesilmez (**Connection Migration**).',
        en: 'QUIC fuses Transport + TLS 1.3 into 1-RTT (or 0-RTT resumption) and identifies sessions by **Connection ID** rather than IP:Port—enabling seamless **Connection Migration** across Wi-Fi/cellular handoffs.',
      },
      tradeoffs: {
        tr: 'Yüksek paket kaybında ve mobil ağlarda çok hızlıdır; ancak kernel içi TCP donanım offload’ları kadar olgun olmadığı için yüksek hızlarda azıcık daha fazla CPU harcayabilir ve bazı kurumsal firewall’lar UDP/443’ü kısıtlayabilir.',
        en: 'Excels on lossy mobile links; uses slightly more CPU than kernel-offloaded TCP, and strict corporate firewalls sometimes block UDP/443 (falling back to HTTP/2).',
      },
      pitfall: {
        tr: '0-RTT erken veri özelliğini para transferi gibi tekrarlanmaması gereken (non-idempotent) işlemlerde açmak Replay Attack riskine yol açar.',
        en: 'Allowing 0-RTT early data on non-idempotent POST endpoints exposes them to replay attacks.',
      },
    },
    examples: [
      {
        name: 'YouTube / Chrome / Cloudflare',
        category: 'Global Web',
        usage: {
          tr: 'Video tamponlamasını ve sayfa yükleme gecikmesini düşürmek için trafiğin büyük kısmını HTTP/3 QUIC üzerinden sunar.',
          en: 'Serves a massive share of global web and video traffic over HTTP/3 QUIC.',
        },
      },
      {
        name: 'Apple iOS / Android Mobile Apps',
        category: 'Mobile Networking',
        usage: {
          tr: 'Asansörden çıkıp Wi-Fi’dan 5G’ye geçerken Connection Migration ile canlı yayın ve indirmeyi koparmaz.',
          en: 'Preserves live streams seamlessly when moving between Wi-Fi and 5G.',
        },
      },
    ],
    prerequisites: ['tcp-udp', 'auth-tls'],
    crossLinks: [
      {
        targetId: 'auth-tls',
        relation: { tr: 'QUIC, TLS 1.3 şifrelemesini doğrudan taşıma katmanının içine gömer', en: 'QUIC bakes TLS 1.3 directly into its transport handshake' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'HTTP/2 (TCP + TLS)', en: 'HTTP/2 (TCP + TLS)' },
      rightTitle: { tr: 'HTTP/3 (QUIC over UDP)', en: 'HTTP/3 (QUIC over UDP)' },
      rows: [
        {
          aspect: { tr: 'Bağlantı Kurulumu', en: 'Handshake' },
          left: { tr: 'TCP (1 RTT) + TLS (1 RTT) = 2+ RTT', en: 'TCP + TLS separate (2+ RTT)' },
          right: { tr: 'Birleşik 1 RTT (tekrarda 0 RTT)', en: 'Combined 1 RTT (0-RTT resume)' },
        },
        {
          aspect: { tr: 'Paket Kaybı Etkisi', en: 'Packet Loss' },
          left: { tr: 'Tüm paralel akışlar durur (HoL)', en: 'Stalls all streams (HoL blocking)' },
          right: { tr: 'Sadece o akış bekler, diğerleri akar', en: 'Stream-isolated; others keep flowing' },
        },
        {
          aspect: { tr: 'Wi-Fi -> 5G Geçişi', en: 'Network Switch' },
          left: { tr: 'IP değişince bağlantı kopar', en: 'Drops connection on IP change' },
          right: { tr: 'Connection ID ile kesintisiz sürer', en: 'Seamless Connection Migration' },
        },
      ],
    },
  },
  {
    id: 'websockets-grpc-graphql',
    parentId: 'http-https',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'REST vs GraphQL, gRPC & WebSockets',
      en: 'REST vs GraphQL, gRPC & WebSockets',
    },
    shortSummary: {
      tr: 'Farklı iletişim ihtiyaçları için API modelleri: klasik kaynaklar, esnek sorgular, hızlı ikili RPC ve canlı akış.',
      en: 'Choosing the right API protocol: resource REST, flexible GraphQL, binary gRPC, or live WebSockets.',
    },
    tags: ['rest', 'graphql', 'grpc', 'protobuf', 'websocket', 'sse', 'api'],
    intuition: {
      explanation: {
        tr: 'Tek bir iletişim şekli her işe uymaz! **REST** standart menüdür; **GraphQL** açık büfe gibidir ("bana sadece şu 3 alanı ver"); **gRPC** servislerin kendi aralarında sıkıştırılmış telsiz koduyla süper hızlı konuşmasıdır; **WebSocket / SSE** ise sohbet veya AI token akışı için telefonu hiç kapatmadan açık tutmaktır!',
        en: '**REST** is ordering standard menu combos; **GraphQL** is a custom salad bar ("give me just these 3 fields"); **gRPC** is compressed binary radio between internal servers; **WebSockets / SSE** keep an open live phone line for chat or streaming AI tokens!',
      },
      analogy: {
        title: { tr: 'Mektup vs Açık Büfe vs Telefon Görüşmesi', en: 'Menu vs Buffet vs Open Phone Call' },
        story: {
          tr: 'Her 1 saniyede "Yeni mesaj var mı?" diye sormak (Polling) yerine **WebSocket** ile hattı açık tutarsın; mesaj geldiği an karşıdan akar.',
          en: 'Instead of asking "Any new message?" every second, **WebSockets** hold the line open so messages push instantaneously.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**gRPC** HTTP/2 üzerinde ikili **Protobuf** şemasıyla JSON’dan 5-10x daha küçük ve hızlıdır. **GraphQL** tek `/graphql` endpoint’i ile over-fetching’i önler ama HTTP CDN önbelleklemesini zorlaştırır. **SSE (Server-Sent Events)** tek yönlü sunucudan istemciye akışta (LLM yanıtları!) WebSocket’ten çok daha basittir.',
        en: '**gRPC** pairs HTTP/2 with binary **Protobuf** (5–10x smaller/faster than JSON). **GraphQL** prevents over-fetching at the cost of harder HTTP caching & N+1 resolvers. **SSE** outperforms WebSockets in simplicity for one-way LLM token streams.',
      },
      tradeoffs: {
        tr: 'Tarayıcıdan sunucuya açık API’lerde REST + SSE çoğu işin %90’ını çözer; iç mikroservislerde gRPC; karmaşık çok-ekranlı istemcilerde GraphQL öne çıkar.',
        en: 'Public APIs thrive on REST + SSE; internal service meshes love gRPC; complex data-graph UIs leverage GraphQL.',
      },
      pitfall: {
        tr: 'GraphQL sunucusunda iç içe sonsuz sorgu derinliği (`user -> friends -> friends -> ...`) sınırlamazsan tek bir istek veritabanını çökertebilir.',
        en: 'Failing to enforce query depth/cost limits in GraphQL lets one deeply nested query DoS your database.',
      },
    },
    examples: [
      {
        name: 'LLM Streaming APIs (SSE)',
        category: 'AI Streaming',
        usage: {
          tr: 'Üretilen kelimeleri tek tek ekrana basmak için standart HTTP üzerinde Server-Sent Events kullanır.',
          en: 'Streams generated AI tokens chunk-by-chunk over standard HTTP SSE.',
        },
      },
      {
        name: 'Kubernetes / Google Cloud (gRPC)',
        category: 'Distributed Infra',
        usage: {
          tr: 'Servisler arası yüksek hızlı ve kesin şemalı RPC çağrıları için Protobuf/gRPC kullanır.',
          en: 'Uses strongly-typed Protobuf/gRPC contracts between internal cluster services.',
        },
      },
    ],
    prerequisites: ['http-https'],
    crossLinks: [
      {
        targetId: 'relational-sql',
        relation: { tr: 'GraphQL çözücülerinde N+1 SQL hatasını önlemek için DataLoader gerekir', en: 'GraphQL resolvers use DataLoader batching to avoid SQL N+1 queries' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'REST & gRPC (İstek-Yanıt)', en: 'REST & gRPC (Request-Reply)' },
      rightTitle: { tr: 'WebSockets & SSE (Canlı Akış)', en: 'WebSockets & SSE (Live Push)' },
      rows: [
        {
          aspect: { tr: 'Yön & Ömür', en: 'Direction & Lifetime' },
          left: { tr: 'İstemci sorar, sunucu döner', en: 'Client requests, server replies' },
          right: { tr: 'Açık kalır; sunucu anlık iter (Push)', en: 'Long-lived; server pushes events' },
        },
        {
          aspect: { tr: 'Format', en: 'Payload' },
          left: { tr: 'JSON (REST) / Binary Protobuf (gRPC)', en: 'JSON (REST) / Binary Protobuf (gRPC)' },
          right: { tr: 'Çift yönlü Frame (WS) / Text Stream (SSE)', en: 'Full-duplex (WS) / Server-to-client (SSE)' },
        },
        {
          aspect: { tr: 'Örnek Kullanım', en: 'Examples' },
          left: { tr: 'CRUD API, mikroservis RPC', en: 'CRUD endpoints, internal RPC' },
          right: { tr: 'Canlı sohbet, borsa, LLM token akışı', en: 'Live chat, dashboards, LLM token stream' },
        },
      ],
    },
  },
  {
    id: 'consensus-raft',
    parentId: 'distributed-cap',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'Dağıtık Uzlaşma & Raft Konsensüsü (Consensus)',
      en: 'Distributed Consensus & Raft',
    },
    shortSummary: {
      tr: 'Bir kümedeki sunucuların bazıları bozulsa bile "Lider kim ve güncel değer ne?" konusunda oybirliğiyle anlaşması.',
      en: 'How a cluster of servers elects a leader and agrees on one source of truth even when nodes crash.',
    },
    tags: ['raft', 'paxos', 'consensus', 'quorum', 'split brain', 'leader election', 'etcd'],
    intuition: {
      explanation: {
        tr: '5 sunucudan oluşan bir ekipte lider sunucunun fişi çekilirse kalanlar "Şimdi yeni lider kim?" diye nasıl kavga etmeden (**Split-Brain** olmadan) karar verir? **Raft**, demokratik bir seçimle çoğunluk oyu (**Quorum** — 5 sunucuda en az 3’ü) alan tek bir Lider seçer ve tüm yazmalar bu liderin onay defterine işlenir.',
        en: 'When the leader in a 5-server cluster crashes, how do survivors pick one new leader without two servers both claiming the crown (**Split-Brain**)? **Raft** runs randomized elections requiring a majority **Quorum** (`3 of 5`), ensuring only one valid leader replicates the log.',
      },
      analogy: {
        title: { tr: 'Çoğunluk Oyuyla Yönetim Kurulu (Quorum)', en: 'Majority Board Vote (Quorum)' },
        story: {
          tr: '5 kişilik kurulda karar almak için en az 3 imza (**N/2 + 1**) gerekir. Grup 3’e 2 bölünse bile sadece 3 kişilik taraf yeni karar alabilir; 2 kişilik azınlık tarafı asla kendi başına karar çıkaramaz!',
          en: 'A 5-member board needs 3 votes (`N/2 + 1`) to pass a motion. Even if split 3 vs 2, two competing decisions can never both reach 3 votes!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Raft iki aşamada çalışır: 1) **Leader Election** (rastgele Election Timeout ile oy bölünmesini önler, Term numaralarıyla eski lideri düşürür), 2) **Log Replication** (Lider kaydı çoğunluk `Follower`a yazmadan `Commit` etmez). `2f + 1` düğümle `f` adet makine çökmesine dayanır (3 makine = 1 arıza, 5 makine = 2 arıza).',
        en: 'Raft splits into **Leader Election** (randomized timeouts + monotonic Terms) and **Log Replication** (entries commit only after majority ACK). A `2f + 1` cluster tolerates `f` failures (3 nodes survive 1 crash; 5 survive 2).',
      },
      tradeoffs: {
        tr: 'Çift sayıda sunucu (ör. 4 makine) kurmak 3 makineye kıyasla arıza toleransını artırmaz (ikisi de sadece 1 arızaya dayanır); bu yüzden konsensüs kümeleri her zaman **tek sayıda** (3, 5, 7) kurulur.',
        en: 'Even-numbered clusters (4 nodes) tolerate the same 1 failure as 3 nodes while needing larger quorums—always deploy odd counts (3, 5, 7).',
      },
      pitfall: {
        tr: '2 sunuculu bir kümede otomatik failover kurmak: ağ koptuğunda ikisi de "karşı taraf öldü" sanıp kendini lider ilan eder (**Split-Brain**) ve veri ikiye bölünür!',
        en: 'Building auto-failover with only 2 nodes guarantees Split-Brain on network splits because neither side can form a strict majority alone.',
      },
    },
    examples: [
      {
        name: 'etcd (Kubernetes) & Consul',
        category: 'Cluster Coordination',
        usage: {
          tr: 'Kubernetes kümesindeki tüm pod ve servis durumunu Raft konsensüsüyle tutarlı saklar.',
          en: 'Stores authoritative Kubernetes cluster state via Raft consensus.',
        },
      },
      {
        name: 'CockroachDB / TiKV',
        category: 'Distributed SQL',
        usage: {
          tr: 'Her veri parçasını (Range) kendi 3’lü veya 5’li Raft grubuyla çoğaltır.',
          en: 'Replicates every data shard across independent multi-node Raft groups.',
        },
      },
    ],
    prerequisites: ['distributed-cap'],
    crossLinks: [
      {
        targetId: 'sharding-replication',
        relation: { tr: 'Raft replikasyon grupları veri kaybı olmadan otomatik lider seçimi sağlar', en: 'Raft groups power strongly consistent shard replication' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'c', label: { tr: 'İstemci Yazması', en: 'Client Write' } },
        { id: 'ldr', label: { tr: 'Lider (Term #4)', en: 'Leader (Term #4)' } },
        { id: 'f1', label: { tr: 'Follower 1 (ACK)', en: 'Follower 1 (ACK)' } },
        { id: 'f2', label: { tr: 'Follower 2 (ACK)', en: 'Follower 2 (ACK)' } },
      ],
      edges: [
        { id: 'rf1', from: 'c', to: 'ldr' },
        { id: 'rf2', from: 'ldr', to: 'f1', label: { tr: 'replicate', en: 'replicate' } },
        { id: 'rf3', from: 'ldr', to: 'f2', label: { tr: 'replicate', en: 'replicate' } },
      ],
      steps: [
        {
          label: { tr: '1. Lidere Gönder', en: '1. Send to Leader' },
          description: { tr: 'Tüm yazmalar seçilmiş tek Lider’e gelir ve log’a eklenir.', en: 'Client writes go to the single elected Leader’s log.' },
          activeNodeIds: ['c', 'ldr'],
          activeEdgeIds: ['rf1'],
        },
        {
          label: { tr: '2. Çoğunluğa Çoğalt', en: '2. Replicate to Quorum' },
          description: { tr: 'Lider kaydı Follower’lara yollar; en az çoğunluk (Quorum) onaylayınca veri kesinleşir (Committed).', en: 'Leader replicates to followers; once majority ACKs, the entry commits safely.' },
          activeNodeIds: ['ldr', 'f1', 'f2'],
          activeEdgeIds: ['rf2', 'rf3'],
        },
      ],
    },
  },
  {
    id: 'consistent-hashing',
    parentId: 'load-balancing-queues',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'Consistent Hashing (Tutarlı Önbellek Dağıtımı)',
      en: 'Consistent Hashing',
    },
    shortSummary: {
      tr: '10 sunucudan 1’i eklendiğinde veya çöktüğünde tüm veriyi yeniden taşımadan yalnızca 1/N kadarını kaydıran halka yöntemi.',
      en: 'Placing servers and keys on a hash ring so adding or losing a node moves only `1/N` of keys.',
    },
    tags: ['consistent hashing', 'hash ring', 'virtual nodes', 'sharding', 'cache', 'dynamo'],
    intuition: {
      explanation: {
        tr: 'Veriyi 4 sunucuya dağıtmak için `hash(key) % 4` yaparsan her şey güzel görünür—ta ki 5. sunucuyu ekleyene kadar! `hash % 5` yaptığın saniye neredeyse tüm anahtarların adresi değişir ve önbelleğin %80’i boşa düşer! **Consistent Hashing** sunucuları ve anahtarları bir **saat kadranına (Hash Ring)** koyar: her anahtar saat yönünde ilk gördüğü sunucuya gider. Yeni bir sunucu eklenirse sadece komşusunun küçük bir dilimini devralır!',
        en: 'Routing keys via `hash(key) % 4` breaks catastrophically when adding server #5: `hash(key) % 5` reshuffles ~80% of keys and triggers a cache stampede! **Consistent Hashing** places both servers and keys onto a circular **Hash Ring**: each key walks clockwise to the nearest server, so adding/losing 1 node only moves `~1/N` keys.',
      },
      analogy: {
        title: { tr: 'Yuvarlak Masadaki Nöbetçi Dilimleri', en: 'Pie Slices on a Clock Face' },
        story: {
          tr: 'Saat kadranında 12, 4 ve 8’de 3 nöbetçi varsa saat 2’deki olay saat 4’e gider. Saat 2’ye yeni bir nöbetçi koyarsan yalnızca 12 ile 2 arasındaki işleri alır—8’deki nöbetçinin hiçbir işi yerinden oynamaz!',
          en: 'With guards at 12, 4, and 8 on a clock, adding a guard at 2 only takes the slice between 12 and 2—everyone else’s territory stays untouched!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Az sayıda sunucunun halkaya dengesiz dağılmasını önlemek için her fiziksel sunucu halkada 100-200 **Virtual Node (vnode)** noktasına yerleştirilir. Bu sayede hem yük dağılımı eşitlenir hem bir sunucu çöktüğünde yükü tek komşuya değil tüm kümeye adil yayılır.',
        en: 'Using 100–200 **Virtual Nodes (vnodes)** per physical server prevents hot spots on small clusters and spreads failover load evenly across all remaining servers.',
      },
      complexityOrMetrics: {
        tr: 'Klasik `% N` yeniden yerleşim: ~%80–90 | Consistent Hashing: ~1/N',
        en: 'Modulo `% N` key movement: ~80–90% | Consistent Hashing: ~1/N',
      },
      tradeoffs: {
        tr: 'Sticky önbellek ve NoSQL shard yönlendirmede mükemmeldir; ama düğüm aramaları için sıralı halka üzerinde `O(log V)` Binary Search gerektirir.',
        en: 'Essential for distributed caches and NoSQL partitioning; lookup walks a sorted ring in `O(log V)` steps.',
      },
      pitfall: {
        tr: 'Virtual Node kullanmadan 3 sunucuyu doğrudan halkaya koymak, bir sunucunun halkanın %65’ini alıp diğerlerinin boş kalmasına neden olabilir.',
        en: 'Skipping Virtual Nodes on small clusters leads to severely skewed key ranges.',
      },
    },
    examples: [
      {
        name: 'Amazon DynamoDB / Apache Cassandra',
        category: 'Distributed Storage',
        usage: {
          tr: 'Partition Key’leri sanal düğümlü hash halkası üzerinden kümedeki makinelere dağıtır.',
          en: 'Maps partition keys across cluster storage nodes via a consistent hash ring.',
        },
      },
      {
        name: 'Discord Gateway / Memcached Clients',
        category: 'Routing & Caching',
        usage: {
          tr: 'Aynı kullanıcı veya sunucu odası isteklerini hep aynı önbellek/worker düğümüne yönlendirir.',
          en: 'Routes guild/room state consistently to sticky stateful workers.',
        },
      },
    ],
    prerequisites: ['hash-tables', 'load-balancing-queues'],
    crossLinks: [
      {
        targetId: 'sharding-replication',
        relation: { tr: 'Dağıtık veritabanlarında veri parçalama (Sharding) hash halkası kullanır', en: 'Distributed NoSQL sharding maps keys using hash rings' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'key', label: { tr: 'hash("user:42") -> 130°', en: 'hash("user:42") -> 130°' } },
        { id: 'ring', label: { tr: 'Hash Halkası (0°–360°)', en: 'Hash Ring (0°–360°)' } },
        { id: 'node', label: { tr: 'Saat Yönü İlk Düğüm (150°)', en: 'Next Clockwise Node (150°)' } },
      ],
      edges: [
        { id: 'ch1', from: 'key', to: 'ring' },
        { id: 'ch2', from: 'ring', to: 'node' },
      ],
      steps: [
        {
          label: { tr: '1. Anahtarı Halkaya Koy', en: '1. Map Key to Ring' },
          description: { tr: 'Anahtar hash’lenip halka üzerinde 130° açısına yerleştirilir.', en: 'Hash key onto a position on the 0–360° ring.' },
          activeNodeIds: ['key', 'ring'],
          activeEdgeIds: ['ch1'],
        },
        {
          label: { tr: '2. Saat Yönünde Yürü', en: '2. Walk Clockwise' },
          description: { tr: 'Saat yönünde karşılaşılan ilk sunucu (150°) o anahtarın sahibi olur; başka sunucu eklense de yalnızca kendi dilimi değişir.', en: 'First node clockwise owns the key; scaling only shifts neighboring slices.' },
          activeNodeIds: ['node'],
          activeEdgeIds: ['ch2'],
        },
      ],
    },
  },
  {
    id: 'rate-limiting-circuit',
    parentId: 'load-balancing-queues',
    pillarId: 'networking',
    depth: 3,
    title: {
      tr: 'Rate Limiting & Circuit Breaker (Dayanıklılık Desenleri)',
      en: 'Rate Limiting & Circuit Breakers',
    },
    shortSummary: {
      tr: 'Aşırı trafikte API’yi koruma (Token Bucket) ve çökmüş bir alt servise boşa istek atmayı kesen sigorta.',
      en: 'Shielding APIs from floods (Token Bucket) and tripping faulty downstream calls like a circuit breaker.',
    },
    tags: ['rate limiting', 'token bucket', 'circuit breaker', '429', 'backpressure', 'resilience'],
    intuition: {
      explanation: {
        tr: '**Rate Limiter** gece kulübü kapısındaki görevlidir: içeri dakikada en fazla 100 kişi alır, fazlasına `429 Too Many Requests` der. **Circuit Breaker (Devre Kesici)** ise evdeki elektrik sigortasıdır: ödeme servisi arka arkaya 10 kez çökmüşse 30 saniye boyunca oraya hiç istek atmayıp sigortayı atar; böylece alt servis toparlanırken kendi sunucun da boğulmaz!',
        en: '**Rate Limiting** caps incoming traffic (`429 Too Many Requests`) before your server melts. A **Circuit Breaker** works like your home electrical fuse: if a downstream payment API keeps failing 10 times straight, trip the breaker open for 30s so your own servers don’t pile up hanging threads!',
      },
      analogy: {
        title: { tr: 'Jeton Kovası (Token Bucket) & Elektrik Sigortası', en: 'Token Bucket & Home Fuse Box' },
        story: {
          tr: 'Kovada saniyede 10 yeni jeton birikir (en fazla 20 birikebilir). Ani bir trafik dalgasında 20 jetonu hemen kullanırsın, sonra sabit hızda devam edersin. Kısa devre olunca ise sigorta atar ve yangını önler.',
          en: 'Tokens trickle into a bucket at 10/sec (up to 20 max)—allowing small bursts cleanly while capping sustained rate. A tripped fuse stops cascading fires.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Rate limiting algoritmaları: **Token Bucket** (ani patlamalara izin verir), **Leaky Bucket** (düzgün çıkış hızı), **Sliding Window Log/Counter** (Redis `ZSET` / Lua). Circuit Breaker 3 durumlu FSM’dir: `Closed` (normal) -> `Open` (anında hata dön) -> `Half-Open` (tek deneme isteği yolla).',
        en: 'Algorithms: **Token Bucket** (burst-friendly), **Leaky Bucket** (smooth pacing), **Sliding Window** (Redis Lua). Circuit Breakers run a 3-state FSM: `Closed` -> `Open` (fail fast) -> `Half-Open` (probe recovery).',
      },
      tradeoffs: {
        tr: 'Çok katı Rate Limit gerçek kullanıcıları engelleyebilir; çok gevşek limit ise tek bir hatalı istemcinin (`while(true) fetch()`) sistemi düşürmesine yol açar.',
        en: 'Too-strict limits frustrate real users; no limits allow one buggy client loop to take down an API.',
      },
      pitfall: {
        tr: 'Çökmüş bir servise **Exponential Backoff + Jitter** olmadan anında `retry` atmak, servis tam ayağa kalkarken tüm istemcilerin aynı milisaniyede tekrar saldırıp servisi ikinci kez düşürmesine (**Retry Storm**) neden olur!',
        en: 'Retrying failed calls immediately without Exponential Backoff + random Jitter creates a **Retry Storm** that keeps downed services dead.',
      },
    },
    examples: [
      {
        name: 'Cloudflare / NGINX Rate Limiting',
        category: 'API Gateways',
        usage: {
          tr: 'IP veya API anahtarı bazında Token Bucket uygulayarak brute-force ve scraping saldırılarını keser.',
          en: 'Enforces per-IP and per-API-key Token Buckets at the network edge.',
        },
      },
      {
        name: 'Envoy / Resilience4j',
        category: 'Service Mesh',
        usage: {
          tr: 'Servisler arası hatalarda Circuit Breaker açarak zincirleme çöküşü (Cascading Failure) önler.',
          en: 'Trips circuit breakers automatically when error thresholds spike across microservices.',
        },
      },
    ],
    prerequisites: ['load-balancing-queues', 'automata'],
    crossLinks: [
      {
        targetId: 'two-pointers-sliding',
        relation: { tr: 'Sliding Window Rate Limiter kayan pencere algoritmasıyla çalışır', en: 'Sliding-window rate limiters apply rolling window math' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'closed', label: { tr: 'CLOSED (Normal Akış)', en: 'CLOSED (Healthy)' } },
        { id: 'open', label: { tr: 'OPEN (Sigorta Attı — Hızlı Hata)', en: 'OPEN (Tripped — Fail Fast)' } },
        { id: 'half', label: { tr: 'HALF-OPEN (1 Test İsteği)', en: 'HALF-OPEN (Probe 1 Req)' } },
      ],
      edges: [
        { id: 'cb1', from: 'closed', to: 'open', label: { tr: 'hata eşiği aşıldı', en: 'errors > threshold' } },
        { id: 'cb2', from: 'open', to: 'half', label: { tr: '30 sn bekle', en: 'cooldown 30s' } },
        { id: 'cb3', from: 'half', to: 'closed', label: { tr: 'başarılı!', en: 'success!' } },
      ],
      steps: [
        {
          label: { tr: '1. Sigorta Atar', en: '1. Trip Open' },
          description: { tr: 'Alt servis sürekli hata verirse devre `OPEN` olur; istekler beklemeden anında geri çevrilir.', en: 'Repeated failures trip the breaker `OPEN`, failing fast without waiting on timeouts.' },
          activeNodeIds: ['closed', 'open'],
          activeEdgeIds: ['cb1'],
        },
        {
          label: { tr: '2. İyileşme Testi', en: '2. Probe Recovery' },
          description: { tr: 'Soğuma süresi bitince `HALF-OPEN` konumuna geçip tek 1 test isteği yollar; başarılıysa normal akış açılır!', en: 'After cooldown, `HALF-OPEN` sends 1 probe request; if it succeeds, normal traffic resumes.' },
          activeNodeIds: ['half', 'closed'],
          activeEdgeIds: ['cb2', 'cb3'],
        },
      ],
    },
  },
];

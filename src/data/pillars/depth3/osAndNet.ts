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
        tr: 'Bir fırına kek koyup her iki saniyede bir kapağı açarak "Pişti mi?" diye kontrol etmek (**Polling**) bütün vaktini boşa harcar; üstelik 100 fırının varsa hiçbir şeye yetişemezsin. Bunun yerine fırının alarmını kurar (**Kesme / Interrupt**), başka işlerinle ilgilenir ve ancak alarm çaldığında mutfağa dönersin.\n\nAynı sorun yüksek trafikli sunucularda da vardır: ağ kartına 100.000 kullanıcı bağlıyken işlemci sürekli her sokete "Veri geldi mi?" diye sorarsa CPU sadece sormaktan tükenir. Linux’taki **`epoll`**, macOS’taki **`kqueue`** ve modern **`io_uring`**, uygulamanın yalnızca gerçekten veri gelen soketler için uyandırılmasını sağlar.\n\nBu sayede NGINX veya Node.js gibi sunucular, yüz binlerce eşzamanlı bağlantıyı devasa thread orduları açmadan yalnızca bir avuç iş parçacığıyla yüksek hızda yönetebilir.',
        en: 'Opening an oven every two seconds to ask "Done yet?" (**Polling**) wastes your entire afternoon—and if you are baking 100 cakes at once, checking each door non-stop is impossible. Setting a timer (**Interrupt**) lets you work productively until the bell rings.\n\nNetwork servers face the exact same challenge: if a server handles 100,000 open sockets and keeps asking each one "Any bytes yet?", the CPU burns out just checking empty sockets. Linux **`epoll`**, macOS **`kqueue`**, and **`io_uring`** let the kernel track every socket and wake your program *only* when real bytes arrive.\n\nThat event-driven model is why NGINX, Redis, and Node.js handle tens of thousands of simultaneous users with minimal RAM and just a handful of CPU threads.',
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
        tr: '**Temel Mekanizma:** Donanım cihazları (ağ kartı, NVMe SSD, klavye) iş bittiğinde CPU’ya elektriksel bir **Donanım Kesmesi (Hardware Interrupt / IRQ)** gönderir; böylece CPU boşta döngü (busy-wait) kurmaz. Ağ soketlerini izleyen yazılım tarafında ise eski `select()` ve `poll()` çağrıları her seferinde tüm soket listesini çekirdeğe kopyalayıp `O(n)` tarardı—bu da **C10K (10.000 bağlantı)** darboğazına yol açardı.\n\n**Perde Arkasında Adım Adım:** Linux **`epoll`** (macOS/BSD’de **`kqueue`**), soket listesini çekirdek içinde bir **Red-Black Tree** üzerinde tutar ve yalnızca veri gelen soketleri bir hazır listesine (**Ready List**) ekler. Uygulama `epoll_wait()` çağırdığında `O(1)` sürede sadece aktif soketleri alır. **`io_uring`** ise bunu bir adım öteye taşır: kullanıcı alanı ile çekirdek arasında paylaşılan iki dairesel tampon (**Submission Ring** ve **Completion Ring**) kullanarak binlerce okuma/yazma isteğini neredeyse hiç sistem çağrısı (**Syscall**) yapmadan işler.\n\n**Ölçek & Pratik Etki:** Bloklamayan (Non-blocking) I/O sayesinde 100.000 boşta duran WebSocket bağlantısı tek bir olay döngüsünde yalnızca birkaç megabayt RAM tüketir. Ayrıca klasik `epoll` dosya I/O’sunda hâlâ bloklanabildiği için eski çalışma zamanları disk okumalarını arka plan thread havuzuna atarken, `io_uring` hem ağ hem NVMe disk I/O’sunu gerçekten tek bir asenkron halka üzerinden birleştirir.',
        en: '**Core Mechanism:** Hardware peripherals (NICs, NVMe drives) assert an electrical **Interrupt (IRQ)** when data arrives instead of forcing the CPU to busy-poll. On the software side, legacy `select()` and `poll()` copied the entire array of file descriptors into the kernel on every loop and scanned them in `O(n)` time—creating the infamous **C10K bottleneck**.\n\n**Under the Hood Step-by-Step:** Linux **`epoll`** (and BSD/macOS **`kqueue`**) keeps registered sockets inside a kernel **Red-Black Tree** and appends only active sockets to a **Ready List** as NIC interrupts arrive, returning ready events in `O(1)` via `epoll_wait()`. Modern **`io_uring`** eliminates per-operation syscalls altogether by sharing two lock-free circular buffers (**Submission Queue** and **Completion Queue**) directly between User Space and Kernel Space.\n\n**Scale & Practical Impact:** Non-blocking event loops let proxies and chat servers hold 100k+ concurrent connections with tiny memory footprints. Notably, while `epoll` historically could still block on buffered local disk files (forcing runtimes like `libuv` to use a helper thread pool), `io_uring` brings true unified async I/O to both sockets and high-speed NVMe storage.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek eşzamanlıklı ağ sunucuları (API gateway, WebSocket hub, proxy) geliştirirken `epoll`/`kqueue` tabanlı async runtime (libuv, Tokio, Go netpoller) veya yoğun NVMe disk/ağ kuyrukları için `io_uring` kullan.',
          en: 'Use `epoll`/`kqueue`-backed async runtimes (Tokio, libuv, Go netpoller) for high-concurrency network servers, and consider `io_uring` for ultra-low-latency NVMe storage or proxy engines.',
        },
        avoidWhen: {
          tr: 'Yoğun CPU hesaplaması (video kodlama, görüntü işleme, ağır kripto) yapan işleri tek bir asenkron olay döngüsüne koyma; ayrıca container ortamlarında güvenlik politikaları (`seccomp`) `io_uring`’i kısıtlayabileceğinden uyumluluğu kontrol et.',
          en: 'Avoid running heavy CPU-bound loops directly on an `epoll` event loop, and check container `seccomp` policies before relying strictly on `io_uring` in locked-down clouds.',
        },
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
        tr: 'Bilgisayarında `rapor.pdf` adında bir dosya kaydettiğinde, diskin içinde bu verinin gerçekten "rapor.pdf" adıyla arandığını düşünebilirsin. Oysa dosya sistemi dosya adını yalnızca insanların görmesi için bir etikette tutar; içeride her dosya benzersiz bir kimlik numarası olan **Inode** ile takip edilir.\n\nKlasör dediğimiz şey ise sadece "dosya adı -> Inode numarası" eşleştirmesini tutan küçük bir rehber tablodur. Bu tasarım sayesinde aynı disk üzerinde 10 GB’lık bir filmi bir klasörden diğerine taşıdığında işlem anında biter: film verisi yerinden bile kıpırdamaz, yalnızca eski klasördeki isim satırı silinip yeni klasöre yazılır.\n\nAyrıca elektrik aniden kesildiğinde diskin yarım kalmış yazmalar yüzünden bozulmaması için modern dosya sistemleri **Günlükleme (Journaling)** veya **Kopyalayarak Yazma (Copy-on-Write)** yöntemlerini kullanır; böylece sistem açıldığında kaldığı yerden güvenle toparlanır.',
        en: 'When you save `report.pdf`, it is natural to picture the drive storing all your bytes under that exact filename. In reality, Unix-like filesystems separate names from files: every file is tracked internally by a numeric ID called an **Inode**, not by its name.\n\nA folder is simply a small lookup table mapping `filename -> Inode number`. That is why moving a 10 GB movie from `Downloads` to `Videos` on the same disk finishes in one millisecond—zero video bytes are copied; only two directory entries are updated.\n\nTo keep files from corrupting if someone yanks the power cord mid-write, filesystems also use **Journaling** or **Copy-on-Write**, recording intended metadata changes safely before altering live structures.',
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
        tr: '**Temel Mekanizma:** Bir **Inode (Index Node)** dosyanın boyutunu, sahibini, okuma/yazma izinlerini (`chmod`), zaman damgalarını, referans sayacını (`link count`) ve gerçek verinin bulunduğu SSD blok/extent işaretçilerini saklar—ancak *dosya adını içermez*. Dosya adları yalnızca dizin (directory) girişlerinde yaşar.\n\n**Perde Arkasında Adım Adım:** **Hard Link** (`ln a b`) aynı Inode numarasına işaret eden ikinci bir dizin girişi ekler ve referans sayacını 2’ye çıkarır; işletim sistemi gerçek veri bloklarını ancak hem `link count == 0` olduğunda hem de hiçbir süreç o dosyayı açık tutmadığında siler. **Symbolic Link (Symlink)** ise hedef yol metnini içeren ayrı bir Inode’dur. Güç kesintilerine karşı **Journaling** (`ext4`, `NTFS`) değişiklikleri önce sıralı bir günlüğe (Journal) yazar; **Copy-on-Write** (`APFS`, `ZFS`, `Btrfs`) ise mevcut blokların üzerine yazmak yerine yeni bloklar yazıp kök işaretçiyi atomik olarak çevirir.\n\n**Ölçek & Pratik Etki:** İşletim sistemi disk okumalarını hızlandırmak için boş RAM’i **Page Cache** olarak kullanır; `write()` çağrısı veriyi önce bu RAM önbelleğine yazar ve diske sonra aktarır. Veritabanı veya kritik konfigürasyon dosyalarında güç kesintisinde veri kaybını önlemek için `fsync()` çağrısı yapılarak kirli sayfaların gerçekten kalıcı depolamaya indiği doğrulanır.',
        en: '**Core Mechanism:** An **Inode (Index Node)** stores a file’s metadata—size, owner, `chmod` permissions, timestamps, reference link count, and pointers/extents to physical storage blocks—yet *never stores the filename*. Filenames live strictly inside directory tables mapping names to Inode numbers.\n\n**Under the Hood Step-by-Step:** A **Hard Link** creates another directory entry pointing to the same Inode and increments its link count; the kernel frees disk blocks only when `link_count == 0` *and* zero open file descriptors remain. A **Symlink** is a distinct Inode storing a path string, which breaks (**Dangling Link**) if the target moves. For crash safety, **Journaling** filesystems (`ext4`, `NTFS`) log metadata updates before applying them, while **Copy-on-Write (CoW)** filesystems (`APFS`, `ZFS`, `Btrfs`) write new blocks elsewhere and atomically flip tree pointers—enabling instant zero-copy snapshots.\n\n**Scale & Practical Impact:** The kernel caches recent disk blocks in unused RAM via the **OS Page Cache**, making repeated reads look as fast as RAM. Because `write()` usually buffers in Page Cache first, databases call `fsync()` on transaction logs to guarantee durability on physical flash chips.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Atomik yapılandırma güncellemesi için yeni geçici dosyaya yazıp `fsync()` + `rename()` yap (aynı dosya sisteminde Inode değişimi atomiktir); anlık yedek veya Docker katman paylaşımı için CoW dosya sistemlerinden yararlan.',
          en: 'Use temp-file + `fsync()` + atomic `rename()` for crash-safe file updates, and choose CoW filesystems (`ZFS`/`Btrfs`/`APFS`) when instant snapshots or cloning matter.',
        },
        avoidWhen: {
          tr: 'Milyonlarca 1 KB’lık minik dosyayı tek bir dizine veya standart `ext4` bölümüne düzensiz doldurma; disk alanı boş görünse bile Inode tablosu dolup `No space left on device` hatası alabilirsin.',
          en: 'Avoid dumping millions of tiny 1 KB files into flat directories—you can exhaust the fixed Inode table long before running out of gigabytes, or trigger slow directory lookups.',
        },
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
        tr: 'Bir garsonun aynı anda 20 masaya nasıl yetiştiğini düşün: 1. masanın siparişini mutfağa ilettikten sonra yemeğin pişmesini ocağın başında dikilerek beklemez. Hemen 2., 3. ve 4. masanın siparişini alır; mutfak zili çaldığı an yemeği 1. masaya bırakır. Eğer garson yemek pişene kadar kıpırdamasaydı, tüm restoran tek bir sipariş yüzünden kilitlenirdi.\n\n**Olay Döngüsü (Event Loop)** ve **`async/await`** tam olarak bu akıllı garson modelidir. Program veritabanından veya başka bir API’den yanıt beklerken (`await`), o bekleme işini işletim sistemine devreder ve hemen sıradaki diğer kullanıcının isteğini işlemeye devam eder. Yanıt hazır olduğunda bekleyen kod kaldığı yerden sürer.\n\nBu sayede JavaScript (Node.js), Python `asyncio` veya Rust `Tokio` gibi yapılar, binlerce ağır Thread açmadan ve kilit (Mutex) hatalarıyla boğuşmadan aynı anda binlerce ağ isteğini akıcı biçimde yönetebilir.',
        en: 'Think about how one nimble waiter serves 20 tables effortlessly: after handing Table 1’s order to the kitchen, they don’t stand frozen by the stove waiting for it to bake. They take orders from Tables 2, 3, and 4, and only return to Table 1 when the kitchen bell rings.\n\nThe **Event Loop** and **`async/await`** bring that exact pattern to code. When your app runs an `await fetch()` or database query, it hands the waiting off to the OS kernel and immediately jumps to handle other ready tasks. Once bytes return, the suspended function resumes right where it left off.\n\nThis model lets runtimes like Node.js, Python `asyncio`, and Rust `Tokio` juggle thousands of concurrent network connections on minimal RAM without spawning thousands of OS threads or risking shared-memory mutex deadlocks.',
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
        tr: '**Temel Mekanizma:** **Event Loop**, **İşbirlikçi Çoklu Görev (Cooperative Multitasking)** modelidir: bir görev kendisi `await` ile kontrolü bırakana kadar başka bir kod araya girip onu durdurmaz. Bu yüzden aynı anda iki satır bellek üzerinde yarışmaz (Data Race olmaz), ancak çalışan fonksiyonun kısa sürede kontrolü iade etmesi şarttır.\n\n**Perde Arkasında Adım Adım:** Bir `async` fonksiyon `await` noktasına geldiğinde derleyici/runtime o fonksiyonu bir **Durum Makinesine (State Machine)** veya devam nesnesine (**Continuation / Promise**) sarar ve bekleyen I/O’yu OS `epoll`/`kqueue` döngüsüne kaydeder. **Call Stack** tamamen boşaldığında Event Loop döngüsü şu sırayla kuyrukları tüketir: önce **Microtask Queue** (`Promise.then`, `queueMicrotask`, `await` devamları tamamen boşaltılır), ardından **Timer / Macrotask Queue** (`setTimeout`) ve işletim sisteminden gelen hazır ağ olayları.\n\n**Ölçek & Pratik Etki:** Web API’leri, GraphQL gateway’leri ve sohbet sunucuları zamanlarının %95’ini veritabanı/ağ yanıtı bekleyerek geçirdiği (I/O-Bound) için tek thread’li Event Loop çok az bellekle harika ölçeklenir. Çok çekirdekli sunucularda tam CPU kapasitesinden yararlanmak için CPU çekirdeği sayısı kadar bağımsız Event Loop süreci (ör. Cluster mode) çalıştırılır; ağır hesaplamalar ise **Worker Threads** havuzuna atılır.',
        en: '**Core Mechanism:** An **Event Loop** runs **Cooperative Multitasking**: a running function executes atomically until it finishes or hits an `await` yield point—eliminating low-level thread race conditions while requiring every handler to stay fast and non-blocking.\n\n**Under the Hood Step-by-Step:** Whenever code hits `await`, the runtime suspends that coroutine (compiling it into a lightweight **State Machine** or **Promise continuation**) and registers the socket/timer with OS `epoll`/`kqueue`. Each tick, once the **Call Stack** empties, the loop drains the entire **Microtask Queue** (`Promise.then` / `await` resumptions) before polling timers (`setTimeout`) and ready OS I/O callbacks.\n\n**Scale & Practical Impact:** Because typical web APIs spend >90% of wall time waiting on databases and downstream HTTP calls (**I/O-Bound**), Event Loops scale to tens of thousands of connections with tiny memory footprints. To utilize all CPU cores on production hosts, teams run one Event Loop process per core and offload CPU-heavy work (image resizing, `bcrypt`, compression) to **Worker Threads**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Ağ geçitleri (API Gateway), mikroservis orkestrasyonu, WebSocket sohbet/bildirim sunucuları ve AI token akışı gibi yoğun I/O beklemesi içeren iş yüklerinde `async/await` Event Loop seç.',
          en: 'Choose `async/await` Event Loops for I/O-bound services like API gateways, BFF aggregators, WebSocket servers, and streaming LLM proxies.',
        },
        avoidWhen: {
          tr: 'Video kodlama, makine öğrenimi matris çarpımı, büyük ZIP sıkıştırma veya ağır kripto gibi kesintisiz CPU yakan işleri doğrudan ana Event Loop üzerinde çalıştırma; bu işler tüm kullanıcıları dondurur.',
          en: 'Avoid running CPU-bound tasks (image/video encoding, ML inference, giant JSON/regex parsing) directly on the Event Loop—offload them to Worker Threads or separate worker processes.',
        },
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
        tr: 'Birden fazla iş parçacığı aynı anda ortak bir veriye eriştiğinde, durumun bozulmasını önlemek için elimizde tek bir araç yoktur; farklı hız ve kapasite ihtiyaçları için üç farklı araç kullanırız. Hangisini seçeceğin, o kaynağa aynı anda kaç kişinin gireceğine ve işlemin ne kadar süreceğine bağlıdır.\n\n**Mutex**, kapısı kilitli tek kişilik bir oda gibidir: içeri giren kilidi kapatır, işini bitirince sadece o kişi kilidi açabilir. **Semafor (Semaphore)** ise "aynı anda en fazla 10 araba girebilir" diyen sayaçlı otopark bariyeridir. **Atomik İşlemler (Atomics)** ise hiç kapı ve kilit kullanmadan, donanımın tek bir bölünemez adımda "sayaç 10 ise 11 yap" diyerek güncelleme yapmasıdır.\n\nDoğru aracı seçmek performansı katlarca değiştirir: basit bir ziyaretçi sayacı için ağır bir Mutex açmak gereksiz kuyruk yaratırken, karmaşık bir banka transferini Atomik ile yapmaya çalışmak da veri tutarsızlığına yol açar.',
        en: 'When multiple threads touch shared state, you don’t rely on one hammer for every nail—you pick among three distinct primitives based on capacity and complexity.\n\nA **Mutex** works like a single-occupancy locked room: one worker enters, locks the door, and only that owner unlocks it. A **Semaphore** is a counting gate allowing up to `N` workers inside at once (like 10 open database connections). **Atomics (CAS)** skip locks altogether, asking the CPU to read, check, and swap one single memory word in an uninterruptible hardware step.\n\nChoosing the right tool avoids both data corruption and unnecessary bottlenecks—and interactive deadlock labs show vividly why acquiring multiple Mutexes in inconsistent orders freezes programs.',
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
        tr: '**Temel Mekanizma:** **Mutex** sahiplik (ownership) kavramına sahiptir: kilidi alan thread serbest bırakmak zorundadır. **Semaphore** sahiplik taşımayan atomik bir sayaçtır (`acquire()` azaltır, `release()` artırır); bir işçi sinyali üretip başka bir işçi tüketebilir. **Atomics** ise donanım düzeyinde `LOCK XADD` veya **Compare-And-Swap (`CAS`)** komutlarıyla kilit (Lock-Free) olmadan tek kelime (word) günceller.\n\n**Perde Arkasında Adım Adım:** `CAS(addr, expected, newVal)` komutu donanımda şunu yapar: "Bellekteki değer hâlâ `expected` ise atomik olarak `newVal` yaz ve `true` dön; başka bir çekirdek araya girip değiştirdiyse yazma ve `false` dön." Başarısız olan thread yeni değeri okuyup döngüde tekrar dener. Modern OS Mutex’leri ise Linux `futex` altyapısıyla kilit boşsa tek atomik işlemle User Space’te alır, yalnızca çekişme (contention) olduğunda thread’i çekirdekte uyutur.\n\n**Ölçek & Pratik Etki:** Çoklu kilitlerde (ör. iki hesap arası para transferi: `lock(from); lock(to);`) **Deadlock** riskini tamamen yok etmek için kilitler her zaman tutarlı ID sırasıyla (`min(id)` önce, `max(id)` sonra) alınmalıdır. Kilit çekişmesi yükseldiğinde kilit kapsamını küçültmek, `RwLock` kullanmak veya veriyi parçalara ayırmak (**Sharded Locks**) çekirdekler arası **Cache Line Bouncing** (önbellek satırı sekmesi) maliyetini düşürür.',
        en: '**Core Mechanism:** A **Mutex** enforces strict ownership—only the thread that acquired it can unlock it. A **Semaphore** is an unowned permit counter (`wait`/`post`) useful for bounding resource pools or signaling between producer/consumer threads. **Atomics** mutate single machine words lock-free using indivisible CPU instructions like `LOCK XADD` or **Compare-And-Swap (`CAS`)**.\n\n**Under the Hood Step-by-Step:** `CAS(addr, expected, next)` checks whether `*addr == expected` and writes `next` in one atomic bus/cache-coherency transaction; if another core modified `*addr` first, `CAS` returns `false` and the caller retries with the fresh value. Meanwhile, modern Mutexes (`futex`) use an atomic `CAS` fast-path in User Space when uncontended and only sleep threads in the kernel when contested.\n\n**Scale & Practical Impact:** Whenever acquiring two or more Mutexes (e.g., transferring funds between Account A and Account B), enforce deterministic **Lock Ordering** (`lock(minId)` then `lock(maxId)`) to make deadlocks mathematically impossible. Under heavy multi-core contention, avoid hammering one global atomic or mutex across 64 cores—cache-line bouncing stalls pipelines, so shard counters per thread/core and aggregate periodically.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tek bir sayısal sayaç/bayrak için **Atomics**, birden çok alanı tutarlı güncellemek için **Mutex** (sabit kilit sırasıyla), sınırlı sayıda havuz/kota yönetimi için **Semaphore** seç.',
          en: 'Pick **Atomics** for simple counters/flags, **Mutex** (with strict lock ordering) for multi-field invariants, and **Semaphores** to cap concurrency on finite pools.',
        },
        avoidWhen: {
          tr: 'Karmaşık çok-düğümlü bağlı liste veya ağaçları sıfırdan lock-free `CAS` ile yazmaya çalışma; ABA problemi ve bellek geri kazanımı (epoch/hazard pointers) çok kolay sessiz veri bozulmasına yol açar.',
          en: 'Avoid rolling custom multi-node lock-free data structures with raw `CAS` unless strictly needed—subtle ABA bugs and memory-reclamation races are notoriously error-prone.',
        },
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
        tr: 'Her program sanal adresler kullandığı için, CPU belleğe her erişmek istediğinde "bu sanal sayfa gerçek RAM’de nerede?" diye sormak zorundadır. Eğer bu harita RAM’in içinde duruyorsa, her tek veri okumasından önce bir de haritaya bakmak için RAM’e gitmemiz gerekirdi—bu da bilgisayarın hızını yarı yarıya düşürürdü.\n\nİşlemciler bu yavaşlığı ortadan kaldırmak için kendi içlerine süper hızlı ama küçük bir adres kısayol defteri koyar: **TLB (Translation Lookaside Buffer)**. Az önce kullandığın sayfaların çevirisi TLB’de hazır beklerse **~1 nanosaniyede** bulunur (**TLB Hit**). Orada yoksa donanım RAM’deki **Sayfa Tablosunu (Page Table)** yürür (~80 ns).\n\nEğer aranan sayfa henüz RAM’de bile yoksa **Page Fault (Sayfa Hatası)** oluşur ve işletim sistemi devreye girerek o 4 KB’lık sayfayı SSD/Swap alanından yükler (~50.000+ ns). Bu basamakları canlı simülatörde görmek bellek performansının sırrını netleştirir.',
        en: 'Because every app uses virtual addresses, the CPU must translate each virtual pointer into a physical RAM frame before loading data. If the CPU had to read a translation table stored in slow RAM on every single instruction, programs would run several times slower.\n\nTo avoid that penalty, CPUs keep a tiny, blazing-fast translation cache right inside the chip: the **TLB (Translation Lookaside Buffer)**. If your recent page translation sits in the TLB (**TLB Hit**), lookup finishes in ~1 nanosecond. If it misses, hardware walks the **Page Table** in RAM (~80 ns).\n\nIf the page isn’t even mapped into physical RAM yet, the CPU triggers a **Page Fault** so the OS kernel can fetch that 4 KB page from SSD or allocate a fresh frame (~50,000+ ns). Watching these three tiers in action explains why memory locality and page size matter so much.',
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
        tr: '**Temel Mekanizma:** Modern 64-bit sistemler (x86-64, ARM64) 48-bitlik dev sanal adres alanını tek dev bir diziyle haritalayamaz; bunun yerine yalnızca kullanılan dalları ayıran **4 Seviyeli (veya 5 Seviyeli) Radix Page Table** ağacı kullanır. Her 4 KB’lık sayfa için en alt yaprakta **Page Table Entry (PTE)** durur ve burada fiziksel çerçeve numarasının yanında `Present`, `Read/Write`, `User/Kernel` ve `Dirty` bitleri bulunur.\n\n**Perde Arkasında Adım Adım:** CPU sanal adresi **VPN (Virtual Page Number)** ve **Offset (sayfa içi 12-bit konum)** olarak ikiye böler. Önce çekirdek içindeki L1/L2 **TLB** kontrol edilir. TLB’de yoksa donanım **Page Table Walker** `CR3` yazmacından başlayıp 4 seviyeyi sırayla RAM’den okur. PTE’deki `Present` biti `0` ise donanım **Page Fault** fırlatır: çekirdek `Minor Fault` durumunda yalnızca boş sıfırlı sayfa veya `mmap` önbellek sayfası bağlar; `Major Fault` durumunda ise süreci beklemeye alıp sayfayı diskten/Swap’tan yükler.\n\n**Ölçek & Pratik Etki:** Tipik bir CPU’nun L1 dTLB’si yalnızca ~64–128 girdi (4 KB sayfalarla ~512 KB bellek) ve L2 TLB’si ~1.500 girdi (~6 MB bellek) kapsar. 64 GB RAM kullanan bir PostgreSQL veya JVM uygulamasında rastgele bellek erişimi sürekli **TLB Miss** yaratır; 2 MB’lık **HugePages** açmak ise aynı TLB’nin kapsama alanını 512 kat genişleterek bellek erişim hızını ciddi oranda artırır.',
        en: '**Core Mechanism:** A 64-bit address space is far too sparse for a flat array, so CPUs map 4 KB pages using a **4-level (or 5-level) Radix Page Table** tree. Each leaf **Page Table Entry (PTE)** holds the physical frame address alongside hardware protection bits: `Present`, `Read/Write`, `Execute-Disable (NX)`, `User`, and `Dirty`.\n\n**Under the Hood Step-by-Step:** The MMU splits every virtual address into a **Virtual Page Number (VPN)** and a 12-bit **Page Offset**. It probes the **TLB** first (~1 ns); on a miss, the hardware **Page Table Walker** traverses the 4-level tree starting from `CR3` (~80 ns). If `Present == 0`, the CPU raises a **Page Fault** interrupt: the kernel handles **Minor Faults** instantly from RAM/page cache (or lazy `malloc` zero-fill), while **Major Faults** block the thread to read 4 KB from SSD/Swap.\n\n**Scale & Practical Impact:** A standard TLB holds ~64–1,500 entries, covering only a few megabytes of 4 KB pages. On 64+ GB database servers, random pointer chasing triggers constant **TLB Thrashing**—switching to **2 MB HugePages** expands TLB reach by 512x and eliminates millions of wasted page-table walks per second.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Onlarca gigabayt RAM kullanan PostgreSQL, Oracle, DPDK veya büyük JVM/LLM bellek havuzlarında TLB Miss oranını düşürmek için statik **HugePages** (2 MB) yapılandır ve ardışık bellek yerleşimine (spatial locality) önem ver.',
          en: 'Enable static **2 MB HugePages** for large-memory databases (PostgreSQL) and high-packet DPDK engines, and design data layouts with tight spatial locality to stay inside the TLB.',
        },
        avoidWhen: {
          tr: 'Redis veya düşük gecikmeli bellek içi veritabanlarında Linux’un otomatik **Transparent Huge Pages (THP)** özelliğini açık bırakma; arka plan birleştirme ve 2 MB Copy-on-Write kopyalamaları beklenmedik gecikme sıçramaları yaratır.',
          en: 'Avoid leaving automatic **Transparent Huge Pages (THP)** enabled on latency-sensitive stores like Redis—background defragmentation and 2 MB Copy-on-Write penalties cause multi-millisecond stalls.',
        },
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
        tr: 'Docker’ı ilk kez öğrenen çoğu kişi Linux çekirdeğinin içinde "konteyner" adında gizli bir sanal makine motoru olduğunu sanır. Oysa Linux çekirdeğinde konteyner diye tek bir kavram bile yoktur; Docker dediğimiz teknoloji, çekirdekte yıllardır var olan üç farklı temel özelliğin akıllıca bir araya getirilmesidir.\n\nBirincisi **Namespaces**: sürece "sanki bu makinedeki tek program sensin" dedirten görünürlük duvarıdır; kendi süreç numaralarını (`PID 1`), kendi ağ kartını ve kendi klasörlerini görür. İkincisi **cgroups**: sürecin "en fazla 512 MB RAM ve 1 CPU çekirdeği tüketebilirsin" sınırını koyan kaynak sayacıdır. Üçüncüsü ise **OverlayFS**: ortak taban dosyaları kopyalamadan paylaşan katmanlı dosya sistemidir.\n\nBu üç parçayı anlamak bulut ortamında hayat kurtarır: konteynerin neden `Exit 137 (OOMKilled)` ile kapandığını, iki konteynerin neden `localhost` üzerinden konuşamadığını veya imaj katmanlarının neden hızlı indiğini anında çözersin.',
        en: 'Many engineers assume Linux has a special "container hypervisor" hidden inside the kernel. In truth, the Linux kernel has no single concept called a container—Docker and Kubernetes simply combine three existing kernel features cleanly.\n\nFirst, **Namespaces** control what a process can *see*, giving it a private process tree (`PID 1`), private network interface, and private filesystem mounts. Second, **cgroups** control what it can *consume*, enforcing hard RAM ceilings and CPU shares so one runaway service cannot starve neighbors. Third, **OverlayFS** stacks read-only image layers beneath a thin writable layer.\n\nUnderstanding these three building blocks explains real cloud mysteries instantly: why a container dies with `Exit 137 (OOMKilled)`, why two containers cannot reach each other via `localhost`, and why pulling a 10 MB code update skips re-downloading gigabytes of base layers.',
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
        tr: '**Temel Mekanizma:** Linux yedi temel **Namespace** türü sunar: **`pid`** (süreç kimlikleri—konteyner içinde ana süreç `PID 1` görünür), **`net`** (özel IP, portlar ve `iptables`), **`mnt`** (dosya bağlama noktaları), **`uts`** (hostname), **`ipc`** (paylaşılan bellek), **`user`** (konteyner içindeki `root` kullanıcısını hostta yetkisiz UID’ye eşleme) ve **`cgroup`**.\n\n**Perde Arkasında Adım Adım:** `docker run` çalıştığında konteyner motoru (`containerd`/`runc`), çekirdekten `clone()` sistem çağrısıyla yeni Namespace’ler açar, süreci **`cgroups v2`** hiyerarşisindeki `/sys/fs/cgroup/...` grubuna ekler ve **OverlayFS** ile salt-okunur `lowerdir` katmanlarının üzerine boş `upperdir` yazma katmanını bağlar. Uygulama cgroup bellek sınırını (`memory.max`) aşarsa Linux **OOM Killer** yalnızca o cgroup içindeki süreci sonlandırır (`SIGKILL`, çıkış kodu `137`). CPU limiti (`cpu.max`) aşılırsa süreç öldürülmez, bir sonraki 100 ms’lik **CFS Kota Periyoduna** kadar bekletilir (**CPU Throttling**).\n\n**Ölçek & Pratik Etki:** Kubernetes aynı **Pod** içindeki yan konteynerlere (sidecar) ortak `net` ve `ipc` Namespace’i vererek onların `localhost` üzerinden konuşmasını sağlar. Ancak eski JVM veya Node.js sürümlerinin cgroup yerine host’un `/proc/meminfo` dosyasını okuyup gereğinden büyük heap ayırması klasik bir üretim hatasıdır; modern çalışma zamanlarında konteyner limitlerini okuyan sürümler kullanılmalıdır.',
        en: '**Core Mechanism:** Linux isolates visibility across seven **Namespaces**: **`pid`** (private process tree where the entrypoint becomes `PID 1`), **`net`** (virtual NIC, ports, routing table), **`mnt`** (mount points), **`uts`** (hostname), **`ipc`**, **`user`** (mapping container UID `0` to an unprivileged host UID), and **`cgroup`**.\n\n**Under the Hood Step-by-Step:** When `containerd`/`runc` starts a container, it calls `clone()` with namespace flags, binds the process into a **`cgroups v2`** control group (`/sys/fs/cgroup/...`), and mounts an **OverlayFS** union merging read-only image `lowerdir` layers with one thin Copy-on-Write `upperdir`. If RAM exceeds `memory.max`, the kernel OOM Killer terminates the container with exit code `137` (`SIGKILL`); if CPU exceeds its `cpu.max` quota within a 100 ms CFS period, the process is paused until the next period (**CPU Throttling**).\n\n**Scale & Practical Impact:** Kubernetes groups containers inside a **Pod** by sharing one `net` namespace across them (so sidecars talk over `localhost`) while keeping `pid` and `mnt` isolated. Meanwhile, OverlayFS lets clusters pack dozens of apps sharing common OS base layers, while databases avoid OverlayFS copy-up overhead by mounting direct **Volumes**.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kubernetes ve Docker üretim ortamlarında komşu gürültüsünü önlemek için her konteynere `cgroups` bellek/CPU sınırları koy; güvenlik gerektiren yerlerde `user` Namespace (rootless) ve salt-okunur kök dosya sistemi (`readOnlyRootFilesystem`) kullan.',
          en: 'Always enforce `cgroups` memory/CPU bounds in production clusters to prevent noisy-neighbor outages, and enable `user` namespaces (rootless) plus read-only root filesystems for tighter security.',
        },
        avoidWhen: {
          tr: 'Veritabanı dosyalarını veya yoğun geçici logları doğrudan OverlayFS katmanına yazma; her dosya değişiminde Copy-on-Write kopyalama maliyeti ödememek için dışarıdan kalıcı Volume bağla.',
          en: 'Avoid writing high-churn database files or heavy logs straight onto the container’s OverlayFS upper layer—mount a persistent Volume directly to bypass copy-up overhead and prevent data loss.',
        },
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
        tr: 'İnternet ilk tasarlandığında 32-bitlik IPv4 adreslerinin sunduğu yaklaşık 4,3 milyar numaranın herkese ömür boyu yeteceği düşünülmüştü. Bugün ise dünyada 20 milyardan fazla telefon, laptop, saat, sensör ve bulut sunucusu internete bağlı. Eğer her cihaza benzersiz bir genel IP verseydik adresler yıllar önce tamamen tükenirdi.\n\nBu kriz **Özel Ağlar (Private Subnets)** ve **NAT (Ağ Adres Çevirisi / Network Address Translation)** ile çözüldü: evindeki, kafedeki veya şirket ofisindeki her cihaz `192.168.1.5` veya `10.0.0.12` gibi yerel dahili numaralar alır. Ev modeminiz (**NAT Router**) ise tüm aileyi dış dünyaya tek bir **Genel (Public)** IP adresi arkasından çıkarır ve gelen cevapları doğru cihaza geri dağıtır.\n\n**CIDR Alt Ağ Bölme (Subnetting)** ise büyük bir adres bloğunu düzenli mahallelere ayırmanın yoludur; bulut mimarilerinde veritabanlarını internete kapalı özel alt ağlara, web sunucularını ise açık alt ağlara yerleştirmenin temel aracıdır.',
        en: 'When the internet was designed, 32-bit IPv4 offered roughly 4.3 billion addresses—which felt endless at the time. Today, over 20 billion phones, laptops, smartwatches, and cloud servers sit online, so giving every device its own global IPv4 address would have run out years ago.\n\nEngineers solved this crunch with **Private Subnets** and **NAT (Network Address Translation)**. Every device in your home or office gets a reusable local address like `192.168.1.5` or `10.0.0.12`. Your router acts as a single front door with one **Public IP**, rewriting outbound packets and remembering which internal device asked so replies return to the right phone.\n\nMeanwhile, **CIDR Subnetting** slices IP pools into tidy neighborhoods—letting cloud architects lock databases inside private subnets unreachable from the public internet while exposing only load balancers in public subnets.',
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
        tr: '**Temel Mekanizma:** **CIDR (Classless Inter-Domain Routing)** gösterimi (`10.0.2.0/24`) bir 32-bit IPv4 adresinin ilk `24` bitinin **Ağ Öneki (Network Prefix)**, kalan `32 - 24 = 8` bitinin ise **Cihaz Adresi (Host Bits)** olduğunu belirtir. `8` bit toplam `2^8 = 256` adres üretir; bunların ilki ağ adresi (`.0`), sonuncusu broadcast (`.255`), bulutta birkaç tanesi de yönlendirici/DNS için ayrılır.\n\n**Perde Arkasında Adım Adım:** Ev ve şirket ağlarında kullanılan teknik aslında **PAT (Port Address Translation)** veya **NAPT**’dir. Telefonun `192.168.1.5:5201` adresinden dışarı bir TCP paketi çıkardığında, NAT yönlendiricisi **NAT Tablosuna** `192.168.1.5:5201 <-> PublicIP:40001` kaydını yazar ve paketin kaynak IP ve portunu kendi genel IP’si ile `:40001` olarak değiştirir. Dış sunucudan yanıt `PublicIP:40001` adresine döndüğünde yönlendirici tabloya bakar, hedefi tekrar `192.168.1.5:5201` yapar ve yerel ağa teslim eder.\n\n**Ölçek & Pratik Etki:** Bulut ağlarında (AWS VPC, GCP VPC) tipik olarak `/16` (65.536 IP) bir sanal ağ açılır ve bunun içi `/24` (256 IP) **Public Subnet** (Internet Gateway’e bağlı) ile **Private Subnet** (dışarıya sadece **NAT Gateway** üzerinden çıkan) dilimlerine ayrılır. **IPv6** ise 128-bit (`3.4 × 10^38` adres) alanı sayesinde NAT ihtiyacını kökten ortadan kaldırmayı hedefler.',
        en: '**Core Mechanism:** **CIDR (Classless Inter-Domain Routing)** notation like `10.0.2.0/24` specifies that the leading `24` bits identify the **Network Prefix**, leaving `32 - 24 = 8` bits (`2^8 = 256` addresses) for hosts—minus reserved network, broadcast, and cloud gateway addresses (leaving ~251–254 usable IPs).\n\n**Under the Hood Step-by-Step:** Home and cloud NAT routers actually perform **PAT (Port Address Translation)**: when your phone at `192.168.1.5:5201` connects outward, the router allocates an ephemeral port such as `:40001`, logs `192.168.1.5:5201 <-> PublicIP:40001` in its **NAT State Table**, and rewrites packet headers. When the remote server replies to `PublicIP:40001`, the router reverses the mapping and forwards the packet over the LAN.\n\n**Scale & Practical Impact:** Cloud **VPCs** typically allocate a `/16` block (65,536 IPs) divided into `/24` **Public Subnets** (attached to an Internet Gateway for load balancers) and **Private Subnets** (databases and workers accessing the internet outbound-only via a managed **NAT Gateway**). Long-term, **IPv6**’s 128-bit space eliminates address scarcity and NAT complexity altogether.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Bulut VPC ağlarında veritabanlarını ve iç servisleri dış bağlantıya kapatmak için Private Subnet’e koy; sadece dış trafiği karşılayan Load Balancer’ları Public Subnet’te tut ve alt ağları büyüme payıyla (`/24` veya `/22`) planla.',
          en: 'Design cloud VPCs with Databases and backend nodes inside Private Subnets (outbound-only via NAT Gateway) and expose only Load Balancers in Public Subnets, sizing subnets (`/24`+) for future autoscaling.',
        },
        avoidWhen: {
          tr: 'İki cihaz arasında doğrudan düşük gecikmeli Peer-to-Peer (P2P) bağlantı kurman gereken uygulamalarda NAT’ın şeffaf geçileceğini varsayma; mutlaka STUN/TURN veya IPv6 geçiş stratejisi planla.',
          en: 'Avoid assuming direct inbound connections work behind consumer NATs for P2P or WebRTC apps—budget for STUN/TURN relays or native IPv6.',
        },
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
        tr: 'DNS’i sadece "alan adını IP adresine çeviren basit bir rehber" sanmak eksik olur; aslında bir alan adının altında web sitesinden e-postaya, güvenlik doğrulamasından CDN yönlendirmesine kadar birçok farklı iş için özelleşmiş kayıt türleri yaşar. Hangisinin ne işe yaradığını bilmek canlıya site çıkarken yaşanan hataların yarısını ortadan kaldırır.\n\nTemel kartvizitler şunlardır: **`A`** ve **`AAAA`** bir alan adını doğrudan IPv4 veya IPv6 numarasına bağlar. **`CNAME`** başka bir alan adına yönlendiren takma addır (ör. `www.sitem.com` -> `app.vercel-dns.com`). **`MX`** o alan adına gelen e-postaların hangi posta sunucusuna teslim edileceğini söyler; **`TXT`** ise "bu alan adı bana ait" kanıtı ve sahte e-postaları engelleyen güvenlik kurallarını taşır.\n\n**Anycast Yönlendirme** ise küresel hızın sırrıdır: aynı tek IP adresini (örneğin `1.1.1.1`) dünyanın 300 farklı şehrinde aynı anda yayınlarsın. İstanbul’daki kullanıcı da Tokyo’daki kullanıcı da aynı adrese bağlanırken internet omurgası onları otomatik olarak fiziksel olarak en yakın veri merkezine teslim eder.',
        en: 'DNS does far more than map a website name to one IP address—each domain publishes a suite of specialized records governing web traffic, email delivery, and security verification. Knowing these records prevents half of all production launch mishaps.\n\nThe core records act like specialized directory cards: **`A`** and **`AAAA`** point directly to IPv4/IPv6 numbers, **`CNAME`** creates an alias to another hostname, **`MX`** specifies which mail servers receive your `@domain.com` emails, and **`TXT`** holds domain-ownership tokens plus anti-spoofing mail rules.\n\n**Anycast Routing** adds global superpowers on top: instead of putting one IP in a single city, providers announce the *exact same* IP address (`1.1.1.1`) from 300 data centers worldwide, letting internet routing automatically send every user to the closest edge location.',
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
        tr: '**Temel Mekanizma:** Her DNS bölgesi (Zone) yapılandırılmış Kaynak Kayıtları (**Resource Records**) barındırır: `A` (32-bit IPv4), `AAAA` (128-bit IPv6), `CNAME` (Canonical Name takma adı), `MX` (öncelik numaralı posta sunucusu), `NS` (yetkili ad sunucusu) ve `TXT` (keyfi metin: `SPF`, `DKIM`, `DMARC` ve ACME/SSL doğrulaması).\n\n**Perde Arkasında Adım Adım:** Standart RFC 1034 kuralları gereği kök alan adında (**Zone Apex**, ör. `example.com`) `CNAME` kullanılamaz—çünkü `CNAME` kuralı aynı isimde `NS` veya `SOA` gibi başka kayıtların bulunmasını yasaklar. CDN sağlayıcıları (Cloudflare, Route 53) bunu kök alan adını arka planda çözüp doğrudan `A/AAAA` IP’si döndüren **CNAME Flattening** veya `ALIAS` kayıtlarıyla aşar. **Anycast** ise aynı `/24` IPv4 veya `/48` IPv6 önekini dünyanın yüzlerce Veri Merkezinden **BGP (Border Gateway Protocol)** ile duyurur.\n\n**Ölçek & Pratik Etki:** Bir veri merkezi arızalandığında BGP duyurusunu geri çekmek trafiği saniyeler içinde en yakın sağlıklı **PoP (Point of Presence)** noktasına kaydırır—DNS önbelleklerinin TTL süresinin dolmasını beklemeye gerek kalmaz. Aynı zamanda **DDoS** saldırılarında dev trafik dalgaları tek bir sunucuya yığılmak yerine 300 şehirdeki yerel merkezlere dağılıp emilir.',
        en: '**Core Mechanism:** A DNS zone hosts typed **Resource Records**: `A` (32-bit IPv4), `AAAA` (128-bit IPv6), `CNAME` (canonical hostname alias), `MX` (priority-ordered mail servers), `NS` (authoritative delegates), and `TXT` (domain ownership checks plus `SPF`, `DKIM`, and `DMARC` anti-spoofing policies).\n\n**Under the Hood Step-by-Step:** RFC rules forbid placing a `CNAME` at a domain’s **Zone Apex** (`example.com` without `www`) because `CNAME` cannot coexist with the required `NS` and `SOA` records there; modern DNS providers solve this via **CNAME Flattening** or synthetic `ALIAS` records that resolve the target dynamically into `A`/`AAAA` IPs. **Anycast** works at the routing layer by announcing an identical IP prefix (`/24` IPv4 or `/48` IPv6) from hundreds of global **PoPs** over **BGP**.\n\n**Scale & Practical Impact:** Because BGP steers packets along the topologically shortest path to the nearest PoP, Anycast cuts global TLS/DNS handshake latency and absorbs massive DDoS floods locally across edge sites. If an edge data center goes down for maintenance, withdrawing its BGP announcement shifts users elsewhere in seconds without waiting on DNS TTL caches.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Statik web uç noktaları, CDN’ler (`CNAME`/Flattening), kurumsal e-posta güvenliği (`MX` + `TXT` SPF/DKIM/DMARC) ve küresel düşük gecikmeli servis girişleri (Anycast) kurarken bu kayıt türlerini kullan.',
          en: 'Use `CNAME`/Flattening for CDN endpoints, pair `MX` with `SPF`/`DKIM`/`DMARC` `TXT` records for reliable email delivery, and choose Anycast-backed providers for global edge latency.',
        },
        avoidWhen: {
          tr: 'Kök alan adına (`example.com`) eski standart DNS sunucularında doğrudan `CNAME` yazmaya çalışma (`NS`/`MX` kayıtlarını bozabilir); CNAME Flattening destekleyen bir DNS veya doğrudan `A/ALIAS` kullan.',
          en: 'Avoid placing a raw `CNAME` at your zone apex (`example.com`) on standard DNS hosts where it conflicts with `NS`/`MX` records—use `ALIAS` or CNAME Flattening instead.',
        },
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
        tr: 'Bir web sayfasını açtığında tarayıcı aynı anda HTML, CSS, JavaScript ve onlarca görseli sunucudan ister. **HTTP/2**, bunları tek bir **TCP** borusundan aynı anda çekerek hız kazandı—ama çok sinir bozucu bir donanım engeline takıldı: tek bir TCP paketi havada kaybolduğunda, arkasından gelen diğer 9 dosyanın sağlam paketleri bile o tek paketin tekrar gelmesini beklemek zorunda kalıyordu (**Head-of-Line Blocking**).\n\nÜstelik evdeki Wi-Fi’dan çıkıp 5G mobil veriye geçtiğin anda telefonunun IP adresi değiştiği için eski TCP bağlantısı kopuyor ve tüm el sıkışmalar sıfırdan başlıyordu. **QUIC** ve onun üzerinde çalışan **HTTP/3**, TCP’yi tamamen atlayıp bu işleri akıllı biçimde **UDP** üzerine taşıdı.\n\nQUIC sayesinde her dosya kendi bağımsız şifreli şeridinden akar: bir şeritte paket kaybolsa diğer dosyalar durmadan yüklenmeye devam eder; ayrıca bağlantılar IP adresi yerine benzersiz bir **Bağlantı Kimliği (Connection ID)** ile tanındığı için Wi-Fi’dan hücresel ağa geçerken video yayının kesilmez.',
        en: 'When opening a webpage, your browser downloads HTML, CSS, scripts, and dozens of images simultaneously. **HTTP/2** improved on HTTP/1.1 by multiplexing everything over a single **TCP** pipe—but ran straight into **Head-of-Line Blocking**: if just one single packet dropped on Wi-Fi, the kernel froze *all* 9 other healthy files until that lost packet arrived.\n\nWorse, walking out your front door from Wi-Fi onto 5G changed your IP address, snapping open TCP connections and forcing fresh handshakes. **QUIC (powering HTTP/3)** bypasses TCP’s rigidity by rebuilding reliable, encrypted streams cleanly on top of **UDP**.\n\nEach file or API call now rides an independent QUIC stream: a dropped packet pauses only that one stream while everything else flows smoothly, and connections track a **Connection ID** instead of IP:Port so switching networks never drops your stream.',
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
        tr: '**Temel Mekanizma:** Eski yığında önce TCP 3-Way Handshake (**1 RTT**), ardından TLS 1.3 el sıkışması (**1–2 RTT**) sıralı yapılırdı. **QUIC** (RFC 9000), taşıma katmanı güvenilirliğini, tıkanıklık kontrolünü ve **TLS 1.3** şifrelemesini tek bir **1-RTT** el sıkışmasında birleştirir (daha önce ziyaret edilen sunucuda oturum biletiyle **0-RTT** erken veri gönderimi sağlar).\n\n**Perde Arkasında Adım Adım:** QUIC paketleri UDP port `443` üzerinden taşınır ve neredeyse tüm başlık alanları (paket numaraları ve ACK çerçeveleri dahil) şifrelidir; böylece aradaki eski ağ kutularının (**Middleboxes**) protokole müdahale etmesi engellenir. Aynı bağlantı içinde birden çok **Bağımsız Akış (Independent Streams)** açılır: bir akıştaki çerçeve kaybolursa yalnızca o akışın tamponu yeniden iletimi beklerken diğer akışlar uygulamaya anında teslim edilir. Ayrıca her paket 64-bitlik bir **Connection ID** taşır; mobil istemcinin IP adresi değişse bile (**Connection Migration**) sunucu oturumu kaldığı yerden sürdürür.\n\n**Ölçek & Pratik Etki:** Özellikle paket kaybının %1–3 olduğu mobil 4G/5G ve yoğun Wi-Fi ağlarında HTTP/3 sayfa yüklenme ve video başlama sürelerini (özellikle `p95`/`p99` kuyruk gecikmesini) ciddi oranda düşürür. Ancak UDP kullanıcı alanında çalıştığı için çekirdek içi TCP donanım hızlandırmalarına (TSO/GSO) göre biraz daha fazla CPU harcayabilir ve bazı sıkı kurumsal güvenlik duvarları UDP/443’ü engellediğinden tarayıcılar otomatik olarak HTTP/2’ye (**Happy Eyeballs** geri dönüşü) düşebilecek şekilde çift destekli yayın yapar.',
        en: '**Core Mechanism:** Legacy HTTPS stacks TCP’s 3-way handshake (**1 RTT**) before TLS 1.3 (**1–2 RTT**). **QUIC** (RFC 9000) fuses transport reliability, congestion control, and **TLS 1.3** cryptography into one unified **1-RTT** handshake—and supports **0-RTT** early data resumption when reconnecting to known servers.\n\n**Under the Hood Step-by-Step:** QUIC runs over UDP port `443` and encrypts nearly its entire transport header (packet numbers and ACKs), preventing ossified **Middleboxes** from interfering. Inside one QUIC connection, multiplexed **Streams** stay decoupled: a lost UDP datagram stalls only the specific stream(s) inside that packet while unrelated streams deliver immediately. Each connection uses an explicit **Connection ID** rather than the 4-tuple `(srcIP, srcPort, dstIP, dstPort)`, enabling **Connection Migration** when devices roam from Wi-Fi to cellular.\n\n**Scale & Practical Impact:** On lossy wireless links (1–3% packet loss), HTTP/3 cuts `p95`/`p99` page load and video rebuffering delays dramatically. Because QUIC runs largely in user space without decades of NIC TCP offload hardware, high-gigabit servers spend slightly more CPU per gigabyte, and services always keep HTTP/2 over TCP active as fallback when corporate firewalls block UDP/443.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Mobil uygulamalar, video akışı, CDN üzerinden sunulan global web siteleri ve Wi-Fi/5G geçişi yaşayan gerçek zamanlı istemcilerde Cloudflare/NGINX/ALB üzerinden HTTP/3 (QUIC) desteğini aç.',
          en: 'Enable HTTP/3 (QUIC) at your CDN or edge load balancer for mobile apps, streaming video, and global websites serving users on lossy or roaming wireless networks.',
        },
        avoidWhen: {
          tr: 'Aynı veri merkezi içindeki düşük kayıplı kablolu fiber sunucular arası gRPC trafiğinde ekstra CPU maliyeti ödemek için HTTP/3’e zorlama; ayrıca tekrarlanamayan (non-idempotent) ödeme uçlarında **0-RTT** erken veriyi asla kabul etme (Replay Attack riski).',
          en: 'Avoid forcing QUIC for low-loss intra-datacenter fiber links where kernel TCP offloads shine, and never accept **0-RTT** early data on non-idempotent POST endpoints due to replay-attack risk.',
        },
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
        tr: 'Uygulamalar ağ üzerinden konuşurken tek bir kalıp her ihtiyaca uymaz. Klasik bir web sayfasında formu gönderip cevabı almak için basit bir soru-cevap yeterliyken, bir yapay zeka sohbetinde kelimelerin anlık ekrana akması gerekir; öte yandan kendi arka plan sunucularının saniyede on binlerce kez konuşması için metin tabanlı JSON fazla ağır kalır.\n\nBu yüzden dört farklı API modeli doğmuştur: **REST** sabit menülerle çalışan en yaygın standarttır; **GraphQL** mobil uygulamanın "bana sadece kullanıcı adını ve son 2 siparişini getir, gerisini gönderme" diyebildiği esnek sorgu dilidir; **gRPC** iç servislerin sıkıştırılmış ikili (binary) formatla süper hızlı konuştuğu telsiz hattıdır.\n\n**WebSocket** ve **SSE (Server-Sent Events)** ise her saniye "yeni veri var mı?" diye sormak yerine hattı açık tutarak sunucunun veri doğduğu anda istemciye itmesini sağlar.',
        en: 'No single API style fits every software problem. Submitting a checkout form works great with simple request-response, yet an AI chat needs tokens streaming live onto the screen, while internal microservices talking 50,000 times per second choke on bulky text JSON.\n\nEngineers pick among four complementary models: **REST** exposes clean resource URLs over standard HTTP; **GraphQL** lets clients ask for exact nested fields in one round trip; **gRPC** connects backend services via compact binary contracts at blistering speed.\n\nFinally, **WebSockets** and **SSE (Server-Sent Events)** hold an open line so the server can push real-time events the instant they happen—eliminating wasteful "any update yet?" polling loops.',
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
        tr: '**Temel Mekanizma:** **REST**, HTTP metotları ve JSON üzerinde durumsuz kaynaklar sunar. **GraphQL**, tek `/graphql` ucuna gönderilen tipli bir sorgu diliyle istemcinin ihtiyaç duyduğu tam alan ağacını seçmesini sağlar (aşırı veri çekme — *over-fetching* ve çoklu istek — *under-fetching* sorununu çözer). **gRPC** ise HTTP/2 çoklu akışı üzerinde ikili **Protocol Buffers (Protobuf)** serileştirmesi kullanarak sıkı `.proto` sözleşmeleriyle JSON’dan 5–10 kat daha küçük ve hızlı çağrılar yapar.\n\n**Perde Arkasında Adım Adım:** Canlı akışta iki protokol öne çıkar: **WebSocket** (`ws://`/`wss://`) başlangıçtaki HTTP `101 Switching Protocols` el sıkışmasından sonra soketi çift yönlü (**Full-Duplex**) ham çerçeve akışına çevirir—oyunlar ve sohbet odaları için idealdir. **SSE (`text/event-stream`)** ise standart HTTP yanıtını kapatmadan açık tutar, sunucudan tarayıcıya tek yönlü olay akıtır ve bağlantı koptuğunda tarayıcı düzeyinde otomatik yeniden bağlanma (`Last-Event-ID`) sunar.\n\n**Ölçek & Pratik Etki:** REST, URL bazlı olduğu için CDN ve tarayıcı HTTP önbelleklemesiyle doğal uyum içindedir; GraphQL ise tüm istekleri genelde `POST` ile attığından HTTP önbelleğini zorlaştırır ve iç içe alan çözücülerde **N+1 SQL Sorgusu** tuzağını önlemek için **DataLoader** gruplaması gerektirir. Yapay zeka (LLM) akış yanıtlarında ise ek protokol yükü olmadığı ve HTTP altyapısından sorunsuz geçtiği için SSE endüstri standardı haline gelmiştir.',
        en: '**Core Mechanism:** **REST** maps resources to URLs and HTTP verbs with JSON payloads. **GraphQL** exposes a single typed `/graphql` endpoint where clients specify the exact response shape, eliminating over-fetching and multi-roundtrip under-fetching. **gRPC** pairs **HTTP/2** multiplexing with binary **Protocol Buffers (Protobuf)** schemas, shrinking payloads and parsing CPU by 5–10x.\n\n**Under the Hood Step-by-Step:** For live server pushes, **WebSockets** begin with an HTTP `101 Switching Protocols` handshake and upgrade into a persistent **Full-Duplex** binary/text frame channel (great for chat and multiplayer games). **SSE (`text/event-stream`)** keeps a plain HTTP response open for one-way server-to-client streaming with built-in browser auto-reconnect and `Last-Event-ID` resume.\n\n**Scale & Practical Impact:** REST integrates effortlessly with CDN and HTTP `Cache-Control` layers, whereas `POST`-based GraphQL queries bypass standard HTTP caches and require **DataLoader** request batching to avoid **N+1 database queries** plus strict query-depth limits against DoS attacks. Meanwhile, **SSE** has become the standard transport for streaming LLM tokens because it works transparently through standard proxies and firewalls.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Dışa açık API’ler ve önbellekli veri için **REST**, çoklu ilişkili ekranları olan karmaşık mobil/web arayüzleri için **GraphQL**, iç mikroservisler için **gRPC**, LLM akışı/bildirimler için **SSE**, iki yönlü sohbet/oyun için **WebSocket** seç.',
          en: 'Choose **REST** for public cacheable APIs, **GraphQL** for rich multi-entity UI clients, **gRPC** for high-throughput internal microservices, **SSE** for AI token/feed streams, and **WebSockets** for full-duplex chat or games.',
        },
        avoidWhen: {
          tr: 'Tek yönlü basit bildirim veya yapay zeka metin akışı için gereksiz yere karmaşık WebSocket durum yönetimi ve sticky-session kurma (SSE kullan); basit bir CRUD servisine de erken aşamada GraphQL + gRPC karmaşası ekleme.',
          en: 'Avoid maintaining stateful WebSocket clusters for one-way notifications or LLM streaming when stateless **SSE** works cleanly, and avoid adopting GraphQL/gRPC for simple low-traffic CRUD apps.',
        },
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
        tr: 'Tek bir ana veritabanı sunucusu bozulduğunda uygulamanın durmaması için aynı veriyi 3 veya 5 sunucuda birden tutarız. Peki 5 sunuculu bir ekipte lider sunucunun elektrik kablosu çekilirse, geride kalan 4 sunucu "Yeni lider kim?" ve "En son hangi veri kesinleşti?" kararını birbirine girmeden nasıl verir?\n\nEğer iki sunucu aynı anda kendini lider ilan ederse (**Split-Brain**), kullanıcıların yarısı birine yarısı diğerine yazar ve veriler onarılmaz biçimde ikiye bölünür. **Raft** gibi **Dağıtık Uzlaşma (Consensus)** algoritmaları bunu demokratik bir çoğunluk kuralıyla çözer: yeni bir karar veya lider ancak ekibin salt çoğunluğunun (**Quorum** — ör. 5 sunucudan en az 3’ünün) onayını alırsa geçerlidir.\n\nBu basit çoğunluk kuralı sayesinde ağ ikiye bölünse bile yalnızca çoğunluğu elinde tutan taraf çalışmaya devam edebilir; azınlıkta kalan taraf hiçbir zaman rakip bir karar üretemez ve sistem her zaman tek bir doğru tarihçede birleşir.',
        en: 'To keep critical data safe when a server dies, clusters replicate state across 3 or 5 machines. Yet when the leader crashes, how do the surviving servers elect exactly one new leader without two machines both claiming the crown (**Split-Brain**) and corrupting the database?\n\n**Distributed Consensus** algorithms like **Raft** solve this using strict majority voting (**Quorum**). No server can become leader—and no write is considered saved—unless a strict majority of the cluster (at least 3 out of 5 servers) agrees.\n\nEven if a severed network cable splits the cluster into 3 nodes on one side and 2 on the other, only the majority side can gather 3 votes. The minority side stays safely paused, guaranteeing one unbroken source of truth when the network heals.',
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
        tr: '**Temel Mekanizma:** **Raft** (ve selefi **Paxos**), bir **Replicated State Machine** (Çoğaltılmış Durum Makinesi) kurar: aynı başlangıç durumundan aynı komut logunu aynı sırayla işleyen tüm sunucular aynı sonuca ulaşır. Küme `2f + 1` düğümle `f` adet makine arızasına dayanır (3 makine = 1 arıza, 5 makine = 2 arıza toleransı).\n\n**Perde Arkasında Adım Adım:** Raft iki ana fazda çalışır: 1) **Leader Election**: Takipçiler (Followers) liderden düzenli `Heartbeat` alamazsa rastgele bir süre (ör. 150–300 ms — aynı anda aday olup oyu bölmemek için) bekler, artan bir **Term (Dönem)** numarasıyla **Candidate** olur ve oy ister; çoğunluk oyunu alan tek Lider olur. 2) **Log Replication**: Tüm istemci yazmaları Lidere gelir; Lider kaydı kendi günlüğüne ekler, `AppendEntries` ile Follower’lara yollar ve ancak çoğunluk diske yazıp onayladığında kaydı **Committed** işaretler.\n\n**Ölçek & Pratik Etki:** Raft güçlü tutarlılık ve otomatik failover sağlar; ancak her yazma en az çoğunluğa ağ üzerinden gidip `fsync` onayı beklediği için tek makineden yavaştır ve coğrafi olarak uzak bölgelere yayılırsa RTT gecikmesinden etkilenir. Kubernetes’in kalbi **`etcd`**, `Consul` ve `CockroachDB` tüm kritik küme ve işlem durumunu Raft gruplarıyla korur.',
        en: '**Core Mechanism:** **Raft** (like **Paxos**) implements a **Replicated State Machine**: if every healthy node applies the exact same sequence of log entries, all replicas converge to identical state. A `2f + 1` cluster survives up to `f` simultaneous node failures (3 nodes tolerate 1 crash; 5 nodes tolerate 2).\n\n**Under the Hood Step-by-Step:** Raft divides consensus into two clean phases: **Leader Election** and **Log Replication**. If followers stop receiving leader heartbeats, each waits a *randomized* election timeout (150–300 ms, preventing tie votes), increments the monotonic **Term** counter, and requests votes as a Candidate; winning a majority makes it Leader. During normal writes, the Leader appends commands to its log, broadcasts `AppendEntries` to Followers, and marks entries **Committed** only after a majority acknowledges durable storage.\n\n**Scale & Practical Impact:** Because every write requires a network round-trip + disk `fsync` to a quorum, Raft trades raw write latency for zero-data-loss linearizability. Kubernetes’s control plane (`etcd`), HashiCorp Consul, and distributed SQL engines like CockroachDB/TiKV partition data into independent 3- or 5-node Raft groups to combine horizontal scale with strict safety.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Lider seçimi, dağıtık kilitler, servis keşfi (`etcd`, `Consul`) ve veri kaybına sıfır toleranslı finans/envanter veritabanları için tek sayıda düğümle (3 veya 5) Raft tabanlı sistemler kullan.',
          en: 'Use odd-sized (3 or 5 node) Raft consensus clusters for leader election, distributed locks, cluster metadata (`etcd`, `Consul`), and zero-data-loss transactional state.',
        },
        avoidWhen: {
          tr: '2 sunuculu otomatik failover kümesi kurmaya çalışma (ağ bölünmesinde çoğunluk sağlanamaz); ayrıca yüksek hacimli analitik logları veya geçici önbellek verisini Raft konsensüsünden geçirip yazma hızını gereksiz yavaşlatma.',
          en: 'Never build auto-failover with only 2 nodes (no strict majority exists on a split), and avoid routing high-volume telemetry logs or ephemeral cache data through strict Raft quorums.',
        },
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
        tr: 'Önbellek verini 4 Redis sunucusuna bölmek istediğinde ilk akla gelen formül `hash(key) % 4` olur. Başlangıçta her şey harika çalışır: her anahtar aynı sunucuya gider. Ama trafik artıp 5. sunucuyu eklediğin anda formül `hash(key) % 5` olur ve anahtarların neredeyse %80–90’ı bir anda farklı sunuculara düşer; eski sunucular önbellekte hiçbir şey bulamaz ve tüm istekler veritabanına akıp sistemi çökertir.\n\n**Tutarlı Özetleme (Consistent Hashing)**, bu yıkıcı yeniden yerleşimi önlemek için hem sunucuları hem de anahtarları `0`’dan `360°`’ye uzanan yuvarlak bir **Saat Kadranına (Hash Ring)** yerleştirir. Bir anahtarı saklamak veya okumak istediğinde halkada saat yönünde ilerleyip karşılaştığın ilk sunucuya gidersin.\n\nBu sayede kümeye yeni bir sunucu eklendiğinde ya da bir sunucu çöktüğünde, yalnızca o sunucunun saat kadranındaki komşu dilimi (toplam verinin yaklaşık `1/N` kadarı) yer değiştirir; geri kalan tüm anahtarlar eski sunucularında kalmaya devam eder.',
        en: 'When splitting cache keys across 4 Redis servers, the naive instinct is `hash(key) % 4`. That works cleanly until traffic spikes and you add server #5: changing to `hash(key) % 5` instantly remaps 80–90% of all keys, causing massive cache misses that slam your database into the ground.\n\n**Consistent Hashing** avoids this reshuffling disaster by placing both servers and keys onto a circular **Hash Ring** (like a 0°–360° clock face). To store or look up a key, you hash it onto the circle and walk clockwise to the very first server you meet.\n\nNow, adding or losing one server affects only the single slice sitting right before it on the ring—moving roughly `1/N` of the keys while leaving everything else untouched.',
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
        tr: '**Temel Mekanizma:** Consistent Hashing `0` ile `2^32 - 1` (veya `2^64 - 1`) aralığındaki tamsayı uzayını uç uca bağlayarak bir **Hash Ring** oluşturur. Sunucu IP/ID’leri (ör. `MurmurHash` veya `xxHash` ile) bu halkaya yerleştirilir; bir anahtar arandığında halkada kendi hash konumundan büyük eşit ilk sunucu bulunur.\n\n**Perde Arkasında Adım Adım:** Halkaya sadece 3 veya 5 fiziksel sunucu konursa aralıklar eşit olmayabilir ve bir sunucu trafiğin yarısını alabilir (**Skew / Hot Spot**). Bunu çözmek için her fiziksel sunucu halkaya 100–200 farklı isimle (`nodeA#1`, `nodeA#2`, ...) serpiştirilir—bunlara **Sanal Düğümler (Virtual Nodes / vnodes)** denir. Sanal düğümler yükü tüm sunuculara istatistiksel olarak eşit dağıtır ve bir sunucu çöktüğünde yükü tek komşuya yıkmak yerine tüm sağlıklı sunuculara paylaştırır. Yönlendirme tablosu sıralı bir dizi/ağaçta tutulduğu için hedef sunucu `O(log V)` sürede **Binary Search** ile bulunur.\n\n**Ölçek & Pratik Etki:** Amazon Dynamo, Apache Cassandra, Discord Gateway ve Memcached istemcileri veri bölümlerini ve durumlu bağlantıları küme üyeleri arasında dağıtmak için vnode’lu hash halkası kullanır. Öte yandan veri dengesizliği yaşandığında bile daha esnek yeniden dengeleme isteyen sistemler (ör. Kafka veya Redis Cluster) halka yerine sabit sayıda sanal **Slot** (ör. Redis Cluster’da 16.384 hash slotu) atamayı tercih eder.',
        en: '**Core Mechanism:** Consistent Hashing maps a hash space (`0` to `2^32 - 1` or `2^64 - 1`) onto a wrap-around circle (**Hash Ring**). Both servers and keys are hashed with fast non-cryptographic hashes (`MurmurHash`, `xxHash`), and each key is owned by the first server positioned clockwise from its hash.\n\n**Under the Hood Step-by-Step:** Placing only 3–5 physical servers onto the ring produces uneven arcs, overloading one lucky server (**Skew**). Production implementations fix this with **Virtual Nodes (vnodes)**: each physical machine registers 100–200 virtual tokens (`nodeA#1`..`nodeA#200`) scattered around the ring. Vnodes smooth key distribution evenly and spread failover traffic across *all* surviving hosts rather than slamming a single neighbor. Clients or routers store sorted vnode positions and locate owners in `O(log V)` via **Binary Search**.\n\n**Scale & Practical Impact:** Dynamo-style NoSQL databases (Cassandra, DynamoDB), distributed caches (Memcached), and sticky WebSocket routers (Discord Guilds) rely on consistent hashing so scaling out doesn’t trigger a thundering cache stampede. Variants like **Redis Cluster** achieve a similar goal using a fixed map of **16,384 hash slots** assigned dynamically across shards.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Düğümlerin sık sık eklendiği veya düştüğü dağıtık önbelleklerde (Memcached/Redis), durumlu WebSocket odalarında ve NoSQL veri bölümlemede (Sharding) `1/N` taşınma maliyeti için kullan.',
          en: 'Use Consistent Hashing with Virtual Nodes for elastic distributed caches, sticky stateful routing (chat rooms/game lobbies), and auto-sharded NoSQL storage.',
        },
        avoidWhen: {
          tr: 'Tüm düğümlerin tamamen birbirinin aynısı ve durumsuz (stateless) olduğu standart HTTP API’lerin önünde karmaşık hash halkası kurma; basit Round-Robin veya Least Connections daha eşit CPU dağılımı sağlar.',
          en: 'Avoid sticky consistent-hash routing in front of purely stateless HTTP backends—simple Least Connections or Round-Robin balances CPU spikes more evenly.',
        },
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
        tr: 'API’ni dünyaya açtığın gün iki gerçek tehlikeyle karşılaşırsın: ya kötü niyetli bir bot ya da bozuk bir mobil uygulama döngüsü saniyede binlerce istek atarak sunucunu eritir, ya da senin çağırdığın bir dış servis (ör. ödeme veya SMS sağlayıcısı) yavaşlayıp çöktüğünde senin iş parçacıkların onun yanıtını beklerken birikir ve kendi sistemin de düşer.\n\n**Hız Sınırlama (Rate Limiting)** kapıdaki güvenlik görevlisi gibidir: her kullanıcıya veya IP adresine belirli bir kota verir, kotayı aşana hemen `429 Too Many Requests` yanıtıyla "biraz bekle" der. **Devre Kesici (Circuit Breaker)** ise evdeki elektrik sigortası gibidir: bir dış servis arka arkaya hata veriyorsa sigortayı attırır ve bir süre o servise hiç istek yollamadan anında güvenli bir yedek yanıt döner.\n\nBu iki dayanıklılık deseni, tek bir hatalı istemcinin veya çöken bir yan servisin tüm platformu aşağı çektiği zincirleme çöküşleri (**Cascading Failures**) önler.',
        en: 'Once an API goes live, two threats inevitably strike: either a scraper bot or buggy client loop floods you with thousands of requests per second, or a third-party dependency (payment gateway, email API) slows to a crawl and piles up your threads until your own servers crash.\n\n**Rate Limiting** acts like a club bouncer at the door: it tracks each user or IP’s quota and politely rejects excess bursts with `429 Too Many Requests` before they reach your database. A **Circuit Breaker** works like your home fuse box: if a downstream dependency fails repeatedly, it trips open and fails fast without waiting on doomed 30-second timeouts.\n\nTogether, these resilience patterns stop local glitches from spiraling into full-blown **Cascading Failures** across microservices.',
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
        tr: '**Temel Mekanizma:** Hız sınırlamada dört yaygın algoritma kullanılır: **Token Bucket** (kovaya sabit hızla jeton eklenir, kapasite kadar ani sıçramaya/burst izin verir), **Leaky Bucket** (sabit çıkış hızıyla trafiği düzleştirir), **Fixed Window** (dakika sınırında 2 kat trafik sızıntısı riski taşır) ve Redis `ZSET`/Lua ile atomik çalışan **Sliding Window Counter**.\n\n**Perde Arkasında Adım Adım:** **Circuit Breaker** ise üç durumlu bir **Sonlu Durum Makinesi (FSM)** yürütür: normalde **`CLOSED`** durumundadır ve istekleri geçirir; son `N` istekte hata veya zaman aşımı oranı eşiği (ör. %50) geçerse **`OPEN`** durumuna atlar ve soğuma süresi (ör. 30 sn) boyunca alt servise hiç dokunmadan anında hata/fallback döner. Süre bitince **`HALF-OPEN`** konumuna geçip yalnızca 1–3 deneme isteği yollar; başarılıysa tekrar `CLOSED` açılır, hata sürerse yeniden `OPEN` olur.\n\n**Ölçek & Pratik Etki:** Çoklu API sunucusu çalışırken yerel RAM sayaçları yerine dağıtık **Redis + Atomik Lua Script** ile hız sınırı tutulmalıdır; aksi halde `N` sunucu limiti `N` katına çıkarır. İstemci tarafında `429` veya `503` yanıtı alındığında mutlaka `Retry-After` başlığına uyulmalı ve **Exponential Backoff + Jitter** ile yeniden denenmelidir.',
        en: '**Core Mechanism:** Rate limiters pick among four core algorithms: **Token Bucket** (refills tokens steadily up to a burst capacity—most popular at API gateways), **Leaky Bucket** (smooths bursts into a constant outflow), **Fixed Window** (simple counters, vulnerable to 2x boundary spikes), and **Sliding Window** (accurate rolling counts via atomic Redis `ZSET` or Lua scripts).\n\n**Under the Hood Step-by-Step:** A **Circuit Breaker** runs a 3-state **Finite State Machine**: in **`CLOSED`**, requests flow normally while tracking error rates; once failures cross a threshold (say >50% over 20 calls), it trips **`OPEN`** and fails fast for a cooldown window (e.g., 30s) without hammering the struggling dependency. When cooldown expires, **`HALF-OPEN`** lets a handful of probe requests through—closing the circuit if healthy, or re-opening immediately if still failing.\n\n**Scale & Practical Impact:** Behind load balancers, store rate-limit buckets in centralized **Redis** (using atomic Lua scripts so read-check-decrement never races) or approximate locally with periodic sync for ultra-high QPS edges. Always emit standard `Retry-After` and `X-RateLimit-Remaining` headers so well-behaved clients back off gracefully.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm dışa açık API uçlarında kötüye kullanımı/DDoS’u kesmek için Token Bucket veya Sliding Window Rate Limiter; yavaşlayabilen dış ödeme/AI/webhook servis çağrılarında ise zaman aşımı + Circuit Breaker kullan.',
          en: 'Enforce Token Bucket or Sliding Window rate limits on every public API edge, and wrap flaky or slow downstream calls (payments, third-party APIs) with timeouts and Circuit Breakers.',
        },
        avoidWhen: {
          tr: 'Bir veritabanı bağlantısı veya iç servis her hata verdiğinde Circuit Breaker’ı körlemesine tetikleyip kullanıcı girdisi kaynaklı `400 Bad Request` hatalarını sunucu çöküşü sayma; yalnızca `5xx` ve timeout hatalarını sigorta sayacına dahil et.',
          en: 'Avoid counting client `4xx` validation errors toward Circuit Breaker failure thresholds—only trip on `5xx`, connection resets, and timeouts so bad user inputs don’t shut down healthy dependencies.',
        },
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

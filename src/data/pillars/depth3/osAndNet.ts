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
        tr: 'Bir fırına kek koyup iki saniyede bir kapağı açarak "Pişti mi?" diye sormak bütün vaktini tüketir; üstelik aynı anda yüz fırına bakıyorsan hiçbir iş yapamazsın. Bunun yerine zamanlayıcı kurup başka işlerinle ilgilenir ve yalnızca zil çaldığında mutfağa dönersin.\n\nAynı sorun yüksek trafikli ağ sunucularında da yaşanır: sunucuya on binlerce kullanıcı bağlıyken işlemci her bağlantıya durmadan "Veri geldi mi?" diye sorarsa kaynaklar yalnızca boş kontrolde erir. Modern işletim sistemleri, uygulamanın yalnızca gerçekten veri gelen bağlantılar için uyandırılmasını sağlar.\n\nBu olay güdümlü yaklaşım sayesinde NGINX, Redis ve Node.js gibi sunucular, devasa iş parçacığı orduları açmadan yalnızca bir avuç işçiyle yüz binlerce eşzamanlı bağlantıyı akıcı biçimde yönetebilir.',
        en: 'Opening an oven every two seconds to ask "Done yet?" wastes your afternoon—and if you are baking a hundred cakes at once, checking every door non-stop is impossible. Setting a timer lets you work productively until the bell actually rings.\n\nNetwork servers face the exact same hurdle: if a server tracks tens of thousands of open connections and keeps asking each one "Any bytes yet?", the CPU burns out checking silent sockets. Modern operating systems solve this by watching connections centrally and waking your program *only* when real bytes arrive.\n\nThat event-driven model is how NGINX, Redis, and Node.js serve huge numbers of concurrent users on minimal memory and just a handful of CPU threads.',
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
        tr: '**Donanım Kesmeleri (IRQ) ve `select`/`poll`’un O(n) Sınırı:** Ağ kartı, NVMe SSD veya klavye veri aldığında CPU’ya elektriksel bir **Donanım Kesmesi (IRQ)** gönderir ve meşgul bekleme (busy-wait) ihtiyacını ortadan kaldırır. Yazılım tarafında ise eski `select()` ve `poll()` çağrıları her döngüde tüm dosya tanımlayıcı dizisini çekirdeğe kopyalayıp `O(n)` taradığı için **C10K (10.000 bağlantı)** darboğazına takılırdı.\n\n**`epoll` / `kqueue` Hazır Listesi ve Red-Black Tree Yapısı:** Linux **`epoll`** (macOS/BSD’de **`kqueue`**), kayıtlı soketleri çekirdek içinde bir **Red-Black Tree** üzerinde tutar ve ağ kesmeleri geldikçe yalnızca aktif soketleri bir **Ready List** kuyruğuna ekler; böylece `epoll_wait()` hazır olayları `O(1)` sürede döndürür.\n\n**`io_uring` Paylaşılan Halkaları ve Birleşik Asenkron Disk/Ağ I/O:** Modern **`io_uring`**, kullanıcı alanı ile çekirdek arasında paylaşılan iki kilit-siz dairesel tampon (**Submission Queue** ve **Completion Queue**) ile işlem başına sistem çağrısı maliyetini neredeyse sıfırlar. Üstelik klasik `epoll` yerel tamponlu disk dosyalarında hâlâ bloklanabildiği (`libuv`’nin arka plan thread havuzu açmasını gerektirdiği) halde, `io_uring` hem soketleri hem NVMe depolamayı tek gerçek asenkron halka altında birleştirir.',
        en: '**Hardware IRQs & The O(n) select/poll Bottleneck:** Peripherals (NICs, NVMe SSDs) assert an electrical **Interrupt (IRQ)** when data arrives so the CPU avoids busy-waiting. On the software side, legacy `select()` and `poll()` copied the entire file descriptor array into the kernel on every tick and scanned it in `O(n)` time—causing the classic **C10K bottleneck**.\n\n**epoll / kqueue Kernel Readiness & Red-Black Trees:** Linux **`epoll`** (and BSD/macOS **`kqueue`**) stores monitored sockets inside a kernel **Red-Black Tree** and appends only active sockets to a **Ready List** as interrupts fire, returning ready events via `epoll_wait()` in `O(1)` time.\n\n**io_uring Lock-Free Rings & Unified Async Disk/Socket I/O:** Modern **`io_uring`** removes per-operation syscalls by sharing two lock-free ring buffers (**Submission Queue** and **Completion Queue**) between User and Kernel Space. Crucially, while `epoll` can still block on buffered local files (forcing `libuv` into helper thread pools), `io_uring` brings unified async I/O to both sockets and NVMe drives.',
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
        tr: 'Bilgisayarında `rapor.pdf` adında bir dosya kaydettiğinde, diskin içinde bu verinin gerçekten "rapor.pdf" kelimesiyle arandığını düşünebilirsin. Oysa dosya sistemi insan okunur dosya adını ayrı bir etikette tutar; içeride her dosya benzersiz bir kimlik numarasıyla takip edilir.\n\nKlasör dediğimiz şey ise yalnızca "dosya adı -> dosya kimlik numarası" eşleştirmesini saklayan küçük bir rehber tablodur. Aynı disk üzerinde 10 GB’lık bir videoyu bir klasörden diğerine taşıdığında işlemin göz açıp kapayıncaya kadar bitmesinin sebebi budur: dev video verisi yerinden kıpırdamaz, yalnızca iki klasör tablosundaki isim kaydı güncellenir.\n\nAyrıca elektrik aniden kesildiğinde yarım kalmış yazmalar yüzünden tüm dizin yapısının bozulmaması için dosya sistemleri değişiklikleri önce güvenli biçimde kaydeder; böylece sistem yeniden açıldığında tutarlı kalır.',
        en: 'When you save `report.pdf`, it is tempting to picture the drive storing bytes under that exact text name. In truth, Unix-like filesystems separate human names from file identity: every file is tracked internally by a numeric ID, while filenames stay purely in directory lookup tables.\n\nA folder is simply a small directory table pairing `filename -> file ID`. That is why moving a 10 GB video from one folder to another on the same drive finishes instantly—zero video bytes move across storage chips; only two directory entries change.\n\nTo prevent sudden power outages from scrambling files mid-write, modern filesystems also record pending changes safely before altering live structures, keeping storage recoverable after crashes.',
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
        tr: '**Inode Metadata Yapısı, Hard Link ve Symlink Farkı:** Bir **Inode (Index Node)** dosyanın boyutunu, sahibini, `chmod` izinlerini, zaman damgalarını, referans sayacını (`link_count`) ve blok/extent işaretçilerini tutar—ancak *dosya adını saklamaz*. **Hard Link** aynı Inode’a ikinci bir dizin girişi ekleyip `link_count` değerini artırır; çekirdek blokları ancak hem `link_count == 0` olduğunda hem de açık dosya tanımlayıcıları kapandığında siler. **Symbolic Link (Symlink)** ise hedef yol metnini taşıyan ayrı bir Inode’dur ve hedef taşınırsa kırılır (Dangling Link).\n\n**Çökme Güvenliği: Journaling (`ext4`) vs Copy-on-Write (`APFS`/`ZFS`):** **Journaling** dosya sistemleri (`ext4`, `NTFS`) yerindeki blokları değiştirmeden önce metadata güncellemelerini sıralı bir günlüğe yazar. **Copy-on-Write (CoW)** sistemler (`APFS`, `ZFS`, `Btrfs`) ise yeni veriyi boş bloklara yazıp kök ağaç işaretçisini atomik olarak çevirir; böylece hem çökme güvenliği hem de sıfır-kopyalı anlık snapshot’lar sağlar.\n\n**OS Page Cache, `fsync()` Dayanıklılığı ve Inode Tükenmesi:** Çekirdek disk bloklarını boş RAM’deki **OS Page Cache** üzerinde önbellekler; `write()` veriyi genelde önce buraya bıraktığı için veritabanları kalıcı flash diske inişi garantilemek üzere `fsync()` çağırır. Ayrıca milyonlarca 1 KB’lık dosya oluşturmak gigabaytlar dolmadan sabit boyutlu **Inode** tablosunu tüketebilir.',
        en: '**Inode Metadata, Reference Counts, Hard Links & Symlinks:** An **Inode (Index Node)** holds file size, owner, `chmod` permissions, timestamps, `link_count`, and physical block/extent pointers—yet *never stores the filename*. A **Hard Link** adds another directory entry targeting the same Inode and bumps `link_count`; blocks are freed only when `link_count == 0` *and* zero open file descriptors remain. A **Symlink** is a separate Inode holding a path string, which breaks if the target moves.\n\n**Crash Safety: Write-Ahead Journaling vs Copy-on-Write (CoW):** **Journaling** filesystems (`ext4`, `NTFS`) record intended metadata changes sequentially in a journal before mutating live structures. **Copy-on-Write** filesystems (`APFS`, `ZFS`, `Btrfs`) write modified blocks elsewhere and atomically flip tree root pointers—eliminating partial overwrites while unlocking instant zero-copy snapshots.\n\n**OS Page Cache, fsync() Durability & Inode Exhaustion:** The kernel caches recent disk blocks in unused RAM via the **OS Page Cache**. Because `write()` usually returns after dirtying Page Cache, databases invoke `fsync()` on transaction logs for hardware durability—and systems storing millions of tiny 1 KB files must guard against exhausting fixed Inode tables long before disk gigabytes run out.',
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
        tr: 'Bir garsonun aynı anda yirmi masaya nasıl yetiştiğini düşün: birinci masanın siparişini mutfağa ilettikten sonra yemeğin pişmesini ocağın başında dikilerek beklemez. Hemen diğer masaların siparişini alır; mutfak zili çaldığı an hazır yemeği masaya bırakır. Eğer garson yemek pişene kadar kıpırdamasaydı tüm restoran tek bir sipariş yüzünden kilitlenirdi.\n\n**Event Loop** ve **`async/await`** tam olarak bu akıllı bekleme modelini koda taşır. Program veritabanından veya başka bir servisten yanıt beklerken bekleme işini işletim sistemine bırakır ve hemen diğer kullanıcının isteğini işlemeye geçer; yanıt döndüğünde bekleyen kod kaldığı yerden sürer.\n\nBu sayede Node.js, Python `asyncio` ve Rust `Tokio` gibi yapılar binlerce ağır iş parçacığı açmadan ve kilit karmaşasına girmeden çok sayıda ağ isteğini akıcı biçimde yürütebilir.',
        en: 'Think about how one nimble waiter serves twenty tables effortlessly: after handing Table 1’s order to the kitchen, they don’t stand frozen by the stove waiting for it to bake. They take orders across other tables, and only return to Table 1 when the kitchen bell rings.\n\nThe **Event Loop** and **`async/await`** bring that exact pattern to software. When code needs to wait on a database query or HTTP request, it yields control cleanly to the OS and handles other ready requests immediately—resuming the paused task the instant bytes return.\n\nThis lets runtimes like Node.js, Python `asyncio`, and Rust `Tokio` juggle huge numbers of concurrent network connections on minimal RAM without heavy thread fleets or mutex deadlocks.',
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
        tr: '**İşbirlikçi Çoklu Görev ve Coroutine Durum Makineleri:** **Event Loop**, **İşbirlikçi Çoklu Görev (Cooperative Multitasking)** uygular: bir fonksiyon `await` ile kontrolü bırakana kadar başka kod araya giremediğinden düşük seviye veri yarışı yaşanmaz. Derleyici veya runtime, `async` fonksiyonu bir **State Machine** ya da **Promise Continuation** yapısına dönüştürüp bekleyen soketi OS `epoll`/`kqueue` döngüsüne kaydeder.\n\n**Call Stack, Microtask ve Macrotask Kuyruk Önceliği:** Her döngü turunda **Call Stack** boşaldığı anda Event Loop önce tüm **Microtask Queue** işlerini (`Promise.then`, `queueMicrotask`, `await` devamları) sonuna kadar tüketir; ardından **Timer / Macrotask Queue** (`setTimeout`) ve işletim sisteminden gelen hazır I/O geri çağrılarını sırayla yürütür.\n\n**I/O-Bound Ölçekleme, Cluster Modu ve Worker Thread Aktarımı:** Web API’leri zamanlarının %90’ından fazlasını veritabanı ve ağ yanıtı bekleyerek (**I/O-Bound**) geçirdiği için Event Loop düşük bellekle binlerce bağlantıyı taşır. Tüm CPU çekirdeklerini kullanmak için çekirdek başına bir süreç (Cluster mode) çalıştırılır ve `bcrypt`, görsel küçültme veya dev JSON ayrıştırma gibi CPU yoğun işler **Worker Threads** havuzuna aktarılır.',
        en: '**Cooperative Multitasking & Compiler Coroutine State Machines:** An **Event Loop** runs **Cooperative Multitasking**: execution proceeds atomically until hitting an `await` yield point, eliminating shared-memory thread races. Compilers/runtimes lower `async` functions into lightweight **State Machines** or **Promise continuations** wired directly to OS `epoll`/`kqueue`.\n\n**Call Stack, Microtask Draining & Timer/I/O Phases:** On every tick once the **Call Stack** empties, the loop drains the entire **Microtask Queue** (`Promise.then`, `await` resumptions) before advancing to timers (`setTimeout`) and ready OS I/O callbacks.\n\n**I/O-Bound Scaling, Multi-Core Clustering & CPU Offloading:** Because web APIs and streaming proxies spend >90% of wall time waiting on databases and sockets (**I/O-Bound**), Event Loops scale cleanly with tiny RAM. To saturate all CPU cores, production services run one Event Loop process per core and offload CPU-heavy work (`bcrypt`, image resizing, huge JSON parsing) to **Worker Threads**.',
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
        tr: 'Birden fazla iş parçacığı ortak bir veriye dokunduğunda, durumu korumak için tek bir araç her işe uymaz; kaynağa aynı anda kaç işçinin gireceğine ve işlemin ne kadar süreceğine göre üç farklı yaklaşım arasından seçim yapılır.\n\n**Mutex** tek kişilik kilitli bir oda gibidir: içeri giren kapıyı kapatır ve yalnızca o işçi kilidi geri açabilir. **Semafor (Semaphore)** aynı anda belirli sayıda işçinin geçmesine izin veren sayaçlı bir kapıdır. **Atomik İşlemler** ise hiç bekleme odası kurmadan, donanımın tek bir bölünemez adımda sayıyı doğrudan güncellemesini sağlar.\n\nDoğru aracı seçmek hem veri bozulmasını önler hem gereksiz kuyrukları ortadan kaldırır; ayrıca birden fazla kilidi tutarsız sırayla almanın sistemi neden sonsuza kadar dondurduğunu canlı laboratuvarda net biçimde görebilirsin.',
        en: 'When multiple threads share state, no single coordination tool fits every case—you pick among three distinct primitives depending on how many workers may enter at once and how complex the update is.\n\nA **Mutex** acts like a single-occupancy locked room: one worker enters, shuts the door, and only that owner can unlock it. A **Semaphore** is a counting gate allowing up to `N` concurrent workers through a shared pool. **Atomics** skip locks entirely, asking the processor to update a single value in one uninterruptible hardware step.\n\nChoosing the right primitive avoids both silent data corruption and unnecessary queues—while interactive deadlock labs show why grabbing multiple Mutexes in inconsistent order freezes systems permanently.',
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
        tr: '**Sahiplik, Sayaç ve Kilit-Siz CAS (`Mutex` vs `Semaphore` vs `Atomics`):** **Mutex** sıkı sahiplik kuralına bağlıdır—kilidi alan thread bırakmak zorundadır. **Semafor** sahiplik taşımayan bir izin sayacıdır (`wait`/`post`); sınırlı havuzları sınırlar veya üretici/tüketici arası sinyal verir. **Atomik işlemler** ise kilit almadan `LOCK XADD` veya **Compare-And-Swap (`CAS`)** gibi bölünemez CPU komutlarıyla tek makine kelimesini günceller.\n\n**`CAS` Döngüsü ve Linux `futex` Hızlı Yolu:** `CAS(addr, expected, next)` bellek değerinin hâlâ `expected` olduğunu kontrol edip tek önbellek tutarlılığı işleminde `next` yazar; başka bir çekirdek araya girdiyse `false` döner ve çağıran yeni değerle tekrar dener. Modern **`futex`** tabanlı Mutex’ler de kilit boşken Kullanıcı Alanında tek bir atomik `CAS` ile sıfır sistem çağrısıyla alınır ve yalnızca çekişme olduğunda çekirdekte uyur.\n\n**Deterministik Kilit Sıralaması ve Cache Line Bouncing Azaltma:** İki veya daha fazla Mutex alınırken (ör. iki hesap arası transfer) Deadlock’u matematiksel olarak imkânsız kılmak için sabit **Kilit Sıralaması (`lock(minId)` sonra `lock(maxId)`)** uygulanır. Yoğun çok çekirdekli çekişmede ise tek global atomik veya kilidi dövmek çekirdekler arası **Cache Line Bouncing** yarattığından sayaçlar çekirdek/parça başına bölünerek (sharding) periyodik toplanır.',
        en: '**Ownership, Permit Counters & Lock-Free CAS Primitives:** A **Mutex** enforces strict ownership—only the thread that locked it may unlock it. A **Semaphore** is an unowned permit counter (`wait`/`post`) suited to capping resource pools or producer-consumer signaling. **Atomics** mutate single machine words lock-free using indivisible CPU instructions such as `LOCK XADD` and **Compare-And-Swap (`CAS`)**.\n\n**CAS Retry Loops & Linux futex User-Space Fast Paths:** `CAS(addr, expected, next)` verifies `*addr == expected` and swaps in `next` inside one atomic cache-coherency transaction; if another core modified `*addr`, `CAS` returns `false` and the caller retries. Modern **`futex`**-backed Mutexes execute an atomic `CAS` fast path purely in User Space when uncontended and enter the kernel to sleep only on real contention.\n\n**Deterministic Lock Ordering & Mitigating Cache-Line Bouncing:** Whenever acquiring multiple Mutexes (e.g., transferring between two accounts), enforcing deterministic **Lock Ordering** (`lock(minId)` then `lock(maxId)`) eliminates circular deadlocks mathematically. Under heavy multi-core contention, hammering one shared atomic causes severe **Cache-Line Bouncing** across cores—so shard hot counters per core/thread and aggregate periodically.',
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
        tr: 'Programlar sanal bellek adresleri kullandığı için işlemci her veri erişiminde "bu adres gerçek RAM’de nerede?" sorusunu yanıtlamak zorundadır. Eğer işlemci her komutta önce RAM’deki tam haritaya bakmak zorunda kalsaydı, her okuma iki kat yavaşlar ve programlar sürünürdü.\n\nBunu hızlandırmak için işlemciler kendi yongalarının içine süper hızlı ama küçük bir adres kısayol defteri (**TLB**) koyar. Az önce kullandığın adreslerin çevirisi bu defterde hazırsa sorgu anında biter; yoksa donanım RAM’deki tam **Sayfa Tablosuna (Page Table)** iner.\n\nEğer aranan bellek parçası henüz fiziksel RAM’e hiç yüklenmemişse **Page Fault** oluşur ve işletim sistemi devreye girip o parçayı SSD’den veya boş bellekten getirir. Bu üç kademeli akışı canlı izlemek bellek yerelliğinin performansı neden bu kadar etkilediğini açıklar.',
        en: 'Because programs work with virtual pointers, the processor must translate every pointer into a physical RAM location before loading data. If the CPU had to read a full translation map from slow RAM on every instruction, every program would run several times slower.\n\nTo avoid that bottleneck, processors keep a tiny, ultra-fast shortcut notebook right inside the chip: the **TLB**. When recent translations sit in the TLB, lookups finish almost instantly; only misses fall back to walking the full **Page Table** in RAM.\n\nIf the needed chunk isn’t mapped into physical RAM at all yet, the CPU triggers a **Page Fault**, letting the operating system load it from SSD or assign a fresh frame. Watching those three steps in the simulator shows why memory locality and page size drive speed.',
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
        tr: '**Çok Seviyeli Radix Page Table ve PTE Koruma Bitleri:** 64-bit adres alanı düz bir dizi için aşırı seyrek olduğundan, sistemler 4 KB sayfaları **4 veya 5 seviyeli Radix Page Table** ağacıyla eşler. En alt yapraktaki her **Page Table Entry (PTE)** fiziksel çerçeve adresinin yanında `Present`, `Read/Write`, `Execute-Disable (NX)`, `User` ve `Dirty` donanım koruma bitlerini taşır.\n\n**VPN/Offset Ayrımı, Donanım TLB Yürüyüşü ve Page Fault Türleri:** MMU sanal adresi **Virtual Page Number (VPN)** ve 12-bit **Page Offset** olarak böler; önce **TLB**’ye bakar (~1 ns), yoksa `CR3` yazmacından başlayarak RAM’deki tabloyu yürür (~80 ns). `Present == 0` ise **Page Fault** kesmesi doğar: çekirdek `Minor Fault`’ta hemen RAM/page cache’ten veya tembel `malloc` sıfırlamasından bağlar, `Major Fault`’ta ise thread’i durdurup SSD/Swap’tan 4 KB okur.\n\n**TLB Kapsama Sınırı, Statik HugePages ve THP Tuzağı:** Standart bir TLB ~64–1.500 girdi tutar ve 4 KB sayfalarla yalnızca birkaç megabayt belleği kapsar. 64+ GB veritabanlarında rastgele erişim sürekli **TLB Thrashing** yarattığından **2 MB Statik HugePages** TLB kapsamasını 512 kat artırır; ancak Redis gibi gecikme hassas sistemlerde otomatik **Transparent Huge Pages (THP)** arka plan birleştirmeleri nedeniyle duraklamalar üretir.',
        en: '**Multi-Level Radix Page Tables & PTE Protection Bits:** Because 64-bit address spaces are too sparse for flat arrays, CPUs map 4 KB pages via a **4- or 5-level Radix Page Table**. Each leaf **Page Table Entry (PTE)** stores the physical frame address plus hardware flags: `Present`, `Read/Write`, `Execute-Disable (NX)`, `User`, and `Dirty`.\n\n**VPN/Offset Split, Hardware Table Walks & Page Faults:** The MMU splits every virtual address into a **Virtual Page Number (VPN)** and 12-bit **Page Offset**, probing the **TLB** first (~1 ns) and falling back to a `CR3`-rooted hardware walk (~80 ns). When `Present == 0`, a **Page Fault** fires: **Minor Faults** resolve immediately in RAM (page cache or lazy `malloc` zero-fill), whereas **Major Faults** block the thread to read 4 KB from SSD/Swap.\n\n**TLB Reach Limits, Static 2 MB HugePages & The THP Trap:** Typical TLBs hold ~64–1,500 entries, covering only a few megabytes of 4 KB pages. On 64+ GB databases, random pointer chasing triggers constant **TLB Thrashing**—enabling static **2 MB HugePages** expands TLB reach 512x, whereas automatic **Transparent Huge Pages (THP)** must be disabled for Redis due to Copy-on-Write stalls.',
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
        tr: 'Konteynerleri ilk kez öğrenen çoğu kişi Linux çekirdeğinin içinde gizli bir sanal makine motoru olduğunu sanır. Oysa çekirdekte "konteyner" adında tek bir kavram bile yoktur; Docker ve Kubernetes dediğimiz yapılar, çekirdekte uzun süredir var olan üç temel özelliğin akıllıca birleşimidir.\n\nBirincisi sürece yalnızca kendi dünyasını gösteren bir görünürlük duvarı örer. İkincisi komşu uygulamaların hakkını yememesi için işlemci ve bellek tüketimine kesin üst sınır koyar. Üçüncüsü ise ortak taban dosyaları çoğaltmadan paylaşan katmanlı bir dosya alanı kurar.\n\nBu üç parçayı anlamak bulut ortamındaki pek çok gizemi bir anda çözer: bir servisin neden bellek sınırından aniden kapandığını, iki konteynerin neden aynı yerel adresten konuşamadığını ve güncellemelerin neden saniyeler içinde indiğini hemen görürsün.',
        en: 'Many engineers assume Linux hides a miniature virtual-machine hypervisor inside the kernel. In reality, the Linux kernel has no single primitive called a "container"—Docker and Kubernetes simply combine three existing kernel features cleanly.\n\nThe first builds a visibility wall so a process sees only its own private process list, network, and folders. The second acts like a strict utility meter capping how much CPU and RAM it may consume. The third stacks shared read-only base files beneath a thin writable scratchpad.\n\nGrasping these three building blocks demystifies cloud operations immediately: why a container dies abruptly on memory spikes, why separate containers cannot share `localhost`, and why tiny app updates skip re-downloading gigabytes of base OS layers.',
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
        tr: '**Yedi Linux Namespace Türü (Görünürlük İzolasyonu):** Linux görünürlüğü yedi **Namespace** ile ayırır: **`pid`** (giriş noktasının `PID 1` olduğu özel süreç ağacı), **`net`** (özel sanal NIC, portlar ve yönlendirme tablosu), **`mnt`** (bağlama noktaları), **`uts`** (hostname), **`ipc`**, **`user`** (konteyner `root` UID `0`’ı hostta yetkisiz kullanıcıya eşleme) ve **`cgroup`**. Kubernetes **Pod** içindeki yan konteynerlere ortak `net` Namespace vererek onların `localhost` üzerinden konuşmasını sağlar.\n\n**`cgroups v2` Kota Denetimi, `OOMKilled (137)` ve CPU Throttling:** `containerd`/`runc` konteyneri başlatırken `clone()` ile Namespace’leri açar ve süreci `/sys/fs/cgroup/...` altına bağlar. RAM sınırı (`memory.max`) aşılırsa çekirdek OOM Killer süreci `SIGKILL` (çıkış kodu `137`) ile kapatır; `cpu.max` aşılırsa süreç öldürülmez, bir sonraki 100 ms’lik CFS dönemine kadar duraklatılır (**CPU Throttling**).\n\n**OverlayFS Birleşimi, Volume İhtiyacı ve Host `/proc/meminfo` Tuzağı:** **OverlayFS**, salt-okunur `lowerdir` katmanlarını ince Copy-on-Write `upperdir` ile birleştirir; yoğun veritabanı yazmaları kopyalama yükünü atlamak için harici **Volume** kullanır. Ayrıca eski çalışma zamanlarının cgroup yerine host `/proc/meminfo` dosyasını okuyup aşırı bellek ayırması klasik `OOMKilled` sebebidir.',
        en: '**The Seven Linux Namespaces (Visibility Isolation):** Linux partitions visibility across seven **Namespaces**: **`pid`** (private process tree starting at `PID 1`), **`net`** (virtual NIC, ports, routing), **`mnt`** (mounts), **`uts`** (hostname), **`ipc`**, **`user`** (mapping container UID `0` to an unprivileged host UID), and **`cgroup`**. Kubernetes **Pods** share one `net` namespace across sidecars so they communicate over `localhost`.\n\n**cgroups v2 Enforcement, OOMKilled (137) & CPU Throttling:** `containerd`/`runc` invokes `clone()` with namespace flags and registers the process under **`cgroups v2`** (`/sys/fs/cgroup/...`). Exceeding `memory.max` triggers the scoped OOM Killer (`SIGKILL`, exit `137`); exceeding `cpu.max` pauses threads until the next 100 ms CFS quota window (**CPU Throttling**) rather than killing them.\n\n**OverlayFS Union Mounting, Volume Bypass & Host-Metric Traps:** **OverlayFS** unions read-only `lowerdir` image layers beneath a thin Copy-on-Write `upperdir`, so write-heavy databases mount persistent **Volumes** to bypass copy-up overhead. Meanwhile, older runtimes reading host `/proc/meminfo` instead of cgroup limits routinely over-allocate and crash with `OOMKilled`.',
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
        tr: 'İnternet ilk kurulduğunda yaklaşık dört milyar ağ adresinin herkese ömür boyu yeteceği düşünülmüştü. Oysa bugün dünyada yirmi milyardan fazla telefon, bilgisayar, akıllı saat, sensör ve bulut sunucusu çevrimiçi; her cihaza tekil bir genel numara verseydik adresler yıllar önce tamamen tükenirdi.\n\nBu kıtlık **Özel Ağlar (Private Networks)** ve **NAT (Ağ Adres Çevirisi)** ile aşıldı: evindeki veya ofisindeki her cihaz yalnızca içeride geçerli yerel numaralar alır. Modeminiz ise dış dünyaya tek bir genel kapıdan çıkar, hangi cihazın dışarıya istek attığını not eder ve gelen yanıtı içerideki doğru cihaza geri teslim eder.\n\n**Alt Ağ Bölümleme (Subnetting)** ise büyük bir adres havuzunu düzenli mahallelere ayırmanın yoludur; bulut mimarilerinde veritabanlarını dış dünyaya kapalı iç mahallelere, web kapılarını ise açık bölümlere yerleştirmenin temelini oluşturur.',
        en: 'When the early internet launched, roughly four billion addresses sounded practically infinite. Today, over twenty billion phones, laptops, watches, sensors, and servers sit online—so assigning every single gadget a unique global address would have run out years ago.\n\nEngineers solved this crunch with **Private Subnets** and **NAT (Network Address Translation)**. Devices inside your home or office receive reusable local numbers, while your router shares one public doorway—tracking outbound requests and forwarding incoming replies back to the right local device.\n\nMeanwhile, **Subnetting** divides large address pools into tidy neighborhoods, letting cloud architects lock databases safely inside private zones unreachable from the internet while exposing only entry gateways publicly.',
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
        tr: '**CIDR Önek Matematiği ve Alt Ağ Bölümleme:** **CIDR (Classless Inter-Domain Routing)** gösterimi (`10.0.2.0/24`), 32-bit IPv4 adresinin ilk `24` bitinin **Ağ Öneki (Network Prefix)**, kalan `32 - 24 = 8` bitinin ise cihazlar (**Host Bits**) için ayrıldığını bildirir. `2^8 = 256` adresin ağ (`.0`), broadcast (`.255`) ve bulut yönlendirici/DNS rezervasyonları çıkarıldığında ~251–254 kullanılabilir IP kalır.\n\n**PAT / NAPT Çeviri Tablosu ve Paket Başlık Yazımı:** Ev ve bulut yönlendiricileri aslında **PAT (Port Address Translation)** çalıştırır. Telefon `192.168.1.5:5201` adresinden dışarı çıktığında yönlendirici geçici bir port açıp **NAT Tablosuna** `192.168.1.5:5201 <-> PublicIP:40001` yazar ve paket başlığını değiştirir; dış sunucu `:40001` portuna döndüğünde eşlemeyi tersine çevirip yerel ağa iletir.\n\n**Bulut VPC Mimarisi, NAT Traversal ve IPv6:** Bulut **VPC**’leri genelde `/16` (65.536 IP) bloklarını `/24` **Public Subnet** (Internet Gateway) ve **Private Subnet** (dışarıya sadece **NAT Gateway** üzerinden çıkan) dilimlerine böler. Asimetrik NAT doğrudan P2P bağlantıyı zorlaştırdığı için WebRTC **STUN/TURN** gerektirir; uzun vadede 128-bit **IPv6** adres kıtlığını ve NAT ihtiyacını kökten kaldırır.',
        en: '**CIDR Prefix Math & Host-Bit Allocation:** **CIDR (Classless Inter-Domain Routing)** notation such as `10.0.2.0/24` assigns the leading `24` bits of a 32-bit IPv4 address to the **Network Prefix**, leaving `32 - 24 = 8` bits (`2^8 = 256` addresses) for hosts—yielding ~251–254 usable IPs after network, broadcast, and cloud gateway reservations.\n\n**PAT / NAPT Port Translation & NAT State Tables:** Consumer and cloud NAT devices perform **PAT (Port Address Translation)**: when `192.168.1.5:5201` opens an outbound socket, the router assigns an ephemeral port like `:40001`, stores `192.168.1.5:5201 <-> PublicIP:40001` in its **NAT State Table**, and rewrites headers—reversing the mapping when replies arrive.\n\n**Cloud VPC Topology, P2P NAT Traversal & IPv6:** Cloud **VPCs** typically slice a `/16` block (65,536 IPs) into `/24` **Public Subnets** (Internet Gateway) and **Private Subnets** (databases/workers reaching the internet outbound-only via a **NAT Gateway**). Because NAT blocks unsolicited inbound packets, P2P tools like WebRTC rely on **STUN/TURN**, while 128-bit **IPv6** removes address scarcity altogether.',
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
        tr: 'Alan adı sistemini yalnızca bir site adını sayıya çeviren basit bir rehber sanmak eksik olur; tek bir alan adının altında web trafiğinden e-posta teslimine, sahiplik kanıtından sahtecilik korumasına kadar pek çok farklı görev için özelleşmiş kayıtlar yaşar. Canlıya çıkarken yapılan ayar hatalarının yarısı bu kayıt türlerini karıştırmaktan doğar.\n\nHer kayıt türü ayrı bir kartvizit görevi görür: kimi alan adını doğrudan bir sunucu numarasına bağlar, kimi başka bir barındırma adresine takma ad olarak yönlendirir, kimi de gelen e-postaların hangi posta sunucusuna gideceğini ve kimlerin senin adına mail atabileceğini duyurur.\n\n**Anycast Yönlendirme** ise küresel hızın sırrıdır: aynı adresi dünyanın dört bir yanındaki yüzlerce şehirde birden yayınlarsın; böylece İstanbul’daki veya Tokyo’daki kullanıcı aynı adrese bağlanırken ağ omurgası onu kendiliğinden fiziksel olarak en yakın merkeze ulaştırır.',
        en: 'Treating DNS as a single address lookup misses half its role—under every domain sits a suite of specialized directory cards governing web endpoints, email delivery, and anti-spoofing ownership proofs. Most launch-day domain outages happen simply from mixing up those records.\n\nEach entry serves a distinct purpose: direct records point a hostname to numeric server addresses, alias records point one hostname cleanly to another, and mail or text entries tell email providers where messages belong and who is authorized to send on your domain’s behalf.\n\n**Anycast Routing** adds global speed on top: instead of anchoring one server address in a single city, providers publish the exact same address simultaneously from hundreds of edge hubs worldwide so internet routing automatically carries every user to the nearest center.',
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
        tr: '**DNS Kaynak Kayıtları ve E-Posta Doğrulama:** Her DNS bölgesi yapılandırılmış Kaynak Kayıtları (**Resource Records**) barındırır: `A` (32-bit IPv4), `AAAA` (128-bit IPv6), `CNAME` (Canonical Name takma adı), `MX` (öncelik sıralı posta sunucusu), `NS` (yetkili ad sunucusu) ve `TXT` (ACME doğrulaması ile `SPF`, `DKIM`, `DMARC` güvenlik politikaları).\n\n**Zone Apex Kısıtı ve `CNAME Flattening` / `ALIAS` Çözümü:** RFC 1034 kuralları kök alan adında (**Zone Apex**, ör. `example.com`) `CNAME` kullanımını yasaklar—çünkü `CNAME` aynı isimde zorunlu `NS` ve `SOA` kayıtlarıyla çakışır. Modern DNS kenarları bunu hedefi dinamik çözüp doğrudan `A/AAAA` IP’si döndüren **CNAME Flattening** veya sentetik `ALIAS` kayıtlarıyla aşar.\n\n**BGP Anycast Anonsları, PoP Yönlendirmesi ve DDoS Emilimi:** **Anycast**, aynı `/24` IPv4 veya `/48` IPv6 önekini yüzlerce küresel **PoP** noktasından **BGP** ile duyurur. BGP kullanıcıyı topolojik olarak en yakın merkeze taşıyarak el sıkışma gecikmesini düşürür, DDoS taşmalarını yerel olarak emer ve bakım sırasında BGP duyurusunu çekerek TTL beklemeden saniyeler içinde trafik kaydırır.',
        en: '**DNS Resource Record Types & Mail Security Policies:** A DNS zone hosts typed **Resource Records**: `A` (32-bit IPv4), `AAAA` (128-bit IPv6), `CNAME` (canonical hostname alias), `MX` (priority-ordered mail servers), `NS` (authoritative delegates), and `TXT` (ACME challenges plus `SPF`, `DKIM`, and `DMARC` policies).\n\n**The RFC Zone-Apex Rule & CNAME Flattening / ALIAS:** RFC 1034 forbids placing a `CNAME` at a domain’s **Zone Apex** (`example.com` without `www`) because `CNAME` cannot coexist with required `NS` and `SOA` records. Modern edge DNS providers resolve this via **CNAME Flattening** or synthetic `ALIAS` records that dynamically return flattened `A`/`AAAA` answers.\n\n**BGP Anycast Announcements, Fast Failover & DDoS Absorption:** **Anycast** announces an identical `/24` IPv4 or `/48` IPv6 prefix across hundreds of global **PoPs** via **BGP**. Packets naturally follow shortest topological paths to the nearest PoP—slashing handshake latency, absorbing DDoS floods locally, and shifting traffic within seconds by withdrawing BGP routes without waiting for DNS TTLs.',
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
        tr: 'Bir web sayfasını açtığında tarayıcı aynı anda stil dosyalarını, betikleri ve onlarca görseli sunucudan ister. **HTTP/2** tüm bunları tek bir bağlantı üzerinden taşıyarak büyük hız kazandı—fakat can sıkıcı bir darboğaza takıldı: yolda tek bir paket kaybolduğunda, arkasından gelen diğer tüm dosyaların sağlam paketleri bile o kayıp paketin tekrar gelmesini beklemek zorunda kalıyordu.\n\nÜstelik evdeki Wi-Fi ağından çıkıp hücresel veriye geçtiğinde telefonunun ağ adresi değiştiği için mevcut bağlantı kopuyor ve tüm kurulum sıfırdan başlıyordu. **QUIC** ve üzerindeki **HTTP/3**, eski katı taşıma borusunu atlayıp güvenilir ve şifreli akışları **UDP** üzerinde yeniden kurdu.\n\nArtık her dosya kendi bağımsız şeridinden akar: bir şeritte paket düşse bile diğer dosyalar takılmadan yüklenir ve bağlantılar ağ adresin değişse dahi kesilmeden sürer.',
        en: 'Opening a modern webpage requires downloading scripts, stylesheets, and dozens of images at once. **HTTP/2** boosted speed by multiplexing everything through one shared connection—yet hit a stubborn bottleneck: if a single packet dropped on Wi-Fi, every other healthy file stalled behind it waiting for that one retransmission.\n\nWorse, stepping outside from Wi-Fi onto cellular changed your device’s network address, snapping open connections and forcing fresh handshakes. **QUIC (powering HTTP/3)** bypasses that rigidity by rebuilding reliable, encrypted streams cleanly over **UDP**.\n\nEach file now travels along its own independent lane: losing one packet pauses only that lane while everything else keeps flowing, and roaming between networks preserves your live session.',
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
        tr: '**Birleşik 1-RTT El Sıkışma ve 0-RTT Erken Veri (TLS 1.3 Entegrasyonu):** Eski HTTPS, TCP 3-Way Handshake (**1 RTT**) ardından TLS 1.3 el sıkışmasını (**1–2 RTT**) sıralı çalıştırırdı. **QUIC** (RFC 9000), taşıma güvenilirliğini, tıkanıklık kontrolünü ve **TLS 1.3** şifrelemesini UDP port `443` içinde tek **1-RTT** el sıkışmasında birleştirir ve bilinen sunucularda oturum biletiyle **0-RTT** erken veri gönderimine izin verir.\n\n**Şifreli Başlıklar, Bağımsız Akışlar ve Connection Migration:** QUIC, paket numaraları ve ACK çerçeveleri dahil taşıma başlıklarının neredeyse tamamını şifreleyerek ara ağ kutularının (**Middleboxes**) müdahalesini önler. Bağlantı içindeki çoklu **Streams** birbirinden izoledir; bir datagram kaybolduğunda yalnızca o akış bekler. Ayrıca oturumlar `(srcIP, srcPort, dstIP, dstPort)` dörtlüsü yerine 64-bit **Connection ID** ile izlendiğinden Wi-Fi’dan 5G’ye geçişte (**Connection Migration**) bağlantı kopmaz.\n\n**Kayıplı Ağlarda `p99` Kazancı, CPU Offload ve HTTP/2 Geri Dönüşü:** %1–3 paket kaybı olan kablosuz ağlarda HTTP/3, `p95`/`p99` yükleme ve video başlama sürelerini belirgin biçimde düşürür. Ancak kullanıcı alanında çalıştığı için NIC donanım TCP offload’larına (TSO/GSO) kıyasla biraz daha fazla CPU harcayabilir ve kurumsal duvarlar UDP/443’ü engellediğinde **Happy Eyeballs** ile HTTP/2’ye düşmek üzere çift destekli sunulur.',
        en: '**Unified 1-RTT Handshake & 0-RTT Session Resumption:** Legacy HTTPS stacks TCP’s handshake (**1 RTT**) before TLS 1.3 (**1–2 RTT**). **QUIC** (RFC 9000) fuses transport reliability, congestion control, and **TLS 1.3** encryption over UDP port `443` into one unified **1-RTT** handshake—plus optional **0-RTT** early data on repeat visits (requiring strict replay protection).\n\n**Encrypted Transport Headers, Stream Isolation & Connection Migration:** QUIC encrypts nearly its entire transport header (packet numbers and ACKs), defeating ossified **Middleboxes**. Multiplexed **Streams** remain independent so one lost UDP datagram pauses only its own stream, while a 64-bit **Connection ID** decouples sessions from the 4-tuple `(srcIP, srcPort, dstIP, dstPort)` to enable seamless **Connection Migration** across Wi-Fi and cellular.\n\n**Lossy-Network p99 Gains, User-Space CPU & HTTP/2 Fallback:** On 1–3% loss wireless links, HTTP/3 sharply trims `p95`/`p99` page load and video stall latencies. Because user-space QUIC lacks decades of NIC TSO/GSO TCP offloads, high-bandwidth edges spend slightly more CPU per gigabyte and always pair HTTP/3 with HTTP/2 fallback via **Happy Eyeballs** when firewalls block UDP/443.',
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
        tr: 'Uygulamalar ağ üzerinden konuşurken tek bir iletişim kalıbı her ihtiyacı karşılamaz. Basit bir form gönderimi klasik soru-cevapla rahatça çözülürken, zengin bir mobil ekran tek seferde tam istediği alanları seçmek ister; arka plan servisleri sıkıştırılmış ikili mesajlarla çok yüksek hıza ihtiyaç duyarken, canlı sohbet ve yapay zeka yanıtları sunucunun hattı açık tutup anlık veri itmesini bekler.\n\nBu yüzden dört tamamlayıcı model doğmuştur: **REST** herkesin bildiği kaynak adresleriyle sade bir yapı sunar; **GraphQL** istemcinin yalnızca gerekli alanları istemesini sağlar; **gRPC** iç servislerin yüksek hızda haberleştiği sıkı sözleşmeli hattır.\n\n**WebSocket** ve **SSE** ise her saniye "yeni bir şey var mı?" diye sormak yerine hattı açık tutarak sunucunun olay doğduğu anda istemciye veri göndermesini sağlar.',
        en: 'No single API pattern fits every communication problem. Standard form submissions work cleanly with simple request-reply, rich mobile screens want exact nested fields in one fetch, internal microservices demand compact ultra-fast messages, and live chats or AI replies require servers to push updates instantly without wasteful polling.\n\nEngineers choose among four complementary styles: **REST** models data cleanly as predictable web URLs; **GraphQL** lets clients ask for the exact shape of data they need; **gRPC** links backend services with compact high-speed contracts.\n\nMeanwhile, **WebSockets** and **SSE** replace repetitive polling loops by keeping a live channel open so the server pushes events the instant they happen.',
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
        tr: '**Sözleşme ve Taşıma Modelleri (REST, GraphQL ve Binary gRPC):** **REST** HTTP metotları ve JSON üzerinde URL kaynakları sunar. **GraphQL** tek `/graphql` ucundan tipli sorgularla istemcinin tam ihtiyaç duyduğu alanı seçmesini sağlayarak *over-fetching* ve *under-fetching* sorunlarını çözer. **gRPC** ise HTTP/2 çoklu akışı üzerinde sıkı `.proto` şemaları ve ikili **Protobuf** serileştirmesiyle JSON’dan 5–10 kat daha kompakt ve hızlı RPC çağrıları yürütür.\n\n**Çift Yönlü WebSocket vs Tek Yönlü SSE Akışı:** **WebSocket** (`ws://`/`wss://`) HTTP `101 Switching Protocols` el sıkışmasıyla kalıcı çift yönlü (**Full-Duplex**) çerçeve kanalına yükselir ve oyunlar/sohbetler için uygundur. **SSE (`text/event-stream`)** ise standart HTTP yanıtını açık tutarak sunucudan tarayıcıya tek yönlü olay akıtır ve yerleşik otomatik yeniden bağlanma (`Last-Event-ID`) sunar.\n\n**Önbellek Uyumluluğu, DataLoader (`N+1`) ve LLM Akış Standardı:** URL bazlı REST yanıtları CDN ve HTTP `Cache-Control` katmanlarıyla doğrudan uyumludur; buna karşın `POST` kullanan GraphQL HTTP önbelleğini atlar, iç içe çözücülerde **N+1 sorgusunu** önlemek için **DataLoader** gruplaması ve DoS’a karşı sorgu derinlik sınırı ister. Standart proxy’lerden sorunsuz geçtiği için **SSE**, LLM kelime akışında endüstri standardıdır.',
        en: '**Contract & Wire Semantics (REST vs GraphQL vs Binary gRPC):** **REST** maps resources to URLs and HTTP verbs with JSON payloads. **GraphQL** exposes one typed `/graphql` endpoint where clients select exact response shapes—eliminating over-fetching and under-fetching. **gRPC** pairs **HTTP/2** multiplexing with strict `.proto` **Protocol Buffers (Protobuf)** binary encoding, cutting payload sizes and parsing CPU by 5–10x.\n\n**Full-Duplex WebSockets vs One-Way Server-Sent Events (SSE):** **WebSockets** upgrade via HTTP `101 Switching Protocols` into a persistent **Full-Duplex** channel ideal for multiplayer games and chat. **SSE (`text/event-stream`)** holds a standard HTTP response open for one-way server-to-client pushes with built-in browser reconnect and `Last-Event-ID` resume.\n\n**HTTP Cacheability, GraphQL N+1 Mitigation & LLM Streaming:** URL-addressed REST endpoints work natively with CDN and `Cache-Control` caches, whereas `POST`-driven GraphQL queries bypass HTTP caches and require **DataLoader** batching against **N+1 database queries** plus strict depth limits. Because **SSE** passes cleanly through standard HTTP proxies, it has become the default transport for streaming LLM tokens.',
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
        tr: 'Tek bir ana veritabanı sunucusu bozulduğunda uygulamanın durmaması için aynı veriyi birden fazla sunucuda tutarız. Peki 5 sunuculu bir kümede lider sunucu çöktüğünde, geride kalan sunucular "Yeni lider kim?" ve "En son hangi işlem kesinleşti?" kararını birbirine düşmeden nasıl verir?\n\nEğer iki sunucu aynı anda kendini lider ilan ederse (**Split-Brain**), kullanıcıların yarısı birine yarısı diğerine yazar ve veritabanı onarılmaz biçimde ikiye bölünür. **Raft** gibi **Dağıtık Uzlaşma (Consensus)** algoritmaları bunu katı çoğunluk oyu kuralıyla çözer: bir lider seçilebilmesi veya bir verinin kaydedilmiş sayılması için ekibin yarıdan fazlasının aynı anda onay vermesi şarttır.\n\nBu sayede ağ kopsa bile iki ayrı tarafın ikisi birden çoğunluk toplayamaz; azınlıkta kalan taraf güvenli biçimde bekler ve küme her zaman tek bir resmi tarihçede birleşir.',
        en: 'To keep critical state alive when one server dies, clusters replicate data across three or five machines. Yet when the leader crashes, how do surviving nodes elect exactly one new leader and agree on the latest committed writes without two machines claiming leadership at once (**Split-Brain**)?\n\n**Distributed Consensus** algorithms like **Raft** enforce strict majority rule: no node can become leader—and no update counts as saved—unless more than half of the cluster agrees.\n\nEven if a cut cable splits a five-node cluster into three on one side and two on the other, only the majority side can gather three votes. The isolated minority stays paused, guaranteeing one unbroken source of truth when connectivity returns.',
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
        tr: '**Çoğaltılmış Durum Makinesi ve `2f + 1` Arıza Toleransı:** **Raft** (selefi **Paxos** gibi) bir **Replicated State Machine** kurar: aynı komut günlüğünü aynı sırayla uygulayan tüm sağlıklı düğümler aynı duruma ulaşır. `2f + 1` düğümlü bir küme `f` arızaya dayanır (3 düğüm = 1 arıza, 5 düğüm = 2 arıza; `N/2 + 1` **Quorum**).\n\n**Lider Seçimi ve Günlük Çoğaltma Fazları (`Term`, `Heartbeat` & `AppendEntries`):** Takipçiler liderden `Heartbeat` alamazsa oyların bölünmesini önlemek için rastgele bir seçim süresi (150–300 ms) bekler, **Term** sayacını artırıp oy ister ve çoğunlukla Lider seçilir. Yazmalarda Lider kaydı kendi günlüğüne ekler, `AppendEntries` ile Follower’lara iletir ve ancak çoğunluk diske yazıp onayladığında kaydı **Committed** işaretler.\n\n**Quorum Gecikme Maliyeti ve Çoklu Raft Grupları:** Her yazma çoğunluğa ağ gidiş-dönüşü ve disk `fsync()` onayı beklediği için Raft ham yazma hızından ödün verip tam doğrusallık (Linearizability) sunar. Kubernetes (`etcd`), `Consul` ve CockroachDB/TiKV gibi dağıtık SQL motorları veriyi bağımsız 3’lü veya 5’li Raft gruplarına bölerek yatay ölçekle güvenliği birleştirir.',
        en: '**Replicated State Machines & 2f + 1 Fault Tolerance:** **Raft** (like **Paxos**) implements a **Replicated State Machine**: applying the exact same ordered log entries guarantees identical state across healthy replicas. A `2f + 1` cluster tolerates up to `f` failures (`N/2 + 1` **Quorum**—3 nodes survive 1 failure, 5 survive 2).\n\n**Leader Election & Log Replication Phases (Terms, Timeouts & Commits):** When followers miss leader heartbeats, each waits a randomized election timeout (150–300 ms, preventing split votes), increments its monotonic **Term**, and requests votes as a Candidate. During writes, the elected Leader appends entries locally, replicates via `AppendEntries`, and marks records **Committed** only after a majority confirms durable storage.\n\n**Quorum Write Latency & Multi-Raft Sharding in Production:** Requiring a quorum round-trip plus disk `fsync()` per write trades raw throughput for zero-data-loss linearizability. Production platforms like Kubernetes (`etcd`), Consul, and CockroachDB/TiKV partition key ranges across independent 3- or 5-node Raft groups to combine horizontal scale with strict safety.',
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
        tr: 'Önbellek verini 4 sunucuya bölmek istediğinde ilk akla gelen basit yöntem anahtarı sunucu sayısına göre bölüp kalanını almaktır. Başlangıçta her şey düzenli çalışır: her anahtar aynı sunucuya gider. Fakat trafik artıp 5. sunucuyu eklediğin anda bölüm sonucu değişir ve anahtarların neredeyse tamamı bir anda başka sunuculara düşer; eski önbellekler boşa çıkar ve tüm yük veritabanını ezer.\n\n**Consistent Hashing (Tutarlı Özetleme)**, bu yıkıcı yer değişimini önlemek için hem sunucuları hem de anahtarları yuvarlak bir daire üzerine yerleştirir. Bir veriyi saklamak veya bulmak istediğinde halka üzerinde kendi konumundan saat yönünde ilerleyip karşılaştığın ilk sunucuya gidersin.\n\nBöylece kümeye yeni bir sunucu eklendiğinde ya da bir sunucu kapandığında yalnızca onun hemen önündeki komşu dilim yer değiştirir; geri kalan tüm anahtarlar eski sunucularında kalmaya devam eder.',
        en: 'When splitting cached items across four servers, the intuitive first instinct is simple modulo division by the server count. That works cleanly until traffic grows and you add a fifth server: changing the divisor instantly remaps almost every key to a different machine, triggering a cache-miss storm that slams your database.\n\n**Consistent Hashing** avoids this reshuffling disaster by arranging both servers and keys around a continuous circular ring. To store or look up any key, you map it onto the circle and walk clockwise to the very first server you encounter.\n\nWith that circular layout, adding or losing one server disturbs only the single slice immediately ahead of it on the ring—leaving the vast majority of keys untouched on their existing servers.',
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
        tr: '**Dairesel Hash Uzayı ve Saat Yönü Sahipliği (`Hash Ring`):** Consistent Hashing `[0, 2^32 - 1]` (veya `2^64 - 1`) tamsayı uzayını uç uca bağlayıp **Hash Ring** kurar. Hem sunucular hem anahtarlar hızlı kriptografik-olmayan özet fonksiyonlarıyla (`MurmurHash`, `xxHash`) halkaya konur; her anahtar kendi konumundan saat yönünde karşılaşılan ilk sunucuya atanarak topoloji değişiminde yalnızca `~1/N` anahtarın taşınmasını sağlar.\n\n**Sanal Düğümler (`Virtual Nodes`) ve `O(log V)` Binary Search:** Halkaya yalnızca 3–5 fiziksel sunucu koymak eşit olmayan aralıklar ve **Skew (yük dengesizliği)** yaratır. Üretim sistemleri her fiziksel makineyi halkaya 100–200 **Sanal Düğüm (vnodes — `nodeA#1`..`nodeA#200`)** olarak serpiştirip yükü dengeler ve bir sunucu çöktüğünde yükü tüm sağlıklı düğümlere yayar; istemciler sıralı vnode dizisinde **Binary Search** ile `O(log V)` sürede hedefi bulur.\n\n**Dağıtık Sistem Uygulamaları ve Sabit Hash Slot Alternatifi:** DynamoDB, Cassandra, Memcached ve Discord Gateway durumlu yönlendirme ve parçalama için vnode halkaları kullanır. Buna karşılık **Redis Cluster**, halka yerine dinamik olarak düğümlere atanan sabit **16.384 hash slotu** haritasıyla benzer esnekliği sağlar.',
        en: '**Circular Hash Space & Clockwise Key Ownership:** Consistent Hashing wraps `[0, 2^32 - 1]` (or `2^64 - 1`) into a **Hash Ring**. Servers and keys are placed via fast non-cryptographic hashes (`MurmurHash`, `xxHash`), assigning each key to the first clockwise server—limiting key movement during scaling or failures to `~1/N`.\n\n**Virtual Nodes (vnodes) for Skew Control & O(log V) Lookup:** Placing only 3–5 raw nodes on a ring causes severe arc **Skew**. Production systems scatter 100–200 **Virtual Nodes (vnodes)** (`nodeA#1`..`nodeA#200`) per physical host to balance key ranges evenly and distribute failover load across *all* surviving hosts, resolving owners via `O(log V)` **Binary Search** over sorted ring tokens.\n\n**Production Hash Rings vs Fixed Slot Partitioning:** Dynamo-style NoSQL engines (Cassandra, DynamoDB), Memcached clients, and sticky WebSocket routers (Discord) rely on vnode hash rings. Alternatives such as **Redis Cluster** achieve deterministic rebalancing using a fixed map of **16,384 hash slots** assigned dynamically across shards.',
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
        tr: 'Bir API’yi dünyaya açtığın gün iki gerçek tehlikeyle yüzleşirsin: ya kötü niyetli bir bot ya da bozuk bir istemci döngüsü saniyede binlerce istekle sunucunu boğar, ya da senin çağırdığın bir dış ödeme/SMS servisi yavaşlayıp çöktüğünde senin iş parçacıkların onun yanıtını beklerken birikip kendi sistemini de aşağı çeker.\n\n**Hız Sınırlama (Rate Limiting)** kapıdaki görevli gibidir: her kullanıcıya veya adrese belirli bir kota tanır, aşanları veritabanına ulaşmadan nazikçe geri çevirir. **Devre Kesici (Circuit Breaker)** ise evdeki elektrik sigortası gibi çalışır: bir dış bağımlılık arka arkaya hata veriyorsa devreyi açar ve boşuna beklemek yerine anında güvenli bir hata veya yedek yanıt döner.\n\nBu iki dayanıklılık deseni birlikte çalışarak tek bir sorunlu istemcinin veya çöken bir yan servisin tüm platformu devirdiği zincirleme çöküşleri engeller.',
        en: 'The day an API goes public, two reliability threats emerge: either a scraper bot or buggy client loop floods your backend with thousands of requests per second, or a slow third-party dependency stalls your waiting workers until your entire platform crashes.\n\n**Rate Limiting** acts like a bouncer at the front door: it enforces fair traffic quotas per user or key and turns away excess bursts cleanly before they overwhelm your database. A **Circuit Breaker** works like a home fuse box: when a downstream service fails repeatedly, it trips open and fails fast instead of waiting on doomed timeouts.\n\nTogether, these patterns keep isolated client bugs or flaky external providers from triggering system-wide **Cascading Failures**.',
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
        tr: '**Hız Sınırlama Algoritmaları (`Token Bucket`, `Leaky Bucket` & `Sliding Window`):** Dört yaygın algoritma öne çıkar: **Token Bucket** (kovaya sabit hızla jeton eklenir ve kapasite kadar ani sıçramaya izin verir), **Leaky Bucket** (sabit çıkış hızıyla dalgaları düzleştirir), **Fixed Window** (dakika sınırında 2 kat trafik sızıntısı riski taşır) ve Redis `ZSET`/Lua ile kesin kayan sayım yapan **Sliding Window**.\n\n**Devre Kesici Durum Makinesi (`CLOSED`, `OPEN` & `HALF-OPEN`):** **Circuit Breaker** üç durumlu bir **Sonlu Durum Makinesi (FSM)** işletir: **`CLOSED`** istekleri geçirip hata oranını izler; eşik aşılırsa (ör. 20 çağrıda >%50 `5xx`/timeout) **`OPEN`** durumuna atlayarak soğuma süresince hızlı hata döner; süre dolunca **`HALF-OPEN`** birkaç deneme isteği yollar ve sağlıklıysa `CLOSED`, değilse tekrar `OPEN` olur.\n\n**Dağıtık Redis Sayaçları, Atomik Lua ve Standart Yanıt Başlıkları:** Yük dengeleyici arkasındaki `N` sunucuda yerel RAM sayaçları limiti `N` katına çıkaracağından sayaçlar merkezi **Redis** içinde atomik **Lua Script** (oku-kontrol et-düş bölünemezliği) ile tutulur ve istemcilerin uyabilmesi için `429`/`503` yanıtlarında `Retry-After` ile `X-RateLimit-Remaining` başlıkları döndürülür.',
        en: '**Rate-Limiting Algorithms (Token Bucket, Leaky Bucket & Sliding Window):** API gateways pick among four algorithms: **Token Bucket** (refills tokens steadily up to burst capacity), **Leaky Bucket** (smooths bursts into fixed outflow), **Fixed Window** (simple counters vulnerable to 2x boundary spikes), and **Sliding Window** (accurate rolling counts via Redis `ZSET` or Lua).\n\n**The Three-State Circuit Breaker Finite State Machine:** A **Circuit Breaker** executes a 3-state **FSM**: **`CLOSED`** passes calls normally while tracking error rates; crossing a failure threshold (>50% `5xx`/timeouts) trips **`OPEN`**, failing fast across a cooldown window; afterward **`HALF-OPEN`** forwards a few probe requests to close on success or re-open on failure.\n\n**Distributed Redis State, Atomic Lua & Client Backoff Headers:** Behind load balancers, local per-instance RAM counters multiply limits by `N` replicas, so clusters store quotas in **Redis** using atomic **Lua scripts** (eliminating check-then-decrement races) and return `429`/`503` with standard `Retry-After` and `X-RateLimit-Remaining` headers.',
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

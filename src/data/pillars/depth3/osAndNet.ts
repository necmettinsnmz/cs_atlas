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
        tr: 'Bir fırına kek koyup iki saniyede bir kapağı açarak "Pişti mi?" diye sormak bütün vaktini tüketir; üstelik aynı anda yüz ayrı fırını yönetmen gerekiyorsa her kapağı durmadan yoklamak tamamen imkânsızdır. Bunun yerine zamanlayıcıyı kurup diğer işlerinle ilgilenir ve yalnızca zil çaldığında fırına dönersin.\n\nAynı darboğaz yüksek trafikli ağ sunucularında da yaşanır: bir sunucuya on binlerce kullanıcı bağlıyken işlemci her açık bağlantıya sırayla "Yeni veri geldi mi?" diye sorarsa kaynakların neredeyse tamamı boş kontrolde erir. Modern işletim sistemleri bunun yerine tüm bağlantıları merkezi olarak izler ve uygulamanı yalnızca gerçekten yeni veri veya hazır bir olay oluştuğunda uyandırır.\n\nBu zil mantığı olmasaydı her bağlantıyı dinlemek için binlerce ayrı iş parçacığı açmak gerekirdi; oysa bu da belleği tüketir ve sunucuyu sadece bekleme yüküyle kilitlerdi.\n\nNGINX, Redis, Node.js ve modern bulut ağ geçitleri bu olay güdümlü yaklaşım sayesinde dev iş parçacığı orduları kurmadan yalnızca bir avuç işçiyle yüz binlerce eşzamanlı bağlantıyı akıcı biçimde yönetebilir.',
        en: 'Opening an oven every two seconds to ask "Done yet?" wastes your afternoon—and if you are baking a hundred cakes at once, checking every door non-stop is completely impossible. Setting a timer lets you prepare other dishes productively until the bell rings.\n\nNetwork servers face the exact same hurdle: when a server holds tens of thousands of open client connections, asking each socket in turn "Any bytes yet?" burns CPU time checking silent lines. Instead, modern operating systems monitor all open connections centrally and wake your program *only* when real bytes arrive or a socket becomes ready to write.\n\nWithout this notification mechanism, servers would need thousands of separate blocking workers just to sit around waiting—exhausting RAM and drowning the scheduler.\n\nThis event-driven model is precisely how NGINX, Redis, Node.js, and modern API gateways serve massive numbers of concurrent users using minimal memory and only a handful of CPU threads.',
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
        tr: 'Donanım düzeyinde ağ kartları (NIC), NVMe SSD’ler ve klavye denetleyicileri işlemciyi meşgul bekleme (**busy-wait**) döngüsüne sokmamak için veri hazır olduğunda işlemciye elektriksel bir **Donanım Kesmesi (IRQ — Interrupt Request)** gönderir; çekirdek de ilgili sürücüyü hemen çalıştırır. Yazılım katmanında ise eski POSIX `select()` ve `poll()` sistem çağrıları her döngüde tüm açık dosya tanımlayıcılarının (**file descriptors**) listesini kullanıcı alanından çekirdeğe kopyalayıp hangisinin hazır olduğunu `O(n)` sürede tek tek tarardı—bu da 10.000 bağlantıda **C10K darboğazına** yol açtı.\n\nLinux **`epoll`** (ve macOS/BSD’deki karşılığı **`kqueue`**), bu `O(n)` taramayı tamamen ortadan kaldırır. İzlenecek soketler bir kez çekirdek içindeki dengeli bir **Red-Black Tree** yapısına kaydedilir; ağ kartından kesme geldikçe çekirdek yalnızca gerçekten hazır hale gelen soketleri ayrı bir **Ready List (Hazır Listesi)** kuyruğuna ekler. Uygulama `epoll_wait()` çağırdığında tüm 100.000 soketi değil, yalnızca o anda hazır olan birkaç yüz olayı `O(1)` sürede teslim alır.\n\nAncak klasik `epoll`’un gözden kaçan bir sınırı vardır: ağ soketlerinde harika çalışsa da normal tamponlu yerel disk dosyalarında Linux `epoll` gerçek asenkron bildirim veremediği için çoğu zaman bloklanır. Bu yüzden Node.js’in `libuv` altyapısı ağ işlerini doğrudan `epoll`/`kqueue` üzerinden yürütürken dosya sistemi okumalarını gizlice bir arka plan iş parçacığı havuzuna (thread pool) atmak zorunda kalır.\n\nModern Linux çekirdeğindeki **`io_uring`** arayüzü ise hem sistem çağrısı geçiş maliyetini hem bu disk/ağ ayrımını ortadan kaldırır. Kullanıcı alanı ile çekirdek arasında paylaşılan iki kilit-siz dairesel tampon (**Submission Queue** ile iş gönderilir, **Completion Queue** üzerinden tamamlananlar alınır) sayesinde binlerce ağ ve NVMe disk I/O isteği neredeyse hiç syscall yapmadan tek gerçek asenkron halka üzerinden yürütülür.',
        en: 'At the hardware level, network cards (NICs), NVMe SSDs, and keyboards avoid wasteful CPU busy-waiting by asserting an electrical **Interrupt (IRQ)** the moment data arrives, prompting the kernel to run the appropriate driver handler. On the software side, legacy `select()` and `poll()` syscalls forced applications to copy every open **file descriptor** (integer handle representing a socket or file) into the kernel on every loop tick and scan all of them linearly in `O(n)` time—creating the infamous **C10K** 10,000-connection ceiling.\n\nLinux **`epoll`** (and BSD/macOS **`kqueue`**) eliminates that `O(n)` scan completely. Registered sockets live persistently inside a kernel **Red-Black Tree**; as hardware interrupts fire for incoming packets, the kernel appends only newly ready sockets onto a dedicated **Ready List**. Calling `epoll_wait()` then returns solely the active events in `O(1)` time without re-inspecting tens of thousands of idle connections.\n\nYet classic `epoll` carries an important caveat: while it excels on network sockets, standard buffered local file reads do not support readiness notifications in Linux `epoll` and still block the calling thread. Consequently, runtimes like Node.js `libuv` drive sockets via `epoll`/`kqueue` while quietly offloading local disk I/O onto a background worker thread pool.\n\nLinux’s modern **`io_uring`** interface solves both syscall mode-switch overhead and the socket-vs-disk split. By sharing two lock-free circular ring buffers between User Space and Kernel Space—a **Submission Queue** for queuing requests and a **Completion Queue** for harvesting results—applications batch thousands of network and NVMe storage operations asynchronously with near-zero syscalls.',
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
        tr: 'Bilgisayarında `rapor.pdf` adında bir dosya kaydettiğinde, diskin içinde o verinin gerçekten "rapor.pdf" kelimesiyle arandığını düşünebilirsin. Oysa modern dosya sistemleri insan okunur dosya adını ile dosyanın gerçek kimliğini birbirinden ayırır: içeride her dosya benzersiz bir kimlik numarasıyla takip edilir, dosya adları ise yalnızca rehber listelerinde yaşar.\n\nKlasör dediğimiz yapı da aslında yalnızca "dosya adı ile dosya kimlik numarasını eşleştiren" küçük bir telefon rehberi tablosudur. Aynı disk üzerinde 10 GB’lık devasa bir videoyu bir klasörden başka bir klasöre sürükleyip bıraktığında işlemin göz açıp kapayıncaya kadar bitmesinin nedeni budur: gigabaytlarca video verisi diskte yerinden kıpırdamaz, yalnızca iki klasör tablosundaki isim satırı güncellenir.\n\nBu ayrım olmasaydı bir dosyayı yeniden adlandırmak veya başka klasöre taşımak veriyi baştan kopyalamayı gerektirir, ayrıca aynı fiziksel dosyaya birden fazla isimle erişmek de mümkün olmazdı.\n\nÜstelik dosya sistemleri yalnızca düzen sağlamakla kalmaz; elektrik aniden kesildiğinde veya sistem çöktüğünde yarım kalmış yazmalar yüzünden tüm klasör yapısının bozulmasını önlemek için değişiklikleri önce güvenli kayıtlara yazar ve diski her yeniden açılışta tutarlı halde tutar.',
        en: 'When you save `report.pdf`, it is tempting to picture the drive storing bytes under that exact text name. In reality, Unix-like filesystems separate human filenames from internal file identity: every file is tracked by a unique numeric ID, while filenames live purely inside directory lookup lists.\n\nA folder is simply a small directory table pairing `filename -> file ID`. That is why moving a 10 GB video from one folder to another on the same drive finishes instantly—zero video bytes move across storage chips; only two directory entries change.\n\nWithout this separation, renaming or moving files would require slowly copying gigabytes of data, and pointing multiple directory paths at one shared file would be awkward.\n\nModern filesystems also protect against sudden power outages and system crashes: by logging planned updates safely before mutating live structures, they ensure an unexpected reboot never leaves your drive scrambled.',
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
        tr: 'Unix benzeri dosya sistemlerinin temelindeki **Inode (Index Node)** yapısı, bir dosyanın boyutunu, sahibini, `chmod` erişim izinlerini, zaman damgalarını, referans sayacını (`link_count`) ve diskteki veri blok veya **extent** (ardışık blok aralığı) işaretçilerini saklar—ancak *dosya adını içermez*. **Hard Link**, aynı Inode numarasına yeni bir klasör girdisi ekleyerek `link_count` değerini artırır; çekirdek diskteki blokları ancak hem `link_count == 0` olduğunda hem de çalışan tüm süreçler o dosyayı kapattığında siler. **Symbolic Link (Symlink)** ise hedef yol metnini taşıyan ayrı bir Inode’dur; hedef dosya taşınırsa veya silinirse kırık (**Dangling Link**) kalır.\n\nElektrik kesintilerinde dosya sistemi bozulmasını önlemek için iki ana mimari kullanılır. **Journaling** dosya sistemleri (`ext4`, `NTFS`) yerindeki blokları güncellemeden önce niyet edilen metadata değişikliklerini sıralı bir günlüğe (**Journal**) yazar; çökme sonrası yalnızca bu kısa günlük oynatılarak saniyeler içinde kurtarma yapılır. **Copy-on-Write (CoW)** sistemleri (`APFS`, `ZFS`, `Btrfs`) ise hiçbir zaman eski bloğun üzerine yazmaz; yeni veriyi boş bloklara yazdıktan sonra kök ağaç işaretçisini tek atomik adımda çevirerek hem tam çökme güvenliği hem de sıfır-kopyalı anlık **snapshot**’lar sunar.\n\nPerformans tarafında işletim sistemi sık erişilen disk bloklarını boş RAM içindeki **OS Page Cache** alanında önbellekler. Uygulamalar `write()` çağırdığında veriler genellikle önce Page Cache’e kirli sayfa (**dirty page**) olarak yazılır ve hemen dönüş yapılır; bu yüzden PostgreSQL gibi veritabanları verinin gerçekten kalıcı flash diske indiğinden emin olmak için işlem günlüklerinde **`fsync()`** sistem çağrısını zorlar.\n\nOperasyonel olarak iki klasik tuzağa dikkat edilmelidir: birincisi, milyonlarca 1 KB’lık küçük dosya üretmek diskin gigabaytları dolmadan sabit boyutlu **Inode tablosunu** tüketebilir; ikincisi, çalışan bir uygulamanın açık log dosyasını `rm` ile silmek yalnızca dizin bağını koparır—süreç o dosya tanımlayıcısını kapatana kadar disk alanı serbest kalmaz.',
        en: 'At the core of Unix-like storage lies the **Inode (Index Node)**—a metadata record holding a file’s byte size, owner, `chmod` permissions, timestamps, reference counter (`link_count`), and pointers to physical data blocks or contiguous **extents**, yet *never storing the filename*. A **Hard Link** binds another directory name to the same Inode number and increments `link_count`; the kernel reclaims disk blocks only when `link_count == 0` *and* zero running processes hold open file descriptors to it. A **Symbolic Link (Symlink)** is a separate Inode containing a path string, which turns into a broken **Dangling Link** if the target moves.\n\nTo survive sudden power loss without scanning the entire drive for hours, filesystems use two main crash-safety strategies. **Journaling** filesystems (`ext4`, `NTFS`) append intended metadata updates sequentially to a write-ahead **Journal** before mutating live structures, replaying only recent entries after a crash. **Copy-on-Write (CoW)** designs (`APFS`, `ZFS`, `Btrfs`) never overwrite live blocks in place; they write modified blocks to fresh space and atomically flip tree root pointers, delivering crash safety alongside instant zero-copy **snapshots**.\n\nFor speed, the kernel caches recently read and written disk blocks inside spare RAM via the **OS Page Cache**. Because normal `write()` syscalls typically return right after updating RAM rather than waiting on flash chips, databases invoke **`fsync()`** on transaction logs to guarantee hardware durability.\n\nIn production operations, two classic surprises catch teams off guard: generating millions of tiny 1 KB files can exhaust the fixed **Inode table** long before disk gigabytes run out, and deleting a live service’s open log file with `rm` leaves disk space allocated until that process closes its file descriptor.',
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
        tr: 'Kalabalık bir restoranda tek bir akıllı garsonun aynı anda yirmi masaya nasıl yetiştiğini düşün: birinci masanın siparişini mutfağa ilettikten sonra yemeğin pişmesini ocağın başında kollarını bağlayıp beklemez. Hemen diğer masaların siparişini alır, içecekleri dağıtır ve ancak mutfak zili çaldığında hazır tabağı birinci masaya bırakır. Eğer garson her yemek pişene kadar kıpırdamasaydı tüm restoran ilk sipariş yüzünden kilitlenirdi.\n\n**Event Loop** ve **`async/await`** tam olarak bu akıllı bekleme disiplinini yazılıma taşır. Bir program veritabanı sorgusu, dosya okuma veya uzak bir API yanıtı beklemek zorunda kaldığında işlemciyi kilitleyerek durmak yerine bekleme işini işletim sistemine devreder ve hemen başka bir kullanıcının isteğini işlemeye geçer; beklenen veri döndüğünde ise duraklatılan iş kaldığı yerden devam eder.\n\nBu model olmasaydı aynı anda binlerce kullanıcıya hizmet veren bir sunucu açmak için her kullanıcıya ayrı bir ağır iş parçacığı ayırmak gerekirdi; üstelik kilitler ve yarış koşulları kodu hataya açık hale getirirdi.\n\nNode.js, Python `asyncio` ve Rust `Tokio` gibi çalışma zamanları bu sayede çok az bellek tüketerek ve karmaşık kilitlere boğulmadan yüksek eşzamanlı ağ servisleri, sohbet sunucuları ve yapay zeka akış arayüzleri çalıştırabilir.',
        en: 'Think about how one nimble waiter serves twenty tables in a busy cafe: after handing Table 1’s order to the kitchen, they never stand idle by the stove waiting for it to bake. Instead, they take orders across other tables, pour drinks, and return to Table 1 only when the kitchen bell rings. Standing frozen per dish would lock up the entire dining room.\n\nThe **Event Loop** and **`async/await`** bring that exact smart-waiting rhythm to software. Whenever code must wait on a database query, disk read, or remote HTTP call, it yields control cleanly back to the runtime and immediately serves other waiting users—resuming the paused task the instant bytes arrive.\n\nWithout this pattern, handling thousands of concurrent sockets would demand thousands of heavy OS threads sitting idle in memory while introducing subtle shared-state lock bugs.\n\nRuntimes like Node.js, Python `asyncio`, and Rust `Tokio` use event loops to run high-concurrency API gateways, WebSocket servers, and streaming LLM backends on lean memory footprints.',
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
        tr: '**Event Loop**, işletim sisteminin kesintili zamanlamasından farklı olarak **İşbirlikçi Çoklu Görev (Cooperative Multitasking)** modelini uygular: aktif çalışan bir fonksiyon `await` noktasına ulaşıp kontrolü gönüllü olarak bırakana kadar başka hiçbir görev aynı iş parçacığı üzerinde araya giremez. Bu özellik bellek içi değişkenlerde düşük seviye veri yarışlarını önler. Arka planda derleyici veya çalışma zamanı her `async` fonksiyonu duraklatılıp devam ettirilebilen bir **State Machine (Durum Makinesi)** ya da **Promise Continuation** nesnesine dönüştürür ve bekleyen ağ soketini doğrudan işletim sisteminin `epoll`/`kqueue` bildirim döngüsüne kaydeder.\n\nHer döngü turunda yürütme düzeni katı bir kuyruk önceliği izler: aktif çağrı yığını (**Call Stack**) boşaldığı anda Event Loop bir sonraki dış olaya geçmeden önce tüm **Microtask Queue** işlerini (`Promise.then`, `queueMicrotask` ve `await` sonrası devam kodları) sonuna kadar boşaltır; ancak bundan sonra zamanlayıcılar (**Timer Queue** — `setTimeout`) ve işletim sisteminden gelen hazır I/O geri çağrılarına (**Macrotask Queue**) geçer. Bu yüzden bitmek bilmeyen bir microtask zinciri zamanlayıcıları aç bırakabilir.\n\nWeb API’leri, API geçitleri ve yapay zeka vekil sunucuları zamanlarının %90’ından fazlasını veritabanı ve ağ yanıtı bekleyerek (**I/O-Bound**) geçirdiği için Event Loop düşük bellekle on binlerce bağlantıyı taşır. Ancak tek Event Loop yalnızca tek bir CPU çekirdeğini kullanabilir ve yoğun hesaplama (**CPU-Bound** — `bcrypt` şifrelemesi, büyük görsel işleme, devasa `JSON.parse`) yapan tek bir döngü tüm kullanıcıların isteklerini saniyelerce dondurur.\n\nÜretim mimarileri bu yüzden tüm CPU çekirdeklerinden yararlanmak amacıyla çekirdek başına bir Event Loop süreci (örneğin Node.js **Cluster** modu veya birden çok `uvicorn` işçisi) başlatır; ağır CPU görevlerini ise ana döngüyü tıkamadan **Worker Threads** havuzuna veya ayrı arka plan kuyruklarına aktarır.',
        en: 'Unlike preemptive OS threads, an **Event Loop** runs **Cooperative Multitasking**: active code executes atomically until it voluntarily yields at an `await` boundary, preventing low-level shared-memory thread races on that loop. Under the hood, compilers and runtimes transform every `async` function into a resumable **State Machine** (or **Promise continuation**) and register pending network sockets directly with the OS `epoll` or `kqueue` readiness loop.\n\nEach tick of the loop follows strict queue priorities. The instant the active **Call Stack** empties, the loop drains every pending item in the **Microtask Queue** (`Promise.then`, `queueMicrotask`, and resumed `await` continuations) before moving on to scheduled timers (`setTimeout`) and ready OS I/O callbacks in the **Macrotask Queue**—which is why an infinite microtask loop starves timers and I/O.\n\nBecause web APIs, proxies, and LLM orchestrators spend over 90% of wall-clock time waiting on databases and sockets (**I/O-Bound**), Event Loops sustain tens of thousands of open connections on tiny RAM. Yet one Event Loop occupies only one CPU core, and any synchronous **CPU-Bound** block—such as `bcrypt` hashing, image resizing, or parsing a 50 MB JSON string—freezes every concurrent client on that loop.\n\nTo scale cleanly across multi-core servers, production deployments spawn one Event Loop worker process per CPU core (such as Node.js clustering or multiple `uvicorn` workers) and offload CPU-heavy computations to dedicated **Worker Threads** or background job queues.',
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
        tr: 'Birden fazla iş parçacığı aynı paylaşılan veriye dokunduğunda tek bir koordinasyon aracı her senaryoya uymaz. Kaynağa aynı anda kaç işçinin girebileceğine ve yapacağın değişikliğin ne kadar karmaşık olduğuna bağlı olarak yazılım dünyası üç farklı temel yapı arasından seçim yapar.\n\n**Mutex**, tek kişilik kilitli bir toplantı odası gibidir: içeri giren anahtarı alır, kapıyı kilitler ve işini bitirip kapıyı yalnızca o açabilir. **Semafor (Semaphore)** ise aynı anda örneğin on kişinin geçmesine izin veren sayaçlı bir turnikedir; veritabanı bağlantı havuzu gibi sınırlı kotaları yönetmek için idealdir. **Atomik İşlemler** ise hiç kilit veya bekleme odası kurmadan, doğrudan işlemci donanımının tek bir bölünemez adımda sayıyı güncellemesini sağlar.\n\nYanlış aracı seçmek performansı sessizce boğar: basit bir ziyaretçi sayacını koca bir kilitle korumak gereksiz kuyruk yaratırken, birden çok alanı ilgilendiren bir para transferini kilitsiz yapmaya çalışmak tutarsız veri doğurur.\n\nAyrıca birden fazla Mutex kilidini farklı sıralarla almanın iki işçiyi birbirine bağlayarak tüm programı nasıl sonsuza kadar dondurduğunu aşağıdaki etkileşimli laboratuvarda adım adım görebilirsin.',
        en: 'When multiple threads share state, no single coordination mechanism fits every situation. Depending on how many workers may access a resource simultaneously and how complex the update is, engineers pick among three distinct primitives.\n\nA **Mutex** works like a single-occupancy locked room: one worker enters, locks the door, and only that exact owner can unlock it afterward. A **Semaphore** acts like a counting turnstile issuing up to `N` permits—ideal for capping database connection pools. **Atomics** skip locks altogether, asking processor silicon to update one value in a single uninterruptible hardware step.\n\nPicking the wrong tool silently hurts either safety or speed: wrapping a simple hit counter in a heavy mutex creates unnecessary queues, while trying to update several linked fields without a lock risks silent corruption.\n\nEqually vital, acquiring multiple Mutex locks in inconsistent orders traps threads waiting on each other forever—a freeze you can trigger and cure firsthand in the interactive Deadlock Lab below.',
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
        tr: 'Bu üç senkronizasyon aracı birbirinden net semantik sınırlarla ayrılır. **Mutex** sıkı sahiplik kuralına bağlıdır—kilidi alan iş parçacığı bırakmak zorundadır—ve birden çok bellek alanını tutarlı biçimde korumak için kullanılır. **Semafor (Semaphore)** ise sahiplik taşımayan bir izin sayacıdır (`wait` izni azaltır, `post` artırır); sınırlı havuzları sınırlamak veya bir üreticinin tüketiciye "veri hazır" sinyali vermesini sağlamak için uygundur. **Atomik İşlemler** ise tek makine kelimesini (örneğin 64-bit sayaç veya işaretçi) `LOCK XADD` ya da **Compare-And-Swap (`CAS`)** gibi bölünemez CPU komutlarıyla kilitsiz günceller.\n\n`CAS(addr, expected, next)` komutu bellek hücresindeki değerin hâlâ `expected` olup olmadığını tek bir donanım önbellek tutarlılığı (**cache coherency**) adımında denetler ve doğruysa `next` yazar; başka bir çekirdek araya girip değeri değiştirdiyse `false` döner ve çağıran yeni değeri okuyarak yeniden dener. Linux’taki modern **`futex` (Fast Userspace Mutex)** tabanlı Mutex’ler de aynı fikri kullanır: kilit boşken Kullanıcı Alanında tek bir atomik `CAS` ile sıfır sistem çağrısıyla alınır ve yalnızca gerçek çekişme varsa çekirdekte uyur.\n\nİki veya daha fazla Mutex’in aynı anda tutulması gerektiğinde (örneğin iki banka hesabı arasında transfer yaparken) kilitlenmeyi önlemenin en kesin yolu tutarlı **Kilit Sıralaması (`lock(minId)` sonra `lock(maxId)`)** uygulamaktır; böylece döngüsel bekleme asla oluşamaz. Ayrıca bir kilidi tutarken yavaş bir ağ veya disk çağrısı yapmak tüm diğer işçileri o kilidin arkasında donduracağından kritik bölgeler daima kısa tutulur.\n\nYoğun çok çekirdekli sunucularda ise kilitsiz atomikler bile tek bir global sayacı döverken işlemci çekirdekleri arasında sürekli önbellek satırı sıçraması (**Cache Line Bouncing**) yaratabilir; yüksek hızlı sistemler bu yüzden sıcak sayaçları çekirdek başına bölüp (**sharding**) periyodik olarak toplar.',
        en: 'These three synchronization primitives differ sharply in ownership and hardware scope. A **Mutex** enforces strict ownership—only the acquiring thread may release it—to protect invariants spanning multiple fields. A **Semaphore** is an unowned permit counter (`wait` decrements, `post` increments) suited to bounding fixed resource pools or signaling readiness between producers and consumers. **Atomics** mutate a single machine word lock-free using indivisible processor instructions such as `LOCK XADD` or **Compare-And-Swap (`CAS`)**.\n\nThe `CAS(addr, expected, next)` instruction atomically checks whether `*addr == expected` and swaps in `next` in one **cache-coherency** transaction across CPU cores; if another core modified `*addr` first, `CAS` returns `false` and the caller loops with the fresh value. Modern Linux **`futex` (Fast Userspace Mutex)** locks apply this exact fast path: when uncontended, a single user-space `CAS` locks in ~10 nanoseconds with zero syscalls, entering the kernel to sleep only on real contention.\n\nWhenever a task must hold two or more Mutexes together (such as transferring between two bank accounts), enforcing deterministic **Lock Ordering** (`lock(minId)` before `lock(maxId)`) eliminates circular deadlocks mathematically. Equally important, never hold a Mutex across slow network or disk I/O, or every waiting thread piles up behind it.\n\nUnder heavy multi-core contention, even lock-free atomics hammering one shared global variable trigger severe **Cache-Line Bouncing** (cores constantly invalidating each other’s L1 caches). High-throughput engines eliminate that bottleneck by sharding hot counters per thread or core and summing them periodically.',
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
        tr: 'Programlar doğrudan fiziksel RAM yongalarını değil sanal bellek adreslerini kullandığı için işlemci, her veri okuma ve yazma işleminde "bu adres gerçek RAM’in neresinde duruyor?" sorusunu çözmek zorundadır. Eğer işlemci her tek komutta önce yavaş ana bellekteki tam çeviri haritasına gitmek zorunda kalsaydı, her bellek erişimi birkaç kat yavaşlar ve en basit uygulamalar bile sürünürdü.\n\nBunu hızlandırmak için işlemciler kendi yongalarının içine süper hızlı ama küçük bir adres kısayol defteri olan **TLB (Translation Lookaside Buffer)** birimini koyar. Az önce eriştiğin adreslerin çevirisi bu defterde hazırsa sorgu neredeyse anında biter; yalnızca defterde bulunamadığında donanım RAM’deki tam **Sayfa Tablosuna (Page Table)** iner.\n\nEğer aranan bellek parçası henüz fiziksel RAM’e hiç bağlanmamışsa işlemci **Page Fault** sinyali üretir ve işletim sistemi devreye girip eksik parçayı boş RAM’den ya da yavaş diskten getirir.\n\nBu üç kademeli çeviri akışını aşağıdaki simülatörde canlı izlemek, bellek yerelliğinin ve büyük sayfa boyutlarının veritabanı ile yapay zeka motorlarında neden hız farkı yarattığını açıkça gösterir.',
        en: 'Because running programs see virtual pointers rather than raw RAM chips, the processor must translate every single pointer into a physical memory location before fetching data. If the CPU had to read a multi-step translation map from relatively slow main RAM on every instruction, every application would slow to a crawl.\n\nTo avoid that penalty, processors embed a tiny, ultra-fast shortcut directory right on the chip: the **TLB (Translation Lookaside Buffer)**. Whenever recent address translations sit in the TLB, lookups finish almost instantaneously; only misses force the hardware to walk the full **Page Table** stored in RAM.\n\nIf the target chunk has not been wired into physical RAM at all yet, the CPU raises a **Page Fault**, pausing to let the operating system attach a free memory frame or load the missing bytes from SSD.\n\nStepping through this three-tier lookup inside the simulator below reveals why spatial memory locality and larger page sizes matter so deeply for high-RAM databases and AI engines.',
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
        tr: '64-bit bir sanal adres alanı düz bir diziyle eşlenemeyecek kadar büyük ve seyrek olduğu için modern işlemciler 4 KB sayfaları **4 veya 5 seviyeli ağaç yapılı bir Radix Page Table** üzerinden eşler. En alt yapraktaki her **PTE (Page Table Entry — Sayfa Tablosu Girdisi)** fiziksel çerçeve numarasının yanında `Present` (RAM’de mevcut mu), `Read/Write`, `Execute-Disable (NX)` (veri alanından kod çalıştırmayı engelleyen güvenlik biti), `User` ve `Dirty` (değiştirilmiş mi) donanım koruma bayraklarını taşır.\n\nMMU donanımı her sanal adresi üstteki **VPN (Virtual Page Number — Sanal Sayfa Numarası)** ve alttaki 12-bit **Page Offset** (sayfa içindeki bayt konumu) olarak ikiye böler. Önce yonga içi **TLB** önbelleğine bakar (~1 nanosaniye); orada yoksa sürecin `CR3` yazmacındaki kök adresten başlayarak RAM’deki tabloyu yürür (~80 nanosaniye). Eğer hedef PTE’de `Present == 0` ise donanım **Page Fault** kesmesi tetikler: çekirdek geçerli ama henüz çerçeve bağlanmamış (`malloc` ilk dokunuşu veya Page Cache) sayfalarda anında **Minor Fault** ile bellek bağlar; disk Swap’tan okuma gerekenlerde ise iş parçacığını durdurup SSD’den 4 KB getiren **Major Fault** (~50.000+ ns) yürütür.\n\nDonanım **TLB** önbelleği küçük ve pahalı SRAM hücrelerinden oluştuğu için tipik olarak yalnızca ~64 ile 1.500 arası çeviri girdisi tutabilir. Standart 4 KB sayfalarla bu, CPU’nun tek hamlede yalnızca birkaç megabayt belleği kapsayabilmesi demektir. 64+ GB bellek kullanan büyük PostgreSQL veya analitik sunucularında rastgele indeks aramaları sürekli **TLB Thrashing** (ardışık TLB ıskalamaları ve RAM yürüyüşleri) yaratır.\n\nBu darboğazı aşmak için yöneticiler **Statik 2 MB HugePages** etkinleştirir; sayfa boyutunu 512 kat büyütmek aynı TLB donanımının kapsama alanını da 512 kat genişletir. Ancak Linux’un arka planda 4 KB sayfaları otomatik birleştirdiği **Transparent Huge Pages (THP)** özelliği Redis gibi gecikmeye duyarlı bellek içi veritabanlarında kapatılır; çünkü arka plan birleştirme ve Copy-on-Write anında 2 MB’lık dev kopyalamalar beklenmedik gecikme sıçramaları üretir.',
        en: 'Because a 64-bit virtual address space is vastly too sparse for a single flat lookup array, modern CPUs map 4 KB pages through a **4- or 5-level Radix Page Table** tree. Every leaf **PTE (Page Table Entry)** holds the physical frame address alongside hardware protection flags: `Present` (mapped in RAM), `Read/Write`, `Execute-Disable (NX)` (blocking code injection in data pages), `User`, and `Dirty` (modified since load).\n\nDuring any memory access, the **MMU** splits the virtual pointer into its upper **VPN (Virtual Page Number)** and lower 12-bit **Page Offset** (byte position inside the 4 KB page). It probes the on-chip **TLB** first (~1 nanosecond); on a miss, hardware page-table walkers traverse RAM starting from the root register `CR3` (~80 nanoseconds). When a leaf PTE has `Present == 0`, the CPU fires a **Page Fault**: **Minor Faults** resolve immediately in RAM (wiring up lazy `malloc` zeroed pages or OS Page Cache hits), whereas **Major Faults** suspend the thread to haul 4 KB from SSD or Swap (~50,000+ ns).\n\nBecause the TLB is built from fast, expensive on-die SRAM, a typical CPU core caches only ~64 to 1,500 page translations. With 4 KB pages, that limits total **TLB Reach** to just a few megabytes. On 64+ GB servers running PostgreSQL or large in-memory indexes, random pointer lookups trigger constant **TLB Thrashing**, spending noticeable CPU time walking page tables.\n\nConfiguring static **2 MB HugePages** expands TLB reach 512x with the exact same hardware silicon. By contrast, Linux’s automatic **Transparent Huge Pages (THP)** daemon (`khugepaged`) is routinely disabled on latency-sensitive stores like Redis, where background page compaction and 2 MB Copy-on-Write faults trigger multi-millisecond `p99` stalls.',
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
        tr: 'Konteynerleri ilk kez öğrenen çoğu geliştirici Linux çekirdeğinin içinde gizli, küçük bir sanal makine motoru çalıştığını sanır. Oysa çekirdeğin kaynak kodunda "konteyner" adında tek bir kavram bile yoktur; Docker ve Kubernetes dediğimiz platformlar, Linux çekirdeğinde yıllardır bulunan üç temel özelliğin ustaca bir araya getirilmesinden ibarettir.\n\nBirinci özellik sürece yalnızca kendi dünyasını gösteren bir görünürlük duvarı örer; böylece uygulama makinede başka hiçbir program yokmuş gibi davranır. İkinci özellik komşu uygulamaların işlemci ve bellek hakkını çalmaması için tüketim üzerine kesin üst sınırlar koyar. Üçüncü özellik ise ortak taban dosyaları diskte çoğaltmadan paylaşan, yalnızca değişen kısımları üste yazan katmanlı bir dosya alanı oluşturur.\n\nBu üç parçayı bilmek günlük bulut operasyonlarındaki pek çok gizemi bir anda aydınlatır: bir servisin neden bellek sınırından aniden kapandığını, aynı makinedeki iki konteynerin neden kendi yerel adreslerinden konuşamadığını hemen görürsün.\n\nAyrıca kodda küçük bir değişiklik yaptığında gigabaytlarca taban işletim sistemi dosyasını yeniden indirmek yerine yalnızca en üstteki ince güncelleme katmanının taşınmasını sağlayan mekanizma da budur.',
        en: 'Many developers learning containers imagine the Linux kernel hides a miniature virtual machine hypervisor inside. In reality, the Linux kernel contains zero primitives named "container"—tools like Docker and Kubernetes simply orchestrate three existing kernel capabilities together.\n\nThe first erects a visibility wall so a process sees only its own private process list, network cards, and folders. The second acts like a strict utility meter capping how much CPU time and RAM the app may consume before getting throttled or stopped. The third layers shared read-only base files underneath a thin writable scratchpad.\n\nUnderstanding these three building blocks demystifies everyday cloud behavior immediately: why a healthy service suddenly dies on memory spikes, why two containers cannot reach each other via `localhost`, and why container startups take milliseconds.\n\nIt also explains why pushing a small code patch avoids re-downloading gigabytes of OS base packages—only the tiny top layer changes.',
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
        tr: 'Linux, konteynerin görünürlük duvarını yedi ayrı **Namespace** ile örer: **`pid`** (konteyner içindeki ana süreci `PID 1` yapan özel süreç ağacı), **`net`** (özel sanal ağ kartı, IP adresi, portlar ve yönlendirme tablosu), **`mnt`** (bağlı dosya sistemi noktaları), **`uts`** (özel hostname), **`ipc`** (süreçler arası paylaşılan bellek sınırı), **`user`** (konteyner içindeki `root` `UID 0` kimliğini host makinede yetkisiz sıradan bir kullanıcıya eşleyerek güvenliği artıran alan) ve **`cgroup`**. Kubernetes’te aynı **Pod** içindeki yan konteynerlerin (`sidecar`) birbirine `localhost` üzerinden erişebilmesi, onlara ortak tek bir `net` Namespace atanmasından gelir.\n\nKaynak sınırlarını ise **`cgroups v2` (Control Groups)** denetler. `containerd` veya `runc` çalışma zamanı `clone()` sistem çağrısıyla Namespace’leri oluşturur ve süreci `/sys/fs/cgroup/...` altındaki bir kontrol grubuna bağlar. Konteyner belirlenen RAM tavanını (`memory.max`) aşarsa çekirdeğin OOM (Out-of-Memory) Killer mekanizması süreci `SIGKILL` sinyaliyle (Kubernetes’te ünlü **`OOMKilled` / çıkış kodu `137`**) anında sonlandırır; CPU kotası (`cpu.max`) aşıldığında ise süreç öldürülmez, bir sonraki 100 ms’lik CFS dönemine kadar duraklatılarak (**CPU Throttling**) yavaşlatılır.\n\nDisk katmanında **OverlayFS**, salt-okunur imaj katmanlarını (**`lowerdir`**) en üstteki ince yazılabilir **Copy-on-Write** katmanıyla (**`upperdir`**) tek bir birleşik klasör görünümünde sunar. Ancak `lowerdir` içindeki mevcut bir dosyaya tek satır eklemek bile dosyanın önce `upperdir`’e kopyalanmasını (**copy-up**) gerektirdiğinden yoğun yazma yapan veritabanları ve loglar için konteyner dışından doğrudan **Volume** bağlanır.\n\nÜretimde sık yaşanan bir tuzak da bellek ve CPU algılama hatasıdır: eski JVM veya Python/Node kütüphaneleri `cgroups` sınırları yerine host makinenin `/proc/meminfo` veya `os.cpus()` bilgisini okuyup 512 MB’lık bir konteynerde 64 GB RAM varmış gibi bellek ayırmaya kalktığında anında `OOMKilled` hatasıyla çöker.',
        en: 'Linux constructs a container’s visibility wall using seven **Namespaces**: **`pid`** (isolating the process tree so the entry command becomes `PID 1`), **`net`** (private virtual NIC, IP, ports, and routing table), **`mnt`** (filesystem mount points), **`uts`** (hostname), **`ipc`** (inter-process shared memory), **`user`** (mapping container `root` `UID 0` to an unprivileged host UID for security), and **`cgroup`**. In Kubernetes, sidecar containers inside the same **Pod** talk over `localhost` simply because they share one `net` namespace.\n\nResource consumption is enforced by **`cgroups v2` (Control Groups)**. When `containerd` or `runc` spawns a container via `clone()`, it registers the process under `/sys/fs/cgroup/...`. Exceeding the hard memory limit (`memory.max`) wakes the scoped OOM Killer to terminate the process with `SIGKILL`—surfacing in Kubernetes as **`OOMKilled` (exit code `137`)**. Exceeding CPU quota (`cpu.max`) does not kill the app; instead, the kernel pauses threads until the next 100 ms CFS window (**CPU Throttling**), creating sudden latency spikes.\n\nOn storage, **OverlayFS** merges stacked read-only image layers (**`lowerdir`**) beneath one thin writable **Copy-on-Write** layer (**`upperdir`**). Because modifying even one byte inside an existing `lowerdir` file forces a full **copy-up** into `upperdir`, stateful databases and heavy logs mount persistent **Volumes** directly to bypass union-filesystem overhead.\n\nA classic production trap occurs when runtimes inspect host `/proc/meminfo` or `os.cpus()` instead of cgroup bounds: an app granted 512 MB of cgroup RAM sees the host’s 64 GB, over-allocates thread pools or heaps, and immediately crashes with `OOMKilled`.',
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
        tr: 'İnternet ilk tasarlandığında yaklaşık dört milyar genel ağ adresinin insanlığa ömür boyu yeteceği düşünülüyordu. Oysa bugün dünyada yirmi milyardan fazla telefon, dizüstü bilgisayar, akıllı saat, sensör ve bulut sunucusu çevrimiçi; her tek cihaza küresel bir numara dağıtsaydık adres havuzu yıllar önce tamamen tükenmiş olurdu.\n\nBu kıtlık **Özel Ağlar (Private Networks)** ve **NAT (Ağ Adres Çevirisi / Network Address Translation)** mekanizmasıyla aşıldı. Evindeki veya ofisindeki telefon, televizyon ve bilgisayar yalnızca içeride geçerli yerel numaralar alır; internete açılan modeminiz ise dış dünyaya tek bir genel adresle çıkar, hangi cihazın dışarıya istek attığını not eder ve gelen yanıtları içerideki doğru cihaza teslim eder.\n\nEğer bu ayrım olmasaydı yeni bir cihaz bağlamak için adres satın almak gerekir, üstelik evdeki tüm cihazlar dış internet taramalarına doğrudan açık hedef haline gelirdi.\n\n**Alt Ağ Bölümleme (Subnetting)** ise büyük bir adres bloğunu düzenli mahallelere bölmenin yoludur; bulut mimarilerinde veritabanlarını dış dünyaya tamamen kapalı iç mahallelere, web yük dengeleyicilerini ise dışarıya bakan bölümlere yerleştirmenin temelini oluşturur.',
        en: 'When the early internet was designed, roughly four billion global addresses sounded virtually inexhaustible. Today, over twenty billion phones, laptops, smartwatches, IoT sensors, and cloud servers connect online—giving every single gadget a unique public number would have drained the pool years ago.\n\nEngineers solved that crunch with **Private Networks** and **NAT (Network Address Translation)**. Devices inside your home or office receive reusable local numbers, while your router shares one public doorway—tracking which internal device sent each outbound request and handing incoming replies cleanly back to that exact device.\n\nWithout private addressing and NAT, connecting every new phone or smart TV would stall on address scarcity while exposing home devices directly to unsolicited public internet scans.\n\nMeanwhile, **Subnetting** carves large address blocks into tidy neighborhoods, letting cloud architects isolate sensitive databases inside private subnets unreachable from the public internet while exposing only front-door load balancers.',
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
        tr: '**CIDR (Classless Inter-Domain Routing)** gösterimi, 32-bit bir IPv4 adresinin kaç bitinin ağı, kaç bitinin o ağdaki cihazları tanımladığını belirler. Örneğin `10.0.2.0/24` bloğunda ilk `24` bit **Ağ Öneki (Network Prefix)** olarak sabit kalır; geriye kalan `32 - 24 = 8` bit (**Host Bits**) cihazlara ayrılır ve `2^8 = 256` adet adres üretir. Ağ başlangıç adresi (`.0`), yayın adresi (`.255`) ve bulut sağlayıcısının yönlendirici/DNS için ayırdığı adresler düşüldüğünde pratikte ~251–254 kullanılabilir IP kalır.\n\nEv modemleri ve bulut çıkış ağ geçitleri yalnızca IP değiştirmekle kalmaz, aynı genel IP üzerinden binlerce cihazı çıkarmak için **PAT (Port Address Translation — NAPT)** çalıştırır. Yerel ağdaki telefon `192.168.1.5:5201` adresinden dışarı bir paket çıkardığında yönlendirici boş bir dış kaynak portu açar, **NAT Durum Tablosuna** `192.168.1.5:5201 <-> PublicIP:40001` eşlemesini kaydeder ve paket başlığındaki kaynak adresi değiştirir. Dış sunucu `:40001` portuna yanıt gönderdiğinde yönlendirici tabloya bakıp paketi tekrar yerel telefona çevirir.\n\nBulut **VPC (Virtual Private Cloud)** mimarilerinde ekipler genelde `/16` büyüklüğünde (65.536 adres) bir ana havuzu `/24` boyutunda **Public Subnet** (Internet Gateway’e bağlı) ve **Private Subnet** (dış dünyadan gelen bağlantılara kapalı, yalnızca paket güncellemeleri için **NAT Gateway** üzerinden dışarı çıkabilen) dilimlerine böler. Veritabanları ve iç işçi düğümler daima Private Subnet içinde korunur.\n\nAncak NAT, dışarıdan başlatılan istenmeyen paketlerin hangi iç cihaza gideceğini bilemediği için doğrudan **P2P (Peer-to-Peer)** bağlantıları zorlaştırır; bu yüzden WebRTC görüntülü görüşmeler **STUN/TURN** yardımcı sunucularına ihtiyaç duyar. Uzun vadede ise `2^128` adres sunan 128-bit **IPv6**, adres kıtlığını ve NAT karmaşasını kökten ortadan kaldırır.',
        en: '**CIDR (Classless Inter-Domain Routing)** notation specifies how many leading bits of a 32-bit IPv4 address identify the network versus individual hosts. In `10.0.2.0/24`, the leading `24` bits form the fixed **Network Prefix**, leaving `32 - 24 = 8` **Host Bits** (`2^8 = 256` total addresses). Subtracting the network address (`.0`), broadcast address (`.255`), and cloud router/DNS reservations leaves ~251–254 usable host IPs.\n\nHome routers and cloud gateways share a single public IP across thousands of internal sockets via **PAT (Port Address Translation**, also called NAPT). When `192.168.1.5:5201` opens an outbound connection, the router allocates an ephemeral public port such as `:40001`, stores `192.168.1.5:5201 <-> PublicIP:40001` inside its **NAT State Table**, and rewrites the packet’s source IP and port. Replies arriving at `:40001` are matched in reverse and forwarded straight back to the phone.\n\nInside cloud **VPC (Virtual Private Cloud)** topologies, architects typically partition a `/16` block (65,536 IPs) into `/24` **Public Subnets** (attached to an Internet Gateway for load balancers) and **Private Subnets** (databases and backend workers unreachable from the internet, making outbound package downloads solely through a **NAT Gateway**).\n\nBecause NAT drops unsolicited inbound packets that lack an existing state-table entry, direct **P2P (Peer-to-Peer)** connections between two home networks cannot connect straight through—requiring WebRTC calls to use **STUN** discovery or **TURN** relays. Long term, 128-bit **IPv6** provides virtually limitless addresses and removes the need for NAT entirely.',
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
        tr: 'Alan adı sistemini yalnızca bir web sitesi adını sayıya çeviren tek satırlık bir rehber sanmak eksik kalır; tek bir alan adının altında web trafiğinden e-posta teslimine, sahiplik kanıtından sahtecilik korumasına kadar bambaşka görevler üstlenen özelleşmiş kayıt türleri yaşar. Bir projeyi canlıya taşırken yaşanan kesintilerin ve kaybolan e-postaların büyük bölümü bu kayıtların yanlış kullanılmasından doğar.\n\nHer kayıt türü ayrı bir kartvizit gibi davranır: kimi alan adını doğrudan bir sunucunun sayısal adresine bağlar, kimi bir adresi başka bir barındırma sağlayıcısının adına takma ad olarak yönlendirir, kimi de gelen e-postaların hangi posta sunucusuna teslim edileceğini ve kimlerin senin alan adın adına e-posta göndermeye yetkili olduğunu duyurur.\n\n**Anycast Yönlendirme** ise küresel hız ve dayanıklılık katmanıdır: tek bir adresi dünyadaki tek bir şehre bağlamak yerine aynı adresi dört bir yanındaki yüzlerce şehirde birden yayınlarsın. Böylece İstanbul’daki, Londra’daki veya Tokyo’daki kullanıcı aynı adrese bağlanırken internet omurgası her birini kendiliğinden fiziksel olarak en yakın merkeze ulaştırır.\n\nBu iki mekanizma bir arada çalışarak hem internet servislerinin doğru yönlenmesini hem de saldırı veya bölgesel kesintilerde kullanıcıların milisaniyeler içinde en yakın sağlıklı merkeze akmasını sağlar.',
        en: 'Treating DNS as a single name-to-number lookup misses most of its everyday work. Beneath every domain name sits a set of specialized directory entries governing where web requests land, where emails get delivered, and how external platforms verify that you actually own the domain. A huge share of launch-day outages and spam-folder mishaps come straight from mixing up these record types.\n\nEach record acts like a distinct instruction card: direct address records point a hostname to a numeric server address, alias records point one hostname cleanly to another provider’s name, and mail or text records announce where incoming emails belong and which servers are authorized to send mail for you.\n\n**Anycast Routing** adds global speed and resilience on top: instead of anchoring one server IP inside a single city, providers broadcast the exact same IP simultaneously from hundreds of edge cities worldwide. Internet routing naturally steers a visitor in London, Istanbul, or Tokyo straight to their closest hub.\n\nTogether, structured DNS records and Anycast routing let global platforms deliver low-latency responses everywhere while absorbing regional outages or traffic floods gracefully.',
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
        tr: 'Her DNS bölgesi (**Zone**) belirli görevlere ayrılmış **Kaynak Kayıtları (Resource Records)** içerir: **`A`** kaydı bir adı 32-bit IPv4 adresine, **`AAAA`** kaydı 128-bit IPv6 adresine bağlar; **`CNAME`** (*Canonical Name*) bir alt alan adını başka bir alan adına takma ad olarak yönlendirir. **`MX`** (*Mail Exchanger*) gelen e-postaları hangi posta sunucusunun alacağını öncelik sırasıyla bildirir; **`NS`** alan adının yetkili ad sunucularını gösterir; **`TXT`** ise HTTPS sertifikası doğrulaması ile sahte e-posta gönderimini engelleyen **`SPF`**, **`DKIM`** ve **`DMARC`** politikalarını taşır.\n\nÖnemli bir protokol kuralı geliştiricileri sık sık şaşırtır: RFC 1034 standardı bir alan adının tam kökünde (**Zone Apex**, örneğin `www` olmadan `example.com`) standart `CNAME` kaydı koymayı yasaklar—çünkü `CNAME` aynı isimde bulunması zorunlu `NS` ve `SOA` (*Start of Authority*) kayıtlarıyla çakışır ve e-posta yönlendirmesini bozabilir. Cloudflare veya AWS Route 53 gibi modern DNS sağlayıcıları bunu **`CNAME Flattening`** veya sentetik **`ALIAS`** kayıtlarıyla çözer: hedef adı arka planda anlık olarak çözüp istemciye doğrudan `A`/`AAAA` IP yanıtı dönerler.\n\n**Anycast** yönlendirmede ise tek bir IP adresi tek bir sunucuya değil, aynı anda yüzlerce küresel **PoP (Point of Presence — kenar veri merkezi)** noktasına bağlanır: her merkez aynı `/24` IPv4 veya `/48` IPv6 önekini **BGP (Border Gateway Protocol)** ile internete anons eder.\n\nİnternet yönlendiricileri paketleri otomatik olarak topolojik açıdan en kısa yoldaki PoP’a taşıdığı için TLS el sıkışma gecikmesi keskin biçimde düşer. Ayrıca bir merkez aşırı saldırı alırsa DDoS trafiği yerel olarak emilir ve bir şehir bakıma alındığında BGP anonsu çekilerek DNS önbelleklerinin (TTL) dolmasını beklemeden saniyeler içinde trafik diğer şehirlere kaydırılır.',
        en: 'Every DNS zone stores typed **Resource Records** tailored to distinct jobs: **`A`** maps a hostname to a 32-bit IPv4 address, **`AAAA`** maps to a 128-bit IPv6 address, and **`CNAME`** (*Canonical Name*) creates an alias pointing to another hostname (ideal for CDN endpoints whose IPs change). **`MX`** (*Mail Exchanger*) lists priority-ordered mail servers, **`NS`** delegates authoritative nameservers, and **`TXT`** holds domain-ownership tokens for HTTPS certificates plus **`SPF`**, **`DKIM`**, and **`DMARC`** anti-spoofing rules.\n\nOne classic standard rule catches teams off guard: RFC 1034 forbids placing a standard `CNAME` at a domain’s **Zone Apex** (`example.com` without `www`), because a `CNAME` cannot coexist at the same node as mandatory `NS` and `SOA` (*Start of Authority*) records and can silently break `MX` mail delivery. Modern edge DNS hosts overcome this via **CNAME Flattening** or synthetic **`ALIAS`** records, resolving the target upstream and returning clean `A`/`AAAA` answers directly.\n\nWith **Anycast** routing, providers announce the exact same `/24` IPv4 or `/48` IPv6 prefix simultaneously from hundreds of global **PoPs (Points of Presence)** over **BGP (Border Gateway Protocol)**.\n\nBecause internet routers naturally steer packets along the shortest topological path, users reach the nearest PoP automatically—slashing TLS handshake latency, absorbing DDoS floods locally instead of saturating one origin, and shifting traffic within seconds by withdrawing a PoP’s BGP route without waiting for cached DNS TTLs to expire.',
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
        tr: 'Bir web sayfasını açtığında tarayıcı aynı anda sayfa stillerini, betikleri, yazı tiplerini ve onlarca görseli sunucudan indirmek ister. **HTTP/2** tüm bu dosyaları tek bir ortak bağlantı üzerinden eşzamanlı taşıyarak büyük bir hız kazanımı getirdi—ancak can sıkıcı bir darboğaza takıldı: kablosuz ağda tek bir paket kaybolduğunda, arkasından gelen tamamen sağlam diğer dosyaların paketleri bile o tek kayıp parça kurtarılana kadar beklemek zorunda kalıyordu.\n\nÜstelik evdeki Wi-Fi ağından çıkıp asansöre veya sokağa adım attığında telefonun hücresel veriye geçer ve cihazının ağ adresi değişir. Eski bağlantılar bu adres değişimini tanıyamadığı için canlı yayın, indirme ya da görüntülü sohbet bir anda kopar ve bütün el sıkışma sıfırdan başlardı.\n\n**QUIC** ve onun üzerinde çalışan **HTTP/3**, eski katı taşıma borusunu atlayıp güvenilir, şifreli akışları daha esnek olan **UDP** üzerinde sıfırdan kurdu. Artık her dosya ve istek kendi bağımsız şeridinden akar: bir şeritte paket düşse bile diğer dosyalar takılmadan yüklenir.\n\nAyrıca bağlantılar adres yerine benzersiz bir oturum kimliğiyle takip edildiği için Wi-Fi ile 5G arasında geçiş yaparken bile tarayıcı ve video akışları kesilmeden sürer.',
        en: 'Opening a modern webpage requires fetching stylesheets, scripts, fonts, and dozens of images simultaneously. **HTTP/2** sped that up by multiplexing every asset across one shared connection—yet hit a frustrating transport wall: whenever a single packet dropped on Wi-Fi, completely healthy packets belonging to other files stalled behind it waiting for that one retransmission.\n\nWorse, stepping outside your front door switches your phone from home Wi-Fi onto cellular 5G, giving your device a brand-new IP address. Legacy connections tied tightly to IP addresses snap immediately, forcing video streams and downloads to drop and reconnect from scratch.\n\n**QUIC (powering HTTP/3)** breaks out of that rigid pipe by rebuilding reliable, encrypted transport cleanly over **UDP**. Each webpage asset or API call now rides inside its own independent lane: losing a packet pauses only that one stream while every other file keeps flowing.\n\nBecause sessions track a persistent connection identifier rather than just your current IP address, mobile apps and live streams glide smoothly between Wi-Fi and 5G without dropping.',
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
        tr: 'Geleneksel HTTPS bağlantıları iki ayrı katmanı art arda kurmak zorundadır: önce TCP **3-Way Handshake** (1 **RTT**), ardından **TLS 1.3** şifreleme el sıkışması (1–2 **RTT**). **QUIC** (RFC 9000), taşıma güvenilirliğini, tıkanıklık kontrolünü ve **TLS 1.3** anahtar değişimini **UDP Port 443** üzerinde tek bir birleşik **1-RTT** el sıkışmasında birleştirir. Daha önce ziyaret edilmiş sunucularda ise istemci önbellekteki oturum biletiyle daha ilk pakette şifreli HTTP isteği gönderebilir (**0-RTT** erken veri)—ancak ağda yakalanıp tekrarlanabileceği (**Replay Attack**) için yalnızca güvenli salt-okunur isteklerde kullanılmalıdır.\n\nTCP’nin aksine QUIC, paket sıra numaraları ve onay (`ACK`) çerçeveleri dahil taşıma başlıklarının neredeyse tamamını şifreler. Bu tasarım internet omurgasındaki eski ara ağ kutularının (**Middleboxes** — paketleri kurcalayan kurumsal güvenlik duvarları veya ISS proxy’leri) protokolü dondurmasını engeller. Bağlantı içindeki çoklu **Streams** birbirinden tamamen izoledir; bir UDP datagramı kaybolduğunda yalnızca o akış beklerken diğer paralel dosyalar anında teslim edilir.\n\nAyrıca QUIC oturumları geleneksel `(srcIP, srcPort, dstIP, dstPort)` dörtlüsü yerine paket başlığında taşınan 64-bit **Connection ID** ile tanımlanır. Telefon Wi-Fi’dan 5G’ye geçip IP değiştirdiğinde bile aynı Connection ID ile oturumu sürdürür (**Connection Migration**).\n\n%1–3 paket kaybı bulunan kablosuz ve mobil ağlarda HTTP/3, sayfa yükleme ve video başlama süresinin en yavaş %5’lik (`p95`/`p99`) diliminde büyük iyileşme sağlar. Ancak çekirdek dışı kullanıcı alanında çalıştığı için ağ kartının yıllardır optimize edilmiş donanım TCP hızlandırmalarına (**TSO/GSO — Segmentation Offload**) kıyasla biraz daha fazla CPU kullanabilir ve bazı kurumsal güvenlik duvarları UDP/443’ü engellediğinden kenar sunucular **Happy Eyeballs** yarışıyla otomatik HTTP/2 geri dönüşünü her zaman açık tutar.',
        en: 'Traditional HTTPS pays two sequential handshake round trips: TCP’s **3-Way Handshake** (1 **RTT**) followed by **TLS 1.3** encryption negotiation (1–2 **RTT**). **QUIC** (RFC 9000) fuses transport reliability, congestion control, and **TLS 1.3** key exchange over **UDP port 443** into a single unified **1-RTT** handshake. On repeat visits, a cached session ticket lets clients send encrypted HTTP requests inside the very first packet (**0-RTT** early data)—though because 0-RTT packets can be replayed by attackers (**Replay Attack**), servers restrict it strictly to safe read-only requests.\n\nUnlike TCP, QUIC encrypts nearly its entire transport header—including packet numbers and `ACK` frames—preventing ossified **Middleboxes** (corporate firewalls and ISP proxies) from inspecting or breaking new transport features. Within one connection, multiplexed **Streams** stay strictly isolated inside the QUIC engine: when one UDP datagram drops, only that stream pauses while parallel streams deliver data immediately.\n\nInstead of binding sessions to the 4-tuple `(srcIP, srcPort, dstIP, dstPort)`, QUIC identifies sockets by a 64-bit **Connection ID**. When a mobile phone roams from Wi-Fi onto 5G and picks up a fresh IP, it presents the same Connection ID and keeps downloading seamlessly (**Connection Migration**).\n\nOn wireless links with 1–3% packet loss, HTTP/3 sharply trims `p95`/`p99` page load and video stall latencies. However, because user-space QUIC bypasses mature kernel NIC offloads like **TSO/GSO** (hardware packet segmentation), edge servers spend slightly more CPU per gigabyte—and because strict firewalls occasionally block UDP/443, browsers always race QUIC alongside HTTP/2 via **Happy Eyeballs** fallback.',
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
        tr: 'Uygulamalar ağ üzerinden konuşurken tek bir iletişim kalıbı her ihtiyacı aynı verimlilikle çözemez. Basit bir ürün listeleme veya kayıt formu klasik soru-cevapla rahatça yürürken, karmaşık bir mobil ekran tek istekte bir sürü ilişkili veriden yalnızca üç alanı seçmek ister; arka plan servisleri sıkıştırılmış ikili mesajlarla milisaniye yarışına girerken, canlı sohbet veya yapay zeka yanıtları sunucunun hattı açık tutup anlık veri itmesini bekler.\n\nBu yüzden modern yazılım dünyasında dört tamamlayıcı yaklaşım birlikte yaşar. **REST**, verileri herkesin anladığı düzenli web adresleri ve eylemlerle sunarak sadelik sağlar. **GraphQL**, istemciye tam olarak hangi alanları istediğini tek bir sorguda tarif etme özgürlüğü vererek gereksiz veri aktarımını keser. **gRPC** ise iç mikroservislerin insan okunur metin yerine kompakt ikili paketlerle yüksek hızda konuştuğu sıkı sözleşmeli hattır.\n\n**WebSocket** ve **SSE** ise tarayıcının her saniye "yeni bir şey var mı?" diye kapıyı çalması yerine hattı açık tutarak sunucunun olay gerçekleştiği anda istemciye veri göndermesini sağlar.\n\nHer iletişim yolunun parlak olduğu yer farklıdır: genel API’lerde önbellek dostu REST, karmaşık ekranlarda GraphQL, sunucular arası hızlı çağrılarda gRPC ve canlı akışlarda SSE veya WebSocket seçilir.',
        en: 'No single API style fits every communication job across modern software. Standard forms and public endpoints work cleanly with classic request-reply, dense mobile screens want to cherry-pick exact nested fields in a single fetch, internal microservices demand ultra-compact binary speed, and live chats or AI assistants need servers to push updates immediately without wasteful polling.\n\nFour complementary patterns answer those needs. **REST** models data cleanly as predictable web URLs so browsers and caches understand requests effortlessly. **GraphQL** lets clients specify the exact shape of fields they want, eliminating bloated payloads and chained fetches. **gRPC** connects backend services using strict schemas and tiny binary messages built for speed.\n\nMeanwhile, **WebSockets** and **SSE** replace repetitive "Any updates yet?" polling loops by keeping a connection open so the server pushes events the millisecond they occur.\n\nChoosing well means matching the transport to the job: cacheable public REST, client-shaped GraphQL, high-speed internal gRPC, and live push via SSE or WebSockets.',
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
        tr: '**REST**, her kaynağı bir URL’ye bağlayıp standart HTTP fiilleri (`GET`, `POST`, `PUT`, `DELETE`) ve JSON gövdeleriyle çalışır; en büyük gücü tarayıcılar ve **CDN**’lerle doğrudan uyumlu olmasıdır. **GraphQL** ise tek bir `/graphql` ucundan tipli şemalar sunar ve istemcinin tam ihtiyacı olan alanları seçmesine izin vererek gereğinden fazla veri çekme (**over-fetching**) ya da tek ekran için art arda onlarca istek atma (**under-fetching**) sorunlarını çözer. **gRPC** ise **HTTP/2** çoklu akışı üzerinde sıkı `.proto` şemaları ve **Protobuf (Protocol Buffers)** ikili serileştirmesi kullanarak JSON ayrıştırma maliyetini ve paket boyutunu 5–10 kat düşürür.\n\nGerçek zamanlı itme (**push**) gereken yerlerde iki farklı kalıcı bağlantı modeli öne çıkar. **WebSocket** (`ws://`/`wss://`), standart bir HTTP isteğinin `101 Switching Protocols` yanıtıyla yükseltilmesiyle kalıcı, çift yönlü (**Full-Duplex**) bir çerçeve tüneline dönüşür; çok oyunculu oyunlar veya ortak belge düzenleme gibi iki tarafın da sürekli mesaj yolladığı durumlar için idealdir. **SSE (Server-Sent Events — `text/event-stream`)** ise sıradan HTTP bağlantısını açık tutarak sunucudan tarayıcıya tek yönlü olay akıtır ve bağlantı koparsa `Last-Event-ID` başlığıyla tarayıcıda otomatik yeniden bağlanır.\n\nMühendislikte her seçimin önemli bir yan etkisi vardır: URL tabanlı `GET` kullanan REST uçları HTTP `Cache-Control` ve CDN katmanlarında kolayca önbelleklenebilirken, istek gövdesini `POST` ile gönderen GraphQL HTTP önbelleklerini doğal olarak atlar. Ayrıca iç içe GraphQL sorgularında her alt kayıt için ayrı SQL atılması (**N+1 sorgu problemi**) riskine karşı istekleri tek sorguda toplayan **DataLoader** gruplaması ve kötü niyetli derin sorgulara karşı sorgu derinlik/maliyet sınırı uygulanmalıdır.\n\nYapay zeka ürünlerinde kelime kelime yanıt akışı için neredeyse evrensel standart **SSE** olmuştur; çünkü WebSocket sunucularının aksine standart HTTP yük dengeleyiciler ve kurumsal proxy’lerden sorunsuz geçer ve durum yönetimini sade tutar.',
        en: '**REST** binds resources to clean URLs using standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) and JSON payloads, giving it effortless interoperability with browsers and CDNs. **GraphQL** exposes a single typed `/graphql` endpoint where clients select exact nested fields—eliminating bloated payloads (**over-fetching**) and chained round-trips (**under-fetching**). **gRPC** pairs **HTTP/2** stream multiplexing with strict `.proto` contracts and compact binary **Protobuf (Protocol Buffers)** encoding, cutting wire sizes and parsing CPU by 5–10x for internal microservice meshes.\n\nWhen servers must push live updates, two persistent models shine. **WebSockets** (`ws://`/`wss://`) upgrade via HTTP `101 Switching Protocols` into a persistent **Full-Duplex** (simultaneous two-way) framed tunnel built for multiplayer games, live trading, and collaborative editors. **SSE (Server-Sent Events — `text/event-stream`)** simply keeps a standard HTTP response open for one-way server-to-client events, offering automatic browser reconnection and `Last-Event-ID` resume out of the box.\n\nEvery choice carries real architectural tradeoffs. Because REST addresses resources via `GET` URLs, CDNs and HTTP `Cache-Control` layers cache replies effortlessly—whereas `POST`-based GraphQL queries bypass HTTP caches. Inside GraphQL backends, resolving nested relations naively triggers **N+1 database queries** (one parent query plus N child queries), requiring **DataLoader** batching alongside strict query-depth limits to block DoS attacks.\n\nFor streaming LLM tokens, **SSE** has become the industry default over WebSockets: because it remains plain HTTP, it traverses load balancers, corporate proxies, and HTTP/2 multiplexing without sticky-session headaches.',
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
        tr: 'Tek bir ana veritabanı sunucusu bozulduğunda uygulamanın durmaması için kritik veriyi genellikle üç veya beş ayrı sunucuya kopyalarız. Ancak beş sunuculu bir kümede lider sunucu aniden çöktüğünde ya da aradaki ağ kablosu koptuğunda zor bir soru ortaya çıkar: geride kalan sunucular birbirine düşmeden "Yeni lider kim?" ve "En son hangi işlemler kesin olarak kaydedildi?" konusunda nasıl tek kararda buluşacak?\n\nEğer iki ayrı sunucu aynı anda "Ben yeni liderim!" diye ilan ederse (**Split-Brain**), kullanıcıların yarısı birine yarısı diğerine veri yazar ve veritabanı bir daha birleştirilemeyecek biçimde iki farklı gerçekliğe bölünür.\n\n**Raft** gibi **Dağıtık Uzlaşma (Consensus)** algoritmaları bu felaketi katı bir çoğunluk oyu (**Quorum**) kuralıyla önler: bir liderin seçilebilmesi veya tek bir kaydın kalıcı sayılabilmesi için kümedeki toplam sunucuların yarıdan fazlasının aynı anda onay vermesi şarttır.\n\nAğ bir gün 5 sunucuyu 3’e 2 böldüğünde bile yalnızca 3 sunuculuk taraf çoğunluğu toplayabilir; 2 sunuculuk azınlık tarafı tek başına karar alamayıp beklediği için küme her zaman tek bir resmi tarihçede birleşir.',
        en: 'To keep critical state safe when a single server crashes, clusters replicate data across three or five independent machines. Yet the moment the leader fails—or a network outage splits the room—the surviving servers face a dangerous coordination question: how do they elect one new leader and agree on which writes actually succeeded without two nodes claiming leadership at the same time (**Split-Brain**)?\n\nIf two isolated halves both appoint leaders, half your users write to one reality while the other half writes to a conflicting copy, corrupting the database beyond easy repair.\n\n**Distributed Consensus** algorithms such as **Raft** stop Split-Brain with strict majority rule (**Quorum**): no machine can become leader, and no update counts as committed, unless strictly more than half of the cluster votes yes.\n\nEven when a broken cable cuts a five-server cluster into three on one side and two on the other, only the majority side can gather three votes—keeping the isolated minority safely paused so the cluster preserves one unbroken source of truth.',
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
        tr: '**Raft** (ve ondan önceki **Paxos**), temelinde bir **Replicated State Machine (Çoğaltılmış Durum Makinesi)** uygular: her düğüm aynı sıralı komut günlüğünü (**Log**) aynı sırayla işlediği sürece başlangıçtan itibaren birebir aynı duruma ulaşır. `2f + 1` düğümlü bir küme `f` makine arızasına dayanır; çünkü kararlar `N/2 + 1` çoğunluk (**Quorum**) oyu gerektirir (3 düğüm 1 arızaya, 5 düğüm 2 arızaya dayanır—çift sayılı 4 düğüm 3’e göre ekstra hata toleransı sunmaz).\n\nRaft protokolü iki temel aşamada işler. İlk aşama **Lider Seçimi (Leader Election)** sürecidir: normalde lider tüm takipçilere (`Followers`) düzenli nabız sinyali (**`Heartbeat`**) yollar. Bir takipçi rastgele atanmış seçim zaman aşımı (150–300 ms — tüm düğümlerin aynı anda aday olup oyları bölmesini engelleyen rastgelelik) içinde sinyal almazsa aday (`Candidate`) olur, mantıksal dönem sayacını (**`Term`**) bir artırır ve yalnızca günlüğü en az kendisi kadar güncel olan adaylara oy veren diğer düğümlerden çoğunluk oyu alarak yeni Lider seçilir.\n\nİkinci aşama **Günlük Çoğaltma (Log Replication)** akışıdır: istemciden gelen her yazma komutu seçilmiş Lidere ulaşır. Lider komutu kendi günlüğüne ekler ve **`AppendEntries`** mesajıyla takipçilere dağıtır; ancak kümedeki çoğunluk kaydı kalıcı olarak diske (`fsync()`) yazıp onayladığında kayıt **Committed (Kesinleşmiş)** sayılır ve istemciye başarı yanıtı dönülür.\n\nHer yazmada ağ üzerinden çoğunluk onayı ve disk yazması beklemek ham yazma hızını sınırlar; ancak karşılığında sıfır veri kaybı ve kesin doğrusallık (**Linearizability**) sunar. Bu yüzden Kubernetes’in küme beyni **`etcd`**, `Consul` ve CockroachDB/TiKV gibi dağıtık SQL motorları tüm küresel veriyi tek bir Raft grubuna yığmak yerine anahtar aralıklarını yüzlerce bağımsız 3’lü veya 5’li Raft grubuna (**Multi-Raft**) bölerek hem yatay ölçeği hem uzlaşma güvenliğini birlikte elde eder.',
        en: '**Raft** (like its predecessor **Paxos**) implements a **Replicated State Machine**: as long as every server applies the exact same sequence of commands from an ordered log, every healthy replica reaches identical state. A cluster of `2f + 1` nodes survives up to `f` crashes because decisions require a majority **Quorum** of `N/2 + 1` nodes (3 nodes tolerate 1 failure, 5 tolerate 2—while even counts like 4 offer no extra resilience over 3).\n\nRaft separates coordination into two clear phases. During **Leader Election**, a healthy leader sends periodic **`Heartbeat`** signals to all **Followers**. If a follower misses heartbeats past a randomized election timeout (150–300 ms, breaking ties so candidates don’t split votes endlessly), it becomes a **Candidate**, increments its monotonic **`Term`** counter, and requests votes—winning leadership only if its log is at least as up-to-date as a majority of voters.\n\nDuring **Log Replication**, all client writes route through the single elected Leader. The Leader appends each mutation to its local log, broadcasts **`AppendEntries`** RPCs to followers, and marks the entry **Committed**—and acknowledges success to the client—only once a quorum confirms durable disk storage (`fsync()`).\n\nWaiting for a majority network round-trip plus disk sync per write trades raw write throughput for zero-data-loss **Linearizability**. Production platforms such as Kubernetes (`etcd`), Consul, and distributed SQL engines like CockroachDB and TiKV therefore avoid funneling all cluster traffic through one Raft group; instead, they shard key ranges across thousands of independent 3- or 5-node **Multi-Raft** groups.',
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
        tr: 'Önbellek verini dört ayrı sunucuya bölmek istediğinde ilk akla gelen basit yöntem anahtarı özetleyip sunucu sayısına göre mod (`% 4`) almaktır. İlk başta her şey kusursuz işler: her kullanıcı veya ürün anahtarı hep aynı sunucuya gider. Fakat trafik büyüyüp beşinci sunucuyu eklediğin ya da bir sunucu arızalanıp düştüğü anda bölen sayı değişir—böylece eski anahtarların neredeyse tamamı bir anda bambaşka sunuculara düşer ve veritabanını çökerten dev bir önbellek kaybı fırtınası patlar.\n\n**Consistent Hashing (Tutarlı Özetleme)**, bu yıkıcı yer değişimini önlemek için hem sunucuları hem de anahtarları düz bir liste yerine yuvarlak bir daire (halka) üzerine yerleştirir. Bir veriyi saklamak veya okumak istediğinde halka üzerinde kendi konumundan saat yönünde ilerleyip karşılaştığın ilk sunucuya gidersin.\n\nBu dairesel yerleşim sayesinde kümeye yeni bir sunucu eklendiğinde ya da bir sunucu çöktüğünde yalnızca onun hemen önündeki komşu dilimdeki az sayıda anahtar yer değiştirir; kümedeki geri kalan tüm veriler eski sunucularında kalmaya devam eder.\n\nDağıtık önbelleklerden dev NoSQL veritabanlarına, canlı sohbet sunucularından oyun odası yönlendirmelerine kadar esnekçe büyüyüp küçülen tüm sistemler bu sayede sarsıntısız ölçeklenir.',
        en: 'When splitting cached items across four servers, the natural first idea is hashing each key modulo the server count (`% 4`). At first it works cleanly: every key lands reliably on one assigned machine. Yet the moment traffic grows and you add a fifth server—or lose one to a crash—the divisor changes, instantly remapping almost every key in the cluster and triggering a cache-miss storm that slams your database.\n\n**Consistent Hashing** avoids this reshuffling disaster by arranging both servers and keys around a continuous circular ring instead of a modulo array. To store or look up any key, you place it on the circle and walk clockwise to the very first server you encounter.\n\nWith this ring geometry, adding or removing a single server disturbs only the single adjacent slice immediately preceding it—leaving roughly `1/N` of keys to migrate while every other key stays right where it was.\n\nDistributed caches, elastic NoSQL storage engines, and sticky stateful routers for chat rooms or multiplayer game lobbies rely on consistent hashing to scale smoothly without cascading cache misses.',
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
        tr: 'Consistent Hashing, `[0, 2^32 - 1]` (veya `2^64 - 1`) tamsayı aralığının sonunu başına bağlayarak sanal bir **Hash Ring (Özet Halkası)** kurar. Hem sunucular hem de veri anahtarları SHA-256 yerine yüksek hız için kriptografik-olmayan özet fonksiyonlarıyla (`MurmurHash` veya `xxHash`) bu halka üzerindeki bir açıya eşlenir. Bir anahtarı okuyacak veya yazacak istemci, anahtarın halkadaki konumundan saat yönünde ilerleyerek karşılaştığı ilk sunucuyu seçer; böylece `N` sunuculuk kümede yeni makine eklendiğinde yalnızca ortalama `1/N` oranında anahtar taşınır.\n\nAncak halkaya yalnızca 3 veya 5 fiziksel sunucu yerleştirmek ciddi bir denge sorunu doğurur: rastgele hash değerleri halka üzerinde eşit olmayan aralıklar bırakarak bir sunucunun trafiğin yarısından fazlasını almasına (**Skew / dengesiz yük**) neden olabilir. Ayrıca o sunucu çöktüğünde tüm yükü tek bir komşu sunucuya yığılıp onu da devirebilir.\n\nÜretim sistemleri bu sorunu **Sanal Düğümler (Virtual Nodes — `vnodes`)** ile çözer: her fiziksel sunucu tek bir nokta yerine halkaya `nodeA#1`..`nodeA#200` gibi 100–200 sanal etiketle serpiştirilir. Bu sayede anahtarlar tüm kümede istatistiksel olarak eşit dağılır, bir sunucu düştüğünde yükü tek bir komşuya değil tüm hayatta kalan sunuculara yayılır ve farklı donanım güçlerine sahip makinelere orantılı ağırlık verilebilir. İstemciler sıralı vnode dizisi üzerinde **Binary Search** yaparak `O(log V)` sürede hedefi bulur.\n\nDynamoDB, Apache Cassandra, Memcached istemcileri ve Discord Gateway durumlu yönlendirmesi sanal düğümlü halkalara dayanır. Alternatif olarak **Redis Cluster**, açık bir halka yerine sabit **16.384 hash slotu** tanımlar ve her düğüme belirli slot aralıkları atayarak benzer kontrollü veri taşımayı sağlar.',
        en: 'Consistent Hashing wraps the integer range `[0, 2^32 - 1]` (or `2^64 - 1`) end-to-end into a continuous **Hash Ring**. Both backend servers and data keys are mapped onto positions along the ring using fast non-cryptographic hash functions such as `MurmurHash` or `xxHash` (chosen for uniform distribution and speed rather than security). Walking clockwise from any key’s ring position to the first server assigns ownership cleanly—so adding or losing one host among `N` nodes moves only `~1/N` of keys.\n\nPlacing only 3–5 physical servers onto a ring, however, leaves uneven gaps where one machine can accidentally inherit 60% of the arc (**Skew**). Worse, if one node crashes, its entire traffic slice dumps onto a single clockwise neighbor, risking a domino-effect overload.\n\nProduction engines cure skew with **Virtual Nodes (`vnodes`)**: instead of one point, each physical server maps onto 100–200 scattered tokens (`nodeA#1`..`nodeA#200`) around the ring. Keys spread evenly across hosts, heterogeneous servers can receive vnode counts proportional to their RAM/CPU, and a single node failure distributes its load across *all* surviving peers—while clients resolve keys in `O(log V)` steps using **Binary Search** over the sorted token array.\n\nAmazon DynamoDB, Apache Cassandra, Memcached, and stateful routers like Discord Gateway rely on vnode rings. By contrast, **Redis Cluster** uses a fixed table of **16,384 hash slots** assigned dynamically across shards, achieving the same bounded rebalancing without managing ring tokens.',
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
        tr: 'Bir API’yi dünyaya açtığın gün iki gerçek tehlikeyle yüzleşirsin. İlk olarak, kötü niyetli bir veri kazıyıcı bot ya da hatalı yazılmış bir istemci döngüsü saniyede binlerce istek göndererek sunucunu ve veritabanını kilitleyebilir. İkinci olarak ise senin çağırdığın bir dış ödeme, SMS veya yapay zeka servisi yavaşlayıp çöktüğünde, onun yanıtını bekleyen kendi iş parçacıkların havuzu doldurup senin sağlam platformunu da beraberinde aşağı çekebilir.\n\n**Hız Sınırlama (Rate Limiting)** kapıdaki soğukkanlı görevli gibidir: her kullanıcıya veya IP adresine belirli bir zaman penceresinde adil bir istek kotası tanır, sınırı aşan yoğunluğu veritabanına ulaşmadan kapıda nazikçe geri çevirir. **Devre Kesici (Circuit Breaker)** ise evdeki elektrik sigortası gibi çalışır: bağlı olduğun bir dış servis arka arkaya hata veriyor veya zaman aşımına düşüyorsa sigortayı attırır ve boşuna saniyelerce beklemek yerine anında güvenli bir hata ya da yedek yanıt döner.\n\nBu koruma mekanizmaları olmasaydı tek bir agresif bot tüm müşterilerin hizmetini durdurur, bir ödeme sağlayıcısındaki ufak aksama ise zincirleme etkiyle ana uygulamanın tamamını felç ederdi (**Cascading Failure**).\n\nÖlçekli API geçitlerinden mikroservis ağlarına kadar tüm modern bulut mimarileri tekil arızaları yerelleştirmek için bu iki dayanıklılık desenini standart olarak uygular.',
        en: 'The day an API goes public, two reliability threats immediately surface. First, a scraper bot or buggy client retry loop can hammer your endpoints with thousands of requests per second and overwhelm your database. Second, when an external payment, SMS, or AI provider hangs, your own worker threads waiting on doomed timeouts pile up until your entire platform collapses (**Cascading Failure**).\n\n**Rate Limiting** works like a steady bouncer at the entrance: it assigns each user or API key a fair traffic quota and turns away excess bursts cleanly right at the gate before they ever touch your database. A **Circuit Breaker** acts like a home fuse box: when a downstream dependency keeps failing or timing out, it trips open and fails fast instead of letting workers burn out waiting on broken sockets.\n\nWithout these guardrails, a single misbehaving script can starve every legitimate customer, and one sluggish third-party vendor can drag down completely unrelated parts of your application.\n\nFrom public API gateways to internal microservice meshes, production backends pair rate limiting with circuit breakers to isolate faults and stay responsive under stress.',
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
        tr: 'Hız sınırlama tasarımında trafik karakterine göre dört ana algoritma seçilir: **Token Bucket**, bir kovaya sabit hızda jeton ekler ve kovanın üst kapasitesi kadar kontrollü ani sıçramaya izin verir (API’lerde en yaygın modeldir). **Leaky Bucket**, gelen dalgalı istekleri sabit hızlı bir çıkış borusundan akıtarak trafiği düzleştirir. **Fixed Window**, sabit dakikalık sayaç tutar ancak dakika geçiş sınırında (ör. 10:00:59 ve 10:01:01’de) iki kat trafik sızmasına açıktır; **Sliding Window** ise kayan zaman penceresinde Redis `ZSET` veya ağırlıklı sayaçlarla bu sınır sıçramasını ortadan kaldırır.\n\n**Circuit Breaker** ise üç durumlu bir **Sonlu Durum Makinesi (FSM — Finite State Machine)** olarak çalışır. Normal **`CLOSED`** durumunda istekler geçerken son çağrıların hata oranı izlenir; yalnızca sunucu hataları (`5xx`) ve zaman aşımları belirli bir eşiği (örneğin son 20 istekte >%50 hata) aştığında devre **`OPEN`** durumuna geçer—kullanıcı hatası olan `400 Bad Request` yanıtları sigortayı attırmamalıdır. `OPEN` durumunda istekler dış servise hiç gitmeden anında hata döner ve alt servisin nefes almasını sağlar; soğuma süresi bitince **`HALF-OPEN`** durumuna geçilip birkaç deneme isteği yollanır, başarılı olursa devre `CLOSED`, değilse tekrar `OPEN` olur.\n\nDağıtık bir sunucu filosunda hız sınırı sayaçlarını her sunucunun kendi yerel RAM’inde tutmak limiti sunucu sayısı (`N`) kadar büyütür ve eşitliği bozar. Bu yüzden üretim kümeleri sayaçları merkezi bir **Redis** katmanında tutar ve "mevcut sayıyı oku -> limiti kontrol et -> düş" adımlarını yarış koşulu olmadan tek atomik işlemde yürütmek için Redis içinde **Lua Script** çalıştırır.\n\nSon olarak limit aşımında yalnızca `429 Too Many Requests` veya `503 Service Unavailable` döndürmek yetmez; iyi huylu istemcilerin ne zaman tekrar deneyebileceğini bilmesi için **`Retry-After`** ve **`X-RateLimit-Remaining`** başlıkları mutlaka eklenmelidir.',
        en: 'API gateways choose among four core rate-limiting algorithms depending on traffic shape. **Token Bucket** refills a virtual bucket at a steady rate up to a burst cap, permitting short legitimate spikes while bounding sustained throughput. **Leaky Bucket** drains requests at a constant rate to smooth bursts. **Fixed Window** counts per calendar minute yet allows 2x bursts right across minute boundaries (`10:00:59` and `10:01:01`), whereas **Sliding Window** eliminates boundary spikes using rolling timestamps (`Redis ZSET`) or weighted counters.\n\nA **Circuit Breaker** operates as a three-state **Finite State Machine (FSM)**. In the healthy **`CLOSED`** state, calls flow normally while sliding metrics track failure rates; crossing a threshold (such as >50% errors over 20 calls) trips the breaker **`OPEN`**—importantly counting only `5xx` outages and timeouts, never client validation errors like `400 Bad Request`. While `OPEN`, calls fail instantaneously without touching the struggling dependency, giving it breathing room; once a cooldown timer expires, **`HALF-OPEN`** permits a handful of probe requests, resetting to `CLOSED` if healthy or tripping back `OPEN` if errors persist.\n\nIn a load-balanced fleet of `N` API servers, keeping rate-limit counters in local process RAM silently multiplies every user’s quota by `N`. Production edges centralize quotas inside **Redis**, executing atomic **Lua scripts** so reading, checking, and decrementing tokens run indivisibly without race conditions.\n\nWhenever rejecting traffic with `429 Too Many Requests` or `503 Service Unavailable`, well-behaved APIs include standard **`Retry-After`** and **`X-RateLimit-Remaining`** headers so polite SDKs back off cleanly instead of hammering the gate.',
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

import type { ConceptNode } from '../../../types/atlas';

export const OS_AND_NET_EXPANSION: ConceptNode[] = [
  {
    id: 'journaling-cow-filesystems',
    parentId: 'filesystems-inodes',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'Journaling vs Copy-on-Write Dosya Sistemleri (`ext4` vs `ZFS` / `Btrfs`)',
      en: 'Journaling vs Copy-on-Write Filesystems (`ext4` vs `ZFS` / `Btrfs`)',
    },
    shortSummary: {
      tr: 'Güç kesintisinde dosya bütünlüğünü korumak: yerinde güncelleme günlüğü (`ext4`) vs hiç üzerine yazmayan ağaç (`ZFS`/`Btrfs`).',
      en: 'Protecting disk integrity across sudden crashes: write-ahead metadata journals (`ext4`) vs never-overwrite trees (`ZFS`/`Btrfs`).',
    },
    tags: ['filesystem', 'ext4', 'zfs', 'btrfs', 'cow', 'journaling', 'storage'],
    intuition: {
      explanation: {
        tr: 'Bir dosyayı diske kaydetmek sanıldığı gibi tek adımlı bir işlem değildir; dosya içeriğinin veri bloklarına yazılması, dosya boyutunun güncellenmesi, boş alan haritasının işaretlenmesi ve klasör dizininin değiştirilmesi gerekir. Tam bu adımların ortasında sunucunun fişi çekilirse disk yarım kalmış, birbiriyle çelişen kayıtlarla baş başa kalır ve dosya sistemi bozulur.\n\n**Journaling (Günlükleme)** yaklaşımı bu sorunu bir ön kayıt defteriyle çözer: dosya sistemi diskteki asıl blokların üzerine yazmadan önce "birazdan şu değişikliği yapacağım" notunu küçük bir günlük alanına yazar ve elektrik kesilip sistem açıldığında yalnızca bu yarım kalmış notu yeniden oynatır. Bu yöntem hızlıdır ve disk alanını verimli kullanır, ancak verinin kendisi eski blokların üzerine yazıldığı için sessiz disk bozulmalarını yakalamak zordur.\n\n**Copy-on-Write (`CoW` — Yazarken Kopyala)** felsefesi ise çok daha köklü bir yol seçer: mevcut verinin üzerine asla doğrudan yazmaz. Değişiklik yapılacağı zaman yeni veri tamamen boş bir disk alanına yazılır ve tüm veri güvenle diske indikten sonra en tepedeki kök işaretçi tek bir atomik hamlede yeni ağaca çevrilir.\n\nBu sayede elektrik hangi milisaniyede kesilirse kesilsin diskteki eski sürüm sapasağlam durur; ayrıca anlık yedek (`snapshot`) almak, veri sıkıştırmak ve sessiz bozulmaları otomatik düzeltmek olağanüstü kolaylaşır.',
        en: 'Saving a file to disk is never a single atomic step: the filesystem must write data blocks, update the file’s metadata record, mark free-space bitmaps, and link the directory entry. If power fails halfway through those updates, the disk is left in an inconsistent, half-written state that can corrupt files or lock out the entire volume.\n\n**Journaling** filesystems protect against mid-write crashes by keeping a small sequential logbook on disk. Before overwriting live blocks in place, the system records its planned metadata changes inside the journal; after an unexpected reboot, it simply replays or discards the unfinished log entry instead of scanning millions of files.\n\n**Copy-on-Write (`CoW`)** filesystems take a fundamentally different oath: never overwrite existing live data blocks in place. Instead, every modification writes fresh blocks to free space on disk, builds updated parent pointers upward, and flips a single root pointer only after everything below is safely stored.\n\nBecause the old state remains untouched until that final atomic flip, sudden power loss cannot leave torn metadata—while instant zero-copy snapshots, transparent compression, and end-to-end silent corruption checks become natural side effects in modern storage servers.',
      },
      analogy: {
        title: { tr: 'Silgiyle Düzeltmek vs Yeni Sayfaya Temize Çekmek', en: 'Erasing in Place vs Publishing a New Edition' },
        story: {
          tr: 'Journaling, muhasebe defterini silmeden önce kenara not alıp sonra asıl satırı düzeltmektir; elektrik giderse nota bakıp satırı kurtarırsın. CoW ise eski sayfaya hiç dokunmadan yeni sayfayı temize çekip yalnızca ayıracı yeni sayfaya takmaktır!',
          en: 'Journaling jots a margin note before erasing and editing a ledger line in place. CoW leaves the old page untouched, prints a fresh page, and moves the bookmark only when the ink is dry.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Linux’un varsayılan dosya sistemi **`ext4`**, varsayılan `data=ordered` kipinde **Metadata Journaling** uygular: önce gerçek veri blokları diske gönderilir, ardından `inode` (dosya sahipliği ve blok adreslerini tutan yapı) ile ayırma bitmap değişiklikleri `JBD2` (Journaling Block Device) döngüsel günlüğüne yazılır, günlük diske `fsync` ile kalıcılaştıktan sonra asıl yerindeki bloklar güncellenir. Çok nadir kullanılan `data=journal` kipinde kullanıcı verisinin kendisi de iki kez yazılır (**Write Amplification**); `data=writeback` ise veri sırasını gevşettiği için çökme sonrası yeni açılan dosyaların içinde eski blok artıkları görünmesine yol açabilir. Journaling, dosya sistemi tutarlılığını sağlar fakat disk kontrolcüsünün veya SSD hücrelerinin sessizce bit çevirdiği **Silent Data Corruption (Bit Rot)** durumunu fark edemez.\n\n**`ZFS`** ve **`Btrfs`** gibi **Copy-on-Write** motorları ise tüm dosya sistemini kökünde tek bir `Uberblock` ya da `Superblock` duran kendi kendini doğrulayan bir **Merkle Tree** (her üst düğümün alt blokların kriptografik özetini taşıdığı ağaç) olarak düzenler. Bir 4 KB’lık blok değiştirildiğinde o blok yeni bir fiziksel adrese yazılır, üstündeki dolaylı bloklar ve kök düğüm kopyalanarak güncellenir ve son adımda yeni kök işaretçisi **Transaction Group (`TXG`)** kapandığında atomik olarak devreye alınır. Bu tasarımın bedeli **Fragmentation (Parçalanma)** ve yüksek rastgele yazma yükü altında artan ağaç güncelleme maliyetidir; özellikle ZFS veritabanı dosyalarında rastgele küçük güncellemeler zamanla ardışık okuma hızını düşürür ve bellek içi **ARC (Adaptive Replacement Cache)** için ciddi RAM talep eder.\n\nGüvenilirlik farkı okuma yolunda belirginleşir: ZFS ve Btrfs her veri bloğunun **Checksum** (örneğin `SHA-256` veya `BLAKE3` / `xxHash`) değerini veri bloğunun içinde değil, bir üstteki ebeveyn işaretçi bloğunda saklar. Böylece bozuk veya yanlış sektöre yönlendirilmiş bir yazma (**Misdirected Write**) okunduğunda doğrulama anında başarısız olur ve RAID/Mirror kopyasından sessizce onarılır (**Self-Healing**).\n\nÜstelik önceki ağaca ait bloklar hemen silinmediği için yalnızca kök işaretçisinin bir kopyasını saklamak milisaniyede sıfır-kopyalı **Snapshot** üretir; ancak disk doluluğu %85’in üzerine çıktığında CoW motorları boş ardışık alan bulmakta zorlanıp ciddi yazma yavaşlaması yaşar.',
        en: 'Linux’s default **`ext4`** filesystem runs in `data=ordered` **Metadata Journaling** mode by default: file payload blocks are flushed to disk first, then `inode` (metadata records holding permissions and block pointers) and allocation bitmap updates are committed to the circular `JBD2` (Journaling Block Device) journal before updating live in-place structures. Enabling full `data=journal` logs user payloads twice (doubling write amplification), while `data=writeback` relaxes ordering and risks exposing stale disk blocks inside recently extended files after a crash. Critically, classic journaling guarantees structural consistency, not payload integrity against **Silent Data Corruption (Bit Rot)** caused by flaky cables or aging NAND flash.\n\nBy contrast, **Copy-on-Write (`CoW`)** engines like **`ZFS`** and **`Btrfs`** model the entire volume as a self-authenticating **Merkle Tree** rooted at an `Uberblock` or `Superblock` (where every parent pointer embeds a checksum of its children). Mutating one 4 KB block allocates a brand-new disk block, cascades copied pointer blocks upward along the tree, and atomically flips the active root only once the **Transaction Group (`TXG`)** is safely flushed via disk write barriers. The engineering tax for never overwriting in place is **Fragmentation** under random-write workloads like relational databases—breaking sequential read locality—and heavier RAM demand for caches such as ZFS’s **ARC (Adaptive Replacement Cache)**.\n\nCoW shines brightest on integrity and snapshots: storing each block’s **Checksum** (`xxHash`, `BLAKE3`, or `SHA-256`) inside its *parent* pointer rather than beside the data detects both bit flips and **Misdirected Writes** (disk firmware writing to the wrong sector), automatically healing bad blocks from mirrored drives (**Self-Healing**). Freezing a pointer to an earlier root creates instant, zero-copy **Snapshots** in milliseconds.\n\nHowever, CoW filesystems degrade sharply once pool utilization climbs past 80–85%, because locating contiguous free extents without overwriting live snapshots forces expensive free-space fragmentation.',
      },
      complexityOrMetrics: {
        tr: 'Journaling kurtarma süresi `O(günlük boyutu)` (~milisaniye/saniye); CoW snapshot oluşturma `O(1)` (yalnızca kök işaretçisi kopyalanır); CoW disk doluluğu >%85 olduğunda yazma gecikmesi belirgin biçimde artar.',
        en: 'Journal crash replay scales with `O(journal size)` (milliseconds to seconds); CoW snapshot creation is `O(1)` (root pointer clone); CoW write latency degrades sharply above 85% pool capacity.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek performanslı veritabanı disklerinde, VM görüntülerinde ve öngörülebilir rastgele yazma hızında `ext4` (veya `XFS`); uzun ömürlü veri arşivlerinde, NAS sunucularında ve anlık snapshot + Bit Rot koruması gereken yerlerde `ZFS` / `Btrfs` kullan.',
          en: 'Choose **`ext4`** (or `XFS`) for predictable random-write latency on database volumes and boot disks; choose **`ZFS`** or **`Btrfs`** for NAS storage, container registries, and datasets needing snapshots and silent corruption detection.',
        },
        avoidWhen: {
          tr: 'CoW dosya sistemleri üzerinde yüksek yazmalı veritabanı dosyalarını (PostgreSQL/SQLite) `nodatacow` veya uygun `recordsize` ayarı olmadan çalıştırma ve ZFS havuzlarını %85’in üzerinde doldurma.',
          en: 'Avoid running write-heavy databases on CoW volumes without tuning `recordsize` or disabling CoW for VM images/DB files, and never let CoW pools stay above 85% capacity.',
        },
      },
      tradeoffs: {
        tr: 'Journaling yüksek rastgele yazma hızı ve düşük bellek tüketimi sunar; CoW ise kriptografik bütünlük ve O(1) snapshot karşılığında daha fazla RAM, parçalanma ve yazma büyütmesi (Write Amplification) bedeli öder.',
        en: 'Journaling delivers low overhead and predictable random writes, whereas CoW trades extra RAM, fragmentation, and write amplification for self-healing checksums and instant snapshots.',
      },
      pitfall: {
        tr: 'Bir CoW dosya sisteminde (`Btrfs`/`ZFS`) sürekli üzerine yazılan büyük bir VM disk imajı veya veritabanı dosyasını sık sık alınan snapshot’larla birleştirip `recordsize` ayarsız bırakmak, haftalar içinde disk I/O’yu 5–10 kat yavaşlatabilir.',
        en: 'Combining frequent CoW snapshots with unaligned random-write database or VM image files causes severe block fragmentation and write amplification over time.',
      },
    },
    examples: [
      {
        name: 'ZFS (OpenZFS)',
        category: 'CoW Storage & Volume Manager',
        usage: {
          tr: 'Dosya sistemi ve RAID yönetimini birleştirir; uçtan uca Merkle ağacı sağlama toplamlarıyla sessiz disk bozulmalarını otomatik onarır.',
          en: 'Combines filesystem and software RAID with end-to-end parent checksums and instant snapshots.',
        },
        alternatives: [
          { name: 'Btrfs', note: { tr: 'Linux çekirdeğine doğrudan gömülü GPL lisanslı CoW dosya sistemi; subvolume ve snapshot sunar.', en: 'Mainline Linux GPL CoW filesystem offering subvolumes and flexible raid profiles.' } },
          { name: 'ext4 / XFS', note: { tr: 'Klasik journaling dosya sistemleri; düşük bellek ayak izi ve kararlı veritabanı performansı için standart.', en: 'Battle-tested journaling filesystems favored for low overhead and database IOPS.' } },
        ],
      },
      {
        name: 'Linux `ext4` (`JBD2`)',
        category: 'Journaling Filesystem',
        usage: {
          tr: 'Çoğu bulut sanal makinesinin kök diskinde `data=ordered` günlüğüyle hızlı çökme kurtarması sağlar.',
          en: 'Powers most Linux cloud root volumes using ordered metadata journaling via `JBD2`.',
        },
      },
    ],
    prerequisites: ['filesystems-inodes'],
    crossLinks: [
      {
        targetId: 'wal-recovery',
        relation: { tr: 'Veritabanındaki WAL günlüğü ile dosya sistemindeki Journaling aynı Write-Ahead ilkesini paylaşır', en: 'Database WAL and filesystem journaling apply the exact same write-ahead durability principle' },
      },
      {
        targetId: 'hugepages-cow-mmap',
        relation: { tr: 'RAM’deki Copy-on-Write ile diskteki CoW yalnızca değişen blokları kopyalama fikrini paylaşır', en: 'Both virtual-memory CoW and CoW filesystems defer copying until mutation occurs' },
      },
    ],
    keyTakeaways: [
      { tr: '`ext4` metadata günlüğüyle yapıyı korur ama sessiz veri bozulmasını (Bit Rot) algılamaz.', en: '`ext4` protects structure via metadata journaling but cannot detect silent Bit Rot.' },
      { tr: 'CoW (`ZFS`/`Btrfs`) veriyi asla yerinde ezmez; Merkle Tree checksum’ı ve O(1) snapshot verir.', en: 'CoW (`ZFS`/`Btrfs`) never overwrites live blocks, enabling parent checksums and O(1) snapshots.' },
      { tr: 'CoW havuzları %85 doluluğun altında tutulmalı ve DB iş yüklerinde blok boyutu ayarlanmalıdır.', en: 'Keep CoW pools under 85% capacity and tune block sizes for random-write databases.' },
    ],
    codeSnippet: {
      language: 'bash',
      title: { tr: 'ZFS Snapshot & ext4 Mount Kontrolü', en: 'ZFS Snapshot & ext4 Journal Mode Check' },
      code: `# ZFS: zero-copy instant snapshot and self-healing scrub\nzfs snapshot tank/data@pre-migration\nzpool scrub tank\n\n# Inspect active ext4 journaling mode (usually data=ordered)\nfindmnt -no OPTIONS /`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Journaling (`ext4` / `XFS`)', en: 'Journaling (`ext4` / `XFS`)' },
      rightTitle: { tr: 'Copy-on-Write (`ZFS` / `Btrfs`)', en: 'Copy-on-Write (`ZFS` / `Btrfs`)' },
      rows: [
        {
          aspect: { tr: 'Yazma Stratejisi', en: 'Write Strategy' },
          left: { tr: 'Önce günlüğe not, sonra yerinde güncelleme', en: 'Log intent first, overwrite live blocks in place' },
          right: { tr: 'Yeni bloğa yaz, kök işaretçiyi atomik çevir', en: 'Allocate new blocks, flip root pointer atomically' },
        },
        {
          aspect: { tr: 'Bit Rot Koruması', en: 'Silent Corruption Check' },
          left: { tr: 'Yalnızca metadata sağlama toplamı (veri yok)', en: 'Metadata checksums only (no payload check)' },
          right: { tr: 'Her blok için ebeveyn Merkle Checksum + onarım', en: 'Per-block parent Merkle checksum + self-healing' },
        },
        {
          aspect: { tr: 'Snapshot & Parçalanma', en: 'Snapshots & Fragmentation' },
          left: { tr: 'Harici LVM gerekir; düşük parçalanma', en: 'Needs external LVM; low fragmentation' },
          right: { tr: 'Yerleşik O(1) snapshot; rastgele yazmada parçalanır', en: 'Built-in O(1) snapshots; fragments on random writes' },
        },
      ],
    },
  },
  {
    id: 'epoll-kqueue-reactor',
    parentId: 'event-loop-async',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'Çekirdek I/O Çoklama (`epoll` / `kqueue`) & C10K Reactor Modeli',
      en: 'Kernel I/O Multiplexing (`epoll` / `kqueue`) & C10K Reactor Pattern',
    },
    shortSummary: {
      tr: 'Tek bir iş parçacığının `select()` darboğazını aşarak on binlerce soketi O(1) maliyetle dinlemesini sağlayan çekirdek mekanizması.',
      en: 'How Linux `epoll` and BSD/macOS `kqueue` break the `select()` bottleneck to handle tens of thousands of sockets in O(1).',
    },
    tags: ['epoll', 'kqueue', 'c10k', 'reactor', 'io_uring', 'non-blocking', 'nginx'],
    intuition: {
      explanation: {
        tr: '2000’li yılların başında donanım artık saniyede on binlerce ağ bağlantısını kaldırabilecek güce ulaşmıştı, ancak web sunucuları yalnızca birkaç bin eşzamanlı kullanıcıda tıkanıyordu (**C10K Problemi**). Her kullanıcı için ayrı bir işletim sistemi iş parçacığı açmak gigabaytlarca bellek tüketiyor ve çekirdeğin iş parçacıkları arasında mekik dokumasına yol açıyordu.\n\nAlternatif olarak tüm soketleri tek bir listede tutup işletim sistemine "bunlardan hangisinde yeni veri var?" diye sormak (`select` / `poll`) ise bambaşka bir duvara çarpıyordu: 20.000 bağlantı açıkken yalnızca 3 tanesinde paket gelmiş olsa bile, uygulama her döngüde 20.000 soketin tamamını çekirdeğe kopyalayıp tek tek taratmak zorundaydı.\n\n**`epoll`** (Linux) ve **`kqueue`** (macOS/FreeBSD) bu soruyu tersine çevirdi: soket listesini çekirdeğe bir kez kaydedip orada tutuyorsun, ardından ağ kartından paket geldiğinde çekirdek hazır olan soketi özel bir "hazır listesine" kendisi düşürüyor.\n\nBöylece Node.js, Nginx, Redis ve Rust Tokio gibi sistemler tek bir olay döngüsünde on binlerce bağlantıyı yalnızca gerçekten veri gelen soketlere dokunarak yönetebiliyor.',
        en: 'By the early 2000s, server hardware could easily push gigabits of traffic, yet web servers collapsed around ten thousand simultaneous connections—a bottleneck famously dubbed the **C10K Problem**. Spawning one OS thread per client burned gigabytes of stack memory and drowned CPUs in context-switching overhead.\n\nThe older workaround—keeping all sockets in one thread and calling `select()` or `poll()`—hit a different scaling wall: even if only 3 out of 20,000 idle connections received data, the application had to copy all 20,000 socket descriptors into the kernel and scan every single one on every loop tick.\n\n**`epoll`** on Linux and **`kqueue`** on BSD/macOS invert that model completely. You register sockets inside the kernel once, and whenever a network packet arrives, the kernel itself pushes that specific socket onto a compact ready list.\n\nThat single shift enables Nginx, Redis, Node.js (`libuv`), and Rust’s `tokio` to juggle hundreds of thousands of open connections per thread while touching *only* the sockets that actually have work.',
      },
      analogy: {
        title: { tr: 'Sınıfta Tek Tek Yoklama Almak vs El Kaldıranlara Bakmak', en: 'Calling Roll Every Second vs Watching Raised Hands' },
        story: {
          tr: '`select()` 10.000 kişilik salonda her saniye "Ayşe hazır mısın? Mehmet hazır mısın?" diye tek tek yoklama almaktır. `epoll` ise salona bir kapı zili panosu kurmaktır—sadece gerçekten siparişi hazır olan masa ışığını yakar ve garson yalnızca yanan 3 masaya gider!',
          en: '`select()` walks past 10,000 tables every second asking every guest if they need anything. `epoll` installs a call button at each table—the waiter only checks the 3 lights currently glowing.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Klasik `select()` hem maksimum dosya tanımlayıcısı sayısını (`FD_SETSIZE = 1024`) sabit bir bitmask ile kısıtlar hem de her çağrıda `O(N)` bellek kopyalaması ve çekirdek taraması yapar. **`epoll`** ise `epoll_create1()` ile çekirdek içinde iki veri yapısı oluşturur: izlenen tüm dosya tanımlayıcılarını (`fd`) dengeli biçimde tutan bir **Red-Black Tree (Kırmızı-Siyah Ağaç)** ve veri geldiğinde ağ alt sisteminin geri çağırma (**Callback**) ile ekleme yaptığı çift yönlü bağlı bir **Ready List (`rdllist`)**. Yeni bir soket `epoll_ctl(ADD)` ile `O(log N)` sürede ağaca eklenir; ardından olay döngüsü `epoll_wait()` çağırdığında çekirdek yalnızca `rdllist` içindeki hazır `k` olayı döndürür—böylece bekleme maliyeti toplam bağlantı sayısından (`N`) bağımsız olarak **`O(k)`** olur.\n\n**Reactor Pattern** kullanan sunucularda kritik bir tasarım ayrımı **Level-Triggered (LT — Seviye Tetiklemeli)** ile **Edge-Triggered (ET — Kenar Tetiklemeli)** kipleridir. Varsayılan LT kipinde soketin okuma tamponunda hâlâ okunmamış bayt kaldığı sürece `epoll_wait()` o soketi bildirmeye devam eder. Yüksek performanslı `EPOLLET` kipinde ise çekirdek yalnızca soket tamponuna *yeni* veri girişi olduğunda tek bir bildirim fırlatır; bu yüzden geliştirici mutlaka **Non-Blocking (`O_NONBLOCK`)** soket kullanmalı ve `read()` çağrısı `EAGAIN` / `EWOULDBLOCK` dönene kadar döngüyle tüm tamponu boşaltmalıdır—aksi halde kalan veriler bir daha bildirilmeyip bağlantı sonsuza kadar asılı kalır.\n\nÇok çekirdekli sunucularda tek bir dinleyici soketi (`listen_fd`) birden çok işçi süreç `epoll`’una eklendiğinde tek bağlantı gelince tüm işçilerin uyanıp yarışması (**Thundering Herd**) yaşanabilir; modern Linux bunu `EPOLLEXCLUSIVE` bayrağıyla ya da her işçiye ayrı kuyruk açan `SO_REUSEPORT` ile çözer. Öte yandan `epoll` hâlâ her `read`/`write` için ayrı sistem çağrısı gerektirir; disk I/O’da `epoll` çoğunlukla her zaman "hazır" döndüğünden dosya işlemleri ayrı işçi havuzuna ya da gönderim ve tamamlama işlemlerini kullanıcı/çekirdek paylaşımlı iki halka tamponda (**Submission & Completion Ring**) sıfır sistem çağrısıyla birleştiren **`io_uring`** (Proactor modeli) altyapısına devredilir.',
        en: 'Legacy `select()` caps descriptors at `FD_SETSIZE` (typically 1024) and forces `O(N)` user-to-kernel bitmask copies plus linear scanning on every call. Linux **`epoll`** replaces that with two kernel-resident structures created by `epoll_create1()`: a **Red-Black Tree** storing all registered file descriptors (`O(log N)` insertion/removal via `epoll_ctl`) and a doubly linked **Ready List (`rdllist`)**. Whenever the network stack delivers packets to a socket, a kernel callback appends that socket straight to `rdllist`; calling `epoll_wait()` then harvests *only* the `k` ready events in **`O(k)`** time—completely decoupled from total open connections `N`.\n\nWithin the **Reactor Pattern**, engineers choose between **Level-Triggered (LT)** and **Edge-Triggered (`EPOLLET`)** notifications. LT keeps firing `epoll_wait()` as long as unread bytes remain in the kernel receive buffer, making partial reads forgiving. `EPOLLET` fires *once* only when new data arrives or buffer state transitions; it eliminates redundant readiness wakeups in proxies like Nginx, but strictly requires **`O_NONBLOCK` sockets** drained in a `while` loop until `read()` returns `EAGAIN`/`EWOULDBLOCK`—missing one byte stalls that connection indefinitely.\n\nScaling across cores introduces the **Thundering Herd** problem when multiple worker processes watch one shared listening socket; Linux mitigates this using `EPOLLEXCLUSIVE` or kernel-hashed `SO_REUSEPORT` queues. Note also that regular disk files report perpetually ready under `epoll`, pushing async disk workloads either onto thread pools (`libuv`) or onto **`io_uring`**—which shares **Submission (`SQ`) and Completion (`CQ`) ring buffers** between User Space and Kernel Space to batch both network and disk I/O asynchronously (the **Proactor** model) with near-zero syscall overhead.',
      },
      complexityOrMetrics: {
        tr: '`select`/`poll`: her çağrıda `O(N)` tarama; `epoll_ctl`: `O(log N)` ağaç kaydı; `epoll_wait`: hazır olay sayısıyla orantılı `O(k)` (boşta bağlantılar 0 maliyet).',
        en: '`select`/`poll`: `O(N)` scan per iteration; `epoll_ctl`: `O(log N)` RB-tree update; `epoll_wait`: `O(k)` in ready events regardless of `N` idle connections.',
      },
      whenToUse: {
        useWhen: {
          tr: 'On binlerce uzun ömürlü, çoğu anda boşta bekleyen (WebSocket, HTTP Keep-Alive, Redis/Nginx) bağlantıyı az sayıda iş parçacığıyla yöneten ağ sunucularında `epoll`/`kqueue` Reactor modelini (veya bunları saran `libuv`/`Tokio`/`Netty` runtime’larını) kullan.',
          en: 'Use `epoll`/`kqueue` Reactor loops (via `libuv`, `Tokio`, `Netty`, or Nginx) for high-concurrency network servers managing tens of thousands of long-lived connections like WebSockets, API gateways, and caches.',
        },
        avoidWhen: {
          tr: 'Normal yerel disk dosyalarını `epoll` ile asenkron sanarak dinleme; Linux’ta düzenli dosyalar `epoll`’da her zaman hazır görünür ve CPU’yu bloklar—dosya I/O için `io_uring` veya iş parçacığı havuzu kullan.',
          en: 'Do not feed regular disk file descriptors into `epoll` expecting non-blocking disk I/O—regular files always report ready and block the event-loop thread; use `io_uring` or a worker pool instead.',
        },
      },
      tradeoffs: {
        tr: 'Reactor döngüsü iş parçacığı başına olağanüstü bellek ve bağlam değiştirme tasarrufu sağlar; fakat tek bir CPU yoğun hesaplama (ör. büyük JSON parse veya senkron kripto) tüm aynı döngüdeki binlerce bağlantının gecikmesini dondurur.',
        en: 'Reactor loops slash per-connection RAM and context-switch overhead, yet any single CPU-bound or blocking call on the loop thread stalls latency for every connection sharing that loop.',
      },
      pitfall: {
        tr: '`EPOLLET` (Edge-Triggered) kipte soketten yalnızca tek bir `read(buf, 4096)` çağırıp çıkmak! Eğer çekirdek tamponunda 6000 bayt varsa kalan 1904 bayt yeni paket gelene kadar asla bildirilmez ve istemci zaman aşımına düşer.',
        en: 'Reading only once per wakeup in `EPOLLET` mode leaves trailing bytes stranded in the kernel buffer until the peer sends another packet, silently hanging requests.',
      },
    },
    examples: [
      {
        name: 'Nginx & Redis Event Loop',
        category: 'Web & In-Memory Infra',
        usage: {
          tr: 'Linux’ta `epoll`, macOS/BSD’de `kqueue` kullanarak tek veya az sayıda worker ile yüz binlerce bağlantıyı bloklamadan servis eder.',
          en: 'Abstracts `epoll` and `kqueue` behind a single event loop to serve 100k+ concurrent connections with minimal RAM.',
        },
        alternatives: [
          { name: 'io_uring (Linux 5.1+)', note: { tr: 'Sadece hazır olduğunu bildirmek yerine I/O işlemini paylaşılan bellek halkalarıyla doğrudan tamamlayan Proactor mimarisi.', en: 'Ring-buffer Proactor interface completing both network and disk I/O with minimal syscalls.' } },
          { name: 'libuv / Rust Mio-Tokio', note: { tr: 'Platformlar arası (`epoll` + `kqueue` + Windows `IOCP`) soyutlama sunan olay döngüsü kütüphaneleri.', en: 'Cross-platform event loop abstractions unifying `epoll`, `kqueue`, and Windows `IOCP`.' } },
        ],
      },
      {
        name: 'Windows IOCP (I/O Completion Ports)',
        category: 'OS Proactor Pattern',
        usage: {
          tr: 'Hazırlık bildirmek yerine OS tarafından tamamlanmış I/O sonuçlarını kuyruğa bırakarak Proactor modelini uygular.',
          en: 'Completes async socket and file operations into a completion port rather than polling readiness.',
        },
      },
    ],
    prerequisites: ['event-loop-async', 'interrupts-io'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: '`epoll_wait` tek bir sistem çağrısıyla yüzlerce hazır soket olayını toplayarak syscall sayısını düşürür', en: '`epoll_wait` batches hundreds of ready socket notifications into a single syscall' },
      },
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Nginx ve Envoy gibi ters vekiller C10K ölçeğinde yük dengelemeyi `epoll` olay döngüsü üstüne kurar', en: 'Reverse proxies like Nginx and Envoy build C10K load balancing on top of `epoll` reactors' },
      },
    ],
    keyTakeaways: [
      { tr: '`epoll` tüm soketleri Red-Black Tree’de tutar; `epoll_wait` yalnızca hazır olan `k` soketi `O(k)` ile döner.', en: '`epoll` indexes sockets in a Red-Black Tree and returns only `k` ready sockets in `O(k)`.' },
      { tr: 'Edge-Triggered (`EPOLLET`) mutlaka `O_NONBLOCK` ve `EAGAIN` gelene kadar tam okuma döngüsü ister.', en: 'Edge-Triggered (`EPOLLET`) requires non-blocking sockets drained until `EAGAIN`.' },
      { tr: 'Disk I/O `epoll`’da bloklar; gerçek asenkron disk + ağ için `io_uring` veya worker havuzu gerekir.', en: '`epoll` does not make regular disk I/O non-blocking; use `io_uring` or worker pools for files.' },
    ],
    codeSnippet: {
      language: 'c',
      title: { tr: 'Linux `epoll` Olay Döngüsü İskeleti', en: 'Linux `epoll` Edge-Triggered Loop Skeleton' },
      code: `int epfd = epoll_create1(0);
struct epoll_event ev = { .events = EPOLLIN | EPOLLET, .data.fd = sock_fd };
epoll_ctl(epfd, EPOLL_CTL_ADD, sock_fd, &ev); // O(log N) register once

struct epoll_event ready[64];
int n = epoll_wait(epfd, ready, 64, -1); // O(k) returns only active sockets
for (int i = 0; i < n; i++) {
  while (read(ready[i].data.fd, buf, sizeof(buf)) > 0) {} // Drain until EAGAIN
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'nic', label: { tr: 'Ağ Kartı Paketi', en: 'NIC Packet Arrival' } },
        { id: 'rbt', label: { tr: 'Çekirdek RB-Tree + Callback', en: 'Kernel RB-Tree + Callback' } },
        { id: 'rdl', label: { tr: 'Hazır Listesi (`rdllist`)', en: 'Ready List (`rdllist`)' } },
        { id: 'usr', label: { tr: '`epoll_wait()` -> Kullanıcı Döngüsü', en: '`epoll_wait()` -> Event Loop' } },
      ],
      edges: [
        { id: 'ep1', from: 'nic', to: 'rbt' },
        { id: 'ep2', from: 'rbt', to: 'rdl', label: { tr: 'O(1) ekleme', en: 'O(1) append' } },
        { id: 'ep3', from: 'rdl', to: 'usr', label: { tr: 'yalnızca k olay', en: 'only k active' } },
      ],
      steps: [
        {
          label: { tr: '1. Paket ve Callback', en: '1. Packet & Callback' },
          description: { tr: 'Gelen paket soketi uyandırır; çekirdek kancası o `fd`’yi hazır listesine ekler.', en: 'Incoming packet fires a kernel callback appending that socket to `rdllist`.' },
          activeNodeIds: ['nic', 'rbt', 'rdl'],
          activeEdgeIds: ['ep1', 'ep2'],
        },
        {
          label: { tr: '2. O(k) Hasat', en: '2. O(k) Harvest' },
          description: { tr: '`epoll_wait()` bekleyen 50.000 boş soketi taramadan yalnızca aktif olayları döner.', en: '`epoll_wait()` returns active events immediately without scanning 50,000 idle sockets.' },
          activeNodeIds: ['rdl', 'usr'],
          activeEdgeIds: ['ep3'],
        },
      ],
    },
  },
  {
    id: 'oci-containers-overlayfs',
    parentId: 'linux-namespaces-cgroups',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'Konteyner İmajları, `OverlayFS` Birleşik Bağlama & OCI Runtime',
      en: 'Container Images, `OverlayFS` Union Mounts & OCI Runtime',
    },
    shortSummary: {
      tr: 'Bir Docker imajının katmanları nasıl sıfır kopyalamayla tek klasör gibi birleşir ve `runc` konteyneri nasıl başlatır?',
      en: 'How read-only image layers fuse via `OverlayFS` copy-up and how an OCI runtime (`runc`) spawns isolated containers.',
    },
    tags: ['docker', 'oci', 'overlayfs', 'containers', 'runc', 'containerd', 'unionfs'],
    intuition: {
      explanation: {
        tr: 'Aynı sunucuda bir Python uygulamasının 50 farklı konteynerini çalıştırdığında her birinin kendine ait Ubuntu işletim sistemi ve kütüphane klasörleri varmış gibi görünür. Eğer bu 50 konteynerin her biri için 400 MB’lık taban imaj diske ayrı ayrı kopyalansaydı yalnızca dosyaları kopyalamak bile dakikalar sürer ve disk anında dolardı.\n\n**`OverlayFS` (Birleşik Dosya Sistemi)** bu sorunu tıpkı üst üste konmuş şeffaf asetat kağıtları gibi çözer: alttaki tüm imaj katmanları yalnızca okunabilir ortak taban olarak tek kopya halinde durur, her konteynere ise yalnızca kendi değişikliklerini tuttuğu boş ve ince bir yazılabilir üst katman verilir. Konteyner bir dosyayı yalnızca okuyorsa ortak alttaki dosyayı kullanır; ancak bir yapılandırma dosyasını değiştirmek isterse o tek dosya üst katmana kopyalanıp düzenlenir.\n\n**OCI (Open Container Initiative)** standardı ise bu imaj paketleme biçimini ve konteyneri başlatan çalışma zamanını tek bir açık sözleşmeye bağlar. Böylece bir imaj Docker, Podman veya Kubernetes (`containerd`) fark etmeksizin her ortamda birebir aynı şekilde çalışır.\n\nİmaj çekme hızından mikroservislerin saniyeler içinde ölçeklenmesine kadar bulut bilişimin pratikliği tamamen bu katmanlı paylaşım ve standart çalışma zamanı ikilisine dayanır.',
        en: 'When you spin up fifty containers of the same service on one host, each container sees its own private Linux root filesystem—yet disk usage barely budges and startup finishes in under a second. Copying a 400 MB base image fifty separate times would waste gigabytes of SSD space and stall deployments for minutes.\n\n**`OverlayFS`** solves this by stacking read-only image layers like transparent overhead projector sheets beneath a single thin, writable top layer per container. Reads fall straight through the stack to the shared base layers; only when a container creates or edits a file does the filesystem isolate that change inside its private upper folder.\n\nMeanwhile, the **OCI (Open Container Initiative)** specification standardizes both how those layer archives are packaged and the exact JSON contract (`config.json`) used to launch a container. Because the contract is open, an image built with Docker runs identically under `containerd`, `CRI-O`, or Podman.\n\nTogether, union mounts and OCI runtimes turn multi-hundred-megabyte environments into lightweight, shareable building blocks that boot nearly as fast as ordinary processes.',
      },
      analogy: {
        title: { tr: 'Şeffaf Asetat Kağıtları & Ortak Ders Kitabı', en: 'Stacked Transparencies Over a Shared Atlas' },
        story: {
          tr: 'Kütüphanedeki kalın ansiklopedinin (`lowerdir`) üzerine şeffaf bir asetat (`upperdir`) koyup kırmızı kalemle not alırsın. Okuyan kişi asetatla sayfayı tek bir resim (`merged`) gibi görür; ama kimse kütüphane kitabını karalamamış olur!',
          en: 'Lay a clear acetate sheet (`upperdir`) over a shared library encyclopedia (`lowerdir`) and mark edits on the sheet. Readers see one seamless page (`merged`), while fifty people share the same book safely.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir **OCI Image**, sırasız değil kesin sıralı içerik-adresli (`SHA-256` özetli) `.tar.gz` katmanlarından ve ortam değişkenleri, giriş komutu (`ENTRYPOINT`) ile katman özetlerini listeleyen bir `manifest.json` dosyasından oluşur. Konteyner çalıştırılacağı zaman `containerd` katmanları açıp Linux çekirdeğindeki **`OverlayFS`** sürücüsüne üç ana yol ile bağlar: salt-okunur imaj katmanları yığını (`lowerdir`), konteynerin tüm yazma/silme işlemlerinin toplandığı boş dizin (`upperdir`) ve bunların birleşik görünümü (`merged`) ile atomik yeniden adlandırmalar için gereken `work` dizini.\n\nOkuma işlemlerinde çekirdek önce `upperdir`’e, yoksa en üstten en alta `lowerdir` katmanlarına bakar. Ancak konteyner `lowerdir`’deki bir dosyayı değiştirmek (`open(O_WRONLY)`) istediğinde `OverlayFS` **Copy-up** uygular: dosya tamamen `upperdir`’e kopyalanır ve ardından değişiklik bu kopya üzerinde yapılır. Bu mekanizma büyük (örneğin 500 MB’lık bir SQLite ya da log) dosyaya tek bir bayt bile eklendiğinde tüm 500 MB’ın üst katmana kopyalanması gibi gizli bir gecikme ve disk patlaması doğurur. Eğer konteyner alttaki bir dosyayı silerse `lowerdir` değiştirilemediği için `upperdir` içinde o isimde özel bir **Whiteout File** (`c 0,0` karakter aygıtı) oluşturulur ve birleşik görünümde dosya gizlenir.\n\nDosya sistemi `rootfs` hazırlandıktan sonra yüksek seviyeli motor (`containerd` + `containerd-shim`), düşük seviyeli **OCI Runtime** (`runc` veya Rust tabanlı `youki`) ikilisini `config.json` ile çağırır. `runc`, Linux **Namespaces** (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`) ve **cgroups v2** kaynak sınırlarını kurar, `pivot_root()` ile kök dizini `merged` klasörüne çevirir, `seccomp` sistem çağrı filtresi ve `capabilities` kısıtlarını uyguladıktan sonra konteynerin `PID 1` sürecini `execve()` ile başlatıp kendisi aradan çekilir—böylece konteynerin arkasında ağır bir arka plan motoru çalışmaya devam etmez.\n\nGeleneksel `OverlayFS` imaj katmanlarını her makinede baştan indirip açmak zorunda olduğu için soğuk başlatma (**Cold Start**) süreleri büyük LLM veya Java imajlarında uzayabilir; **Stargz (`eStargz`)** ve **Nydus** gibi tembel yüklemeli (**Lazy Pulling**) imaj biçimleri ise tüm `.tar` arşivini indirmeden yalnızca gerçekten okunan dosya bloklarını ağ üzerinden isteğe bağlı çekerek konteyner açılışını saniyelere indirir.',
        en: 'An **OCI Image** bundles an ordered stack of content-addressed (`SHA-256`) filesystem layer tarballs alongside a `manifest.json` and runtime config (`ENTRYPOINT`, environment variables, user IDs). When launching a container, `containerd` unpacks those layers and mounts them through Linux **`OverlayFS`** using four directories: stacked read-only image layers (`lowerdir`), one writable per-container directory (`upperdir`), a scratch `work` directory for atomic renames, and the unified root view (`merged`).\n\nLookups check `upperdir` first and fall down through `lowerdir` layers top-to-bottom. Whenever the container opens a `lowerdir` file for writing, `OverlayFS` performs a **Copy-up**: copying the *entire* file from `lowerdir` into `upperdir` before applying the write. Mutating a single byte inside a 500 MB pre-baked dataset or SQLite file therefore copies all 500 MB into the writable layer on first write. Deleting an image file creates a special zero-device **Whiteout File** (`0/0` character node) inside `upperdir` so the file stays masked in `merged` without altering shared base layers.\n\nOnce the root filesystem is mounted, the high-level manager (`containerd` via `containerd-shim`) invokes a low-level **OCI Runtime** (`runc` or `youki`) with an OCI `config.json` bundle. The runtime configures Linux **Namespaces**, joins **cgroups v2** limits, switches root via `pivot_root()`, drops Linux capabilities and attaches `seccomp` syscall filters, calls `execve()` to launch the container’s `PID 1`, and immediately exits—leaving zero runtime daemon overhead.\n\nBecause traditional OCI layers must be downloaded and extracted in full before `mount()`, multi-gigabyte ML images suffer slow cold starts; lazy-pulling formats like **`eStargz`** and **Nydus** stream only the individual file ranges actually read during boot.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm konteyner iş yüklerinde salt-okunur taban katmanları sıkı tut (`--read-only` kök dosya sistemi), değişen verileri ve veritabanlarını `OverlayFS` yerine doğrudan ana makine/ağ **Volume**’larına bağla.',
          en: 'Keep image layers minimal and immutable (`--read-only` rootfs in Kubernetes), and mount **Volumes** or `tmpfs` for any mutable state, caches, or databases.',
        },
        avoidWhen: {
          tr: 'İmajın içine gömülmüş yüzlerce megabaytlık dosyayı çalışma anında yerinde değiştirmeye (`Copy-up` fırtınası) veya yüksek yazmalı veritabanlarını `OverlayFS` `upperdir` üzerinde çalıştırmaya kalkışma.',
          en: 'Avoid modifying large pre-baked image files at runtime (triggering whole-file `Copy-up`) or running write-heavy databases inside `OverlayFS` `upperdir` instead of a direct volume mount.',
        },
      },
      tradeoffs: {
        tr: '`OverlayFS` disk alanını ve başlatma süresini dramatik biçimde azaltır; ancak derin katman sayısı (`lowerdir`) dosya açılış aramalarını biraz yavaşlatır ve ilk yazmada tam dosya `Copy-up` maliyeti ödetir.',
        en: '`OverlayFS` slashes disk footprint and startup time across identical containers, at the cost of whole-file `Copy-up` stalls on first mutation and extra `dentry` lookups on deep layer stacks.',
      },
      pitfall: {
        tr: '`Dockerfile` içinde `RUN chmod -R 777 /app` veya `chown` komutunu ayrı bir katmanda çalıştırmak! `OverlayFS` her değiştirilen dosyanın tamamını yeni katmana kopyaladığı için imaj boyutunu bir anda iki katına çıkarır.',
        en: 'Running `RUN chown -R` or `chmod -R` in a separate `Dockerfile` layer copies every touched file into the new layer, silently doubling the final image size!',
      },
    },
    examples: [
      {
        name: '`containerd` + `runc` (OCI Stack)',
        category: 'Container Runtime',
        usage: {
          tr: 'Kubernetes kubelet’ten gelen imaj çekme ve `OverlayFS` bağlama işini `containerd` yapar; çekirdek izolasyonunu `runc` kurar.',
          en: '`containerd` manages image layers and `OverlayFS` mounts while `runc` configures namespaces, cgroups, and `pivot_root`.',
        },
        alternatives: [
          { name: 'gVisor (`runsc`) / Kata Containers', note: { tr: 'Çok kiracılı güvensiz kodlarda ek çekirdek izolasyonu sunan Sandbox / MicroVM tabanlı OCI runtime’ları.', en: 'Sandboxed/MicroVM OCI runtimes adding a user-space kernel or lightweight VM boundary for untrusted workloads.' } },
          { name: 'Podman (`crun`)', note: { tr: 'Arka plan daemon’ı olmadan kök yetkisiz (`rootless`) çalışan ve `fuse-overlayfs` kullanabilen OCI aracı.', en: 'Daemonless, rootless container engine pairing `crun` with `fuse-overlayfs`.' } },
        ],
      },
      {
        name: 'eStargz / Nydus (Lazy Image Pulling)',
        category: 'Cloud Startup',
        usage: {
          tr: 'Çok gigabaytlı AI/ML konteynerlerinde tüm katmanı indirmeden yalnızca gereken bayt aralıklarını ağdan yükler.',
          en: 'Enables sub-second container boots on multi-gigabyte images by streaming only accessed file chunks.',
        },
      },
    ],
    prerequisites: ['linux-namespaces-cgroups', 'filesystems-inodes'],
    crossLinks: [
      {
        targetId: 'journaling-cow-filesystems',
        relation: { tr: '`OverlayFS` dosya düzeyinde Copy-up yaparken `ZFS`/`Btrfs` blok düzeyinde Copy-on-Write uygular', en: '`OverlayFS` performs file-level Copy-up whereas `ZFS`/`Btrfs` operate via block-level CoW' },
      },
      {
        targetId: 'hugepages-cow-mmap',
        relation: { tr: 'Aynı imaj katmanını paylaşan konteynerler paylaşılan kitaplık sayfalarını OS Page Cache’te tek kopya tutar', en: 'Containers sharing the same `lowerdir` file share one physical copy in the OS Page Cache' },
      },
    ],
    keyTakeaways: [
      { tr: '`OverlayFS` = Salt-okunur `lowerdir` katmanları + konteynere özel `upperdir` + birleşik `merged`.', en: '`OverlayFS` stacks shared read-only `lowerdir` layers beneath one private writable `upperdir`.' },
      { tr: 'Alttaki bir dosyayı düzenlemek tüm dosyanın `upperdir`’e kopyalanmasını (`Copy-up`) tetikler.', en: 'Modifying a base-layer file triggers full-file `Copy-up` into `upperdir`.' },
      { tr: 'OCI (`runc`) konteyneri `Namespaces + cgroups + pivot_root` ile başlatıp kendi çıkar; daemon taşımaz.', en: 'OCI runtimes (`runc`) set up namespaces, cgroups, and `pivot_root`, exec `PID 1`, and exit.' },
    ],
    codeSnippet: {
      language: 'bash',
      title: { tr: 'Linux’ta Manuel `OverlayFS` Bağlama', en: 'Manual `OverlayFS` Union Mount in Linux' },
      code: `mount -t overlay overlay \\
  -o lowerdir=/layers/python:/layers/alpine,upperdir=/ctr/upper,workdir=/ctr/work \\
  /ctr/merged
# Any write inside /ctr/merged triggers Copy-up into /ctr/upper; /layers stays untouched`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'low', label: { tr: '`lowerdir` (RO İmaj Katmanları)', en: '`lowerdir` (RO Image Layers)' } },
        { id: 'upp', label: { tr: '`upperdir` (RW Konteyner)', en: '`upperdir` (RW Container)' } },
        { id: 'mrg', label: { tr: '`merged` Birleşik Kök (`/`)', en: '`merged` Unified Root (`/`)' } },
        { id: 'cup', label: { tr: 'İlk Yazmada `Copy-up`', en: 'First Write -> `Copy-up`' } },
      ],
      edges: [
        { id: 'ov1', from: 'low', to: 'mrg' },
        { id: 'ov2', from: 'upp', to: 'mrg' },
        { id: 'ov3', from: 'low', to: 'cup', label: { tr: 'dosya düzenlenirse', en: 'on file edit' } },
        { id: 'ov4', from: 'cup', to: 'upp' },
      ],
      steps: [
        {
          label: { tr: '1. Sıfır Kopya Birleştirme', en: '1. Zero-Copy Union View' },
          description: { tr: 'Çekirdek `lowerdir` ve `upperdir` klasörlerini tek bir `merged` kök dizini olarak sunar.', en: 'The kernel merges `lowerdir` and `upperdir` into a single `merged` directory tree.' },
          activeNodeIds: ['low', 'upp', 'mrg'],
          activeEdgeIds: ['ov1', 'ov2'],
        },
        {
          label: { tr: '2. Yazmada Copy-up', en: '2. Copy-up on Mutation' },
          description: { tr: 'Salt-okunur katmandaki bir dosya yazılırsa tamamı `upperdir`’e kopyalanıp değiştirilir.', en: 'Mutating a read-only file copies the whole file to `upperdir`, preserving shared layers.' },
          activeNodeIds: ['low', 'cup', 'upp'],
          activeEdgeIds: ['ov3', 'ov4'],
        },
      ],
    },
  },
  {
    id: 'cidr-ipv6-nat-traversal',
    parentId: 'ip-nat-subnetting',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'En Uzun Ön Ek Eşleme (LPM), IPv6 & NAT Delme (`STUN`/`TURN`/`ICE`)',
      en: 'Longest Prefix Matching, IPv6 & NAT Traversal (`STUN`/`TURN`/`ICE`)',
    },
    shortSummary: {
      tr: 'Yönlendiricilerin CIDR tablolarında doğru yolu nasıl bulduğu, IPv6’nın adres kıtlığını nasıl çözdüğü ve P2P bağlantıların NAT duvarını nasıl aştığı.',
      en: 'How routers pick routes via Longest Prefix Match, how IPv6 reshapes addressing, and how WebRTC punches through NATs.',
    },
    tags: ['cidr', 'lpm', 'ipv6', 'nat', 'stun', 'turn', 'ice', 'webrtc'],
    intuition: {
      explanation: {
        tr: 'İnternetteki bir yönlendirici saniyede milyonlarca pakete bakıp "bu paket hangi kapıdan çıkmalı?" sorusunu milisaniyenin binde biri sürede yanıtlamak zorundadır. Üstelik yönlendirme tablosunda hem tüm bir ülkeyi kapsayan geniş adres blokları hem de tek bir şirkete ait çok özel alt ağlar aynı anda bulunabilir; bu yüzden yönlendirici hedef adresle en ince ayrıntısına kadar örtüşen en spesifik kuralı seçer.\n\nÖte yandan 4,3 milyar IPv4 adresi tükendiği için evlerimizdeki ve şirketlerimizdeki cihazların neredeyse tamamı **NAT (Ağ Adresi Çevirisi)** adı verilen tek bir ortak dış kapının arkasında özel yerel adreslerle saklanır. Dışarıya istek atarken bu kapı sorun çıkarmaz; fakat iki arkadaş görüntülü görüşme (WebRTC) veya çevrimiçi oyun için birbirine doğrudan bağlanmak istediğinde iki tarafın da kapısı dışarıdan gelen yabancılara kilitlidir.\n\n**STUN, TURN ve ICE** protokolleri tam bu noktada devreye girerek iki cihazın önce kendi gerçek dış kapı adreslerini öğrenmesini, aynı anda birbirine paket atıp duvarlarda geçici bir delik açmasını, bu da imkânsızsa güvenli bir aktarma sunucusu üzerinden buluşmasını sağlar.\n\n**IPv6** ise 128-bit dev adres havuzuyla her cihaza küresel adres vererek NAT zorunluluğunu ortadan kaldırmayı hedefler, ancak çift yığınlı (`dual-stack`) geçiş döneminde her iki dünyanın kurallarını da bilmek şarttır.',
        en: 'An internet router inspects millions of packets per second and must decide which output port each packet belongs to in nanoseconds. Because routing tables contain both broad regional address blocks and tiny specific subnets that overlap, the router always picks whichever rule matches the longest leading bit pattern.\n\nMeanwhile, because the 4.3 billion IPv4 addresses ran out years ago, almost every laptop and phone sits behind a **NAT (Network Address Translation)** gateway sharing one public IP. Outbound web browsing works fine, yet when two browsers or game clients want a direct peer-to-peer connection, both sides sit behind locked doors that drop unsolicited inbound packets.\n\n**STUN, TURN, and ICE** orchestrate the escape: first asking an outside server what public address and port your NAT assigned, then having both peers send outbound packets simultaneously to punch temporary openings through both firewalls, or falling back to a cloud relay when strict enterprise firewalls block direct paths.\n\n**IPv6** expands addresses to 128 bits so every device can hold a unique global address without NAT—though navigating today’s hybrid IPv4/IPv6 internet still depends on mastering both routing and NAT traversal.',
      },
      analogy: {
        title: { tr: 'İki Kilitli Apartmandan Aynı Anda Mektup Atmak', en: 'Two Locked Lobbies Mailing Each Other Simultaneously' },
        story: {
          tr: 'İki kişi yalnızca dışarı çıkanlara kapıyı açan güvenlikli sitelerde oturuyor. İkisi telefonla (ICE/STUN) birbirinin kapı numarasını öğrenip aynı saniyede birbirine mektup gönderirse iki güvenlik de "içeriden mektup çıktı, dönüşüne izin ver" diyerek doğrudan yolu açar!',
          en: 'Two residents live in buildings where guards only let replies back in for people you recently mailed. If both look up each other’s lobby code (STUN) and mail a postcard at the exact same second (UDP hole punching), both guards open the door.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**CIDR (Classless Inter-Domain Routing)** adres bloklarını `192.168.10.0/24` biçiminde esnek ön ek uzunluklarıyla tanımlar. Bir yönlendirici tabloda birden çok eşleşen kayıt (örneğin `0.0.0.0/0` varsayılan ağ geçidi, `10.20.0.0/16` kampüs ağı ve `10.20.5.0/24` tek kat ağı) gördüğünde her zaman **Longest Prefix Matching (LPM)** kuralıyla en çok biti eşleşen `/24` kaydını seçer. Yazılım yönlendiricileri LPM’yi bir **Radix Tree / Compressed Trie** (veya Linux çekirdeğinde **LC-Trie**) üzerinde çözerken, omurga donanım anahtarları bu işlemi tek saat çevriminde **TCAM (Ternary Content-Addressable Memory — "umursama" bitlerini destekleyen paralel donanım belleği)** üzerinde paralel olarak gerçekleştirir.\n\n**IPv6** (`2^128` adres), yalnızca adres kıtlığını bitirmekle kalmaz; sabit 40 baytlık başlığıyla ara yönlendiricilerin IP başlığı checksum hesaplamasını ve paket parçalamasını (**Fragmentation**) kaldırır. İstemciler çoğu ağda merkezi DHCP sunucusu bile olmadan yönlendiricinin duyurduğu `/64` ön ekinden kendi adresini üreten **SLAAC (Stateless Address Autoconfiguration)** ile yapılandırılır. IPv4 ve IPv6’nın birlikte çalıştığı makinelerde tarayıcılar **Happy Eyeballs (`RFC 8305`)** algoritmasını uygular: IPv6 ve IPv4 bağlantısını birkaç milisaniye arayla paralel yarışa sokup önce yanıt vereni seçerek bozuk IPv6 yollarında kullanıcının 20 saniye donmasını önler.\n\nNAT arkasındaki cihazlar arasında doğrudan P2P bağlantı (WebRTC, Tailscale, sesli görüşme) kurmak için **ICE (Interactive Connectivity Establishment)** çerçevesi aday adresleri sıralar: önce cihaz dışarıdaki **STUN** sunucusuna hafif bir UDP paketi atarak NAT kutusunun kendisine atadığı dış `IP:Port` ikilisini öğrenir. Eğer iki tarafın NAT’ı dış hedefe göre port değiştirmeyen **Endpoint-Independent Mapping (Cone NAT)** kullanıyorsa eşzamanlı UDP gönderimi (**UDP Hole Punching**) ile doğrudan şifreli tünel açılır; ancak katı şirket güvenlik duvarları veya her hedefe ayrı rastgele port açan **Symmetric NAT** durumunda doğrudan delme başarısız olur ve ICE trafiği mecburen medya aktaran **TURN** sunucusu üzerinden geçirir.',
        en: '**CIDR (Classless Inter-Domain Routing)** replaces rigid address classes with variable-length bitmasks like `192.168.10.0/24`. When a packet destination matches overlapping routes (`0.0.0.0/0` default, `10.20.0.0/16` region, and `10.20.5.0/24` specific subnet), routers apply **Longest Prefix Matching (LPM)** and pick whichever route matches the most leading bits (`/24`). Software routers implement LPM using compressed **Radix Tries** (such as Linux’s `FIB trie`), whereas carrier hardware switches evaluate all prefix masks in parallel in one clock cycle using **TCAM (Ternary Content-Addressable Memory — hardware memory supporting `0`, `1`, and wildcard "don’t care" bits)**.\n\n**IPv6** (`2^128` addresses) simplifies packet forwarding alongside expanding address space: it uses a fixed 40-byte header, drops router-level header checksums and in-flight fragmentation, and lets hosts auto-generate `/64` addresses via **SLAAC (Stateless Address Autoconfiguration)** without DHCP. On dual-stack clients, **Happy Eyeballs (`RFC 8305`)** races IPv6 and IPv4 `SYN` attempts staggered by ~250 ms so broken IPv6 routes never stall user page loads.\n\nFor peer-to-peer traffic (WebRTC media, Tailscale mesh VPNs) across IPv4 NATs, the **ICE (Interactive Connectivity Establishment)** framework tests ranked connectivity candidates. Each peer queries a lightweight **STUN** server to discover its public reflexive `IP:Port` mapping. When both peers sit behind **Endpoint-Independent (Cone) NATs** that reuse the same external port across destinations, simultaneous outbound UDP packets (**UDP Hole Punching**) open bidirectional stateful firewall state directly. Whenever either side sits behind a **Symmetric NAT**—which allocates an unpredictable new external port per destination IP—or strict UDP-blocking corporate firewalls, hole punching fails and ICE transparently falls back to relaying packets through a **TURN** server.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kendi sunucularında hem IPv4 hem IPv6 (**Dual-Stack**) yayımla ve istemcilerde Happy Eyeballs desteği koru; WebRTC veya P2P VPN tasarımlarında mutlaka **ICE + STUN** yanına kurumsal kullanıcılar için **TURN (TCP/TLS 443 dahil)** yedeği koy.',
          en: 'Deploy **Dual-Stack (IPv4 + IPv6)** on public services, and always pair **ICE + STUN** with a **TURN over TLS/443** fallback for WebRTC or P2P mesh clients.',
        },
        avoidWhen: {
          tr: 'Sadece STUN kurup WebRTC’nin her ağda çalışacağını varsayma; kurumsal Symmetric NAT ve UDP engelleyen güvenlik duvarları altında TURN olmadan bağlantıların %15–25’i başarısız olur.',
          en: 'Never ship WebRTC or P2P apps with STUN alone—without a TURN relay fallback, roughly 15–25% of users behind Symmetric NATs or strict corporate firewalls fail to connect.',
        },
      },
      tradeoffs: {
        tr: 'STUN neredeyse ücretsizdir çünkü yalnızca birkaç baytlık adres keşfi yapar ve medya doğrudan akar; TURN ise tüm ses/video trafiğini sunucun üzerinden geçirdiği için yüksek bant genişliği faturası ve ek RTT gecikmesi getirir.',
        en: 'STUN costs almost nothing because media flows peer-to-peer, whereas TURN relays every audio/video packet through your servers, incurring bandwidth cost and extra hop latency.',
      },
      pitfall: {
        tr: 'Bulut VPC alt ağlarını (`10.0.0.0/16`) başlangıçta tek devasa blok olarak kurup ileride çoklu bölge veya Kubernetes pod ağlarıyla çakışmak! CIDR blokları sonradan değiştirilemez; ilk günden çakışmayan `/16` ve `/24` planı yapılmalıdır.',
        en: 'Allocating overlapping private CIDR blocks (`10.0.0.0/16`) across clusters or VPCs prevents VPC peering and hybrid VPN routing later because CIDR ranges cannot easily be renumbered in place.',
      },
    },
    examples: [
      {
        name: 'WebRTC (`coturn` STUN/TURN + ICE)',
        category: 'Real-Time Media',
        usage: {
          tr: 'Google Meet ve Discord gibi uygulamalarda doğrudan P2P delme dener, Symmetric NAT’ta `coturn` aktarma sunucusuna düşer.',
          en: 'Attempts direct UDP hole punching via STUN and transparently falls back to `coturn` TURN relays on strict NATs.',
        },
        alternatives: [
          { name: 'Tailscale DERP Relays', note: { tr: 'WireGuard tünelleri için HTTP/TLS üzerinden NAT aşımı sağlayan özel TURN benzeri aktarıcılar.', en: 'HTTPS-friendly encrypted relay network performing NAT traversal for WireGuard mesh nodes.' } },
        ],
      },
      {
        name: 'Linux Kernel FIB Trie & TCAM Switches',
        category: 'Packet Routing',
        usage: {
          tr: 'Tüm küresel BGP tablosunda (950k+ CIDR ön eki) mikrosaniyenin altında Longest Prefix Match hesaplar.',
          en: 'Resolves Longest Prefix Match across 950k+ global BGP CIDR routes at wire speed.',
        },
      },
    ],
    prerequisites: ['ip-nat-subnetting', 'tcp-udp'],
    crossLinks: [
      {
        targetId: 'radix-patricia-tree',
        relation: { tr: 'Yazılım yönlendiricileri CIDR Longest Prefix Match aramasını sıkıştırılmış Radix/Patricia ağacıyla çözer', en: 'Software routers execute CIDR Longest Prefix Match using compressed Radix/Patricia tries' },
      },
      {
        targetId: 'bgp-internet-backbone',
        relation: { tr: 'BGP yönlendiricileri tüm internetin CIDR ön ek duyurularını LPM tablolarına işler', en: 'BGP propagates global CIDR prefixes straight into router LPM forwarding tables' },
      },
    ],
    keyTakeaways: [
      { tr: 'Yönlendirici çakışan CIDR kurallarında daima en uzun eşleşen ön eki (**LPM**) seçer.', en: 'Routers always pick the most specific overlapping route via **Longest Prefix Match**.' },
      { tr: 'IPv6 sabit 40B başlık ve SLAAC sunar; Dual-Stack istemciler Happy Eyeballs ile hızlı yolu seçer.', en: 'IPv6 drops NAT and router checksums; Happy Eyeballs races IPv6/IPv4 cleanly.' },
      { tr: 'ICE = STUN (Cone NAT’ta doğrudan delme) + TURN (Symmetric NAT’ta güvenli aktarma).', en: 'ICE combines STUN for direct UDP hole punching with TURN relays for Symmetric NATs.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Bit Maskesi ile Longest Prefix Match Mantığı', en: 'Bitwise CIDR Prefix Match Helper' },
      code: `function matchesCidr(ip: number, network: number, prefixLen: number): boolean {
  const mask = prefixLen === 0 ? 0 : (~0 << (32 - prefixLen)) >>> 0;
  return (ip & mask) === (network & mask);
}
// Router picks the matching route with the largest prefixLen (e.g., /24 beats /16)`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'pa', label: { tr: 'Peer A (NAT Arkası)', en: 'Peer A (Behind NAT)' } },
        { id: 'st', label: { tr: 'STUN (Dış IP:Port Keşfi)', en: 'STUN (Discover Public IP:Port)' } },
        { id: 'hp', label: { tr: 'Doğrudan UDP Hole Punch', en: 'Direct UDP Hole Punch' } },
        { id: 'tn', label: { tr: 'TURN Relay (Symmetric NAT)', en: 'TURN Relay (Symmetric NAT)' } },
      ],
      edges: [
        { id: 'nt1', from: 'pa', to: 'st' },
        { id: 'nt2', from: 'st', to: 'hp', label: { tr: 'Cone NAT ise', en: 'if Cone NAT' } },
        { id: 'nt3', from: 'st', to: 'tn', label: { tr: 'delme başarısızsa', en: 'if blocked' } },
      ],
      steps: [
        {
          label: { tr: '1. Dış Adres Keşfi (STUN)', en: '1. Public Endpoint Discovery (STUN)' },
          description: { tr: 'Her iki istemci STUN sunucusuna sorarak kendi dış `IP:Port` adaylarını ICE ile paylaşır.', en: 'Both peers query STUN to discover their public `IP:Port` candidates and exchange them via ICE.' },
          activeNodeIds: ['pa', 'st'],
          activeEdgeIds: ['nt1'],
        },
        {
          label: { tr: '2. Delme veya TURN Yedeği', en: '2. Hole Punch or TURN Fallback' },
          description: { tr: 'Cone NAT’ta eşzamanlı UDP doğrudan yolu açar; Symmetric NAT’ta TURN aktarımına geçilir.', en: 'Simultaneous UDP opens a direct path on Cone NATs; strict Symmetric NATs fall back to TURN.' },
          activeNodeIds: ['hp', 'tn'],
          activeEdgeIds: ['nt2', 'nt3'],
        },
      ],
    },
  },
  {
    id: 'protobuf-http2-multiplexing',
    parentId: 'websockets-grpc-graphql',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'Protobuf İkili Kodlama & HTTP/2 Akış Çoklama',
      en: 'Protobuf Wire Encoding & HTTP/2 Stream Multiplexing',
    },
    shortSummary: {
      tr: 'gRPC’nin JSON + HTTP/1.1’i neden geride bıraktığı: alan isimlerini silen kompakt ikili format ve tek TCP bağlantısında paralel akışlar.',
      en: 'Why gRPC outperforms JSON + HTTP/1.1: tag-based binary encoding and parallel multiplexed streams over one TCP connection.',
    },
    tags: ['protobuf', 'http2', 'grpc', 'hpack', 'multiplexing', 'serialization', 'varint'],
    intuition: {
      explanation: {
        tr: 'İki mikroservis saniyede binlerce kez birbiriyle JSON konuşurken aynı metin alan adlarını (`"customer_account_id"`, `"created_at_timestamp"`) milyonlarca kez tekrar tekrar ağdan gönderir; üstelik her sayı metne dönüşür ve alıcı taraf bunları tek tek karakter ayrıştırıcısından geçirir. Bir binanın içindeki memurların her cümlede tüm kimlik bilgilerini yüksek sesle tekrar okuyup sonra tek tek kağıda yazması kadar verimsizdir.\n\n**Protocol Buffers (`Protobuf`)** alan isimlerini mesajın dışına çıkarıp her alana küçük bir numara (`1`, `2`, `3`) atar ve sayıları yalnızca gereken bayt kadar yer kaplayan sıkı bir ikili forma sokar. Böylece hem ağ paketi küçülür hem de CPU ayrıştırma yükü belirgin biçimde düşer.\n\n**HTTP/2** ise aynı verimliliği taşıma katmanına getirir. Eski HTTP/1.1’de bir bağlantı üzerinden aynı anda tek bir yanıt beklenirdi; bu yüzden tarayıcılar bir sayfa açarken 6 ayrı TCP bağlantısı açmak zorunda kalırdı (**HTTP Head-of-Line Blocking**).\n\nHTTP/2 tek bir TCP bağlantısını küçük ikili çerçevelere bölüp içine birbirinden bağımsız yüzlerce paralel akış sığdırır; bu ikili birleşim gRPC’yi mikroservisler arası iç haberleşmenin standart omurgası haline getirmiştir.',
        en: 'When two microservices exchange millions of JSON payloads per second, they repeatedly transmit the exact same verbose field names (`"customer_account_id"`, `"created_at_timestamp"`), serialize numbers as ASCII digits, and burn CPU parsing quotes and whitespace on every hop.\n\n**Protocol Buffers (`Protobuf`)** eliminates that waste by moving field names out of the payload into a shared `.proto` schema: each field becomes a compact integer tag (`1`, `2`, `3`), and numbers pack tightly into variable-length binary bytes rather than text.\n\n**HTTP/2** brings the same efficiency to the transport layer. Classic HTTP/1.1 could only receive one full response at a time per TCP socket, forcing browsers to open half a dozen parallel connections just to load images alongside scripts—a traffic jam known as **HTTP Head-of-Line (HoL) Blocking**.\n\nHTTP/2 slices a single TCP connection into interleaved binary frames belonging to independent parallel streams while compressing repetitive headers; paired with Protobuf, it powers modern gRPC service-to-service communication.',
      },
      analogy: {
        title: { tr: 'Düz Mektup vs Numaralı Form & Çok Şeritli Tek Tünel', en: 'Verbose Letters vs Numbered Checkboxes & Multi-Lane Tunnel' },
        story: {
          tr: 'JSON her kutuda "Adınız: ... Soyadınız: ..." yazan uzun dilekçedir; Protobuf ise karşılıklı şablonu bilinen "1: ..., 2: ..." kodlu hızlı telgraftır. HTTP/2 de tek şeritli yolda tek tırı beklemek yerine aynı tünelde küçük paketleri birbirinin yanından paralel geçirir!',
          en: 'JSON repeats "First Name:" on every single slip; Protobuf sends "1:" because both sides already hold the form template. HTTP/2 interleaves small parcels from dozens of orders inside one tunnel instead of waiting behind one slow truck.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Protobuf** ikili biçimi (`wire format`), alan adı göndermek yerine her alanı `(field_number << 3) | wire_type` biçiminde tek bir anahtar baytıyla kodlar; burada `wire_type` yalnızca `0` (`Varint` — `int32`/`bool`/`enum`), `1` (64-bit), `2` (`Length-delimited` — `string`, `bytes`, iç içe mesaj) gibi temel uzunluk kurallarını bildirir. **Varint** kodlamasında her baytın en yüksek biti (`MSB`) "devam baytı var mı?" bayrağıdır; böylece `0–127` arası sayılar yalnızca **1 bayt** kaplar. Negatif işaretli tamsayılarda (`int32`) ikinin tümleyeni çok sayıda `1` biti ürettiği için `sint32` alanı **ZigZag Encoding** (`(n << 1) ^ (n >> 31)`) kullanarak `-1 -> 1`, `1 -> 2`, `-2 -> 3` eşlemesiyle küçük negatif sayıları da 1 baytta tutar. Şemada alan silindiğinde eski istemcilerin veriyi yanlış alanla karıştırmaması için o alan numarası mutlaka `reserved` ile kilitlenmelidir.\n\n**HTTP/2** (`RFC 9113`) ise düz metin satırları yerine 9 baytlık ikili başlığa sahip **Frame (Çerçeve)** birimleri kullanır (`HEADERS`, `DATA`, `SETTINGS`, `WINDOW_UPDATE`). Tek bir TCP bağlantısı içinde her istek-yanıt çiftine benzersiz bir **Stream ID** (istemci tek sayılar `1, 3, 5...`, sunucu itme akışları çift sayılar) atanır; böylece 10 KB’lık bir `DATA` çerçevesi hemen 1 KB’lık başka bir akışın `HEADERS` çerçevesiyle aralıklı (**Interleaved**) taşınabilir. Tekrarlayan `Authorization` veya `User-Agent` başlıkları **HPACK** sıkıştırmasıyla dinamik bir çift taraflı sözlükte indekslenerek yalnızca birkaç baytlık referanslara indirilir; ayrıca her akış ve tüm bağlantı ayrı **`WINDOW_UPDATE`** kredileriyle alıcı düzeyinde **Flow Control (Akış Kontrolü)** uygular.\n\nAncak HTTP/2 uygulama katmanındaki HTTP HoL engelini çözse de altta hâlâ **tek bir TCP akışı** kullanır. Ağda tek bir TCP paketi kaybolduğunda Linux çekirdeği o paket yeniden gelene kadar diğer tüm paralel HTTP/2 akışlarının baytlarını kullanıcı alanına teslim etmeyi bekletir (**TCP Head-of-Line Blocking**). Yüksek paket kayıplı mobil ağlarda gRPC/HTTP/2’nin HTTP/3 (QUIC) karşısında yavaş kalmasının ana sebebi budur. Ayrıca klasik L4 TCP yük dengeleyiciler tek bir uzun ömürlü HTTP/2 bağlantısını açıldığı ilk backend pod’una yapıştırdığı için Kubernetes içinde gRPC trafiği **L7-aware** (`Envoy` / `Linkerd` veya istemci tarafı Round-Robin) yük dengeleme gerektirir.',
        en: '**Protobuf**’s wire format strips field names completely, prefixing each present field with a compact key `(field_number << 3) | wire_type`—where `wire_type` (`0` Varint, `1` 64-bit, `2` length-delimited string/bytes/submessage, `5` 32-bit) tells the parser how many bytes follow even for unknown fields. **Varint** uses each byte’s top bit (`MSB`) as a continuation flag so integers `0–127` occupy just **1 byte**; for signed values that are frequently negative, `sint32` applies **ZigZag Encoding** (`(n << 1) ^ (n >> 31)`), mapping `-1 -> 1`, `1 -> 2` so small negatives remain 1 byte instead of 10 bytes. Because decoding relies on numbers rather than names, deleting a field requires marking its tag `reserved` to prevent future schema reuse bugs.\n\n**HTTP/2** (`RFC 9113`) replaces newline-delimited text with binary **Frames** (`HEADERS`, `DATA`, `WINDOW_UPDATE`, `RST_STREAM`) carrying a 9-byte header and a **Stream ID** (odd numbers initiated by clients). Hundreds of logical RPC streams interleave frames simultaneously over a single TCP socket, while **HPACK** compresses repetitive headers via static and dynamic lookup tables and per-stream **`WINDOW_UPDATE`** credits enforce receiver-driven flow control.\n\nWhile HTTP/2 eliminates *HTTP-layer* Head-of-Line blocking, all streams still share **one underlying TCP byte stream**: losing a single TCP packet forces the kernel to stall delivery for *every* multiplexed stream until retransmission arrives (**TCP HoL Blocking**), which motivates QUIC/HTTP/3 on lossy mobile links. Inside Kubernetes clusters, standard Layer-4 load balancers pin a long-lived HTTP/2 TCP connection to one pod—requiring Layer-7 proxies (**Envoy**, **Linkerd**) or client-side load balancing to distribute individual RPC streams evenly.',
      },
      complexityOrMetrics: {
        tr: 'Protobuf yük boyutu tipik JSON’a göre %50–80 daha küçüktür ve CPU serileştirme maliyeti 3–10× daha düşüktür; tek HTTP/2 TCP bağlantısı varsayılan olarak `SETTINGS_MAX_CONCURRENT_STREAMS = 100` paralel akış taşır.',
        en: 'Protobuf payloads are typically 50–80% smaller than JSON with 3–10× faster encode/decode CPU; one HTTP/2 socket commonly multiplexes 100+ concurrent streams (`SETTINGS_MAX_CONCURRENT_STREAMS`).',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek hacimli mikroservisler arası iç RPC’lerde, çift yönlü streaming (`gRPC`) hatlarında ve katı tip sözleşmeli çok dilli (Go/Rust/Java/Python) sistemlerde Protobuf + HTTP/2 kullan.',
          en: 'Choose Protobuf + HTTP/2 (`gRPC`) for high-throughput internal microservice RPCs, bidirectional streaming, and polyglot teams needing strict compile-time API contracts.',
        },
        avoidWhen: {
          tr: 'Tarayıcıdan doğrudan `curl`/DevTools okunabilirliği beklenen herkese açık genel API’lerde (gRPC-Web ara katmanı gerekebilir) veya yüksek paket kayıplı mobil kenar bağlantılarında HTTP/3 olmadan tek TCP üzerinden dev paralel yüklemeler yaparken.',
          en: 'Avoid raw gRPC for public browser-facing APIs where human-readable JSON/REST or GraphQL simplifies debugging without `gRPC-Web` proxies, and watch out for TCP HoL blocking on lossy cellular networks.',
        },
      },
      tradeoffs: {
        tr: 'Protobuf + HTTP/2 çok yüksek verim ve şema güvenliği sunar; ancak ikili veri insan gözüyle doğrudan okunamaz, tarayıcılar doğrudan ham HTTP/2 gRPC çerçevesi üretemez ve L4 TCP yük dengeleyiciler bağlantıyı tek pod’a kilitler.',
        en: 'Gains compact payloads, strict schemas, and multiplexed streams, while sacrificing human readability, native browser gRPC support, and automatic L4 load balancing across pods.',
      },
      pitfall: {
        tr: 'Kubernetes `ClusterIP` arkasındaki bir gRPC servisine L7 proxy (`Envoy`) veya istemci yük dengeleyici olmadan bağlanmak! Tek uzun ömürlü HTTP/2 TCP bağlantısı yalnızca 1 pod’a gider ve diğer 9 pod %0 CPU ile boş oturur.',
        en: 'Connecting gRPC directly through a Kubernetes L4 `ClusterIP` pins the entire multiplexed HTTP/2 connection to a single pod, leaving replica pods completely idle!',
      },
    },
    examples: [
      {
        name: 'gRPC (Protobuf over HTTP/2)',
        category: 'RPC Framework',
        usage: {
          tr: 'İç servis ağlarında hem tekil istekleri hem çift yönlü akışları tek HTTP/2 bağlantısı ve Protobuf çerçeveleriyle taşır.',
          en: 'Streams unary and bidirectional RPCs over multiplexed HTTP/2 streams using compact Protobuf frames.',
        },
        alternatives: [
          { name: 'ConnectRPC / JSON over HTTP/2', note: { tr: 'Aynı `.proto` şemasından hem gRPC hem de tarayıcı dostu düz JSON/HTTP uçları üreten esnek çerçeve.', en: 'Serves standard browsers (JSON/HTTP) and native gRPC clients from one `.proto` contract.' } },
          { name: 'FlatBuffers / Cap’n Proto', note: { tr: 'Bellekten ayrıştırma bile yapmadan (`zero-copy`) doğrudan bayt tamponundan alan okuyan oyun/telemetri formatları.', en: 'Zero-copy binary formats allowing direct field access without a deserialization pass.' } },
        ],
      },
      {
        name: 'Envoy Proxy',
        category: 'L7 Service Proxy',
        usage: {
          tr: 'Gelen tek bir HTTP/2 bağlantısındaki her gRPC akışını L7 katmanında ayırıp farklı backend pod’larına dağıtır.',
          en: 'Terminates and re-multiplexes HTTP/2 streams at Layer 7 so gRPC calls balance evenly across pods.',
        },
      },
    ],
    prerequisites: ['websockets-grpc-graphql', 'http-https'],
    crossLinks: [
      {
        targetId: 'quic-http3',
        relation: { tr: 'HTTP/3, HTTP/2’deki tek TCP akışı kaynaklı TCP Head-of-Line engelini QUIC bağımsız akışlarıyla çözer', en: 'HTTP/3 eliminates HTTP/2’s underlying TCP Head-of-Line blocking using independent QUIC streams' },
      },
      {
        targetId: 'tcp-congestion-bbr',
        relation: { tr: 'Tek HTTP/2 bağlantısı altındaki tüm gRPC akışları aynı TCP tıkanıklık penceresini (`cwnd`) paylaşır', en: 'All multiplexed HTTP/2 streams share one underlying TCP congestion window' },
      },
    ],
    keyTakeaways: [
      { tr: 'Protobuf alan adlarını değil numaralı tag + Varint/ZigZag ikili kodlamasını gönderir.', en: 'Protobuf transmits field tag numbers + Varint/ZigZag bytes instead of field names.' },
      { tr: 'HTTP/2 tek TCP soketinde Stream ID çerçeveleriyle paralel akış ve HPACK başlık sıkıştırması sunar.', en: 'HTTP/2 multiplexes concurrent streams on one TCP socket with HPACK header compression.' },
      { tr: 'gRPC için Kubernetes’te L4 değil L7 yük dengeleme gerekir.', en: 'Multiplexed HTTP/2/gRPC requires Layer-7 (or client-side) load balancing across pods.' },
    ],
    codeSnippet: {
      language: 'protobuf',
      title: { tr: 'Protobuf Şeması & `reserved` Güvenliği', en: 'Protobuf Schema with `reserved` Field Tag' },
      code: `syntax = "proto3";
message TelemetryEvent {
  reserved 2; // Old field tag locked forever so binary decoders never misread data
  uint64 device_id = 1;  // Wire key: (1 << 3) | 0 (Varint)
  sint32 delta_c   = 3;  // ZigZag-encoded signed int for negative values
  string region    = 4;  // Wire key: (4 << 3) | 2 (Length-delimited)
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'HTTP/1.1 + JSON', en: 'HTTP/1.1 + JSON' },
      rightTitle: { tr: 'HTTP/2 + Protobuf (gRPC)', en: 'HTTP/2 + Protobuf (gRPC)' },
      rows: [
        {
          aspect: { tr: 'Veri Biçimi', en: 'Wire Encoding' },
          left: { tr: 'Tekrarlı ASCII alan adları & metin sayılar', en: 'Repeated ASCII field names & text numbers' },
          right: { tr: 'Tag numaraları + Varint/ZigZag ikili çerçeve', en: 'Numeric tags + Varint/ZigZag binary frames' },
        },
        {
          aspect: { tr: 'Bağlantı Çoklama', en: 'Connection Multiplexing' },
          left: { tr: 'Soket başına tek istek/yanıt (6 paralel TCP)', en: 'One request/response per socket (6 parallel TCP)' },
          right: { tr: 'Tek TCP’de 100+ paralel Stream ID akışı', en: '100+ parallel Stream IDs inside one TCP socket' },
        },
        {
          aspect: { tr: 'Yük Dengeleme & Kayıp', en: 'LB & Packet Loss' },
          left: { tr: 'L4 LB doğal dağıtır; ayrı TCP’ler izole', en: 'L4 LB balances naturally; TCP sockets stay isolated' },
          right: { tr: 'L7 LB gerekir; 1 TCP kaybı tüm akışları bekletir', en: 'Needs L7 LB; 1 lost TCP packet stalls all streams' },
        },
      ],
    },
  },
  {
    id: 'raft-log-compaction-snapshots',
    parentId: 'consensus-raft',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'Raft Anlık Görüntüleri, Günlük Sıkıştırma & `Pre-Vote` Bölünme Koruması',
      en: 'Raft Snapshots, Log Compaction & `Pre-Vote` Split Prevention',
    },
    shortSummary: {
      tr: 'Sonsuza kadar büyüyen Raft günlüğü nasıl kesilir, geride kalan düğüm nasıl yakalanır ve kopuk bir düğümün kümeyi bozması `Pre-Vote` ile nasıl önlenir?',
      en: 'Bounding infinite Raft logs with snapshots, catching up lagging followers via `InstallSnapshot`, and preventing term storms with `Pre-Vote`.',
    },
    tags: ['raft', 'snapshot', 'log-compaction', 'prevote', 'etcd', 'consensus', 'distributed'],
    intuition: {
      explanation: {
        tr: 'Raft konsensüs algoritması kümedeki tüm sunucuların aynı sırayla aynı işlemleri yürütmesini bir kayıt günlüğü (`log`) tutarak sağlar. Ancak çalışan bir `etcd` veya `CockroachDB` kümesinde aylar boyunca milyarlarca anahtar-değer değişikliği yaşandığında bu günlük sonsuza kadar büyürse hem disk dolar hem de yeniden başlayan bir düğümün baştan sona tüm geçmişi tek tek oynatması saatler sürer.\n\nOysa aynı anahtarın değeri bin kez güncellendiyse önemli olan ara adımların hepsi değil, yalnızca şu anki son durumdur. **Snapshot & Log Compaction (Anlık Görüntü & Günlük Sıkıştırma)** tam olarak bunu yapar: belirli bir noktaya kadar olan durumun temiz bir özet fotoğrafını diske alır ve o noktadan önceki eski günlük satırlarını güvenle çöpe atar.\n\nBir diğer sinsi sorun ise ağ kopmalarında yaşanır: ağdan izole olmuş tek bir azınlık düğümü lidere ulaşamadığı için sürekli seçim başlatıp dönem numarasını şişirir; ağ geri geldiğinde sırf dönem numarası daha büyük diye çalışan sağlıklı lideri görevden düşürüp kümede gereksiz kesinti yaratır.\n\n**`Pre-Vote`** mekanizması "gerçek seçimi başlatmadan önce çoğunluk beni seçmeye hazır mı?" diye yoklama yaparak yalnız kalmış düğümlerin kararlı kümeyi sarsmasını engeller.',
        en: 'Raft keeps distributed nodes in lockstep by recording every mutation in an ordered append-only log. Yet in a production `etcd` or `CockroachDB` cluster running for months, an append-only log would eventually fill every disk—and a rebooting replica replaying billions of historical edits from scratch could take hours to rejoin.\n\nFortunately, if one key was updated ten thousand times, only its latest state matters for future operations. **Log Compaction via Snapshots** freezes a clean point-in-time image of the state machine up to a committed index, saves that snapshot, and truncates all superseded log entries before it.\n\nA second real-world hazard hits during partial network partitions: an isolated node cannot hear heartbeats, so it repeatedly starts hopeless elections and increments its internal term counter into the thousands. The instant cables reconnect, its inflated term forces the healthy cluster leader to step down—causing needless failover stalls.\n\nThe **`Pre-Vote`** extension solves this by forcing a disconnected node to verify that a majority would actually vote for it before bumping the real election term or disrupting a healthy leader.',
      },
      analogy: {
        title: { tr: 'Banka Hesap Özeti Kesmek & Ön Yoklama Yapmak', en: 'Monthly Bank Balance Summary & Straw Poll' },
        story: {
          tr: 'Yıllardır her gün 5 TL yatırıp çektiysen, yeni gelen memura 10.000 eski dekontu okutmak yerine "31 Aralık itibarıyla bakiye 450 TL" deyip eski klasörleri arşive kaldırırsın (**Snapshot**). Odaya geç kalan biri "ben başkanım!" diye bağırmadan önce koridordan çoğunluğun yeni başkan isteyip istemediğini yoklar (**Pre-Vote**).',
          en: 'Instead of making a new teller replay 10,000 old slips, certify "Balance as of Dec 31: 450" and shred older receipts (**Snapshot**). And before calling a noisy re-election, ask the room quietly if anyone wants a new leader (**Pre-Vote**).',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Raft kümesinde her düğüm kendi yerel durum makinesini (`Key-Value` ağacı veya `SQL` deposu) bağımsız olarak diske **Snapshot** alır; böylece liderin tüm kümeyi durdurup koordinasyon yapmasına gerek kalmaz. Alınan snapshot içinde yalnızca iki kritik meta veri zorunludur: kapsadığı son günlük indeksi (**`lastIncludedIndex`**) ve o kaydın dönem numarası (**`lastIncludedTerm`**), ayrıca o andaki küme üyelik yapılandırması. Bu snapshot diske kalıcı yazıldığı anda düğüm `lastIncludedIndex` ve öncesindeki tüm günlük kayıtlarını güvenle budar (**Log Compaction**).\n\nEğer çok geride kalmış veya kümeye yeni katılmış bir takipçi düğüm (`Follower`), liderin artık silmiş olduğu eski bir günlük indeksini isterse lider normal `AppendEntries` RPC’si yerine **`InstallSnapshot` RPC** akışı başlatır. Snapshot boyutları yüzlerce megabayt veya gigabayt olabildiğinden bu aktarım tek bir RPC’ye sığdırılmaz; `offset` parçalara bölünerek akış halinde gönderilir, takipçi tüm parçaları alınca geçici dosyayı atomik biçimde değiştirir ve `lastIncludedIndex` sonrasındaki canlı günlük kayıtlarıyla yoluna devam eder. Ayrıca bir liderin disk I/O yükünü boğmamak için snapshot aralıkları düğümler arasında hafifçe kaydırılır (`jitter`), böylece tüm küme aynı saniye snapshot alıp yavaşlamaz.\n\n**`Pre-Vote`** (`Diego Ongaro’nun` tezindeki §9.6 uzantısı) ve **`CheckQuorum`** ise kısmi ağ bölünmelerindeki (**Asymmetric Partition**) kesintileri önler. Normal Raft’ta ağdan kopan tek bir düğüm sürekli `ElectionTimeout` yaşar, `currentTerm` değerini `1000`’lere fırlatır ve bağlantısı döndüğünde kümedeki gerçek lider onun yüksek `Term` mesajını görüp hemen `Follower` konumuna düşer. `Pre-Vote` etkinleştirildiğinde aday olmak isteyen düğüm kendi dönemini artırmadan önce `RequestVote(preVote=true, nextTerm = currentTerm + 1)` mesajı gönderir; sağlıklı liderden düzenli kalp atışı (`heartbeat`) almaya devam eden çoğunluk düğümleri (lider kira süresi içinde) bu isteğe **hayır** yanıtı verir ve izole düğüm gerçek seçimi başlatamaz.\n\nÜretimde liderin kilitlenmiş bir azınlığa takılıp hayalet okuma döndürmemesi için de **CheckQuorum** ile lider her seçim aralığında çoğunluktan yanıt alıp almadığını denetler ve yanıt yoksa kendiliğinden istifa eder; ayrıca okuma trafiğini log’a yazmadan hızlandırmak isteyen sistemler **ReadIndex** veya **Leader Lease** protokollerini kullanır.',
        en: 'Each Raft replica snapshots its own state machine independently—requiring zero cluster-wide pause or leader coordination. A valid snapshot records the state machine bytes alongside three essential metadata fields: **`lastIncludedIndex`**, **`lastIncludedTerm`**, and the active cluster membership configuration at that index. Once flushed durably to disk, the node truncates every log entry up to `lastIncludedIndex` (**Log Compaction**).\n\nWhenever a newly added or heavily lagging follower requests a `prevLogIndex` that the leader has already compacted away, the leader switches from `AppendEntries` to **`InstallSnapshot` RPC**. Because snapshots can span hundreds of megabytes, `InstallSnapshot` streams chunks with byte offsets; the follower commits the completed snapshot atomically, discards conflicting suffix entries, and resumes normal log replication past `lastIncludedIndex`. Operators stagger snapshot byte thresholds across nodes so all replicas never stall on heavy disk compaction simultaneously.\n\nThe **`Pre-Vote`** extension (Raft thesis §9.6) and **`CheckQuorum`** prevent isolated nodes from destabilizing healthy clusters during asymmetric partitions. Without `Pre-Vote`, a partitioned node repeatedly hits `ElectionTimeout`, increments `currentTerm` wildly, and forces the legitimate leader to step down the moment connectivity returns. With `Pre-Vote`, a candidate first sends a dry-run `RequestVote(preVote=true)` without bumping its persistent `currentTerm`; followers that still receive heartbeats from a valid leader within `ElectionTimeout` reject the pre-vote, neutralizing the disruption.\n\nComplementary **`CheckQuorum`** ensures an isolated old leader steps down automatically if it fails to reach a majority within an election window, while **`ReadIndex`** lets leaders serve linearizable reads without appending dummy log entries.',
      },
      complexityOrMetrics: {
        tr: 'Günlük disk boyutu sabit eşikle (`snapshotCount`, örn. `100.000` kayıt veya `128 MB`) sınırlanır; `InstallSnapshot` ağ aktarımı durum makinesi boyutu `O(StateSize)` ile orantılıdır.',
        en: 'Active log size remains bounded by a configurable compaction threshold (e.g., `100k` entries or `128 MB`); catch-up cost scales with `O(StateSize)` via chunked `InstallSnapshot`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Üretimdeki tüm Raft tabanlı motorlarda (`etcd`, `CockroachDB`, `TikV`, `HashiCorp Raft`) mutlaka **Log Compaction**, **Pre-Vote** ve **CheckQuorum** özelliklerini aktif tut.',
          en: 'Always enable **Snapshot Compaction**, **`Pre-Vote`**, and **`CheckQuorum`** on every production Raft engine (`etcd`, `CockroachDB`, `TikV`, `HashiCorp Raft`).',
        },
        avoidWhen: {
          tr: 'Sadece geliştirici testi için bile olsa uzun ömürlü kümelerde `snapshotCount` eşiğini sonsuz bırakma veya yalnızca ağ bağlantısı kesik düğümlerin yeniden eklenmesi için `InstallSnapshot` bant genişliğini sınırsız açık bırakma (canlı trafiği boğar).',
          en: 'Never leave compaction disabled on long-running clusters, and always rate-limit `InstallSnapshot` streaming bandwidth so a recovering node does not saturate NIC bandwidth for live writes.',
        },
      },
      tradeoffs: {
        tr: 'Çok sık snapshot almak disk I/O ve CPU yükünü artırır; çok seyrek almak ise disk şişmesine ve node yeniden başlarken uzun kurtarma sürelerine yol açar. `Pre-Vote` sağlıklı kümeyi korur ancak gerçek bir lider çöküşünde seçime 1 küçük ağ turu (~1–5 ms) ekler.',
        en: 'Aggressive snapshot thresholds burn disk I/O while sparse thresholds delay node restarts; `Pre-Vote` adds one tiny extra round-trip (~1–5 ms) during legitimate failovers in exchange for immunity to partition term storms.',
      },
      pitfall: {
        tr: '`etcd` içinde `snapshot-count` çok yüksek tutulmuşsa ve ağda kısa süreli kopmalar yaşanıyorsa `Pre-Vote` kapalı bir kümede izole kalan tek bir üye geri döndüğünde saatlerce süren ardışık lider değişimleri (**Leader Thrashing**) başlatabilir.',
        en: 'Running Raft without `Pre-Vote` lets a flapping, partitioned replica bump `currentTerm` sky-high and trigger cascading leader step-downs every time its network flaps.',
      },
    },
    examples: [
      {
        name: 'etcd (Kubernetes Control Plane)',
        category: 'Consensus KV Store',
        usage: {
          tr: 'Varsayılan olarak her 100.000 işlemde bir BoltDB/MVCC anlık görüntüsü alır, WAL günlüğünü budar ve `--pre-vote=true` ile çalışır.',
          en: 'Triggers periodic state snapshots (default `100,000` entries), truncates WAL segments, and runs `--pre-vote=true`.',
        },
        alternatives: [
          { name: 'CockroachDB / TiKV (Multi-Raft)', note: { tr: 'Her veri aralığı (Range/Region) için binlerce bağımsız küçük Raft grubu yönetir; yalnızca değişen aralıkların snapshot’ını aktarır.', en: 'Splits datasets into thousands of small Multi-Raft groups so snapshots remain tiny and fast.' } },
        ],
      },
      {
        name: 'HashiCorp Raft (Consul / Vault)',
        category: 'Consensus Library',
        usage: {
          tr: '`SnapshotInterval` ve `SnapshotThreshold` parametreleriyle periyodik dosya snapshot’ı alıp geride kalan düğümlere parça parça gönderir.',
          en: 'Streams chunked `InstallSnapshot` payloads for lagging Consul or Vault storage nodes.',
        },
      },
    ],
    prerequisites: ['consensus-raft'],
    crossLinks: [
      {
        targetId: 'wal-recovery',
        relation: { tr: 'Veritabanındaki Checkpoint + WAL kesme işlemiyle Raft’taki Snapshot + Log Compaction birebir aynı mekanizmadır', en: 'Database Checkpoints + WAL truncation mirror Raft Snapshots + Log Compaction directly' },
      },
      {
        targetId: 'distributed-cap',
        relation: { tr: '`Pre-Vote` ve `CheckQuorum`, ağ bölünmesi (P) yaşandığında Raft kümesinin tutarlılığını bozmadan gereksiz kesintiyi önler', en: '`Pre-Vote` and `CheckQuorum` harden Raft against disruptive partial network partitions' },
      },
    ],
    keyTakeaways: [
      { tr: 'Snapshot = `lastIncludedIndex` + `lastIncludedTerm` + durum makinesi; sonrası log budanır.', en: 'Snapshots record `lastIncludedIndex` + `lastIncludedTerm` + state, allowing safe log truncation.' },
      { tr: 'Lider çok geride kalan takipçiye eksik log yerine akışlı `InstallSnapshot` gönderir.', en: 'Lagging followers behind the compaction horizon catch up via chunked `InstallSnapshot` RPCs.' },
      { tr: '`Pre-Vote` izole düğümün sahte yüksek `Term` ile çalışan lideri devirmesini engeller.', en: '`Pre-Vote` stops partitioned nodes from inflating `currentTerm` and toppling healthy leaders.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Pre-Vote & Snapshot Sınır Kontrolü (Kavramsal)', en: 'Raft Pre-Vote Guard & Snapshot Compaction Check' },
      code: `function onPreVoteRequest(reqTerm: number, lastHeartBeatMs: number): boolean {
  const leaderAlive = Date.now() - lastHeartBeatMs < ELECTION_TIMEOUT_MS;
  if (leaderAlive) return false; // Protect active leader from partitioned nodes
  return reqTerm >= currentTerm + 1;
}
if (log.length > SNAPSHOT_THRESHOLD) compactLogUpTo(lastAppliedIndex);`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'log', label: { tr: 'Büyüyen Raft Günlüğü', en: 'Growing Raft Log' } },
        { id: 'snp', label: { tr: 'Snapshot (`lastIncludedIndex`)', en: 'Snapshot (`lastIncludedIndex`)' } },
        { id: 'cut', label: { tr: 'Eski Kayıtları Budama', en: 'Truncate Old Log' } },
        { id: 'ins', label: { tr: 'Gerideki Üyeye `InstallSnapshot`', en: 'Stream `InstallSnapshot`' } },
      ],
      edges: [
        { id: 'rf1', from: 'log', to: 'snp' },
        { id: 'rf2', from: 'snp', to: 'cut' },
        { id: 'rf3', from: 'snp', to: 'ins', label: { tr: 'takipçi çok gerideyse', en: 'if follower lags' } },
      ],
      steps: [
        {
          label: { tr: '1. Durum Fotoğrafı & Budama', en: '1. Snapshot & Compaction' },
          description: { tr: 'Durum makinesi diske özetlenir; önceki milyonlarca log satırı güvenle silinir.', en: 'State machine flushes to disk up to `lastIncludedIndex`, freeing millions of old log entries.' },
          activeNodeIds: ['log', 'snp', 'cut'],
          activeEdgeIds: ['rf1', 'rf2'],
        },
        {
          label: { tr: '2. Takipçiyi Yakalama', en: '2. Catching Up Followers' },
          description: { tr: 'Silinmiş indeksi isteyen takipçiye lider doğrudan `InstallSnapshot` akışı yollar.', en: 'Followers missing compacted entries receive a chunked `InstallSnapshot` transfer instead.' },
          activeNodeIds: ['snp', 'ins'],
          activeEdgeIds: ['rf3'],
        },
      ],
    },
  },
  {
    id: 'consistent-hashing-vnodes',
    parentId: 'consistent-hashing',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'Sanal Düğümler (VNodes) & Sınırlı Yüklü Tutarlı Hash',
      en: 'Virtual Nodes (VNodes) & Bounded-Load Consistent Hashing',
    },
    shortSummary: {
      tr: 'Klasik Consistent Hashing halkasındaki dengesiz dağılım ve sıcak anahtar (Hot Key) sorununu VNodes ve Google Bounded-Load ile çözme.',
      en: 'Fixing uneven key skew and viral hot keys on hash rings using Virtual Nodes and Google’s Bounded-Load Consistent Hashing.',
    },
    tags: ['consistent-hashing', 'vnodes', 'bounded-load', 'hot-key', 'cassandra', 'load-balancing'],
    intuition: {
      explanation: {
        tr: 'Tutarlı hash halkası (`Consistent Hashing`) bir sunucu eklendiğinde veya çöktüğünde yalnızca komşu verilerin yerini değiştirerek dev bir sıçramayı önler; ancak tek başına ham haliyle kullanıldığında can sıkıcı bir istatistik tuzağına düşer. Kümede yalnızca 5 veya 10 fiziksel sunucu varsa ve her birini daire üzerinde tek bir noktaya koyarsan, rastgele seçilen noktalar arasındaki mesafeler asla eşit olmaz: bir sunucu dairenin %40’ını sırtlarken şanslı bir komşusu yalnızca %5 yük alabilir.\n\nÜstelik bir sunucu çöktüğünde tüm yükü tek bir komşu devraldığı için o komşu da ağırlık altında devrilip **domino çöküşü** başlatabilir.\n\n**Sanal Düğümler (`VNodes`)** her fiziksel sunucuyu daire üzerinde tek bir nokta yerine 100 veya 200 küçük sanal parçaya dağıtarak bu dengesizliği neredeyse kusursuz eşitliğe çeker ve çöken bir sunucunun yükünü kümedeki tüm makinelere eşit paylaştırır.\n\nFakat bazen tek bir popüler video veya canlı maç anahtarı (**Hot Key**) tüm trafiğin yarısını tek başına çeker; buna karşı **Bounded-Load Consistent Hashing**, bir sunucunun kapasite sınırına ulaştığında taşan istekleri saat yönünde bir sonraki müsait komşuya aktarmasını sağlayarak hem tutarlılığı hem kararlılığı korur.',
        en: 'Basic consistent hashing keeps key movement minimal when servers join or leave, yet placing each physical server at only one point on the hash ring introduces a severe statistical flaw. With just 5 to 20 machines, random placement creates wildly uneven arc lengths: one unlucky server can inherit 35% of the ring while a neighbor handles only 6%.\n\nWorse still, when a single server crashes, 100% of its traffic lands on its immediate clockwise neighbor—often overloading that neighbor and triggering a **cascading failure** across the entire ring.\n\n**Virtual Nodes (`VNodes`)** fix both problems by representing each physical machine as 100–200 scattered tokens around the circle. Statistically, interleaving hundreds of small slices smooths key distribution variance dramatically, and a crash spreads the lost machine’s load evenly across every surviving server—while naturally letting beefier machines hold proportionally more tokens.\n\nEven with VNodes, a single viral celebrity post or cache key (**Hot Key**) can still hammer one owner node past collapse; **Bounded-Load Consistent Hashing** places an upper cap on each server’s active load and spills excess requests to the next node clockwise.',
      },
      analogy: {
        title: { tr: 'Tek Büyük Tezgâh vs Pazarın Her Yerine Dağılmış 100 Küçük Stant', en: 'One Big Booth vs 100 Scattered Micro-Stalls' },
        story: {
          tr: 'Bir dükkânı pazarda tek noktaya koyarsan kapı önü sıkışabilir; aynı dükkânın 100 küçük numarasını dairenin dört bir yanına serpersen (**VNodes**) hem müşteri eşit dağılır hem biri kapandığında diğer 9 tüm yükü bölüşür. Bir stant yine de taşarsa (**Bounded Load**) sıra otomatik yan boş standa kayar!',
          en: 'Giving one vendor 100 scattered stall numbers (**VNodes**) guarantees uniform foot traffic and spreads cleanup evenly if someone closes. If one viral item overflows a stall (**Bounded Load**), overflow guests step straight to the next stall clockwise.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Tek token’lı klasik halkada `N` düğüm arasındaki standart sapma çok yüksektir (`O(1/√1)` ~%40–100 sapma). Her fiziksel sunucuya `v` adet sanal düğüm (`hash("nodeA#0") ... hash("nodeA#199")`) atandığında düğüm başına düşen toplam yay uzunluğu ortalamaya yaklaşır ve standart sapma **`~1/√v`** oranında düşer (`v = 200` için ~%7 civarına iner). Ayrıca heterojen donanımlarda `32 GB` bellekli makineye `100 VNode`, `64 GB`’lık makineye `200 VNode` verilerek ağırlıklı kapasite dağılımı zahmetsizce sağlanır. Dağıtık veritabanlarında (`Cassandra`, `DynamoDB`) VNodes sayısını aşırı büyük seçmek (örneğin `1024`) ise küme üyelik dedikodu (**Gossip**) durumunu ve aralık tamiri (**Anti-Entropy Repair**) alt aralık sayısını şişirir; bu yüzden modern `Cassandra 4+` sürümlerinde `num_tokens: 16` ile `64` arası dengeli değerler tercih edilir.\n\nYönlendirici veya önbellek katmanında halka araması için tüm VNode pozisyonları sıralı bir dizide tutulup **Binary Search** (`O(log(N × v))`) yapılır; eğer `Jump Consistent Hash` veya Google’ın **Maglev Hashing** algoritması (`O(1)` lookup tablosu) kullanılırsa arama maliyeti tek dizi indekslemesine kadar iner, ancak Maglev veya JumpHash düğüm kimliklerini keyfi metin yerine ardışık tam sayılarla sınırlayabilir.\n\n**Bounded-Load Consistent Hashing** (Mirrokni, Thorup ve Zadimoghaddam — Vimeo ve HAProxy tarafından üretime alınmıştır) ise yalnızca veri yerleşimini değil anlık iş yükünü de halkaya katar. Sistem kümedeki ortalama yükü hesaplayıp buna bir denge katsayısı `c` (örneğin `c = 1.25`) çarparak her sunucu için `cap = ceil(c × total_load / N)` tavanı belirler. Bir istek hash halkasında normal sahibi `S1`’e yöneldiğinde `S1`’in aktif yükü `cap` sınırının altındaysa istek `S1`’e gider; eğer bir **Hot Key** yüzünden `S1` tavanına ulaşmışsa yönlendirici halkada saat yönünde ilerleyerek `load < cap` olan ilk sunucuyu (`S2`) seçer. Böylece normal trafikte önbellek isabet oranı (**Cache Hit Ratio**) %99+ korunurken, ani viral trafik patlamasında hiçbir düğüm %100 CPU’ya vurup çökmez.',
        en: 'On a naive single-token ring, arc-length standard deviation across `N` nodes stays high—leaving some nodes carrying double or triple the average key count. Assigning `v` **Virtual Nodes (`VNodes`)** per physical server (`hash("nodeA#0") ... hash("nodeA#v-1")`) reduces variance proportionally to **`1/√v`** (around ~7% at `v = 200`) and allows trivial heterogeneous weighting—giving a 2× larger host 2× more tokens. In stateful databases like Apache Cassandra, pushing `VNodes` too high (e.g., `256–1024`) inflates Gossip metadata and fragments token ranges during backups and streaming repairs, which is why modern `Cassandra 4+` defaults to `num_tokens: 16–64`.\n\nRouters typically locate the clockwise owner using **Binary Search** over the sorted token array in `O(log(N × v))` time, while edge proxies needing wire-speed lookups use Google’s **Maglev Hashing** (`O(1)` fixed permutation table lookup with minimal disruption on server churn).\n\nYet VNodes alone cannot protect a stateless cache or proxy tier when one viral **Hot Key** sends 40% of all cluster traffic to a single owner. **Bounded-Load Consistent Hashing** (pioneered by Google researchers and deployed in **Vimeo** and **HAProxy**) solves hot keys by computing a global load cap `cap = ceil(c × total_active_requests / N)` for a slack factor `c` (typically `1.25` to `1.5`). Requests follow consistent hashing to their primary target `S1` whenever `S1.load < cap`; the instant a hot key pushes `S1` to `cap`, overflow requests step clockwise around the ring to the first server below `cap`. Normal keys retain high **Cache Hit Ratios**, while viral spikes spill gracefully without melting any individual server.',
      },
      complexityOrMetrics: {
        tr: 'VNode arama: `O(log(N × v))` (Binary Search); yük varyansı `~1/√v` ile azalır; Bounded-Load’da taşma faktörü `c = 1.25` seçildiğinde hiçbir sunucu ortalamanın %125’inden fazla yük almaz.',
        en: 'VNode lookup: `O(log(N × v))` via binary search; variance shrinks as `~1/√v`; Bounded-Load with `c = 1.25` caps any server’s active load to at most 125% of cluster mean.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Dağıtık önbellek ve durumlu parçalama (Cassandra, Memcached/Twemproxy, Envoy Ring Hash) katmanlarında dengeli dağılım için **VNodes**, viral tekil anahtar patlamalarına açık CDN/video önbellek vekillerinde **Bounded-Load** kullan.',
          en: 'Use **VNodes** across distributed caches and sharded databases (`Cassandra`, `DynamoDB`, Envoy Ring Hash), and enable **Bounded-Load** in CDN/cache proxies exposed to viral hot keys.',
        },
        avoidWhen: {
          tr: 'Durumlu yazma/veritabanı katmanında (ör. birincil yazma shard’ı) keyfi saat yönü taşması yapma! Bounded-Load salt-okunur önbellek veya durumsuz worker’lar içindir; yazma verisi ikinci sunucuya taşarsa Split-Brain/tutarsız veri doğar.',
          en: 'Never apply Bounded-Load clockwise spillover to authoritative write shards—spillover replicates or splits state, so reserve Bounded-Load strictly for caches, read replicas, or stateless routing.',
        },
      },
      tradeoffs: {
        tr: 'Yüksek VNode sayısı dağılımı kusursuzlaştırır ama arama dizisini ve küme dedikodu boyutunu büyütür; Bounded-Load ise hot key kaynaklı çökmeyi önlerken yalnızca taşan istekler için küçük bir ikincil önbellek kopyası üretir.',
        en: 'More VNodes improve balance at the expense of larger lookup tables and Gossip state; Bounded-Load prevents hot-key meltdowns by trading a modest amount of duplicate cache warming on spillover nodes.',
      },
      pitfall: {
        tr: 'Tüm VNode’lar açıkken bile birden fazla proxy örneğinin farklı sırada `nodes` listesi okuması veya Bounded-Load `cap` değerini `1.0` gibi sıfır toleransla ayarlamak; bu durumda en ufak dalgalanmada istekler tüm halkada rastgele savrulur ve önbellek isabet oranı çöker.',
        en: 'Setting Bounded-Load’s slack factor `c` too close to `1.0` causes constant clockwise spillover on minor jitter, destroying cache locality across the whole ring.',
      },
    },
    examples: [
      {
        name: 'Vimeo & HAProxy (`balance consistent` + `hash-balance-factor`)',
        category: 'Edge Caching & LB',
        usage: {
          tr: 'Popüler bir video CDN’e vurduğunda Bounded-Load (`c = 1.25`) sayesinde önbellek hit oranını koruyarak taşan trafiği komşulara akıtır.',
          en: 'Protects cache backends from viral video hot keys by capping per-node load via `hash-balance-factor` (125%).',
        },
        alternatives: [
          { name: 'Google Maglev Hashing', note: { tr: 'Çok yüksek hızlı `O(1)` arama tablosu kullanan, minimal bozulmalı L4 yük dengeleyici hash algoritması.', en: 'Builds an `O(1)` lookup table offering near-consistent hashing at wire-speed packet rates.' } },
          { name: 'Rendezvous Hashing (HRW)', note: { tr: 'Halka tutmadan her düğüm için `hash(key, node)` skorlayıp en büyüğünü seçer; küçük kümelerde VNode gerektirmez.', en: 'Highest Random Weight hashing eliminates rings and VNodes altogether for small server pools.' } },
        ],
      },
      {
        name: 'Apache Cassandra (`num_tokens`)',
        category: 'Distributed Database',
        usage: {
          tr: 'Her fiziksel veritabanı düğümüne çoklu VNode token’ı vererek hem veri dağılımını dengeler hem yeni düğüm eklendiğinde tüm kümeden paralel veri akışı sağlar.',
          en: 'Assigns multiple VNode tokens per node so rebuilds and new nodes stream partitions evenly from the entire cluster.',
        },
      },
    ],
    prerequisites: ['consistent-hashing', 'hash-tables'],
    crossLinks: [
      {
        targetId: 'sharding-replication',
        relation: { tr: 'VNodes veritabanı shard’larının yeni eklenen fiziksel düğümlere pürüzsüz aktarılmasını sağlar', en: 'VNodes enable smooth rebalancing of database shards as cluster capacity scales' },
      },
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Bounded-Load Consistent Hashing, önbellek yakınlığı (affinity) ile aktif kuyruk yük dengelemesini birleştirir', en: 'Bounded-Load blends cache affinity with queue-aware load balancing' },
      },
    ],
    keyTakeaways: [
      { tr: 'Tek token’lı halka dengesizdir ve düğüm çöküşünde tek komşuyu devirir; VNodes varyansı `1/√v` ile düşürür.', en: 'Single-token rings skew heavily; VNodes scatter ownership evenly and spread failure recovery.' },
      { tr: 'Cassandra gibi durumlu DB’lerde aşırı VNode (`>256`) Gossip ve repair yükünü büyütür (`16–64` dengelidir).', en: 'Keep stateful DB VNodes moderate (`16–64`) to avoid Gossip and range-repair bloat.' },
      { tr: 'Bounded-Load (`c = 1.25`), viral Hot Key yükünü komşu önbelleğe taşırarak düğüm erimesini engeller.', en: 'Bounded-Load (`c = 1.25`) spills viral Hot Key excess clockwise before any single server melts.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Bounded-Load Consistent Hashing Seçimi', en: 'Bounded-Load Ring Lookup' },
      code: `function pickBoundedNode(keyHash: number, ring: RingEntry[], totalLoad: number, nodes: number): string {
  const cap = Math.ceil((1.25 * (totalLoad + 1)) / nodes);
  let idx = lowerBound(ring, keyHash);
  for (let i = 0; i < ring.length; i++) {
    const candidate = ring[(idx + i) % ring.length].nodeId;
    if ((activeLoad.get(candidate) ?? 0) < cap) return candidate;
  }
  return ring[idx % ring.length].nodeId;
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Temel Halka (1 Token / Düğüm)', en: 'Basic Ring (1 Token / Node)' },
      rightTitle: { tr: 'VNodes + Bounded-Load', en: 'VNodes + Bounded-Load' },
      rows: [
        {
          aspect: { tr: 'Anahtar Dağılımı', en: 'Key Balance' },
          left: { tr: 'Az düğümde %40+ dengesiz dilim sapması', en: 'Severe arc-length skew on small clusters' },
          right: { tr: '100+ VNode ile ~%7 altı homojen dağılım', en: 'Tight uniform balance (`~1/√v` variance)' },
        },
        {
          aspect: { tr: 'Düğüm Çöküşü', en: 'Node Failure Impact' },
          left: { tr: 'Tüm yük tek komşuya biner (Domino riski)', en: '100% dumps onto one neighbor (cascade risk)' },
          right: { tr: 'Kayıp yük kümedeki tüm üyelere eşit dağılır', en: 'Lost slices distribute across all survivors' },
        },
        {
          aspect: { tr: 'Viral Hot Key', en: 'Viral Hot Key' },
          left: { tr: 'Tek sahibi %100 CPU ile kilitlenir', en: 'Single owner saturates and crashes' },
          right: { tr: '`cap` aşılınca saat yönü komşuya taşar', en: 'Excess spills clockwise above `1.25×` cap' },
        },
      ],
    },
  },
  {
    id: 'work-stealing-schedulers',
    parentId: 'futex-spinlock',
    pillarId: 'os',
    depth: 5,
    title: {
      tr: 'İş Çalan Çalışma Zamanı Zamanlayıcıları (`Go GMP`, `Tokio` & Çift Uçlu Kuyruklar)',
      en: 'Work-Stealing Runtime Schedulers (`Go GMP`, `Tokio` & Double-Ended Deques)',
    },
    shortSummary: {
      tr: 'Milyonlarca goroutine veya async görevin çekirdeğe inmeden kullanıcı alanında çekirdekler arası nasıl dengelendiği.',
      en: 'How Go (`GMP`) and Rust (`Tokio`) schedule millions of lightweight tasks in user space using lock-free Chase-Lev work-stealing deques.',
    },
    tags: ['work-stealing', 'go-gmp', 'tokio', 'goroutine', 'deque', 'scheduler', 'concurrency'],
    intuition: {
      explanation: {
        tr: 'Go’da yüz binlerce `goroutine` ya da Rust `Tokio`’da on binlerce `async` görev başlattığında, işletim sistemi bunların her birini doğrudan yönetseydi yalnızca kilit çekişmesi ve bağlam değiştirme maliyeti tüm işlemciyi bitirirdi. Bunun yerine dil çalışma zamanı az sayıda işletim sistemi iş parçacığı açar ve milyonlarca hafif görevi kendi içindeki özel bir **kullanıcı alanı zamanlayıcısıyla** bu çekirdeklere paylaştırır.\n\nEğer tüm görevler tek bir merkezi sıraya koyulsaydı, boşalan her çekirdek aynı kilitli kuyruğa saldıracağı için iş dağılımının kendisi büyük bir darboğaza dönüşürdü. Bunun yerine her işlemci çekirdeğine kendi özel küçük çalışma sırası verilir: kendi sırasına yeni görev ekleyip kendi sırasından iş alırken neredeyse kimseyle çakışmaz.\n\nPeki 1 numaralı çekirdek kendi sırasındaki tüm görevleri bitirip boşta kalırken 2 numaralı çekirdeğin önünde hâlâ 500 görev bekliyorsa ne olur? **İş Çalma (`Work-Stealing`)** tam burada devreye girer: boşta kalan çekirdek uyumak yerine rastgele başka bir çekirdeğin sırasına bakar ve onun kuyruğunun en arkasındaki bekleyen işlerin yarısını sessizce kendi kuyruğuna çeker.\n\nBu sayede hem aynı çekirdekte az önce oluşturulan sıcak görevler önbellekten hızla işlenir hem de hiçbir çekirdek diğeri yük altında ezilirken boş yatmaz.',
        en: 'When a Go service launches two hundred thousand goroutines or Rust’s `Tokio` drives tens of thousands of async tasks, letting the OS kernel schedule each one directly would crush CPUs under context-switching and memory overhead. Instead, language runtimes spawn one OS thread per physical core and run an ultra-fast **user-space scheduler** to multiplex millions of tiny tasks across them.\n\nPutting every task into one global queue would fail just as badly: every core finishing a task would fight over the exact same mutex just to pop its next job. Giving each core its own private local queue eliminates that bottleneck—cores push and pop from their own queues with almost zero coordination.\n\nStill, isolated queues create a new hazard: Core 1 might drain all its work and sit idle while Core 2 has 500 heavy tasks piled up. **Work-Stealing** solves that imbalance dynamically: whenever a worker runs dry, instead of sleeping immediately, it peeks into a randomly chosen peer’s queue and steals half of the tasks waiting at the far back end.\n\nThis design keeps hot newly spawned subtasks right on the same CPU cache while guaranteeing that idle cores automatically rescue overloaded neighbors.',
      },
      analogy: {
        title: { tr: 'Kendi Yığınından Çalışan ve Komşunun Altından Dosya Alan Kasiyerler', en: 'Cashiers Working Their Top Pile & Stealing From the Bottom' },
        story: {
          tr: 'Her kasiyer kendi masasının önündeki en yeni fişi üstten alıp hızlıca keser; ama kendi masası boşalan kasiyer elini kolunu bağlayıp oturmaz, yanındaki kalabalık kasanın en arkasında bekleyen fişlerin yarısını alıp kendi masasına geçirir!',
          en: 'Each clerk works from the top of their own fresh tray so warm papers stay right in front of them; any clerk whose tray runs empty quietly grabs half of the oldest files from the back of a busy colleague’s stack.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Go çalışma zamanının **`GMP` modeli** üç varlığı birbirinden ayırır: **`G`** (kendi `2 KB` büyüyebilen yığınıyla hafif `Goroutine`), **`M`** (işletim sisteminin gerçek `OS Thread`’i) ve **`P`** (sayısı `GOMAXPROCS` kadar olan, yerel `256` elemanlı kilitsiz çalıştırma kuyruğu `runq` ve bellek önbelleği `mcache` taşıyan mantıksal işlemci). Bir `M` yalnızca bir `P`’yi elinde tuttuğunda Go kodu çalıştırabilir. Eğer çalışan bir `G` bloklayıcı bir dosya/CGO sistem çağrısı yaparsa `M` çekirdekte uyuyakalır, ancak Go runtime anında o `P`’yi uyuyan `M`’den ayırıp (**Handoff**) başka bir boş `M`’e devreder; böylece tek bir bloklayıcı syscall diğer 255 goroutine’i rehin almaz. Ağ soketi (`netpoller`) bekleyen `G`’ler ise ayrı iş parçacığı yakmadan `epoll`/`kqueue` üzerinde park edilir.\n\nBu zamanlayıcıların kalbindeki veri yapısı **Chase-Lev Lock-Free Work-Stealing Deque** (çift uçlu kuyruk) tasarımıdır. Yerel sahip olan işçi kendi kuyruğunun **Head/Bottom** ucundan **LIFO** (Son Giren İlk Çıkar) düzeniyle `push` ve `pop` yapar; bu sayede `spawn` edilen taze alt görev büyük olasılıkla aynı çekirdeğin **L1/L2 CPU Cache**’inde sıcak verilerle hemen işlenir. Go ve Tokio ayrıca "tek görev sürekli kendi yavrularını itip yaşlı görevleri aç bırakmasın" diye doğrudan bir sonraki çalıştırılacak tek bir **`runnext` / LIFO slotu** tutup kuyruk dolunca fazlasını küresel kuyruğa taşır.\n\nKuyruğu boşalan bir işçi (`P` / Tokio worker) sırasıyla önce birkaç turda bir küresel kuyruğa bakar (açlığı önlemek için—Go’da her **61** zamanlayıcı turunda bir `globrunq` kontrolü vardır), ardından ağ yoklayıcısını (`netpoller` / `epoll`) kontrol eder ve hâlâ iş yoksa rastgele bir kurban işçinin kuyruğunun **Tail/Top** ucundan tek bir atomik `CAS` (Compare-And-Swap) ile **FIFO** sırasıyla bekleyen işlerin **yarısını çalar**. Çalan tarafın kuyruk başından, kurbanın kuyruk sonundan çalışması iki işçinin yalnızca kuyrukta son **1 eleman** kaldığında rekabete girmesini sağlar; Go’nun ayrıca `Go 1.14`’ten itibaren sinyal (`SIGURG`) tabanlı **Asynchronous Preemption** kullanması da sonsuz döngüye yakın CPU hesaplamalarının bir çekirdeği sonsuza dek kilitlemesini önler.',
        en: 'Go’s **`GMP` scheduler** decouples three entities: **`G`** (`Goroutine`, starting with a tiny `2 KB` growable stack), **`M`** (`Machine`, an actual OS kernel thread), and **`P`** (`Processor`, a logical scheduling context capped by `GOMAXPROCS` owning a `256`-slot local run queue and per-core allocator cache `mcache`). An `M` must hold a `P` to execute Go code; whenever a `G` enters a blocking OS syscall like disk I/O or `cgo`, the runtime performs a **Handoff**—detaching `P` from the sleeping `M` and pairing it with a standby `M` so the remaining tasks keep running without stalling the core. Network waits bypass OS threads altogether via the `epoll`/`kqueue`-backed `netpoller`.\n\nAt the heart of Go, Rust’s **Tokio**, Java’s **ForkJoinPool**, and **Rayon** lies a **Chase-Lev Lock-Free Work-Stealing Deque** (or fixed-ring atomic deque). The owning worker pushes and pops its own end in **LIFO** order—preserving **L1/L2 CPU cache locality** for newly spawned subtasks—while maintaining a single one-slot `runnext` fast path. To guarantee fairness and prevent starvation of older jobs, Go checks the mutex-protected **Global Run Queue** once every **61** scheduler ticks.\n\nWhen a worker drains its local queue, the global queue, and `netpoller`, it picks a victim peer at pseudorandom and steals **half** of the oldest tasks from the *opposite* end (**FIFO**) using a single atomic `CAS` (`Compare-And-Swap`). Operating from opposite ends means owner and thief never contend unless only **1 task** remains in the queue. Since Go `1.14`, **Asynchronous Preemption** (`SIGURG` signals) ensures tight CPU-bound loops yield after ~10 ms rather than starving peer tasks on the same `P`.',
      },
      complexityOrMetrics: {
        tr: 'Yerel LIFO `push`/`pop` neredeyse `0` çekişmeyle ~10–30 nanosaniye sürer; iş çalma yalnızca işçi boş kaldığında `O(1)` veya yarım yığın aktarımı olarak tetiklenir.',
        en: 'Local LIFO push/pop executes in ~10–30 ns with zero lock contention; stealing activates only when a worker runs empty, transferring half a victim’s queue.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek eşzamanlıklı ağ servisleri, mikro görev paralelliği (Rayon paralel iteratörleri, ForkJoin) ve binlerce I/O bekleyen isteği az sayıda çekirdekte yönetmek için Go `GMP` veya `Tokio` iş çalan zamanlayıcılarını kullan.',
          en: 'Rely on work-stealing runtimes (`Go`, `Tokio`, `Rayon`, Java `ForkJoinPool`) for high-concurrency I/O services and recursive divide-and-conquer CPU parallelism.',
        },
        avoidWhen: {
          tr: '`Tokio` gibi asenkron iş çalan bir yürütücü içinde `.await` noktası olmayan uzun (milisaniyelik) senkron CPU hesaplaması veya `std::thread::sleep` çalıştırma! Görevleri bloke etmek o işçi thread’i dondurur—bunun için `spawn_blocking` veya ayrı CPU havuzu kullan.',
          en: 'Never run multi-millisecond synchronous CPU loops or blocking file/sleep calls directly inside an async `Tokio` task; offload them to `spawn_blocking` so worker threads never stall.',
        },
      },
      tradeoffs: {
        tr: 'İş çalma hem yüksek önbellek yakınlığı hem de otomatik yük dengelemesi sunar; ancak kuyrukta görevler çekirdekler arası sık çalınırsa L1/L2 önbellek sıçraması (Cache Ping-Pong) artar ve CPU yoğun senkron kütüphaneler async zamanlayıcıları bozabilir.',
        en: 'Work-stealing maximizes utilization and cache warmth automatically, yet frequent cross-core steals hurt L1/L2 locality and blocking syscalls inside non-preemptive async executors can starve peer tasks.',
      },
      pitfall: {
        tr: 'Rust `Tokio`’da `async fn` içinde `std::sync::Mutex` kilidini `.await` boyunca elinde tutmak veya ağır bir video/JSON şifrelemesini `tokio::spawn` içine gömmek! Aynı worker üzerindeki yüzlerce masum HTTP isteğinin gecikmesi aniden saniyelere fırlar.',
        en: 'Holding a blocking `std::sync::Mutex` across `.await` or running heavy CPU work inside `tokio::spawn` freezes the entire worker thread and spikes tail latency for unrelated tasks!',
      },
    },
    examples: [
      {
        name: 'Go Runtime (`GMP` Scheduler)',
        category: 'Language Runtime',
        usage: {
          tr: '`GOMAXPROCS` kadar `P` ile `256` elemanlı yerel kuyruklar, her 61 tick’te global kuyruk kontrolü ve `SIGURG` ön alımı uygular.',
          en: 'Schedules goroutines across `P` contexts with `256`-entry local queues, global fairness checks every 61 ticks, and `SIGURG` preemption.',
        },
        alternatives: [
          { name: 'Rust Tokio Multi-Threaded Runtime', note: { tr: 'Her işçi çekirdekte kilitsiz 256’lık yerel kuyruk + LIFO slotu ve `epoll`/`kqueue`/`IOCP` sürücüsü işletir.', en: 'Runs lock-free `256`-slot local task queues with a LIFO slot alongside an integrated reactor.' } },
          { name: 'Thread-per-Core (`Seastar` / `Glommio`)', note: { tr: 'Hiç iş çalmayan (**Share-Nothing**) mimari; her çekirdek kendi verisini ve belleğini asla paylaşmadan işler (ScyllaDB).', en: 'Shared-nothing alternative avoiding cross-core steals completely for ultra-low tail latency (e.g., ScyllaDB).' } },
        ],
      },
      {
        name: 'Java `ForkJoinPool` & Rust `Rayon`',
        category: 'Parallel Compute',
        usage: {
          tr: 'Böl-ve-feth et algoritmalarını Chase-Lev kuyruklarıyla tüm CPU çekirdeklerine otomatik dağıtır.',
          en: 'Balances recursive divide-and-conquer parallel workloads across cores using Chase-Lev deques.',
        },
      },
    ],
    prerequisites: ['futex-spinlock', 'cpu-scheduling'],
    crossLinks: [
      {
        targetId: 'false-sharing-padding',
        relation: { tr: 'Kilitsiz kuyrukların `head` ve `tail` atomik indeksleri aynı 64B önbellek satırına düşmesin diye Cache Line Padding ile ayrılır', en: 'Work-stealing deque `head` and `tail` atomics must be cache-line padded to prevent False Sharing' },
      },
      {
        targetId: 'epoll-kqueue-reactor',
        relation: { tr: 'Go `netpoller` ve Tokio I/O sürücüsü park edilmiş görevleri `epoll`/`kqueue` olaylarıyla uyandırıp yerel kuyruğa iter', en: 'Both Go’s `netpoller` and Tokio wake parked tasks via `epoll`/`kqueue` before pushing them onto worker queues' },
      },
    ],
    keyTakeaways: [
      { tr: 'Her çekirdek kendi ucundan **LIFO** çalışır (sıcak L1/L2 cache); boşalan işçi kurbanın arkasından **FIFO** yarısını çalar.', en: 'Owners push/pop **LIFO** for CPU cache locality; idle thieves steal half from the **FIFO** back.' },
      { tr: 'Go `GMP` bloke olan `M`’den `P`’yi ayırır; Rust `Tokio` ise bloke işleri `spawn_blocking` havuzuna ister.', en: 'Go hands off `P` on blocking syscalls, whereas async executors like `Tokio` require `spawn_blocking` for blocking work.' },
      { tr: 'Adalet için periyodik global kuyruk denetimi (Go’da her 61 turda bir) açlığı önler.', en: 'Periodic global-queue polls (every 61 ticks in Go) prevent older tasks from starving.' },
    ],
    codeSnippet: {
      language: 'rust',
      title: { tr: 'Tokio İş Çalan Yürütücüde Doğru CPU Devri', en: 'Avoiding Worker Starvation in Tokio Work-Stealing Pool' },
      code: `// BAD: starves every other async task scheduled on this worker thread
// let hash = expensive_argon2_hash(&password);

// GOOD: keeps work-stealing async workers responsive for network I/O
let hash = tokio::task::spawn_blocking(move || expensive_argon2_hash(&password)).await?;`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'gl', label: { tr: 'Global Kuyruk (61 turda 1)', en: 'Global Queue (1 in 61)' } },
        { id: 'p1', label: { tr: 'İşçi 1 Yerel Kuyruk (LIFO)', en: 'Worker 1 Deque (LIFO)' } },
        { id: 'p2', label: { tr: 'İşçi 2 (Boşta)', en: 'Worker 2 (Idle)' } },
        { id: 'st', label: { tr: 'Kuyruk Sonundan Yarısını Çal (FIFO)', en: 'Steal Half from Tail (FIFO)' } },
      ],
      edges: [
        { id: 'ws1', from: 'gl', to: 'p1' },
        { id: 'ws2', from: 'p2', to: 'st' },
        { id: 'ws3', from: 'p1', to: 'st', label: { tr: 'CAS ile yarısı', en: 'half via CAS' } },
      ],
      steps: [
        {
          label: { tr: '1. Yerel Sıcak Çalışma', en: '1. Local Cache-Warm Execution' },
          description: { tr: 'İşçi 1 kendi kuyruğunun başından LIFO çekip sıfır kilitle hızlıca işler.', en: 'Worker 1 pops tasks LIFO from its own deque end with zero locks and warm CPU caches.' },
          activeNodeIds: ['gl', 'p1'],
          activeEdgeIds: ['ws1'],
        },
        {
          label: { tr: '2. Boşta Kalınca Çalma', en: '2. Steal When Idle' },
          description: { tr: 'Boşalan İşçi 2, İşçi 1’in arka ucundan en eski görevlerin yarısını atomik olarak alır.', en: 'Idle Worker 2 atomically steals half of the oldest tasks from the tail of Worker 1’s deque.' },
          activeNodeIds: ['p2', 'st', 'p1'],
          activeEdgeIds: ['ws2', 'ws3'],
        },
      ],
    },
  },
  {
    id: 'xdp-kernel-bypass',
    parentId: 'ebpf-observability',
    pillarId: 'os',
    depth: 5,
    title: {
      tr: 'eXpress Data Path (`XDP`) & Çekirdek-Atlayan Hat Hızı Paket İşleme',
      en: 'eXpress Data Path (`XDP`) & Kernel-Bypass Line-Rate Packet Processing',
    },
    shortSummary: {
      tr: 'Paket daha Linux ağ yığınına bile girmeden saniyede on milyonlarca paketi NIC sürücüsünde nasıl ayıklar veya kullanıcı alanına geçiririz?',
      en: 'Dropping, forwarding, or bypassing 10+ Mpps right inside the NIC driver before Linux even allocates an `sk_buff`.',
    },
    tags: ['xdp', 'ebpf', 'dpdk', 'af_xdp', 'networking', 'ddos', 'kernel-bypass'],
    intuition: {
      explanation: {
        tr: 'Standart Linux ağ yığını, normal sunucu uygulamaları için olağanüstü esnek ve güvenilir olacak biçimde tasarlanmıştır: ağ kartından gelen her bir paket için bellekten karmaşık bir paket nesnesi ayırır, güvenlik duvarı kurallarından geçirir, yönlendirme tablolarına bakar ve nihayet soket tamponuna bırakır. Saniyede yüz bin paket işlerken bu adımlar sorunsuz akar; ancak 100 Gbps bir ağ kartına saniyede 50 milyon küçük DDoS saldırı paketi çarptığında işlemci tek bir kullanıcı isteğini bile göremeden yalnızca bu paket nesnelerini yaratıp silerken boğulur.\n\n**Çekirdek Atlama (`Kernel Bypass` — örneğin `DPDK`)** yaklaşımları ağ kartını Linux’tan tamamen koparıp ham paket halkalarını doğrudan kullanıcı alanındaki bir programa verir ve olağanüstü hızlara ulaşır; fakat karşılığında tüm standart Linux ağ araçlarını, soketlerini ve çekirdek güvenliğini kaybedersin.\n\n**`XDP` (eXpress Data Path)** ise iki dünyayı dahice birleştirir: yazdığın eBPF programı paketi daha Linux ağ yığını hiçbir ağır bellek nesnesi ayırmadan **doğrudan ağ kartı sürücüsünün ilk giriş kapısında** yakalar.\n\nÇöpe atılacak DDoS paketini kapıdan içeri sokmadan anında silerken, meşru trafiği eksiksiz biçimde standart Linux TCP/IP yığınına geçirir ya da `AF_XDP` üzerinden sıfır-kopyalamayla kullanıcı alanına aktarır.',
        en: 'Linux’s general-purpose networking stack is remarkably capable: for every packet arriving off the wire, it allocates a rich tracking structure, runs firewall hooks, evaluates routing tables, and queues bytes onto sockets. At hundreds of thousands of packets per second, that overhead is invisible; yet when a 100 Gbps link gets slammed by 50 million tiny flood packets per second, CPUs burn out simply allocating and freeing packet descriptors before any application reads a byte.\n\nFull **Kernel-Bypass** frameworks like **`DPDK`** fix this by ripping the network card away from Linux completely and polling hardware queues directly in User Space—hitting wire speed, at the heavy cost of losing Linux sockets, `ip`/`tcpdump` tooling, and OS isolation.\n\n**`XDP` (eXpress Data Path)** strikes a brilliant middle ground inside Linux: a verifier-checked eBPF hook inspects raw packet frames **inside the NIC driver**, *before* the kernel allocates heavyweight tracking structures.\n\nBad DDoS packets get dropped right at the doorway at tens of millions of packets per second, while normal traffic flows seamlessly upward into standard Linux TCP/IP—or shortcuts via **`AF_XDP`** straight to User Space with zero copies.',
      },
      analogy: {
        title: { tr: 'Posta Dağıtım Bandında Zarf Açmadan Ön Eleme', en: 'Sorting Junk Mail at the Loading Dock Before Entering the Office' },
        story: {
          tr: 'Klasik Linux her mektup için resmi dosya açıp kayıt numarası verir, müdürün masasına gelince "bu spammış" deyip yırtar. `XDP` ise kamyon kasasının ağzında duran ışık hızlı bir tarayıcıdır: spam zarfları daha bina içine sokmadan doğrudan geri dönüşüme atar, önemli mektupları normal posta sistemine bırakır!',
          en: 'Standard networking files every envelope in a folder before realizing it is junk. `XDP` stands on the loading dock—shredding spam straight off the truck and sending real letters into the normal building.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir ağ kartı (**NIC**) paketi **DMA (Direct Memory Access)** ile çekirdek belleğindeki **RX Ring Buffer** alanına yazdığında standart Linux yolu yaklaşık ~256 baytlık karmaşık **`sk_buff`** meta veri yapısını ayırıp doldurur, ardından `iptables`/`nftables` ve TCP/IP katmanlarını tırmanır. **Native XDP** kipinde ise eBPF programı sürücünün `NAPI poll` döngüsü içinde `sk_buff` **hiç oluşturulmadan** doğrudan DMA bellek sayfasını gösteren basit bir `xdp_md` (`data`, `data_end` işaretçileri) bağlamı üzerinde çalışır. Programın dönebileceği yalnızca birkaç karar kodu vardır: **`XDP_DROP`** (paketi sıfır maliyetle anında at—tek çekirdekte ~20–24 Mpps hızına ulaşır), **`XDP_PASS`** (meşru paketi normal Linux `sk_buff` yığınına bırak), **`XDP_TX`** (paketi aynı arayüzden geri sektir—örneğin L4 DSR yük dengeleme), **`XDP_REDIRECT`** (başka bir NIC portuna veya kullanıcı alanına aktar).\n\nEğer geliştirici yüksek hızlı özel bir kullanıcı alanı ağ yığını (`QUIC`, ses/video, yüksek frekanslı borsa motoru) yazmak isterse **`AF_XDP`** (`Address Family XDP`) soketi devreye girer. `AF_XDP`, kullanıcı alanında ayrılan ve çekirdekle paylaşılan **UMEM** bellek havuzu üzerinde dört kilit-siz dairesel halka (**Fill Ring**, **RX Ring**, **TX Ring**, **Completion Ring**) kullanır: XDP programı `bpf_redirect_map()` ile seçilmiş paketlerin DMA adreslerini doğrudan `AF_XDP` `RX` halkasına yönlendirerek **Zero-Copy** aktarım sağlar, geri kalan SSH/kontrol trafiğini ise `XDP_PASS` ile normal Linux çekirdeğine bırakır.\n\n**DPDK (Data Plane Development Kit)** ile kıyaslandığında: DPDK çekirdek sürücüsünü tamamen söküp kullanıcı alanında `PMD (Poll Mode Driver)` ile kesintisiz `%100 CPU` dönerek (busy-poll) en yüksek ham kapasiteyi ve donanım optimizasyonlarını sunar; ancak NIC’in Linux IP’si kaybolur ve tüm standart gözlem/yönetim araçları çalışmaz. XDP’de ise üç ekleme kipi vardır: en hızlı **Driver (Native) Mode**, kart içinde çalışan **Hardware Offload** (`SmartNIC`) ve eski sürücülerde `sk_buff` sonrası çalışan yavaş **Generic Mode** (yalnızca test içindir).\n\nÜretimde XDP geliştiricilerinin en sık düştüğü hata paket baytlarını okurken `if (data + sizeof(*eth) > data_end) return XDP_PASS;` sınır kontrolünü unutmak ya da `XDP_REDIRECT` yaptığında sürücü desteğini doğrulamadan yüksek hacimde Generic moda düşmektir; eBPF Verifier sınır kontrolü olmayan her XDP programını yükleme anında doğrudan reddeder.',
        en: 'Normally, once a **NIC** writes an incoming frame via **DMA** into its kernel **RX Ring Buffer**, Linux allocates and zeroes a ~256-byte **`sk_buff`** metadata struct before walking `netfilter` hooks and TCP/IP. **Native XDP** executes inside the NIC driver’s `NAPI poll` routine *before* `sk_buff` exists, exposing only a tiny `xdp_md` pointer pair (`data`, `data_end`) directly into the DMA frame buffer. The eBPF program returns one of five verdicts: **`XDP_DROP`** (instant discard hitting ~20–24 Mpps per core), **`XDP_PASS`** (hand off cleanly to Linux’s standard TCP/IP stack), **`XDP_TX`** (hairpin back out the same NIC for L4 Direct Server Return load balancing), or **`XDP_REDIRECT`** (forward to another NIC or user-space socket).\n\nWhen applications need custom high-speed User Space packet engines without surrendering the entire NIC, **`AF_XDP`** (`Address Family XDP`) pairs with XDP’s `bpf_redirect_map()`. `AF_XDP` maps a shared memory pool (**UMEM**) into both User Space and Kernel Space via four lock-free ring buffers (**Fill**, **RX**, **TX**, **Completion**)—delivering **Zero-Copy** packet frames directly to User Space apps while leaving SSH, BGP, and health checks flowing normally through Linux via `XDP_PASS`.\n\nUnlike **DPDK**, which unbinds the NIC from the Linux kernel completely and burns 100% CPU cores polling hardware queues in User Space, XDP coexists natively with the kernel, supports live atomic program swaps, and avoids breaking `tcpdump` or routing daemons. Note that XDP runs in three attachment modes: **Native (Driver) Mode** (full line-rate speed), **Hardware Offload** (running directly on SmartNIC silicon), and fallback **Generic Mode** (post-`sk_buff`, strictly for testing).\n\nBecause the **eBPF Verifier** strictly enforces memory safety, every packet header parse must include explicit bounds checks (`if ((void *)(eth + 1) > data_end) return XDP_PASS;`) before reading a single field.',
      },
      complexityOrMetrics: {
        tr: 'Standart Linux `iptables` ~1–2 Mpps/çekirdek iken Native `XDP_DROP` **~20–24 Mpps/çekirdek** hızına ulaşır; `AF_XDP` sıfır kopyalamayla 40–100 Gbps hat hızını besler.',
        en: 'Native `XDP_DROP` reaches **~20–24 Mpps per core** (vs ~1–2 Mpps for `iptables`), while `AF_XDP` feeds 40–100 Gbps user-space engines with zero-copy rings.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kenar DDoS paket filtreleme (`Cloudflare L4Drop`), yüksek hızlı L4 yük dengeleme (**Katran** DSR), Kubernetes yüksek hacimli veri yolu (**Cilium** XDP) veya `AF_XDP` tabanlı özel ağ/güvenlik duvarı cihazlarında kullan.',
          en: 'Use XDP for edge DDoS packet dropping, L4 Direct Server Return load balancers (**Facebook Katran**), Kubernetes fast paths (**Cilium**), or selective **`AF_XDP`** packet engines.',
        },
        avoidWhen: {
          tr: 'Normal HTTP/gRPC web sunucularında standart TCP yığınını atlayıp kendi TCP yığınını yazmaya kalkışma; ayrıca üretim ortamında sürücüsü Native XDP desteklemeyen sanal NIC’te farkında olmadan yavaş Generic XDP modunu çalıştırma.',
          en: 'Do not reinvent a TCP stack over `AF_XDP` for normal HTTP APIs, and verify NIC drivers support **Native Mode** so production nodes never fall back silently to slow Generic XDP.',
        },
      },
      tradeoffs: {
        tr: 'XDP Linux uyumluluğunu koruyarak DPDK’ya çok yakın hız sunar; ancak XDP kancası yalnızca **RX (gelen paket)** yönünde çalışır ve tek paket boyutunu aşan karmaşık TCP durum makinelerini yazmak çok zordur.',
        en: 'XDP preserves full Linux tooling while approaching DPDK speeds, yet XDP attaches strictly to **ingress (RX)** frames and cannot easily reconstruct fragmented multi-packet TCP streams by itself.',
      },
      pitfall: {
        tr: 'XDP’de `data + offset` okumasından önce `data_end` sınır kontrolünü unutmak (Verifier reddeder) ya da bir sanal makinede test ederken kartın `Native XDP` yerine `Generic` kipte çalıştığını fark etmeyip performans kazanımı görememek!',
        en: 'Running XDP silently in **Generic Mode** on an unsupported virtual NIC allocates `sk_buff` anyway and erases most of XDP’s speedup!',
      },
    },
    examples: [
      {
        name: 'Facebook Katran & Cloudflare L4Drop',
        category: 'Edge L4 LB & Security',
        usage: {
          tr: 'Katran tüm L4 paket yönlendirmesini `XDP_TX` ile NIC sürücüsünde yapar; Cloudflare saldırı imzalarını `XDP_DROP` ile atar.',
          en: 'Katran runs L4 load balancing via `XDP_TX` while Cloudflare mitigates multi-million-pps floods with `XDP_DROP`.',
        },
        alternatives: [
          { name: 'DPDK (Data Plane Development Kit)', note: { tr: 'NIC’i çekirdekten tamamen koparıp kullanıcı alanında poll-mode ile mutlak maksimum hız (ve %100 CPU) arayan telekom cihazları için.', en: 'Full kernel bypass unbinding the NIC entirely for telecom appliances needing absolute peak Mpps.' } },
          { name: 'Cilium Host-Routing (XDP)', note: { tr: 'Kubernetes pod’ları arası ve dışarı çıkan paketleri `iptables`/`tc` katmanını kısaltarak hızlandırır.', en: 'Accelerates Kubernetes Service load balancing and DDoS pre-filtering directly inside NIC drivers.' } },
        ],
      },
      {
        name: 'Suricata (`AF_XDP` Mode)',
        category: 'IDS / Network Security',
        usage: {
          tr: 'Yalnızca derin inceleme gerektiren paket akışlarını `AF_XDP` sıfır-kopya halkasıyla kullanıcı alanına taşır.',
          en: 'Streams raw packets into user-space IDS inspection engines at multi-10Gbps rates via zero-copy `AF_XDP` UMEM rings.',
        },
      },
    ],
    prerequisites: ['ebpf-observability', 'dma-io-bus'],
    crossLinks: [
      {
        targetId: 'anycast-ddos-scrubbing',
        relation: { tr: 'BGP Anycast ile kenar merkezlerine çekilen saldırı trafiği ilk olarak XDP katmanında çekirdeğe girmeden ayıklanır', en: 'Edge DDoS scrubbing centers rely on XDP pipelines to drop Anycast-attracted floods at NIC line rate' },
      },
      {
        targetId: 'epoll-kqueue-reactor',
        relation: { tr: 'Standart uygulamalar `epoll` ile soket olayı beklerken XDP ve `AF_XDP` soketten bile önceki NIC sürücü halkasında çalışır', en: '`epoll` multiplexes kernel sockets, whereas XDP and `AF_XDP` intercept frames right inside the NIC driver ring' },
      },
    ],
    keyTakeaways: [
      { tr: 'Native XDP, `sk_buff` ayrılmadan önce DMA tamponunda çalışıp `XDP_DROP` ile ~24 Mpps/core hıza çıkar.', en: 'Native XDP runs on raw DMA buffers before `sk_buff` allocation, dropping floods at ~24 Mpps/core.' },
      { tr: '`AF_XDP` paylaşımlı UMEM halkalarıyla seçili trafiği sıfır-kopyalamayla User Space’e geçirir.', en: '`AF_XDP` passes selected frames zero-copy via shared UMEM ring buffers while keeping Linux intact.' },
      { tr: 'DPDK’dan farkı Linux çekirdek ağı, `SSH` ve standart araçlarla yan yana yaşayabilmesidir.', en: 'Unlike DPDK, XDP preserves normal Linux networking for control planes and observability tools.' },
    ],
    codeSnippet: {
      language: 'c',
      title: { tr: 'XDP ile Verifier Onaylı Paket Bırakma (`XDP_DROP`)', en: 'Verifier-Safe `XDP_DROP` Hook in C' },
      code: `SEC("xdp")
int drop_udp_flood(struct xdp_md *ctx) {
  void *data = (void *)(long)ctx->data;
  void *data_end = (void *)(long)ctx->data_end;
  struct ethhdr *eth = data;
  if ((void *)(eth + 1) > data_end) return XDP_PASS; // Mandatory bounds check
  if (eth->h_proto == bpf_htons(ETH_P_IP)) { /* inspect IP/UDP port -> XDP_DROP */ }
  return XDP_PASS;
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Klasik Linux Ağ Yığını', en: 'Standard Linux Stack' },
      rightTitle: { tr: 'Native XDP / `AF_XDP`', en: 'Native XDP / `AF_XDP`' },
      rows: [
        {
          aspect: { tr: 'Müdahale Noktası', en: 'Hook Point' },
          left: { tr: '`sk_buff` ayrımı + `netfilter` + TCP/IP sonrası', en: 'Post-`sk_buff` allocation & `netfilter`' },
          right: { tr: 'NIC sürücü RX halkası (`sk_buff` öncesi)', en: 'NIC driver RX ring (before `sk_buff`)' },
        },
        {
          aspect: { tr: 'Paket Atma Hızı', en: 'Drop Throughput' },
          left: { tr: '~1–2 Mpps / çekirdek', en: '~1–2 Mpps / core' },
          right: { tr: '~20–24 Mpps / çekirdek (`XDP_DROP`)', en: '~20–24 Mpps / core (`XDP_DROP`)' },
        },
        {
          aspect: { tr: 'Linux Ağıyla Uyum', en: 'Kernel Coexistence' },
          left: { tr: 'Tam Linux uyumu (`tcpdump`, soketler)', en: 'Full Linux sockets & tools' },
          right: { tr: '`XDP_PASS` ile normal Linux’a tam geçiş (DPDK’dan farkı)', en: 'Passes normal traffic via `XDP_PASS` (unlike DPDK)' },
        },
      ],
    },
  },
  {
    id: 'anycast-ddos-scrubbing',
    parentId: 'bgp-internet-backbone',
    pillarId: 'networking',
    depth: 5,
    title: {
      tr: 'BGP Anycast Yönlendirme & Kenar DDoS Temizleme Merkezleri',
      en: 'BGP Anycast Sinkholing & Edge DDoS Scrubbing Centers',
    },
    shortSummary: {
      tr: 'Saldırı geldiğinde BGP rotası nasıl anında değiştirilir, devasa DDoS trafiği dünya çapındaki temizleme merkezlerinde nasıl eritilir ve temiz trafik merkeze nasıl döner?',
      en: 'Diverting volumetric DDoS attacks via `/24` BGP announcements, filtering floods in global edge scrubbing centers, and tunneling clean traffic home.',
    },
    tags: ['bgp', 'anycast', 'ddos', 'scrubbing', 'gre', 'rtbh', 'flowspec', 'cloudflare'],
    intuition: {
      explanation: {
        tr: 'Tek bir veri merkezinin internet hattı 40 Gbps kapasiteye sahipse, dünyanın dört bir yanındaki ele geçirilmiş cihazlardan 800 Gbps büyüklüğünde bir DDoS saldırısı geldiğinde sunucunun içine kurduğun en güçlü güvenlik duvarı bile hiçbir işe yaramaz. Çünkü trafik daha binanın güvenlik kapısına varmadan binaya giden tek otoyol kilometrelerce tıkanmıştır.\n\nBu yüzden dev ölçekli saldırıları durdurmanın tek yolu trafiği kendi küçük kapına gelmeden internetin dört bir yanına dağıtmaktır. **BGP Anycast** ile aynı IP bloğu dünyanın 100 farklı şehrindeki büyük temizleme merkezlerinden aynı anda duyurulur; böylece saldırgan botların gönderdiği paketler otomatik olarak kendilerine en yakın kenar merkezine akar ve 800 Gbps’lik tek dalga onlarca merkez arasında küçük parçalara bölünür.\n\n**DDoS Scrubbing Center (Temizleme Merkezi)** bu saldırı paketlerini dev XDP ve donanım filtrelerinden geçirerek çöpe atar; yalnızca temiz ve gerçek kullanıcı isteklerini ayıklayıp güvenli bir tünelle asıl kaynak sunucuna ulaştırır.\n\nTamamen çaresiz kalınan ekstrem durumlarda ise **BGP Kara Delik (`RTBH`)** ile saldırı altındaki tek bir IP adresi internet omurgasında bilinçli olarak düşürülür ki aynı ağdaki diğer tüm müşteriler ayakta kalabilsin.',
        en: 'If your datacenter runs on a 40 Gbps fiber uplink and a botnet fires an 800 Gbps DDoS flood at your servers, no firewall running on your machines can save you. Long before a single packet reaches your firewall, the upstream road into your building is physically saturated.\n\nStopping volumetric floods requires intercepting traffic *before* it reaches your local pipe. Using **BGP Anycast**, dozens of global edge centers advertise the exact same IP prefix simultaneously; internet routers naturally steer each bot’s attack packets to whichever scrubbing hub sits closest to that bot, splitting one crushing tsunami into manageable regional waves.\n\nInside each **Edge Scrubbing Center**, high-speed packet filters discard spoofed SYN, UDP amplification, and HTTP floods at wire speed, then forward only verified clean traffic over an encrypted or encapsulated tunnel back to your protected origin.\n\nAnd when an unmitigated attack threatens an entire network, **BGP Blackholing (`RTBH`)** lets operators sacrifice one targeted IP at upstream transit routers so every neighboring service stays online.',
      },
      analogy: {
        title: { tr: 'Stadyum Kapısındaki Sel İçin 50 Şehirde Güvenlik Barajı Kurmak', en: 'Fifty Regional Checkpoints Before One Narrow Bridge' },
        story: {
          tr: 'Tek bir dar köprüye 100.000 sahte kamyon yürürse köprü geçilmez olur. Aynı tabelayı (**Anycast `/24`**) 50 farklı şehirdeki dev gümrük sahalarına (**Scrubbing Centers**) koyarsan her kamyon en yakın sahaya sapar; sahte kamyonlar orada hurdaya ayrılır, gerçek yolcular özel alt geçitten (**GRE Tüneli**) köprüye güvenle geçer!',
          en: 'Instead of letting 100,000 decoy trucks jam one narrow bridge, post the same highway sign (**Anycast `/24`**) at 50 massive regional depots (**Scrubbing Centers**). Decoys get impounded locally while real cars pass safely through a private express tunnel (**GRE**) to the bridge.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'İnternetin **BGP (Border Gateway Protocol)** yönlendirme tablosu pratikte **`/24`** (256 IPv4 adresi) boyutundan daha küçük ön ekleri filtrelediği (**Global Routing Table** şişmesini önlemek için) için, hem sürekli (**Always-On**) hem de yalnızca saldırı anında devreye giren (**On-Demand**) temizleme servisleri korunan müşterinin `/24` bloğunu kendi otonom sisteminden (`ASN`) **Anycast** olarak duyurur. Saldırı algılandığında müşteri kendi orijinal yönlendiricisi üzerinden duyuruyu kesip temizleme sağlayıcısının BGP duyurusunu etkinleştirir (ya da daha spesifik rota yayımlar); internetin **BGP Best Path Selection** algoritması gereği tüm dünyadaki yönlendiriciler trafiği o `ASN`’nin coğrafi olarak en yakın temizleme merkezine (PoP) çeker.\n\nTemizleme merkezine giren trafik çok katmanlı bir boru hattından geçer: ilk katmanda donanım anahtarları ve **eBPF `XDP_DROP`** filtreleri kaynak adresi sahte (**IP Spoofing**) paketleri, parçalanmış geçersiz UDP paketlerini ve bilinen amplifikasyon (DNS/NTP/Memcached) imzalarını saniyede milyonlarca paket hızında eler. İkinci katman olan durumlu vekiller (`SYN Cookie` / `SYN Proxy`), sahte TCP `SYN` tufanını kaynağa geri döndürüp yalnızca gerçek el sıkışmayı tamamlayan istemcileri geçirir. Üçüncü katmanda ise HTTP L7 bot imzaları ve TLS parmak izleri temizlenir.\n\nAyıklanan temiz paketler doğrudan açık internetten yollanamaz (çünkü hedef IP hâlâ Anycast merkezini göstermektedir ve geri giderse döngüye girer); bu yüzden temizleme merkezi temiz paketleri bir **GRE (Generic Routing Encapsulation)** veya **IP-in-IP / WireGuard** tüneli içine sarıp doğrudan orijinal veri merkezinin yalnızca temizleyiciye açık gizli gerçek IP’sine (**Origin IP**) teslim eder. Dönüş trafiği ise ya tünel üzerinden geri gider ya da gecikmeyi azaltmak için **DSR (Direct Server Return)** ile doğrudan internet çıkışından müşteriye döner—ancak **Origin IP** asla DNS veya sertifikalar üzerinden sızdırılmamalı, ayrıca orijinal yönlendiricide yalnızca temizleyici tünelinden gelen trafiğe izin veren **ACL** bulunmalıdır.\n\nSon çare olarak kullanılan **RTBH (Remotely Triggered Black Hole)** yönteminde ise saldırı altındaki tek `/32` IP, özel bir BGP Community etiketiyle (örneğin `65535:666` **BLACKHOLE**) üst taşıyıcı ISP’lere bildirilir; ISP yönlendiricisi o IP’ye giden tüm trafiği doğrudan **`Null0`** arayüzüne atar. Daha ince bir alternatif olan **BGP Flowspec (`RFC 8955`)** ise yalnızca `UDP port 53` gibi belirli saldırı imzalarını doğrudan taşıyıcı yönlendiriciler üzerinde düşürmeye olanak tanır.',
        en: 'Because global **BGP** carriers filter prefixes longer than **`/24`** for IPv4 (and `/48` for IPv6) to bound the global routing table, DDoS mitigation providers protect customers at `/24` granularity or larger. In **On-Demand** or **Always-On** scrubbing, the provider announces the target `/24` via **BGP Anycast** from dozens of global Points of Presence (PoPs); BGP path selection naturally routes attack traffic to whichever PoP sits topologically closest to each compromised botnet host—absorbing terabit-scale floods across distributed edge capacity.\n\nInside each scrubbing center, packets traverse a tiered pipeline. First, stateless **eBPF `XDP_DROP`** and hardware ACLs discard malformed fragments, spoofed headers, and UDP amplification signatures (DNS, NTP, Memcached) at tens of millions of packets per second. Next, stateless **SYN Proxies / SYN Cookies** challenge TCP `SYN` floods before allocating backend state, while Layer-7 WAF engines strip automated HTTP floods.\n\nCleaned packets cannot simply be re-injected raw onto the public internet without looping back to Anycast; instead, the scrubbing center encapsulates clean traffic inside a **GRE (Generic Routing Encapsulation)** or **WireGuard** tunnel addressed to the customer’s secret **Origin IP** (or returns outbound packets directly via **DSR — Direct Server Return** to shave round-trip latency). Crucially, the origin firewall must block direct public traffic to that Origin IP so attackers cannot bypass the scrubbing shield by hitting it directly.\n\nAs an emergency circuit breaker when a flood threatens shared transit links, **RTBH (Remotely Triggered Black Hole)** tags the single `/32` victim IP with the well-known `65535:666` (`BLACKHOLE`) BGP community so upstream ISPs drop it straight to `Null0`; more surgical **BGP Flowspec (`RFC 8955`)** pushes specific five-tuple drop or rate-limit rules (`UDP port 123`) directly onto upstream carrier routers.',
      },
      complexityOrMetrics: {
        tr: 'Küresel BGP yakınsama (route swing) süresi tipik **15–60 saniye**; BGP Anycast kapasitesi aktif PoP sayısı `P × PoP_BW` ile ölçeklenir (100+ Tbps düzeyine kadar).',
        en: 'On-demand BGP route convergence typically takes **15–60 seconds**; global Anycast absorption scales linearly across `P` PoPs into tens or hundreds of Tbps.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kendi IP `/24` bloğunu yöneten veri merkezleri, oyun/VoIP altyapıları, finans ve kritik bulut ağları için **Always-On BGP Anycast Scrubbing** (veya en azından ön yapılandırılmış **GRE + BGP Flowspec / RTBH**) kullan.',
          en: 'Deploy **Always-On BGP Anycast Scrubbing** (with pre-provisioned GRE/WireGuard tunnels and Flowspec/RTBH) for organizations announcing their own `/24` prefixes or running latency-sensitive TCP/UDP services.',
        },
        avoidWhen: {
          tr: 'Origin IP adresini eski DNS `MX`/`SPF` kayıtlarında veya sertifika alt alan adlarında açık bırakıp üstüne yalnızca "On-Demand" savunma kurma; saldırgan doğrudan Origin IP’ye vurursa BGP temizleyicisi tamamen atlatılır.',
          en: 'Never leave Origin IPs exposed via historical DNS records, mail headers, or open firewalls—attackers bypassing Anycast directly against the Origin IP render scrubbing useless.',
        },
      },
      tradeoffs: {
        tr: 'Always-On Anycast sıfır geçiş gecikmesi sağlar ama sürekli ek tünel karmaşıklığı ve biraz RTT artışı taşır; On-Demand ise normal günde sıfır müdahale sunar fakat saldırı anında BGP yakınsaması için 30–60 saniye ilk darbe yeme riski barındırır.',
        en: 'Always-On scrubbing avoids 30–60s BGP failover blackouts during sudden floods at the cost of permanent tunnel routing; On-Demand stays out of the path normally yet suffers brief convergence lag when activated.',
      },
      pitfall: {
        tr: 'GRE tünel kapsülleme başlığı (~24 bayt) eklendiğinde **MTU** değerini 1500’den `1476` (veya TCP `MSS 1436`) altına indirmemek! Büyük paketler tünelde sessizce parçalanıp veya düşüp (**Path MTU Blackhole**) bağlantıların donmasına yol açar.',
        en: 'Forgetting to lower MTU/TCP MSS when wrapping clean traffic in a 24-byte GRE tunnel causes Path MTU blackholes where small health checks work while large TLS handshakes hang!',
      },
    },
    examples: [
      {
        name: 'Cloudflare Magic Transit / Akamai Prolexic',
        category: 'Global Scrubbing Network',
        usage: {
          tr: 'Müşteri `/24` BGP öneklerini 300+ şehirdeki PoP’lardan Anycast yayınlar, XDP ile temizleyip GRE/CNI tünelleriyle orijine ulaştırır.',
          en: 'Announces customer `/24` prefixes via Anycast from 300+ cities, scrubs floods with XDP, and returns clean packets over GRE.',
        },
        alternatives: [
          { name: 'BGP Flowspec (`RFC 8955`)', note: { tr: 'Üçüncü parti temizleyici olmadan doğrudan taşıyıcı ISP yönlendiricilerine L3/L4 drop kuralı dağıtan standart.', en: 'Pushes granular L3/L4 drop or policing filters straight onto upstream ISP routers without extra tunnels.' } },
          { name: 'RTBH (`65535:666` Community)', note: { tr: 'Saldırı altındaki tek `/32` IP’yi kurban ederek bütün şebekeyi koruyan son çare kara delik yönlendirmesi.', en: 'Emergency last-resort blackhole sacrificing one `/32` target IP to save the wider ASN.' } },
        ],
      },
      {
        name: 'DE-CIX / IXP Blackholing (`65535:666`)',
        category: 'Internet Exchange Defense',
        usage: {
          tr: 'İnternet değişim noktalarında saldırı gören müşteri kendi `/32` IP’sini saniyeler içinde `Null0`’a yönlendirerek port tıkanmasını durdurur.',
          en: 'Lets peering networks drop volumetric floods at IXP edge ports within seconds using `RFC 7999` blackhole communities.',
        },
      },
    ],
    prerequisites: ['bgp-internet-backbone', 'dns-records-anycast'],
    crossLinks: [
      {
        targetId: 'xdp-kernel-bypass',
        relation: { tr: 'Temizleme merkezleri Anycast ile çektiği milyonlarca saldırı paketini ilk olarak XDP katmanında eler', en: 'Scrubbing hubs execute first-line flood filtering at wire rate using eBPF XDP' },
      },
      {
        targetId: 'rate-limiting-circuit',
        relation: { tr: 'Ağ katmanı (L3/L4) temizliği geçildikten sonra kalan uygulama düzeyi flood’lar L7 hız sınırlama ile durdurulur', en: 'After L3/L4 scrubbing strips volumetric noise, application-layer rate limiting guards API endpoints' },
      },
    ],
    keyTakeaways: [
      { tr: 'BGP Anycast (`/24`), dev DDoS dalgasını coğrafi olarak dağılmış onlarca temizleme merkezine böler.', en: 'BGP Anycast (`/24`+) splits terabit-scale floods across dozens of regional scrubbing PoPs.' },
      { tr: 'Temiz trafik GRE/WireGuard tüneliyle gizli Origin IP’ye döner; GRE overhead için MSS/MTU ayarlanmalıdır.', en: 'Clean packets return to the hidden Origin IP via GRE/WireGuard tunnels (with adjusted MTU/MSS).' },
      { tr: '`RTBH (65535:666)` tek `/32` IP’yi kurban eder; `Flowspec` ise belirli L4 port/protokol imzasını keser.', en: 'RTBH blackholes one `/32` IP in emergencies, whereas BGP Flowspec filters specific attack ports.' },
    ],
    codeSnippet: {
      language: 'text',
      title: { tr: 'FRRouting / BGP RTBH Kara Delik & GRE MSS Ayarı', en: 'BGP RTBH (`65535:666`) Announcement & GRE MSS Clamp' },
      code: `! Announce victim /32 with standard RFC 7999 BLACKHOLE community to upstream ISP
router bgp 65010
 network 203.0.113.42/32 route-map SET-RTBH
route-map SET-RTBH permit 10
 set community 65535:666 additive
! On Origin Linux firewall: clamp TCP MSS to survive 24-byte GRE overhead:
! iptables -t mangle -A FORWARD -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --set-mss 1436`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'bot', label: { tr: '800 Gbps Botnet Saldırısı', en: '800 Gbps Botnet Flood' } },
        { id: 'bgp', label: { tr: 'BGP Anycast (`/24` PoP’lar)', en: 'BGP Anycast (`/24` PoPs)' } },
        { id: 'scb', label: { tr: 'Temizleme (XDP + SYN Proxy)', en: 'Scrubber (XDP + SYN Proxy)' } },
        { id: 'gre', label: { tr: 'GRE Tüneli -> Gizli Origin', en: 'GRE Tunnel -> Hidden Origin' } },
      ],
      edges: [
        { id: 'ad1', from: 'bot', to: 'bgp' },
        { id: 'ad2', from: 'bgp', to: 'scb' },
        { id: 'ad3', from: 'scb', to: 'gre', label: { tr: 'yalnızca temiz paket', en: 'clean traffic only' } },
      ],
      steps: [
        {
          label: { tr: '1. Anycast Soğurma', en: '1. Anycast Absorption' },
          description: { tr: 'BGP rotaları saldırıyı dünyadaki en yakın PoP merkezlerine böler.', en: 'Global BGP Anycast steers bot floods into the nearest regional scrubbing hubs.' },
          activeNodeIds: ['bot', 'bgp', 'scb'],
          activeEdgeIds: ['ad1', 'ad2'],
        },
        {
          label: { tr: '2. Tünel ile Güvenli Teslim', en: '2. Tunneled Clean Delivery' },
          description: { tr: 'Saldırı paketleri XDP ile düşürülür; temiz trafik GRE tünelinden gizli orijine iner.', en: 'Spoofed floods drop at XDP wire rate while verified traffic returns over GRE to Origin.' },
          activeNodeIds: ['scb', 'gre'],
          activeEdgeIds: ['ad3'],
        },
      ],
    },
  },
  {
    id: 'adaptive-concurrency-littles-law',
    parentId: 'token-bucket-backpressure',
    pillarId: 'networking',
    depth: 5,
    title: {
      tr: 'Uyarlanabilir Eşzamanlılık Sınırları & Mikroservislerde Little Yasası',
      en: 'Adaptive Concurrency Limits & Little’s Law in Microservices',
    },
    shortSummary: {
      tr: 'Statik `rate limit` neden çökmeyi engelleyemez ve sunucular tıpkı TCP BBR gibi kendi `RTT` gecikmesine bakarak eşzamanlılık tavanını canlı nasıl ayarlar?',
      en: 'Why static RPS limits fail when latency spikes, and how Netflix/Envoy dynamic concurrency controllers apply Little’s Law to prevent cascading collapse.',
    },
    tags: ['littles-law', 'concurrency-limit', 'load-shedding', 'aimd', 'vegas', 'netflix', 'resilience'],
    intuition: {
      explanation: {
        tr: 'Bir API sunucusunu aşırı yükten korumak için "saniyede en fazla 1.000 isteğe izin ver" gibi sabit bir hız sınırı koymak kulağa mantıklı gelir; ancak gerçek üretim ortamında bu sınır çok çabuk boşa düşer. Çünkü arkadaki veritabanı yavaşlayıp her bir isteğin yanıt süresi 10 milisaniyeden 2 saniyeye çıktığında, saniyede yalnızca 500 istek bile sunucu içinde aynı anda bekleyen binlerce açık iş biriktirip belleği taşırır. Tersine, yeni bir donanım veya hızlı önbellek eklendiğinde sabit sınır boş yere trafiği keser.\n\n**Little Yasası (`Little’s Law`)** kuyruk teorisinin temel gerçeğini verir: bir sistemin içinde aynı anda bekleyen aktif iş sayısı, gelen istek hızının ortalama işlem süresiyle çarpımına eşittir. Bu yüzden bir sunucuyu gerçekten boğan şey "saniyedeki istek sayısı" değil, **aynı anda içeride biriken eşzamanlı iş sayısıdır (`Concurrency`)**.\n\n**Uyarlanabilir Eşzamanlılık Sınırları (`Adaptive Concurrency`)** sabit bir sayı tahmin etmek yerine sunucunun canlı nabzını tutar: yanıt süreleri sağlıklı taban değerinde kaldıkça eşzamanlılık sınırını yavaşça yukarı esnetir; tıpkı bir otobanda trafik durma noktasına gelmeden önceki anı kollayan bir akıllı gişe gibi, yanıt sürelerinde kuyruk birikmesi hissettiği anda sınırı hızla daraltır ve fazla istekleri hemen kapıda reddeder.',
        en: 'Setting a static rate limit like "allow at most 1,000 requests per second" seems safe until a downstream database slows down. If average response time jumps from 10 ms to 2 seconds, even 500 requests per second piles up a thousand simultaneous in-flight requests inside memory until threads, connections, and garbage collection collapse together. Conversely, when traffic is ultra-fast or new nodes scale out, rigid static limits needlessly throttle healthy users.\n\n**Little’s Law** from queueing theory explains why: the average number of requests actively sitting inside a system equals arrival throughput multiplied by average response latency (`L = λ × W`). What crashes a backend is rarely raw arrivals per second—it is runaway **in-flight concurrency**.\n\n**Adaptive Concurrency Limits** abandon static guesses and measure live latency just like modern TCP congestion control. While response times hug the fast baseline (`minRTT`), the controller gently raises its concurrency cap; the moment queueing pushes latency upward, it tightens the cap and immediately sheds surplus requests with fast `503` errors—keeping active requests thriving instead of letting everything time out together.',
      },
      analogy: {
        title: { tr: 'Restoranda Saatteki Müşteri Değil Dolu Masa Sayısı', en: 'Counting Occupied Tables Instead of Arrivals per Hour' },
        story: {
          tr: 'Mutfak hızla servis yaparken restorana saatte 100 kişi sığabilir; ama fırın bozulup bir yemek 1 saatte çıkmaya başlarsa saatte 30 kişi almak bile içeride ayakta bekleyen kalabalıktan salonu kilitler. Kapıdaki akıllı görevli tabaklar yavaşlar yavaşlamaz "içerideki dolu masa sınırını" düşürüp yeni gelenleri kapıdan nazikçe çevirir!',
          en: 'When dishes come out in 10 minutes, a bistro welcomes 100 diners an hour; if the oven slows to 60 minutes, even 30 arrivals an hour turns the dining room into gridlock. An adaptive host caps *occupied tables inside*, politely turning away extras the second kitchen latency climbs.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Kuyruk teorisindeki **Little Yasası (`L = λ × W`)** kararlı bir sistemdeki ortalama eşzamanlı istek sayısının (`L`, `in-flight concurrency`), varış hızı (`λ`, `RPS`) ile ortalama bekleme/işlem süresinin (`W`, `latency`) çarpımına eşit olduğunu söyler. Örneğin bir servis normalde `W = 20 ms` (`0.02 s`) yanıt süresiyle `λ = 1.000 RPS` işliyorsa içeride aynı anda yalnızca `L = 20` istek bulunur. Eğer bir veritabanı kilidi yüzünden `W = 2 s` değerine fırlarsa aynı `1.000 RPS` yükü altında içerideki aktif istek sayısı **`L = 2.000`** olur—bağlantı havuzlarını ve CPU iş parçacıklarını anında boğar (**Metastable Failure**).\n\nNetflix’in açık kaynak **`concurrency-limits`** kütüphanesi ve **Envoy Adaptive Concurrency** filtresi bu soruna **TCP Congestion Control** algoritmalarını mikroservis sınırına taşıyarak çözüm getirir. Kontrolcü iki ana algoritma kullanır: **`AIMD` (Additive Increase, Multiplicative Decrease)** yaklaşımında yanıt süresi belirli bir eşik (`timeout` veya baz eşik) altında ve hatasız kaldıkça eşzamanlılık sınırı her pencerede `+1` artırılır, bir hata veya eşik aşımında ise `limit × 0.8` gibi çarpımsal olarak kesilir. Daha ince çalışan **`Vegas`** ve **`Gradient` (Eğim)** algoritmaları ise yalnızca hata beklemek yerine tıpkı TCP BBR gibi boşta ölçülen en düşük taban gecikmeyi (**`minRTT` / `noLoadRTT`**) izler: mevcut `sampleRTT` arttıkça sistemin içinde kuyruk (`queueSize = limit × (1 - minRTT / sampleRTT)`) birikmeye başladığını anlar ve `500`/`timeout` patlamadan önce sınırı proaktif olarak düşürür.\n\nBu kontrolcünün kendi kendini zehirlememesi için iki ince mühendislik şartı vardır: birincisi, uzun süreli donanım ya da ağ değişimlerinde eski `minRTT` değerinin sonsuza kadar kilitlenmemesi için periyodik olarak (`örneğin her 30–60 saniyede`) taban gecikme penceresi tazelenir (**Window Reset**) veya ağırlıklı hareketli ortalama kullanılır. İkincisi, aşırı farklı sürelerdeki uç noktalar (`1 ms` sağlık kontrolü vs `800 ms` PDF raporu) aynı havuzda karıştırılmamalı; aksine farklı uç noktalar ya ayrı eşzamanlılık sınıflarına bölünmeli ya da eşzamanlılık sınırı üst katmandaki hızlı `Envoy` vekili üzerinden **Load Shedding** (`503 Service Unavailable`) ile hemen reddedilmelidir.\n\nDikkat edilmesi gereken bir diğer nokta da **Little Yasası’nın yalnızca kararlı sistemde (`λ < servis kapasitesi`) geçerli olmasıdır**: sistem kapasitesini aşıp kuyruk büyümeye başladığında `W` üstel olarak patlar; Adaptive Concurrency tam olarak `L` tavanını sınırlayarak sistemin bu kararsız bölgeye düşmesini önler.',
        en: '**Little’s Law (`L = λ × W`)** states that in a stable system, average in-flight concurrency (`L`) equals arrival rate (`λ`) times average latency (`W`). A service processing `1,000 RPS` at `20 ms` (`0.02 s`) holds only `20` concurrent requests in memory; the instant a slow downstream query pushes `W` to `2.0 s`, that same `1,000 RPS` piles up **`L = 2,000`** simultaneous requests—exhausting thread pools, DB connections, and GC headroom in a **Metastable Failure**.\n\n**Netflix’s `concurrency-limits`** library and **Envoy’s Adaptive Concurrency** filter port TCP congestion control principles straight to RPC boundaries. Two classic estimators dominate: **`AIMD` (Additive Increase, Multiplicative Decrease)** increments `limit += 1` per window while latencies stay healthy and halves or cuts (`limit *= 0.8`) on timeouts or `503` drops. More proactive **`Vegas`** and **`Gradient`** algorithms continuously track an unqueued baseline latency (**`minRTT`**) without waiting for crashes: comparing `minRTT` against current `sampleRTT` reveals how many requests are trapped waiting in queues (`queueSize = limit × (1 - minRTT / sampleRTT)`), smoothly shrinking `limit` before queues turn into timeouts.\n\nProduction deployments enforce two vital safeguards. First, **`minRTT`** must decay or periodically re-sample every 30–60 seconds so a temporary warm-cache burst never locks an unachievably low baseline forever, and outliers like `p99` garbage-collection pauses are smoothed via exponential moving averages. Second, heterogeneous routes (such as `2 ms` `/health` vs `600 ms` `/export`) should run independent controllers—otherwise fast routes get throttled by slow ones or skew `minRTT` downward.\n\nCrucially, Little’s Law holds only when arrival rate stays below processing capacity; capping `L` dynamically and fast-failing excess traffic with `503` (**Load Shedding**) keeps the backend pinned near its peak throughput knee instead of sliding into total collapse.',
      },
      complexityOrMetrics: {
        tr: 'Little Yasası: `L = λ × W`; Envoy `Gradient` kontrolcüsü yalnızca her istek penceresinde `O(1)` RTT örneklemesi ve `minRTT` güncellemesi yapar.',
        en: 'Little’s Law: `L = λ × W`; Gradient/Vegas estimators update in `O(1)` per request sample window with negligible CPU overhead.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Değişken arka uç gecikmelerine sahip mikroservislerde, veritabanı ağırlıklı API kapılarında (**Envoy Adaptive Concurrency**) ve otomatik ölçeklenen pod’larda statik RPS sınırı yerine veya onun yanında kullan.',
          en: 'Deploy **Adaptive Concurrency** (e.g., Envoy Adaptive Concurrency filter or Netflix `Gradient` limiters) on microservice gateways and latency-sensitive backends whose capacity shifts under downstream slowdowns.',
        },
        avoidWhen: {
          tr: 'Müşteri bazlı faturalandırma veya kötüye kullanım kotası (`API key başına 60 req/dk`) yerine yalnızca sunucu sağlığı koruyan Adaptive Concurrency kullanma; ayrıca `/health` ile ağır raporlama uçlarını tek ortak `minRTT` havuzuna koyma.',
          en: 'Do not substitute Adaptive Concurrency for per-tenant billing/abuse quotas (`Token Bucket`), and avoid sharing one global `minRTT` tracker across wildly different endpoint latency profiles.',
        },
      },
      tradeoffs: {
        tr: 'Sabit sınır bakımını ortadan kaldırır ve kapasite daralmalarında p99 gecikmeyi çökmeden kurtarır; ancak tüm istekler ilk başta soğuk başlatma veya ani tek bir yavaş sorgu yüzünden `minRTT` kalibrasyon gürültüsüne maruz kalabilir.',
        en: 'Eliminates manual RPS tuning and shields peak throughput during downstream slowdowns, while requiring careful `minRTT` window decay and per-route isolation to avoid false throttling.',
      },
      pitfall: {
        tr: 'Üçüncü parti bir veritabanı yavaşladığında Adaptive Concurrency olmadan yalnızca üstte sabit `1.000 RPS` sınırı tutmak; yanıt süreleri 3 saniyeye çıktığında `1.000 × 3 = 3.000` eşzamanlı istek tüm iş parçacığı havuzunu kilitleyip sağlık kontrolünü bile düşürür.',
        en: 'Relying on a fixed `1,000 RPS` cap when downstream latency rises to 3 s forces `3,000` concurrent in-flight requests into memory, crashing health checks and preventing recovery.',
      },
    },
    examples: [
      {
        name: 'Envoy Proxy Adaptive Concurrency Filter',
        category: 'Service Mesh & Gateway',
        usage: {
          tr: 'Her pencerede `minRTT` örnekleyip Gradient formülüyle dinamik `max_concurrency` hesaplar, aşan istekleri `503` ile hemen düşürür.',
          en: 'Samples `minRTT` across sliding windows to dynamically adjust `max_concurrency` and shed excess load with fast `503` responses.',
        },
        alternatives: [
          { name: 'Netflix `concurrency-limits` (Vegas / Gradient2)', note: { tr: 'JVM servislerinde istemci ve sunucu tarafında kuyruk tahminiyle eşzamanlılık daraltan referans kütüphane.', en: 'Reference JVM implementation of Vegas and Gradient2 queue-aware concurrency limits.' } },
          { name: 'Statik Token Bucket / Semaphore', note: { tr: 'Basit kullanıcı kotaları ve mutlak sabit kaynak havuzları (ör. maks 20 DB bağlantısı) için hâlâ zorunludur.', en: 'Still essential for per-tenant rate quotas and hard resource pools like max DB connections.' } },
        ],
      },
      {
        name: 'Uber / Google Backend Load Shedding',
        category: 'Distributed Reliability',
        usage: {
          tr: 'Little Yasası sınırını aşan düşük öncelikli istekleri reddedip kritik ödeme/oturum trafiğinin tam hızda akmasını sağlar.',
          en: 'Combines concurrency caps with request priority so critical traffic stays fast during overload.',
        },
      },
    ],
    prerequisites: ['token-bucket-backpressure', 'rate-limiting-circuit'],
    crossLinks: [
      {
        targetId: 'tcp-congestion-bbr',
        relation: { tr: 'Adaptive Concurrency (`Vegas`/`Gradient`), TCP BBR’ın ağdaki `minRTT` ve BDP ölçümünü uygulama katmanına taşır', en: 'Adaptive concurrency (`Vegas`/`Gradient`) translates BBR’s `minRTT` congestion modeling up to the microservice layer' },
      },
      {
        targetId: 'capacity-estimation',
        relation: { tr: 'Kapasite planlamada bellek ve iş parçacığı havuzu boyutları doğrudan Little Yasası (`L = λ × W`) ile hesaplanır', en: 'Capacity planners size worker pools and connection counts directly from Little’s Law (`L = λ × W`)' },
      },
    ],
    keyTakeaways: [
      { tr: 'Little Yasası (`L = λ × W`): gecikme `W` 10× artarsa sabit RPS bile eşzamanlı yükü `L` 10× patlatır.', en: 'Little’s Law (`L = λ × W`): a 10× latency spike multiplies in-flight load `L` 10× even at flat RPS.' },
      { tr: 'Adaptive Concurrency `minRTT` ile `sampleRTT` farkından kuyruk birikmesini görüp tavanı canlı kısar.', en: 'Gradient/Vegas limiters compare `sampleRTT` to `minRTT` to tighten concurrency before timeouts cascade.' },
      { tr: 'Sağlık kontrolleri ve çok farklı gecikmeli uç noktalar aynı `minRTT` havuzunda karıştırılmamalıdır.', en: 'Isolate health checks and heterogeneous latency endpoints into separate concurrency trackers.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Gradient Adaptive Concurrency Güncelleme Adımı', en: 'Gradient Adaptive Concurrency Limit Update' },
      code: `function updateConcurrencyLimit(limit: number, minRttMs: number, sampleRttMs: number): number {
  const tolerance = 1.5; // Allow minor jitter before shrinking
  const gradient = Math.min(1.0, Math.max(0.5, (minRttMs * tolerance) / sampleRttMs));
  const queueRoom = gradient < 1.0 ? 0 : Math.sqrt(limit);
  return Math.max(MIN_LIMIT, Math.round(limit * gradient + queueRoom));
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'base', label: { tr: 'Taban `minRTT` Ölçümü', en: 'Baseline `minRTT` Probe' } },
        { id: 'rtt', label: { tr: 'Canlı `sampleRTT` & Aktif `L`', en: 'Live `sampleRTT` & Active `L`' } },
        { id: 'grad', label: { tr: 'Gradient / Vegas Limit Ayarı', en: 'Gradient / Vegas Limit Tune' } },
        { id: 'shed', label: { tr: 'Fazlasına Hızlı `503` (Load Shed)', en: 'Fast `503` Load Shedding' } },
      ],
      edges: [
        { id: 'ac1', from: 'base', to: 'rtt' },
        { id: 'ac2', from: 'rtt', to: 'grad' },
        { id: 'ac3', from: 'grad', to: 'shed', label: { tr: 'in-flight ≥ limit', en: 'if in-flight ≥ limit' } },
      ],
      steps: [
        {
          label: { tr: '1. Kuyruk Sinyalini Yakala', en: '1. Detect Queue Growth Early' },
          description: { tr: '`sampleRTT` taban `minRTT`’nin üzerine çıkınca sunucuda kuyruk biriktiği anlaşılır.', en: 'When `sampleRTT` climbs above `minRTT`, the controller detects early queueing before timeouts hit.' },
          activeNodeIds: ['base', 'rtt', 'grad'],
          activeEdgeIds: ['ac1', 'ac2'],
        },
        {
          label: { tr: '2. Eşzamanlılığı Kıs & Yük At', en: '2. Shrink Cap & Shed Excess' },
          description: { tr: 'Aktif limit daraltılır; sınırı aşan istekler hızlı `503` ile çevrilir ve içeridekiler kurtulur.', en: 'The concurrency cap tightens and excess requests fail fast with `503`, keeping active requests healthy.' },
          activeNodeIds: ['grad', 'shed'],
          activeEdgeIds: ['ac3'],
        },
      ],
    },
  },
];

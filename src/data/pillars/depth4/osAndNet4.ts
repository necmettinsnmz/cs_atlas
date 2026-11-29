import type { ConceptNode } from '../../../types/atlas';

export const OS_AND_NET_DEPTH4: ConceptNode[] = [
  {
    id: 'futex-spinlock',
    parentId: 'mutex-semaphore-atomic',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'Spinlock vs Futex (Kullanıcı & Çekirdek Hibrit Kilit)',
      en: 'Spinlocks vs Futex (Hybrid OS Mutexes)',
    },
    shortSummary: {
      tr: 'Kilit meşgulken CPU’yu döndürerek beklemek mi (Spinlock), yoksa çekirdekte uyumaya geçmek mi (`futex`)?',
      en: 'Spinning in a tight CPU loop vs sleeping in the kernel via Linux `futex` (Fast Userspace Mutex).',
    },
    tags: ['futex', 'spinlock', 'mutex', 'os', 'linux', 'synchronization'],
    intuition: {
      explanation: {
        tr: 'Bir iş parçacığı başka bir işçinin tuttuğu kilidi almaya çalıştığında beklemek zorundadır. Peki beklerken işlemciye ne yaptırmalıyız? Birinci seçenek olan **Spinlock**, kapının önünde durup saniyede milyonlarca kez "Açıldı mı?" diye kontrol etmektir. Kilit göz açıp kapayıncaya kadar boşalacaksa bu çok hızlıdır; ancak kilit milisaniyelerce kapalı kalırsa o çekirdek hiçbir iş yapmadan %100 güç yakar.\n\nİkinci seçenek ise her kilit girişiminde doğrudan işletim sistemine gidip "beni uyut, kilit açılınca uyandır" demektir. Fakat bu da çoğu zaman kimsenin tutmadığı boş kilitlerde bile gereksiz sistem geçişi maliyeti doğurur.\n\n**Futex (Fast Userspace Mutex)** bu iki yaklaşımı akıllıca birleştirir: kilit boşsa çekirdeğe hiç girmeden kullanıcı alanında anında kilidi alır; yalnızca gerçekten başka biriyle çakıştığında çekirdeğe inip uyur.',
        en: 'When a thread attempts to grab a lock held by someone else, it has to wait. One strategy—a **Spinlock**—stays in a tight CPU loop asking "Free yet?" millions of times per second. That wins if the lock clears almost immediately, yet burns 100% of a core doing zero useful work whenever a lock is held for milliseconds.\n\nThe opposite strategy dives straight into the OS kernel to sleep on every lock wait, which adds unnecessary transition overhead even when nobody else wanted the lock.\n\n**Futex (Fast Userspace Mutex)** combines the strengths of both: when a lock is free, the thread claims it straight in user memory with zero OS calls, entering the kernel to sleep *only* when real contention occurs.',
      },
      analogy: {
        title: { tr: 'Kapıda Dikilmek vs Sıra Çağrı Cihazı', en: 'Pacing by the Door vs Restaurant Buzzer' },
        story: {
          tr: 'Kasa 3 saniye boşalacaksa sırada beklemek (**Spin**) hızlıdır; ama yemek 20 dakika sürecekse eline çağrı cihazı (**Futex**) alıp masada oturmak (CPU’yu başkasına vermek) akıllıcadır.',
          en: 'If the counter frees in 2 seconds, stand right there (**Spin**). If it takes 10 minutes, take a pager (**Futex**) and yield your CPU core until buzzed.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Kullanıcı Alanı Durum Tamsayısı ve Çekirdek Bekleme Kuyruğu:** **Futex**, kullanıcı alanındaki 32-bit hizalanmış bir tamsayıyı (`0 = serbest`, `1 = kilitli`, `2 = bekleyen var`) çekirdek içindeki hash-bucket **Bekleme Kuyruğu (Wait Queue)** ile eşler. Aynı hibrit tasarım Windows’ta `WaitOnAddress` (`SRWLOCK`), macOS’ta ise `os_unfair_lock` olarak uygulanır.\n\n**Uyarlanabilir Mutex Akışı (Atomik CAS, Kısa Spin ve `FUTEX_WAIT`/`WAKE`):** Kilit alımında thread önce User Space’te tek bir atomik `CAS(0 -> 1)` dener; çekişmesiz durumda **0 syscall** ve ~10 ns maliyetle geçer. Kilit doluysa modern **Adaptive Mutex** uygulamaları (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) kısa süre (~50–100 döngü) spin attıktan sonra durumu `2` yapıp `futex(addr, FUTEX_WAIT, 2)` ile uyur; kilit sahibi çıkarken durum `2` ise `futex(addr, FUTEX_WAKE, 1)` ile bekleyeni uyandırır.\n\n**Lock Holder Preemption Tehlikesi ve Çekirdek İçi Spinlock Sınırı:** User Space’te ham Spinlock yazmak **Lock Holder Preemption** tuzağını tetikler: OS zamanlayıcısı kilidi tutanı 4 ms duraklatırsa diğer çekirdekler boşuna %100 CPU yakar ve hatta kilit sahibinin tekrar CPU almasını geciktirir. Bu yüzden saf `spin_lock()` yalnızca uyuyamayan **Kernel Space** kesme bağlamlarına aittir.',
        en: '**User-Space State Word & Kernel Wait Queues (Futex Architecture):** A **Futex** pairs one aligned 32-bit User Space integer (`0 = unlocked`, `1 = locked`, `2 = locked with waiters`) with a hash-bucketed **Kernel Wait Queue**—mirrored by `WaitOnAddress` on Windows and `os_unfair_lock` on macOS.\n\n**Adaptive Mutex Flow (Uncontended CAS, Brief Spin & FUTEX_WAIT/WAKE):** Acquisition runs an atomic `CAS(0 -> 1)` purely in User Space, entering uncontended locks in ~10 ns with **zero syscalls**. On contention, modern **Adaptive Mutexes** (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) spin briefly for tens of cycles, transition state to `2`, and sleep via `futex(FUTEX_WAIT, 2)`; unlocking reads `2` and wakes one waiter with `futex(FUTEX_WAKE, 1)`.\n\n**The Lock Holder Preemption Hazard & Kernel-Only Spinlocks:** Raw user-space spinlocks risk **Lock Holder Preemption**: if the OS preempts the holder, waiting cores burn 100% CPU fruitlessly and can starve the holder from resuming—especially under VM/container CPU quotas. Raw `spin_lock()` belongs strictly inside non-sleepable kernel interrupt contexts.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm kullanıcı alanı uygulamalarında ve sunucu çalışma zamanlarında standart dil `Mutex`’lerini (`parking_lot`, `sync.Mutex`, `std::mutex`) kullan; çekişmesiz durumlarda zaten `futex` hızlı yolunu izler.',
          en: 'Use standard futex-backed runtime mutexes (`std::mutex`, Rust `parking_lot`, Go `sync.Mutex`) across all user-space software—they already execute a syscall-free atomic fast path when uncontended.',
        },
        avoidWhen: {
          tr: 'User Space’te özellikle konteyner veya paylaşılan VM ortamlarında `while (!cas()) {}` şeklinde saf Spinlock yazma; OS zamanlayıcısı kilidi tutanı durdurduğunda tüm CPU çekirdeklerin kilitlenir.',
          en: 'Avoid rolling custom busy-wait spinlocks in User Space—especially inside containers or shared VMs where CPU throttling or preemption causes catastrophic lock-holder stalls.',
        },
      },
      tradeoffs: {
        tr: 'User Space’te hiç Context Switch olmayan tek-thread kilit alımı ~10 ns sürer; User Space’te saf Spinlock kullanmak ise OS zamanlayıcısı o thread’i durdurduğunda (**Lock Holder Preemption**) diğer tüm çekirdeklerin boşuna dönmesine yol açar!',
        en: 'Never use raw Spinlocks in normal User Space apps—if the OS preempts the lock holder, every other thread spins helplessly burning 100% CPU!',
      },
      pitfall: {
        tr: 'Tek çekirdekli bir ortamda veya container CPU limiti kısıtlıyken saf Spinlock yazmak, kilidi tutan thread’e CPU sırası vermeyip Deadlock benzeri takılma yaratır.',
        en: 'User-space spinlocks under tight CPU quotas starve the lock-holding thread of CPU time.',
      },
    },
    examples: [
      {
        name: 'Rust `parking_lot::Mutex` / Go `sync.Mutex`',
        category: 'Language Runtimes',
        usage: {
          tr: 'Çekişmesiz durumlarda tek atomik CAS ile syscall’sız kilit alıp çekişmede futex uyumasını kullanır.',
          en: 'Takes uncontended locks with one atomic CAS and sleeps via OS futex on contention.',
        },
      },
      {
        name: 'Linux Kernel `spin_lock()`',
        category: 'OS Internals',
        usage: {
          tr: 'Interrupt handler’ların uyuyamadığı çekirdek içi ultra kısa kritik bölgelerde kesmeler kapalıyken kullanılır.',
          en: 'Used inside non-sleepable kernel interrupt contexts for nanosecond critical sections.',
        },
      },
    ],
    prerequisites: ['mutex-semaphore-atomic', 'kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: 'Futex kilit boşken User Space’te kalıp gereksiz syscall maliyetini atlar', en: 'Futex avoids kernel syscalls completely on uncontended locks' },
      },
    ],
    keyTakeaways: [
      { tr: 'Futex: boşta 0 syscall (User Space), doluyken uyku (Kernel).', en: 'Futex: zero syscalls when free, kernel sleep when contended.' },
      { tr: 'User Space’te kendi Spinlock’unu yazma; standart `Mutex` kullan.', en: 'Never roll user-space spinlocks; use OS/runtime `Mutex`.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Spinlock (Meşgul Bekleme)', en: 'Spinlock (Busy Wait)' },
      rightTitle: { tr: 'Futex / Adaptive Mutex', en: 'Futex / Hybrid Mutex' },
      rows: [
        {
          aspect: { tr: 'CPU Kullanımı', en: 'CPU Usage' },
          left: { tr: 'Beklerken %100 çekirdek yakar', en: 'Burns 100% core while waiting' },
          right: { tr: 'Thread uyur, CPU başka işe geçer', en: 'Sleeps thread, yields CPU' },
        },
        {
          aspect: { tr: 'Uygun Olduğu Yer', en: 'Appropriate Scope' },
          left: { tr: 'Sadece Kernel kesme bağlamları', en: 'Kernel interrupt handlers only' },
          right: { tr: 'Tüm uygulama & sunucu kodları', en: 'All user-space apps & servers' },
        },
      ],
    },
  },
  {
    id: 'hugepages-cow-mmap',
    parentId: 'page-table-tlb',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'HugePages, Copy-on-Write (`fork`) & `mmap`',
      en: 'HugePages, Copy-on-Write & Memory-Mapped Files',
    },
    shortSummary: {
      tr: '2 MB sayfalarla TLB hızlandırma, Redis `BGSAVE`’in `fork()` sırrı ve dosyaları doğrudan bellek gibi okuma (`mmap`).',
      en: 'Scaling TLB reach with 2 MB pages, how Redis snapshots via Copy-on-Write, and zero-copy `mmap`.',
    },
    tags: ['hugepages', 'cow', 'copy-on-write', 'mmap', 'fork', 'redis', 'sqlite'],
    intuition: {
      explanation: {
        tr: 'Modern sunucularda onlarca veya yüzlerce gigabayt bellek standart hale geldi. Ancak bu dev belleği klasik küçük sayfalara böldüğünde milyonlarca kayıt oluşur ve işlemcinin küçük adres kısayol önbelleği bu kalabalığa yetişemez. Sayfa boyutunu çok daha büyük parçalara çıkarmak (**HugePages**), aynı önbelleğin yüzlerce kat daha geniş belleği tek seferde kapsamasını sağlar.\n\nÖte yandan bir program kendi kopyasını oluştururken tüm belleği baştan çoğaltmak çok yavaş olurdu. **Copy-on-Write (`CoW`)** sayesinde iki süreç başlangıçta aynı fiziksel sayfaları salt-okunur paylaşır ve yalnızca bir sayfa değiştirildiğinde o tek parça kopyalanır.\n\n**`mmap()`** ise dosyaları aracı okuma tamponlarından geçirmeden doğrudan uygulamanın bellek alanına bağlar; böylece veritabanları ve dev yapay zeka modelleri gigabaytlarca veriyi beklemeden kullanır.',
        en: 'Modern servers routinely hold 64 GB to 256 GB of RAM, yet carving all of it into tiny uniform pages generates tens of millions of entries that quickly overwhelm the CPU’s fast address cache. **HugePages** expand page size dramatically so that the exact same cache covers hundreds of times more memory at once.\n\nMeanwhile, duplicating an entire process’s RAM every time it spawns a helper worker would stall servers. **Copy-on-Write (`CoW`)** avoids upfront copying by letting parent and child share identical pages read-only—copying only individual pages when modified.\n\nFinally, **memory-mapped files (`mmap`)** wire disk contents straight into virtual address space, letting databases and AI engines access multi-gigabyte files without extra buffer copies.',
      },
      analogy: {
        title: { tr: 'Paylaşılan Ders Notları (Copy-on-Write)', en: 'Shared Textbook + Photocopy Only Edits' },
        story: {
          tr: '500 sayfalık kitabı arkadaşınla paylaşırken baştan fotokopi çekmezsiniz—ikiniz de aynı sayfaları okursunuz. Sadece 12. sayfaya not karalamak istersen o tek sayfayı fotokopi çekersin!',
          en: 'Instead of photocopying a 500-page book upfront, share it—only photocopy page 12 if someone writes on it!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Explicit HugePages vs Transparent Huge Pages (THP) ve `mmap()`:** Linux 2 MB büyük sayfaları iki modda sunar: yönetici tarafından `vm.nr_hugepages` ile önceden ayrılan ve takasa atılmayan **Explicit HugePages** ile `khugepaged` arka plan servisinin 4 KB sayfaları otomatik birleştirdiği **THP**. **`mmap()`** ise dosya ofsetlerini doğrudan **OS Page Cache** destekli sanal adreslere bağlayarak `read()` kopyalama katmanını atlar.\n\n**`fork()` Copy-on-Write Mekaniği ve THP Yazma Amplifikasyonu:** Redis `BGSAVE` çalıştırıp `fork()` çağırdığında çekirdek yalnızca Sayfa Tablosunu kopyalar ve tüm yazılabilir PTE’leri **Read-Only** işaretler. Ana süreç bir anahtarı değiştirdiğinde yazma koruması Page Fault’u tetiklenir ve yalnızca o **4 KB** sayfa kopyalanır; ancak THP açıksa çekirdek 4 KB yerine koca bir **2 MB** sayfayı çoğaltmak zorunda kalıp gecikme sıçraması ve bellek şişmesi yaratır.\n\n**Üretim Ayarları (PostgreSQL vs Redis) ve LLM Sıfır-Kopya Yükleme:** Bu fark üretimde kritik önem taşır: **PostgreSQL** `shared_buffers` için **Explicit HugePages** TLB Miss oranını ciddi biçimde düşürürken, **Redis** sunucularında **THP** mutlaka kapatılır. Yapay zekada ise **Safetensors** ve **LMDB**, çok gigabaytlı model ağırlıklarını `mmap()` ile anında yükler ve işçi süreçler arasında paylaşır.',
        en: '**Explicit HugePages vs Transparent Huge Pages (THP) & mmap:** Linux provides 2 MB large pages in two modes: **Explicit HugePages** (pre-allocated via `vm.nr_hugepages`, pinned in RAM, never swapped) and **THP**, where kernel daemon `khugepaged` merges 4 KB pages automatically. Meanwhile, **`mmap()`** maps file offsets directly into virtual space backed by the **OS Page Cache**, bypassing user-space `read()` buffer copies.\n\n**Copy-on-Write Page Faults & THP Write Amplification:** When Redis runs `BGSAVE`, `fork()` clones only Page Table entries and marks writable PTEs **Read-Only**. Mutating a key triggers a write-protection Page Fault that copies *only* that single 4 KB frame—yet with **THP** enabled, CoW must copy an entire **2 MB** chunk instead of 4 KB, causing latency spikes and RAM amplification.\n\n**Production Tuning (PostgreSQL vs Redis) & Zero-Copy AI Weights:** Knowing this distinction prevents production outages: **PostgreSQL** gains major throughput from **Explicit HugePages** on large `shared_buffers`, whereas **Redis** operators explicitly disable **THP**. In AI infrastructure, **Safetensors** and **LMDB** rely on `mmap()` to load multi-gigabyte model weights instantaneously and share pages across workers.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük PostgreSQL `shared_buffers` havuzlarında **Explicit HugePages**, salt-okunur büyük dosyalarda veya LLM model ağırlıklarında (Safetensors/LMDB) sıfır-kopya okuma için **`mmap()`**, hızlı anlık yedeklerde **CoW `fork()`** kullan.',
          en: 'Enable **Explicit HugePages** for large PostgreSQL `shared_buffers`, use **`mmap()`** for zero-copy reads of large read-heavy files or LLM weights (Safetensors), and leverage **CoW `fork()`** for fast snapshots.',
        },
        avoidWhen: {
          tr: 'Redis veya düşük gecikmeli bellek içi sistemlerde **Transparent Huge Pages (THP)**’yi açık bırakma; ayrıca `fork()` sırasında yoğun yazma trafiği alırken boş RAM payı (%50’ye yakın güvenlik payı) bırakmayı ihmal etme.',
          en: 'Disable **Transparent Huge Pages (THP)** for Redis-like workloads, and avoid triggering `BGSAVE` CoW forks on a >80% full host under heavy write load without enough headroom.',
        },
      },
      tradeoffs: {
        tr: '`mmap` rastgele küçük okumalarda çok hızlıdır ama bir sayfada disk I/O hatası (`SIGBUS`) veya kontrolsüz OS eviction yaşandığında veritabanının bellek kontrolünü zorlaştırır.',
        en: '`mmap` simplifies zero-copy reads, yet surrenders fine-grained eviction and async I/O error handling to the OS kernel.',
      },
      pitfall: {
        tr: 'Redis sunucusu %95 RAM doluyken `BGSAVE` (`fork()`) çalıştırıp yoğun yazma alırsa Copy-on-Write neredeyse tüm sayfaları kopyalar ve RAM kullanımı aniden 2 katına çıkıp OOM yer!',
        en: 'Triggering Copy-on-Write snapshots (`BGSAVE`) on a nearly full Redis instance under heavy writes can double RAM usage and OOM.',
      },
    },
    examples: [
      {
        name: 'Redis `BGSAVE` (`fork` + CoW)',
        category: 'In-Memory DB',
        usage: {
          tr: 'Ana thread istemcilere yanıt vermeye devam ederken çocuk süreç CoW snapshot’ı diske yazar.',
          en: 'Forks a child process in milliseconds to dump RDB snapshots using OS Copy-on-Write.',
        },
      },
      {
        name: 'LMDB / Safetensors (`mmap`)',
        category: 'AI & Storage',
        usage: {
          tr: 'Dev yapay zeka model ağırlıklarını Python/C++ belleğine kopyalamadan doğrudan `mmap` ile yükler.',
          en: 'Loads multi-gigabyte LLM weights instantly via zero-copy `mmap`.',
        },
      },
    ],
    prerequisites: ['page-table-tlb'],
    crossLinks: [
      {
        targetId: 'wal-recovery',
        relation: { tr: 'Explicit buffer pool + WAL vs `mmap` veritabanı motorlarında iki ana ekoldür', en: 'Buffer-pool + WAL vs `mmap` are two core DB storage architectures' },
      },
    ],
    keyTakeaways: [
      { tr: 'Copy-on-Write yalnızca değiştirilen 4 KB sayfaları kopyalar.', en: 'Copy-on-Write duplicates only modified pages.' },
      { tr: 'HugePages (2 MB) büyük belleklerde TLB Miss oranını düşürür.', en: '2 MB HugePages dramatically extend TLB coverage.' },
      { tr: 'Redis için THP kapat, PostgreSQL için Explicit HugePages aç.', en: 'Disable THP for Redis; configure static HugePages for Postgres.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'p', label: { tr: 'Ana Süreç (`fork`)', en: 'Parent (`fork`)' } },
        { id: 'sh', label: { tr: 'Ortak Fiziksel Sayfalar (RO)', en: 'Shared Physical Pages (RO)' } },
        { id: 'wr', label: { tr: 'Yazma Olursa -> Tek Sayfa Kopyala', en: 'On Write -> Copy 1 Page' } },
      ],
      edges: [
        { id: 'cw1', from: 'p', to: 'sh' },
        { id: 'cw2', from: 'sh', to: 'wr' },
      ],
      steps: [
        {
          label: { tr: '1. Anlık Paylaşım', en: '1. Instant Share' },
          description: { tr: '`fork()` fiziksel RAM’i kopyalamaz; sadece Page Table’ları salt-okunur paylaşır.', en: '`fork()` shares existing physical frames read-only in milliseconds.' },
          activeNodeIds: ['p', 'sh'],
          activeEdgeIds: ['cw1'],
        },
        {
          label: { tr: '2. İhtiyaç Halinde Kopya', en: '2. Lazy Copy on Write' },
          description: { tr: 'Sadece değişiklik yapılan sayfa için Page Fault tetiklenip özel kopya açılır.', en: 'Writing to a shared page triggers a fault that copies just that single page.' },
          activeNodeIds: ['wr'],
          activeEdgeIds: ['cw2'],
        },
      ],
    },
  },
  {
    id: 'ebpf-observability',
    parentId: 'interrupts-io',
    pillarId: 'os',
    depth: 4,
    title: {
      tr: 'eBPF: Çekirdek İçinde Güvenli Programlama',
      en: 'eBPF: Programmable Linux Kernel Tracing & Networking',
    },
    shortSummary: {
      tr: 'Linux çekirdeğini yeniden derlemeden veya çökertmeden ağ paketlerini ve sistem çağrılarını canlı izleme/yönlendirme.',
      en: 'Running sandboxed, verifier-checked bytecode inside the Linux kernel for zero-overhead tracing & networking.',
    },
    tags: ['ebpf', 'linux', 'cilium', 'observability', 'kernel', 'xdp'],
    intuition: {
      explanation: {
        tr: 'Normalde bir işletim sistemi çekirdeğinin içine özel kod eklemek son derece risklidir: çekirdek içindeki tek bir hatalı bellek adresi veya sonsuz döngü tüm sunucuyu anında kilitler. Bu yüzden geliştiriciler yıllarca ağ trafiğini veya uygulama gecikmelerini izlemek için veriyi yavaşça kullanıcı alanına kopyalayan ağır araçlara mahkûm kaldı.\n\n**eBPF**, Linux çekirdeğinin içine güvenli bir sanal kum havuzu getirir. Tıpkı web tarayıcılarının dışarıdan gelen betikleri yalıtılmış biçimde çalıştırması gibi, eBPF de yazdığın küçük gözlem veya filtreleme programlarını çekirdek olaylarına bağlar—ancak çalıştırmadan önce katı bir denetçi kodun güvenli olduğunu doğrular.\n\nOnaylanan kod doğrudan makine hızında çalıştığı için uygulamalara tek satır izleme SDK’sı eklemeden tüm sistemi düşük yükle gözlemlemeyi ve ağ saldırılarını daha kapıda durdurmayı mümkün kılar.',
        en: 'Injecting custom code straight into an operating system kernel used to be terrifying—a single stray pointer or infinite loop crashes the entire machine. For decades, engineers avoided touching the kernel and paid steep overhead copying packets and logs up to User Space.\n\n**eBPF** introduces a strictly verified sandbox right inside the Linux kernel. Just as browsers safely run untrusted scripts inside isolated environments, eBPF attaches tiny bytecode programs to kernel events—after an automated safety checker proves the code cannot loop forever or read forbidden memory.\n\nOnce verified and compiled to native speed, eBPF unlocks near-zero-overhead observability across every running app without modifying application code, alongside wire-speed network filtering.',
      },
      analogy: {
        title: { tr: 'Kavanozda Çalışan Güvenli Sensörler', en: 'Sandbox Sensors Inside the Engine' },
        story: {
          tr: 'Uçak motorunu söküp yeniden kaynak yapmadan, motorun her noktasına uçuş güvenliği onaylı (Verifier) minik sensörler yapıştırıp anlık veri okumak gibidir.',
          en: 'Attach flight-certified sensors straight onto the running jet engine without risking a mid-air shutdown.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Çekirdek Kancaları ve XDP Sürücü Katmanı:** eBPF bytecode programları çekirdekteki dinamik kancalara (**Hooks**) bağlanır: çekirdek fonksiyonları için `kprobes`/`fentry`, kararlı çekirdek olayları için `tracepoints`, kullanıcı ikili dosyaları için `uprobes`, soket filtreleri ve doğrudan ağ kartı sürücüsü içinde çalışan **XDP (eXpress Data Path)**.\n\n**`eBPF Verifier` Statik Kanıtı, JIT Derleme ve `eBPF Maps`:** `bpf()` sistem çağrısıyla yüklenen bytecode, önce **eBPF Verifier**’ın DAG dallanma analizinden geçer: sınırsız döngü, null/sınır dışı işaretçi veya 512 bayt yığın aşımı varsa program reddedilir. Onaylanan kod **JIT Compiler** ile native x86/ARM makine koduna çevrilir ve milyonlarca ham olayı User Space’e dökmek yerine çekirdek içi **eBPF Maps** (hash tabloları, per-CPU histogramlar, ring buffer) içinde özetlenir.\n\n**Hat Hızında DDoS Savunması ve Cilium Kubernetes Ağı:** **XDP**, saldırı paketlerini Linux çekirdeği henüz `sk_buff` yapısı bile ayırmadan NIC sürücüsünde çekirdek başına saniyede onlarca milyon paket hızında (`XDP_DROP`) düşürür. Kubernetes’te **Cilium**, `O(n)` `iptables` zincirlerini `O(1)` eBPF hash haritalarıyla değiştirirken Pixie/Datadog <%1 yükle sürekli profiling sağlar.',
        en: '**Dynamic Kernel Hooks & NIC-Level XDP Execution:** eBPF bytecode attaches dynamically to kernel **Hooks**: `kprobes`/`fentry` on kernel functions, stable `tracepoints`, `uprobes` on user binaries, socket filters, and **XDP (eXpress Data Path)** directly inside the network driver.\n\n**Static Verifier Proofs, Native JIT & Kernel eBPF Maps:** Loaded via the `bpf()` syscall, the **eBPF Verifier** symbolically walks all DAG paths—rejecting unbounded loops, out-of-bounds pointers, or violations of the 512-byte stack cap. Verified bytecode is **JIT-compiled** into native CPU instructions, aggregating metrics inside shared **eBPF Maps** (hash tables, per-CPU arrays, ring buffers) rather than flooding User Space with raw events.\n\n**Wire-Speed DDoS Mitigation & O(1) Kubernetes Networking (Cilium):** With **XDP**, edge networks drop DDoS floods via `XDP_DROP` inside the NIC driver before Linux allocates an `sk_buff` struct, hitting tens of millions of packets per second per core. In Kubernetes, **Cilium** replaces `O(n)` `iptables` chains with `O(1)` eBPF lookups while enabling <1%-overhead continuous profiling.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük Kubernetes kümelerinde hızlı ağ/güvenlik politikası (**Cilium**), sıfır-SDK sistem/ağ gözlemlenebilirliği (profiling, syscall/TLS tracing) veya ağ kartı hızında DDoS filtreleme (**XDP**) gerektiğinde eBPF kullan.',
          en: 'Use eBPF for scalable Kubernetes networking (**Cilium**), zero-instrumentation profiling and HTTP/syscall observability, or NIC-level **XDP** DDoS packet filtering.',
        },
        avoidWhen: {
          tr: 'Basit bir uygulama içi iş mantığı metriği (ör. "kaç sipariş tamamlandı") için karmaşık eBPF C/Rust kancaları yazma; uygulama içi Prometheus sayacı hem daha basit hem çekirdek sürümünden bağımsızdır.',
          en: 'Avoid writing custom kernel eBPF probes for straightforward business metrics (like checkout counts) when a standard in-app Prometheus counter is simpler and portable across kernel versions.',
        },
      },
      tradeoffs: {
        tr: 'Sıfıra yakın gözlem yükü (overhead) sunar ama Verifier sınırları (sınırlı stack 512B, döngü sınırları) ve modern Linux çekirdeği (5.10+) gereksinimi taşır.',
        en: 'Near-zero runtime overhead, constrained by strict Verifier bounds (512B stack, bounded loops) and kernel version requirements.',
      },
      pitfall: {
        tr: 'Yüksek trafikli bir syscall’a (ör. her `read()`) filtresiz eBPF logu bağlayıp tüm olayları User Space ring buffer’ına dökmek gözlem aracının kendisini darboğaza çevirir (çekirdek içinde **eBPF Map** ile özetle!).',
        en: 'Streaming every single `read()` event to User Space floods buffers—aggregate histograms inside **eBPF Maps** in kernel space first.',
      },
    },
    examples: [
      {
        name: 'Cilium (Kubernetes Networking)',
        category: 'Cloud Native',
        usage: {
          tr: 'Binlerce Kubernetes servis kuralını O(1) eBPF hash haritalarıyla yönlendirir.',
          en: 'Replaces O(n) `iptables` chains with O(1) eBPF kernel routing and policy.',
        },
      },
      {
        name: 'Cloudflare XDP DDoS Mitigation',
        category: 'Security',
        usage: {
          tr: 'Saldırı paketlerini Linux ağ yığınına bile girmeden saniyede milyonlarca paket hızında atar.',
          en: 'Drops DDoS packets at NIC wire speed via eBPF XDP.',
        },
      },
    ],
    prerequisites: ['interrupts-io', 'turing-halting'],
    crossLinks: [
      {
        targetId: 'turing-halting',
        relation: { tr: 'eBPF Verifier, yüklenen kodun sonlanacağını (Halting) statik olarak kanıtlar', en: 'The eBPF Verifier statically proves bounded termination' },
      },
    ],
    keyTakeaways: [
      { tr: 'eBPF = Çekirdeği çökertmeden sandbox içinde çalışan JIT kod.', en: 'eBPF runs Verifier-checked, JIT-compiled hooks inside the Linux kernel.' },
      { tr: 'XDP paketleri ağ kartı seviyesinde işleyerek DDoS ve Kubernetes ağını hızlandırır.', en: 'XDP and Cilium accelerate DDoS filtering and Kubernetes networking.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'c', label: { tr: 'eBPF Bytecode', en: 'eBPF Bytecode' } },
        { id: 'ver', label: { tr: 'Kernel Verifier (Güvenlik & Döngü)', en: 'Kernel Verifier (Safety)' } },
        { id: 'jit', label: { tr: 'Native JIT + XDP / Map', en: 'Native JIT + XDP / Map' } },
      ],
      edges: [
        { id: 'eb1', from: 'c', to: 'ver' },
        { id: 'eb2', from: 'ver', to: 'jit', label: { tr: 'onaylanırsa', en: 'if proven safe' } },
      ],
      steps: [
        {
          label: { tr: '1. Statik Kanıt', en: '1. Static Verification' },
          description: { tr: 'Verifier geçersiz bellek erişimi ve sonsuz döngü olmadığını kanıtlar.', en: 'Verifier proves bounded loops and safe pointer bounds.' },
          activeNodeIds: ['c', 'ver'],
          activeEdgeIds: ['eb1'],
        },
        {
          label: { tr: '2. Çekirdek Hızı', en: '2. Kernel Execution' },
          description: { tr: 'Kod makine diline derlenir ve XDP/syscall kancalarında <1% yükle çalışır.', en: 'JIT-compiled bytecode executes directly on kernel events with tiny overhead.' },
          activeNodeIds: ['jit'],
          activeEdgeIds: ['eb2'],
        },
      ],
    },
  },
  {
    id: 'bgp-internet-backbone',
    parentId: 'dns-records-anycast',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'BGP & Otonom Sistemler (İnternetin Omurgası)',
      en: 'BGP & Autonomous Systems (Internet Backbone)',
    },
    shortSummary: {
      tr: 'Dünyadaki binlerce ISP ve bulut devinin (Google, AWS, Türk Telekom) birbirine "Hangi IP’ye benden gidilir?" dediği protokol.',
      en: 'How global ISPs and cloud networks exchange reachability across Autonomous Systems.',
    },
    tags: ['bgp', 'autonomous system', 'asn', 'anycast', 'routing', 'internet'],
    intuition: {
      explanation: {
        tr: 'İnternet tek bir şirkete veya merkezi bir santrale ait değildir; dünya genelinde internet servis sağlayıcıları, bulut devleri ve üniversiteler gibi on binlerce bağımsız ağın birbirine kablo bağlamasıyla oluşan bir "ağlar ağıdır". Peki ev modeminden çıkan bir paketin, kıtalar ötesindeki bir sunucuya hangi şirketlerin hatlarından geçerek ulaşacağına kim karar verir?\n\n**BGP (Border Gateway Protocol)**, bu bağımsız ağların birbirine gönderdiği küresel rota anonsudur. Her ağ komşularına hangi adres bloklarının kendisinde bulunduğunu ve hangi aktarma hatlarından ulaşılabileceğini duyurur; okyanus altındaki bir kablo koptuğunda komşular bu haritayı dinamik olarak günceller.\n\nBu merkeziyetsiz güven modeli internetin on yıllarca dirençli kalmasını sağladı; ancak doğrulama olmadan yanlış yapılan tek bir anons küresel trafiği saniyeler içinde yanlış yöne çekip büyük kesintilere yol açabilir.',
        en: 'The internet has no single owner or central master switch. Instead, it is a mesh of tens of thousands of independent networks—local ISPs, cloud providers, and universities—interconnecting voluntarily.\n\n**BGP (Border Gateway Protocol)** is the global announcement language they use to advertise reachability. Each network broadcasts to its neighbors which address ranges live inside it and how many network hops lie along the way, letting global paths adapt dynamically whenever undersea cables snap.\n\nThis decentralized cooperation kept the internet resilient for decades—yet without strong verification, a single misconfigured announcement can accidentally divert or blackhole global traffic in seconds.',
      },
      analogy: {
        title: { tr: 'Havayolu Aktarma Tabelaları', en: 'Airline Inter-Hub Route Announcements' },
        story: {
          tr: 'İstanbul Havalimanı tüm şehirlere "Tokyo’ya en kısa benden 1 aktarmayla gidersin" diye duyuru geçer; diğer havalimanları da en kısa AS zincirini seçer.',
          en: 'Hubs broadcast which destinations they reach and in how many hops; neighboring carriers pick the shortest path.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Path-Vector Protokolü, ASN ve Döngü Önleme (`TCP/179` & `AS_PATH`):** BGP, TCP port `179` üzerinde çalışan bir **Path-Vector** protokolüdür. Duyurulan her **IP Öneki (Prefix)** geçilen **Otonom Sistem Numaralarının (ASN)** sıralı listesini (`AS_PATH`) taşır; bir yönlendirici kendi ASN’sini listede görürse yönlendirme döngüsünü önlemek için rotayı anında reddeder.\n\n**Politika Öncelikli Rota Seçimi ve Donanım TCAM Yönlendirmesi:** BGP rota seçimi ham mesafeden önce ticari politikaya bakar: yönlendiriciler önce **`Local_Pref`** (ücretli transit yerine ücretsiz IXP peering veya müşteri hattını seçme), ardından en kısa **`AS_PATH` uzunluğu** ve **MED** değerini sıralar. Çekirdek yönlendiriciler 950.000+ küresel IPv4 önekini **TCAM / Radix Trie** donanım tablolarında tutarak terabit hızında **Longest Prefix Match** yapar.\n\n**RPKI / ROA Rota Güvenliği ve Çekirdek Kesinti Riski:** Geleneksel BGP güvene dayandığından hatalı **Route Leak** veya **BGP Hijack** olayları trafiği yanlış ağa çekebilir; modern ağlar bunu **RPKI** ve kriptografik **ROA** kayıtlarıyla geçersiz anonsları düşürerek engeller. Ayrıca BGP öneklerini geri çekmek (2021 Meta kesintisinde olduğu gibi) aynı anda DNS’i ve uzaktan SSH erişimini de kestiği için bant dışı (out-of-band) konsol erişimi şarttır.',
        en: '**Path-Vector Mechanics, ASNs & Loop Prevention:** **BGP** runs over TCP port `179` as a **Path-Vector** protocol: every announced **IP Prefix** carries the ordered sequence of **Autonomous System Numbers (ASNs)** traversed (`AS_PATH`), letting routers reject any path containing their own ASN to prevent routing loops.\n\n**Policy-Driven Path Selection & TCAM Prefix Lookup:** BGP ranks business policy ahead of raw hop count: routers evaluate **`Local_Pref`** first (favoring free IXP peering or customer links over paid transit), followed by shortest **`AS_PATH` length**, origin, and **MED**. Core internet routers index 950,000+ global IPv4 routes in hardware **TCAM / Radix Tries** for terabit-scale **Longest Prefix Match**.\n\n**RPKI Cryptographic Validation & Route-Withdrawal Outages:** Because legacy BGP relied on mutual trust, accidental **Route Leaks** or **BGP Hijacks** could divert global traffic; modern networks enforce **RPKI** with signed **ROA** certificates to drop invalid origin announcements automatically. Crucially, withdrawing your own BGP prefixes (as in the 2021 Meta outage) severs authoritative DNS and remote management simultaneously—requiring out-of-band console access.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kendi IP bloklarını birden fazla ISP’ye bağlarken (multi-homing), küresel **Anycast** servisleri kurarken veya kendi sunucu ağında rota güvenliği için **RPKI** doğrulaması uygularken BGP mimarisini kullan.',
          en: 'Use BGP when multi-homing your own IP space across multiple transit ISPs, deploying global **Anycast** PoPs, or enforcing **RPKI** route-origin validation at network edges.',
        },
        avoidWhen: {
          tr: 'Standart bulut uygulamalarında BGP’yi elle yönetmeye kalkışma (AWS/Cloudflare yönetilen Anycast ve VPC yönlendirmesi sunar); ayrıca RPKI/filtre otomasyonu olmadan ham BGP konfigürasyonuyla canlı çekirdek değişiklikleri yapma.',
          en: 'Avoid managing raw BGP sessions yourself for standard cloud apps when managed cloud Anycast/VPCs suffice—and never push live BGP policy edits without automated prefix filters and out-of-band access.',
        },
      },
      tradeoffs: {
        tr: 'Güven tabanlı açık mimarisi internetin esnekçe büyümesini sağladı; ancak RPKI uygulanmadığında yanlış bir BGP duyurusu (Route Leak) saatlerce küresel internet kesintisi yaratabilir.',
        en: 'Trust-based peering enabled internet scale, yet missing RPKI validation allows misconfigured route leaks to blackhole traffic globally.',
      },
      pitfall: {
        tr: '2021 Facebook/WhatsApp büyük kesintisi gibi olaylarda, BGP anonsları geri çekildiğinde DNS sunucularına giden yol da kaybolur ve mühendisler uzaktan sunuculara erişemez!',
        en: 'Withdrawing BGP prefixes disconnects authoritative DNS and remote management simultaneously—requiring out-of-band console access.',
      },
    },
    examples: [
      {
        name: 'Cloudflare / Google Anycast BGP',
        category: 'Global Edge',
        usage: {
          tr: 'Aynı IP önekini 300+ şehirde BGP ile anons ederek kullanıcıların otomatik en yakın merkeze gitmesini sağlar.',
          en: 'Announces identical IP prefixes globally via BGP so users hit the nearest PoP.',
        },
      },
      {
        name: 'RPKI (Resource Public Key Infrastructure)',
        category: 'Routing Security',
        usage: {
          tr: 'Hangi ASN’nin hangi IP bloğunu anons etmeye yetkili olduğunu kriptografik olarak doğrular.',
          en: 'Cryptographically signs IP-to-ASN ownership to block BGP hijacking.',
        },
      },
    ],
    prerequisites: ['dns-records-anycast', 'ip-nat-subnetting'],
    crossLinks: [
      {
        targetId: 'public-key-crypto',
        relation: { tr: 'RPKI BGP rota kaçırmalarını önlemek için açık anahtar sertifikaları kullanır', en: 'RPKI secures BGP announcements with public-key certificates' },
      },
    ],
    keyTakeaways: [
      { tr: 'İnternet merkezi değil, BGP ile konuşan binlerce otonom ağdır (AS).', en: 'The internet is thousands of Autonomous Systems peering via BGP.' },
      { tr: 'RPKI olmadan yanlış BGP anonsları küresel kesinti (Route Leak) yapabilir.', en: 'RPKI validates route origins to prevent global BGP leaks.' },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'isp', label: { tr: 'Yerel ISP (AS9121)', en: 'Local ISP (AS9121)' } },
        { id: 'ixp', label: { tr: 'IXP Değişim Noktası', en: 'IXP Peering Hub' } },
        { id: 'cf', label: { tr: 'Cloudflare (AS13335)', en: 'Cloudflare (AS13335)' } },
      ],
      edges: [
        { id: 'bg1', from: 'cf', to: 'ixp', label: { tr: '1.1.1.0/24 anonsu', en: 'announce /24' } },
        { id: 'bg2', from: 'ixp', to: 'isp', label: { tr: 'RPKI onaylı yol', en: 'RPKI valid path' } },
      ],
      steps: [
        {
          label: { tr: '1. Önek Duyurusu', en: '1. Prefix Announcement' },
          description: { tr: 'Hedef ağ sahip olduğu IP bloğunu komşularına BGP ile ilan eder.', en: 'Origin ASN announces its IP prefixes across peering links.' },
          activeNodeIds: ['cf', 'ixp'],
          activeEdgeIds: ['bg1'],
        },
        {
          label: { tr: '2. En İyi Rotayı Seç', en: '2. Path Selection' },
          description: { tr: 'ISP RPKI ile doğrulanmış en kısa/tercih edilen AS-Path rotasını tabloya yazar.', en: 'ISP validates via RPKI and installs the shortest policy-approved AS path.' },
          activeNodeIds: ['isp'],
          activeEdgeIds: ['bg2'],
        },
      ],
    },
  },
  {
    id: 'tcp-congestion-bbr',
    parentId: 'quic-http3',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'Ağ Tıkanıklık Kontrolü: Cubic vs Google BBR',
      en: 'Congestion Control: Loss-Based (Cubic) vs BBR',
    },
    shortSummary: {
      tr: 'İnternet borusu dolduğunda paketlerin düşmesini beklemek (`Cubic`) yerine borunun hızını ve gecikmesini ölçmek (`BBR`).',
      en: 'Measuring bottleneck bandwidth & RTT (`BBR`) instead of filling router buffers until packets drop (`Cubic`).',
    },
    tags: ['bbr', 'cubic', 'congestion control', 'bufferbloat', 'tcp', 'quic'],
    intuition: {
      explanation: {
        tr: 'İnternet üzerinden veri gönderirken hız sınırı yolun en dar köprüsüne bağlıdır ve protokoller bu kapasiteyi önceden bilmediği için hızı dinamik olarak yoklar. Geleneksel yaklaşım olan **Cubic**, yolun dolduğunu yalnızca yönlendirici belleği ağzına kadar taşıp **paket düştüğünde** anlar ve o anda hızını sertçe keser.\n\nAncak modern modemler ve baz istasyonları dev tampon bellekler taşıdığı için paket düşene kadar saniyelerce kuyruk birikir (**Bufferbloat**)—sonuçta indirme hızı yüksek görünse bile görüntülü aramalarda veya oyunlarda gecikme fırlar. Üstelik kablosuz ağdaki tek bir rastgele parazit kaybı bile geleneksel algoritmayı yol tıkandı sanıp hızı gereksiz yere yarıya düşürmeye iter.\n\n**Google BBR** çarpışmayı beklemez: yolun gerçek akış kapasitesini ve kuyruksuz en düşük gidiş-dönüş süresini sürekli ölçerek paketleri dar boğazın tam kapasitesinde pürüzsüzce akıtır.',
        en: 'Sending bytes across the internet means probing capacity dynamically without knowing the slowest bottleneck link upfront. Traditional congestion control like **Cubic** treats packet drops as its only warning sign: it accelerates until a router buffer overflows, then slams on the brakes.\n\nOnce modern modems and cell towers shipped oversized memory buffers, queues began swelling for hundreds of milliseconds before dropping a single packet (**Bufferbloat**)—making live calls laggy even on fast broadband. Worse, one random Wi-Fi radio glitch tricks loss-based algorithms into slashing speed unnecessarily.\n\n**Google BBR** avoids waiting for overflow: it actively measures true bottleneck throughput and clean round-trip delay, pacing packets smoothly right at pipe capacity without filling router queues.',
      },
      analogy: {
        title: { tr: 'Huniye Su Dökmek', en: 'Pouring Water into a Funnel' },
        story: {
          tr: 'Cubic huninin üstünden su taşana kadar döker. BBR ise huninin alt deliğinden ne kadar hızlı aktığını ölçer ve tam o hızda döker—hiç taşma veya birikme olmaz!',
          en: 'Cubic pours faster until the funnel overflows. BBR measures the spout’s outflow rate and pours at that exact speed—zero overflow!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Loss-Based Cubic vs Model-Based BDP Hedefi (`BtlBw × RTprop`):** **Cubic**, tıkanıklık penceresini (`cwnd`) zamanın kübik fonksiyonuyla büyütüp paket kaybında %30 düşüren **Loss-Based** bir yöntemdir. **BBR** ise **Model-Based** çalışarak Kleinrock’un en verimli noktası olan **BDP (`BtlBw × RTprop`)** değerini hedefler—bu noktada hat %100 doludur ama yönlendirici kuyrukları boş kalır.\n\n**BBR Durum Döngüsü (`ProbeBW`, `ProbeRTT`) ve Packet Pacing:** BBR sürekli iki pencere ölçümünü günceller: maksimum teslim hızı (**`BtlBw`**) ve son 10 saniyedeki en düşük gidiş-dönüş süresi (**`RTprop` / `minRTT`**). **`ProbeBW`** fazında `1.25x` hızla kapasite yoklayıp hemen `0.75x` ile mikro kuyruğu boşaltır, periyodik **`ProbeRTT`** fazında ise gerçek `minRTT`’yi yeniler ve Linux `fq` zamanlayıcısıyla **Packet Pacing** uygulayarak paketleri eşit yayar.\n\n**Kayıplı Mobil Ağ Kazançları ve BBRv1 Adillik Evrimi (`BBRv2`/`v3`):** Linux kenarlarında (`tcp_congestion_control=bbr` + `fq`) ve QUIC’te BBR, YouTube yeniden tamponlama oranlarını küresel çapta düşürüp kayıplı mobil ağlarda hızı korudu. İlk **BBRv1** Cubic akışlarına karşı aşırı baskın kalabiliyorken **BBRv2/v3**, açık kayıp ve ECN sinyallerini hesaba katarak hem adaleti hem düşük `p99` gecikmesini dengeler.',
        en: '**Loss-Based Cubic vs Model-Based BDP Targeting:** **Cubic** scales its congestion window (`cwnd`) via a cubic time function and backs off 30% only when packets drop (**Loss-Based**). **BBR** is **Model-Based**, targeting Kleinrock’s optimal **BDP (`BtlBw × RTprop`)** point—saturating bottleneck bandwidth with zero standing router queues.\n\n**BBR Control Loop (ProbeBW, ProbeRTT) & Packet Pacing:** BBR continuously updates windowed maximum delivery rate (**`BtlBw`**) and 10-second minimum round-trip delay (**`RTprop` / `minRTT`**). In **`ProbeBW`**, it cycles pacing gain briefly up (`1.25x`) to probe spare bandwidth and down (`0.75x`) to drain micro-queues, entering **`ProbeRTT`** periodically to refresh baseline latency while relying on Linux `fq` **Packet Pacing** to space bytes smoothly.\n\n**Mobile Throughput Gains & Fairness Evolution (BBRv1 to BBRv3):** Turning on `bbr` + `fq` on Linux edges and QUIC servers cut YouTube rebuffering worldwide and sustained high throughput over lossy Wi-Fi/LTE. While **BBRv1** could starve competing Cubic flows on shallow buffers, **BBRv2/v3** incorporate explicit loss and ECN feedback for fair coexistence with tight `p99` tail latency.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kullanıcılara video, dosya, API veya CDN içeriği sunan dışa dönük Linux/QUIC sunucularında (`fq` pacing ile birlikte) BBR etkinleştir; özellikle mobil ve kıtalar arası gecikmeli bağlantılarda büyük kazanç sağlar.',
          en: 'Enable **BBR** (paired with `fq` pacing) on public-facing web, CDN, API, and video streaming servers serving mobile or high-RTT global users.',
        },
        avoidWhen: {
          tr: 'Eski Linux çekirdeklerinde `fq` paket zamanlayıcısı (qdisc) olmadan BBR açma veya aynı kapalı veri merkezi rafı içinde ultra düşük gecikmeli RDMA/DCTCP (ECN tabanlı) ağların yerine körlemesine eski BBRv1 kullanma.',
          en: 'Avoid running BBR without `fq` packet pacing on older kernels, and prefer datacenter-specific ECN protocols like **DCTCP** inside controlled intra-cluster fabrics.',
        },
      },
      tradeoffs: {
        tr: 'Kayıplı Wi-Fi/mobil ağlarda BBR hızı dramatik artırır; ancak BBRv1 bazı eski Cubic akışlarıyla aynı darboğazı paylaşırken fazla agresif olabiliyordu (BBRv2/v3 adilliği düzeltti).',
        en: 'Huge throughput wins on lossy mobile links; BBRv2/v3 refined fairness when sharing bottlenecks with Cubic.',
      },
      pitfall: {
        tr: 'Video konferans veya oyunlarda yüksek gecikme görünce sadece bant genişliği hız testi (Speedtest) yapıp Bufferbloat’u (yük altında ping sıçramasını) ölçmemek.',
        en: 'Measuring idle ping instead of latency under load misses Bufferbloat completely.',
      },
    },
    examples: [
      {
        name: 'YouTube & Google Cloud (BBR)',
        category: 'Video & Cloud',
        usage: {
          tr: 'YouTube akışlarında BBR’a geçiş yeniden tamponlama (rebuffering) oranlarını dünya genelinde ciddi oranda düşürdü.',
          en: 'Reduced YouTube rebuffering globally and boosted high-latency throughput.',
        },
      },
      {
        name: 'Linux `fq` + `bbr` Tuning',
        category: 'Server Infra',
        usage: {
          tr: 'Fair Queue (`fq`) packet pacing ile birleşerek CDN sunucularında düşük p99 gecikme sağlar.',
          en: 'Pairs `fq` pacing with BBR on CDN edge servers for tight p99 tail latency.',
        },
      },
    ],
    prerequisites: ['quic-http3'],
    crossLinks: [
      {
        targetId: 'tcp-udp',
        relation: { tr: 'Tıkanıklık kontrolü hem TCP hem QUIC akışlarının hızını yönetir', en: 'Congestion control paces both TCP and QUIC streams' },
      },
    ],
    keyTakeaways: [
      { tr: 'Cubic paket düşene kadar hızlanır (Bufferbloat riski).', en: 'Cubic ramps up until packet loss occurs (risks Bufferbloat).' },
      { tr: 'BBR bant genişliği ve minRTT ölçerek boruyu kuyruk biriktirmeden doldurur.', en: 'BBR models BDP (`Bandwidth × minRTT`) for full speed without bloated queues.' },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Loss-Based (Cubic)', en: 'Loss-Based (Cubic)' },
      rightTitle: { tr: 'Model-Based (Google BBR)', en: 'Model-Based (BBR)' },
      rows: [
        {
          aspect: { tr: 'Yavaşlama Tetikleyicisi', en: 'Backoff Signal' },
          left: { tr: 'Paket kaybı (tampon dolup taşınca)', en: 'Packet loss after buffer overflow' },
          right: { tr: 'Bant genişliği & RTT ölçümü', en: 'Measured bottleneck BW & minRTT' },
        },
        {
          aspect: { tr: 'Kayıplı Mobil Ağda', en: 'Lossy Wi-Fi / 4G' },
          left: { tr: 'Rastgele 1 kayıpta hızı sert keser', en: 'Slashes speed on random radio loss' },
          right: { tr: 'Tam kapasiteye yakın kararlı akar', en: 'Sustains smooth near-peak speed' },
        },
      ],
    },
  },
  {
    id: 'token-bucket-backpressure',
    parentId: 'rate-limiting-circuit',
    pillarId: 'networking',
    depth: 4,
    title: {
      tr: 'Backpressure, Exponential Backoff & Jitter',
      en: 'Backpressure, Exponential Backoff & Jitter',
    },
    shortSummary: {
      tr: 'Sürücülerin aynı saniye tekrar saldırıp sistemi çökertmesini (Thundering Herd) rastgele gecikmeyle önleme.',
      en: 'Taming overloaded pipelines with backpressure signals and jittered exponential retries.',
    },
    tags: ['backpressure', 'exponential backoff', 'jitter', 'retry storm', 'resilience'],
    intuition: {
      explanation: {
        tr: 'Bir API sunucusu geçici bir yük dalgası yüzünden birkaç saniyeliğine yanıt veremez hale geldiğinde, iyi niyetle eklediğin otomatik yeniden deneme mantığı sistemin kendi düşmanına dönüşebilir. On binlerce mobil cihaz aynı anda "hata aldım, tam iki saniye sonra tekrar dene" derse, tam sunucu toparlanırken hepsi aynı anda tekrar saldırır ve servisi kalıcı olarak gömer (**Retry Storm**).\n\nBunu önlemenin iki temel kuralı vardır. Birincisi **Jitter’lı Üstel Geri Çekilme**: her başarısızlıkta bekleme aralığını büyüterek uzatmak ve üzerine rastgele kayma ekleyerek istemcilerin zamana eşit dağılmasını sağlamak.\n\nİkincisi **Geri Basınç (Backpressure)**: yavaşlayan bir tüketici kuyruğu belleği taşırana kadar veri kabul etmek yerine yukarıdaki üreticiye "hızı kes" sinyali vermelidir. Bu iki ilke birlikte sistemlerin geçici fırtınaları çökmeden atlatmasını sağlar.',
        en: 'When an API stumbles for five seconds, well-meaning automatic client retries often escalate a tiny hiccup into a full outage. If ten thousand mobile apps catch an error and all retry after an exact two-second wait, they slam the recovering backend in lockstep—creating a self-inflicted **Retry Storm**.\n\nResilient architectures rely on two safeguards. First, **Exponential Backoff with Jitter**: stretch the maximum wait after every failure and randomize each client’s delay so traffic spreads smoothly across time instead of colliding on the same millisecond.\n\nSecond, **Backpressure**: when a downstream worker or disk writer falls behind, bounded buffers must tell upstream producers to slow down or shed load rather than buffering endlessly until memory runs out.',
      },
      analogy: {
        title: { tr: 'Kapı Kilitliyken Herkesin Aynı Anda Çalmaması', en: 'Staggered Redial After a Dropped Call' },
        story: {
          tr: 'Telefon santrali koptuğunda 1000 kişi "tam 10 saniye sonra" yeniden ararsa hat tekrar kilitlenir. Herkes 8–14 saniye arası rastgele bir anda ararsa hat rahatça açılır!',
          en: 'If 1,000 callers redial at *exact* 10.0s, the line jams again; picking random times between 8–14s lets everyone through!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Full Jitter Üstel Geri Çekilme Formülü ve Idempotency Şartı:** Endüstri standardı **Full Jitter** formülü `sleep = random(0, min(capMs, baseMs * 2^attempt))` şeklindedir (veya önceki beklemeye dayalı **Decorrelated Jitter**); üst tavan (`capMs`) ve maksimum deneme sınırı sonsuz beklemeyi önler. Otomatik retry yalnızca güvenli **idempotent** işlemlerde ya da `Idempotency-Key` taşıyan isteklerde uygulanmalıdır.\n\n**Akış İçi Backpressure (`highWaterMark`) ve Ağ Sınırında Load Shedding:** Tek süreçli akış borularında (Node.js/Reactive Streams) sınırlı tampon (`highWaterMark`) dolduğunda `stream.write()` `false` dönerek okuyucuyu durdurur. Ağ sınırında ise aşırı yüklenen sunucu istekleri RAM’e yığıp zaman aşımına sokmak yerine hızlıca `429`/`503` ve **`Retry-After`** başlığıyla geri çevirir (**Load Shedding**).\n\n**Çok Katmanlı Retry Amplification (`3⁴ = 81x`) ve Retry Budget:** 4 katmanlı bir mikroservis zincirinde her katman kendi içinde `3 retry` yaparsa en dipteki tek hata yukarıdan aşağı `3 × 3 × 3 × 3 = 81` kat trafik fırtınası üretir! Üretim ağları bu nedenle retry’ı yalnızca en dıştaki istemciye bırakır veya ara katmanlarda toplam trafiğin ~%10’unu aşmayan **Retry Budget** uygular.',
        en: '**Full Jitter Exponential Backoff & Safe Idempotency Rules:** The AWS-recommended **Full Jitter** formula computes `sleep = random(0, min(capMs, baseMs * 2 ** attempt))` (or **Decorrelated Jitter**), bounding growth at `capMs` and capping total retries. Only genuinely **idempotent** operations—or mutations carrying an explicit `Idempotency-Key`—should ever retry automatically.\n\n**In-Process Backpressure (highWaterMark) & Edge Load Shedding:** Inside streaming pipelines (Node.js/Reactive Streams), exceeding a bounded `highWaterMark` makes `write()` return `false` so upstream readers pause until downstream drains. Across networks, overloaded servers perform **Load Shedding**—rejecting excess calls fast with `429` or `503` plus `Retry-After` headers rather than queuing requests past timeouts.\n\n**Preventing Multi-Hop Retry Amplification & Retry Budgets:** If four microservice layers each independently run `3` retries, one database hiccup multiplies downstream load by `3⁴ = 81x`! Production meshes prevent **Retry Amplification** by retrying strictly at the outermost caller or enforcing cluster-wide **Retry Budgets** (~10% of total traffic).',
      },
      whenToUse: {
        useWhen: {
          tr: 'Tüm ağ/API/veritabanı SDK’larında idempotent işlemler için **Full Jitter Exponential Backoff**, streaming veri hatlarında ise sınırlı tamponlu (`highWaterMark`) **Backpressure** kullan.',
          en: 'Apply **Full Jitter Exponential Backoff** on idempotent network retries, and enforce bounded queues (`highWaterMark`) with **Backpressure** or **Load Shedding** across streaming pipelines.',
        },
        avoidWhen: {
          tr: 'Mikroservis zincirinin her katmanında bağımsız çoklu retry açma (`Retry Amplification`), `400/401/403` gibi kalıcı istemci hatalarını yeniden deneme veya `Idempotency-Key` olmadan ödeme/sipariş `POST` isteğini körlemesine tekrarlama.',
          en: 'Avoid stacking retries across every microservice hop (causing 81x storms), never retry permanent `4xx` errors (`400`/`401`/`403`), and never auto-retry non-idempotent `POST` mutations without an `Idempotency-Key`.',
        },
      },
      tradeoffs: {
        tr: 'Yüksek Backoff kullanıcıya daha geç hata gösterir; ama sistemin tamamen çöküp tüm kullanıcıları düşürmesini engeller.',
        en: 'Backoff delays individual responses slightly to save overall cluster availability.',
      },
      pitfall: {
        tr: '4 katmanlı mikroserviste her katmana `3 retry` koymak! En dipteki servis 1 kez hata verince `3 × 3 × 3 × 3 = 81` kat trafik patlaması üretir (**Retry Amplification**).',
        en: 'Adding 3 retries at each of 4 microservice hops multiplies one failure into `3⁴ = 81` requests downstream (**Retry Amplification**)!',
      },
    },
    examples: [
      {
        name: 'AWS SDK Full Jitter Strategy',
        category: 'Cloud SDKs',
        usage: {
          tr: 'DynamoDB ve S3 istemcileri dahili olarak Full Jitter Exponential Backoff ile çakışmaları dağıtır.',
          en: 'Built into AWS SDKs to prevent synchronized retry storms on throttled APIs.',
        },
      },
      {
        name: 'Node.js Streams `highWaterMark`',
        category: 'Backpressure',
        usage: {
          tr: 'Yazıcı yavaşladığında `stream.write()` `false` dönerek okuyucu dosyanın RAM’i taşırmasını durdurur.',
          en: 'Signals upstream producers to pause reading when downstream consumers lag.',
        },
      },
    ],
    prerequisites: ['rate-limiting-circuit'],
    crossLinks: [
      {
        targetId: 'load-balancing-queues',
        relation: { tr: 'Sınırlı kuyruklar dolduğunda üst katmana Backpressure uygular', en: 'Bounded queues apply Backpressure when workers saturate' },
      },
    ],
    keyTakeaways: [
      { tr: 'Retry = Exponential Backoff + Random Jitter + Maksimum Deneme Sınırı.', en: 'Retries = Exponential Backoff + Random Jitter + Max Attempts.' },
      { tr: 'Sadece en dıştaki istemci veya tek katman retry yapmalı (Retry Amplification’dan kaçın).', en: 'Avoid multi-hop Retry Amplification (`3^4 = 81x` traffic).' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Full Jitter Backoff', en: 'Full Jitter Backoff' },
      code: `const maxDelay = Math.min(capMs, baseMs * 2 ** attempt);
const sleepMs = Math.random() * maxDelay; // Full Jitter spreads retries evenly`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'err', label: { tr: '429 / 503 Hatası', en: '429 / 503 Error' } },
        { id: 'exp', label: { tr: 'Üstel Artış (2^n)', en: 'Exponential (2^n)' } },
        { id: 'jit', label: { tr: '+ Rastgele Jitter', en: '+ Random Jitter' } },
        { id: 'ok', label: { tr: 'Dağınık Başarılı Retry', en: 'Smooth Retry Recovery' } },
      ],
      edges: [
        { id: 'bk1', from: 'err', to: 'exp' },
        { id: 'bk2', from: 'exp', to: 'jit' },
        { id: 'bk3', from: 'jit', to: 'ok' },
      ],
      steps: [
        {
          label: { tr: '1. Hız Kes', en: '1. Back Off' },
          description: { tr: 'Her hatada tavan süre 2 katına çıkar (`100ms -> 200ms -> 400ms`).', en: 'Double ceiling after each failure (`100ms -> 200ms -> 400ms`).' },
          activeNodeIds: ['err', 'exp'],
          activeEdgeIds: ['bk1'],
        },
        {
          label: { tr: '2. Sürüyü Dağıt', en: '2. Add Jitter' },
          description: { tr: 'Rastgele Jitter çarpışmaları kırar ve sunucu nefes alarak toparlanır.', en: 'Random jitter desynchronizes clients so the server recovers cleanly.' },
          activeNodeIds: ['jit', 'ok'],
          activeEdgeIds: ['bk2', 'bk3'],
        },
      ],
    },
  },
];

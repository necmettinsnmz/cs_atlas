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
        tr: 'İki iş parçacığı aynı anda aynı kilidi (Mutex) almak istediğinde, ikincisi kapının önünde beklemek zorundadır. Peki beklerken işlemciye ne yaptırmalıyız? İki zıt yaklaşım vardır: **Spinlock** kapının önünde durup saniyede milyonlarca kez "Açıldı mı? Açıldı mı?" diye sormaktır. Eğer kilit 50 nanosaniye sonra açılacaksa başka bir işle uğraşmaya değmez—hemen kaparsın; ama kilit 5 milisaniye kapalı kalacaksa o CPU çekirdeği hiçbir iş üretmeden %100 yanar!\n\nBuna karşılık doğrudan işletim sistemine gidip "beni uyut, kilit açılınca uyandır" demek her seferinde pahalı bir **Sistem Çağrısı (Syscall)** ve **Context Switch** maliyeti yaratır—üstelik çoğu kilit aslında kimse tarafından tutulmuyorken boştur.\n\n**Futex (Fast Userspace Mutex)** modern Linux’un dahi hibrit çözümüdür: kilit boşsa çekirdeğe hiç girmeden Kullanıcı Alanında tek atomik adımla kilidi alır (sıfır syscall!). Sadece kilit gerçekten meşgulse çekirdeğe inip uyur ve kilit açılınca uyandırılır.',
        en: 'When a thread tries to acquire a Mutex that another thread currently holds, it has to wait. One strategy, a **Spinlock**, stays in a tight CPU loop asking "Free yet? Free yet?" millions of times per second. That pays off if the lock frees in 50 nanoseconds—yet if held for 5 milliseconds, the spinning core burns 100% power doing zero useful work!\n\nConversely, diving straight into the OS kernel to sleep on every single lock attempt wastes hundreds of nanoseconds on **System Calls** and context switches—even when nobody else wanted the lock in the first place.\n\nLinux **Futex (Fast Userspace Mutex)** delivers the best of both worlds: when a lock is free, the thread grabs it purely in User Space via one atomic instruction with zero syscalls; it enters the kernel to sleep *only* when real contention occurs.',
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
        tr: '**Temel Mekanizma:** **Futex**, kullanıcı alanındaki 32-bit hizalanmış bir tamsayı (ör. `0 = serbest`, `1 = kilitli`, `2 = bekleyen var`) ile çekirdek içindeki bir **Bekleme Kuyruğunu (Wait Queue)** birleştirir. Benzer mekanizmalar Windows’ta `WaitOnAddress` (`SRWLOCK`), macOS’ta ise `os_unfair_lock` olarak yer alır.\n\n**Perde Arkasında Adım Adım:** Kilidi alırken thread önce User Space’te tek bir atomik `CAS(0 -> 1)` çalıştırır: başarılıysa **0 syscall** ve ~10 ns maliyetle yoluna devam eder. Başarısız olursa modern **Adaptive Mutex**’ler (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) kısa bir süre (~50–100 döngü) spin atar; kilit hâlâ açılmazsa durumu `2` (contended) yapıp `futex(addr, FUTEX_WAIT, 2)` sistem çağrısıyla thread’i uyutur ve CPU’yu başka bir sürece bırakır. Kilidi bırakan thread ise durumun `2` olduğunu görürse `futex(addr, FUTEX_WAKE, 1)` ile bekleyenlerden birini uyandırır.\n\n**Ölçek & Pratik Etki:** User Space’te ham Spinlock kullanmak çok tehlikeli bir tuzağa yol açar: **Lock Holder Preemption**. Kilidi tutan thread’i OS zamanlayıcısı 4 ms’liğine durdurursa, diğer 15 çekirdekteki spinlock’lar boşuna %100 CPU yakar ve hatta kilidi tutan thread’in tekrar CPU almasını geciktirebilir. Bu yüzden saf Spinlock yalnızca kesmelerin kapatıldığı **Kernel Space** kritik bölgelerinde kullanılır; kullanıcı alanında daima `futex` tabanlı standart `Mutex` tercih edilir.',
        en: '**Core Mechanism:** A **Futex** pairs a single 32-bit aligned integer in User Space (encoding `0 = unlocked`, `1 = locked`, `2 = locked with waiters`) with a hash-bucketed **Kernel Wait Queue** (equivalent to `WaitOnAddress` on Windows or `os_unfair_lock` on macOS).\n\n**Under the Hood Step-by-Step:** On lock acquisition, the thread runs one atomic `CAS(0 -> 1)` in User Space; if uncontended, it enters the critical section in ~10 ns with **zero syscalls**. If busy, modern **Adaptive Mutexes** (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) spin briefly for tens of cycles in case the holder is about to unlock, then transition the state to `2` and call `futex(FUTEX_WAIT, 2)` to sleep in the kernel. When unlocking, if the state reads `2`, the owner triggers `futex(FUTEX_WAKE, 1)` to wake a sleeping waiter.\n\n**Scale & Practical Impact:** Writing raw spinlocks in User Space invites **Lock Holder Preemption**: if the OS scheduler preempts the lock holder, every other waiting core spins fruitlessly at 100% CPU—sometimes starving the holder from getting scheduled back! Raw spinlocks belong strictly inside non-preemptible kernel interrupt handlers, while application code should always rely on futex-backed mutexes.',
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
        tr: 'Modern sunucularda 64 GB veya 256 GB RAM sıradan hale geldi. Ancak belleği klasik **4 KB**’lık minik parçalara böldüğünde, 64 GB RAM için tam 16 milyon sayfa kaydı oluşur! CPU içindeki adres kısayol defteri (**TLB**) ise sadece birkaç bin kaydı tutabilir; sonuç olarak işlemci sürekli TLB’de aradığını bulamayıp RAM’deki tablolara giderek yavaşlar.\n\n**HugePages**, sayfaları 4 KB yerine **2 MB** (hatta 1 GB) yaparak aynı TLB önbelleğinin 512 kat daha geniş belleği tek nefeste kapsamasını sağlar. Öte yandan **Copy-on-Write (`CoW`)**, bir süreç `fork()` ile kopyalandığında tüm RAM’i hemen çoğaltmaz; iki süreç aynı fiziksel sayfaları salt-okunur paylaşır ve yalnızca biri bir sayfayı değiştirdiğinde o tek sayfa kopyalanır.\n\n**`mmap()`** ise dosyaları `read()` çağrısıyla kopyalamadan doğrudan bellekteki bir diziymiş gibi adresler; böylece Redis anlık yedekleri ve dev yapay zeka modelleri gigabaytlarca veriyi saniyeler içinde yönetir.',
        en: 'Modern servers routinely pack 64 GB or 256 GB of RAM. Slicing that memory into tiny **4 KB** pages creates tens of millions of page entries—completely overwhelming the CPU’s small **TLB** address cache and forcing constant slow lookups.\n\n**HugePages** fix this by expanding pages from 4 KB to **2 MB** (or 1 GB), multiplying TLB reach by 512x. Meanwhile, **Copy-on-Write (`CoW`)** lets `fork()` clone a massive process in milliseconds without duplicating RAM upfront: parent and child share the exact same physical pages read-only until one writes, copying only modified pages on demand.\n\nFinally, **`mmap()`** maps disk files directly into a program’s virtual address space—letting databases and AI engines read gigabyte-scale models without extra `read()` buffer copies.',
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
        tr: '**Temel Mekanizma:** Linux’ta 2 MB’lık büyük sayfalar iki farklı biçimde çalışır: yönetici tarafından önceden ayrılan **Explicit HugePages** (`vm.nr_hugepages` — takasa atılmaz, sabit kalır) ve çekirdeğin arka planda 4 KB sayfaları otomatik birleştirmeye çalıştığı **Transparent Huge Pages (THP)**. **`mmap()`** ise dosya bloklarını doğrudan sürecin Sanal Adres Alanına bağlar ve veriyi **OS Page Cache** üzerinden sıfır ekstra kullanıcı tamponu kopyasıyla okur.\n\n**Perde Arkasında Adım Adım:** Redis `BGSAVE` çalıştırdığında `fork()` çağrısı yapar: çekirdek yeni çocuk sürecin sayfa tablosu girdilerini (PTE) ana süreçle aynı fiziksel çerçevelere bağlar ve tüm yazılabilir sayfaları **Salt-Okunur (Read-Only)** işaretler. Ana süreç istemciden gelen yeni bir istekle bir anahtarı güncellediği anda CPU yazma koruması **Page Fault**’u tetikler; çekirdek yalnızca o tek 4 KB sayfayı yeni bir çerçeveye kopyalar, yazma iznini açar ve işleme devam eder. Ancak THP açıksa çekirdek 4 KB yerine koca bir **2 MB** blok kopyalamak zorunda kalır ve gecikme sıçrar!\n\n**Ölçek & Pratik Etki:** Bu ince ayrım üretim ortamında kritik fark yaratır: **PostgreSQL** `Shared Buffers` için **Explicit HugePages** açıldığında büyük belleklerde TLB Miss oranı dramatik biçimde düşer ve ciddi hız artışı alınır; buna karşın **Redis**’te `fork()` CoW maliyetini büyüttüğü ve bellek parçalanması yaptığı için **THP** mutlaka kapatılır. Yapay zeka dünyasında ise `Safetensors` ve `llama.cpp`, 70 GB’lık model ağırlıklarını RAM’e kopyalamadan doğrudan `mmap()` ile anında yükler.',
        en: '**Core Mechanism:** Linux exposes 2 MB large pages in two distinct modes: **Explicit HugePages** (pre-allocated via `vm.nr_hugepages`, pinned in RAM, never swapped) and **Transparent Huge Pages (THP)**, where kernel daemon `khugepaged` merges 4 KB pages automatically. Meanwhile, **`mmap()`** maps file offsets directly into virtual memory backed by the **OS Page Cache**, bypassing `read()` user-buffer copies.\n\n**Under the Hood Step-by-Step:** When Redis runs `BGSAVE`, it calls `fork()`: the kernel clones only the Page Table entries, points both processes to the identical physical frames, and marks all writable PTEs **Read-Only**. When the parent mutates a key, the CPU raises a write-protection **Page Fault**; the kernel copies *only* that single 4 KB page to a fresh frame and restores write access. Yet if **THP** is enabled, CoW must duplicate an entire **2 MB** chunk instead of 4 KB—causing unexpected latency spikes and RAM amplification!\n\n**Scale & Practical Impact:** Knowing this distinction prevents real production outages: **PostgreSQL** gains significant throughput from **Explicit HugePages** on large `shared_buffers` by cutting TLB misses, whereas **Redis** explicitly warns operators to disable **THP**. In AI infrastructure, formats like **Safetensors** and **LMDB** rely on `mmap()` so multi-gigabyte model weights load instantaneously and share pages across worker processes.',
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
        tr: 'Normalde bir işletim sistemi çekirdeğinin içine yeni bir kod parçası eklemek çok tehlikelidir: çekirdek içindeki tek bir hatalı bellek işaretçisi veya sonsuz döngü tüm sunucuyu anında kilitler (**Kernel Panic**). Bu yüzden geliştiriciler yıllarca ağ trafiğini izlemek veya filtrelemek için yavaş kullanıcı-alanı aracılarına mahkûm kaldı.\n\n**eBPF (Extended Berkeley Packet Filter)**, Linux çekirdeğinin içine güvenli bir sanal kum havuzu (**Sandbox**) getirir. Tıpkı tarayıcıların web sitelerinden gelen JavaScript’i güvenli bir alanda çalıştırması gibi, eBPF de senin yazdığın küçük izleme veya ağ yönlendirme kodunu çekirdeğe yükler—ancak bundan önce **eBPF Verifier** adlı katı bir denetçi kodun sonsuz döngüye girmeyeceğini ve yasak belleğe dokunmayacağını matematiksel olarak kanıtlar.\n\nDoğrulamadan geçen kod doğrudan makine diline (JIT) derlenir ve tek satır uygulama SDK’sı kurmadan tüm HTTP/SQL gecikmelerini izlemeni ya da DDoS paketlerini ağ kartı kapısında düşürmeni sağlar.',
        en: 'Adding custom C modules directly into an OS kernel is terrifying—one bad pointer or infinite loop crashes the entire server instantly (**Kernel Panic**). For decades, engineers avoided touching the kernel and paid heavy performance penalties copying packets or logs up to User Space.\n\n**eBPF** brings safe programmability right inside the Linux kernel. Much like a browser sandboxes untrusted JavaScript, eBPF lets you attach tiny bytecode programs to syscalls or network hooks—after a strict **eBPF Verifier** statically proves your code cannot loop forever or read out-of-bounds memory.\n\nOnce verified and JIT-compiled to native machine code, eBPF unlocks <1%-overhead observability (tracing every SQL query or CPU stack without modifying app code) and wire-speed Kubernetes networking and DDoS mitigation.',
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
        tr: '**Temel Mekanizma:** eBPF programları çekirdeğin içindeki kancalara (**Hooks**) bağlanır: çekirdek fonksiyonları için `kprobes`/`fentry`, kararlı olaylar için `tracepoints`, sistem çağrıları için `raw_syscalls` ve ağ kartı sürücüsü seviyesinde **XDP (eXpress Data Path)**.\n\n**Perde Arkasında Adım Adım:** Derlenen eBPF bytecode’u `bpf()` sistem çağrısıyla çekirdeğe gönderildiğinde ilk olarak **eBPF Verifier** tüm olası dallanma yollarını tarar (DAG analizi). Sınırsız döngü, null pointer okuma, 512 bayt yığın aşımı veya sınır dışı erişim riski varsa program anında reddedilir. Onaylanan kod **JIT Compiler** ile native x86/ARM makine koduna çevrilir. Programlar veriyi kullanıcı alanına her olayda ham göndermek yerine çekirdek içindeki paylaşılan **eBPF Maps** (Hash, Histogram, Ring Buffer) yapılarında toplar.\n\n**Ölçek & Pratik Etki:** **XDP**, kötü niyetli DDoS paketlerini Linux çekirdeği henüz `sk_buff` bellek yapısı bile ayırmadan doğrudan NIC sürücüsü içinde saniyede onlarca milyon paket hızında (`XDP_DROP`) düşürür. Kubernetes dünyasında ise **Cilium**, binlerce serviste `O(n)` yavaşlayan eski `iptables` zincirlerini `O(1)` eBPF hash haritalarıyla değiştirerek hem ağ gecikmesini hem CPU tüketimini ciddi oranda azaltır.',
        en: '**Core Mechanism:** eBPF bytecode attaches dynamically to kernel **Hooks**: `kprobes`/`fentry` on kernel functions, stable `tracepoints`, `uprobes` on user binaries, socket filters, and **XDP (eXpress Data Path)** inside the network driver itself.\n\n**Under the Hood Step-by-Step:** When loaded via the `bpf()` syscall, the **eBPF Verifier** symbolically walks all execution paths (ensuring bounded loops, valid pointer bounds, 512-byte stack limits, and no illegal kernel memory leaks). Verified programs are **JIT-compiled** into native CPU instructions. Instead of streaming millions of raw events to User Space, hooks aggregate metrics inside shared **eBPF Maps** (hash tables, per-CPU arrays, or ring buffers) read asynchronously by user agents.\n\n**Scale & Practical Impact:** With **XDP**, edge providers like Cloudflare drop DDoS floods right inside the NIC driver before Linux even allocates an `sk_buff` packet struct—reaching tens of millions of packets per second per core. In Kubernetes, **Cilium** replaces `O(n)` `iptables` chains with `O(1)` eBPF hash lookups, while tools like Pixie and Datadog capture continuous CPU and HTTP/SQL profiles with <1% overhead.',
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
        tr: 'İnternet tek bir şirkete veya merkezi bir sunucuya ait değildir; aksine dünya genelinde Türk Telekom, Cloudflare, Google, AWS ve üniversiteler gibi on binlerce bağımsız ağın (**Autonomous Systems — AS**) gönüllü olarak birbirine kablo bağlamasıyla oluşan bir "ağlar ağıdır". Peki İstanbul’daki ev modeminizden çıkan bir paket, Brezilya’daki bir sunucuya giderken hangi kıtadan ve hangi şirketin kablosundan geçeceğini nereden bilir?\n\n**BGP (Border Gateway Protocol)**, bu bağımsız ağların birbirine gönderdiği küresel rota anonsudur. Google komşu ağlara "Hey dünya, `142.250.0.0/15` adresleri bende (AS15169); bana şu komşular üzerinden ulaşabilirsiniz!" diye duyuru geçer. Diğer ağlar da bu duyuruları zincirleme paylaşarak kendi yönlendirme haritalarını oluşturur.\n\nBu merkeziyetsiz sistem internetin tek bir merkez çökse bile yaşamasını sağlar; ancak bir operatör yanlışlıkla "Google’ın IP’leri bende" diye hatalı bir BGP anonsu yaparsa küresel internet trafiği bir anda yanlış yöne akıp saatlerce kesinti yaşanabilir.',
        en: 'The internet has no single owner or central switchboard. Instead, it is a mesh of tens of thousands of independent networks (**Autonomous Systems — AS**) such as local ISPs, cloud giants, and universities peering with each other.\n\n**BGP (Border Gateway Protocol)** is the global announcement language they use to exchange reachability maps. Google broadcasts to its neighbors: "Hey world, `142.250.0.0/15` lives inside AS15169—send packets through these peering links." Neighboring networks pass those routes onward, updating global routing tables dynamically whenever undersea cables snap.\n\nThis decentralized trust kept the internet remarkably resilient for decades—yet without cryptographic checks, a single misconfigured BGP announcement can accidentally hijack or blackhole global traffic in seconds.',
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
        tr: '**Temel Mekanizma:** BGP (TCP port `179` üzerinde çalışan bir **Path-Vector** protokolü), her **IP Öneki (Prefix)** için geçilecek **AS Numarası (ASN)** listesini (`AS_PATH`) taşır. Bir yönlendirici kendi ASN’sini o listede görürse döngü (Routing Loop) oluşmasını engellemek için rotayı anında reddeder.\n\n**Perde Arkasında Adım Adım:** İnternet yönlendirmesi sanıldığı gibi sadece "en kısa yol" seçimi değildir; BGP karar algoritması ticari ve teknik kuralları şu sırayla değerlendirir: önce **Local Preference** (şirketin para ödediği transit yerine ücretsiz IXP peering’i seçmesi), ardından **AS_PATH uzunluğu** (en az otonom ağ sıçraması), **MED** ve dahili IGP maliyeti. Küresel yönlendirme tablosu bugün 950.000’den fazla IPv4 öneki içerir ve çekirdek yönlendiriciler bu önekleri donanım **TCAM / Radix Trie** yapılarında tutarak **Longest Prefix Match** ile yönlendirir.\n\n**Ölçek & Pratik Etki:** BGP tarihsel olarak karşılıklı güvene dayandığı için hatalı bir duyuru (**Route Leak** veya **BGP Hijack**) tüm trafiği yanlış ağa çekebilir. Günümüzde **RPKI (Resource Public Key Infrastructure)**, **ROA (Route Origin Authorization)** sertifikalarıyla "bu ASN gerçekten bu IP önekini duyurmaya yetkili mi?" sorusunu kriptografik olarak doğrulayarak geçersiz duyuruları düşürür. 2021’deki büyük Facebook/Meta kesintisinde BGP öneklerinin çekilmesi yalnızca uygulamayı değil, DNS sunucularına ve uzaktan yönetim araçlarına giden yolu da kestiği için ekip veri merkezine fiziksel müdahale etmek zorunda kalmıştı.',
        en: '**Core Mechanism:** **BGP** runs over TCP port `179` as a **Path-Vector** protocol: every announced **IP Prefix** carries the full ordered list of **Autonomous System Numbers (ASNs)** along the path (`AS_PATH`), letting routers reject any path already containing their own ASN to prevent loops.\n\n**Under the Hood Step-by-Step:** BGP route selection is governed by business policy before raw hop count: routers rank **`Local_Pref`** first (preferring free IXP peering or customer links over paid transit), then shortest **`AS_PATH` length**, origin type, and **MED**. Core internet routers store 950,000+ IPv4 global routes in hardware **TCAM / Radix Tries** to execute **Longest Prefix Match** at terabit speeds.\n\n**Scale & Practical Impact:** Because classic BGP relied on mutual trust, accidental **Route Leaks** or malicious **BGP Hijacks** could divert global traffic. Modern networks enforce **RPKI (Resource Public Key Infrastructure)** with cryptographic **ROA** records so peers drop invalid origin announcements automatically. Crucially, withdrawing your own BGP prefixes (as happened during the 2021 Meta outage) severs authoritative DNS and remote management alike—making out-of-band console access vital.',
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
        tr: 'Bir otoyolda ne kadar hızlı gidebileceğin yolun en dar köprüsüne bağlıdır. İnternette TCP veya QUIC veri yollarken yolun kapasitesini önceden bilmediği için hızı adım adım artırarak test eder. Klasik yöntem olan **Cubic**, hız sınırını şöyle anlar: yolun sonundaki yönlendiricinin tampon belleği ağzına kadar dolup taşana ve **paket düşene kadar** hızlanır, paket düşünce de hızını sertçe yarıya keser.\n\nAncak modern ev modemleri ve baz istasyonları çok büyük tampon bellekler koyduğu için paket düşene kadar saniyelerce kuyruk birikir (**Bufferbloat**)—sonuçta hız testin yüksek görünür ama oyunlarda veya görüntülü aramada ping 500 milisaniyeye fırlar! Üstelik Wi-Fi’da rastgele 1 paket kaybolsa Cubic "yol tıkandı" sanıp hızını gereksiz yere yarıya indirir.\n\nGoogle’ın **BBR (Bottleneck Bandwidth and RTT)** algoritması çarpmayı beklemez: sürekli olarak yolun gerçek akış hızını ve kuyruksuz en düşük gidiş-dönüş süresini ölçer, paketleri tam o dar boğazın kapasitesinde pürüzsüzce akıtarak hem hızı maksimize eder hem gecikmeyi sıfıra yakın tutar.',
        en: 'When TCP or QUIC pushes bytes across the internet, it doesn’t know the slowest link’s speed upfront, so **Congestion Control** probes capacity dynamically. Classic **Cubic** treats packet loss as its sole signal: it accelerates until a router buffer overflows and drops a packet, then slashes its sending rate abruptly.\n\nThat worked poorly once modems and cell towers shipped huge memory buffers—queues swell for hundreds of milliseconds before dropping anything (**Bufferbloat**), turning video calls laggy even on fast broadband. Worse, a single random Wi-Fi radio glitch tricks Cubic into cutting throughput in half unnecessarily.\n\nGoogle’s **BBR** takes a model-based approach instead: it continuously measures true bottleneck bandwidth and minimum round-trip delay, pacing packets right at peak pipe capacity *without* filling router queues.',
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
        tr: '**Temel Mekanizma:** **Cubic** (Linux’ta uzun yıllar varsayılan) pencere boyutunu zamanın kübik fonksiyonuyla büyütüp paket kaybında (`Loss`) %30 azaltan **Loss-Based** bir algoritmadır. **BBR** ise **Model-Based** çalışır ve fiziksel ağdaki en verimli çalışma noktası olan **BDP (Bandwidth-Delay Product = `BtlBw × RTprop`)** değerini hedefler—bu noktada boru %100 doludur ama yönlendirici kuyruğunda bekleyen fazla paket yoktur.\n\n**Perde Arkasında Adım Adım:** BBR her zaman iki ölçümü sürekli günceller: teslim edilen bayt hızının maksimum penceresinden **Darboğaz Bant Genişliğini (`BtlBw`)** ve son 10 saniyedeki en düşük gidiş-dönüş süresinden **Kuyruksuz Gecikmeyi (`RTprop` / `minRTT`)**. Çoğu zaman `ProbeBW` fazında `1.25x` hızla kısa bir yoklama yapıp hemen `0.75x` ile biriken küçük kuyruğu boşaltır; periyodik olarak da `ProbeRTT` fazında akışı kısarak gerçek `minRTT` değerini yeniden ölçer. Ayrıca paketleri tek seferde patlatmak yerine **Packet Pacing** ile milisaniye içine eşit aralıklarla yayar.\n\n**Ölçek & Pratik Etki:** Linux çekirdeğinde (`net.ipv4.tcp_congestion_control=bbr` + `fq` qdisc) ve HTTP/3 QUIC içinde etkinleştirilen BBR, özellikle kayıplı mobil ağlarda ve kıtalar arası yüksek BDP bağlantılarında YouTube video tamponlama oranlarını dünya çapında ciddi biçimde düşürdü. İlk **BBRv1** sürümü aynı darboğazı paylaşan Cubic akışlarına karşı fazla agresif davranıp kuyruk bırakmıyordu; modern **BBRv2 / BBRv3** ise kayıp ve ECN sinyallerini de hesaba katarak hem adilliği hem düşük kuyruk gecikmesini birleştirdi.',
        en: '**Core Mechanism:** **Cubic** grows its congestion window (`cwnd`) via a cubic time function and backs off by 30% only when packets drop (**Loss-Based**). **BBR** is **Model-Based**: it targets Kleinrock’s optimal operating point, the **BDP (Bandwidth-Delay Product = `BtlBw × RTprop`)**, keeping the pipe 100% full with zero excess queue buildup.\n\n**Under the Hood Step-by-Step:** BBR continuously tracks two windowed estimates: maximum recent delivery rate (**`BtlBw`**) and minimum observed round-trip time (**`RTprop` / `minRTT`**). During steady **`ProbeBW`**, it cycles pacing gain briefly up (`1.25x`) to probe extra capacity and down (`0.75x`) to drain any micro-queue, while periodically entering **`ProbeRTT`** to refresh baseline latency. Crucially, BBR relies on **Packet Pacing** (via Linux `fq` scheduler) to space packets evenly rather than blasting bursts.\n\n**Scale & Practical Impact:** Enabling BBR (`tcp_congestion_control=bbr` + `fq`) on Linux servers and QUIC edges cut YouTube rebuffering globally and drastically boosted throughput on high-latency, slightly lossy Wi-Fi/LTE links. While **BBRv1** could starve competing Cubic flows on shallow buffers, **BBRv2/v3** incorporate explicit loss and ECN signals for fair coexistence alongside ultra-low tail latency.',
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
        tr: 'Bir API sunucusu geçici bir trafik dalgası yüzünden 5 saniyeliğine yanıt veremez hale geldiğinde, iyi niyetle eklediğin otomatik yeniden deneme (`retry`) mekanizması bir anda kendi sisteminin en büyük düşmanına dönüşebilir. Eğer 10.000 mobil uygulama aynı anda "hata aldım, tam 2 saniye sonra tekrar dene" derse, tam sunucu nefes almaya çalışırken 10.000 cihaz aynı milisaniyede yeniden saldırır ve sunucuyu kalıcı olarak gömer (**Thundering Herd / Retry Storm**).\n\nBunu önlemenin iki altın kuralı vardır: İlk olarak her başarısız denemede bekleme süresini katlayarak artır (**Exponential Backoff**: 1s, 2s, 4s, 8s) ve içine mutlaka rastgele bir kayma (**Jitter**) ekle ki tüm istemciler zamana eşit yayılsın. İkinci kural ise **Geri Basınç (Backpressure)**: bir tüketici gelen veriyi işleyemiyorsa, tamponu taşırıp çökmek yerine üreticiye "biraz yavaşla!" sinyali vermelidir.\n\nBu iki ilke birlikte çalıştığında dağıtık sistemler geçici fırtınaları veri veya bellek kaybetmeden zarifçe atlatır.',
        en: 'When an API blinks out for five seconds, well-meaning client `retry()` loops often turn a minor hiccup into a full-blown outage. If 10,000 mobile apps all catch an error and retry at exact `t + 2.000s`, they slam the recovering server in lockstep—causing a self-inflicted **Thundering Herd / Retry Storm**.\n\nResilient distributed systems combine two rules to stay safe. First, **Exponential Backoff with Jitter**: double the wait ceiling after every failure (`1s, 2s, 4s...`), and randomize the delay (**Jitter**) so thousands of clients spread smoothly across time instead of colliding on the same millisecond.\n\nSecond, **Backpressure**: when a downstream worker or disk writer falls behind, bounded queues must signal upstream producers to pause or shed load rather than buffering endlessly until RAM explodes.',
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
        tr: '**Temel Mekanizma:** Endüstri standardı **Full Jitter** formülü şudur: `sleep = random(0, min(capMs, baseMs * 2^attempt))` (veya bir önceki denemeye bağlı kalan **Decorrelated Jitter**). Sabit bir tavan (`capMs`, ör. 30 sn) ve kesin bir maksimum deneme sınırı koymak sonsuz beklemeyi önler.\n\n**Perde Arkasında Adım Adım:** **Backpressure** tarafında ise iki temel model vardır: Node.js/Reactive Streams gibi tek süreçli borularda sınırlı tampon (`highWaterMark`) dolduğunda `stream.write()` `false` döner ve okuyucunun diskten/ağdan veri çekmesini durdurur. Ağ sınırında ise sunucu aşırı yüklenince isteği kuyruğa yığıp bellek taşırmak yerine hızlıca **`429 Too Many Requests`** veya **`503 Service Unavailable`** ile birlikte **`Retry-After`** başlığı döner (**Load Shedding**). İstemciler de yalnızca `Idempotent` (tekrarlanabilir) veya `Idempotency-Key` taşıyan istekleri yeniden dener.\n\n**Ölçek & Pratik Etki:** Çok katmanlı mikroservislerde sessiz bir tehlike daha vardır: **Retry Amplification**. 4 katmanlı bir çağrı zincirinde her katman kendi içinde `3 retry` yaparsa, en dipteki tek 1 veritabanı hatası yukarıdan aşağı `3 × 3 × 3 × 3 = 81` kat trafik patlaması üretir! Bu yüzden büyük sistemler yalnızca en dıştaki istemcide retry yapar, ara servislerde ise toplam küme trafiğinin %10’unu aşan retry’ları kesen **Retry Budget** uygular.',
        en: '**Core Mechanism:** The AWS-recommended **Full Jitter** formula computes `sleep = random(0, min(capMs, baseMs * 2 ** attempt))`, capping exponential growth at `capMs` (e.g., 30s) and limiting max attempts. Only safe **idempotent** operations (or requests carrying an `Idempotency-Key`) should ever be retried automatically.\n\n**Under the Hood Step-by-Step:** **Backpressure** prevents memory exhaustion across fast producers and slow consumers. Inside a single process (Node.js Streams, Reactive Streams), a bounded buffer’s `highWaterMark` makes `write()` return `false`, pausing upstream reads until downstream drains. Across networks, overloaded servers apply **Load Shedding**—rejecting excess work immediately with `429` or `503` plus a `Retry-After` header rather than queuing requests past client timeouts.\n\n**Scale & Practical Impact:** Multi-hop architectures must guard against **Retry Amplification**: if 4 microservice layers each retry `3` times independently, a single failure at Layer 4 multiplies load by `3⁴ = 81x`! Production meshes avoid this by retrying strictly at the outermost caller (or enforcing a **Retry Budget** capping retries at ~10% of total requests).',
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

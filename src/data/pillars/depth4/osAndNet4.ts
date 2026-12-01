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
        tr: 'Bir iş parçacığı başka bir işçinin tuttuğu kilidi almaya çalıştığında kapı açılana kadar beklemek zorundadır. Peki beklerken işlemci çekirdeğine tam olarak ne yaptırmalıyız? Birinci seçenek olan **Spinlock**, kapının hemen önünde dikilip saniyede milyonlarca kez "Açıldı mı?" diye kontrol etmektir. Kilit yalnızca birkaç mikrosaniye içinde boşalacaksa bu bekleme yöntemi çok hızlıdır; ancak kilit milisaniyelerce kapalı kalırsa o çekirdek hiçbir gerçek iş yapmadan %100 güç yakarak boşuna döner.\n\nİkinci uçtaki yaklaşım ise her kilit girişiminde doğrudan işletim sistemi çekirdeğine inip "beni uyut, kilit açılınca uyandır" demektir. Fakat pratikte kilitlerin büyük çoğunluğu kimse tarafından tutulmuyorken her seferinde çekirdeğe geçmek gereksiz zaman kaybı doğurur.\n\n**Futex (Fast Userspace Mutex)** bu iki zıt yaklaşımı zekice birleştirir: kilit o anda boşsa işletim sistemine hiç uğramadan doğrudan kullanıcı alanında anında kilidi alır; yalnızca gerçekten başka bir işçiyle çakıştığında çekirdeğe inip uyur.\n\nBugün Go, Rust, C++ ve Linux C kütüphanesindeki standart kilitlerin tamamı bu hibrit dengeyi kullanarak hem düşük gecikme hem yüksek çekirdek verimliliği sağlar.',
        en: 'When a thread tries to grab a lock currently held by another worker, it has to wait until the door opens. The key question is what that waiting CPU core should do in the meantime. The first strategy—a **Spinlock**—stays in a tight loop checking "Free yet?" millions of times per second. If the lock clears in nanoseconds, spinning wins; yet if the lock stays held for milliseconds, that core burns 100% power doing zero useful work.\n\nThe opposite extreme dives straight into the operating system kernel to sleep on every single lock attempt. While sleeping frees the CPU for other work, entering the kernel adds needless mode-switch cost whenever a lock was completely uncontested in the first place.\n\n**Futex (Fast Userspace Mutex)** merges the best of both worlds: when a lock is free, the thread claims it directly in user memory with zero OS calls, entering the kernel to sleep *only* when real contention occurs.\n\nEvery modern language runtime—including Go, Rust, C++, and Linux pthreads—relies on this hybrid pattern to stay blazingly fast on free locks and power-efficient under contention.',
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
        tr: 'Linux’un **Futex** mimarisi, kullanıcı alanındaki bellekte duran 32-bit hizalanmış tek bir tamsayı durum kelimesini (`0 = serbest`, `1 = kilitli ve bekleyen yok`, `2 = kilitli ve uyuyan bekleyenler var`) çekirdek içindeki hash tablosu destekli bir **Bekleme Kuyruğu (Wait Queue)** ile eşleştirir. Aynı hibrit felsefe Windows’ta `WaitOnAddress` (`SRWLOCK`), macOS’ta ise `os_unfair_lock` arayüzleriyle hayata geçirilir.\n\nBir iş parçacığı kilit almak istediğinde önce tamamen **Kullanıcı Alanında (User Space)** tek bir atomik `CAS(0 -> 1)` (Compare-And-Swap) komutu yürütür. Kilit boşsa bu hızlı yol **0 sistem çağrısı** ve ~10 nanosaniye maliyetle hemen tamamlanır. Eğer kilit doluysa `glibc pthread_mutex`, Rust `parking_lot` ve Go `sync.Mutex` gibi modern **Adaptive Mutex (Uyarlanabilir Kilit)** uygulamaları önce çekirdeğe inmeden ~50–100 döngü kadar kısa bir süre spin atarak kilit sahibinin çıkıp çıkmadığını yoklar; hâlâ boşalmadıysa durumu `2` değerine çevirip `futex(addr, FUTEX_WAIT, 2)` sistem çağrısıyla çekirdekte uykuya geçer.\n\nÇekirdek burada kritik bir yarış koşulunu önlemek için yalnızca `*addr == 2` koşulu hâlâ geçerliyse iş parçacığını uyutur (aksi halde kilit tam o anda açıldıysa uyuyan sonsuza kadar uyanamadan kalırdı). Kilit sahibi işini bitirip kilidi bırakırken durumu atomik olarak azaltır; eğer değer `2` idiyse bekleyen olduğunu anlar ve `futex(addr, FUTEX_WAKE, 1)` çağrısıyla uyuyan tek bir işçiyi uyandırır.\n\nUygulama katmanında kendi eliyle `while (!cas()) {}` şeklinde saf Spinlock yazmak ise **Lock Holder Preemption** tuzağını doğurur: işletim sistemi zamanlayıcısı kilidi elinde tutan iş parçacığını zaman dilimi dolduğu için 4 milisaniyeliğine duraklattığında, diğer çekirdeklerde dönen işçiler hiçbir ilerleme kaydedemeden %100 CPU yakar ve konteyner CPU limitleri altında kilit sahibinin tekrar sıra almasını bile geciktirebilir. Bu yüzden saf `spin_lock()` yalnızca uyuyamayan **Kernel Space** donanım kesme bağlamlarına aittir.',
        en: 'Linux’s **Futex** architecture pairs a single 32-bit aligned integer living in User Space (`0 = unlocked`, `1 = locked with no waiters`, `2 = locked with sleeping waiters`) with a hash-bucketed **Wait Queue** inside the kernel. Windows implements the same hybrid model via `WaitOnAddress` (`SRWLOCK`), while macOS provides `os_unfair_lock`.\n\nOn acquisition, a thread first attempts one atomic `CAS(0 -> 1)` (Compare-And-Swap) instruction purely inside **User Space**. Whenever the lock is uncontended, this fast path succeeds in ~10 nanoseconds with **zero syscalls**. If the lock is already held, modern **Adaptive Mutexes** (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) spin briefly for tens of cycles in case the holder finishes immediately; if still locked, they mark the word `2` and invoke `futex(addr, FUTEX_WAIT, 2)` to sleep in the kernel and yield the core.\n\nInside the kernel, `FUTEX_WAIT` atomically re-checks `*addr == 2` before sleeping—preventing a classic lost-wakeup race if the owner unlocked a nanosecond earlier. On unlock, if the fast-path swap sees state `1`, it resets to `0` with zero syscalls; only when it sees `2` does it invoke `futex(addr, FUTEX_WAKE, 1)` to wake one waiter.\n\nBy contrast, hand-rolling a raw busy-wait spinlock in User Space triggers **Lock Holder Preemption**: if the OS scheduler pauses the thread holding the lock (or a container CPU quota throttles it), every waiting thread spins fruitlessly at 100% CPU and actively starves the holder of processor time needed to unlock. Raw `spin_lock()` belongs strictly inside non-sleepable kernel interrupt contexts.',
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
        tr: 'Modern bulut sunucularında 64 GB ile 256 GB arasında bellek standart hale geldi. Ancak bu dev belleği klasik 4 KB’lık küçük sayfalara böldüğünde milyonlarca adres kaydı oluşur ve işlemcinin küçük adres kısayol önbelleği bu kalabalığa yetişemez. Sayfa boyutunu çok daha büyük parçalara çıkarmak (**HugePages**), aynı donanım önbelleğinin yüzlerce kat daha geniş belleği tek seferde kapsamasını sağlar.\n\nÖte yandan bir program anlık yedek almak için kendi kopyasını oluştururken tüm belleği baştan çoğaltmak saniyeler sürer ve belleği anında iki katına çıkarırdı. **Copy-on-Write (`CoW`)** sayesinde ana süreç ile çocuk süreç başlangıçta aynı fiziksel bellek sayfalarını salt-okunur paylaşır ve yalnızca bir sayfa gerçekten değiştirildiğinde o tek parça kopyalanır.\n\n**`mmap()`** ise dosyaları ek okuma tamponlarından geçirmeden doğrudan uygulamanın sanal bellek alanına bağlar; böylece veritabanları ve dev yapay zeka modelleri gigabaytlarca veriyi beklemeden kullanır.\n\nBu üç mekanizma birlikte Redis anlık yedeklerinden PostgreSQL performans ayarına ve büyük dil modeli yüklemelerine kadar modern bellek yoğun sistemlerin hız sırrını oluşturur.',
        en: 'Modern cloud servers routinely carry 64 GB to 256 GB of RAM, yet slicing all that memory into tiny 4 KB pages generates tens of millions of page entries that quickly overwhelm the CPU’s fast address cache. **HugePages** expand page size dramatically so the exact same silicon cache covers hundreds of times more memory at once.\n\nMeanwhile, duplicating an entire process’s RAM every time it forks a helper worker for a backup would stall servers and double memory usage instantly. **Copy-on-Write (`CoW`)** skips upfront copying by letting parent and child share identical physical pages read-only—copying only an individual page when either side modifies it.\n\nFinally, **memory-mapped files (`mmap`)** wire disk files straight into virtual address space without intermediate buffer copies, allowing databases and AI runtimes to touch multi-gigabyte files immediately.\n\nTogether, these three virtual-memory techniques power everything from Redis snapshots and PostgreSQL buffer pools to instant loading of massive AI model weights.',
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
        tr: 'Linux, **2 MB** büyük sayfaları iki farklı yönetim modunda sunar: yöneticinin `vm.nr_hugepages` ile açılışta önceden ayırdığı ve asla diske takaslanmayan **Explicit HugePages** ile `khugepaged` arka plan servisinin 4 KB sayfaları otomatik birleştirmeye çalıştığı **THP (Transparent Huge Pages)**. Diğer yandan **`mmap()`** sistem çağrısı bir dosyanın bayt aralıklarını doğrudan çekirdeğin **OS Page Cache** alanı destekli sanal bellek adreslerine bağlayarak geleneksel `read()` tampon kopyalama adımını ortadan kaldırır.\n\n**Copy-on-Write (`CoW`)** mekaniğinin gücü ve gizli tuzağı Redis `BGSAVE` çalıştırırken net biçimde görülür. Redis `fork()` çağırdığında çekirdek fiziksel RAM’i kopyalamaz; yalnızca Sayfa Tablosu girdilerini çoğaltır ve tüm yazılabilir sayfa tablosu girdilerini (**PTE**) **Read-Only** işaretler. Çocuk süreç disk görüntüsünü yazarken ana Redis süreci bir anahtarı güncellerse, donanım yazma korumalı bir **Page Fault** tetikler ve çekirdek yalnızca değiştirilen o tek **4 KB** sayfayı kopyalar.\n\nAncak sistemde otomatik **THP** açık bırakılmışsa çekirdek tek bir anahtar değişiminde 4 KB yerine koca bir **2 MB** bloğu kopyalamak zorunda kalır (**Write Amplification**); bu da bellek kullanımını hızla şişirir ve milisaniyelik gecikme sıçramaları yaratır. Ayrıca bellek %90 doluyken yoğun yazma altında `fork()` yapmak neredeyse tüm sayfaları kopyalatarak OOM çökmesine yol açabilir.\n\nBu yüzden üretim ortamlarında iki zıt ayar standartlaşmıştır: **PostgreSQL** dev `shared_buffers` havuzunda TLB ıskalamalarını azaltmak için **Explicit HugePages** açılırken, **Redis** sunucularında **THP** kesinlikle kapatılır. Yapay zeka altyapısında ise **Safetensors** ve **LMDB**, çok gigabaytlı model ağırlıklarını `mmap()` ile sıfır kopyalamayla anında yükler ve birden çok işçi süreç arasında fiziksel RAM’i paylaşır.',
        en: 'Linux exposes **2 MB** large pages in two very different modes: **Explicit HugePages**—pre-allocated by administrators via `vm.nr_hugepages`, pinned in RAM, and never swapped—versus **THP (Transparent Huge Pages)**, where the `khugepaged` kernel daemon silently merges 4 KB pages into 2 MB chunks behind the scenes. Meanwhile, **`mmap()`** maps file byte offsets directly into process virtual pointers backed by the **OS Page Cache**, eliminating extra user-space buffer copies required by `read()`.\n\nHow **Copy-on-Write (`CoW`)** behaves during `fork()`—and why THP can hurt it—shows up vividly in Redis `BGSAVE`. Calling `fork()` clones only Page Table entries and marks writable **PTEs** as **Read-Only** in milliseconds. As the child dumps the snapshot, any key mutation in the parent triggers a write-protection **Page Fault** that copies *only* that single **4 KB** frame onto fresh RAM.\n\nIf **THP** is enabled, however, mutating one tiny key forces the kernel to copy an entire **2 MB** superpage instead of 4 KB—amplifying RAM churn by 512x and causing unpredictable tail-latency stalls. Similarly, triggering `fork()` on a >85%-full Redis host under heavy writes can duplicate almost every page and trigger an OOM crash.\n\nProduction tuning follows this exact divide: **PostgreSQL** enables **Explicit HugePages** on large `shared_buffers` to shrink TLB misses, whereas **Redis** operators explicitly disable **THP**. In modern AI infrastructure, **Safetensors** and **LMDB** rely on zero-copy **`mmap()`** to load multi-gigabyte model weights instantly and share read-only physical frames across worker processes.',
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
        tr: 'Normalde bir işletim sistemi çekirdeğinin içine özel kod eklemek son derece tehlikelidir: çekirdek içindeki tek bir hatalı bellek adresi ya da sonsuz döngü tüm sunucuyu anında kilitler (Kernel Panic). Bu yüzden mühendisler yıllarca ağ trafiğini veya disk gecikmelerini izlemek için verileri çekirdekten kopyalayıp kullanıcı alanına çıkaran ağır gözlem araçlarına mahkûm kaldı.\n\n**eBPF (Extended Berkeley Packet Filter)**, Linux çekirdeğinin içine katı kurallarla denetlenen güvenli bir sanal kum havuzu getirir. Tıpkı web tarayıcılarının dışarıdan gelen JavaScript kodunu yalıtılmış bir kutuda çalıştırması gibi, eBPF de yazdığın küçük gözlem veya ağ filtreleme programlarını çekirdek olaylarına bağlar—ancak çalıştırmadan önce otomatik bir doğrulayıcı kodun güvenli olduğunu kanıtlar.\n\nBu doğrulama olmasaydı bir izleme aracı bile makineyi çökertebilirdi; eBPF ise sonsuz döngüye giremeyeceği ve yasak belleğe dokunamayacağı kesinleşmiş programları doğrudan makine hızında çalıştırır.\n\nSonuçta uygulamalara tek satır izleme SDK’sı eklemeden tüm sistemi yüzde birin altında yükle gözlemlemek ve DDoS saldırı paketlerini daha ağ kartı kapısında durdurmak mümkün hale gelir.',
        en: 'Adding custom code directly inside an operating system kernel used to be terrifying: one stray pointer or accidental infinite loop triggers an instant Kernel Panic that crashes the entire server. For decades, engineers stayed out of the kernel and paid steep overhead copying raw logs and packets up to User Space.\n\n**eBPF** introduces a strictly verified sandbox right inside the Linux kernel. Much like web browsers safely run untrusted JavaScript inside an isolated container, eBPF attaches tiny bytecode programs to kernel events—after an automated checker mathematically proves the program cannot loop forever or read forbidden memory.\n\nWithout that verification step, a monitoring probe could crash production servers; with it, verified programs compile straight to native machine instructions and run safely at full speed.\n\nThis unlocks near-zero-overhead profiling across every app without touching application code, alongside wire-speed Kubernetes networking and DDoS packet dropping.',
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
        tr: 'eBPF programları önce kısıtlı C veya Rust ile yazılıp sanal komut kümesine (**bytecode**) derlenir ve `bpf()` sistem çağrısı aracılığıyla Linux çekirdeğindeki dinamik kancalara (**Hooks**) bağlanır: çekirdek fonksiyonları için `kprobes`/`fentry`, kararlı çekirdek olayları için `tracepoints`, kullanıcı alanı ikili dosyaları için `uprobes`, soket filtreleri ve doğrudan ağ kartı sürücüsünün içinde çalışan **XDP (eXpress Data Path)**.\n\nÇekirdek kodu çalıştırmadan önce tüm kontrol akışını **eBPF Verifier** adlı statik analiz motorundan geçirir. Verifier olası tüm dallanma yollarını (**DAG — yönlü döngüsüz graf**) sembolik olarak yürütür: sınırsız döngü, null veya sınır dışı işaretçi erişimi ya da 512 baytlık yığın sınırı aşımı tespit ederse programı kesinlikle reddeder. Kanıtı geçen bytecode, **JIT (Just-In-Time) Compiler** ile doğrudan x86/ARM makine koduna çevrilir.\n\nYüksek trafikli bir sistem çağrısına kanca atıp milyonlarca ham olayı kullanıcı alanına göndermek darboğaz yaratacağı için eBPF, verileri çekirdek içinde paylaşılan **eBPF Maps** yapılarında (hash tabloları, çekirdek başına histogram dizileri ve ring buffer’lar) toplar; kullanıcı alanı aracı yalnızca özet istatistikleri okur.\n\nAğ katmanında **XDP**, DDoS saldırı paketlerini Linux çekirdeği henüz `sk_buff` ağ yapısı bile ayırmadan doğrudan NIC sürücüsünde çekirdek başına saniyede onlarca milyon paket hızında (`XDP_DROP`) düşürür. Kubernetes’te ise **Cilium**, binlerce servis yönlendirme kuralını yavaş `O(n)` `iptables` listeleri yerine `O(1)` eBPF hash haritalarıyla çözerek hem ağ performansını hem sıfır-SDK gözlemlenebilirliği katlar.',
        en: 'eBPF programs are typically written in restricted C or Rust, compiled into portable **bytecode**, and attached via the `bpf()` syscall to dynamic kernel **Hooks**: `kprobes`/`fentry` on kernel functions, stable `tracepoints`, `uprobes` on user-space binaries, socket filters, and **XDP (eXpress Data Path)** executing inside the network card driver.\n\nBefore a single instruction runs, the **eBPF Verifier** performs static symbolic execution across every branch path in the program’s **DAG (Directed Acyclic Graph)**. If it finds any unbounded loop, null or out-of-bounds pointer dereference, or violation of the strict 512-byte stack cap, loading is rejected outright. Verified bytecode is then **JIT-compiled** directly into native x86 or ARM machine code.\n\nRather than streaming millions of raw events up to User Space—which would overwhelm buffers—eBPF programs aggregate counters and latency histograms inside kernel-resident **eBPF Maps** (hash tables, per-CPU arrays, and ring buffers), letting monitoring agents read compact summaries periodically.\n\nIn networking, **XDP** drops malicious DDoS floods via `XDP_DROP` inside the NIC driver before Linux even allocates an `sk_buff` packet structure—reaching tens of millions of packets per second per core. Inside Kubernetes, **Cilium** replaces linear `O(n)` `iptables` chains with `O(1)` eBPF hash lookups while enabling <1%-overhead continuous profiling across entire clusters.',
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
        tr: 'İnternet tek bir şirkete, devlete ya da merkezi bir ana santrale ait değildir; dünya genelinde internet servis sağlayıcıları, bulut devleri, mobil operatörler ve üniversiteler gibi on binlerce bağımsız ağın birbirine fiber kablolar bağlamasıyla oluşan dev bir "ağlar ağıdır". Peki evindeki modemden çıkan bir paketin, kıtalar ötesindeki bir sunucuya hangi şirketlerin hatlarından sıçrayarak ulaşacağına kim karar verir?\n\n**BGP (Border Gateway Protocol)**, bu bağımsız ağların birbirine gönderdiği küresel rota anonsudur. Her ağ komşularına kendi içinde hangi IP adres bloklarının yaşadığını ve diğer hedeflere hangi aktarma zinciri üzerinden ulaşılabileceğini duyurur; deniz altındaki bir fiber kablo koptuğunda komşular bu haritayı dinamik olarak günceller ve trafiği yedek hatlara kaydırır.\n\nEğer bu dinamik rota paylaşımı olmasaydı internet tek bir merkezi kurum olmadan büyüyemez ve her kablo arızasında kıtalar arası iletişim tamamen kesilirdi.\n\nAncak yıllarca karşılıklı güvene dayanan bu açık modelde güçlü doğrulama uygulanmazsa yanlış girilen tek bir BGP anonsu bile küresel trafiği saniyeler içinde yanlış ülkelere veya kara deliklere çekip dev platformları erişilemez kılabilir.',
        en: 'The internet has no single owner, central controller, or master routing switch. Instead, it is a voluntary mesh of tens of thousands of independent networks—local ISPs, cloud giants, mobile carriers, and universities—interconnecting across fiber links. So when a packet leaves your home router, how does it know which networks to cross to reach a server on another continent?\n\n**BGP (Border Gateway Protocol)** is the global announcement system those independent networks use to exchange reachability. Each network broadcasts to its peers which IP address ranges live inside it and how many network hops lie along each route; whenever an undersea cable breaks, neighbors update their maps dynamically and steer traffic around the outage.\n\nWithout this decentralized routing exchange, the internet could never have scaled globally without a central authority, and isolated fiber cuts would sever entire regions.\n\nYet because BGP historically trusted neighbor announcements on good faith, a single typo or missing verification filter can accidentally hijack or blackhole global traffic within seconds.',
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
        tr: 'BGP, TCP Port `179` üzerinde çalışan bir **Path-Vector (Yol Vektörü)** yönlendirme protokolüdür. İnternet üzerindeki her bağımsız ağa IANA ve bölgesel kayıt otoriteleri tarafından benzersiz bir **ASN (Autonomous System Number — Otonom Sistem Numarası**, ör. Cloudflare `AS13335`) verilir. Bir ağ sahip olduğu **IP Önekini (Prefix)** komşularına duyururken, o duyurunun şimdiye kadar geçtiği tüm ASN’lerin sıralı listesini (**`AS_PATH`**) pakete ekler; bir yönlendirici kendi ASN’sini bu listede görürse yönlendirme döngüsü oluşmasını önlemek için o rotayı anında reddeder.\n\nEv içi yönlendirmelerin aksine BGP rota seçimi salt fiziksel mesafeden önce ticari ve operasyonel politikaya bakar. Yönlendiriciler sırayla şu karar merdivenini işletir: önce en yüksek **`Local_Pref`** değeri (ücretli transit hatlar yerine ücretsiz **IXP — Internet Exchange Point** eşleşmesini veya doğrudan müşteri hattını tercih etme), ardından en kısa **`AS_PATH` uzunluğu**, rota kaynağı ve çıkış maliyetini gösteren **MED (Multi-Exit Discriminator)** değeri. Çekirdek omurga yönlendiricileri 950.000’den fazla küresel IPv4 önekini özel donanım belleklerinde (**TCAM — Ternary Content-Addressable Memory** veya sıkıştırılmış **Radix Trie**) tutarak terabit hızında **Longest Prefix Match (En Uzun Önek Eşleşmesi)** yapar.\n\nGeleneksel BGP komşuların birbirine sözüne güvendiği bir dönemde yazıldığından, hatalı bir yapılandırma tüm internet trafiğini yanlış bir ağa çekebilir (**Route Leak**) ya da kötü niyetli aktörler başkasının IP bloğunu sahiplenebilir (**BGP Hijack**). Modern ağlar bu açığı kapatmak için **RPKI (Resource Public Key Infrastructure)** altyapısını ve kriptografik imzalı **ROA (Route Origin Authorization)** sertifikalarını kullanarak hangi ASN’nin hangi IP bloğunu anons etmeye yetkili olduğunu doğrular ve geçersiz anonsları kapıda düşürür.\n\nOperasyonel açıdan ise BGP değişiklikleri son derece kritik bir risk taşır: 2021 yılındaki büyük Meta/Facebook kesintisinde görüldüğü gibi, kendi BGP öneklerini internete geri çekmek aynı anda yetkili DNS sunucularına ve sunuculara uzaktan SSH ile bağlanma yoluna giden rotayı da kopardığından, kurtarma için mutlaka bant dışı (**out-of-band**) konsol erişimi bulundurulmalıdır.',
        en: 'BGP operates over TCP port `179` as a **Path-Vector** routing protocol. Every independent network on the internet holds a unique **ASN (Autonomous System Number)** assigned by regional registries (for example, `AS13335` for Cloudflare). Whenever a network advertises an **IP Prefix**, each hop appends its ASN onto an ordered **`AS_PATH`** list; if a router sees its own ASN already present inside an announcement, it drops the route immediately to guarantee loop-free paths.\n\nUnlike internal routing protocols that optimize purely for raw link speed, BGP ranks business and traffic policy ahead of hop count. Routers evaluate a strict tie-breaking hierarchy: first highest **`Local_Pref`** (preferring free **IXP — Internet Exchange Point** peering or customer revenue links over paid transit), then shortest **`AS_PATH` length**, origin type, and **MED (Multi-Exit Discriminator)**. Core backbone routers store over 950,000 global IPv4 prefixes inside specialized hardware tables (**TCAM — Ternary Content-Addressable Memory** or compressed **Radix Tries**) to execute **Longest Prefix Match** at terabit line rates.\n\nBecause legacy BGP trusted peer announcements without cryptographic proof, accidental **Route Leaks** or malicious **BGP Hijacks** could divert global traffic toward the wrong network. Modern carriers close this gap with **RPKI (Resource Public Key Infrastructure)** and cryptographically signed **ROA (Route Origin Authorization)** records, verifying which ASN is authorized to originate each prefix and dropping invalid routes at the border.\n\nOperationally, BGP carries a unique recovery trap highlighted by the 2021 Meta global outage: withdrawing your own BGP prefixes instantly disconnects your authoritative DNS servers and remote SSH management paths at the exact same moment—making dedicated out-of-band console access essential.',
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
        { id: 'cf', label: { tr: 'Cloudflare (AS13335)', en: 'Cloudflare (AS13335)' } },
        { id: 'ixp', label: { tr: 'IXP Değişim Noktası', en: 'IXP Peering Hub' } },
        { id: 'isp', label: { tr: 'Yerel ISP (AS9121)', en: 'Local ISP (AS9121)' } },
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
        tr: 'İnternet üzerinden video veya dosya gönderirken ulaşabileceğin azami hız yol üzerindeki en dar köprüye bağlıdır; ancak gönderici sunucu bu dar boğazın kapasitesini önceden bilmediği için hızını gönderim sırasında dinamik olarak yoklamak zorundadır. Geleneksel tıkanıklık kontrolü olan **Cubic**, yolun dolduğunu yalnızca ara yönlendiricinin belleği ağzına kadar taşıp **bir paket düştüğünde** anlar ve o anda gönderim hızını sertçe keser.\n\nNe var ki modern ev modemleri ve mobil baz istasyonları devasa tampon bellekler taşımaya başladığından paket düşene kadar saniyelerce uzayan kuyruklar birikir (**Bufferbloat**). Sonuçta hız testinde indirme yüksek görünse bile aynı hattaki görüntülü aramalarda veya çevrimiçi oyunlarda gecikme tavan yapar. Üstelik kablosuz Wi-Fi veya 4G ağındaki tek bir rastgele parazit kaybı bile geleneksel algoritmayı "yol tıkandı" diye yanıltıp hızı gereksiz yere yarıya düşürür.\n\n**Google BBR (Bottleneck Bandwidth and RTT)** ise taşma veya çarpışma yaşanmasını beklemez. Yolun gerçek akış hızını ve kuyruksuz temiz gidiş-dönüş süresini sürekli ölçerek paketleri dar boğazın tam kapasitesinde pürüzsüzce akıtır.\n\nBu sayede YouTube gibi video akış servisleri ve CDN kenar sunucuları hem kayıplı mobil ağlarda yüksek hızını korur hem de kuyruk birikmesinden doğan gecikme sıçramalarını önler.',
        en: 'Streaming video or files across the internet is bounded by the narrowest bottleneck link along the route—yet a sender never knows that link’s exact speed beforehand, so it must probe capacity dynamically. Traditional congestion control like **Cubic** relies purely on **packet loss** as its warning bell: it keeps ramping up speed until a router’s memory buffer overflows and drops a packet, then slams on the brakes.\n\nOnce modern home modems and cell towers shipped oversized memory buffers, queues began swelling for hundreds of milliseconds before dropping a single packet (**Bufferbloat**). As a result, a speed test might show fast bulk downloads while live video calls and online games on that same connection feel terribly laggy. Worse, one random Wi-Fi radio glitch tricks loss-based algorithms into slashing speed unnecessarily.\n\n**Google BBR (Bottleneck Bandwidth and RTT)** refuses to wait for buffer overflow. Instead, it continuously measures the pipe’s true delivery rate and clean unqueued round-trip latency, pacing packets smoothly right at capacity.\n\nThat shift keeps mobile video streams, CDN edges, and cloud APIs running at peak speed over lossy wireless links without inflating router queues.',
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
        tr: '**Cubic** uzun yıllardır Linux çekirdeğinin varsayılan **Loss-Based (Kayıp Tabanlı)** tıkanıklık kontrol algoritmasıdır: tıkanıklık penceresini (`cwnd`) zamanın kübik bir fonksiyonuyla büyütür ve yalnızca bir paket kaybı algılandığında pencereyi %30 düşürür. **BBR** ise **Model-Based (Model Tabanlı)** çalışır ve Leonard Kleinrock’un teorik en verimli çalışma noktası olan **BDP (`BtlBw × RTprop` — Bandwidth-Delay Product)** hedefini izler; bu noktada yoldaki en dar boru %100 doludur fakat yönlendiricilerde bekleyen kuyruk neredeyse sıfırdır.\n\nBBR bu modeli iki sürekli pencere ölçümüyle canlı tutar: ağdan geçen maksimum teslim hızı (**`BtlBw`**) ve son 10 saniyede gözlenen kuyruksuz en düşük gidiş-dönüş süresi (**`RTprop` / `minRTT`**). Döngünün ana fazı olan **`ProbeBW`** sırasında gönderim hızını kısa süreliğine `1.25×` oranında artırarak hatta boş kapasite açılıp açılmadığını yoklar, ardından hemen `0.75×` hızına inerek oluşturduğu mikro kuyruğu boşaltır; belirli aralıklarla **`ProbeRTT`** fazına geçip gerçek taban gecikmesini tazeler.\n\nBu kontrol döngüsünün kusursuz çalışması için paketlerin tek seferde yığın halinde değil zamana eşit aralıklarla yayılması gerekir; bu yüzden Linux sunucularında BBR mutlaka `fq` (**Fair Queue**) paket zamanlayıcısının sunduğu **Packet Pacing** özelliğiyle birlikte etkinleştirilir.\n\nYouTube ve Google Cloud kenar sunucularında BBR’a geçiş küresel video yeniden tamponlama oranlarını belirgin biçimde azaltıp kayıplı mobil ağlarda hızı korumuştur. İlk **BBRv1** sürümü sığ tamponlu yönlendiricilerde aynı hattı paylaşan Cubic akışlarını fazla baskılayabiliyorken, **BBRv2 ve BBRv3** açık paket kaybını ve **ECN (Explicit Congestion Notification — yönlendiricilerin paket düşürmeden önce tıkanıklık işareti koyması)** sinyallerini modele dahil ederek hem yüksek hızı hem diğer akışlarla adaleti dengeler.',
        en: '**Cubic**, long Linux’s default **Loss-Based** congestion controller, grows the sender’s congestion window (`cwnd`) along a cubic curve of time and cuts it by 30% only when packet drops appear. **BBR** takes a **Model-Based** approach targeting Leonard Kleinrock’s theoretical sweet spot—the path’s **BDP (`BtlBw × RTprop` — Bandwidth-Delay Product)**—where the bottleneck link runs at 100% utilization without building standing router queues.\n\nTo track that operating point live, BBR maintains two windowed estimators: peak measured delivery rate (**`BtlBw`**) and the lowest unqueued round-trip delay seen over the past 10 seconds (**`RTprop` / `minRTT`**). During its steady-state **`ProbeBW`** loop, BBR briefly paces at `1.25×` bottleneck bandwidth to test for newly freed capacity, then immediately dips to `0.75×` to drain any tiny queue created. Periodically it enters **`ProbeRTT`**, briefly shrinking in-flight bytes so `minRTT` stays accurate.\n\nCrucially, BBR depends on spacing packets smoothly across time rather than firing micro-bursts; on Linux servers, operators therefore pair `tcp_congestion_control=bbr` with the **`fq` (Fair Queue)** traffic scheduler to enable hardware-accurate **Packet Pacing**.\n\nDeploying BBR across YouTube and Google Cloud edges cut global video rebuffering substantially while sustaining strong throughput across lossy Wi-Fi and LTE links. While early **BBRv1** could crowd out competing Cubic flows on shallow buffers, **BBRv2 and BBRv3** incorporate packet loss and **ECN (Explicit Congestion Notification)** signals—routers marking congestion before dropping packets—balancing low `p99` latency with fair coexistence.',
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
        tr: 'Bir API sunucusu ani bir yük dalgası yüzünden birkaç saniyeliğine yanıt veremez hale geldiğinde, iyi niyetle eklediğin otomatik yeniden deneme (retry) kodu çoğu zaman sistemin kendi düşmanına dönüşür. On binlerce mobil uygulama veya tarayıcı aynı anda hata alıp "tam iki saniye sonra tekrar dene" kuralını çalıştırırsa, tam sunucu nefes alıp toparlanırken hepsi aynı milisaniyede yeniden saldırır ve servisi kalıcı olarak gömer (**Retry Storm**).\n\nDayanıklı sistemler bu kendi kendini devirme döngüsünü iki temel kuralla kırar. Birincisi **Jitter’lı Üstel Geri Çekilme (Exponential Backoff with Jitter)** yöntemidir: her başarısızlıkta bekleme aralığını üstel olarak uzatmak ve her istemciye farklı rastgele bir sapma ekleyerek kalabalığın zamana eşit yayılmasını sağlamak.\n\nİkincisi ise **Geri Basınç (Backpressure)** ilkesidir: aşağı akıştaki bir veritabanı veya disk yazıcısı yavaşladığında, aradaki kuyruğu bellek taşana kadar sınırsız büyütmek yerine yukarıdaki üreticiye "hızı kes" sinyali gönderilmeli ya da fazla istekler hızlıca reddedilmelidir.\n\nBu iki ilke birlikte çalışarak bulut SDK’larından veri işleme boru hatlarına kadar modern sistemlerin geçici fırtınaları çökmeden atlatmasını sağlar.',
        en: 'When an API stumbles for a few seconds under heavy traffic, well-meaning automatic retry logic often turns a brief hiccup into a full-scale outage. If ten thousand mobile clients catch a `503` error and every single one schedules a retry for *exactly* two seconds later, they slam the recovering backend in lockstep—creating a self-inflicted **Retry Storm** that keeps the service down.\n\nResilient architectures defeat this spiral using two safeguards. The first is **Exponential Backoff with Jitter**: widening the wait ceiling after every consecutive failure while adding random per-client timing offsets so retries spread evenly across time instead of colliding on one millisecond.\n\nThe second safeguard is **Backpressure**: when a downstream database or disk writer falls behind, bounded queues must signal upstream producers to slow down—or shed excess load early—rather than buffering infinitely until memory crashes.\n\nTogether, jittered retries and backpressure let cloud SDKs and streaming data pipelines ride out temporary traffic storms without collapsing.',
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
        tr: 'Bulut SDK’larında endüstri standardı haline gelen **Full Jitter** formülü, her denemede bekleme süresini `sleep = random(0, min(capMs, baseMs × 2^attempt))` olarak hesaplar (alternatif olarak bir önceki bekleme süresine bağlı **Decorrelated Jitter** kullanılır). Üst tavan (`capMs`) ve maksimum deneme sayısı sınırsız beklemeyi önler; ayrıca otomatik retry yalnızca sonucu değişmeyen **idempotent** okuma/güncelleme çağrılarında ya da sunucunun çift işlemi ayıklamasını sağlayan `Idempotency-Key` başlığıyla birlikte yapılmalıdır.\n\nTek süreçli veri akış borularında (örneğin Node.js Streams veya Reactive Streams) bellek taşmasını önleyen mekanizma akış içi **Backpressure**’dır: sınırlı tampon (`highWaterMark`) dolduğunda `stream.write()` `false` döner ve üstteki dosya okuyucu tüketici yetişene kadar duraklar. Ağ sınırında ise aynı rolü **Load Shedding (Yük Atma)** üstlenir: aşırı yüklenen bir sunucu gelen her isteği RAM’e yığıp hepsini zaman aşımına sokmak yerine fazla trafiği en kapıda hızlıca `429` veya `503` ve **`Retry-After`** başlığıyla geri çevirir.\n\nÇok katmanlı mikroservis ağlarında sık yapılan gizli bir hata da **Retry Amplification (Yeniden Deneme Çarpanı)** sorunudur: eğer 4 katmanlı bir çağrı zincirinde (`Gateway -> Order -> Payment -> Ledger`) her katman kendi içinde `3 retry` yaparsa, en dipteki tek bir veritabanı aksaması yukarıdan aşağı `3 × 3 × 3 × 3 = 81` kat trafik fırtınasına dönüşür!\n\nÜretim mimarileri bunu önlemek için otomatik denemeyi yalnızca en dıştaki istemciye bırakır, `400`/`401`/`403` gibi kalıcı hatalarda asla retry yapmaz ve servis ağlarında (Service Mesh) eşzamanlı retry oranını toplam trafiğin ~%10’uyla sınırlayan küresel **Retry Budget (Deneme Bütçesi)** uygular.',
        en: 'The cloud industry’s standard **Full Jitter** backoff formula picks each wait randomly via `sleep = random(0, min(capMs, baseMs × 2 ** attempt))` (or **Decorrelated Jitter**, which scales randomly from the previous sleep), capping growth at `capMs` and limiting total attempts. Just as critical, automated retries are safe *only* for **idempotent** operations—or mutations carrying an explicit `Idempotency-Key` header so servers deduplicate repeat requests.\n\nInside single-process streaming pipelines (such as Node.js Streams or Reactive Streams), **Backpressure** prevents silent out-of-memory crashes: once a bounded buffer crosses its `highWaterMark`, `write()` returns `false`, signaling upstream readers to pause until downstream catches up. Across distributed network boundaries, overloaded servers enforce **Load Shedding**—rejecting surplus requests immediately with `429` or `503` plus a `Retry-After` header rather than queuing everything past client timeouts.\n\nA subtle reliability trap in layered microservices is **Retry Amplification**: if a four-hop chain (`Gateway -> Order -> Payment -> Ledger`) configures `3` independent retries at each hop, one transient hiccup at the bottom multiplies downstream traffic by `3 × 3 × 3 × 3 = 81x`, crushing the recovering service.\n\nProduction service meshes prevent retry amplification by retrying strictly at the outermost caller, never retrying permanent client `4xx` errors (`400`, `401`, `403`), and enforcing cluster-wide **Retry Budgets** (capping total retries to roughly 10% of baseline request volume).',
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

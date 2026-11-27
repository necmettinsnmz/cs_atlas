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
        tr: 'Bir kilidi beklerken iki yol vardır: **Spinlock** kapının önünde durup saniyede milyonlarca kez "Açıldı mı? Açıldı mı?" diye sormaktır (kilit 50 nanosaniyede açılacaksa harika, ama 5 ms kapalı kalırsa tüm CPU çekirdeğini boşa yakar!). **Futex (Fast Userspace Mutex)** ise modern Linux’un dahi çözümüdür: kilit boşsa çekirdeğe (syscall) hiç girmeden User Space’te atomik alır; kilit doluysa çekirdeğe gidip uykuya yatar ve kilit açılınca uyandırılır!',
        en: 'When a lock is busy: a **Spinlock** loops frantically asking "Free yet?" (great for 50-ns holds, wasteful if held for milliseconds). Linux **Futex** gives the best of both worlds: when uncontended, acquire in pure User Space with zero syscalls; only enter the kernel to sleep when someone actually holds the lock!',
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
        tr: 'C/C++/Rust/Go `Mutex` uygulamalarının neredeyse tamamı altında `futex` (Windows `WaitOnAddress`, macOS `os_unfair_lock`) kullanır. Adaptive Mutex önce ~100 döngü spin atar, hâlâ açılmazsa `futex(FUTEX_WAIT)` ile thread’i uyutur.',
        en: 'Nearly all modern user-space mutexes (`glibc pthread_mutex`, Rust `parking_lot`, Go `sync.Mutex`) wrap `futex` / `WaitOnAddress`—spinning briefly before sleeping via kernel wait queues.',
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
        tr: '64 GB RAM’i 4 KB’lık minik parçalara bölersen 16 milyon sayfa kaydı oluşur ve TLB önbelleği taşar! **HugePages** sayfaları 2 MB’a büyüterek TLB kapsamını 512 kat artırır. **Copy-on-Write (`CoW`)** ise dev bir program kopyalanırken (`fork`) RAM’i hemen kopyalamaz; ikisi de aynı sayfayı okur, sadece biri değişiklik yaparsa o sayfa kopyalanır!',
        en: 'Slicing 64 GB RAM into 4 KB pages creates 16 million entries—thrashing the tiny TLB! **HugePages** switch to 2 MB pages for 512x TLB coverage. **Copy-on-Write (`CoW`)** lets `fork()` share identical physical pages read-only until either process writes—making Redis snapshots instant!',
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
        tr: '`mmap()` bir dosyayı doğrudan sürecin sanal adres alanına eşler; `read()` ara kopyalamasını atlar. Ancak Linux **Transparent Huge Pages (THP)** arka planda birleştirme yaparken Redis/PostgreSQL’de CoW anında 4 KB yerine 2 MB kopyaladığı için gecikme sıçraması yaratabilir (bu yüzden Redis THP’yi kapatmayı önerir, Postgres ise Explicit HugePages sever).',
        en: '`mmap()` maps disk files straight into virtual address space (LMDB, SQLite). Note a subtle trap: Linux **Transparent Huge Pages (THP)** causes 2 MB CoW spikes during Redis `BGSAVE` (disable THP for Redis; use static Explicit HugePages for PostgreSQL).',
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
        tr: 'Normalde Linux çekirdeğinin içine yeni bir özellik eklemek çok risklidir—tek bir null pointer tüm bilgisayarı (Kernel Panic) çökertir! **eBPF**, tarayıcıdaki JavaScript’in güvenli sanal makinesi gibi, Linux çekirdeğinin içine minik, sıkı denetlenen programlar yüklememizi sağlar: **eBPF Verifier** kodun sonsuz döngüye girmeyeceğini ve yasak belleğe dokunmayacağını kanıtlamadan çalışmasına izin vermez!',
        en: 'Loading custom C modules into the OS kernel risks instant Kernel Panics. **eBPF** brings safe sandboxing to the Linux kernel: you attach tiny bytecode hooks to syscalls or network cards, and the **eBPF Verifier** statically proves they always terminate and never corrupt kernel memory before JIT-compiling them!',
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
        tr: 'eBPF programları `kprobes`, `tracepoints` veya ağ kartı sürücüsü seviyesinde **XDP (eXpress Data Path)** noktalarına bağlanır. `Cilium` (Kubernetes CNI) yavaş `iptables` kuralları yerine paketleri eBPF ile doğrudan yönlendirir; `Datadog`/`Pixie` ise uygulamaya tek satır SDK eklemeden tüm HTTP/SQL/CPU profillerini çekirdekten toplar!',
        en: 'Hooks attach to `kprobes`, `tracepoints`, and **XDP** (dropping DDoS packets inside the NIC driver before Linux allocates `sk_buff`!). **Cilium** replaces `iptables` in Kubernetes, while profiling tools capture CPU/HTTP traces with <1% overhead.',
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
        tr: 'İnternetin tek bir merkezi müdürü yoktur; binlerce bağımsız ağın (**Autonomous Systems — AS**) birleşimidir. **BGP (Border Gateway Protocol)** bu ağların birbirine gönderdiği posta anonsudur: "Hey dünya, `142.250.0.0/15` adresleri bende (Google AS15169); bana şu komşulardan ulaşabilirsiniz!"',
        en: 'The internet has no central boss—it is tens of thousands of independent networks (**Autonomous Systems**) peering together. **BGP** is how they announce routes: "Hey neighbors, `142.250.0.0/15` lives inside Google AS15169—send packets my way!"',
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
        tr: 'BGP bir Path-Vector protokolüdür (döngüyü önlemek için geçtiği ASN listesini taşır). Seçim sırası yalnızca en kısa yol değil; ticari anlaşmalar (Local Preference), AS-Path uzunluğu ve **RPKI** kriptografik rota doğrulamasına dayanır.',
        en: 'BGP is a Path-Vector protocol preventing loops via full AS-Path lists. Route selection prioritizes business policy (`LocalPref`) before AS-Path length; **RPKI** cryptographically prevents accidental BGP route hijacks.',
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
        tr: 'Eski TCP (**Cubic**) otoyolda gaza basarken hız sınırını şöyle anlardı: "Öndeki arabaya çarpana (paket düşene) kadar hızlan, çarpınca hızını yarıya kes!" Ama modern modemlerin dev tamponları dolup taşana kadar paket düşmediği için gecikme şişiyordu (**Bufferbloat**). Google’ın **BBR** algoritması çarpmayı beklemez: yolun gerçek bant genişliğini ve en düşük gidiş-dönüş süresini (`minRTT`) ölçerek tam verimde, sıfır kuyrukla akar!',
        en: 'Classic loss-based TCP (**Cubic**) accelerates until packets actually drop—filling bloated router buffers and causing **Bufferbloat** lag! Google **BBR** instead models the link’s true bottleneck bandwidth and minimum RTT, pacing packets smoothly right at full capacity without overflowing buffers.',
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
        tr: 'BBR **BDP (Bandwidth-Delay Product = Bandwidth × minRTT)** noktasını hedefler. Bu noktada gönderilen veri boruyu %100 doldurur ama yönlendirici kuyruklarında bekleme sıfırdır. Linux kernel 4.9+ ve QUIC üzerinde tek sysctl ayarıyla (`net.ipv4.tcp_congestion_control=bbr`) etkinleşir.',
        en: 'BBR targets the **BDP (Bandwidth × minRTT)** operating point—100% pipe utilization with minimal queue buildup. Enabled trivially on Linux (`tcp_congestion_control=bbr`) and widely used inside HTTP/3 QUIC.',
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
        tr: 'Bir API sunucusu 5 saniyeliğine donup geri geldiğinde, ona bağlı 10.000 mobil uygulama aynı anda `retry()` atarsa sunucu **ikinci kez ve daha sert çöker!** Bunun çaresi iki kuraldır: 1) Her başarısız denemede bekleme süresini 2 katına çıkar (**Exponential Backoff**: 1s, 2s, 4s, 8s) ve içine mutlaka **rastgelelik (Jitter)** kat ki 10.000 cihaz aynı milisaniyeye yığılmasın! 2) Tüketici yetişemiyorsa üreticiye "Yavaşla!" (**Backpressure**) de.',
        en: 'If an API blinks out for 5 seconds and 10,000 clients all retry at exact `t = 2.000s`, they launch a self-inflicted **Retry Storm**! Always combine **Exponential Backoff** (`1s, 2s, 4s...`) with random **Jitter** so retries spread out smoothly—and propagate **Backpressure** upstream when queues fill!',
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
        tr: '**Full Jitter:** `sleep = random(0, min(cap, base * 2^attempt))`. Ayrıca alt katmandaki servis zaten zorlanıyorsa üstteki istemcilerin körlemesine retry yapması yükü katlar—bu yüzden retry bütçesi (**Retry Budget**, ör. en fazla %10 ekstra trafik) konur ve HTTP `Retry-After` başlığına uyulur.',
        en: '**Full Jitter:** `sleep = random(0, min(cap, base * 2^attempt))`. Pair with **Retry Budgets** (never retry if >10% of cluster traffic is already retries) and honor `429` / `503` `Retry-After` headers.',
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

import type { ConceptNode } from '../../types/atlas';

export const OS_NODES: ConceptNode[] = [
  {
    id: 'os',
    parentId: 'root',
    pillarId: 'os',
    depth: 1,
    title: {
      tr: 'İşletim Sistemleri & Eşzamanlılık (OS)',
      en: 'Operating Systems & Concurrency',
    },
    shortSummary: {
      tr: 'Tek bir donanım üzerinde onlarca uygulamayı birbirini ezmeden, güvenli ve adil çalıştıran yönetici katman.',
      en: 'The conductor layer letting dozens of apps share one CPU, memory, and disk safely and fairly.',
    },
    tags: ['os', 'işletim sistemi', 'linux', 'windows', 'kernel', 'process', 'thread', 'docker'],
    intuition: {
      explanation: {
        tr: 'Bilgisayarını açtığında aynı anda müzik çalıyor, tarayıcıda yirmi sekme açık bekliyor, arka planda dosya iniyor ve kod editörün derleme yapıyor. Oysa masanın üzerindeki makinede tek bir fiziksel bellek havuzu, tek bir disk ve sınırlı sayıda işlemci çekirdeği var. Uygulamalar bu donanıma kuralsızca doğrudan saldırsaydı biri diğerinin belleğini ezer, ses kartını ele geçirir ve sistem saniyeler içinde kilitlenirdi.\n\n**İşletim Sistemi (Operating System — OS)**, donanım ile uygulamalar arasına yerleşen görünmez orkestra şefidir. Her programa "tüm bellek ve işlemci sadece seninmiş gibi" temiz, izole bir çalışma alanı sunar; arka planda ise tüm ortak kaynakları milisaniyelik dilimlerle ve katı güvenlik duvarlarıyla paylaştırır.\n\nBu hakem katmanı olmadan modern yazılım geliştirmek pratik olarak imkânsız olurdu. Geliştiriciler her programda SSD sürücüsü veya bellek adresi çakışması yazmak yerine işletim sisteminin sunduğu güvenli kapılara güvenerek taşınabilir, dayanıklı uygulamalar üretebilir.',
        en: 'Right now your laptop might be playing music, keeping twenty browser tabs alive, downloading a file, and compiling code—all at once on a single physical machine. Without a referee, those programs would overwrite each other’s memory, fight over the sound card, and freeze the computer within seconds.\n\nThe **Operating System (OS)** is the invisible conductor sitting between raw hardware and your apps. It gives every program the comforting illusion of owning a clean, private computer while quietly slicing CPU time, isolating memory, and coordinating disk or network requests behind strict safety boundaries.\n\nWithout this layer, building portable software would be nearly impossible. Instead of writing custom SSD or Wi-Fi hardware logic inside every app, developers rely on standard OS guarantees so dozens of services can share one laptop or cloud host safely.',
      },
      analogy: {
        title: { tr: 'Hava Trafik Kontrol Kulesi', en: 'Air Traffic Control Tower' },
        story: {
          tr: 'Pist (CPU) sınırlıdır, onlarca uçak (uygulama) aynı anda inmek ister. Kontrol kulesi (OS) sırayı belirler, uçakların çarpışmasını (bellek taşması) önler ve acil ambulans uçağa (sistem kesmesi) öncelik verir.',
          en: 'Runways (CPUs) are scarce while dozens of planes (apps) want to land. Air Traffic Control (OS) schedules turns, prevents mid-air collisions (memory isolation), and prioritizes emergency planes.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Çekirdek Soyutlamaları (Process, Virtual Memory, VFS, Sockets):** İşletim sisteminin kalbi olan **Çekirdek (Kernel)**, ham fiziksel yongaları dört temel soyutlamaya dönüştürür: CPU yürütmesi için **Süreç (Process)** ve **İş Parçacığı (Thread)**, fiziksel RAM için **Sanal Bellek (Virtual Memory)**, blok depolama için **Sanal Dosya Sistemi (VFS)** ve ağ arayüzleri için **Soketler (Sockets)**. Kullanıcı kodları donanım yazmaçlarına doğrudan dokunamaz; yalnızca çekirdeğin denetlediği bu arayüzler üzerinden çalışır.\n\n**Yetki Geçişi, Sistem Çağrıları ve Kesmeler (Syscalls & Interrupts):** Uygulama kodları düşük yetkili **Kullanıcı Alanında (User Space)** yürütülür. Dosya okuma veya ağ paketi gönderme gibi bir I/O ihtiyacı doğduğunda **Sistem Çağrısı (Syscall)** CPU’yu ayrıcalıklı **Çekirdek Alanına (Kernel Space)** geçirir; çekirdek izinleri ve bellek işaretçisi sınırlarını doğrular, sürücü üzerinden **DMA (Direct Memory Access)** ile veri aktarımını başlatır ve sonucu geri kopyalar. Donanım olayları ise CPU’yu bekletmeden **Kesmelerle (Interrupts)** çekirdeği asenkron uyarır.\n\n**Zamanlayıcı, MMU ve Konteyner Altyapısı:** Modern bulut sunucuları ve **Konteyner (Container)** platformları (Docker, Kubernetes) doğrudan çekirdeğin **Zamanlayıcı (Scheduler)** ve **Bellek Yönetim Birimi (MMU)** mekanizmaları üzerinde yükselir. Tek bir Linux makinesinde yüzlerce izole servis paralel çalışırken, sistem çağrısı sıklığı, kilit çekişmesi ve sayfa hataları doğrudan kuyruk gecikmesini (tail latency) belirler.',
        en: '**Kernel Abstractions (Processes, Virtual Memory, VFS & Sockets):** The **Kernel** converts raw physical chips into four guarded abstractions: **Processes & Threads** for CPU execution, **Virtual Memory** for RAM, the **Virtual File System (VFS)** for block storage, and **Sockets** for network I/O. Application code never accesses device registers directly; every hardware interaction passes through these kernel interfaces.\n\n**Privilege Rings, Syscalls & Hardware Interrupts:** Normal code executes inside restricted **User Space**. Whenever an app requests disk or network I/O, a **System Call (syscall)** traps the CPU into privileged **Kernel Space**, where the kernel validates file permissions and pointer bounds, dispatches drivers via **Direct Memory Access (DMA)**, and copies results back safely. Asynchronous hardware events notify the kernel via **Interrupts**.\n\n**Scheduler, MMU Isolation & Cloud Containers:** Cloud infrastructure and **Containers** rest directly on these kernel primitives. On a single Linux host, hundreds of isolated services share CPU cores through the kernel **Scheduler** and remain memory-isolated via the **Memory Management Unit (MMU)**, making syscall overhead, lock contention, and page faults decisive for tail latency at scale.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Performans darboğazlarını (yüksek CPU, bellek taşması, I/O beklemesi) teşhis ederken veya sunucu, konteyner ve eşzamanlı backend servisleri tasarlarken OS temellerini doğrudan rehber al.',
          en: 'Lean on OS fundamentals when diagnosing tail-latency spikes, memory leaks, or I/O bottlenecks, and when architecting concurrent servers or container platforms.',
        },
        avoidWhen: {
          tr: 'Basit bir CRUD iş mantığı veya UI bileşeni yazarken her seferinde düşük seviye çekirdek çağrılarını elle yönetmeye çalışma; dilin ve çalışma zamanının (runtime) sunduğu güvenli üst katmanları kullan.',
          en: 'Avoid hand-rolling low-level OS syscalls or custom thread primitives for routine business logic when standard runtime abstractions already handle them safely.',
        },
      },
      tradeoffs: {
        tr: 'Güvenli izolasyon (User Space vs Kernel Space geçişi) Sistem Çağrısı (syscall) maliyeti getirir; bu yüzden `io_uring` gibi modern teknikler syscall sayısını azaltmaya odaklanır.',
        en: 'Strict kernel/user isolation costs syscall context switches; modern Linux APIs like `io_uring` batch syscalls to cut overhead.',
      },
      pitfall: {
        tr: 'Birden fazla thread’in paylaştığı bir veriyi kilit (lock) veya atomik işlem olmadan güncellemek ara sıra ortaya çıkan (Heisenbug) yarış koşullarına (Race Condition) yol açar.',
        en: 'Mutating shared state across threads without locks or atomics produces non-deterministic race conditions.',
      },
    },
    examples: [
      {
        name: 'Linux Kernel',
        category: 'Operating System',
        usage: {
          tr: 'Dünyadaki bulut sunucularının, Android cihazların ve süper bilgisayarların büyük çoğunluğunu çalıştırır.',
          en: 'Powers the vast majority of cloud servers, containers, Android phones, and supercomputers.',
        },
        alternatives: [
          {
            name: 'Windows (NT Kernel)',
            note: {
              tr: 'Masaüstü bilgisayarlarda, kurumsal iş istasyonlarında ve PC oyunlarında baskın olan Microsoft işletim sistemi.',
              en: 'Microsoft’s dominant OS for desktops, enterprise PCs, and gaming via DirectX.',
            },
          },
          {
            name: 'macOS (XNU / Darwin)',
            note: {
              tr: 'Apple donanımları için geliştirilmiş UNIX tabanlı masaüstü işletim sistemi; geliştirici bilgisayarlarında çok yaygındır.',
              en: 'Apple’s UNIX-based desktop OS prized by developers for hardware-software integration.',
            },
          },
          {
            name: 'FreeBSD',
            note: {
              tr: 'Güçlü ağ yığını ve ZFS dosya sistemiyle bilinen açık kaynak UNIX türevi (PlayStation ve Netflix CDN çekirdeğinde kullanılır).',
              en: 'Rock-solid UNIX OS famed for networking and ZFS (powers PlayStation OS and Netflix edge servers).',
            },
          },
        ],
      },
      {
        name: 'Docker / Kubernetes',
        category: 'Container Runtime',
        usage: {
          tr: 'Linux cgroups ve namespaces özelliklerini kullanarak izole uygulama kutuları çalıştırır.',
          en: 'Uses Linux namespaces and cgroups to isolate applications without full VM overhead.',
        },
        alternatives: [
          {
            name: 'Podman',
            note: {
              tr: 'Docker’ın birebir ikamesi: aynı komutları kullanır ama arka planda root yetkili servis (daemon) olmadan daha güvenli çalışır.',
              en: 'Drop-in daemonless, rootless alternative to Docker supporting the exact same container images & commands.',
            },
          },
        ],
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'cpu-pipeline',
        relation: { tr: 'OS zamanlayıcısı CPU çekirdeklerini süreçler arasında paylaştırır', en: 'OS scheduler multiplexes processes across CPU cores' },
      },
    ],
  },
  {
    id: 'kernel-syscalls',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'Kernel & Sistem Çağrıları (User vs Kernel Space)',
      en: 'Kernel & System Calls (User vs Kernel Space)',
    },
    shortSummary: {
      tr: 'Uygulamaların donanıma doğrudan dokunamaması ve her disk/ağ işi için çekirdekten izin istemesi.',
      en: 'Why apps cannot touch hardware directly and must ask the privileged kernel via syscalls.',
    },
    tags: ['kernel', 'syscall', 'user space', 'ring 0', 'interrupt', 'sistem çağrısı'],
    intuition: {
      explanation: {
        tr: 'İnternetten indirdiğin sıradan bir programın tarayıcındaki şifreleri okumasını ya da tek bir hatayla tüm SSD diskini silmesini asla istemezsin. Eğer her uygulama donanıma doğrudan komut verebilseydi, tek bir yazılım hatası veya kötü niyetli betik tüm makineyi anında çökertirdi.\n\nBu yüzden işlemciler iki ayrı güven bölgesi uygular: sıradan uygulamaların yaşadığı kısıtlı **Kullanıcı Alanı (User Space)** ve donanıma tam erişimli **Çekirdek Alanı (Kernel Space)**. Bir uygulama dosya açmak, ağdan veri almak veya yeni bellek istemek zorunda kaldığında doğrudan diske gidemez; çekirdeğin denetim kapısını çalarak **Sistem Çağrısı (System Call)** yapar.\n\nBu sınır modern yazılımı hem güvenli hem de taşınabilir kılar. Bir uygulama çökse bile çekirdek diğerlerini korur; ayrıca SSD veya ağ kartı değiştiğinde uygulama kodunu hiç değiştirmeden aynı ortak sistem çağrılarıyla çalışmaya devam edersin.',
        en: 'You never want a random downloaded program reading your browser passwords or wiping your SSD directly. If every app could issue raw commands straight to storage or memory chips, a single bug or malicious script would bring down the entire machine.\n\nTo prevent that, CPUs enforce two trust zones: restricted **User Space** where everyday apps live, and privileged **Kernel Space** where the OS rules. Whenever an app needs to open a file, send network bytes, or request memory, it knocks on a guarded gate called a **System Call** and asks the kernel to act on its behalf.\n\nThis boundary keeps software both safe and portable. If one program crashes, the kernel isolates the damage—and your code runs identically across completely different SSDs or network cards because the syscall door stays consistent.',
      },
      analogy: {
        title: { tr: 'Banka Veznesi Güvenlik Camı', en: 'Bank Teller Security Glass' },
        story: {
          tr: 'Müşteri (User Space) kasaya kendi eliyle girip para alamaz. Güvenlik camındaki vezneye (System Call) form verir; görevli (Kernel) kimliği kontrol eder, kasadan parayı alır ve uzatır.',
          en: 'Customers (User Space) cannot walk into the bank vault. They hand a slip to the teller window (Syscall); the Kernel verifies permissions, accesses the vault (hardware), and hands back the result.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Donanım Yetki Halkaları (x86 Ring 0/3 ve ARM EL0/EL1):** İşlemciler yetki ayrımını donanım silikonunda zorlar: x86 mimarisinde kullanıcı programları **Ring 3**, çekirdek ise **Ring 0** seviyesinde çalışır (ARM’da **EL0** ve **EL1**). Ring 3’teki bir kod doğrudan I/O portlarına veya sayfa tablolarına dokunmaya kalkarsa CPU anında donanım istisnası (Exception/Trap) fırlatır.\n\n**Sistem Çağrısı Akışı, Yazmaçlar ve DMA:** Uygulama `read(fd, buf, 4096)` çağırdığında standart C kütüphanesi (libc) sistem çağrısı numarasını ve argümanları CPU yazmaçlarına (registers) yerleştirip özel `syscall` komutunu yürütür. İşlemci kullanıcı yazmaç durumunu çekirdek yığınına (kernel stack) kaydedip Ring 0’a geçer; çekirdek `fd` yetkilerini ve `buf` adresinin o sürece aitliğini doğrular, sürücü üzerinden **DMA (Direct Memory Access)** ile veriyi doğrudan RAM’e çeker ve kullanıcı alanına döner.\n\n**Bağlam Geçişi Maliyeti, Tamponlama ve io_uring:** Her `User -> Kernel -> User` geçişi ~100–1.000 nanosaniye sürer ve özellikle Spectre/Meltdown yamalarından sonra CPU önbelleği ile **TLB** sıcaklığını bozar. Yüksek verimli sunucular bu geçiş sayısını azaltmak için kullanıcı alanı tamponlaması (`Buffered I/O`), sıfır-kopyalı `sendfile()` veya paylaşılan halka tamponlarla binlerce isteği toplayan **`io_uring`** arayüzünü kullanır.',
        en: '**Hardware Privilege Rings (x86 Ring 0/3 & ARM EL0/EL1):** CPUs enforce privilege separation in silicon: **Ring 3** for user processes vs **Ring 0** for the kernel on x86 (**EL0/EL1** on ARM). Any User Space instruction attempting to touch raw device registers or page tables triggers an immediate hardware trap.\n\n**Syscall Trap Path, Register State & DMA:** Calling `read(fd, buf, 4096)` causes `libc` to load the syscall ID and arguments into CPU registers and execute a `syscall` trap instruction. The CPU saves user state onto the kernel stack, enters Ring 0, validates file descriptor permissions and buffer pointer bounds, dispatches the block driver via **DMA** (writing straight from SSD to RAM without CPU byte copying), and restores User Space.\n\n**Mode-Switch Overhead, Buffered I/O & io_uring Batching:** Every privilege transition costs ~100–1,000 nanoseconds plus CPU cache and **TLB** pollution—amplified by Spectre/Meltdown mitigations. High-throughput engines slash syscall rates using user-space buffering, zero-copy `sendfile()`, or **`io_uring`** shared ring buffers that batch thousands of I/O operations with minimal transitions.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek I/O yoğunluklu bir serviste CPU kullanımının büyük kısmı `sys` (system time) altında görünüyorsa syscall sayısını tamponlama (buffering) veya `io_uring` ile azalt.',
          en: 'Use buffered I/O, `sendfile()`, or `io_uring` batching when profiling shows high kernel `%sys` CPU time caused by millions of tiny syscalls.',
        },
        avoidWhen: {
          tr: 'Düşük trafikli komut satırı araçlarında veya standart web endpoint’lerinde okunabilirliği bozarak ham `syscall` / `io_uring` sarmalayıcıları yazmaktan kaçın.',
          en: 'Avoid premature `io_uring` or raw syscall optimizations in low-throughput scripts or standard CRUD APIs where normal buffered file/socket APIs are plenty.',
        },
      },
      tradeoffs: {
        tr: 'Her `read()` / `write()` çağrısında user-kernel geçişi mikrosaniye maliyeti taşır; bu yüzden `BufferedReader` veya `bufio` gibi tamponlar küçük okumaları tek büyük syscall’da birleştirir.',
        en: 'Frequent tiny syscalls hurt throughput; buffered I/O batches thousands of bytes into a single syscall.',
      },
      pitfall: {
        tr: 'Bir döngüde her tek bayt veya satır için ayrı `fs.writeSync` / `read` syscall’ı yapmak uygulamayı I/O değil syscall geçiş maliyetiyle kilitler.',
        en: 'Calling unbuffered `write()` byte-by-byte inside a loop spends more time switching CPU privilege modes than writing bytes.',
      },
    },
    examples: [
      {
        name: 'strace / eBPF',
        category: 'Observability',
        usage: {
          tr: 'Bir uygulamanın arkada hangi dosya, ağ ve bellek sistem çağrılarını yaptığını canlı izler.',
          en: 'Traces exact file, socket, and memory syscalls an app makes at runtime.',
        },
      },
      {
        name: 'Linux io_uring',
        category: 'High-Perf I/O',
        usage: {
          tr: 'User ve Kernel arasında paylaşılan ring buffer ile binlerce disk/ağ işini tek seferde işler.',
          en: 'Shares ring buffers between user and kernel space to perform async I/O with minimal syscalls.',
        },
      },
    ],
    prerequisites: ['os', 'cpu-pipeline'],
    crossLinks: [
      {
        targetId: 'virtual-memory',
        relation: { tr: 'User Space uygulamaları yalnızca kendi sanal adreslerini görür', en: 'User space isolates each app inside virtual memory' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'app', label: { tr: 'Uygulama (User Space)', en: 'App (User Space)' } },
        { id: 'trap', label: { tr: 'Syscall Kapısı', en: 'Syscall Gate' } },
        { id: 'kern', label: { tr: 'Kernel & Sürücü', en: 'Kernel & Driver' } },
        { id: 'disk', label: { tr: 'SSD / Ağ Kartı', en: 'SSD / NIC' } },
      ],
      edges: [
        { id: 'k1', from: 'app', to: 'trap', label: { tr: 'read(fd)', en: 'read(fd)' } },
        { id: 'k2', from: 'trap', to: 'kern', label: { tr: 'Ring 3 -> 0', en: 'Ring 3 -> 0' } },
        { id: 'k3', from: 'kern', to: 'disk', label: { tr: 'DMA', en: 'DMA' } },
      ],
      steps: [
        {
          label: { tr: '1. İstek', en: '1. Request' },
          description: { tr: 'Uygulama dosya okumak için standart kütüphane üzerinden `read()` çağırır.', en: 'The app calls `read()` wanting file data.' },
          activeNodeIds: ['app'],
        },
        {
          label: { tr: '2. Yetki Geçişi', en: '2. Mode Switch' },
          description: { tr: 'CPU güvenli Syscall kapısından Kernel moduna geçer ve izinleri denetler.', en: 'CPU traps into Ring 0 Kernel mode and validates file permissions.' },
          activeNodeIds: ['trap', 'kern'],
          activeEdgeIds: ['k1', 'k2'],
        },
        {
          label: { tr: '3. Donanım Erişimi', en: '3. Hardware I/O' },
          description: { tr: 'Kernel sürücü aracılığıyla SSD’den veriyi alır ve uygulamaya güvenli şekilde kopyalar.', en: 'Kernel driver fetches data from SSD and copies it safely back to User Space.' },
          activeNodeIds: ['disk'],
          activeEdgeIds: ['k3'],
        },
      ],
    },
  },
  {
    id: 'process-thread',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'Process vs Thread (Süreç vs İş Parçacığı)',
      en: 'Process vs Thread',
    },
    shortSummary: {
      tr: 'Birbirinden tamamen izole çalışan programlar (Process) ile aynı belleği paylaşan hafif işçiler (Thread).',
      en: 'Isolated running programs (Processes) vs lightweight execution workers sharing memory (Threads).',
    },
    tags: ['process', 'thread', 'süreç', 'iş parçacığı', 'multithreading', 'context switch'],
    intuition: {
      explanation: {
        tr: 'Bilgisayarında bazı görevlerin birbirinden tamamen yalıtılmış kalması gerekir—örneğin müzik çaların çökse bile kod editörüne zarar vermemelidir. Öte yandan tek bir programın içindeki görevlerin hızla işbirliği yapması şarttır; tarayıcın bir yandan videoyu oynatırken aynı anda arka planda dosya indirir. Her küçük alt iş için koca bir uygulama kopyası açsaydık bellek anında dolardı; tüm uygulamaları aynı belleğe koysaydık da biri çöktüğünde hepsi giderdi.\n\nİşletim sistemi bu ikilemi **Süreç (Process)** ve **İş Parçacığı (Thread)** kavramlarıyla çözer. **Process**, kendi kilitli bellek alanına sahip bağımsız çalışan programdır. **Thread** ise aynı sürecin içinde yaşayan, ortak belleği paylaşan ama kendi yürütme adımını bağımsız takip eden hafif işçilerdir.\n\nBu ayrım yazılım mimarisine net bir tercih sunar: güvenlik ve çökme izolasyonu istediğinde işleri ayrı Process’lere bölersin (tarayıcı sekmeleri gibi), aynı veri üzerinde kopyalama yapmadan hızla ortak çalışmak istediğinde ise Thread’leri kullanırsın.',
        en: 'On your computer, some workloads must stay strictly isolated—a crash in your music player should never corrupt your code editor. Yet tasks inside a single app must collaborate rapidly, such as downloading a file while keeping animations smooth. Giving every sub-task its own isolated memory copy wastes RAM, while putting all apps into one shared memory pool destroys safety.\n\nOperating systems solve this tension with **Processes** and **Threads**. A **Process** is an independent running program enclosed in its own private memory space. **Threads** are lighter workers inside that same process that share the workspace while tracking their own execution progress independently.\n\nThis distinction guides real system design: browsers isolate tabs into separate Processes so one bad webpage cannot crash or spy on another, while multi-threaded servers let workers share in-memory structures without copying bytes.',
      },
      analogy: {
        title: { tr: 'Ayrı Evler vs Aynı Evdeki Aşçılar', en: 'Separate Houses vs Cooks in One Kitchen' },
        story: {
          tr: 'İki ayrı ev (**Process**) birbirinden tamamen korunaklıdır; birinin mutfağı yanarsa diğerine sıçramaz ama yemek alışverişi zahmetlidir. Aynı mutfaktaki iki aşçı (**Thread**) malzemeleri anında paylaşır ama aynı bıçağa uzanırlarsa çarpışabilirler!',
          en: 'Two separate houses (**Processes**) are safely isolated—a kitchen fire in one won’t burn the other, though passing ingredients is slow. Two cooks in one kitchen (**Threads**) share tools instantly, unless they grab the same knife at once!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Kaynak Sahipliği ve Bellek Düzeni (Address Space, Heap & Stack):** Bir **Process**, işletim sisteminin kaynak sahiplenme birimidir: kendine ait izole **Sanal Adres Alanı (Virtual Address Space)**, açık dosya tanımlayıcı tablosu, güvenlik kimliği ve en az bir ana iş parçacığı içerir. Bir **Thread** ise CPU zamanlayıcısının yürüttüğü birimdir; aynı sürecin **Heap** alanını, global değişkenlerini ve makine kodunu paylaşırken yalnızca kendi özel **Stack** alanını ve CPU yazmaçlarını (Program Counter dahil) tutar.\n\n**Bağlam Değişimi, TLB Etkisi ve IPC:** Aynı Process içindeki iki Thread arasında **Bağlam Değişimi (Context Switch)** yalnızca yazmaçları ve yığın işaretçisini değiştirir. İki farklı Process arasında geçişte ise çekirdek sayfa tablosu kök yazmacını (x86’da `CR3`) da değiştirir; bu durum **TLB** önbelleğini geçersiz kılıp L1/L2 önbellek sıcaklığını bozduğu için binlerce döngü maliyet ekler. Process’ler arası veri aktarımı ise **IPC** (Pipe, Unix Socket veya `shm` paylaşılan bellek) gerektirir.\n\n**C10K Sınırı, Thread Havuzları ve Kullanıcı Alanı Görevleri:** Her işletim sistemi Thread’i ~1–8 MB sanal stack ve çekirdek takip yapısı ayırdığından 10.000+ eşzamanlı bağlantı için tek tek OS Thread’i açmak zamanlayıcıyı boğar. Ölçekli sistemler işleri çekirdek sayısına yakın **Thread Pool** işçilerine böler veya Event Loop ile Go **Goroutine** (~2 KB başlangıç stack’i) / Java **Virtual Thread** gibi hafif kullanıcı-alanı görevleri kullanır.',
        en: '**Resource Ownership & Memory Layout (Address Space, Heap & Stack):** A **Process** is the OS unit of resource ownership: it holds an isolated **Virtual Address Space**, file descriptor table, security context, and at least one thread. A **Thread** is the unit of CPU scheduling: it shares the parent’s **Heap**, globals, and code segment while keeping only a private **Stack** and CPU register set (including the instruction pointer).\n\n**Context Switch Overhead, TLB Flushes & IPC:** Switching between two Threads inside one Process swaps CPU registers and the stack pointer while preserving memory mappings. Switching between two Processes also swaps the root page-table register (`CR3` on x86), which can flush or stall the **TLB** and degrade cache locality. Cross-process data exchange requires explicit **IPC** (pipes, Unix sockets, or `shm` shared memory).\n\n**The C10K Limit, Thread Pools & User-Space Fibers:** Because each OS thread reserves ~1–8 MB of virtual stack space and kernel bookkeeping, spawning one thread per socket collapses past 10,000+ connections. Scalable servers multiplex tasks across a small **Thread Pool**, **Event Loop**, or lightweight user-space fibers like Go **Goroutines** (~2 KB initial stack) and Java Virtual Threads.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Güvenilmeyen eklentiler, tarayıcı sekmeleri veya ağır Python/CPU işleri (GIL aşımı) için Process; aynı bellek içi veri yapısını yüksek hızla paylaşan paralel işler için Thread/Thread Pool seç.',
          en: 'Choose Processes for crash/security isolation or bypassing interpreter locks (like Python GIL); choose Threads or Thread Pools when workers need fast shared-memory access.',
        },
        avoidWhen: {
          tr: 'Binlerce ağ bağlantısını (WebSocket, API proxy) beklemek için bağlantı başına bir OS Process veya OS Thread açma; bunun yerine Event Loop veya hafif kullanıcı-alanı görevleri (Goroutine/async) kullan.',
          en: 'Avoid spawning one OS Process or OS Thread per incoming network socket at high concurrency; use async Event Loops, Goroutines, or Virtual Threads instead.',
        },
      },
      tradeoffs: {
        tr: 'Multiprocessing tam izolasyon ve çökme güvenliği sağlar (Chrome sekmeleri); Multithreading yüksek bellek paylaşım hızı verir ama senkronizasyon (Mutex) gerektirir.',
        en: 'Processes give crash isolation (like Chrome tabs); Threads give zero-copy shared memory at the cost of synchronization complexity.',
      },
      pitfall: {
        tr: 'Her gelen web isteği için yeni bir OS Thread’i açmak (1 MB stack + context switch) 10.000 bağlantıda sunucuyu boğar; bu yüzden Thread Pool veya Go Goroutines / Async Event Loop kullanılır.',
        en: 'Spawning an OS thread per incoming network connection exhausts RAM & scheduler overhead; modern servers use Event Loops, Thread Pools, or lightweight fibers/goroutines.',
      },
    },
    examples: [
      {
        name: 'Google Chrome Tabs',
        category: 'Browser Architecture',
        usage: {
          tr: 'Bir sekme çöktüğünde veya kötü niyetli JS çalıştığında diğer sekmeleri korumak için sekme/site başına Process açar.',
          en: 'Isolates sites into separate OS Processes so one tab crash or exploit cannot touch another.',
        },
      },
      {
        name: 'Go Goroutines / Node.js Event Loop',
        category: 'Concurrency Runtimes',
        usage: {
          tr: 'Binlerce eşzamanlı işi birkaç OS Thread üzerine hafif kullanıcı-seviyesi görevler olarak paylaştırır.',
          en: 'Multiplexes tens of thousands of concurrent tasks onto a small pool of OS threads.',
        },
      },
    ],
    prerequisites: ['kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: 'Aynı belleği paylaşan Thread’ler kilit ve yarış riski taşır', en: 'Shared-memory threads introduce locks and deadlocks' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Process (Süreç)', en: 'Process' },
      rightTitle: { tr: 'Thread (İş Parçacığı)', en: 'Thread' },
      rows: [
        {
          aspect: { tr: 'Bellek', en: 'Memory' },
          left: { tr: 'Tamamen izole ayrı bellek alanı', en: 'Own isolated virtual address space' },
          right: { tr: 'Aynı Process içinde Heap’i paylaşır', en: 'Shares Heap/globals; private Stack' },
        },
        {
          aspect: { tr: 'İletişim', en: 'Communication' },
          left: { tr: 'IPC gerekir (Pipe, Socket, Shared Mem)', en: 'Needs IPC (Pipes, Sockets, Shared Mem)' },
          right: { tr: 'Doğrudan ortak değişkenlerle hızlı iletişim', en: 'Direct shared-memory communication' },
        },
        {
          aspect: { tr: 'Çökme Etkisi', en: 'Crash Blast Radius' },
          left: { tr: 'Biri çökerse diğer Process’ler yaşar', en: 'One crash does not kill other processes' },
          right: { tr: 'Bir Thread çökerse tüm Process ölür', en: 'Unhandled crash brings down entire process' },
        },
      ],
    },
  },
  {
    id: 'cpu-scheduling',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'CPU Zamanlama (Scheduling & Context Switch)',
      en: 'CPU Scheduling & Context Switching',
    },
    shortSummary: {
      tr: 'Sınırlı CPU çekirdeklerinin yüzlerce iş arasında milisaniyelik dilimlerle nasıl paylaştırıldığı.',
      en: 'How the OS slices milliseconds of CPU time fairly across hundreds of waiting tasks.',
    },
    tags: ['scheduling', 'round robin', 'cfs', 'preemptive', 'context switch', 'latency'],
    intuition: {
      explanation: {
        tr: 'Dizüstü bilgisayarında 8 çekirdek varken görev yöneticisini açtığında iki yüzden fazla programın aynı anda yaşadığını görürsün. Eğer ağır bir video dönüştürme programı bir çekirdeği işi bitene kadar kapatabilseydi, farenin imleci kıpırdamaz ve ses tamamen donardı.\n\nİşletim sistemi bu sorunu **Zaman Dilimleme (Time Slicing)** ve akıllı önceliklendirmeyle çözer. **Zamanlayıcı (Scheduler)**, çalışmaya hazır her göreve yalnızca birkaç milisaniye işlemci süresi verir, duraklatıp kaldığı yeri saklar ve hızla sıradakine geçer; bu değişim saniyede yüzlerce kez yaşandığı için her şey aynı anda akıyormuş gibi hissedilir.\n\nÜstelik zamanlayıcı sadece sırayla dağıtmaz; klavye vuruşu, ses çalma veya fare hareketi gibi gecikmeye duyarlı işleri arka plandaki uzun yedeklemelerin önüne alır. Böylece sistem hem ağır hesaplamaları sürdürür hem de kullanıcıya akıcı tepki verir.',
        en: 'Your laptop may have 8 CPU cores, yet Activity Monitor shows over two hundred tasks alive at once. If a heavy video encoder were allowed to hold a core until finished, your mouse cursor and audio would freeze solid.\n\nOperating systems solve this through **Time Slicing** and smart prioritization. The **CPU Scheduler** grants each runnable task a tiny slice of milliseconds, pauses it cleanly, saves its progress, and swaps in the next task hundreds of times per second—creating seamless multitasking.\n\nJust as importantly, schedulers separate urgent interactive bursts (mouse clicks, audio frames, network replies) from heavy background crunchers. Giving short interactive tasks immediate priority while sharing leftover CPU fairly keeps machines responsive even under heavy load.',
      },
      analogy: {
        title: { tr: 'Usta Satranççının Aynı Anda 10 Masa Oynaması', en: 'Simultaneous Chess Exhibition' },
        story: {
          tr: 'Tek bir satranç ustası 10 masayı dolaşır: her masada 1 hamle yapıp diğer masaya geçer. Oyuncular açısından usta sanki herkesle aynı anda oynuyormuş gibi hissedilir.',
          en: 'One chess master walks past 10 boards, making one fast move per table. Every player feels like they are in a continuous match.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Kesintili Zamanlama ve Durum Geçişleri (Preemptive Scheduling):** Modern çekirdekler **Kesintili Zamanlama** uygular: periyodik donanım saat kesmeleri (timer interrupts, ör. her 1–4 ms) CPU’yu çekirdeğe çekerek uzun süren iş parçacıklarını zorla duraklatır—böylece sonsuz `while(true)` döngüsü sistemi kilitleyemez. Çalışmaya hazır işler **Ready Queue**’da bekler, CPU’da `Running` olur ve bloklayan disk/ağ I/O çağrısı yaptıklarında `Blocked/Waiting` durumuna alınarak çekirdeğin boşta beklemesini önler.\n\n**Linux CFS, EEVDF ve Sanal Çalışma Süresi (`vruntime`):** Linux’un **CFS (Completely Fair Scheduler)** ve halefi **EEVDF** algoritması, her görevin ağırlıklı sanal çalışma süresini (`vruntime`) bir **Red-Black Tree** içinde tutar. Zamanlayıcı en az CPU almış görevi (ağacın en solundaki düğümü) `O(log n)` sürede seçerek uzun vadeli adaletle etkileşimli uyanma gecikmesini dengeler.\n\n**Zaman Dilimi Dengesi, Önbellek Soğuması ve Gerçek Zamanlı Politikalar:** Kısa zaman dilimleri (**Time Quantum**) etkileşimli tepkiyi hızlandırır ancak aşırı sık **Context Switch** nedeniyle L1/L2 CPU önbelleklerini soğutup toplam verimi düşürür. Üretim sunucuları iş yüklerini `nice` öncelikleri, `cgroups` ağırlıkları ve CPU/NUMA çekirdek sabitlemesi (pinning) ile ayarlarken, robotik ve ses işleme gibi kesin deadline gereken sistemler `SCHED_FIFO` **RTOS** politikalarına geçer.',
        en: '**Preemptive Scheduling & Thread State Lifecycle:** Modern kernels enforce **Preemptive Scheduling**: periodic hardware timer interrupts (every 1–4 ms) pull execution into the kernel so no runaway loop can monopolize a core. Runnable threads sit in the **Ready Queue**, transition to `Running` when dispatched, and move to `Waiting` upon blocking disk or socket I/O so another ready thread uses the core immediately.\n\n**Linux CFS, EEVDF & Virtual Runtime Trees:** Linux **CFS** and its successor **EEVDF** track each task’s weighted virtual runtime (`vruntime`) inside a **Red-Black Tree**. Picking the task furthest behind (the leftmost tree node) takes `O(log n)` time, cleanly balancing long-term CPU fairness with fast wake-up latency for interactive threads.\n\n**Time Quantum Tradeoffs, Cache Warmth & Real-Time Policies:** Shorter **Time Quanta** improve responsiveness, yet excessive **Context Switches** thrash L1/L2 CPU caches and cut batch throughput. Production hosts tune CPU shares via `nice`, `cgroups` weights, and core/NUMA affinity pinning, while deterministic robotics or audio pipelines select `SCHED_FIFO` **RTOS** policies.',
      },
      whenToUse: {
        useWhen: {
          tr: 'CPU çekişmesi yaşayan sunucularda arka plan batch işlerinin API gecikmesini bozmasını önlemek için `nice` öncelikleri, CPU pinning veya cgroups ağırlıkları tanımla.',
          en: 'Tune scheduling priorities (`nice`, cgroups CPU weights, or core pinning) when background batch jobs degrade latency-sensitive API or audio/video threads on shared hosts.',
        },
        avoidWhen: {
          tr: 'Çoğu standart uygulamada çekirdek zamanlayıcı politikasını `SCHED_FIFO` gibi gerçek-zamanlı (real-time) moda zorlama; küçük bir sonsuz döngü tüm SSH ve sistem süreçlerini kilitleyebilir.',
          en: 'Avoid forcing normal server apps onto `SCHED_FIFO` real-time scheduling unless strictly required—a runaway loop can starve kernel threads and lock out the entire machine.',
        },
      },
      tradeoffs: {
        tr: 'Çok küçük zaman dilimi (quantum) arayüzü çok akıcı yapar ama sık **Context Switch** yüzünden toplam CPU verimini düşürür; çok büyük dilim ise fare ve sesi takılmalı yapar.',
        en: 'Tiny time slices improve responsiveness but waste CPU in Context Switches; huge slices boost batch throughput at the expense of UI stutter.',
      },
      pitfall: {
        tr: 'Kullanıcı arayüzü (UI) veya Event Loop ana thread’inde 2 saniye süren ağır bir hesaplama yapmak, başka işlere şans vermediği için ekranın donmasına yol açar.',
        en: 'Running a blocking 2-second loop on a single-threaded UI/Event Loop freezes the entire app until it yields.',
      },
    },
    examples: [
      {
        name: 'Linux EEVDF / CFS',
        category: 'OS Scheduler',
        usage: {
          tr: 'Her görevin aldığı sanal CPU süresini takip ederek hem sunucu yükünü hem masaüstü akıcılığını dengeler.',
          en: 'Tracks virtual runtime per task to balance background throughput and interactive latency.',
        },
      },
      {
        name: 'Real-Time OS (FreeRTOS)',
        category: 'Embedded / Robotics',
        usage: {
          tr: 'Araç fren sistemi gibi hayati görevlerin milisaniyelik kesin süre sınırını (deadline) garanti eder.',
          en: 'Guarantees strict deterministic deadlines for avionics, medical, and automotive sensors.',
        },
      },
    ],
    prerequisites: ['process-thread'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'Zamanlayıcı sıradaki işi Red-Black Tree / Heap ile seçer', en: 'Schedulers pick the next task using RB-Trees or Heaps' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'ready', label: { tr: 'Ready Queue', en: 'Ready Queue' } },
        { id: 'cpu', label: { tr: 'CPU Çalıştırıyor', en: 'Running on CPU' } },
        { id: 'wait', label: { tr: 'I/O Bekliyor (Disk/Ağ)', en: 'Waiting (I/O Block)' } },
        { id: 'done', label: { tr: 'Tamamlandı', en: 'Terminated' } },
      ],
      edges: [
        { id: 's1', from: 'ready', to: 'cpu', label: { tr: 'Dispatch', en: 'Dispatch' } },
        { id: 's2', from: 'cpu', to: 'ready', label: { tr: 'Süre Doldu', en: 'Time Slice' } },
        { id: 's3', from: 'cpu', to: 'wait', label: { tr: 'Disk/Ağ İsteği', en: 'I/O Wait' } },
        { id: 's4', from: 'wait', to: 'ready', label: { tr: 'Veri Geldi', en: 'I/O Ready' } },
        { id: 's5', from: 'cpu', to: 'done' },
      ],
      steps: [
        {
          label: { tr: '1. Sıraya Gir', en: '1. Ready State' },
          description: { tr: 'Çalışmaya hazır süreçler Ready Queue’da bekler; zamanlayıcı birini seçer.', en: 'Runnable tasks wait in the Ready Queue until dispatched.' },
          activeNodeIds: ['ready', 'cpu'],
          activeEdgeIds: ['s1'],
        },
        {
          label: { tr: '2. Süre Biterse', en: '2. Preempt' },
          description: { tr: 'Zaman dilimi dolarsa iş durdurulur (Context Switch) ve tekrar sıraya konur.', en: 'When its quantum expires, the OS preempts it back to Ready.' },
          activeNodeIds: ['ready'],
          activeEdgeIds: ['s2'],
        },
        {
          label: { tr: '3. Akıllı Bekleme', en: '3. Block on I/O' },
          description: { tr: 'Disk veya ağ beklerken CPU boşa harcanmaz; iş Wait’e alınır, veri gelince Ready’ye döner.', en: 'Waiting for disk/network moves the task to Blocked so another task uses the CPU.' },
          activeNodeIds: ['wait', 'ready'],
          activeEdgeIds: ['s3', 's4'],
        },
      ],
    },
  },
  {
    id: 'concurrency-deadlock',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'Eşzamanlılık & Deadlock (Concurrency & Locks)',
      en: 'Concurrency, Locks & Deadlock',
    },
    shortSummary: {
      tr: 'Aynı veriye aynı anda dokunan işlerin birbirini bozmasını (Race Condition) ve birbirini kilitlemesini önleme.',
      en: 'Preventing simultaneous workers from corrupting shared state (Race Conditions) or freezing forever (Deadlock).',
    },
    tags: ['concurrency', 'deadlock', 'mutex', 'semaphore', 'race condition', 'kilitlenme', 'lock'],
    intuition: {
      explanation: {
        tr: 'Ortak bir banka hesabında 100 TL varken iki farklı ATM’den tam aynı milisaniyede 80 TL çekildiğini düşün. İki işlem de önce "hesapta 100 TL var" yanıtını okursa, ikisi de parayı onaylar ve bakiye bozulur. Birden fazla işin aynı veriye kontrolsüzce aynı anda dokunup sonucu bozmasına **Yarış Koşulu (Race Condition)** denir.\n\nBunu önlemek için ortak verinin kapısına bir kilit koyarız: içeri bir işçi girdiğinde diğerleri bekler. Ancak bu sefer ikinci bir tuzak doğar: A işçisi birinci kaynağı tutup ikinciyi beklerken, B işçisi ikinci kaynağı tutup birinciyi beklerse ikisi de kıpırdayamaz ve sistem sonsuza kadar donar (**Deadlock / Kilitlenme**).\n\nDoğru eşzamanlılık kuralları, çok çekirdekli işlemcilerin gücünden yararlanırken veri tutarlılığını korumanın anahtarıdır; aksi halde yalnızca yoğun yük altında haftada bir ortaya çıkan, yakalaması kâbus gibi hatalar yaşarsın.',
        en: 'Imagine a shared bank account holding $100 when two threads check the balance at the exact same microsecond and both withdraw $80. Because neither saw the other’s update yet, both succeed and corrupt the ledger—a classic **Race Condition**.\n\nTo prevent that, engineers guard shared state with locks so only one worker enters at a time. Yet locks create a second hazard: if Worker A holds Resource 1 waiting for Resource 2 while Worker B holds Resource 2 waiting for Resource 1, neither can ever advance or let go, freezing the program in a **Deadlock**.\n\nClean concurrency rules let software harness multi-core CPUs without sacrificing correctness—avoiding elusive bugs that only surface under heavy production load.',
      },
      analogy: {
        title: { tr: 'Dar Köprü ve Yemek Çubukları', en: 'Narrow Doorway Stand-off' },
        story: {
          tr: 'İki kibar insan dar bir kapıda aynı anda "Önce siz buyurun" deyip karşı taraf geçmeden adım atmazsa kimse geçemez! Çaresi kural koymaktır: kilitleri her zaman aynı sırayla (ör. önce 1, sonra 2) almak.',
          en: 'Two polite people at a narrow doorway both refuse to move until the other goes first—nobody ever passes! The cure is ordering rules: always acquire locks in the same global order.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Senkronizasyon Araçları (Mutex, Semaphore ve Atomik CAS):** Paylaşılan durumu korumada üç temel yapı öne çıkar: **Mutex** (tek bir sahibe özel erişim verir), **Semafor (Semaphore)** (aynı anda en fazla `N` işçiye izin veren sayaçtır) ve **Atomik İşlemler (Atomics)** (`Compare-And-Swap — CAS` gibi tek bölünemez CPU komutuyla kilitsiz güncelleme yapar).\n\n**Deadlock’un Dört Coffman Koşulu ve Kilit Sıralaması:** Bir **Deadlock** oluşabilmesi için **Coffman’ın 4 koşulunun** hepsi aynı anda sağlanmalıdır: *Mutual Exclusion*, *Hold and Wait*, *No Preemption* ve *Circular Wait*. En pratik savunma, tüm kilitleri her zaman tutarlı bir global ID sırasıyla (**Lock Ordering**, ör. daima Lock 1 sonra Lock 2) alarak *Circular Wait* koşulunu matematiksel olarak kırmaktır.\n\n**Kritik Bölge Çekişmesi, Amdahl Yasası ve Mesajlaşma Modelleri:** Uzun kritik bölgeler tüm çekirdekleri tek kuyrukta sıraya sokarak **Amdahl Yasası** gereği ölçeklenmeyi sınırlar. Yüksek eşzamanlıklı sistemler kilit süresini mikrosaniyede tutar, veriyi parçalara böler (**Lock Striping**), okuma ağırlıklı işlerde **RwLock** kullanır veya Go kanalları ve Aktör Modeli ile paylaşılan değiştirilebilir durum yerine mesaj iletimine geçer.',
        en: '**Synchronization Primitives (Mutex, Semaphore & Atomic CAS):** Shared state relies on three core primitives: **Mutexes** (exclusive single-owner access), **Semaphores** (counting permits bounding up to `N` concurrent holders), and lock-free **Atomics** like `Compare-And-Swap (CAS)` executing in one indivisible CPU instruction.\n\n**Coffman’s Four Deadlock Conditions & Global Lock Ordering:** A **Deadlock** occurs if and only if all four **Coffman conditions** hold simultaneously: *Mutual Exclusion*, *Hold and Wait*, *No Preemption*, and *Circular Wait*. Enforcing a canonical global **Lock Ordering** (always acquire lower-ID locks before higher-ID locks) breaks Circular Wait and eliminates circular deadlocks mathematically.\n\n**Lock Contention, Amdahl’s Law & Message-Passing Concurrency:** Long critical sections serialize multi-core CPUs behind one queue, hitting **Amdahl’s Law** scaling ceilings. High-throughput services shrink lock duration, partition locks (**Lock Striping**), apply `RwLock` for read-heavy workloads, or replace shared mutable state with message-passing channels and actor isolation.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Birden fazla thread aynı bellek içi yapıyı (önbellek, bağlantı havuzu, sayaç) güncelliyorsa doğru senkronizasyon aracı (Sayaç için Atomic, kısa kritik bölge için Mutex, kota için Semaphore) seç.',
          en: 'Use Atomics for simple counters, Mutexes with strict lock ordering for short multi-field mutations, and Semaphores to bound access to finite pools.',
        },
        avoidWhen: {
          tr: 'Ağ çağrısı veya ağır disk I/O işlemi sırasında bir Mutex’i kilitli tutma; ayrıca mümkün olan yerlerde karmaşık çoklu kilitler yerine mesaj kuyruğu (channel) veya aktör tasarımı tercih et.',
          en: 'Avoid holding a Mutex across slow network or disk I/O calls, and prefer message-passing channels or sharded state over intricate multi-lock hierarchies.',
        },
      },
      tradeoffs: {
        tr: 'Kaba taneli tek büyük kilit (Global Lock) yazması kolaydır ama tüm paralelliği öldürür. İnce taneli çoklu kilitler yüksek hız verir ama Deadlock riskini artırır.',
        en: 'Coarse global locks are simple yet kill parallelism; fine-grained locks scale better but risk deadlocks.',
      },
      pitfall: {
        tr: 'Kilidi aldıktan sonra fonksiyonun ortasında bir hata (`throw` / erken `return`) fırlayıp kilidi serbest bırakmayı unutmak tüm sistemi kilitler (RAII / `try...finally` şarttır).',
        en: 'Returning early or throwing an exception while holding a mutex leaves it locked forever unless released in `finally` / RAII guard.',
      },
    },
    examples: [
      {
        name: 'PostgreSQL Row Locks & Deadlock Detector',
        category: 'Database',
        usage: {
          tr: 'İki transaction ters sırada iki satırı güncellerse deadlock algılayıp birini otomatik geri alır (rollback).',
          en: 'Detects circular row-lock waits between concurrent transactions and aborts one cleanly.',
        },
      },
      {
        name: 'Rust `Send` / `Sync` & `Mutex<T>`',
        category: 'Language Safety',
        usage: {
          tr: 'Kilidi açmadan veriye erişmeyi derleme aşamasında yasaklayarak Data Race hatasını imkansız kılar.',
          en: 'Prevents data races at compile time by tying data access strictly to its Mutex guard.',
        },
      },
    ],
    prerequisites: ['process-thread'],
    crossLinks: [
      {
        targetId: 'acid-transactions',
        relation: { tr: 'Veritabanı izolasyonu kilitler ve MVCC ile sağlanır', en: 'Database isolation levels manage concurrent locks & MVCC' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'ta', label: { tr: 'Thread A (Lock 1 tutuyor)', en: 'Thread A (holds Lock 1)' } },
        { id: 'tb', label: { tr: 'Thread B (Lock 2 tutuyor)', en: 'Thread B (holds Lock 2)' } },
        { id: 'dead', label: { tr: 'DEADLOCK (Sonsuz Bekleme)', en: 'DEADLOCK (Frozen Forever)' } },
      ],
      edges: [
        { id: 'dl1', from: 'ta', to: 'tb', label: { tr: 'Lock 2 bekliyor', en: 'waits Lock 2' } },
        { id: 'dl2', from: 'tb', to: 'ta', label: { tr: 'Lock 1 bekliyor', en: 'waits Lock 1' } },
        { id: 'dl3', from: 'ta', to: 'dead' },
        { id: 'dl4', from: 'tb', to: 'dead' },
      ],
      steps: [
        {
          label: { tr: '1. İlk Kilitler Alındı', en: '1. First Locks Acquired' },
          description: { tr: 'A, Lock 1’i; B ise Lock 2’yi aynı anda kilitledi.', en: 'Thread A grabs Lock 1 while Thread B grabs Lock 2.' },
          activeNodeIds: ['ta', 'tb'],
        },
        {
          label: { tr: '2. Döngüsel Bekleme', en: '2. Circular Wait' },
          description: { tr: 'A, B’deki Lock 2’yi; B ise A’daki Lock 1’i ister. Kimse bırakmaz!', en: 'A wants Lock 2 and B wants Lock 1—neither can release what it holds.' },
          activeNodeIds: ['ta', 'tb'],
          activeEdgeIds: ['dl1', 'dl2'],
        },
        {
          label: { tr: '3. Çözüm: Sabit Sıra', en: '3. Cure: Fixed Order' },
          description: { tr: 'İkisi de her zaman önce Lock 1 sonra Lock 2 isteseydi döngü asla oluşmazdı!', en: 'Enforcing a global order (always Lock 1 before Lock 2) eliminates Deadlock.' },
          activeNodeIds: ['dead'],
          activeEdgeIds: ['dl3', 'dl4'],
        },
      ],
    },
  },
  {
    id: 'virtual-memory',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'Sanal Bellek & Sayfalama (Virtual Memory & Paging)',
      en: 'Virtual Memory & Paging',
    },
    shortSummary: {
      tr: 'Her programa kesintisiz özel bir RAM yanılsaması verip bellek çakışmalarını ve taşmayı önleyen MMU mekanizması.',
      en: 'Giving every process its own clean private address map via MMU page tables and disk swap.',
    },
    tags: ['virtual memory', 'sanal bellek', 'paging', 'mmu', 'tlb', 'page fault', 'swap'],
    intuition: {
      explanation: {
        tr: 'Aynı bilgisayarda iki farklı programı çalıştırdığında ikisi de kendi içinde aynı sayısal bellek adreslerini kullanabilir, ancak biri asla diğerinin verisini silemez. Üstelik 8 GB fiziksel belleğe sahip bir dizüstü bilgisayarda toplamda 12 GB bellek talep eden uygulamaları aynı anda açabilirsin.\n\nBu düzeni **Sanal Bellek (Virtual Memory)** sağlar. Uygulamalar fiziksel bellek yongalarını doğrudan görmez; bunun yerine işletim sistemi her programa kendine özel, kesintisiz bir sanal adres haritası verir ve arka planda yalnızca o an aktif kullanılan parçaları fiziksel RAM’e yerleştirip atıl kalanları geçici olarak diske aktarır.\n\nBu soyutlama yazılıma iki temel avantaj kazandırır: hatalı bir program başka bir uygulamanın belleğine sızamaz ve programlar fiziksel RAM’in o an nerede boş olduğunu düşünmeden belleği düzenli kullanabilir.',
        en: 'Two completely separate programs on your laptop can use identical pointer numbers inside their code without ever overwriting each other’s data. Even better, an 8 GB laptop can keep apps open whose combined memory requests exceed 12 GB.\n\nThis works because apps never see raw physical memory chips. **Virtual Memory** gives each program its own private, tidy address map while the operating system silently places actively needed chunks into scattered physical RAM slots—and parks idle pieces temporarily on SSD when space gets tight.\n\nVirtual memory delivers rock-solid safety and effortless allocation: one buggy program cannot scribble over another app’s variables, and developers never need to worry about fragmented physical RAM.',
      },
      analogy: {
        title: { tr: 'Otel Oda Numaraları ve Resepsiyon', en: 'Hotel Room Aliases at the Front Desk' },
        story: {
          tr: 'Her misafire "Senin odan #1 numara" diyebilirsin; ama resepsiyon defteri (Page Table) Ali’nin #1’inin aslında 304, Ayşe’nin #1’inin 512 olduğunu gizlice çevirir. Böylece kimse başkasının odasına giremez!',
          en: 'Every VIP guest can believe they have "Suite #1," while the front desk ledger (Page Table) quietly maps Alice’s #1 to Room 304 and Bob’s #1 to Room 512.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Sabit Boyutlu Sayfalama ve MMU Donanımı:** Sanal adres alanı sabit boyutlu **Sayfalara (Pages**, genellikle **4 KB**) bölünür ve her sürecin sahip olduğu **Sayfa Tablosu (Page Table)** aracılığıyla fiziksel RAM **Çerçevelerine (Frames)** eşlenir. CPU içindeki **Bellek Yönetim Birimi (MMU)** her okuma/yazma komutunda bu adres çevirisini donanım düzeyinde şeffaf biçimde yürütür.\n\n**TLB Önbelleği ve Sayfa Hataları (Page Fault & SIGSEGV):** 64-bit sistemlerde 4 seviyeli Page Table’ı RAM’de gezmek (~80 ns) yavaş olacağından CPU içinde son çevirileri tutan ultra hızlı **TLB (Translation Lookaside Buffer)** (~1 ns) yer alır. Sayfa RAM’de eşlenmemişse CPU **Page Fault** fırlatır: çekirdek geçerli erişimde sayfayı disk/Swap’tan yükler (**Major Fault**) ya da sıfırlı yeni çerçeve/önbellek bağlar (**Minor Fault**); yetkisiz adreslerde ise `SIGSEGV` (**Segmentation Fault**) ile süreci sonlandırır.\n\n**Copy-on-Write, mmap ve Thrashing Darboğazı:** Sanal bellek, Redis `BGSAVE` gibi anlık yedeklerde fiziksel sayfaları salt-okunur paylaşıp yalnızca değişen sayfaları çoğaltan **Copy-on-Write (`fork()`)** ve dosyaları doğrudan bellek adresi gibi okuyan **`mmap()`** tekniklerini mümkün kılar. Öte yandan aktif bellek kümesi fiziksel RAM’i aşıp sürekli Swap diskine gidip gelirse (**Thrashing**) performans binlerce kat çöker.',
        en: '**Fixed-Size Paging & MMU Address Translation:** Virtual memory slices address spaces into fixed **Pages** (typically **4 KB**) mapped to physical RAM **Frames** via a per-process **Page Table**. On every memory instruction, the CPU’s **Memory Management Unit (MMU)** translates virtual pointers to physical addresses transparently in silicon.\n\n**TLB Caching, Hardware Walks & Page Faults:** Walking a 4-level page table in RAM (~80 ns) on every access would stall programs, so CPUs cache recent translations inside the on-chip **TLB** (~1 ns). If a page lacks a RAM frame, the CPU raises a **Page Fault**: the kernel maps zeroed RAM or page cache instantly (**Minor Fault**), blocks to load 4 KB from SSD/Swap (**Major Fault**), or kills illegal accesses with `SIGSEGV`.\n\n**Copy-on-Write Forking, Zero-Copy mmap & Swap Thrashing:** Virtual mappings unlock **Copy-on-Write `fork()`** (letting Redis `BGSAVE` snapshot gigabytes without copying RAM upfront) and zero-copy **`mmap()`** file reads. Conversely, when active working sets overflow physical RAM into Swap, continuous disk paging (**Thrashing**) creates severe multi-second latency cliffs.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük veri yapıları için bellek kullanımını izlerken RSS (gerçek fiziksel RAM) ile Virtual Size ayrımını takip et, ayrıca büyük dosyaları az kopyayla okumak için `mmap` ve `Copy-on-Write` avantajlarından yararlan.',
          en: 'Track RSS vs Virtual Size when profiling memory, and leverage OS virtual-memory features like `mmap()` and `Copy-on-Write` for large read-heavy datasets or fast snapshots.',
        },
        avoidWhen: {
          tr: 'Düşük gecikmeli veritabanlarında (Redis, PostgreSQL, Elasticsearch) performans kaybını gizlemek için yoğun disk Swap’ına güvenme; bellek sınırını fiziksel RAM içinde planla.',
          en: 'Avoid relying on disk Swap to absorb memory spikes in latency-critical databases or caches—thrashing destroys p99 response times.',
        },
      },
      tradeoffs: {
        tr: 'Swap (disk alanı) acil durumda OOM çökmesini önler ama RAM’den binlerce kat yavaş olduğu için sürekli diske gidip gelmek (**Thrashing**) sistemi felç eder.',
        en: 'Swap prevents instant OOM crashes during spikes, but heavy swapping (**Thrashing**) slows systems by 1000x.',
      },
      pitfall: {
        tr: 'Bir veritabanı sunucusunda (ör. Redis veya PostgreSQL) belleğin Swap’a taşmasına izin vermek, tahmin edilemeyen saniyelik donmalara neden olur.',
        en: 'Letting latency-sensitive databases or Redis swap to disk creates multi-second latency cliffs.',
      },
    },
    examples: [
      {
        name: 'Copy-on-Write (`fork()`)',
        category: 'OS Optimization',
        usage: {
          tr: 'Redis snapshot alırken tüm RAM’i kopyalamaz; sayfaları ortak işaretler ve sadece değişen sayfaları kopyalar.',
          en: 'Redis `BGSAVE` forks in milliseconds by sharing physical pages read-only until modified.',
        },
      },
      {
        name: 'Memory-Mapped Files (`mmap`)',
        category: 'Database Engines',
        usage: {
          tr: 'SQLite ve LMDB dosyaları doğrudan sanal bellek adresi gibi okuyarak ekstra kopyalamayı atlar.',
          en: 'Maps database files straight into process virtual address space for zero-copy reads.',
        },
      },
    ],
    prerequisites: ['memory-hierarchy', 'kernel-syscalls'],
    crossLinks: [
      {
        targetId: 'memory-management',
        relation: { tr: 'Programların gördüğü Stack/Heap adresleri sanal adreslerdir', en: 'App Stack & Heap pointers live in virtual address space' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'va', label: { tr: 'Sanal Adres (App)', en: 'Virtual Addr (App)' } },
        { id: 'tlb', label: { tr: 'TLB Cache / Page Table', en: 'TLB / Page Table' } },
        { id: 'ram', label: { tr: 'Fiziksel RAM', en: 'Physical RAM' } },
        { id: 'swap', label: { tr: 'Disk Swap (Page Fault)', en: 'Disk Swap (Page Fault)' } },
      ],
      edges: [
        { id: 'v1', from: 'va', to: 'tlb' },
        { id: 'v2', from: 'tlb', to: 'ram', label: { tr: 'Hit', en: 'Mapped' } },
        { id: 'v3', from: 'tlb', to: 'swap', label: { tr: 'RAM’de Yok', en: 'Not in RAM' } },
      ],
      steps: [
        {
          label: { tr: '1. Sanal Adres İsteği', en: '1. Virtual Access' },
          description: { tr: 'Program kendi sanal adres alanındaki bir adresi okumak ister.', en: 'The app accesses a pointer inside its own virtual space.' },
          activeNodeIds: ['va'],
        },
        {
          label: { tr: '2. MMU Çevirisi', en: '2. MMU Translation' },
          description: { tr: 'CPU MMU, hızlı TLB önbelleğinden veya Page Table’dan fiziksel RAM çerçevesini bulur.', en: 'CPU MMU checks the fast TLB cache or Page Table for the physical frame.' },
          activeNodeIds: ['tlb', 'ram'],
          activeEdgeIds: ['v1', 'v2'],
        },
        {
          label: { tr: '3. Page Fault Durumu', en: '3. Page Fault' },
          description: { tr: 'Sayfa henüz RAM’de değilse OS araya girer ve diskten (SSD/Swap) yükler.', en: 'If missing from RAM, OS catches the Page Fault and loads the 4 KB page from disk.' },
          activeNodeIds: ['swap'],
          activeEdgeIds: ['v3'],
        },
      ],
    },
  },
  {
    id: 'containers',
    parentId: 'os',
    pillarId: 'os',
    depth: 2,
    title: {
      tr: 'Konteynerler & Sanallaştırma (Docker vs VM)',
      en: 'Containers & Virtualization (Docker vs VM)',
    },
    shortSummary: {
      tr: '"Benim bilgisayarımda çalışıyordu" sorununu bitiren izole çalıştırma kutuları.',
      en: 'Packaging apps with their dependencies in OS-isolated boxes so they run identically everywhere.',
    },
    tags: ['docker', 'container', 'vm', 'kubernetes', 'namespaces', 'cgroups', 'devops'],
    intuition: {
      explanation: {
        tr: 'Yazılımcıların en meşhur sorunu "Benim bilgisayarımda çalışıyordu ama sunucuda patladı" durumudur; çünkü uygulamalar yalnızca kendi kodundan değil, kurulu dil sürümünden, sistem kütüphanelerinden ve ortam ayarlarından da etkilenir. Eskiden bu farkı kapatmak için her uygulama için sıfırdan ayrı bir işletim sistemi kuran **Sanal Makineler (VM)** kullanılırdı—ancak bu yöntem gigabaytlarca bellek tüketiyor ve açılması dakikalar sürüyordu.\n\n**Konteynerler (Docker)** her uygulama için ikinci bir işletim sistemi kurmak yerine mevcut ana makine çekirdeğini paylaşır. Uygulamayı tüm bağımlılıklarıyla hafif bir pakete koyar ve ona kendi izole dosya görünümünü, sanal ağını ve kaynak sınırlarını verir.\n\nBöylece geliştiricinin dizüstü bilgisayarında çalışan kutu, test sunucularında ve bulut kümelerinde milisaniyeler içinde birebir aynı biçimde ayağa kalkar; modern dağıtım hatlarının hızını mümkün kılan taşınabilirlik budur.',
        en: '"It worked on my machine!" happens because apps depend on exact library versions, runtime binaries, and environment settings. Historically, **Virtual Machines (VMs)** solved this by booting an entire guest operating system per app—burning gigabytes of RAM and taking tens of seconds to start.\n\n**Containers (Docker)** skip booting a second OS. They share the host kernel while bundling each app and all its dependencies inside a lightweight, isolated package with its own filesystem view, virtual network, and resource limits.\n\nBecause everything above the kernel travels inside one reproducible package, software boots in milliseconds and behaves identically across developer laptops, CI pipelines, and production cloud clusters.',
      },
      analogy: {
        title: { tr: 'Müstakil Evler vs Apartman Daireleri', en: 'Detached Houses vs Apartments' },
        story: {
          tr: 'Sanal Makine (VM) her kiracı için sıfırdan temel, su ve elektrik şebekesi kurulan müstakil ev gibidir. Konteyner (Docker) ise aynı binanın temelini ve tesisatını (OS Kernel) paylaşan ama kapıları kilitli bağımsız apartman daireleridir.',
          en: 'VMs are detached houses—each needs its own foundation, plumbing, and heating (guest OS). Containers are apartments sharing one building infrastructure (host kernel) behind locked private doors.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Linux Namespaces ve cgroups İzolasyon Sınırları:** Konteynerler donanım öykünmesi yapmaz; Linux çekirdeğindeki iki mekanizmayı birleştirir. **Namespaces** bir sürecin *neyi görebileceğini* sınırlar (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`), **cgroups (Control Groups)** ise *ne kadar kaynak tüketebileceğini* (sert RAM tavanı ve CPU kotası) zorlar.\n\n**OverlayFS Katmanları, Copy-on-Write ve Hypervisor Farkı:** Konteyner imajları **OverlayFS** gibi birleşik dosya sistemleriyle salt-okunur taban katmanlarını paylaşır; başlangıçta çalışma zamanı bu katmanların üzerine ince yazılabilir bir Copy-on-Write katmanı ekler, `pivot_root` ile kök dizini değiştirir ve ayrı misafir çekirdeği önyükleyen **Hypervisor (KVM)** sanal makinelerinin aksine doğrudan host çekirdeğinde PID 1 olarak başlar.\n\n**Bulut Yoğunluğu, Saldırı Yüzeyi ve Firecracker MicroVM Hibritleri:** Konteynerler milisaniyede açılıp yüksek sunucu yoğunluğu sağlar; ancak tek host çekirdeğini paylaşmak donanım sanallaştırmasından daha geniş bir saldırı yüzeyi bırakır. Güvenilmeyen çoklu kiracı (multi-tenant) kod çalıştıran serverless platformlar (AWS Lambda) bu yüzden KVM izolasyonunu hızlı açılışla birleştiren **Firecracker microVM** mimarisini kullanır.',
        en: '**Linux Namespaces & cgroups Resource Boundaries:** Containers are not hardware emulation; they combine two Linux kernel primitives. **Namespaces** isolate what a process can *see* (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`), while **cgroups** enforce what it can *consume* (hard RAM ceilings and CPU quotas).\n\n**OverlayFS Union Layers vs Hardware Hypervisors (KVM):** Container images stack shared read-only layers via union filesystems like **OverlayFS**. At launch, the runtime mounts a thin writable Copy-on-Write layer on top, runs `pivot_root` into the image root, joins a virtual network namespace, and starts PID 1 on the host kernel—skipping the guest kernel boot required by **KVM/Xen** hypervisor VMs.\n\n**Cluster Density, Shared-Kernel Risk & Firecracker MicroVMs:** Containers deliver millisecond startup and dense microservice packing, yet sharing one host kernel widens the attack surface compared to hardware virtualization. Multi-tenant serverless platforms like AWS Lambda bridge this gap with **Firecracker microVMs**, pairing KVM isolation with sub-second boot times.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Mikroservis dağıtımlarında, geliştirme-prodüksiyon ortam eşitliğinde, CI/CD testlerinde ve Kubernetes ile otomatik ölçeklenen durumsuz (stateless) servislerde konteyner kullan.',
          en: 'Use containers for reproducible dev-to-prod environments, CI/CD pipelines, microservices, and autoscaling stateless cloud workloads.',
        },
        avoidWhen: {
          tr: 'Aynı sunucuda farklı işletim sistemleri (ör. Linux host üzerinde Windows) çalıştırman gerektiğinde veya güvenilmeyen üçüncü parti kodlar için sıkı donanım izolasyonu şartsa tam VM veya microVM tercih et.',
          en: 'Avoid relying solely on standard containers when running mixed OS kernels or untrusted multi-tenant code—use full VMs or microVMs for hardware-level isolation.',
        },
      },
      tradeoffs: {
        tr: 'Konteynerler milisaniyede başlar ve yüksek yoğunluk sağlar ama aynı çekirdeği paylaştığı için güvenilmeyen çoklu kiracı (multi-tenant) kodlarda VM (Firecracker microVM) kadar güçlü donanım izolasyonu sunmaz.',
        en: 'Containers boot in milliseconds with tiny overhead, but sharing the host kernel offers weaker isolation than hypervisor VMs (e.g. AWS Firecracker) for untrusted code.',
      },
      pitfall: {
        tr: 'Konteyner içinde veritabanı çalıştırıp kalıcı disk (Volume) bağlamamak, konteyner yeniden başlatıldığı an tüm verinin silinmesine yol açar.',
        en: 'Running stateful databases inside containers without persistent Volumes wipes all data whenever the container restarts.',
      },
    },
    examples: [
      {
        name: 'Docker & Kubernetes',
        category: 'Cloud Native',
        usage: {
          tr: 'Uygulamaları tek bir imajda paketler ve yüzlerce sunucuya otomatik dağıtıp ölçekler.',
          en: 'Packages immutable app images and orchestrates scaling/failover across server clusters.',
        },
        alternatives: [
          {
            name: 'Podman',
            note: {
              tr: 'Docker ile aynı imajları çalıştıran, root yetkisi ve arka plan servisi istemeyen açık kaynak konteyner motoru.',
              en: 'Daemonless, rootless OCI container engine compatible with Dockerfiles and Compose.',
            },
          },
          {
            name: 'containerd / CRI-O',
            note: {
              tr: 'Kubernetes’in arka planda Docker olmadan konteynerleri doğrudan başlattığı hafif çekirdek çalışma zamanları.',
              en: 'Lean industry-standard container runtimes used underneath Kubernetes nodes.',
            },
          },
          {
            name: 'HashiCorp Nomad / Docker Swarm',
            note: {
              tr: 'Kubernetes’in karmaşıklığını istemeyen ekipler için daha sade konteyner dağıtım alternatifleri.',
              en: 'Simpler cluster schedulers for teams avoiding full Kubernetes operational overhead.',
            },
          },
        ],
      },
      {
        name: 'AWS Lambda (Firecracker microVMs)',
        category: 'Serverless',
        usage: {
          tr: 'Konteyner hızını donanım tabanlı KVM izolasyonuyla birleştiren ultra hafif microVM kullanır.',
          en: 'Combines container startup speed with KVM hardware virtualization for multi-tenant serverless.',
        },
      },
    ],
    prerequisites: ['kernel-syscalls', 'process-thread'],
    crossLinks: [
      {
        targetId: 'assembly-isa',
        relation: { tr: 'Konteyner imajları çalıştığı makinenin ISA mimarisine (x86/ARM) uyumlu olmalıdır', en: 'Container binaries must match host CPU ISA (x86/ARM)' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Sanal Makine (VM)', en: 'Virtual Machine (VM)' },
      rightTitle: { tr: 'Konteyner (Docker)', en: 'Container (Docker)' },
      rows: [
        {
          aspect: { tr: 'İzolasyon Katmanı', en: 'Isolation Boundary' },
          left: { tr: 'Hypervisor + Her VM için ayrı OS Kernel', en: 'Hypervisor + full guest OS Kernel each' },
          right: { tr: 'Ortak Host Kernel + Namespaces/cgroups', en: 'Shared Host Kernel + Namespaces/cgroups' },
        },
        {
          aspect: { tr: 'Açılış Süresi & Boyut', en: 'Boot Time & Size' },
          left: { tr: '10-60 saniye / GB boyutunda imajlar', en: '10–60 seconds / GB-scale images' },
          right: { tr: 'Milisaniyeler / MB boyutunda katmanlar', en: 'Milliseconds / MB-scale layered images' },
        },
        {
          aspect: { tr: 'En İyi Kullanım', en: 'Best Fit' },
          left: { tr: 'Farklı OS çalıştırma, sıkı güvenlik izolasyonu', en: 'Mixed OSes, untrusted multi-tenant isolation' },
          right: { tr: 'Mikroservisler, CI/CD, aynı ortam garantisi', en: 'Microservices, CI/CD, reproducible deployments' },
        },
      ],
    },
  },
];

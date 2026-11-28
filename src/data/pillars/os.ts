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
        tr: 'Bilgisayarını açtığında aynı anda Spotify’da müzik çalıyor, tarayıcıda 20 sekme açık bekliyor, arka planda bir dosya iniyor ve kod editörün derleme yapıyor. Oysa masanın üzerindeki makinede tek bir fiziksel bellek havuzu, tek bir SSD ve sınırlı sayıda işlemci çekirdeği var. Bu programlar doğrudan donanıma saldırsa biri diğerinin belleğini ezer, ses kartını ele geçirir ve sistem saniyeler içinde kilitlenirdi.\n\n**İşletim Sistemi (Operating System — OS)**, donanım ile uygulamalar arasına yerleşen görünmez orkestra şefidir. Her programa "tüm bellek ve işlemci sadece seninmiş gibi" temiz, özel bir çalışma alanı sunar; arka planda ise tüm kaynakları milisaniyelik dilimlerle ve katı güvenlik sınırlarıyla paylaştırır.\n\nGerçek yazılımda bu katman olmadan modern uygulama geliştirmek imkânsız olurdu. Geliştiriciler her programda SSD sürücüsü, ağ kartı sinyali veya RAM adres çakışması yazmak yerine; "dosya aç", "ağa veri gönder" veya "yeni iş parçacığı başlat" gibi güvenli ortak kapılara güvenerek hızlıca ürün çıkarabilir.',
        en: 'Right now your laptop might be playing Spotify, keeping 20 browser tabs alive, downloading a file, and compiling code—all at once on a single physical machine. Without a referee, those programs would overwrite each other’s memory, fight over the sound card, and freeze the computer within seconds.\n\nThe **Operating System (OS)** is the invisible conductor sitting between raw hardware and your apps. It creates the comforting illusion that every program owns a clean private computer, while quietly slicing CPU time, isolating memory, and routing disk or network requests behind strict safety walls.\n\nIn real software engineering, this layer is what makes portable, reliable apps possible. Instead of writing custom SSD drivers or worrying about another app corrupting your variables, you rely on standard OS abstractions so dozens of services can share one machine or cloud server without chaos.',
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
        tr: '**Temel Mekanizma:** İşletim sisteminin kalbi olan **Çekirdek (Kernel)**, ham fiziksel donanımı dört temel soyutlamaya dönüştürür: CPU zamanı için **Süreç (Process)** ve **İş Parçacığı (Thread)**, fiziksel RAM için **Sanal Bellek (Virtual Memory)**, disk blokları için **Sanal Dosya Sistemi (VFS)** ve ağ kartı için **Soketler (Sockets)**. Uygulamalar donanıma doğrudan erişemez; yalnızca çekirdeğin sunduğu kontrollü arayüzleri kullanır.\n\n**Perde Arkasında Adım Adım:** Bir uygulama çalışırken CPU düşük yetkili **Kullanıcı Alanı (User Space)** modundadır. Uygulama dosya okumak veya ağ paketi göndermek istediğinde bir **Sistem Çağrısı (System Call)** tetikler; CPU yetki seviyesini **Çekirdek Alanı (Kernel Space)** moduna yükseltir, izinleri ve bellek sınırlarını doğrular, sürücü üzerinden donanımla konuşur ve sonucu güvenli biçimde geri verir. Donanım olayları ise **Kesme (Interrupt)** sinyalleriyle çekirdeği anında uyarır.\n\n**Ölçek & Pratik Etki:** Modern bulut altyapısı ve **Konteyner (Container)** teknolojileri (Docker, Kubernetes) tamamen işletim sistemi ilkeleri üzerine kuruludur. Tek bir Linux sunucusunda yüzlerce mikroservis, çekirdeğin **Zamanlayıcı (Scheduler)** ve **Bellek Yönetim Birimi (MMU)** mekanizmaları sayesinde birbirini etkilemeden paralel olarak çalışır; her `read()` veya kilit seçimi doğrudan gecikme (latency) ve ölçeklenme maliyetini belirler.',
        en: '**Core Mechanism:** The **Kernel** turns raw physical chips into four clean abstractions: **Processes & Threads** for CPU time, **Virtual Memory** for RAM, the **Virtual File System (VFS)** for disk blocks, and **Sockets** for network I/O. Applications never touch hardware registers directly; they interact solely through these guarded abstractions.\n\n**Under the Hood Step-by-Step:** While your code runs, the CPU stays in restricted **User Space**. Whenever the app needs disk or network I/O, it invokes a **System Call (syscall)** that traps the CPU into privileged **Kernel Space**, checks permissions and pointer bounds, talks to device drivers via Direct Memory Access (DMA), and copies results back safely. Hardware events wake the kernel asynchronously through **Interrupts**.\n\n**Scale & Practical Impact:** Cloud servers and **Containers** rely directly on these OS primitives. On a single Linux host, hundreds of isolated workloads share CPU cores via the kernel **Scheduler** and stay memory-isolated through the **Memory Management Unit (MMU)**, where subtle choices around syscalls, locking, and page faults govern tail latency at scale.',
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
        tr: 'İnternetten indirdiğin sıradan bir programın, açık olan tarayıcındaki şifreleri okumasını ya da tek bir hatayla tüm SSD diskini silmesini istemezsin. Eğer her program donanıma doğrudan komut verebilseydi, tek bir hatalı satır tüm bilgisayarı çökertirdi.\n\nBu yüzden işlemciler iki ayrı yetki bölgesiyle çalışır: normal uygulamaların yaşadığı kısıtlı **Kullanıcı Alanı (User Space)** ve donanıma tam erişimli **Çekirdek Alanı (Kernel Space)**. Bir uygulama dosya açmak, ağdan veri almak veya yeni bellek istemek zorunda kaldığında doğrudan diske gidemez; çekirdeğin güvenlik kapısını çalarak **Sistem Çağrısı (System Call)** yapar.\n\nBu ayrım günlük yazılımda hem güvenliği hem kararlılığı mümkün kılar. Bir uygulama çökse bile çekirdek diğer uygulamaları ve donanımı sağlam tutar; ayrıca disk veya ağ kartı değiştiğinde uygulama kodunu hiç değiştirmeden aynı sistem çağrılarıyla çalışmaya devam edersin.',
        en: 'You never want a random downloaded game reading your browser passwords or wiping your SSD directly. If every program could talk straight to hardware chips, a single bug or malicious script would take down the entire machine.\n\nTo prevent that, CPUs enforce two privilege zones: restricted **User Space** where normal apps live, and privileged **Kernel Space** where the OS rules. Whenever an app needs to read a file, open a network socket, or allocate memory, it knocks on a guarded door called a **System Call** and asks the kernel to perform the action.\n\nThis boundary is what keeps modern software stable and portable. When one app crashes, the kernel keeps the rest of the system safe—and your code works identically across different SSDs or network cards because the syscall interface stays constant.',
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
        tr: '**Temel Mekanizma:** Modern işlemciler donanım düzeyinde yetki halkaları sunar (x86 mimarisinde **Ring 3** kullanıcı modu ve **Ring 0** çekirdek modu; ARM’da **EL0** ve **EL1**). Ring 3’teki bir kod doğrudan I/O portlarına veya sayfa tablolarına dokunursa CPU anında donanım istisnası (Exception) fırlatır.\n\n**Perde Arkasında Adım Adım:** Kod `read(fd, buf, 4096)` çağırdığında standart C kütüphanesi (libc) sistem çağrısı numarasını CPU yazmacına (register) yazar ve özel `syscall` komutunu yürütür. CPU mevcut kullanıcı yazmaçlarını çekirdek yığınına (kernel stack) kaydedip Ring 0’a geçer; çekirdek dosya tanımlayıcısını (`fd`) ve `buf` adresinin gerçekten o sürece ait olduğunu doğrular, sürücü + **DMA (Direct Memory Access)** ile veriyi diskten çeker ve sonucu kullanıcı alanına geri döndürür.\n\n**Ölçek & Pratik Etki:** Her `User -> Kernel -> User` geçişi yüzlerce CPU döngüsü (yaklaşık 100–1000 nanosaniye) ve **TLB / CPU önbelleği (Cache)** ısınma maliyeti taşır. Saniyede milyonlarca küçük okuma yapan yüksek performanslı sunucular bu maliyeti azaltmak için tamponlu okuma (`Buffered I/O`) veya kullanıcı-çekirdek arası paylaşılan halka tampon kullanan **`io_uring`** gibi toplu (batch) arayüzlere geçer.',
        en: '**Core Mechanism:** CPUs enforce privilege rings in silicon (**Ring 3** for user apps vs **Ring 0** for the kernel on x86; **EL0/EL1** on ARM). Any User Space instruction attempting to touch raw device registers or page tables triggers an immediate CPU trap.\n\n**Under the Hood Step-by-Step:** Calling `read(fd, buf, 4096)` places the syscall ID and arguments into CPU registers and executes a `syscall` trap instruction. The CPU saves user state, switches to Ring 0, validates file descriptor permissions and buffer pointer ownership, dispatches the block driver (often using **DMA** so the SSD writes straight to RAM without busy-copying bytes), and restores User Space upon completion.\n\n**Scale & Practical Impact:** Every privilege transition costs roughly 100–1,000 nanoseconds plus CPU cache and **TLB (Translation Lookaside Buffer)** pollution, especially after Spectre/Meltdown mitigations. High-throughput systems cut syscall frequency via buffered I/O, `sendfile()` zero-copy transfers, or **`io_uring`**, which batches thousands of I/O requests through shared ring buffers.',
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
        tr: 'Bir uygulamayı açtığında bazen tek başına durur (Spotify ile tarayıcı birbirinden habersizdir), bazen de tek bir uygulamanın içinde aynı anda birden çok iş yürür (tarayıcı bir yandan videoyu oynatırken diğer yandan dosyayı indirir). Eğer her küçük alt görev için koca bir uygulama kopyası açsaydık RAM hemen dolardı; tam tersine tüm uygulamaları aynı belleğe koysaydık biri çöktüğünde hepsi giderdi.\n\nİşletim sistemi bu iki ihtiyacı **Süreç (Process)** ve **İş Parçacığı (Thread)** kavramlarıyla ayırır. **Process**, kendi kilitli bellek alanına sahip bağımsız bir programdır; biri çökerse diğerine zarar veremez. **Thread** ise aynı sürecin içinde yaşayan ve aynı belleği paylaşan hafif işçilerdir.\n\nBu ayrım yazılım mimarisinde kritik bir güç sağlar: tarayıcı sekmelerini ayrı süreçlere koyarak güvenlik ve çökme izolasyonu kazanırsın, bir sunucunun içindeki işleri ise iş parçacıklarına bölerek aynı veriye kopyalamadan milisaniyeler içinde ulaşırsın.',
        en: 'On your computer, some tasks must stay strictly isolated (a crash in Spotify should never kill your code editor), while tasks inside one app must collaborate rapidly (downloading a file while keeping animations smooth). Giving every tiny task a full isolated memory copy wastes RAM, yet putting every app in one shared space is unsafe.\n\nThe OS solves this with **Processes** and **Threads**. A **Process** is an independent program with its own private memory space and resources. **Threads** are lighter execution workers inside a single process that share the same memory while each keeping its own call stack and current execution position.\n\nChoosing between them shapes real-world software: browsers isolate tabs into separate Processes so one bad webpage cannot steal data from another, while high-speed servers use Threads or lightweight tasks to process work concurrently without expensive memory copying.',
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
        tr: '**Temel Mekanizma:** Bir **Process**, işletim sisteminin kaynak sahiplenme birimidir: kendine ait bir **Sanal Adres Alanı (Virtual Address Space)**, açık dosya tanımlayıcı tablosu, güvenlik izinleri ve en az bir ana iş parçacığı içerir. Bir **Thread** ise CPU üzerinde zamanlanan yürütme birimidir; aynı sürecin **Heap** belleğini, global değişkenlerini ve makine kodunu paylaşırken yalnızca kendi **Stack** alanına ve CPU yazmaç durumuna (Program Counter dahil) sahiptir.\n\n**Perde Arkasında Adım Adım:** İki farklı Process arasında **Bağlam Değişimi (Context Switch)** yapıldığında çekirdek yalnızca CPU yazmaçlarını değiştirmekle kalmaz, bellek sayfa tablosu (Page Table) işaretçisini de değiştirir (x86’da `CR3`). Bu işlem CPU adres çeviri önbelleğini (**TLB**) geçersiz kılabildiği için binlerce döngü maliyet yaratır. Aynı Process içindeki iki Thread arasında geçişte ise bellek haritası aynı kaldığından sadece yazmaçlar ve yığın işaretçisi değişir.\n\n**Ölçek & Pratik Etki:** Her işletim sistemi Thread’i varsayılan olarak ~1–8 MB sanal yığın (stack) alanı ve çekirdek takip yapısı gerektirir; bu yüzden 10.000 bağlantı için 10.000 OS Thread’i açmak (C10K sorunu) zamanlayıcıyı boğar. Ölçekli sistemler ya **Thread Pool** (CPU çekirdeği kadar işçi), ya kullanıcı alanında birkaç KB yığınla çalışan **Goroutine / Virtual Thread** (Go, Java 21), ya da çoklu süreçler arası **IPC (Inter-Process Communication — Pipe, Unix Socket, Shared Memory)** kullanır.',
        en: '**Core Mechanism:** A **Process** is the OS unit of resource ownership: it owns an isolated **Virtual Address Space**, file descriptor table, environment, and at least one thread. A **Thread** is the unit of CPU scheduling: it shares the parent process’s **Heap**, global data, and code segment, keeping only a private **Stack** and CPU register set (including the instruction pointer).\n\n**Under the Hood Step-by-Step:** A **Context Switch** between two Threads saves and restores CPU registers and swaps the stack pointer, leaving memory mappings intact. Switching between two Processes also swaps the root page-table register (`CR3` on x86), which can flush or stall the **TLB (Translation Lookaside Buffer)** cache and warm-cache locality. Process-to-process communication requires explicit **IPC** (pipes, sockets, or `shm` shared memory).\n\n**Scale & Practical Impact:** An OS thread reserves ~1–8 MB of stack space and kernel bookkeeping, so spawning one OS thread per connection collapses around 10,000+ concurrent clients. Scalable backends multiplex thousands of tasks onto a small pool of OS threads using **Thread Pools**, **Event Loops**, or user-space fibers/goroutines (~2 KB initial stack in Go).',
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
        tr: 'Dizüstü bilgisayarında 8 çekirdek varken görev yöneticisini açtığında 200’den fazla işlemin aynı anda yaşadığını görürsün. Peki 8 işçi nasıl aynı anda 200 farklı işi yapabiliyor? Eğer bir video dönüştürme programı bir çekirdeği sonuna kadar kapatsaydı, iş bitene kadar farenin imleci bile hareket etmezdi.\n\nİşletim sistemi bu sorunu **Zaman Dilimleme (Time Slicing)** ve akıllı önceliklendirmeyle çözer. **Zamanlayıcı (Scheduler)**, her çalışan göreve sadece birkaç milisaniye CPU süresi verir, sonra görevi durdurup sıradakine geçer; bu geçiş saniyede yüzlerce kez yaşandığı için insan gözü her şeyi pürüzsüz ve eşzamanlı görür.\n\nÜstelik zamanlayıcı sadece sırayla dağıtmaz; klavye basımı, ses çalma veya fare hareketi gibi gecikmeye hassas işlere öncelik tanırken, arka plandaki dosya yedeklemesini bekletebilir. Böylece sunucular hem yüksek iş hacmini korur hem de kullanıcıya akıcı bir deneyim sunar.',
        en: 'Your laptop may have 8 CPU cores, yet Activity Monitor shows 200+ programs alive at once. If a heavy video encoder were allowed to hold a core until finished, your mouse cursor and audio would freeze completely.\n\nThe OS solves this through **Time Slicing** and smart prioritization. The **CPU Scheduler** grants each runnable task a tiny slice of milliseconds, pauses it, saves its progress, and swaps in the next task hundreds of times per second—creating seamless multitasking.\n\nJust as importantly, modern schedulers distinguish urgent interactive tasks (mouse clicks, audio frames, network replies) from heavy background batch jobs. By giving short bursts immediate priority while letting long crunchers share leftover time fairly, systems feel snappy even under heavy load.',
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
        tr: '**Temel Mekanizma:** Modern işletim sistemleri **Kesintili Zamanlama (Preemptive Scheduling)** kullanır: donanım saat kesmesi (timer interrupt, ör. her 1–4 ms) CPU’yu çekirdeğe çeker ve uzun süren bir iş parçacığını zorla durdurma hakkı verir. Eski işbirlikçi (Cooperative) sistemlerin aksine, sonsuz `while(true)` döngüsüne giren bir uygulama sistemi kilitleyemez.\n\n**Perde Arkasında Adım Adım:** Bir görev çalışmaya hazırken **Ready Queue (Hazır Kuyruğu)** içinde bekler; zamanlayıcı onu CPU’ya atadığında durumu `Running` olur. Görev diskten veya ağdan veri isterse çekirdek onu `Blocked / Waiting` durumuna alır ve CPU’yu anında başka bir işe verir—böylece bekleme sırasında işlemci boşa dönmez. Linux’ta klasik **CFS (Completely Fair Scheduler)** ve yeni **EEVDF** algoritması her görevin aldığı sanal çalışma süresini (`vruntime`) bir **Red-Black Tree** içinde tutarak en az CPU almış görevi `O(log n)` sürede seçer.\n\n**Ölçek & Pratik Etki:** Zaman dilimi (**Time Quantum**) küçüldükçe etkileşimli tepki süresi kısalır, ancak sık **Context Switch** yüzünden L1/L2 CPU önbellekleri sürekli soğur ve ham hesaplama verimi düşer. Linux’ta `nice` değerleri ve **cgroups** ağırlıkları hangi servisin daha fazla CPU payı alacağını belirlerken, endüstriyel robotik ve ses işleme gibi alanlarda kesin milisaniye garantisi için **RTOS (Real-Time OS)** öncelik politikaları (`SCHED_FIFO`) kullanılır.',
        en: '**Core Mechanism:** Modern OS kernels use **Preemptive Scheduling**: a periodic hardware timer interrupt pulls execution into the kernel every few milliseconds so no task can monopolize a core indefinitely. Even a buggy infinite loop gets paused to give other processes a turn.\n\n**Under the Hood Step-by-Step:** Runnable threads sit in the **Ready Queue** until dispatched (`Running`). When a thread calls blocking I/O (disk or socket wait), the kernel moves it to `Waiting` and immediately schedules another ready thread so the core stays busy. In Linux, **CFS** and **EEVDF** track each task’s weighted virtual runtime (`vruntime`) inside a **Red-Black Tree**, picking the task furthest behind in `O(log n)` time.\n\n**Scale & Practical Impact:** A shorter **Time Quantum** lowers interactive latency, yet too many **Context Switches** thrash L1/L2 CPU caches and reduce batch throughput. Server workloads tune scheduling via `nice` priorities, CPU affinity pinning (keeping threads on the same NUMA core), or Linux `SCHED_FIFO` real-time policies when deterministic microsecond deadlines matter.',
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
        tr: 'Ortak bir banka hesabında 100 TL varken iki farklı ATM’den tam aynı milisaniyede 80 TL çekildiğini düşün. İki işlem de önce "hesapta 100 TL var" yanıtını okursa, ikisi de parayı verir ve hesap eksiye düşer. İki işin aynı veriye kontrolsüzce aynı anda dokunup sonucu bozmasına **Yarış Koşulu (Race Condition)** denir.\n\nBunu engellemek için ortak verinin kapısına bir **Kilit (Mutex)** koyarız: içeri bir işçi girince kapıyı kilitler, işi bitince açar. Ama bu sefer yeni bir tehlike doğar: A işçisi 1 numaralı kilidi tutup 2 numarayı beklerken, B işçisi 2 numaralı kilidi tutup 1 numarayı beklerse ikisi de kıpırdayamaz. Bu sonsuz bekleme haline **Kilitlenme (Deadlock)** denir.\n\nEşzamanlılık kurallarını doğru kurmak çok çekirdekli işlemcilerin gücünü güvenli şekilde kullanabilmenin anahtarıdır. Aksi halde yalnızca yük altında haftada bir ortaya çıkan, yakalaması kâbus gibi hatalar (Heisenbug) yaşarsın.',
        en: 'Imagine a bank account holding $100 when two threads read the balance at the exact same microsecond and both withdraw $80. Because neither saw the other’s update yet, both succeed and corrupt the balance—a classic **Race Condition**.\n\nTo prevent that, engineers guard shared data with a **Lock (Mutex)** so only one worker enters at a time. Yet locks introduce a second trap: if Worker A holds Lock 1 waiting for Lock 2 while Worker B holds Lock 2 waiting for Lock 1, neither can ever proceed or release what it holds—resulting in a permanent **Deadlock**.\n\nMastering concurrency primitives lets software exploit multi-core CPUs without sacrificing correctness. Without clean synchronization rules, programs suffer intermittent, impossible-to-reproduce bugs that only surface under heavy production traffic.',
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
        tr: '**Temel Mekanizma:** Paylaşılan durumu korumak için üç ana yapı kullanılır: **Mutex** (aynı anda tek bir iş parçacığına özel erişim verir), **Semafor (Semaphore)** (aynı anda en fazla `N` işçinin girmesine izin veren sayaçtır) ve **Atomik İşlemler (Atomics / CAS)** (kilit almadan tek bir bölünemez CPU komutuyla değer günceller).\n\n**Perde Arkasında Adım Adım:** Bir **Deadlock** oluşması için **Coffman’ın 4 koşulunun** dördü birden sağlanmalıdır: *Mutual Exclusion* (kaynak paylaşılamaz), *Hold and Wait* (bir kilidi tutarken başkasını bekleme), *No Preemption* (kilit zorla alınamaz) ve *Circular Wait* (döngüsel bekleme zinciri). Bu koşullardan yalnızca tek birini bile—en pratikte tüm kilitleri her zaman aynı global sırayla alarak (*Lock Ordering*) **Circular Wait**’i—kırdığında Deadlock matematiksel olarak imkânsız hale gelir.\n\n**Ölçek & Pratik Etki:** Kilitlerin tutulduğu kritik bölge (Critical Section) uzadıkça diğer çekirdekler kuyrukta uyur ve **Amdahl Yasası** gereği ölçeklenebilirlik düşer. Yüksek eşzamanlıklı sistemler kilit süresini mikrosaniyede tutar, okuma-ağırlıklı veride **Read-Write Lock (`RwLock`)** kullanır veya Go kanalları ve Aktör Modeli (Actor Model) gibi "belleği paylaşarak iletişim kurma, iletişim kurarak bellek paylaş" yaklaşımına geçer.',
        en: '**Core Mechanism:** Engineers synchronize shared state using **Mutexes** (exclusive single-owner access), **Semaphores** (counting permits up to `N` concurrent holders), and lock-free **Atomics** such as `Compare-And-Swap (CAS)` (updating a word in one indivisible CPU instruction).\n\n**Under the Hood Step-by-Step:** A **Deadlock** occurs if and only if all four **Coffman conditions** hold simultaneously: *Mutual Exclusion*, *Hold and Wait*, *No Preemption*, and *Circular Wait*. Breaking just one—most reliably enforcing a global **Lock Ordering** (always acquire Lock 1 before Lock 2) to eliminate Circular Wait—makes circular deadlocks impossible.\n\n**Scale & Practical Impact:** Long critical sections serialize multi-core CPUs behind one waiting queue, hitting **Amdahl’s Law** ceilings. High-throughput services minimize lock duration, split locks per shard (**Lock Striping**), use `RwLock` for read-heavy lookups, or replace shared mutable state with message-passing channels and immutable snapshots.',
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
        tr: 'Aynı bilgisayarda iki farklı programı derlediğinde ikisi de bellekte `0x1000` gibi aynı adresleri kullanabilir. Peki neden biri diğerinin verisini silmiyor? Ya da 8 GB RAM’li bir bilgisayarda toplamda 12 GB bellek isteyen programları nasıl açabiliyoruz?\n\nÇözüm **Sanal Bellek (Virtual Memory)** yanılsamasıdır. İşletim sistemi ve işlemci içindeki çevirmen donanım (**MMU**), her programa kendine özel, tertemiz ve kesintisiz bir sanal adres haritası verir. Arka planda ise bu sanal adresler fiziksel RAM’deki boş 4 KB’lık **Sayfa (Page)** kutularına gizlice eşlenir; hiç kullanılmayan sayfalar gerekirse geçici olarak SSD üzerindeki **Swap** alanına taşınabilir.\n\nBu mekanizma hem kurşun geçirmez güvenlik izolasyonu sağlar (hiçbir süreç başkasının RAM adresini göremez) hem de fiziksel belleğin parçalanmadan (fragmentation) maksimum verimle kullanılmasını mümkün kılar.',
        en: 'Two separate programs running on your computer can both use the exact same pointer address like `0x1000` without ever overwriting each other’s data. Even better, you can open apps requesting 12 GB of total memory on an 8 GB laptop.\n\nThis works because apps never see raw physical RAM chips. Instead, the OS and a hardware translator inside the CPU (**MMU**) give each process its own private, contiguous **Virtual Memory** map, silently translating 4 KB **Pages** into scattered physical RAM frames—and temporarily parking idle pages onto SSD **Swap** space when RAM runs low.\n\nVirtual memory gives software rock-solid isolation and effortless allocation: a buggy program cannot scribble over another app’s memory, and programs never need to worry about where physical RAM happens to be free.',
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
        tr: '**Temel Mekanizma:** Sanal bellek, adres alanını sabit boyutlu **Sayfalara (Pages)**—genellikle **4 KB**—böler ve her sürecin sahip olduğu bir **Sayfa Tablosu (Page Table)** aracılığıyla bunları fiziksel RAM **Çerçevelerine (Frames)** bağlar. Her bellek erişiminde adres çevirisini **Bellek Yönetim Birimi (MMU)** donanımı yapar.\n\n**Perde Arkasında Adım Adım:** RAM’deki çok seviyeli (64-bit sistemlerde genelde 4 seviyeli) Page Table’a her okumada gitmek çok yavaş olacağından CPU içinde son çevirileri tutan ultra hızlı bir önbellek vardır: **TLB (Translation Lookaside Buffer)**. Adres TLB’de bulunursa çeviri ~1 nanosaniyede biter; bulunamazsa donanım sayfa tablosunu yürür (~80 ns). Sayfa henüz fiziksel RAM’de yoksa CPU **Page Fault (Sayfa Hatası)** kesmesi üretir: geçerli bir erişimse çekirdek sayfayı diskten/Swap’tan yükler (veya ilk kez yazılıyorsa sıfırlı sayfa bağlar); yasak adres ise `SIGSEGV` (**Segmentation Fault**) ile süreci sonlandırır.\n\n**Ölçek & Pratik Etki:** Sanal bellek **Copy-on-Write (`fork()`)** ve **`mmap()`** gibi kritik optimizasyonların da temelidir: örneğin Redis anlık yedek alırken gigabaytlarca RAM’i kopyalamak yerine sayfaları salt-okunur paylaşır ve yalnızca değişen 4 KB sayfaları çoğaltır. Ancak RAM dolup sistem sürekli diske sayfa atıp geri okumaya (**Thrashing**) başlarsa performans binlerce kat çöker.',
        en: '**Core Mechanism:** Virtual memory divides address space into fixed **Pages** (typically **4 KB**) and maps them to physical RAM **Frames** via a per-process **Page Table**. On every memory load or store, the CPU’s **Memory Management Unit (MMU)** performs this address translation transparently in hardware.\n\n**Under the Hood Step-by-Step:** Walking a 4-level page table in RAM on every instruction would cripple performance, so CPUs keep a tiny, ultra-fast hardware cache called the **TLB (Translation Lookaside Buffer)**. A TLB hit resolves in ~1 ns, while a TLB miss triggers a hardware table walk (~80 ns). If a page is not mapped in RAM, the CPU raises a **Page Fault**: the kernel either faults in the page from disk/swap (a Major Page Fault, taking tens of microseconds), lazily maps a zero page (Minor Page Fault), or kills illegal accesses with `SIGSEGV`.\n\n**Scale & Practical Impact:** Virtual memory enables **Copy-on-Write `fork()`** (used by Redis `BGSAVE` to snapshot gigabytes without copying upfront) and zero-copy **`mmap()`** file I/O. Conversely, letting memory-heavy services spill into disk swap triggers **Thrashing**, creating severe multi-second latency cliffs.',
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
        tr: 'Yazılımcıların en meşhur kabusu "Benim bilgisayarımda çalışıyordu ama sunucuda patladı" cümlesidir. Çünkü bir uygulama yalnızca kendi kodundan ibaret değildir; kurulu Python/Node sürümüne, sistem kütüphanelerine ve çevre değişkenlerine bağımlıdır. Eskiden bunu çözmek için her uygulama için sıfırdan koca bir işletim sistemi kuran **Sanal Makineler (VM)** açılırdı—ancak bu hem gigabaytlarca yer kaplıyor hem de açılması dakikalar sürüyordu.\n\n**Konteynerler (Docker)**, her uygulama için sıfırdan bir işletim sistemi kurmak yerine mevcut Linux çekirdeğini paylaşır. Uygulamayı tüm bağımlılıklarıyla birlikte hafif bir kutuya paketler ve işletim sisteminin izolasyon duvarlarıyla ona kendi özel dosya sistemi, ağı ve CPU/RAM sınırı verir.\n\nSonuç olarak geliştiricinin dizüstü bilgisayarında çalışan kutu, bulut sunucularında da milisaniyeler içinde birebir aynı şekilde ayağa kalkar. Bu taşınabilirlik modern CI/CD hatlarının ve Kubernetes gibi ölçekli bulut altyapılarının temel taşıdır.',
        en: '"It worked on my machine!" happens because apps depend on exact library versions, OS packages, and environment configs. Historically, **Virtual Machines (VMs)** solved this by booting an entire guest operating system per app—consuming gigabytes of RAM and taking tens of seconds to start.\n\n**Containers (Docker)** skip booting a second OS. They share the host Linux kernel while wrapping each app and its dependencies in a lightweight, isolated box with its own filesystem view, virtual network, and strict CPU/RAM caps.\n\nBecause the container ships everything above the kernel in one immutable package, software runs identically on a laptop, in CI tests, and across thousands of cloud servers—booting in milliseconds instead of minutes.',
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
        tr: '**Temel Mekanizma:** Konteynerler yeni bir donanım sanallaştırması değildir; Linux çekirdeğindeki iki mekanizmanın birleşimidir. **Namespaces** bir sürecin *neyi görebileceğini* sınırlar (kendi PID ağacı, dosya sistemi bağlama noktaları, ağ arayüzü ve hostname); **cgroups (Control Groups)** ise sürecin *ne kadar kaynak tüketebileceğini* sınırlar (maksimum RAM ve CPU payı).\n\n**Perde Arkasında Adım Adım:** Bir konteyner imajı **Union File System (ör. OverlayFS)** ile katmanlardan oluşur. Alt katmanlar salt-okunur olarak tüm konteynerler arasında paylaşılır; konteyner çalıştığında en üste ince, yazılabilir bir katman eklenir (Copy-on-Write). Uygulama başlarken kendi `chroot`/`pivot_root` dosya köküne ve izole ağ köprüsüne bağlanır. Sanal Makinelerde ise **Hypervisor** (KVM, Xen) donanımı sanallaştırır ve her VM kendi ayrı çekirdeğini önyükler.\n\n**Ölçek & Pratik Etki:** Konteynerler milisaniyede açılır ve aynı donanıma VM’lere kıyasla kat kat fazla servis sığdırır. Ancak tüm konteynerler aynı host çekirdeğini paylaştığı için, güvenilmeyen çoklu kiracı (multi-tenant) kod çalıştıran serverless platformlar (ör. AWS Lambda) konteyner hızını donanım tabanlı KVM izolasyonuyla birleştiren **Firecracker microVM** mimarisini kullanır.',
        en: '**Core Mechanism:** Containers are not hardware emulation; they combine two Linux kernel primitives. **Namespaces** isolate what a process can *see* (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`), while **cgroups** cap what it can *consume* (hard RAM ceilings and CPU quotas).\n\n**Under the Hood Step-by-Step:** Container images stack read-only layers via a union filesystem like **OverlayFS**. At startup, the runtime mounts those shared base layers with a thin writable top layer (Copy-on-Write), pivots root into the image directory, joins a virtual network namespace, and launches the app as PID 1 inside its own namespace—all without booting a guest kernel, unlike a **Hypervisor** VM.\n\n**Scale & Practical Impact:** Containers deliver sub-second startup and high server density for microservices and CI pipelines. Because sharing one kernel offers a wider attack surface than hardware virtualization, multi-tenant platforms like AWS Lambda bridge the gap with **microVMs** (e.g., Firecracker), combining lightweight KVM hardware isolation with fast boot times.',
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

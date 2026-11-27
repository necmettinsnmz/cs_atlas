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
        tr: 'Bilgisayarında aynı anda Spotify çalıyor, Chrome 20 sekme açıyor ve VS Code kod derliyor—ama tek bir fiziksel makinen var! İşletim Sistemi, her uygulamaya sanki tüm bilgisayar sadece kendisininmiş gibi hissettiren görünmez orkestra şefidir.',
        en: 'Your laptop plays Spotify, runs 20 Chrome tabs, and compiles code at once—all on one machine. The Operating System is the invisible conductor making every app feel like it owns the whole computer.',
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
        tr: 'OS çekirdeği (Kernel), donanım kaynaklarını sanal soyutlamalara çevirir: Process/Thread (CPU zamanı), Virtual Memory (RAM), Dosya Sistemi/VFS (Disk) ve Socket’ler (Ağ).',
        en: 'The OS kernel virtualizes raw hardware into clean abstractions: Processes/Threads (CPU), Virtual Memory (RAM), VFS/Files (Disk), and Sockets (Network).',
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
        tr: 'İndirdiğin rastgele bir oyunun diğer tüm programların şifresini veya diskini doğrudan silmesini istemezsin. Bu yüzden CPU iki modda çalışır: sıradan uygulamaların yaşadığı kısıtlı **User Space** ve donanıma tam yetkili **Kernel Space**. Uygulama dosya okumak isterse çekirdeğin kapısını çalıp "Lütfen şu dosyayı oku" der (**System Call**).',
        en: 'You do not want a random downloaded app reading another app’s passwords or wiping your SSD directly. CPUs enforce two privilege zones: restricted **User Space** for apps and privileged **Kernel Space** for the OS. Apps request disk or network I/O through guarded doors called **System Calls**.',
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
        tr: 'CPU yetki halkalarında (x86 Ring 0 / Ring 3, ARM EL0 / EL1) çalışır. Bir syscall (ör. `read()`, `write()`, `socket()`) CPU register’larını kaydedip Kernel moduna geçer, işi yapar ve User moda döner. Donanım kesmeleri (Interrupts) ise klavye/ağ paketlerini beklemeden CPU’ya bildirir.',
        en: 'CPUs enforce privilege levels (Ring 3 user vs Ring 0 kernel). Syscalls like `read()` or `socket()` trap into the kernel, validate pointers/permissions, talk to device drivers, and return.',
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
        tr: '**Process**, açtığın başlı başına bir uygulamadır (ör. Chrome ve Spotify ayrı process’lerdir; biri çökerse diğeri etkilenmez). **Thread** ise aynı uygulamanın içindeki paralel işçilerdir: biri dosyayı indirirken diğeri arayüzü akıcı çizer ve ikisi aynı mutfağı (RAM) paylaşır.',
        en: 'A **Process** is an isolated running program with its own private memory (Spotify crashing won’t crash Chrome). **Threads** are parallel workers living inside one process—one downloads a file while another animates the UI, sharing the same memory.',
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
        tr: 'Process kendi Sanal Adres Alanına (Virtual Address Space) ve dosya tanımlayıcılarına sahiptir; bağlam değişimi (Context Switch) TLB/sayfa tablosu değişimi içerdiği için daha maliyetlidir. Thread’ler Heap ve kodu paylaşır, sadece kendi Stack ve Register’larına sahiptir.',
        en: 'Each Process owns its own Virtual Address Space and file descriptors; switching processes swaps memory tables. Threads share the process Heap and code, keeping only private Stacks and CPU registers.',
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
        tr: '8 çekirdekli bir işlemcide aynı anda 200 uygulama çalışıyormuş gibi görünür. Bunun sırrı **Time Slicing (Zaman Dilimleme)**: İşletim sistemi her uygulamayı saniyede yüzlerce kez birkaç milisaniye çalıştırıp durdurur, sıradakine geçer; insan gözü bunu eşzamanlı sanır.',
        en: 'An 8-core CPU looks like it runs 200 apps at once thanks to **Time Slicing**: the OS runs one task for a few milliseconds, pauses it, swaps to the next, and repeats hundreds of times per second.',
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
        tr: 'Preemptive (kesmeli) zamanlayıcılar donanım saat kesmesiyle uzun süren işi durdurur. Round-Robin adillik sağlar; Multi-Level Feedback Queue (MLFQ) ve Linux CFS/EEVDF etkileşimli kısa işlere (klavye, ses) CPU-yoğun işlerden öncelik verir.',
        en: 'Preemptive schedulers interrupt long tasks via hardware timer ticks. Algorithms like MLFQ and Linux CFS/EEVDF balance throughput with low latency for interactive I/O tasks.',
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
        tr: 'İki kişi aynı anda banka hesabındaki 100 TL’den 80 TL çekerse ve kontrolü sıraya koymazsan, ikisi de "hesapta 100 TL var" görüp 160 TL çekebilir (**Race Condition**). Bunu önlemek için kilit (**Mutex**) kullanırsın. Ama A kişisi X kilidini tutup Y’yi beklerken B kişisi Y’yi tutup X’i beklerse ikisi de sonsuza dek donar: işte bu **Deadlock (Kilitlenme)**!',
        en: 'If two threads read a \$100 bank balance at the exact same microsecond and both withdraw \$80, you lose money (**Race Condition**). We prevent this with locks (**Mutex**). Yet if Worker A holds Lock 1 waiting for Lock 2 while Worker B holds Lock 2 waiting for Lock 1, both freeze forever: **Deadlock**!',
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
        tr: 'Temel araçlar: **Mutex** (tek sahip), **Semaphore** (N kişilik izin sayacı), **Atomics / CAS** (kilitsiz donanım komutu). Deadlock için Coffman’ın 4 şartı gerekir: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. Birini kırmak Deadlock’u imkansız yapar.',
        en: 'Primitives include **Mutex** (exclusive), **Semaphore** (N permits), and lock-free **Atomics (CAS)**. Deadlock requires all 4 Coffman conditions—breaking Circular Wait via consistent lock ordering prevents it.',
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
        tr: 'İki farklı program aynı anda "0x1000 adresine yaz" dediğinde neden birbirinin verisini ezmezler? Çünkü ikisi de gerçek fiziksel RAM adresini görmez! İşletim sistemi ve CPU içindeki **MMU** her programa kendi sahte adres haritasını (**Virtual Memory**) verir ve arka planda bunları fiziksel RAM’deki boş 4 KB’lık sayfalara çevirir.',
        en: 'Why don’t two apps overwrite each other if both read address `0x1000`? Because neither sees real RAM addresses! The OS and CPU **MMU** give every process its own **Virtual Memory** map and silently translate virtual pages (4 KB chunks) to physical RAM.',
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
        tr: 'Bellek genelde 4 KB’lık **Pages** (sayfa) halinde yönetilir. Sanal -> Fiziksel çeviriyi hızlandırmak için CPU içinde **TLB (Translation Lookaside Buffer)** önbelleği bulunur. Kullanılmayan sayfalar diske (Swap) atılabilir; erişilince **Page Fault** oluşup OS sayfayı geri yükler.',
        en: 'RAM is managed in 4 KB **Pages**. The hardware **TLB** caches recent virtual-to-physical translations. Cold pages can swap to SSD; accessing an unmapped page triggers a **Page Fault** handled by the kernel.',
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
        tr: 'Eskiden her servis için sıfırdan koca bir işletim sistemi kuran **Sanal Makineler (VM)** açılırdı; dakikalar ve gigabaytlar sürerdi. **Konteynerler (Docker)** ise ayrı bir işletim sistemi kurmaz; mevcut Linux çekirdeğini paylaşır ama her uygulamaya kendi dosya sistemi, ağı ve kaynak limiti bulunan izole bir oda verir.',
        en: 'Traditional **Virtual Machines (VMs)** boot an entire guest OS per app—heavy and slow. **Containers (Docker)** share the host OS kernel while giving each app its own isolated filesystem, network, and CPU/RAM ceiling.',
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
        tr: 'Konteyner sihir değil; iki Linux çekirdek özelliğinin birleşimidir: **Namespaces** (neyi görebilirsin: PID, ağ, dosya ağacı) ve **cgroups** (ne kadar tüketebilirsin: max CPU ve RAM). Katmanlı Union File System (OverlayFS) imaj katmanlarını paylaşarak diskten tasarruf eder.',
        en: 'Containers combine two Linux kernel primitives: **Namespaces** (isolating PIDs, mounts, and network interfaces) and **cgroups** (capping CPU/RAM). Layered OverlayFS images share read-only base layers.',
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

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
        tr: 'Bilgisayarını açtığında aynı anda müzik çalıyor, tarayıcıda yirmi sekme açık bekliyor, arka planda dosya iniyor ve kod editörün derleme yapıyor. Oysa masanın üzerindeki makinede tek bir fiziksel bellek havuzu, tek bir disk ve sınırlı sayıda işlemci çekirdeği var. Her program bu ortak parçalara kuralsızca doğrudan erişebilseydi biri diğerinin belleğini ezer, ses çıkışını ele geçirir ve tüm sistem saniyeler içinde kilitlenirdi.\n\n**İşletim Sistemi (Operating System — OS)**, ham donanım ile uygulamalar arasına yerleşen görünmez orkestra şefidir. Her programa tüm bellek ve işlemci sadece kendisine ayrılmış gibi temiz ve izole bir çalışma alanı sunar; arka planda ise sınırlı kaynakları milisaniyelik dilimlerle, adil sıralamayla ve katı güvenlik sınırlarıyla paylaştırır.\n\nBu hakem katmanı olmasaydı modern yazılım geliştirmek pratik olarak imkânsız hale gelirdi. Geliştiriciler her programın içine farklı disk markaları için sürücü kodu ya da diğer uygulamalarla bellek çakışmasını önleyen kurallar yazmak zorunda kalırdı; bunun yerine tek bir satır donanım detayı bilmeden taşınabilir uygulamalar üretebilirler.\n\nBugün telefonundaki uygulamalardan bulut veri merkezlerindeki binlerce konteynere kadar her yazılım işletim sisteminin sunduğu bu güvenli kapılara yaslanır. Kendi işin bitip bilgisayarın donduğu ya da bir uygulamanın kapandığı anlarda bile diğer pencerelerin ayakta kalmasını sağlayan görünmez kalkan budur.',
        en: 'Right now your laptop might be playing music, keeping twenty browser tabs alive, downloading a file, and compiling code—all at once on a single physical machine. Inside that case sits one shared memory pool, one drive, and only a handful of processor cores. If every program could reach directly for those chips without rules, apps would overwrite each other’s data, fight over the speakers, and freeze the computer within seconds.\n\nThe **Operating System (OS)** is the invisible conductor sitting between raw hardware and your apps. It gives every program the comforting illusion of owning a clean, private computer while quietly slicing processor time, isolating memory, and coordinating disk or network requests behind strict safety boundaries.\n\nWithout this referee layer, building portable software would be nearly impossible. Instead of rewriting storage, graphics, or Wi-Fi hardware logic inside every single program and praying no neighbor app tramples your variables, developers rely on consistent OS guarantees across wildly different machines.\n\nFrom mobile apps on your phone to fleets of cloud services sharing one host, modern computing runs on top of these OS boundaries. Whenever one buggy browser tab crashes while your music keeps playing smoothly, you are witnessing the operating system containing the blast.',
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
        tr: 'İşletim sisteminin kalbi olan **Çekirdek (Kernel)**, fiziksel donanım yongalarını uygulamaların güvenle kullanabileceği dört temel soyutlamaya dönüştürür: işlemci yürütmesi için **Süreç (Process)** ve **İş Parçacığı (Thread)**, fiziksel RAM için her programa özel **Sanal Bellek (Virtual Memory)**, farklı disk formatlarını tek ağaçta birleştiren **Sanal Dosya Sistemi (VFS)** ve ağ iletişimi için **Soketler (Sockets)**. Kullanıcı programları disk denetleyicisine ya da bellek yongalarına doğrudan erişemez; her donanım etkileşimi çekirdeğin sunduğu bu sıkı denetimli arayüzlerden geçmek zorundadır.\n\nNormal uygulama kodları düşük yetkili **Kullanıcı Alanında (User Space)** çalışır. Bir program dosya okumak veya ağ paketi göndermek istediğinde **Sistem Çağrısı (Syscall)** adı verilen özel bir geçiş kapısını kullanarak işlemciyi ayrıcalıklı **Çekirdek Alanına (Kernel Space)** geçirir. Çekirdek burada dosya izinlerini ve bellek sınırlarını doğrular, ardından sürücü üzerinden **DMA (Direct Memory Access — işlemciyi bayt kopyalamayla yormadan doğrudan belleğe aktarım)** mekanizmasıyla veri transferini başlatır. Ağ kartı veya disk işini bitirdiğinde ise işlemciyi boşa bekletmeden **Kesme (Interrupt)** sinyaliyle çekirdeği uyarır.\n\nÇok çekirdekli makinelerde verimliliği belirleyen asıl motor çekirdek **Zamanlayıcısı (Scheduler)** ve adres çevirisi yapan donanım birimi **MMU (Memory Management Unit)** ikilisidir. Zamanlayıcı çalışmaya hazır iş parçacıklarını milisaniyelik dilimlerle çekirdeklere dağıtırken, MMU sanal adresleri fiziksel RAM çerçevelerine çevirerek hiçbir sürecin başkasının verisini okuyamamasını garanti eder. Eğer çok sayıda iş parçacığı aynı kilidi beklerse (**kilit çekişmesi / lock contention**) ya da bellek yetersizliği yüzünden sık disk okuması (**sayfa hatası / page fault**) oluşursa işlemci iş yapmak yerine beklemede vakit kaybeder.\n\nGünümüzün **Konteyner (Container)** platformları olan Docker ve Kubernetes bile yeni bir sanal donanım icat etmez; doğrudan Linux çekirdeğinin bu temel yapı taşları üzerinde yükselir. Tek bir sunucuda yüzlerce mikroservis yan yana çalışırken sistem çağrısı sıklığı, bağlam değişimi maliyeti ve bellek yerelliği doğrudan kuyruk gecikmesini (**tail latency**, en yavaş %1’lik isteklerin yanıt süresi) belirler.',
        en: 'At the heart of every operating system sits the **Kernel**, transforming raw silicon into four guarded software abstractions: **Processes** and **Threads** for CPU execution, **Virtual Memory** for isolated RAM, the **Virtual File System (VFS)** to unify diverse storage devices under one directory tree, and **Sockets** for network communication. Application code never touches hardware control registers directly; every interaction passes through these kernel-managed interfaces.\n\nEveryday programs execute inside restricted **User Space** so a bug cannot corrupt the machine. Whenever an app needs disk or network I/O, it triggers a **System Call (syscall)**—a controlled trap that switches the processor into privileged **Kernel Space**. There, the kernel verifies file permissions and pointer bounds before instructing device drivers to move bytes via **DMA (Direct Memory Access)**, a hardware path that transfers data straight between devices and RAM without tying up CPU cycles. When hardware finishes, it raises an asynchronous **Interrupt** signal so the CPU never wastes time polling.\n\nScaling across multi-core hosts relies on two foundational partners: the kernel **Scheduler** and the **Memory Management Unit (MMU)**, dedicated processor silicon that translates virtual pointers into physical RAM frames while blocking unauthorized memory reads. Under heavy load, frequent syscalls, **lock contention** (threads stalling behind shared mutexes), and **page faults** (fetching unmapped memory chunks from disk) quickly dominate response times.\n\nEven modern cloud **Containers** such as Docker and Kubernetes rest directly on these kernel primitives rather than emulating separate machines. When hundreds of isolated services share a single Linux host, understanding syscall boundaries, scheduler fairness, and memory isolation explains why **tail latency** (the slowest 1% of requests) spikes under production traffic.',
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
        tr: 'İnternetten indirdiğin sıradan bir programın tarayıcındaki şifreleri okumasını ya da tek bir kod hatasıyla tüm SSD diskini silmesini asla istemezsin. Eğer her uygulama doğrudan depolama yongalarına, ağ kartına veya başka yazılımların belleğine komut gönderebilseydi, küçük bir programlama hatası ya da kötü niyetli bir betik tüm makineyi anında çökertebilirdi.\n\nBu tehlikeyi engellemek için işlemciler ve işletim sistemleri iki ayrı güven bölgesi uygular: sıradan yazılımların yaşadığı kısıtlı **Kullanıcı Alanı (User Space)** ve donanıma tam erişimi olan yetkili **Çekirdek Alanı (Kernel Space)**. Bir uygulama dosya açmak, ağdan veri almak veya işletim sisteminden ek bellek istemek zorunda kaldığında doğrudan diske gidemez; çekirdeğin güvenlik kapısını çalarak **Sistem Çağrısı (System Call)** yapar.\n\nÇekirdek her isteği önce yetki ve güvenlik süzgecinden geçirir: bu programın o dosyayı okuma izni var mı, verdiği bellek adresi gerçekten kendisine mi ait? Onay verilirse işi donanım adına çekirdek tamamlar ve yalnızca sonucu uygulamaya uzatır.\n\nBu sınır modern bilişimi hem güvenli hem de taşınabilir kılar. Bir uygulama çökse bile diğer yazılımlar zarar görmez; ayrıca yarın bilgisayarındaki SSD veya Wi-Fi yongasını değiştirsen bile uygulama kodun aynı standart sistem çağrısı kapılarını kullanarak sorunsuz çalışmaya devam eder.',
        en: 'You never want a random downloaded program reading your browser passwords or wiping your SSD directly. If every app could issue raw commands straight to storage chips, network cards, or neighboring memory, a single bug or malicious script would bring down the entire machine.\n\nTo prevent that, processors and operating systems enforce two strict trust zones: restricted **User Space**, where everyday apps live, and privileged **Kernel Space**, where the OS rules. Whenever an app needs to open a file, send network bytes, or request fresh memory, it cannot walk directly to the hardware; it knocks on a guarded gate called a **System Call** and asks the kernel to act on its behalf.\n\nThe kernel inspects every single request before touching any chip: does this user own that file, and is the target buffer safely inside this program’s boundaries? Only after verification does the kernel execute the hardware work and hand back the result.\n\nThis clear separation keeps software both safe and portable. If one program crashes, the kernel contains the failure—and your apps run identically across completely different SSD brands or network adapters because the system call doorway never changes.',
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
        tr: 'Kullanıcı ve çekirdek ayrımı yalnızca yazılımsal bir sözleşme değil, doğrudan işlemci silikonuna işlenmiş donanım yetki seviyeleridir. x86 mimarisinde uygulamalar en kısıtlı seviye olan **Ring 3** içinde çalışırken çekirdek tam yetkili **Ring 0** katmanında yürütülür; ARM işlemcilerde aynı ayrım **EL0 (Exception Level 0)** ve **EL1** olarak adlandırılır. Ring 3’teki bir kod doğrudan donanım I/O portlarına ya da bellek sayfa tablolarına dokunmaya kalkarsa işlemci komutu reddedip anında donanım istisnası (**Trap**) fırlatır.\n\nUygulama `read(fd, buf, 4096)` gibi bir okuma çağırdığında standart C kütüphanesi (**`libc`**), istenen sistem çağrısı numarasını ve parametreleri işlemcinin hızlı geçici hücreleri olan **yazmaçlara (registers)** yerleştirip özel `syscall` makine komutunu çalıştırır. İşlemci o anki kullanıcı yazmaç durumunu güvenli **çekirdek yığınına (kernel stack)** kaydederek Ring 0’a geçer. Çekirdek burada dosya tanımlayıcısı `fd` için okuma izni olup olmadığını ve hedef `buf` bellek adresinin gerçekten o sürece ait olduğunu doğrular.\n\nDoğrulama geçildiğinde çekirdek, veriyi bayt bayt işlemciyle kopyalamak yerine disk sürücüsü üzerinden **DMA (Direct Memory Access)** başlatarak verinin SSD’den doğrudan RAM’e akmasını sağlar ve ardından kaydedilmiş kullanıcı yazmaçlarını geri yükleyip Ring 3’e döner. Ancak her `User -> Kernel -> User` gidiş-dönüşü yalnızca yazmaç saklamayla bitmez; özellikle Spectre/Meltdown donanım açıklarına karşı eklenen sayfa tablosu yalıtımı (**KPTI**) nedeniyle ~100 ile 1.000 nanosaniye arasında zaman harcar ve işlemcinin adres çeviri önbelleği olan **TLB (Translation Lookaside Buffer)** ile L1/L2 önbelleklerinin sıcaklığını bozar.\n\nBu yüzden yüksek verimli dosya ve ağ sunucuları mümkün olduğunca az sistem çağrısı yapmaya odaklanır. Tek baytlık binlerce `write()` yerine veriyi önce uygulama belleğinde biriktiren **tamponlu I/O (Buffered I/O)**, dosya verisini çekirdekten hiç çıkarmadan doğrudan ağ soketine aktaran sıfır-kopyalı **`sendfile()`** veya kullanıcı alanı ile çekirdeğin paylaştığı halka tamponlar üzerinden binlerce isteği tek geçişte işleyen **`io_uring`** arayüzü sistem çağrısı maliyetini dramatik biçimde düşürür.',
        en: 'Privilege separation between applications and the OS kernel is enforced directly in processor silicon, not merely by software convention. On x86 CPUs, application code runs in the least privileged tier (**Ring 3**) while the kernel executes in **Ring 0**; ARM processors enforce the identical boundary as **EL0** and **EL1** (Exception Levels). Any User Space instruction attempting to touch device control ports or page-table registers triggers an immediate hardware **Trap**, handing control to the kernel.\n\nWhen an application invokes `read(fd, buf, 4096)`, the standard C library (**`libc`**) places the syscall ID number and arguments into CPU **registers** (tiny ultra-fast storage slots inside the processor) and executes a `syscall` trap instruction. The CPU saves the caller’s register state onto a protected **kernel stack** and elevates into Ring 0. There, the kernel checks that file descriptor `fd` is open for reading and verifies that pointer `buf` points strictly within that process’s valid memory range.\n\nOnce validated, the kernel dispatches the storage driver using **DMA (Direct Memory Access)**—allowing the SSD controller to stream bytes directly into RAM without burning CPU cycles—and finally restores User Space registers. Yet every `User -> Kernel -> User` mode switch carries measurable overhead (~100 to 1,000 nanoseconds), heightened by Spectre/Meltdown kernel page-table isolation (**KPTI**), and disrupts CPU cache and **TLB (Translation Lookaside Buffer)** locality.\n\nHigh-throughput engines minimize how often they cross this gate. **Buffered I/O** batches thousands of tiny writes in User Space before issuing one syscall, zero-copy **`sendfile()`** pipes static file bytes straight from kernel page cache to a network socket without entering User Space, and modern Linux **`io_uring`** shares lock-free ring buffers between user and kernel memory so thousands of disk or socket operations run in bulk.',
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
        tr: 'Bilgisayarında bazı görevlerin birbirinden tamamen yalıtılmış kalması gerekir; örneğin müzik çaların veya tek bir web sekmesi çökse bile diğer açık belgelerine ya da kod editörüne zarar vermemelidir. Öte yandan tek bir uygulamanın içindeki farklı görevlerin aynı veriyi hızla paylaşması şarttır; bir sohbet veya video uygulaması aynı anda hem ekranı tazeler hem ağdan gelen yeni verileri işler.\n\nHer küçük alt görev için koca bir uygulama kopyası açsaydık bellek dakikalar içinde tükenir, iki parçanın birbirine veri aktarması da yavaşlardı. Tüm uygulamaları aynı belleğin içine yığsaydık da bir tek satır hata bütün programları beraberinde sürüklerdi.\n\nİşletim sistemi bu ikilemi **Süreç (Process)** ve **İş Parçacığı (Thread)** ayrımıyla çözer. **Process**, kendine ait kilitli bellek alanıyla tamamen yalıtılmış biçimde çalışan bağımsız programdır. **Thread** ise aynı sürecin içinde yaşayan, ortak çalışma alanını paylaşan ama kendi yürütme adımını bağımsız takip eden hafif işçilerdir.\n\nBu ayrım günlük yazılımda net mimari kararlar doğurur: Google Chrome gibi tarayıcılar bir sayfa çöktüğünde diğer sekmeleri korumak için sekmeleri ayrı Process’lerde tutar; yüksek trafikli sunucular ise aynı bellek içi veriye kopyalama yapmadan erişmek için işleri Thread’ler arasında paylaştırır.',
        en: 'On your computer, some workloads must remain strictly walled off from one another—a crash in your music player or one misbehaving webpage should never corrupt your code editor. Yet tasks inside a single app must collaborate rapidly, such as downloading files in the background while keeping user animations silky smooth.\n\nGiving every tiny sub-task its own isolated memory copy would waste gigabytes of RAM and slow down communication. Conversely, dropping every app into one shared memory pool would erase all crash protection and privacy.\n\nOperating systems resolve this tension through **Processes** and **Threads**. A **Process** is an independent running program enclosed inside its own private memory space. **Threads** are lighter workers inside that same process that share the workspace while tracking their own execution steps independently.\n\nThis separation shapes everyday architecture: modern browsers isolate websites into separate Processes so one bad tab cannot crash or spy on another, while multi-threaded engines let parallel workers cooperate over shared state without copying megabytes of data.',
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
        tr: 'Bir **Process**, işletim sisteminin kaynak sahiplenme birimidir: kendine ait izole **Sanal Adres Alanı (Virtual Address Space)**, açık dosya tanımlayıcı tablosu, kullanıcı güvenlik kimliği ve en az bir ana iş parçacığı içerir. Bir **Thread** ise işlemci zamanlayıcısının doğrudan yürüttüğü en küçük yürütme birimidir; aynı sürecin dinamik **Heap** alanını, global değişkenlerini ve makine kodunu paylaşırken yalnızca kendi özel çağrı **Stack** alanını ve **Program Counter** (o an hangi komutta olduğunu tutan sayaç) dahil CPU yazmaçlarını tutar.\n\nAynı Process içindeki iki Thread arasında **Bağlam Değişimi (Context Switch)** yapıldığında çekirdek yalnızca yazmaçları ve yığın işaretçisini değiştirir; bellek haritası aynı kalır. Oysa iki farklı Process arasında geçiş yapılırken çekirdek bellek sayfa tablosunun kök yazmacını (x86 işlemcilerde `CR3`) da değiştirir; bu işlem adres çeviri önbelleği **TLB**’yi geçersiz kılar ve L1/L2 CPU önbelleklerindeki sıcak veriyi boşa çıkararak binlerce saat döngüsü maliyet yaratır. Ayrıca ayrı süreçler doğrudan bellek paylaşamadığı için **IPC (Inter-Process Communication)** mekanizmalarına—yani `Pipe`, `Unix Socket` veya `shm` paylaşılan bellek alanlarına—ihtiyaç duyar.\n\nAynı belleği paylaşan Thread’ler ise hız avantajına karşılık ciddi bir disiplin ister: bir Thread ortak bir nesneyi güncellerken diğeri aynı anda okursa veri sessizce bozulur (**Data Race**) ve tek bir Thread’in yakalanmayan hatası tüm Process’i çökertir. Buna ek olarak her işletim sistemi Thread’i varsayılan olarak ~1–8 MB sanal Stack ve çekirdek takip yapısı ayırdığından 10.000’den fazla eşzamanlı ağ bağlantısı için bağlantı başına bir OS Thread açmak (**C10K sorunu**) belleği ve zamanlayıcıyı boğar.\n\nBu sınırı aşmak için ölçekli sunucular işleri CPU çekirdeği sayısına yakın sabit bir **Thread Pool** havuzuna böler veya I/O beklemesini olay döngüsüne devreder. Go’daki **Goroutine** (~2 KB başlangıç stack’i ile milyonlarcası açılabilen) ve Java’daki **Virtual Thread** gibi yapılar, kullanıcı alanında hafif görevler oluşturup bunları az sayıda OS Thread’i üzerine dağıtarak hem basit kod yazımını hem yüksek eşzamanlılığı birleştirir.',
        en: 'A **Process** is the OS unit of resource ownership: it encapsulates an isolated **Virtual Address Space**, a file descriptor table, security credentials, and at least one initial thread. A **Thread** is the OS unit of CPU scheduling: it shares its parent’s **Heap** (dynamically allocated objects), global variables, and executable code while keeping only a private call **Stack** and its own CPU register set, including the **Program Counter** tracking which instruction runs next.\n\nBecause sibling threads share one memory map, a **Context Switch** between two Threads inside the same Process swaps only registers and the stack pointer. Switching between two different Processes must also swap the root page-table register (`CR3` on x86), which can flush the **TLB** address cache and evict warm L1/L2 CPU cache lines—costing thousands of clock cycles. Separate processes also cannot read each other’s variables directly and must exchange bytes via explicit **IPC (Inter-Process Communication)** such as pipes, Unix sockets, or `shm` shared memory.\n\nThreads trade that isolation for speed, introducing two hazards: one unhandled crash kills the entire parent process, and concurrent unsynchronized mutations create subtle **Data Races**. Furthermore, because each OS thread reserves ~1–8 MB of virtual stack space plus kernel scheduling structures, spawning one OS thread per client socket collapses past 10,000 connections (the classic **C10K limit**).\n\nScalable backends overcome this by multiplexing work across a small **Thread Pool** sized to CPU cores, an asynchronous **Event Loop**, or user-space lightweight fibers—such as Go **Goroutines** (~2 KB initial stack) and Java **Virtual Threads**—that schedule tens of thousands of concurrent tasks onto a handful of OS threads.',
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
        tr: 'Dizüstü bilgisayarında yalnızca 8 işlemci çekirdeği varken görev yöneticisini açtığında iki yüzden fazla programın ve arka plan servisinin aynı anda yaşadığını görürsün. Eğer ağır bir video dönüştürme programı bir çekirdeği işi tamamen bitene kadar elinde tutabilseydi, farenin imleci donar, müziğin kesilir ve bilgisayara tek bir tıklama bile yapamazdın.\n\nİşletim sistemi bu sorunu **Zaman Dilimleme (Time Slicing)** ve akıllı önceliklendirmeyle çözer. **Zamanlayıcı (Scheduler)**, çalışmaya hazır her göreve yalnızca birkaç milisaniye işlemci süresi tanır; süre dolduğunda görevi duraklatıp kaldığı yeri not eder ve hızla sıradaki işe geçer. Bu değişim saniyede yüzlerce kez yaşandığı için insan gözüne tüm uygulamalar aynı anda akıyormuş gibi görünür.\n\nAyrıca iyi bir zamanlayıcı tüm işlere körlemesine eşit sıra vermez; klavye vuruşu, fare hareketi veya ses akışı gibi kısa ve acil etkileşimli işleri, arka planda saatlerce süren yedekleme ya da derleme görevlerinin önüne alır. Eğer bir görev diskten dosya okuyor veya internetten yanıt bekliyorsa zamanlayıcı işlemciyi boşuna bekletmez, hemen başka bir hazır işi çalıştırır.\n\nMasaüstündeki akıcı pencere animasyonlarından bulut sunucularında aynı anda yanıt bekleyen binlerce API isteğine kadar sistemin tepkiselliği bu sessiz sıra yönetimine bağlıdır.',
        en: 'Your laptop may only have 8 CPU cores, yet opening Activity Monitor reveals over two hundred programs and background services alive at once. If a heavy video encoder were allowed to hog a core until finished, your mouse cursor would freeze solid, audio would stutter, and clicking anything would feel impossible.\n\nOperating systems solve this through **Time Slicing** and smart prioritization. The **CPU Scheduler** grants each runnable task just a tiny slice of milliseconds, pauses it cleanly, saves its progress, and swaps in the next waiting task hundreds of times per second—creating the seamless illusion of true simultaneity.\n\nJust as importantly, schedulers do not treat every task identically. Short interactive bursts like keystrokes, audio frames, and cursor movements jump ahead of heavy background batch jobs. Whenever a program pauses to wait on slow disk reads or network packets, the scheduler immediately hands that idle core to another ready worker.\n\nWhether keeping a mobile interface responsive during background downloads or sharing cloud hosts across microservices, smooth multi-tasking depends on how fairly and promptly the scheduler rotates work.',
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
        tr: 'Modern işletim sistemleri **Kesintili Zamanlama (Preemptive Scheduling)** uygular: anakarttaki donanım zamanlayıcısı her 1–4 milisaniyede bir periyodik kesme sinyali (**Timer Interrupt**) üreterek kontrolü zorla çekirdeğe çeker. Böylece hatalı bir sonsuz `while(true)` döngüsü işlemciyi sonsuza dek elinde tutamaz. Zamanlayıcı çalışmaya hazır iş parçacıklarını **Ready Queue** içinde tutar; sırası gelen `Running` olur, ağ veya disk gibi yavaş bir **I/O beklemesine** girenler ise `Waiting` durumuna alınarak çekirdek zamanını boşa harcamaz.\n\nLinux dünyasında uzun yıllar kullanılan **CFS (Completely Fair Scheduler)** ve modern çekirdeklerde yerini alan **EEVDF (Earliest Eligible Virtual Deadline First)** algoritmaları, basit bir sabit sıra yerine her görevin ağırlıklandırılmış işlemci tüketimini ölçen **sanal çalışma süresi (`vruntime`)** değerini takip eder. Tüm hazır görevler dengeli bir **Red-Black Tree (Kırmızı-Siyah Ağaç)** veri yapısında sıralanır; zamanlayıcı bir sonraki görevi seçmek istediğinde ağaçta en solda duran, yani bugüne kadar en az işlemci payı almış görevi `O(log n)` adımda bulur.\n\nBir göreve verilen **Zaman Dilimi (Time Quantum)** uzunluğu kritik bir mühendislik dengesidir. Çok küçük zaman dilimleri fare, ses ve kısa API yanıtlarını son derece akıcı yapar; fakat her **Bağlam Değişimi (Context Switch)** sırasında işlemcinin sıcak **L1/L2 önbellekleri** soğuduğu için toplam hesaplama verimi düşer. Çok büyük dilimler ise toplu veri işleme hızını artırırken kullanıcı arayüzünde gözle görülür takılmalara yol açar.\n\nÜretim sunucularında mühendisler iş yüklerini birbirinden korumak için `nice` öncelikleri, **`cgroups`** CPU ağırlıkları ve çok soketli sunucularda belleğe yakınlığı koruyan **NUMA (Non-Uniform Memory Access) / çekirdek sabitlemesi (CPU pinning)** kullanır. Fabrika robotları, uçuş kontrolü veya canlı ses işleme gibi milisaniyelik kesin bitiş süresi (**deadline**) gerektiren alanlarda ise genel adalet yerine öncelikli işi anında koşturan `SCHED_FIFO` gibi **RTOS (Real-Time OS)** politikalarına geçilir.',
        en: 'Modern kernels enforce **Preemptive Scheduling**: a hardware clock fires periodic **Timer Interrupts** every 1–4 milliseconds, pulling control back into the kernel even if a thread is stuck in an infinite `while(true)` loop. Runnable threads wait in the **Ready Queue**, transition to `Running` when dispatched onto a core, and move into a `Waiting` state whenever they pause for slow disk or network I/O so cores never sit idle.\n\nTo avoid starving background jobs while keeping interactive apps snappy, Linux’s **CFS (Completely Fair Scheduler)** and its successor **EEVDF (Earliest Eligible Virtual Deadline First)** track each task’s weighted CPU share via **virtual runtime (`vruntime`)**. Runnable tasks live inside a self-balancing **Red-Black Tree** ordered by `vruntime`; picking the next thread simply pops the leftmost node—the task furthest behind on its fair share—in `O(log n)` time.\n\nSizing the **Time Quantum** (slice duration) involves an unavoidable hardware tradeoff. Tiny slices make desktops and voice calls feel instant, yet rapid **Context Switches** flush hot instructions and data out of **L1/L2 CPU caches**, cutting overall throughput. Conversely, oversized slices boost batch crunching speed at the expense of noticeable UI jitter and tail-latency spikes.\n\nIn production, operators tune fairness with `nice` priorities, **`cgroups`** CPU quotas, and core/NUMA affinity (**CPU pinning**, keeping threads near their local memory controller on multi-socket servers). Meanwhile, deterministic robotics, avionics, or pro-audio pipelines switch to **RTOS (Real-Time OS)** policies such as `SCHED_FIFO`, trading general fairness for strict microsecond execution deadlines.',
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
        tr: 'Ortak bir banka hesabında 100 TL varken iki farklı ATM’den tam aynı milisaniyede 80 TL çekildiğini hayal et. İki işlem de diğerinin güncellemesinden önce bakiyeyi okuyup "hesapta 100 TL var" yanıtını alırsa, ikisi de çekimi onaylar ve toplam bakiye tutarsız biçimde bozulur. Birden fazla işçinin aynı paylaşılan veriye kontrolsüzce aynı anda dokunup sonucu bozmasına **Yarış Koşulu (Race Condition)** denir.\n\nBu kaosu önlemek için ortak verinin kapısına bir kilit koyarız: içeri bir işçi girdiğinde diğerleri kapıda sırasını bekler. Ancak kilitler bu sefer ikinci ve çok daha sinsi bir tuzak doğurur: eğer A işçisi birinci kaynağı kilitleyip ikinciyi beklerken, B işçisi ikinci kaynağı kilitleyip birinciyi beklemeye geçerse ikisi de elindekini bırakmaz ve sistem sonsuza kadar donar (**Deadlock / Kilitlenme**).\n\nDoğru eşzamanlılık kuralları olmadan çok çekirdekli işlemcilerin gerçek gücünden güvenle yararlanamazsın. Üstelik yarış koşulları her zaman değil, yalnızca yoğun üretim trafiğinde ayda bir kez tetiklenen, tekrar üretilmesi kâbus gibi hatalara dönüşür.\n\nBankacılık defterlerinden e-ticaret stok düşümlerine, çok oyunculu oyun sunucularından veritabanı motorlarına kadar aynı veriyi paylaşan her yazılım bu kurallar sayesinde tutarlı kalır.',
        en: 'Imagine a shared bank account holding 100 USD when two threads check the balance at the exact same microsecond and both withdraw 80 USD. Because neither worker saw the other’s update before reading the balance, both approve the withdrawal and silently corrupt the ledger—a classic **Race Condition**.\n\nTo prevent that chaos, engineers place a lock around shared state so only one worker enters at a time. Yet locks introduce a second, equally stubborn hazard: if Worker A grabs Resource 1 while waiting for Resource 2, and Worker B holds Resource 2 while waiting for Resource 1, neither can proceed or let go, freezing the program forever in a **Deadlock**.\n\nWithout disciplined concurrency rules, software cannot safely exploit modern multi-core processors. Worse, race conditions often surface only under rare production load spikes, creating elusive bugs that vanish the moment you attach a debugger.\n\nFrom payment ledgers and e-commerce inventory counters to multiplayer game servers and databases, every program sharing state across workers depends on clean synchronization to stay accurate.',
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
        tr: 'Paylaşılan durumu korumak için mühendisler üç temel senkronizasyon aracından yararlanır. **Mutex (Mutual Exclusion)** aynı anda yalnızca tek bir sahibin kritik bölgeye girmesine izin verir ve kilidi alan iş parçacığı bırakmak zorundadır. **Semafor (Semaphore)** ise sahiplik gerektirmeyen bir izin sayacıdır; aynı anda en fazla `N` işçinin örneğin bir veritabanı havuzunu kullanmasını sınırlar. Tek bir sayısal sayacı güncellemek içinse kilit kurmadan doğrudan donanımın bölünemez **Atomik İşlemlerine (`Compare-And-Swap — CAS`)** başvurulur.\n\nKilit kullanırken en korkulan senaryo olan **Deadlock**, yalnızca **Coffman’ın 4 koşulu** aynı anda gerçekleştiğinde doğar: kaynakların paylaşılamaz olması (*Mutual Exclusion*), bir işçinin elindekini tutarken yenisini beklemesi (*Hold and Wait*), kilitlerin zorla alınamaması (*No Preemption*) ve işçilerin birbirini halka şeklinde beklemesi (*Circular Wait*). Pratikte en sağlam savunma, sistemdeki tüm çoklu kilit alımlarında katı bir global **Kilit Sıralaması (Lock Ordering)** uygulayarak (örneğin her zaman küçük ID’li kilidi önce alıp büyüğü sonra almak) dairesel bekleme halkasını matematiksel olarak imkânsız kılmaktır.\n\nPerformans açısından ise uzun kritik bölgeler tüm CPU çekirdeklerini tek bir kilidin arkasında sıraya sokarak paralellikten kazanılacak hızı öldürür; bu tavan **Amdahl Yasası** olarak bilinir (bir programın seri kısmı hızlanmanın üst sınırını belirler). Ayrıca okuma-yazma oranının yüksek olduğu yapılarda herkesi sıraya sokan Mutex yerine aynı anda çok sayıda okuyucuya izin veren **RwLock (Read-Write Lock)** ya da veriyi parçalara ayırıp her parçaya ayrı kilit veren **Lock Striping** tekniği kullanılır.\n\nModern eşzamanlılık mimarileri çoğu zaman paylaşılan değiştirilebilir belleği tamamen azaltmayı hedefler. Go dilindeki **Channel** yapısı veya **Aktör Modeli (Actor Model)**, ortak değişkenleri kilitlemek yerine iş parçacıkları arasında kopyalanmış ya da sahipliği devredilmiş mesajlar göndererek veri yarışı ve kilitlenme riskini tasarım düzeyinde ortadan kaldırır; Rust dili ise sahiplik tipleriyle kilitsiz erişimi daha derleme aşamasında yasaklar.',
        en: 'Protecting shared state across threads relies on three core synchronization primitives. A **Mutex (Mutual Exclusion)** grants exclusive access to one owner at a time, requiring that exact thread to unlock it. A **Semaphore** is an unowned counting permit bounding up to `N` concurrent users (such as slots in a database pool). For single-word updates like counters, **Atomics** such as `Compare-And-Swap (CAS)` modify memory lock-free in one indivisible CPU instruction.\n\nWhen multiple locks interact, a **Deadlock** happens if and only if all four **Coffman conditions** hold at once: exclusive resources (*Mutual Exclusion*), holding one lock while waiting for another (*Hold and Wait*), no forced revocation (*No Preemption*), and a closed dependency loop (*Circular Wait*). The cleanest architectural defense breaks Circular Wait mathematically via global **Lock Ordering**—always acquiring locks in canonical ID order (e.g., lower account ID before higher account ID).\n\nEven without deadlocks, holding coarse locks too long forces multi-core CPUs into a single-file queue, hitting the scaling ceiling described by **Amdahl’s Law** (where the serial fraction caps total speedup). Scalable systems shrink critical sections to microseconds, partition locks across buckets (**Lock Striping**), or use an **RwLock (Read-Write Lock)** so many readers run concurrently when writes are rare.\n\nIncreasingly, modern runtimes avoid shared mutable memory altogether. Message-passing **Channels** (as in Go) and the **Actor Model** isolate state inside single owners that communicate by sending immutable messages, eliminating lock races by design—while languages like Rust bind data directly to its Mutex guard so unguarded access fails to compile.',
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
        tr: 'Aynı bilgisayarda iki farklı programı çalıştırdığında ikisi de kendi içinde birebir aynı sayısal bellek adreslerini kullanabilir, ancak biri asla diğerinin verisini okuyamaz ya da silemez. Üstelik 8 GB fiziksel belleğe sahip bir dizüstü bilgisayarda toplamda 12 GB bellek talep eden uygulamaları aynı anda açık tutabilirsin.\n\nBu düzeni **Sanal Bellek (Virtual Memory)** sağlar. Programlar fiziksel bellek yongalarındaki gerçek adresleri doğrudan görmez; bunun yerine işletim sistemi her programa kendine özel, kesintisiz ve tertemiz bir sanal adres haritası verir. Arka planda ise yalnızca o an gerçekten kullanılan veri parçaları dağınık boş fiziksel RAM yuvalarına yerleştirilir; uzun süre dokunulmayan atıl parçalar yer açmak için geçici olarak diske aktarılır.\n\nBu soyutlama olmasaydı bilgisayar kullanmak tam bir mayın tarlasına dönerdi: tek bir hatalı program komşusunun şifrelerini ezer, açık uygulamalar sürekli fiziksel RAM’de yan yana boş yer bulamadığı için çökerdi.\n\nBugün tarayıcı sekmelerinden veritabanı sunucularına kadar her program sanal belleğin sunduğu bu güvenli haritaya güvenir; böylece geliştiriciler makinedeki fiziksel RAM’in o an ne kadar parçalı olduğunu düşünmeden temiz bellek tahsisi yapabilir.',
        en: 'Two completely separate programs running on your laptop can use identical numeric pointer addresses inside their code without ever overwriting each other’s data. Even better, an 8 GB machine can keep applications open whose combined memory requests exceed 12 GB.\n\nThis works because applications never see raw physical memory chips directly. **Virtual Memory** hands each program its own private, tidy, continuous address map while the operating system quietly places actively needed chunks into whatever physical RAM slots happen to be free—and parks idle pieces temporarily on SSD when space gets tight.\n\nWithout virtual memory, running multiple apps safely would collapse: one buggy pointer could scribble over another program’s passwords, and apps would fail to launch whenever free physical RAM became fragmented into small gaps.\n\nEvery modern desktop app, browser tab, and cloud container relies on this invisible translation layer so code stays isolated, portable, and effortless to allocate.',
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
        tr: 'Sanal bellek, hem sanal adres alanını hem de fiziksel RAM’i sabit boyutlu bloklara bölerek çalışır: sanal taraftaki bloklara **Sayfa (Page**, genellikle **4 KB**), fiziksel RAM’dekine ise **Çerçeve (Frame)** denir. Her sürecin kendine ait bir **Sayfa Tablosu (Page Table)** vardır ve CPU içindeki özel donanım birimi **MMU (Memory Management Unit)**, her bellek okuma veya yazma komutunda sanal adresi anında fiziksel çerçeveye çevirir.\n\nModern 64-bit sistemlerde adres alanı devasa olduğundan sayfa tablosu RAM içinde 4 veya 5 seviyeli bir ağaç yapısında tutulur; her bellek erişiminde bu ağacı RAM’de yürümek (~80 nanosaniye) işlemciyi aşırı yavaşlatırdı. Bu yüzden işlemciler en sık çevrilen son adresleri yonganın içinde tutan ultra hızlı bir önbellek olan **TLB (Translation Lookaside Buffer — ~1 nanosaniye)** birimini barındırır. Eğer erişilen sayfa henüz RAM’de eşlenmemişse donanım **Page Fault (Sayfa Hatası)** kesmesi üretir.\n\nBir Page Fault her zaman gerçek bir hata değildir; çekirdek bu kesmeyi yakalayıp duruma bakar. Eğer sayfa aslında geçerliyse ancak tembel bellek tahsisi (`malloc` sonrası ilk yazma) nedeniyle henüz fiziksel çerçeve bağlanmamışsa çekirdek anında RAM’den boş çerçeve verir (**Minor Fault**). Sayfa daha önce yer açmak için diske (**Swap**) atılmışsa çekirdek iş parçacığını durdurup 4 KB’lık bloğu SSD’den geri yükler (**Major Fault**). Eğer adres sürece hiç ait değilse veya yazma izni yoksa çekirdek programı `SIGSEGV` (**Segmentation Fault**) sinyaliyle sonlandırır.\n\nSanal sayfalama aynı zamanda yüksek performanslı iki tekniğin temelidir: **`fork()`** ile çalışan Redis `BGSAVE` gibi sistemlerde belleği kopyalamadan paylaşan **Copy-on-Write (CoW)** ve dosyaları ek okuma tamponu olmadan doğrudan sanal adrese bağlayan **`mmap()`**. Ancak aktif çalışan veri kümesi fiziksel RAM’i aşıp sistem sürekli Swap ile RAM arasında sayfa taşırsa (**Thrashing**), bellek hızı disk hızına düşerek gecikmeleri binlerce kat kötüleştirir.',
        en: 'Virtual memory divides both virtual address spaces and physical RAM into fixed-size blocks: virtual blocks are called **Pages** (typically **4 KB**) and physical RAM slots are **Frames**. Each process owns an isolated **Page Table**, and the CPU’s **Memory Management Unit (MMU)** translates every pointer dereference into a physical frame in silicon while enforcing read, write, and execute permissions.\n\nBecause 64-bit address spaces are far too sparse for a single flat array, page tables form a 4- or 5-level tree in RAM. Walking that tree in main memory on every instruction (~80 nanoseconds) would cripple execution, so CPUs embed a tiny on-chip shortcut cache called the **TLB (Translation Lookaside Buffer)** that resolves hot translations in ~1 nanosecond. When a needed page lacks a mapped RAM frame, the MMU triggers a **Page Fault**.\n\nNot every Page Fault is an error—the kernel inspects the fault and picks one of three paths. For lazy memory allocations (such as writing to newly `malloc`’d pages) or pages already sitting in the OS file cache, the kernel wires up a RAM frame instantly (**Minor Fault**). If the page was evicted to disk **Swap**, the thread blocks while reading 4 KB back from SSD (**Major Fault**). Only illegal or unmapped pointers kill the process with `SIGSEGV` (**Segmentation Fault**).\n\nPage tables also unlock two high-leverage techniques: **Copy-on-Write (`fork()`)**, which lets Redis `BGSAVE` snapshot gigabytes by sharing pages read-only until modified, and **`mmap()`**, which maps files straight into virtual pointers without extra user-space copies. Conversely, when active working memory exceeds physical RAM and forces constant disk Swap round-trips (**Thrashing**), throughput collapses by orders of magnitude.',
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
        tr: 'Yazılımcıların en meşhur sorunu "Benim bilgisayarımda çalışıyordu ama sunucuda patladı" durumudur; çünkü bir uygulama yalnızca kendi kaynak kodundan değil, kurulu dil sürümünden, sistem kütüphanelerinden ve ortam değişkenlerinden de doğrudan etkilenir. Eskiden bu uyumsuzluğu aşmak için her uygulama adına sıfırdan ayrı bir işletim sistemi başlatan **Sanal Makineler (VM)** kullanılırdı—fakat bu yöntem gigabaytlarca bellek tüketiyor ve açılması dakikalar alıyordu.\n\n**Konteynerler (Docker)**, her uygulama için ikinci bir işletim sistemi kurmak yerine mevcut ana makine çekirdeğini güvenle paylaşır. Uygulamayı tüm kütüphaneleri ve bağımlılıklarıyla hafif bir pakete koyar; işletim sisteminin izolasyon özelliklerini kullanarak ona kendi özel dosya görünümünü, sanal ağını ve kaynak tavanını verir.\n\nBu sayede bir servis gereksiz işletim sistemi yükü taşımadan milisaniyeler içinde ayağa kalkar ve geliştiricinin dizüstü bilgisayarından bulut sunucu kümelerine kadar her yerde birebir aynı davranışı sergiler.\n\nGünümüzde mikroservis mimarileri, otomatik test hatları (CI/CD) ve Kubernetes kümeleri uygulamaları güvenle paketleyip saniyeler içinde ölçeklemek için bu hafif kutulama modeline dayanır.',
        en: '"It worked on my machine!" happens because applications depend on far more than their own source code—they rely on exact runtime versions, shared C libraries, and environment configurations. Historically, **Virtual Machines (VMs)** solved this by booting a complete guest operating system per app, burning gigabytes of RAM and taking tens of seconds to start.\n\n**Containers (Docker)** skip booting a second OS altogether. They share the host machine’s kernel while bundling each app and all its dependencies inside a lightweight, reproducible package—complete with its own private filesystem view, virtual network interface, and strict resource limits.\n\nWithout carrying redundant guest OS overhead, containers start in milliseconds and behave identically across a developer’s laptop, automated test runners, and massive production clusters.\n\nToday, microservices, CI/CD build pipelines, and Kubernetes orchestration rely on containers to ship software predictably and pack far more workloads onto every cloud server.',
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
        tr: 'Konteynerler donanım öykünmesi yapan sanal makineler değildir; doğrudan Linux çekirdeğindeki iki yerleşik mekanizmanın birleşimiyle oluşurlar. **Namespaces** bir sürecin *neyi görebileceğini* sınırlar (`pid` özel süreç ağacı, `net` sanal ağ arayüzü ve portlar, `mnt` dosya bağlama noktaları, `uts` hostname ve `user` kullanıcı kimliği). **`cgroups` (Control Groups)** ise o sürecin *ne kadar fiziksel kaynak tüketebileceğini* zorlar (sert RAM tavanı ve CPU zaman kotası).\n\nKonteyner imajları **OverlayFS** gibi birleşik katmanlı dosya sistemleri sayesinde ortak salt-okunur taban katmanlarını diskte tek kopya olarak paylaşır. Bir konteyner başlatıldığında çalışma zamanı (`containerd` veya `runc`) bu katmanların üzerine ince yazılabilir bir **Copy-on-Write** katmanı bağlar, `pivot_root` ile kök dizini değiştirir ve ayrı bir misafir çekirdeği önyükleyen **Hypervisor (KVM/Xen)** sanal makinelerinin aksine doğrudan host çekirdeğinde `PID 1` süreci olarak çalışmaya başlar.\n\nBu mimari farkı milisaniyelik açılış süresi ve çok yüksek sunucu yoğunluğu getirir; ancak tüm konteynerlerin aynı host çekirdeğini paylaşması önemli bir güvenlik dengesi doğurur. Eğer güvenilmeyen üçüncü parti kodlar çalıştırılıyorsa bir çekirdek açığı teorik olarak izolasyonu aşma riski taşır; ayrıca aynı makinede Windows konteyneri ile Linux konteyneri çalıştırmak ayrı çekirdek gerektirir.\n\nAWS Lambda gibi çoklu kiracılı (**multi-tenant**) sunucusuz platformlar bu yüzden iki dünyanın ortasında buluşan **Firecracker microVM** mimarisini kullanır: her fonksiyon için **KVM** donanım sanallaştırmasıyla ayrı mini çekirdek başlatırken gereksiz eski aygıt öykünmelerini atıp saniyenin altında açılış hızına ulaşır.',
        en: 'Containers do not emulate hardware; they combine two native Linux kernel mechanisms on top of the shared host kernel. **Namespaces** isolate what a process can *see*—giving it its own `pid` process tree, `net` virtual network stack, `mnt` filesystem mounts, `uts` hostname, and `user` ID map—while **`cgroups` (Control Groups)** enforce what it can *consume* via strict RAM ceilings and CPU time quotas.\n\nTo avoid duplicating gigabytes of base files across every instance, container images stack shared read-only layers using a union filesystem like **OverlayFS**. At launch, a container runtime (`containerd` / `runc`) mounts one thin writable **Copy-on-Write** layer on top, switches the root directory with `pivot_root`, and launches the app as `PID 1` straight on the host kernel—skipping the full guest-kernel boot required by **KVM** or **Xen** hypervisor Virtual Machines.\n\nThat shared-kernel design delivers millisecond startup and dense microservice packing, yet creates a clear security tradeoff compared to hardware virtualization. Because every container issues syscalls to the same host kernel, untrusted multi-tenant workloads face a broader attack surface—and you cannot natively run a Windows kernel app inside a Linux container without virtualization.\n\nServerless platforms like AWS Lambda bridge this gap with **Firecracker microVMs**: by stripping legacy BIOS/device emulation down to bare essentials, Firecracker spins up true **KVM** hardware-isolated guest kernels in roughly a hundred milliseconds.',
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

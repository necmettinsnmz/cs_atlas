import type { ConceptNode } from '../../types/atlas';

export const ARCHITECTURE_NODES: ConceptNode[] = [
  {
    id: 'architecture',
    parentId: 'root',
    pillarId: 'architecture',
    depth: 1,
    title: {
      tr: 'Bilgisayar Mimarisi & Donanım (Architecture)',
      en: 'Computer Architecture & Hardware',
    },
    shortSummary: {
      tr: '0 ve 1 elektrik sinyallerinin mantık kapıları, işlemci çekirdekleri ve bellekle nasıl gerçeğe dönüştüğü.',
      en: 'How electrical 0s and 1s become logic gates, CPU pipelines, memory caches, and parallel silicon.',
    },
    tags: ['architecture', 'donanım', 'hardware', 'cpu', 'gpu', 'ram', 'bit'],
    intuition: {
      explanation: {
        tr: 'Yazılım soyut bir tariftir; ama o tarifi gerçekten pişiren mutfak donanımdır. Bir tuşa bastığında mikroskopik milyarlarca elektrik anahtarının (transistör) nasıl saniyede milyarlarca kez açılıp kapanarak ekranı çizdiğini bu dal anlatır.',
        en: 'Software is just a recipe; hardware is the kitchen that actually cooks it. This pillar reveals how billions of microscopic electrical switches (transistors) flip billions of times a second to run your code.',
      },
      analogy: {
        title: { tr: 'Şef ve Mutfak Düzeni', en: 'Chef & Kitchen Layout' },
        story: {
          tr: 'CPU baş şef, L1 Cache elinin altındaki baharatlık, RAM buzdolabı, SSD ise bodrumdaki kilerdir. İyi bir yazılımcı şefin sürekli bodruma inmemesi için mutfağı iyi bilen kişidir.',
          en: 'The CPU is the chef, L1 Cache is the spice rack, RAM is the fridge, and the SSD is the basement pantry. Great engineers write code that keeps ingredients within arm’s reach.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Von Neumann mimarisi, komut boru hatları (pipelining), dallanma tahmini (branch prediction), çok seviyeli önbellek (L1/L2/L3) ve SIMD/GPU vektör paralelliği modern performans mühendisliğinin temelidir.',
        en: 'Von Neumann architecture, instruction pipelining, branch prediction, multi-level cache hierarchies, and SIMD/GPU parallelism drive modern performance engineering.',
      },
      tradeoffs: {
        tr: 'CPU tek işi ultra düşük gecikmeyle (latency) yapar; GPU ise tek tek yavaş ama binlerce işi aynı anda (throughput) yapar.',
        en: 'CPUs optimize for low latency on complex sequential tasks; GPUs maximize massive throughput across thousands of simple parallel lanes.',
      },
      pitfall: {
        tr: 'Donanım önbellek satırlarını (cache lines) görmezden gelen veri yapıları, kağıt üzerinde aynı Big-O’ya sahip olsalar bile 10-50 kat yavaş çalışabilir.',
        en: 'Cache-unfriendly memory layouts can run 10–50x slower than cache-friendly layouts with identical Big-O.',
      },
    },
    examples: [
      {
        name: 'Apple Silicon (M-Series)',
        category: 'Unified Memory SoC',
        usage: {
          tr: 'CPU, GPU ve Neural Engine aynı yüksek hızlı RAM havuzunu kopyalamadan paylaşır.',
          en: 'CPU, GPU, and Neural Engine share one unified high-bandwidth memory pool with zero copies.',
        },
      },
      {
        name: 'NVIDIA CUDA GPUs',
        category: 'AI & Compute',
        usage: {
          tr: 'Binlerce çekirdekle matris çarpımlarını paralel yaparak yapay zeka eğitimini mümkün kılar.',
          en: 'Executes massive parallel matrix multiplications across thousands of cores for AI training.',
        },
      },
    ],
    prerequisites: ['root'],
    crossLinks: [
      {
        targetId: 'kernel-syscalls',
        relation: { tr: 'Donanım kesmeleri ve bellek koruması OS çekirdeğini destekler', en: 'Hardware interrupts & privilege rings protect the OS kernel' },
      },
    ],
  },
  {
    id: 'digital-logic',
    parentId: 'architecture',
    pillarId: 'architecture',
    depth: 2,
    title: {
      tr: 'Sayısal Mantık, Bitler & İkili Sistem (Binary)',
      en: 'Digital Logic, Bits & Binary',
    },
    shortSummary: {
      tr: 'Elektrik var/yok durumundan mantık kapılarına, oradan toplama yapan devrelere uzanan temel.',
      en: 'Building logic gates, arithmetic adders, and memory cells from raw 0/1 voltage levels.',
    },
    tags: ['binary', 'bit', 'byte', 'transistor', 'logic gates', 'and', 'or', 'xor', 'ikili sistem'],
    intuition: {
      explanation: {
        tr: 'Bilgisayar neden 10’luk sistem yerine 2’lik (0 ve 1) kullanır? Çünkü bir kabloda "0 volt (kapalı)" ile "yüksek volt (açık)" arasındaki farkı ayırt etmek hatasız ve ucuzdur. Bu 0/1’leri `AND`, `OR`, `NOT` anahtarlarına bağlayarak toplama yapabilen bir makine inşa edebilirsin!',
        en: 'Why binary instead of base-10? Because telling "no voltage (0)" from "high voltage (1)" on a wire is rock-solid and fast. Wiring simple `AND`, `OR`, `NOT` gates together lets electricity perform math.',
      },
      analogy: {
        title: { tr: 'İki Şalterli Lamba Devresi', en: 'Two Light Switches in Series' },
        story: {
          tr: 'İki şalteri arka arkaya bağlarsan lambanın yanması için ikisinin de açık olması gerekir—işte sana bir `AND` kapısı! Yan yana (paralel) bağlarsan birinin açık olması yeter—işte `OR` kapısı!',
          en: 'Wire two switches in series and both must be ON to light the bulb—an `AND` gate. Wire them side-by-side and either one works—an `OR` gate!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Milyarlarca CMOS transistör birleşerek birleşik mantığı (ALU - toplama/karşılaştırma) ve saat sinyaline bağlı ardışık mantığı (Flip-Flop / Register - 1 bitlik hafıza) oluşturur. Negatif sayılar Two’s Complement, ondalıklı sayılar IEEE 754 standardıyla kodlanır.',
        en: 'Billions of CMOS transistors combine into combinational logic (ALUs) and clocked sequential logic (Flip-Flops/Registers). Negatives use Two’s Complement; decimals use IEEE 754 floating point.',
      },
      tradeoffs: {
        tr: 'Floating-point (IEEE 754) çok geniş aralığı az bite sığdırır ama kesinlik kaybı yaşar (`0.1 + 0.2 !== 0.3`).',
        en: 'IEEE 754 floats cover huge ranges in 64 bits at the cost of tiny rounding errors (`0.1 + 0.2 !== 0.3`).',
      },
      pitfall: {
        tr: 'Para ve finansal hesaplamalarda `float`/`double` kullanmak kuruş kaymasına yol açar; her zaman tam sayı (kuruş/cent) veya `Decimal` kullanılmalıdır.',
        en: 'Using `float` for money causes rounding drift; always store exact integer cents or `Decimal` types.',
      },
    },
    examples: [
      {
        name: 'Bitmask Permissions (chmod 755)',
        category: 'Systems',
        usage: {
          tr: 'Linux dosya izinlerini (Read=4, Write=2, Execute=1) tek bir baytın bitleriyle saklar.',
          en: 'Encodes Linux file permissions (Read=4, Write=2, Execute=1) in compact bit flags.',
        },
      },
      {
        name: 'UTF-8 Encoding',
        category: 'Text Representation',
        usage: {
          tr: 'Tüm dünya dillerini ve emojileri geriye uyumlu değişken uzunluklu bit dizilerine çevirir.',
          en: 'Encodes every alphabet and emoji into variable-length, ASCII-compatible byte sequences.',
        },
      },
    ],
    prerequisites: ['discrete-math', 'architecture'],
    crossLinks: [
      {
        targetId: 'discrete-math',
        relation: { tr: 'Devre kapıları Boolean cebrinin fiziksel halidir', en: 'Silicon gates physically realize boolean algebra' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'bits', label: { tr: 'Voltaj (0 / 1)', en: 'Voltage (0 / 1)' } },
        { id: 'gates', label: { tr: 'Mantık Kapıları', en: 'Logic Gates' } },
        { id: 'alu', label: { tr: 'Toplayıcı (ALU)', en: 'Adder (ALU)' } },
        { id: 'reg', label: { tr: 'Flip-Flop (Hafıza)', en: 'Flip-Flop (Memory)' } },
      ],
      edges: [
        { id: 'l1', from: 'bits', to: 'gates' },
        { id: 'l2', from: 'gates', to: 'alu' },
        { id: 'l3', from: 'gates', to: 'reg' },
      ],
      steps: [
        {
          label: { tr: '1. İkili Sinyal', en: '1. Binary Signal' },
          description: { tr: 'Transistörler akımı açıp kapatarak net 0 ve 1 üretir.', en: 'Transistors switch current on/off to represent clean 0s and 1s.' },
          activeNodeIds: ['bits'],
        },
        {
          label: { tr: '2. Kapılar', en: '2. Logic Gates' },
          description: { tr: 'AND, OR, XOR ve NOT kapıları elektrikten karar mekanizması kurar.', en: 'AND, OR, XOR, and NOT gates form basic decision building blocks.' },
          activeNodeIds: ['gates'],
          activeEdgeIds: ['l1'],
        },
        {
          label: { tr: '3. İşlem & Hafıza', en: '3. Math & State' },
          description: { tr: 'Kapılar birleşince hem matematik yapan ALU hem veriyi tutan Register ortaya çıkar.', en: 'Combining gates creates both ALUs that compute and Flip-Flops that remember bits.' },
          activeNodeIds: ['alu', 'reg'],
          activeEdgeIds: ['l2', 'l3'],
        },
      ],
    },
  },
  {
    id: 'cpu-pipeline',
    parentId: 'architecture',
    pillarId: 'architecture',
    depth: 2,
    title: {
      tr: 'CPU & Komut Döngüsü (Fetch-Decode-Execute)',
      en: 'CPU & Fetch-Decode-Execute Cycle',
    },
    shortSummary: {
      tr: 'İşlemcinin RAM’den bir komutu alıp çözmesi, hesaplaması ve sonucu yazması döngüsü.',
      en: 'How a processor fetches an instruction from memory, decodes it, executes it, and writes back.',
    },
    tags: ['cpu', 'fetch', 'decode', 'execute', 'pipeline', 'alu', 'register', 'clock'],
    intuition: {
      explanation: {
        tr: 'Bir işlemci aslında inanılmaz hızlı ama çok basit bir döngüde yaşar: sıradaki komutu al (**Fetch**), ne istediğini anla (**Decode**), hesapla (**Execute**), sonucu kutuya koy (**Writeback**). Modern CPU’lar bunu çamaşırhane gibi boru hattına (Pipeline) sokar: biri yıkanırken diğeri kurutulur!',
        en: 'A processor lives in a relentless 4-step loop: **Fetch** the next instruction, **Decode** what it means, **Execute** it, and **Writeback** the result. Modern CPUs overlap these steps like a factory line (Pipelining).',
      },
      analogy: {
        title: { tr: 'Çamaşırhane Boru Hattı (Pipelining)', en: 'Laundry Assembly Line' },
        story: {
          tr: '4 sepet çamaşırın varsa ilk sepetin kurumasını bekleyip sonra ikinciyi yıkamazsın. Birinci kurutucuya girerken ikinciyi yıkamaya atarsın; böylece her saat başı temiz çamaşır çıkar.',
          en: 'With 4 loads of laundry, you don’t wait for load #1 to be folded before starting load #2 in the washer. Overlapping stages keeps output flowing every cycle.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Program Counter (PC) sıradaki komut adresini tutar. Instruction Register (IR) komutu alır, Control Unit çözer, ALU ise genel amaçlı Register’lar üzerinde işlem yapar. Pipelining + Superscalar yürütme + Branch Prediction ile saat döngüsü başına birden fazla komut tamamlanır.',
        en: 'The Program Counter (PC) points to the next instruction; IR holds it; Control Unit decodes it; ALU operates on Registers. Pipelining, superscalar issue, and branch prediction achieve IPC > 1.',
      },
      complexityOrMetrics: {
        tr: 'Tipik 4 GHz CPU: 1 saat döngüsü = 0.25 nanosaniye (ışık bu sürede sadece 7.5 cm yol alır!)',
        en: 'At 4 GHz, 1 clock cycle = 0.25 ns (light travels only 7.5 cm in one cycle!)',
      },
      tradeoffs: {
        tr: 'Derin boru hatları saat hızını (GHz) artırır ama `if/else` tahmini yanlış çıkarsa (Branch Misprediction) boru hattındaki tüm yarım işler çöpe atılır.',
        en: 'Deeper pipelines enable higher GHz clocks, but a mispredicted `if/else` branch flushes dozens of in-flight instructions.',
      },
      pitfall: {
        tr: 'Çok rastgele ve öngörülemez `if` dallanmaları (branching) içeren döngüler CPU branch predictor’ını şaşırtıp ciddi hız kaybı yaratır.',
        en: 'Unpredictable branches inside hot loops defeat CPU branch prediction and stall pipelines.',
      },
    },
    examples: [
      {
        name: 'Apple M4 / AMD Zen 5',
        category: 'Modern CPUs',
        usage: {
          tr: 'Out-of-order execution ve 15+ aşamalı boru hatlarıyla tek çekirdekte devasa hız sunar.',
          en: 'Combines out-of-order execution and deep pipelines for high single-thread performance.',
        },
      },
      {
        name: 'Branchless Sorting',
        category: 'Performance Engineering',
        usage: {
          tr: 'Yüksek frekanslı veri işleme sistemlerinde `if` yerine koşullu taşıma (CMOV) kullanır.',
          en: 'Replaces unpredictable `if` branches with conditional move (`CMOV`) instructions in hot code.',
        },
      },
    ],
    prerequisites: ['digital-logic'],
    crossLinks: [
      {
        targetId: 'memory-hierarchy',
        relation: { tr: 'CPU komutları L1 Cache üzerinden çeker', en: 'CPU fetches instructions & data through L1/L2 caches' },
      },
    ],
    visual: {
      type: 'simulator',
      simulatorId: 'cpu-cycle',
    },
  },
  {
    id: 'memory-hierarchy',
    parentId: 'architecture',
    pillarId: 'architecture',
    depth: 2,
    title: {
      tr: 'Bellek Hiyerarşisi (Cache, RAM, SSD)',
      en: 'Memory Hierarchy (Cache, RAM, SSD)',
    },
    shortSummary: {
      tr: 'Hızlı olan küçüktür, büyük olan yavaştır: CPU’yu bekletmemek için kurulan kademeli bellek piramidi.',
      en: 'Fast memory is tiny and expensive; huge memory is slow—so hardware stacks them in tiers.',
    },
    tags: ['cache', 'l1', 'l2', 'l3', 'ram', 'ssd', 'nvme', 'latency', 'cache miss'],
    intuition: {
      explanation: {
        tr: 'Neden bilgisayarın tüm diskini CPU Register hızında yapmıyoruz? Çünkü hem çok pahalı hem fiziksel olarak çipe sığmaz! Bunun yerine veriyi kullanım sıklığına göre katmanlara koyarız: sık kullanılanlar çip içindeki minik **L1/L2 Cache**’te, aktif programlar **RAM**’de, her şey **SSD**’de durur.',
        en: 'Why not make a 2TB CPU cache? Physics and cost! Instead, hardware layers storage by speed and size: hot bytes sit in tiny on-chip **L1/L2 Cache**, running apps sit in **RAM**, and cold files live on **SSD**.',
      },
      analogy: {
        title: { tr: 'Saniye vs Dakika vs Gün Ölçeği', en: '1 Second vs 2 Minutes vs Days' },
        story: {
          tr: 'CPU’nun L1 Cache’e uzanması **1 saniye** süren bir işlem gibiyse: RAM’den veri istemek **3 dakika** yürümek, NVMe SSD’ye gitmek ise **2 gün** yolculuk yapmak gibidir! CPU RAM’i beklerken yüzlerce döngü boş oturur.',
          en: 'If reading L1 Cache takes **1 second** at human scale, reading RAM feels like a **3-minute** walk, and hitting an SSD feels like a **2-day** road trip!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Temporal Locality (az önce kullandığını yakında tekrar kullanırsın) ve Spatial Locality (kullandığın adresin yanındakini de istersin — 64-byte Cache Line) prensipleri sayesinde cache hit oranı %95’lerin üzerine çıkar.',
        en: 'Temporal Locality (reusing recent items) and Spatial Locality (fetching whole 64-byte cache lines together) keep cache hit rates above 95%.',
      },
      complexityOrMetrics: {
        tr: 'L1 Cache: ~1 ns | L2: ~4 ns | L3: ~15 ns | RAM: ~80 ns | NVMe SSD: ~50,000 ns',
        en: 'L1 Cache: ~1 ns | L2: ~4 ns | L3: ~15 ns | RAM: ~80 ns | NVMe SSD: ~50,000 ns',
      },
      tradeoffs: {
        tr: 'Çok çekirdekli CPU’larda iki çekirdek aynı 64-byte cache satırındaki iki farklı değişkeni güncellerse (False Sharing), donanım sürekli cache’i geçersiz kılıp performansı düşürür.',
        en: 'When two cores update different variables sharing one 64-byte cache line (False Sharing), cache coherency traffic kills speed.',
      },
      pitfall: {
        tr: 'Bellekte rastgele zıplayan pointer yapıları (büyük nesne referans dizileri) her erişimde Cache Miss yaratarak CPU gücünün %90’ını boşa bekletir.',
        en: 'Pointer-heavy layouts cause constant Cache Misses, leaving CPU execution units stalled ~90% of the time.',
      },
    },
    examples: [
      {
        name: 'Game Engines (ECS)',
        category: 'Data-Oriented Design',
        usage: {
          tr: 'Oyun motorları nesneleri tek tek class yapmak yerine pozisyonları düz dizide tutarak Cache Hit’i maksimize eder.',
          en: 'Entity Component Systems pack component arrays contiguously so CPU caches fly.',
        },
      },
      {
        name: 'OS Page Cache',
        category: 'Operating System',
        usage: {
          tr: 'Linux boş RAM’i disk dosyalarını önbelleklemek için kullanarak SSD okuma sayısını düşürür.',
          en: 'Linux repurposes free RAM as a disk page cache so repeated file reads skip the SSD.',
        },
      },
    ],
    prerequisites: ['cpu-pipeline'],
    crossLinks: [
      {
        targetId: 'arrays-linked-lists',
        relation: { tr: 'Diziler 64-byte cache satırlarını tam verimli doldurur', en: 'Contiguous arrays exploit 64-byte cache lines' },
      },
      {
        targetId: 'virtual-memory',
        relation: { tr: 'RAM ve SSD arasında sayfalama (paging) köprüsü kurulur', en: 'OS paging bridges RAM and SSD seamlessly' },
      },
    ],
    visual: {
      type: 'flow',
      nodes: [
        { id: 'reg', label: { tr: 'Registers (~0.3 ns)', en: 'Registers (~0.3 ns)' } },
        { id: 'l1', label: { tr: 'L1/L2 Cache (~1-4 ns)', en: 'L1/L2 Cache (~1-4 ns)' } },
        { id: 'ram', label: { tr: 'RAM (~80 ns)', en: 'RAM (~80 ns)' } },
        { id: 'ssd', label: { tr: 'NVMe SSD (~50 µs)', en: 'NVMe SSD (~50 µs)' } },
      ],
      edges: [
        { id: 'm1', from: 'reg', to: 'l1', label: { tr: 'KB', en: 'KB' } },
        { id: 'm2', from: 'l1', to: 'ram', label: { tr: 'MB -> GB', en: 'MB -> GB' } },
        { id: 'm3', from: 'ram', to: 'ssd', label: { tr: 'GB -> TB', en: 'GB -> TB' } },
      ],
      steps: [
        {
          label: { tr: '1. En Yakın', en: '1. Fastest Tier' },
          description: { tr: 'İşlenen sayı doğrudan CPU’nun içindeki Register’da durur.', en: 'Active operands sit inside CPU Registers.' },
          activeNodeIds: ['reg'],
        },
        {
          label: { tr: '2. Çip İçi Önbellek', en: '2. On-Chip Cache' },
          description: { tr: 'Cache Hit olursa veri RAM’e gitmeden 1-4 nanosaniyede gelir.', en: 'On a Cache Hit, data arrives in 1–4 nanoseconds without touching RAM.' },
          activeNodeIds: ['l1'],
          activeEdgeIds: ['m1'],
        },
        {
          label: { tr: '3. Ana Bellek & Disk', en: '3. RAM & Persistent Disk' },
          description: { tr: 'Cache Miss olunca RAM’e, RAM’de yoksa binlerce kat yavaş SSD’ye inilir.', en: 'A Cache Miss hits RAM (~80ns); a Page Fault falls all the way to SSD (~50,000ns).' },
          activeNodeIds: ['ram', 'ssd'],
          activeEdgeIds: ['m2', 'm3'],
        },
      ],
    },
  },
  {
    id: 'assembly-isa',
    parentId: 'architecture',
    pillarId: 'architecture',
    depth: 2,
    title: {
      tr: 'Assembly & Komut Seti (ISA: x86 vs ARM)',
      en: 'Assembly & Instruction Set (x86 vs ARM)',
    },
    shortSummary: {
      tr: 'Yazılım ile donanım arasındaki resmi sözleşme: CPU’nun bildiği ham kelimeler.',
      en: 'The official contract between software and silicon: the raw instructions a CPU understands.',
    },
    tags: ['assembly', 'isa', 'x86', 'arm', 'risc-v', 'machine code', 'simd'],
    intuition: {
      explanation: {
        tr: 'C veya Rust yazdığında derleyici onu işlemcinin kendi alfabesine çevirir. **ISA (Komut Seti Mimarisi)** işlemcinin anlayabildiği kelimeler listesidir (`ADD`, `MOV`, `JMP`). **Assembly** ise bu ham 0/1 makine kodlarının insanlar okuyabilsin diye harfe dökülmüş halidir.',
        en: 'When you compile C or Rust, it turns into the CPU’s native vocabulary. The **ISA (Instruction Set Architecture)** is that vocabulary contract (`ADD`, `MOV`, `JMP`), and **Assembly** is its human-readable form.',
      },
      analogy: {
        title: { tr: 'Otomobil Pedalları (Sözleşme)', en: 'Standard Car Pedals (Contract)' },
        story: {
          tr: 'Farklı fabrikalar motoru farklı üretebilir ama sürücü için gaz-fren-direksiyon düzeni aynıdır (ISA). Yazılımcı da Intel veya AMD çipinin iç tasarımını bilmeden aynı x86 ISA sözleşmesine göre kod derler.',
          en: 'Two carmakers build totally different engines inside, yet both obey the same pedal & steering contract (ISA). Software targets the ISA without needing to know every silicon wiring detail.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**CISC (x86-64)** karmaşık ve değişken uzunluklu komutlar sunarken **RISC (ARM64, RISC-V)** sabit uzunluklu sade Load/Store komutlarıyla daha az güç tüketir. SIMD komutları (AVX, NEON) tek komutla 4-16 sayıyı birden toplar.',
        en: '**CISC (x86-64)** uses rich variable-length instructions; **RISC (ARM64, RISC-V)** favors fixed-length Load/Store ops for higher power efficiency. SIMD instructions (AVX/NEON) process vectors of 4–16 values in one cycle.',
      },
      tradeoffs: {
        tr: 'x86 eski yazılımlarla geriye uyumlulukta ve yüksek TDP masaüstü/sunucuda güçlüdür; ARM/RISC-V ise watt başına performansta (mobil ve bulut veri merkezleri) öndedir.',
        en: 'x86 excels at legacy compatibility and raw wattage; ARM & RISC-V dominate performance-per-watt across mobile and modern cloud servers.',
      },
      pitfall: {
        tr: 'ARM (Mac M-serisi) makinede derlenen bir Docker imajını doğrudan x86-64 Linux sunucuya atmak "exec format error" hatasıyla çöker (multi-arch build gerekir).',
        en: 'Pushing an ARM64 Docker image built on Apple Silicon straight to an x86-64 server fails with `exec format error`.',
      },
    },
    examples: [
      {
        name: 'AWS Graviton (ARM64)',
        category: 'Cloud Compute',
        usage: {
          tr: 'Bulut sunucularda x86’ya kıyasla daha düşük elektrik ve fiyatla yüksek çekirdek yoğunluğu sağlar.',
          en: 'Powers energy-efficient ARM64 cloud instances with better price/performance.',
        },
      },
      {
        name: 'FFmpeg / PyTorch SIMD',
        category: 'Media & AI',
        usage: {
          tr: 'Video kodlama ve tensör işlemlerini el yazması AVX2/NEON Assembly ile hızlandırır.',
          en: 'Uses hand-tuned AVX2/NEON SIMD assembly to accelerate video codecs and tensor math.',
        },
      },
    ],
    prerequisites: ['cpu-pipeline'],
    crossLinks: [
      {
        targetId: 'compilers',
        relation: { tr: 'Derleyici backend’i hedef ISA’ya göre makine kodu üretir', en: 'Compiler backends target a specific ISA (x86/ARM)' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'x86-64 (CISC Mirası)', en: 'x86-64 (CISC Heritage)' },
      rightTitle: { tr: 'ARM64 / RISC-V (RISC)', en: 'ARM64 / RISC-V (RISC)' },
      rows: [
        {
          aspect: { tr: 'Komut Yapısı', en: 'Instruction Format' },
          left: { tr: 'Değişken uzunlukta, karmaşık komutlar', en: 'Variable-length, memory-operand ops' },
          right: { tr: 'Sabit uzunlukta, sade Load/Store komutları', en: 'Fixed-length, clean Load/Store ops' },
        },
        {
          aspect: { tr: 'Güç Verimliliği', en: 'Power Efficiency' },
          left: { tr: 'Komut çözücü (decoder) ekstra enerji yakar', en: 'Complex decoder uses extra power' },
          right: { tr: 'Çok düşük güç tüketimi, yüksek verimlilik', en: 'Ultra high performance-per-watt' },
        },
        {
          aspect: { tr: 'Yaygın Alan', en: 'Dominant Domain' },
          left: { tr: 'PC oyunculuğu, klasik veri merkezleri', en: 'Gaming PCs, legacy data centers' },
          right: { tr: 'Telefonlar, Apple M-serisi, yeni bulut sunucuları', en: 'Smartphones, Apple Silicon, Graviton cloud' },
        },
      ],
    },
  },
  {
    id: 'gpu-parallelism',
    parentId: 'architecture',
    pillarId: 'architecture',
    depth: 2,
    title: {
      tr: 'GPU & Kitlesel Paralellik (Parallel Computing)',
      en: 'GPUs & Massive Parallelism',
    },
    shortSummary: {
      tr: 'Tek bir dahi yerine binlerce basit işçiyi aynı anda çalıştırarak görüntü ve yapay zekayı hızlandırma.',
      en: 'Trading a few genius cores for thousands of tiny workers running in lockstep for graphics & AI.',
    },
    tags: ['gpu', 'cuda', 'parallel', 'simd', 'matrix', 'ai', 'shader', 'paralel'],
    intuition: {
      explanation: {
        tr: 'Bir ekrandaki 2 milyon pikselin rengini hesaplamak veya dev bir yapay zeka matrisini çarpmak için her piksel aynı formülü uygular. CPU bunu birkaç dev çekirdekle sırayla yapmaya çalışırken, **GPU** çipin neredeyse tamamını binlerce minik matematik işçisiyle doldurur.',
        en: 'Shading 2 million pixels or multiplying giant AI matrices runs the exact same formula across millions of numbers. Instead of a few giant CPU cores, a **GPU** packs silicon with thousands of tiny math cores.',
      },
      analogy: {
        title: { tr: 'Ferrari vs 1000 Kargo Bisikleti', en: '1 Ferrari vs 1,000 Delivery Vans' },
        story: {
          tr: 'CPU bir Ferrari gibidir: 1 kişiyi Ankara’ya rekor sürede götürür. Ama 5.000 koliyi taşımak istiyorsan Ferrari ile 5.000 sefer yapamazsın; 1.000 yavaş kamyoneti aynı anda yola çıkarırsın (GPU)!',
          en: 'A CPU is a Ferrari: moves 1 person at top speed. To move 5,000 boxes at once, you don’t make 5,000 Ferrari trips—you dispatch 1,000 vans simultaneously (GPU)!',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'GPU’lar SIMT (Single Instruction, Multiple Threads) mimarisiyle 32’lik thread gruplarını (Warp) aynı komutta koşturur. Büyük bellek bant genişliği (HBM) ile hesaplama birimlerini besler; PCIe üzerinden CPU-GPU veri kopyalama en büyük darboğazdır.',
        en: 'GPUs run warps of threads in lockstep (SIMT) fed by ultra-wide HBM memory bandwidth. Moving data between system RAM and GPU VRAM over PCIe is a primary bottleneck.',
      },
      tradeoffs: {
        tr: 'Amdahl Yasası gereği işin seri (paralelleşemeyen) kısmı performansı sınırlar; dallanan (`if/else`) karmaşık mantıklarda GPU thread’leri birbirini bekler (warp divergence).',
        en: 'By Amdahl’s Law, serial portions cap speedup; heavy branching causes warp divergence where parallel lanes idle.',
      },
      pitfall: {
        tr: 'Küçük bir işi GPU’ya göndermek, veriyi CPU’dan GPU VRAM’ine kopyalama süresinin hesaplama süresinden uzun olması nedeniyle kodu daha da yavaşlatabilir.',
        en: 'Offloading tiny workloads to a GPU can run slower than CPU due to host-to-device memory copy latency.',
      },
    },
    examples: [
      {
        name: 'PyTorch / Tensor Cores',
        category: 'Deep Learning',
        usage: {
          tr: 'Büyük Dil Modellerindeki (LLM) milyonlarca matris çarpımını GPU Tensor çekirdeklerinde paralel koşar.',
          en: 'Runs parallel matrix multiplications across GPU Tensor Cores to train and serve LLMs.',
        },
      },
      {
        name: 'WebGPU / Three.js',
        category: '3D Graphics',
        usage: {
          tr: 'Milyonlarca üçgeni ve gölge shader’ını saniyede 60+ kare çizer.',
          en: 'Renders millions of polygons and fragment shaders smoothly at 60+ fps.',
        },
      },
    ],
    prerequisites: ['cpu-pipeline', 'memory-hierarchy'],
    crossLinks: [
      {
        targetId: 'deep-learning-llm',
        relation: { tr: 'LLM eğitimi GPU matris paralelliğiyle mümkündür', en: 'LLM training & inference depend on GPU matrix parallelism' },
      },
    ],
    visual: {
      type: 'compare',
      leftTitle: { tr: 'CPU (Az ama Dahi Çekirdek)', en: 'CPU (Few Genius Cores)' },
      rightTitle: { tr: 'GPU (Binlerce Basit Çekirdek)', en: 'GPU (Thousands of Workers)' },
      rows: [
        {
          aspect: { tr: 'Çip Alanı Odağı', en: 'Silicon Focus' },
          left: { tr: 'Büyük cache, akıllı dallanma tahmini, kontrol mantığı', en: 'Huge caches, smart branch prediction, control' },
          right: { tr: 'Binlerce ALU/Tensor matematik birimi', en: 'Thousands of ALUs & Tensor math cores' },
        },
        {
          aspect: { tr: 'Optimizasyon Hedefi', en: 'Optimized For' },
          left: { tr: 'Düşük gecikme (tek işin hemen bitmesi)', en: 'Low latency per complex sequential thread' },
          right: { tr: 'Yüksek hacim (milyonlarca aynı iş aynı anda)', en: 'Massive throughput across uniform data' },
        },
        {
          aspect: { tr: 'İdeal İş Yükü', en: 'Best Workload' },
          left: { tr: 'OS, veritabanı, derleyici, iş mantığı', en: 'OS kernels, databases, compilers, branching logic' },
          right: { tr: '3D grafik, video, yapay zeka matrisleri', en: '3D rendering, video encoding, AI tensors' },
        },
      ],
    },
  },
];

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
        tr: 'Kod yazarken çoğu zaman değişkenler ve fonksiyonlar gibi soyut kavramlarla düşünürüz; ancak yazdığımız her satırın ekranda ışığa ve diskte kalıcı veriye dönüşmesi için fiziksel bir makineden geçmesi gerekir. Bir tuşa bastığın anda işlemcinin içindeki milyarlarca mikroskobik elektrik anahtarı açılıp kapanmaya başlar.\n\n**Bilgisayar Mimarisi**, bu ham elektrik sinyallerinin karar veren mantık birimlerine, komut işleyen çekirdeklere, hızlı ara belleklere ve ana belleğe nasıl dönüştüğünü anlatır. Donanımın veriyi nasıl taşıdığını bilmeden yazılan temiz görünümlü bir kod bile fiziksel makineyle ters düşüp beklenenden katbekat yavaş kalabilir.\n\nBu katmanı kavradığında donanım kapalı bir kara kutu olmaktan çıkar: veriyi işlemcinin elinin altında tutan düzenleri seçer, hangi işin tek hızlı çekirdeğe hangi işin binlerce paralel birime uygun olduğunu görerek çok daha verimli yazılımlar tasarlarsın.',
        en: 'When writing software, we usually think in abstract variables and functions, yet a physical machine must still turn those ideas into pixels on a screen and bytes on disk. Every keystroke sets off billions of microscopic electrical switches flipping inside silicon.\n\n**Computer Architecture** explains how raw voltage scales up into decision-making circuits, instruction-executing cores, fast temporary caches, and main memory. Without understanding how physical hardware moves data around, even clean-looking code can fight the machine and run far slower than expected.\n\nOnce you see what happens underneath, silicon stops being a black box: you naturally pick layouts that keep active data close to the processor and route the right math to massively parallel chips.',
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
        tr: '**Von Neumann Modeli ve Mikromimari Boru Hatları (Von Neumann & Microarchitecture):** Modern genel amaçlı bilgisayarlar komutların ve verinin aynı bellek uzayında yaşadığı **Von Neumann Mimarisi** üzerine kuruludur. Silikon katmanında milyarlarca CMOS transistör mantık kapılarını, ALU birimlerini ve yazmaçları (Register) oluştururken; mikromimaride **Pipelining**, **Branch Prediction** ve **Out-of-Order Execution** saat döngüsü başına tamamlanan komut sayısını (`IPC > 1`) yukarı taşır.\n\n**Bellek Duvarı ve PCIe/DMA Veri Yolları (The Memory Wall & DMA I/O):** Bir çekirdek iki tam sayıyı ~0.3 ns içinde toplarken ana bellekten (RAM) veri çekmek ~80 ns (250+ döngü bekleme) sürer. Donanım bu uçurumu çip içi L1/L2/L3 SRAM önbellekleri ve donanım Prefetcher’larıyla kapatır; **PCIe** veri yolları üzerindeki **DMA** kontrolcüleri ise disk ve ağ kartlarının CPU’yu meşgul etmeden doğrudan RAM’e veri aktarmasını sağlar.\n\n**Gecikme Odaklı CPU vs. Hacim Odaklı GPU (Latency vs. Throughput Silicon):** Karmaşık dallanmalara ve ardışık bağımlılıklara sahip iş yükleri düşük gecikme için tasarlanmış az sayıda güçlü CPU çekirdeğinde en iyi sonucu verir; milyonlarca bağımsız piksel veya yapay zeka tensör matrisi ise binlerce basit çekirdeği ve SIMD vektör birimlerini çalıştıran GPU’larda yüksek toplam iş hacmine (Throughput) ulaşır.',
        en: '**Von Neumann Foundations & Microarchitecture:** General-purpose computers build on the **Von Neumann Architecture**, storing instructions and data in shared memory. At the silicon level, billions of CMOS transistors form logic gates, ALUs, and clocked registers; at the microarchitecture level, **Pipelining**, **Branch Prediction**, and **Out-of-Order Execution** push instructions-per-cycle (`IPC`) above 1.\n\n**Bridging the Memory Wall & PCIe/DMA Buses:** A CPU core adds two numbers in ~0.3 ns, whereas fetching uncached DRAM stalls ~80 ns (250+ wasted cycles). Hardware closes this gap using tiered on-chip L1/L2/L3 SRAM caches and prefetchers, while **DMA** controllers over **PCIe** buses let SSDs and NICs stream gigabytes straight into RAM without stalling CPU cores.\n\n**Latency-Optimized CPUs vs. Throughput-Optimized GPUs:** Branch-heavy, latency-sensitive workloads thrive on a few complex CPU cores with deep speculation, whereas uniform graphics shaders and AI tensor multiplications exploit thousands of GPU cores and wide SIMD lanes for massive aggregate throughput.',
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
        tr: 'İnsanlar on parmaklı olduğumuz için onluk sayı düzenine alışkındır; peki bilgisayarlar neden sadece `0` ve `1` ile çalışır? Bir elektrik kablosunda on farklı voltaj basamağını saniyede milyarlarca kez hatasız ayırmak gürültü yüzünden son derece zordur; oysa "akım yok (`0`)" ile "akım var (`1`)" ayrımı hem ucuz hem de şaşmazdır.\n\nBu basit `0` ve `1` sinyalleri (**Bit**), `AND`, `OR` ve `NOT` gibi temel **Mantık Kapıları (Logic Gates)** ile birbirine bağlandığında elektrik artık karar vermeye başlar. Kapıları belli bir düzende birleştirerek sayıları toplayan bir devre kurabilir, çıkışları geriye bağlayarak da elektrik kesilene kadar bir bilgiyi hatırlayan minik bir hafıza hücresi oluşturabilirsin.\n\nEkranda gördüğün her fotoğraf, dinlediğin her müzik ve çalıştırdığın her program, temelinde yalnızca milyarlarca minik anahtarın bu sade mantık kurallarıyla açılıp kapanmasından ibarettir.',
        en: 'Humans count in base-10 because we have ten fingers, so why do computers insist on only `0` and `1`? Separating ten delicate voltage levels on a noisy wire billions of times per second is fragile and expensive, whereas telling "voltage off (`0`)" from "voltage on (`1`)" is fast, cheap, and rock-solid.\n\nWiring these `0` and `1` signals (**Bits**) through simple **Logic Gates** (`AND`, `OR`, `NOT`) lets electricity make decisions. Arrange a few gates together and you get a circuit that adds binary numbers; loop gates back onto themselves and you create a tiny memory cell that holds its value across time.\n\nEvery photo, song, message, and application you interact with is ultimately built from billions of miniature switches opening and closing under these exact Boolean rules.',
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
        tr: '**CMOS Anahtarlama ve Evrensel Kapılar (CMOS & Universal Gates):** Modern çiplerde tamamlayıcı **NMOS/PMOS (CMOS)** transistör çiftleri kararlı durumda neredeyse sıfır akım çekerek yalnızca `0 <-> 1` geçiş anında dinamik güç tüketir. Tek başlarına herhangi bir Boolean işlevini kurabilen evrensel `NAND` ve `NOR` kapıları, donanım sentezinin temel yapı taşlarıdır.\n\n**Birleşik ALU Devreleri ve Ardışık Flip-Flop Hafıza (Combinational vs. Sequential Logic):** Durum tutmayan **Combinational Logic** katmanında Half/Full Adder zincirleri ve Multiplexer’lar işlemcinin **ALU** toplama ve bit kaydırma birimlerini oluşturur. Saat sinyaliyle (Clock) senkronize **Sequential Logic** katmanında ise **D Flip-Flop** devreleri yükselen kenarda veriyi kilitleyerek CPU yazmaçlarını (Register) ve hızlı **SRAM** hücrelerini meydana getirir.\n\n**Sayı Temsilleri ve Bit Düzeyi Kodlama (Two’s Complement, IEEE 754 & Bitmasks):** İşaretli tam sayılar çıkarma işlemini toplama devresinde çözmek için **Two’s Complement** (`~x + 1`) ile, ondalıklı sayılar işaret-üs-mantissa alanlı **IEEE 754** standardıyla temsil edilir. Tek döngülü bit maskeleri ise Unix dosya izinlerinden (`chmod 755`) ağ protokol başlıklarına ve değişken uzunluklu **UTF-8** kodlamasına kadar tüm sistem katmanlarında kullanılır.',
        en: '**CMOS Switching & Universal Logic Synthesis:** Modern silicon pairs complementary **NMOS/PMOS (CMOS)** transistors that draw virtually zero static current and consume dynamic power mainly during `0 <-> 1` transitions. Universal `NAND` and `NOR` gates can synthesize any Boolean truth table, serving as the bedrock of hardware synthesis.\n\n**Combinational ALUs vs. Sequential Flip-Flops:** Stateless **Combinational Logic** chains Half/Full Adders and Multiplexers to build the **Arithmetic Logic Unit (ALU)** for math and shifts. Clocked **Sequential Logic** uses **D Flip-Flops** latching state on rising clock edges to build ultra-fast CPU **Registers** and **SRAM** cache cells.\n\n**Numeric Encodings & Bitwise Systems Formats:** Signed integers use **Two’s Complement** (`~x + 1`) so subtraction reuses adder circuitry, while decimals follow **IEEE 754** sign-exponent-mantissa packing. Single-cycle bitmasks power Unix permissions (`chmod 755`), binary packet headers, and ASCII-compatible **UTF-8** variable-length encoding.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Düşük seviyeli protokol başlıkları, kompakt izin/bayrak setleri (Bitmask), gömülü donanım sürücüleri ve kesin tam sayı/finansal temsiller tasarlarken bit düzeyini gözet.',
          en: 'Apply bitwise and binary representation thinking when designing compact permission bitmasks, binary wire protocols, embedded drivers, or exact integer financial storage.',
        },
        avoidWhen: {
          tr: 'Finansal tutarlar veya kesin ondalık eşitlik gereken yerlerde ikili `float`/`double` (IEEE 754) kullanma; yüksek seviyeli iş mantığında kod okunabilirliğini bozacak gereksiz bit hilelerinden kaçın.',
          en: 'Avoid binary IEEE 754 floats for currency or exact decimal arithmetic (use integer cents or `Decimal`), and avoid clever bit-tricks in high-level business logic where clarity wins.',
        },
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
        tr: 'Bir işlemcinin karmaşık yazılımları çalıştırırken her satırda bambaşka gizemli kararlar aldığını düşünebilirsin; gerçekte CPU tek bir çok sade dört adımlı ritmi saniyede milyarlarca kez tekrarlar. Her seferinde sıradaki emri alır, ne istediğini çözer, işlemi yapar ve sonucu yerine yazar.\n\nBuna **Fetch-Decode-Execute Döngüsü** denir. Eğer işlemci birinci komut tüm aşamaları bitirene kadar ikinciye hiç dokunmasaydı, çipin içindeki birimlerin çoğu her an boş beklerdi. Bunun yerine modern CPU’lar tıpkı bir fabrika montaj bandı gibi **Boru Hattı (Pipeline)** kurar: bir komut hesaplanırken aynı anda sonraki komutun anlamı çözülür, bir sonraki ise bellekten çekilir.\n\nAşamaları üst üste bindiren bu montaj hattı sayesinde işlemcinin tüm birimleri aynı anda dolu kalır ve saat darbeleri akıcı bir program performansına dönüşür.',
        en: 'You might picture a CPU making wildly intricate decisions for every line of code, yet every processor actually repeats one tiny four-step rhythm billions of times per second: grab the next instruction, figure out what it means, perform the work, and save the outcome.\n\nThat rhythm is the **Fetch-Decode-Execute Cycle**. If the chip waited for one instruction to clear all four steps before starting the next, most of its internal circuits would sit idle every tick. Instead, modern processors build an assembly line called a **Pipeline**: while one instruction finishes math, the next is being decoded and a third is already arriving from memory.\n\nOverlapping stages keeps every part of the processor busy at once, turning raw clock ticks into smooth, responsive execution.',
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
        tr: '**Dört Aşamalı Çekirdek Akışı (Fetch, Decode, Execute, Writeback):** **Program Counter (PC)** sıradaki komutun adresini tutar. **Fetch** komut önbelleğinden baytları Instruction Register’a (IR) alır; **Decode** kontrol birimi opcode’u çözüp kaynak yazmaçları (Register) okur; **Execute** ALU veya bellek adres birimini çalıştırır ve **Writeback** sonucu hedef yazmaca kaydeder.\n\n**Derin Boru Hatları, Superscalar ve Sırasız Yürütme (Deep Pipelines & OoO):** Modern çekirdekler 12–19 aşamalı boru hatları, döngü başına birden fazla komutu aynı anda başlatan **Superscalar** yürütme ve veri bağımlılığı yoksa komutları sırasız çalıştıran **Out-of-Order (OoO) Execution** motorlarıyla `IPC > 1` değerine ulaşır. Ancak bir komut henüz bitmemiş önceki sonuca muhtaçsa (**Data Hazard**, Forwarding ile hafifletilir) veya `if/else` yönü belirsizse (**Control Hazard**) boru hattı duraksar.\n\n**Saat Döngüsü Bütçesi ve Dal Maliyeti (Clock Budget & Flush Penalty):** 4 GHz bir işlemcide tek saat döngüsü yalnızca `0.25 ns` sürer. Yanlış tahmin edilen bir dallanma boru hattındaki ~15–20 komutu çöpe atarak (Pipeline Flush) ciddi kayıp yaratır; bu nedenle sıcak döngülerde tahmin edilebilir koşullar ve düşük veri bağımlılığı IPC’yi doğrudan belirler.',
        en: '**The Four-Stage Core Loop (Fetch, Decode, Execute, Writeback):** The **Program Counter (PC)** points to the next instruction address. **Fetch** pulls the instruction into the Instruction Register (IR); **Decode** parses the opcode and reads source Registers; **Execute** drives the ALU or memory address unit; and **Writeback** commits the result to the destination Register.\n\n**Deep Pipelines, Superscalar Issue & Out-of-Order Execution:** Modern cores overlap 12–19 pipeline stages, dispatch multiple independent ops per tick (**Superscalar**), and reorder ready instructions dynamically (**Out-of-Order Execution**) to achieve `IPC > 1`. Flow stalls only on hazards: **Data Hazards** when operands aren’t ready yet (mitigated via register forwarding) and **Control Hazards** on `if/else` branches.\n\n**Sub-Nanosecond Cycle Budgets & Flush Penalties:** At 4 GHz, a single clock tick lasts just `0.25 ns`. A mispredicted branch flushes ~15–20 in-flight instructions, making predictable loop conditions and minimal loop-carried dependencies essential for peak IPC in hot CPU loops.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek frekanslı döngüler, oyun motorları, derleyici optimizasyonları ve CPU-yoğun hesaplama çekirdeklerini profilleyip komut düzeyinde hızlandırırken pipeline etkilerini dikkate al.',
          en: 'Consider pipeline behavior and IPC when profiling CPU-bound hot loops, game physics, compilers, or low-latency compute kernels.',
        },
        avoidWhen: {
          tr: 'Uygulaman zaten ağ G/Ç (Network I/O) veya veritabanı disk sorgusu bekliyorsa mikro düzeyde pipeline/register optimizasyonuna zaman harcama; önce I/O darboğazını çöz.',
          en: 'Avoid micro-optimizing pipeline stalls if your service is bound by network I/O or database queries—fix the macro bottleneck first.',
        },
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
        tr: 'Madem bilgisayarlarda çok hızlı çalışan bellek türleri var, neden bütün 2 terabaytlık depolamayı aynı hızda yapmıyoruz? Bunun iki nedeni fizik ve maliyettir: en hızlı bellek çip üzerinde çok yer kaplar, çok pahalıdır ve elektrik sinyali çipten uzaklaştıkça mesafe bile gecikmeye dönüşür.\n\nBu yüzden donanım mühendisleri tek tip bellek yerine piramit biçiminde kademeli bir **Bellek Hiyerarşisi** kurar: o anda işlenen birkaç sayı işlemcinin hemen içindeki minik hızlı bölmelerde tutulur, çalışan programlar daha geniş ama orta hızlı **RAM**’de yaşar, kalıcı dosyalar ise devasa ama çok daha yavaş **SSD**’de saklanır.\n\nİşlemci aradığı veriyi en yakın rafta bulursa (**Cache Hit**) iş kesintisiz akar; bulamayıp dışarıya uzanmak zorunda kalırsa (**Cache Miss**) yüzlerce adım boyunca boş bekler. İyi yazılım, sık kullanılan veriyi işlemcinin elinin altında tutmayı başarır.',
        en: 'If ultra-fast memory exists, why not build an entire 2 TB drive that runs at processor speed? Physics and cost stand in the way: the fastest memory takes far more chip area per bit, costs dramatically more, and signals traveling across a circuit board hit unavoidable distance delays.\n\nHardware resolves this trade-off with a layered **Memory Hierarchy** pyramid: active numbers sit inside tiny, blazingly fast pockets right next to the core, running applications live in larger **RAM**, and permanent files rest on massive, much slower **SSDs**.\n\nWhen the processor finds what it needs in the closest cache (**Cache Hit**), execution flies; when it misses and must fetch from further down the pyramid (**Cache Miss**), the core sits stalled waiting. Good software keeps hot data within arm’s reach.',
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
        tr: '**Yerellik İlkeleri ve SRAM/DRAM Katmanları (Locality & Tiered Latencies):** Bellek hiyerarşisi iki program davranışından güç alır: **Temporal Locality** (az önce kullanılan veriye yakında yeniden erişilmesi) ve **Spatial Locality** (erişilen adresin komşularına da ihtiyaç duyulması). Donanım bu sayede `~80 ns` gecikmeli DRAM ve `~50.000 ns` NVMe SSD önünde L1 (`~32–64 KB`, `~1 ns`), L2 (`~256 KB–2 MB`, `~4 ns`) ve paylaşılan L3 (`~16–64 MB`, `~15 ns`) SRAM önbellek katmanları çalıştırır.\n\n**Önbellek Satırları, Prefetcher ve Page Fault Yolu (Cache Lines & Page Faults):** CPU RAM’den tek bir bayt istediğinde bellek denetleyicisi **64 baytlık bir Cache Line** getirir; bu nedenle bitişik dizi taraması tek gecikmede sonraki verileri bedavaya L1’e alır ve donanım **Prefetcher** sıradaki satırları önceden çeker. Dağınık pointer atlamaları her adımda `~80 ns` duraksama yaratırken, verinin RAM’de bile bulunmaması (**Page Fault**) işletim sistemini mikrosaniyelik SSD okumasına düşürür.\n\n**Çok Çekirdek Tutarlılığı ve Veri Odaklı Tasarım (MESI & False Sharing):** Çok çekirdekli çiplerde **MESI** önbellek tutarlılığı 64-byte satırlar üzerinden işler; iki çekirdeğin aynı satırdaki farklı değişkenlere yazması (**False Sharing**) sürekli satır iptaline yol açar. Sıcak alanları bitişik paketlemek (ECS, sütunlu depolama) aynı Big-O’da 10–50x performans artışı getirir.',
        en: '**Temporal/Spatial Locality & SRAM Cache Tiers:** The memory hierarchy works because code exhibits **Temporal Locality** (reusing recently touched bytes) and **Spatial Locality** (reading neighboring addresses). Hardware stacks on-chip SRAM—L1 (`~32–64 KB`, `~1 ns`), L2 (`~256 KB–2 MB`, `~4 ns`), and shared L3 (`~16–64 MB`, `~15 ns`)—ahead of DRAM (`~80 ns`) and NVMe SSDs (`~50,000 ns`).\n\n**64-Byte Cache Lines, Prefetchers & Page Faults:** Requesting 1 byte from RAM pulls an entire **64-byte Cache Line** into L1. Walking contiguous arrays pays one miss per 64 bytes while hardware **Prefetchers** stream upcoming lines ahead of time; conversely, scattered pointer chasing stalls `~80 ns` per hop, and an OS **Page Fault** drops to microsecond SSD reads.\n\n**Multicore Coherency & Data-Oriented Layout:** Because **MESI** cache coherency operates per 64-byte line, two cores writing independent variables inside the same line cause **False Sharing** stalls. Packing hot fields contiguously (as in ECS or columnar formats) routinely delivers 10–50x speedups at identical Big-O.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Yüksek hacimli veri işleme, oyun motorları, analitik veritabanları (sütun tabanlı depolama) ve büyük bellek içi önbellek sistemleri tasarlarken veri yerleşimini Cache katmanlarına göre planla.',
          en: 'Design around the memory hierarchy whenever building analytics engines, game loops, high-throughput services, or large in-memory caches.',
        },
        avoidWhen: {
          tr: 'Küçük, seyrek çağrılan yönetim panelleri veya I/O gecikmesinin saniyeler sürdüğü iş akışlarında veri yapılarını karmaşık Struct-of-Arrays biçimine dönüştürerek kod bakımını zorlaştırma.',
          en: 'Avoid complex Struct-of-Arrays or manual cache tuning in low-traffic CRUD handlers where network/disk I/O dwarfs nanosecond memory latency.',
        },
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
        tr: 'Python, JavaScript veya Rust ile yazdığımız okunaklı kelimeleri bilgisayar çipi doğrudan anlamaz; derleyicinin o kodu işlemcinin kendi yerel diline çevirmesi gerekir. Bir işlemci ailesinin tanıdığı tüm ham komutların, veri kutularının ve kuralların resmi listesine **ISA (Komut Seti Mimarisi)** denir.\n\n**Assembly** ise işlemcinin yalnızca `0` ve `1` dizilerinden oluşan ham makine kodunun, insanların okuyup hata ayıklayabilmesi için `ADD`, `MOV`, `JMP` gibi kısa sembollerle yazılmış karşılığıdır. Günümüzde başlıca iki büyük aile öne çıkar: masaüstü ve klasik sunuculardaki `x86-64` ile telefonlarda, Apple Silicon’da ve enerji verimli bulut sunucularında yaygınlaşan `ARM64` (ve açık kaynaklı `RISC-V`).\n\nISA, donanım ile yazılım arasındaki ortak sözleşmedir: farklı çip üreticileri işlemcinin içini bambaşka tasarlayabilir ama aynı sözleşmeye uydukları sürece aynı programları hatasız çalıştırırlar.',
        en: 'Processors cannot directly read high-level Python, JavaScript, or Rust keywords—a compiler must translate them into the chip’s native vocabulary. That official catalog of commands, storage slots, and rules a processor family supports is its **ISA (Instruction Set Architecture)**.\n\n**Assembly** is simply the human-readable shorthand (`ADD`, `MOV`, `JMP`) for the raw `0` and `1` machine instructions specified by that ISA. Two major families dominate computing today: `x86-64` across traditional desktops and legacy servers, and `ARM64` (alongside open `RISC-V`) in smartphones, Apple Silicon, and power-efficient cloud instances.\n\nBecause the ISA serves as a formal contract between software and silicon, competing chipmakers can completely redesign internal circuits while running the exact same compiled programs.',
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
        tr: '**CISC ve RISC Tasarım Felsefeleri (Variable-Length CISC vs. Fixed Load/Store RISC):** **CISC (`x86-64`)** 1–15 bayt arasında değişken uzunluklu, tek komutta bellek okuyup aritmetik yapabilen karmaşık komutlar sunar. **RISC (`ARM64`, `RISC-V`)** ise sabit 32-bit genişlikte sade **Load/Store** mimarisiyle yalnızca Register’lar üzerinde işlem yaparak donanım çözücüsünü basitleştirir.\n\n**Mikro-Operasyon Çözümleme ve SIMD Vektör Uzantıları (μop Decoding & Vector Extensions):** Modern `x86-64` çekirdekleri karmaşık komutları arka planda RISC benzeri **Mikro-Operasyonlara (μops)** böler; ancak değişken komut sınırlarını çözmek ekstra silikon ve güç tüketir. Sabit genişlikli RISC komutları paralel decode edilir, daha geniş yazmaç dosyaları sunar (ARM64’te 31 genel 64-bit register) ve watt başına performansı artırır; her iki aile de **SIMD** birimleriyle (x86 `AVX2`/`AVX-512`, ARM `NEON`/`SVE`) tek komutta çoklu veri işler.\n\n**ABI Uyumluluğu ve Çoklu Mimari Derleme (ABI Contracts & Multi-Arch Binaries):** Derlenmiş makine kodu hedef ISA’ya ve işletim sisteminin **ABI (Application Binary Interface)** çağrı kurallarına bağlıdır. ARM64 (Apple Silicon) üzerinde üretilen bir ikili dosya veya konteyner imajı `x86-64` sunucuda `exec format error` ile çöker; bu nedenle üretim CI/CD hatlarında `linux/amd64` ve `linux/arm64` çoklu mimari imajları derlenir.',
        en: '**CISC vs. RISC Instruction Philosophies:** **CISC (`x86-64`)** encodes variable-length (1–15 byte) instructions capable of memory-operand arithmetic in one op, whereas **RISC (`ARM64`, `RISC-V`)** enforces fixed 32-bit **Load/Store** instructions where math executes exclusively on Registers.\n\n**Micro-Op Decoding & SIMD Extensions:** Internally, modern `x86-64` front-ends crack complex instructions into RISC-like **micro-ops (μops)**, burning extra power and silicon to parse variable instruction boundaries. Fixed-width RISC decodes cleanly in parallel, offers larger general register files (31 × 64-bit on ARM64), and leads in performance-per-watt; both architectures add **SIMD** units (`AVX2`/`AVX-512`, `NEON`/`SVE`) for vector math.\n\n**ABI Coupling & Multi-Arch Container Builds:** Compiled binaries are bound to both a target ISA and the OS **ABI** calling convention. Shipping an ARM64 binary or Docker image built on Apple Silicon straight to an `x86-64` VM fails with `exec format error`, making multi-arch (`linux/amd64`, `linux/arm64`) CI/CD builds standard practice.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Derleyici/JIT geliştirme, gömülü sistemler, SIMD performans çekirdekleri (FFmpeg, kripto) ve ARM64 (AWS Graviton) ile x86-64 arasında bulut maliyet/performans seçimi yaparken ISA farklarını kullan.',
          en: 'Consider ISA differences when building compilers/JITs, embedded firmware, SIMD hot kernels, or choosing between x86-64 and ARM64 (Graviton) cloud instances.',
        },
        avoidWhen: {
          tr: 'Standart web veya iş uygulamalarında elle Assembly yazma; modern C/Rust/Go derleyicileri çoğu senaryoda insandan daha iyi Register ataması ve komut zamanlaması yapar.',
          en: 'Avoid hand-writing Assembly for typical application logic—modern LLVM/GCC compilers outperform manual register allocation and scheduling in almost all cases.',
        },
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
        tr: 'Bir ekrandaki milyonlarca pikselin rengini hesaplamak veya dev bir yapay zeka ağında milyonlarca ağırlığı çarpmak istediğinde, her öğeye neredeyse aynı basit formül uygulanır. Tek bir süper zeki işçinin bunları sırayla tek tek yapması ne kadar hızlı olursa olsun bu hacmin altında ezilir.\n\n**GPU (Grafik İşlem Birimi)**, çipin tasarım önceliklerini tersine çevirir: az sayıda karmaşık ve karar odaklı CPU çekirdeği yerine, silikonun neredeyse tamamını binlerce küçük ve sade matematik işçisiyle doldurur. Tek bir işçi tek başına CPU’dan yavaştır, ancak binlercesi aynı anda aynı komutu koştuğunda toplam iş hacmi devasa boyutlara ulaşır.\n\nBaşlangıçta oyun dünyalarını gerçek zamanlı çizmek için tasarlanan GPU’lar, derin sinir ağlarının da aynı dev paralel matris çarpımlarına dayanması sayesinde modern yapay zekanın ana motoruna dönüşmüştür.',
        en: 'Computing colors for millions of pixels or multiplying weights inside a large neural network applies the exact same simple math across millions of independent numbers. Even the sharpest single worker running step-by-step cannot keep up with that sheer volume.\n\nA **GPU (Graphics Processing Unit)** flips silicon priorities upside down: instead of spending chip space on giant caches and branch logic for a few genius CPU cores, it packs thousands of small, simple math workers onto one die. Each worker alone is slower than a CPU core, yet thousands marching together produce staggering total **throughput**.\n\nOriginally built for 3D games, GPUs became the backbone of modern AI because neural network training and inference rely on those exact same massive parallel matrix multiplications.',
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
        tr: '**SIMT Mimarisi ve HBM/VRAM Bant Genişliği (SIMT Warps & Memory Bandwidth):** GPU’lar **SIMT (Single Instruction, Multiple Threads)** modeliyle 32 thread’lik **Warp** (AMD’de Wavefront) gruplarını tek komut kontrol birimi altında paralel yürütür. Çip alanı büyük L3 önbellek yerine devasa yazmaç dosyalarına, **Tensor Core** birimlerine ve saniyede `1–3 TB/s` bant genişliği sunan **HBM/GDDR VRAM** veri yollarına ayrılır.\n\n**SM Zamanlaması ve Gecikme Gizleme (Latency Hiding & PCIe Offload):** Bir GPU çekirdeği (Kernel) çalıştırılırken girdi verileri sistem RAM’inden **PCIe** üzerinden VRAM’e aktarılır ve thread blokları Streaming Multiprocessor (**SM**) birimlerine dağıtılır. Bir Warp VRAM’den veri beklerken SM sıfır maliyetli donanım geçişiyle anında başka bir hazır Warp’a geçerek ~400 döngülük bellek gecikmesini gizler (**Latency Hiding**); **Tensor Core**’lar ise tek döngüde `16×16` matris bloklarını çarpar.\n\n**Amdahl Yasası ve Warp Divergence Sınırları (Serial Bottlenecks & Divergence):** **Amdahl Yasası** uyarınca işin paralelleşemeyen seri bölümü toplam hızlanmayı sınırlar. Bir Warp içindeki thread’ler `if/else` dallanmasında ayrılırsa (**Warp Divergence**) tüm grup iki dalı sırayla bekler; ayrıca küçük veri setlerinde PCIe kopyalama süresi kazanılan hesaplama süresini aşabilir.',
        en: '**SIMT Execution & High-Bandwidth VRAM:** GPUs run a **SIMT (Single Instruction, Multiple Threads)** model, issuing one instruction across a 32-thread **Warp** (or Wavefront). Rather than deep L3 caches, silicon goes toward massive register files, **Tensor Cores**, and wide **HBM/GDDR VRAM** buses delivering `1–3 TB/s` bandwidth.\n\n**SM Scheduling, Latency Hiding & Tensor Cores:** Launching a GPU kernel transfers tensors over **PCIe** into VRAM and schedules thread blocks across Streaming Multiprocessors (**SMs**). When one warp stalls ~400 cycles on VRAM, the SM switches zero-overhead to another ready warp (**Latency Hiding**), while **Tensor Cores** multiply whole `16×16` matrix tiles per cycle.\n\n**Amdahl’s Law, Warp Divergence & Transfer Overhead:** By **Amdahl’s Law**, any unparallelizable serial fraction caps overall speedup. Divergent `if/else` paths inside a warp (**Warp Divergence**) serialize execution across masked lanes, and offloading tiny arrays pays more in PCIe transfer latency than parallel compute saves.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Büyük matris/tensör çarpımları (LLM eğitimi ve çıkarımı), 3D grafik/shader işleme, video kodlama ve milyonlarca bağımsız öğeye aynı formülü uygulayan veri-paralel işlerde GPU kullan.',
          en: 'Use GPUs for large matrix/tensor math (AI training & inference), 3D shaders, media processing, and uniform data-parallel workloads across millions of elements.',
        },
        avoidWhen: {
          tr: 'Küçük veri setlerinde (PCIe transfer maliyeti hesaplamadan pahalıysa), yoğun `if/else` dallanmalı iş mantıklarında veya ardışık bağımlı veritabanı/OS işlerinde GPU kullanma.',
          en: 'Avoid GPUs for small inputs (where PCIe copy overhead exceeds compute), branch-heavy business logic, or inherently sequential tasks.',
        },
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

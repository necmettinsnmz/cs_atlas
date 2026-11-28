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
        tr: 'Kod yazarken çoğu zaman değişkenler ve fonksiyonlar gibi soyut kavramlarla uğraşırız; ama o kodun ekranda piksel yakıp veriyi kaydetmesi için fiziksel bir makineye ihtiyacı vardır. Bir tuşa bastığın anda işlemcinin içindeki milyarlarca mikroskobik elektrik anahtarı (transistör) saniyede milyarlarca kez açılıp kapanır.\n\n**Bilgisayar Mimarisi**, bu ham elektrik sinyallerinin önce basit mantık kapılarına, ardından komut çalıştıran işlemci çekirdeklerine, hızlı önbelleklere (Cache) ve ana belleğe (RAM) nasıl dönüştüğünü anlatır. Donanım nasıl çalıştığını bilmediğinde yazdığın en temiz kod bile belleği yanlış sırada okuyup beklenenden on kat yavaş çalışabilir.\n\nBu alanı anladığında donanım senin için kapalı bir kara kutu olmaktan çıkar; hangi veri yapısının işlemciye dost olduğunu, ne zaman CPU’ya ne zaman GPU’ya iş verileceğini görerek hem daha hızlı hem daha az enerji tüketen yazılımlar tasarlarsın.',
        en: 'When writing code, we mostly think in abstract variables and functions, yet a physical machine still has to turn that recipe into light on a screen and bytes on disk. Every keystroke triggers billions of microscopic electrical switches (transistors) flipping billions of times per second.\n\n**Computer Architecture** explains how raw voltage becomes logic gates, instruction-executing CPU pipelines, tiered caches, RAM, and massively parallel GPUs. Without understanding how hardware moves bytes, even clean-looking code can accidentally fight the silicon and run ten times slower than expected.\n\nOnce you grasp what happens underneath, hardware stops being a black box: you start choosing memory layouts that keep CPU caches warm and offloading the right matrix math to GPUs for dramatically faster, leaner software.',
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
        tr: '**Temel Mekanizma:** Modern bilgisayarlar komutların ve verinin aynı bellekte tutulduğu **Von Neumann Mimarisi** üzerine kuruludur. Silikon düzeyinde milyarlarca CMOS transistör mantık kapılarını, aritmetik birimleri (ALU) ve bellek hücrelerini oluştururken; mikromimari katmanında komut boru hatları (Pipelining), dallanma tahmini (Branch Prediction) ve sırasız yürütme (Out-of-Order Execution) saat döngüsü başına tamamlanan iş sayısını (IPC) artırır.\n\n**Perde Arkasında Adım Adım:** Bir işlemci çekirdeği bir sayıyı ~0.3 nanosaniyede toplayabilir, ancak ana bellekten (RAM) veri getirmek ~80 nanosaniye (250+ döngü bekleme) sürer. Bu devasa hız uçurumunu kapatmak için çip içine L1/L2/L3 önbellek katmanları yerleştirilir; ayrıca veri yolları (PCIe) ve DMA kontrolcüleri disk ile ağ kartlarının CPU’yu meşgul etmeden doğrudan RAM’e yazmasını sağlar.\n\n**Ölçek ve Pratik Etki:** İş yükü ardışık ve karmaşık dallanmalarla doluysa birkaç güçlü CPU çekirdeği düşük gecikmeyle kazanır; milyonlarca bağımsız piksel veya yapay zeka matris çarpımı söz konusuysa binlerce basit çekirdeği aynı anda çalıştıran GPU ve SIMD vektör birimleri performansı katlar.',
        en: '**Core Mechanism:** Modern computers build on the **Von Neumann Architecture**, storing both instructions and data in memory. At the silicon layer, billions of CMOS transistors form logic gates, ALUs, and clocked registers; at the microarchitecture layer, pipelining, branch prediction, and out-of-order execution push instructions-per-cycle (IPC) above 1.\n\n**Under the Hood Step-by-Step:** A core can add two numbers in ~0.3 ns, yet fetching a single uncached byte from RAM stalls ~80 ns (250+ wasted cycles). Hardware bridges this memory wall with hierarchical on-chip L1/L2/L3 caches, hardware prefetchers, and DMA controllers over PCIe buses so storage and network cards move gigabytes without tying up CPU cores.\n\n**Scale & Practical Impact:** Latency-sensitive branching code thrives on a handful of sophisticated CPU cores, whereas uniform graphics and AI tensor workloads exploit thousands of GPU lanes and SIMD vector units for massive throughput.',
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
        tr: 'İnsanlar günlük hayatta 10 parmağımız olduğu için 10’luk sayı sistemini kullanır; peki bilgisayarlar neden sadece `0` ve `1` ile çalışır? Çünkü bir elektrik kablosunda 10 farklı voltaj seviyesini birbirinden hatasız ayırmak gürültü yüzünden çok zordur; oysa "akım yok (0)" ile "akım var (1)" ayrımı saniyede milyarlarca kez şaşmadan ölçülebilir.\n\nBu basit `0` ve `1` sinyalleri (**Bit**), `AND`, `OR` ve `NOT` adını verdiğimiz **Mantık Kapıları (Logic Gates)** ile birleştiğinde elektrik artık karar verebilir hale gelir. Örneğin iki kapıyı belli bir düzende bağlayarak iki ikili sayıyı toplayan bir devre, kapıları kendi çıkışına geri bağlayarak da 1 bitlik veriyi elektrik kesilene kadar hatırlayan bir hafıza hücresi kurarsın.\n\nEkranda gördüğün her video, okuduğun her harf ve oynadığın her oyun aslında yalnızca milyarlarca anahtarın bu basit mantık kurallarıyla açılıp kapanmasından ibarettir.',
        en: 'Humans count in base-10 because we have ten fingers, so why do computers insist on only `0` and `1`? Distinguishing ten delicate voltage levels on a noisy wire at billions of cycles per second is error-prone, whereas telling "voltage off (0)" from "voltage on (1)" is rock-solid and cheap.\n\nWiring these `0` and `1` signals (**Bits**) into simple **Logic Gates**—`AND`, `OR`, and `NOT`—lets electricity make decisions. Combine a handful of gates and you get an arithmetic circuit that adds numbers; loop gates back onto themselves and you get a memory cell that remembers a bit across clock ticks.\n\nEvery photo, song, message, and video game you have ever used boils down to billions of tiny switches flipping `0` and `1` under these exact Boolean rules.',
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
        tr: '**Temel Mekanizma:** Modern çiplerdeki CMOS transistörler (NMOS ve PMOS çiftleri) yalnızca anahtarlama anında ciddi güç harcayarak `0` ve `1` mantık seviyelerini üretir. Evrensel kapılar (`NAND` ve `NOR`) tek başlarına tüm Boolean fonksiyonlarını sentezleyebilir; donanım tasarımcıları bunları birleştirerek hem durum tutmayan **Birleşik Mantık (Combinational Logic)** hem de saat darbesiyle senkronize **Ardışık Mantık (Sequential Logic)** kurar.\n\n**Perde Arkasında Adım Adım:** Birleşik mantık tarafında **Half Adder** ve **Full Adder** devreleri zincirlenerek işlemcinin **ALU (Aritmetik Mantık Birimi)** toplama ve bit kaydırma işlemlerini yapar. Ardışık mantık tarafında ise D Flip-Flop devreleri sistem saat sinyalinin (Clock) yükselen kenarında veriyi kilitleyerek CPU **Register**’larını ve hızlı **SRAM** önbellek hücrelerini oluşturur. Sayı gösteriminde negatif tam sayılar **Two’s Complement** (`~x + 1`), ondalıklı sayılar ise işaret, üs ve mantissa bitlerinden oluşan **IEEE 754** standardıyla kodlanır.\n\n**Ölçek ve Pratik Etki:** Bit düzeyindeki işlemler (bitmasking, bayrak kontrolü, hizalama) tek saat döngüsünde tamamlandığı için dosya izinlerinden (`chmod 755`) ağ paket başlıklarına ve UTF-8 karakter kodlamasına kadar her sistem katmanında alan ve hız kazandırır.',
        en: '**Core Mechanism:** CMOS transistors (complementary NMOS/PMOS pairs) switch cleanly between low and high voltages while drawing dynamic power mainly during transitions. Universal gates (`NAND`/`NOR`) synthesize any Boolean circuit, dividing hardware into stateless **Combinational Logic** and clock-synchronized **Sequential Logic**.\n\n**Under the Hood Step-by-Step:** Combinational chains of Half/Full Adders and Multiplexers build the **Arithmetic Logic Unit (ALU)** for math and bitwise shifts. Sequential **D Flip-Flops** latch state on each rising clock edge to form ultra-fast CPU **Registers** and **SRAM** cache cells. Negative integers use **Two’s Complement** so subtraction shares the addition circuit, while decimals follow **IEEE 754** (`Sign × Mantissa × 2^Exponent`).\n\n**Scale & Practical Impact:** Single-cycle bitwise operations power compact bitmask flags (`chmod 755`), network packet headers, compression codecs, and variable-length UTF-8 encoding across every layer of software.',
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
        tr: 'İşlemcinin milyarlarca satır kodu çalıştırırken inanılmaz derecede zeki karmaşık kararlar aldığını düşünebilirsin; oysa gerçekte CPU tek bir çok basit döngüyü saniyede milyarlarca kez tekrarlar. Her adımda "sıradaki emri getir, ne dediğini çöz, işlemi yap, sonucu kutusuna yaz" döngüsünü işletir.\n\nBuna **Fetch-Decode-Execute Döngüsü** denir. Eğer işlemci her komutun dört aşaması tamamen bitmeden sıradaki komuta geçmeseydi donanımın dörtte üçü her an boş beklerdi. Bunun yerine modern CPU’lar tıpkı bir otomobil fabrikasındaki yürüyen bant gibi **Boru Hattı (Pipelining)** kurar: bir komut hesaplanırken aynı anda ikinci komutun anlamı çözülür, üçüncü komut ise bellekten çekilir.\n\nBu paralel montaj hattı sayesinde tek bir CPU çekirdeği bile durmaksızın iş tamamlar ve yazılımların akıcı çalışmasını sağlar.',
        en: 'You might imagine a CPU making wildly complex decisions, yet every processor actually repeats one tiny four-step rhythm billions of times per second: grab the next instruction, figure out what it asks, carry out the math, and store the result.\n\nThat rhythm is the **Fetch-Decode-Execute Cycle**. If a CPU waited for one instruction to finish all four stages before starting the next, three-quarters of its circuits would sit idle every tick. Instead, modern processors build an assembly line called a **Pipeline**: while Instruction #1 executes math, Instruction #2 is being decoded and Instruction #3 is already being fetched.\n\nOverlapping stages keeps every part of the chip busy simultaneously, turning raw clock ticks into smooth, high-speed software execution.',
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
        tr: '**Temel Mekanizma:** **Program Counter (PC)** sıradaki komutun bellek adresini tutar. **Fetch** aşamasında komut önbellekten Instruction Register’a (IR) çekilir; **Decode** aşamasında kontrol birimi opcode’u çözüp kaynak Register’ları hazırlar; **Execute** aşamasında ALU veya bellek birimi işlemi gerçekleştirir ve **Writeback** aşamasında sonuç hedef Register’a yazılır.\n\n**Perde Arkasında Adım Adım:** Modern çekirdekler 12–19 aşamalı derin boru hatları (Deep Pipeline), saat döngüsü başına birden fazla komutu aynı anda başlatan **Superscalar** yürütme ve veri bağımlılığı yoksa komutları sırasız çalıştıran **Out-of-Order (OoO) Execution** motorları kullanır. Böylece teorik sınır olan döngü başına 1 komut aşılır (`IPC > 1`). Ancak bir komut önceki komutun sonucuna bağımlıysa (Data Hazard) veya bir `if/else` dallanması gelirse (Control Hazard), boru hattı duraksayabilir (Pipeline Stall).\n\n**Ölçek ve Pratik Etki:** 4 GHz hızındaki bir CPU’da tek bir saat döngüsü sadece `0.25 ns` sürer; bu yüzden yanlış tahmin edilen bir `if` dalı boru hattındaki ~15–20 komutu çöpe atarak ciddi gecikme yaratır. Yüksek performanslı kodlarda veri bağımlılıklarını azaltmak ve tahmin edilebilir döngüler yazmak IPC’yi doğrudan yükseltir.',
        en: '**Core Mechanism:** The **Program Counter (PC)** holds the next instruction’s address. During **Fetch**, the instruction enters the Instruction Register (IR); **Decode** translates the opcode and reads source Registers; **Execute** runs the ALU or memory address unit; and **Writeback** commits the output to a Register.\n\n**Under the Hood Step-by-Step:** Modern cores overlap 12–19 pipeline stages, dispatch multiple independent instructions per tick (**Superscalar** issue), and reorder ready operations dynamically (**Out-of-Order Execution**) to achieve `IPC > 1`. Yet hazards threaten flow: **Data Hazards** arise when an instruction needs an unready prior result (solved by forwarding/bypassing), and **Control Hazards** happen on `if/else` branches (solved via Branch Prediction).\n\n**Scale & Practical Impact:** At 4 GHz, one cycle lasts just `0.25 ns`. A mispredicted branch flushes ~15–20 in-flight instructions, so writing predictable loops and avoiding tight loop-carried dependencies directly maximizes CPU throughput.',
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
        tr: 'Bilgisayarda süper hızlı bir bellek yapmak mümkünse neden bütün 2 TB’lık diskimizi CPU’nun içindeki bellek kadar hızlı yapmıyoruz? Bunun iki nedeni fizik ve maliyettir: en hızlı bellek çip üzerinde çok yer kaplar, çok pahalıdır ve elektrik sinyali uzaklaştıkça ışık hızı bile gecikme yaratır.\n\nBu yüzden donanım mühendisleri tek tip bellek yerine piramit şeklinde katmanlı bir **Bellek Hiyerarşisi** kurar: şu an işlem yapılan birkaç sayı CPU’nun hemen içindeki **Register** ve minik **L1/L2 Cache**’te tutulur, aktif uygulamalar daha geniş ama yavaş **RAM**’de yaşar, kalıcı dosyalar ise devasa ama binlerce kat yavaş **SSD**’de saklanır.\n\nCPU aradığı veriyi L1 Cache’te bulursa (**Cache Hit**) iş anında akar; bulamayıp RAM’e veya SSD’ye inerse (**Cache Miss**) yüzlerce döngü boyunca boş beklemek zorunda kalır. İyi yazılım, veriyi işlemcinin elinin altında tutmayı başarır.',
        en: 'If super-fast memory exists, why not build a 2 TB disk that runs at CPU speed? Physics and cost stand in the way: ultra-fast SRAM takes huge silicon area per bit, costs far more, and even signals traveling across a motherboard hit speed-of-light delays.\n\nHardware solves this trade-off with a **Memory Hierarchy** pyramid: active numbers sit inside tiny on-chip **Registers** and **L1/L2 Caches**, running programs live in larger **RAM**, and permanent files rest on massive, much slower **SSDs**.\n\nWhen the CPU finds what it needs in L1 Cache (**Cache Hit**), execution flies; when it misses and must walk out to RAM or SSD (**Cache Miss**), the core stalls for hundreds of cycles. Great software keeps hot data within arm’s reach.',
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
        tr: '**Temel Mekanizma:** Bellek hiyerarşisi iki temel gözleme dayanır: **Zamansal Yerellik (Temporal Locality)** — az önce okuduğun veriyi büyük olasılıkla yakında tekrar okursun — ve **Uzamsal Yerellik (Spatial Locality)** — okuduğun adresin hemen yanındaki baytlara da ihtiyaç duyarsın. Bu yüzden donanım L1 (~32–64 KB, ~1 ns), L2 (~256 KB–2 MB, ~4 ns) ve çekirdekler arası paylaşılan L3 (~16–64 MB, ~15 ns) SRAM önbellekleri kullanır.\n\n**Perde Arkasında Adım Adım:** CPU RAM’den (`~80 ns` DRAM) 1 bayt istediğinde bellek denetleyicisi **64 baytlık bir Önbellek Satırı (Cache Line)** getirir. Bitişik bir diziyi baştan sona tararken ilk öğede Cache Miss yaşansa bile sonraki öğeler L1 Cache’ten ~1 ns’de gelir; üstelik donanım **Prefetcher** sıradaki satırları sen istemeden önce çeker. Veri RAM’de bile değilse (Page Fault) işletim sistemi ~50.000 ns (50 µs) süren bir NVMe SSD okuması başlatır.\n\n**Ölçek ve Pratik Etki:** Çok çekirdekli işlemcilerde MESI tutarlılık protokolü 64-byte satırlar üzerinden işlediği için iki çekirdeğin aynı satırdaki farklı değişkenlere yazması (**False Sharing**) önbelleği sürekli geçersiz kılar. Veri odaklı tasarımda (Data-Oriented Design) dizileri bitişik paketlemek ve sıcak veriyi sığ tutmak aynı Big-O’da 10–50x hız farkı yaratır.',
        en: '**Core Mechanism:** The memory hierarchy succeeds because programs exhibit **Temporal Locality** (reusing recently accessed bytes) and **Spatial Locality** (touching adjacent addresses). Hardware stacks on-chip SRAM tiers—L1 (~32–64 KB, ~1 ns), L2 (~256 KB–2 MB, ~4 ns), and shared L3 (~16–64 MB, ~15 ns)—in front of DRAM (~80 ns) and NVMe SSDs (~50,000 ns).\n\n**Under the Hood Step-by-Step:** Requesting 1 byte from RAM pulls an entire **64-byte Cache Line** into L1. Walking a contiguous array incurs one miss per 64 bytes and gets the rest near-instantly, while hardware prefetchers stream upcoming lines ahead of time. By contrast, chasing scattered heap pointers triggers constant ~80 ns stalls, and an OS Page Fault drops down to microsecond SSD reads.\n\n**Scale & Practical Impact:** Because MESI cache coherency operates per 64-byte line, two cores writing independent fields inside one line cause **False Sharing** stalls. Packing hot fields contiguously (ECS / columnar formats) routinely delivers 10–50x speedups at identical Big-O.',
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
        tr: 'Python, JavaScript veya Rust yazdığında bilgisayar o İngilizce kelimeleri doğrudan anlamaz; derleyici veya çalışma zamanı kodu işlemcinin kendi alfabesine çevirmek zorundadır. Her işlemci ailesinin bildiği ham kelimeler ve kurallar listesine **ISA (Komut Seti Mimarisi)** denir.\n\n**Assembly** ise işlemcinin yalnızca `0` ve `1` dizilerinden oluşan makine kodunun insanlar tarafından okunabilmesi için `ADD`, `MOV`, `JMP` gibi kısa etiketlere dökülmüş halidir. Bugün dünyada başlıca iki büyük ISA ailesi yarışır: masaüstü ve klasik sunuculara hakim olan `x86-64` ile telefonlarda, Apple M-serisinde ve yeni nesil verimli bulut sunucularında parlayan `ARM64` (ve açık kaynaklı `RISC-V`).\n\nISA yazılım ile donanım arasındaki resmi sözleşmedir: Intel ve AMD iç devrelerini tamamen farklı tasarlayabilir ama aynı x86 sözleşmesine uydukları için aynı programı hatasız çalıştırırlar.',
        en: 'When you write Python, JavaScript, or Rust, the silicon never reads those keywords directly—a compiler translates them into the processor’s native vocabulary. That official list of instructions, registers, and rules a CPU understands is its **ISA (Instruction Set Architecture)**.\n\n**Assembly** is simply the human-readable spelling (`ADD`, `MOV`, `JMP`) of the raw `0` and `1` machine code defined by that ISA. Two major families dominate today: `x86-64` in traditional PCs and legacy servers, and `ARM64` (alongside open `RISC-V`) in smartphones, Apple Silicon, and energy-efficient cloud servers.\n\nBecause the ISA acts as a strict contract between software and silicon, Intel and AMD can redesign internal hardware completely while still running the exact same compiled binaries.',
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
        tr: '**Temel Mekanizma:** ISA tasarımı iki ana felsefeye ayrılır: **CISC (Complex Instruction Set Computer — ör. x86-64)** değişken uzunluklu (1–15 bayt), tek komutta hem bellek okuyup hem işlem yapabilen zengin komutlar sunar; **RISC (Reduced Instruction Set Computer — ör. ARM64, RISC-V)** ise sabit 32-bit uzunlukta sade **Load/Store** komutlarıyla yalnızca Register’lar üzerinde işlem yapar.\n\n**Perde Arkasında Adım Adım:** Modern `x86-64` işlemciler bile aslında arka planda karmaşık komutları donanım çözücüsüyle (Decoder) küçük RISC benzeri **Mikro-Operasyonlara (μops)** parçalar; ancak değişken uzunluklu komutları çözmek ciddi silikon alanı ve elektrik harcar. Sabit uzunluklu RISC komutları paralel çözülmeye çok uygundur, daha geniş Register setleri (ör. ARM64’te 31 genel amaçlı 64-bit register) sunar ve watt başına performansı yükseltir. Ayrıca her iki aile de tek komutta 4–16 sayıyı işleyen **SIMD** uzantıları (x86 AVX2/AVX-512, ARM NEON/SVE) içerir.\n\n**Ölçek ve Pratik Etki:** Derleyicinin ürettiği makine kodu hedef ISA’ya ve ABI (Application Binary Interface) çağrı kurallarına sıkı sıkıya bağlıdır. Apple Silicon (ARM64) üzerinde derlenen bir binary veya Docker imajı x86-64 bulut sunucusunda doğrudan çalışmaz (`exec format error`); bu yüzden üretim CI/CD hatlarında çoklu mimari (`linux/amd64`, `linux/arm64`) derleme standart hale gelmiştir.',
        en: '**Core Mechanism:** ISAs split along two philosophies: **CISC (`x86-64`)** packs variable-length (1–15 byte) instructions that can read memory and compute in one op, whereas **RISC (`ARM64`, `RISC-V`)** uses fixed 32-bit **Load/Store** instructions where math operates strictly on Registers.\n\n**Under the Hood Step-by-Step:** Internally, modern `x86-64` decoders translate complex instructions into RISC-like **micro-ops (μops)**, burning extra power and silicon to locate variable instruction boundaries. Fixed-width RISC instructions decode cleanly in parallel, expose generous register files (31 general 64-bit registers on ARM64), and maximize performance-per-watt. Both camps extend their ISAs with **SIMD** vector units (`AVX2`/`AVX-512` on x86, `NEON`/`SVE` on ARM) to crunch 4–16 values per instruction.\n\n**Scale & Practical Impact:** Compiled machine code is locked to its target ISA and OS ABI. Shipping an ARM64 binary or Docker image built on Apple Silicon straight to an `x86-64` cloud VM crashes with `exec format error`, making multi-arch builds essential in modern CI/CD.',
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
        tr: 'Bir ekrandaki 2 milyon pikselin rengini hesaplamak veya dev bir yapay zeka modelinde milyonlarca sayıyı çarpmak istediğinde tüm pikseller neredeyse aynı formülü uygular. Tek bir dahi işçinin bu 2 milyon işlemi sırayla yapması ne kadar hızlı olursa olsun çok uzun sürer.\n\n**GPU (Grafik İşlem Birimi)** bu sorunu tamamen farklı bir çip tasarımıyla çözer: CPU gibi az sayıda dev, karmaşık ve dallanma tahmini yapan çekirdek koymak yerine, silikon alanının neredeyse tamamını binlerce küçük ve basit matematik işçisiyle doldurur. Her işçi tek başına CPU’dan yavaştır ama binlercesi aynı anda çalıştığında toplam iş hacmi (Throughput) devasa olur.\n\nBaşlangıçta 3D oyun grafikleri çizmek için doğan GPU’lar, sinir ağlarının da aynı dev matris çarpımlarına dayanması sayesinde modern yapay zeka devriminin ana motoru haline gelmiştir.',
        en: 'Shading 2 million screen pixels or multiplying massive neural-network weights runs the same simple formula across millions of independent numbers. Even the smartest single worker running sequentially cannot keep up with that volume.\n\nA **GPU (Graphics Processing Unit)** flips silicon design priorities upside down: instead of spending chip area on huge caches and branch predictors for a few genius CPU cores, it packs thousands of small, simple math cores onto one die. Each lane is slower alone than a CPU core, yet running thousands in lockstep yields staggering total **throughput**.\n\nOriginally built for 3D video games, GPUs became the engine of modern AI because training and running Large Language Models rely on those exact same massive parallel matrix operations.',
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
        tr: '**Temel Mekanizma:** GPU’lar **SIMT (Single Instruction, Multiple Threads)** mimarisiyle çalışır: 32’lik thread grupları (**Warp** / Wavefront) tek bir kontrol biriminden aynı komutu alarak farklı veriler üzerinde paralel yürütülür. Çipte dev L3 cache yerine çok sayıda Register ve saniyede 1–3 TB veri pompalayan yüksek bant genişlikli **HBM/GDDR VRAM** bulunur.\n\n**Perde Arkasında Adım Adım:** Bir GPU çekirdeği (Kernel) çalıştırıldığında önce girdi tensörleri veya dokular sistem RAM’inden PCIe veri yolu üzerinden GPU VRAM’ine kopyalanır. Ardından Streaming Multiprocessor (SM) birimleri binlerce thread’i sıfır maliyetli bağlam değişimiyle (Context Switch) zamanlar: bir Warp VRAM’den veri beklerken SM anında başka bir hazır Warp’a geçerek gecikmeyi gizler (**Latency Hiding**). Matris çarpımlarında ise özelleşmiş **Tensor Core** birimleri tek döngüde 4×4 veya 16×16 blokları çarpar.\n\n**Ölçek ve Pratik Etki:** **Amdahl Yasası** gereği işin paralelleşemeyen seri kısmı toplam hızlanmayı sınırlar. Ayrıca `if/else` dallanmalarında Warp içindeki thread’ler ayrılırsa (**Warp Divergence**) tüm grup her iki dalı sırayla bekler; küçük işleri GPU’ya atmak ise PCIe kopyalama süresi yüzünden CPU’dan bile yavaş kalabilir.',
        en: '**Core Mechanism:** GPUs execute via **SIMT (Single Instruction, Multiple Threads)**, grouping 32 threads into a **Warp** that shares one instruction fetch/decode unit across 32 data lanes. Rather than massive caches, silicon budget goes to huge register files, Tensor Cores, and wide **HBM/GDDR VRAM** buses delivering terabytes per second.\n\n**Under the Hood Step-by-Step:** Running a GPU kernel typically transfers inputs over PCIe from host RAM into VRAM, then dispatches grids of thread blocks across Streaming Multiprocessors (SMs). SMs hide ~400-cycle VRAM latency through zero-overhead hardware warp switching: while one warp waits on memory, another immediately executes math. Specialized **Tensor Cores** multiply whole `16×16` matrix tiles per cycle.\n\n**Scale & Practical Impact:** By **Amdahl’s Law**, any unparallelizable serial step caps speedup. Divergent `if/else` branches inside a warp (**Warp Divergence**) serialize lanes, and offloading tiny arrays pays more in PCIe transfer latency than compute saves.',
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

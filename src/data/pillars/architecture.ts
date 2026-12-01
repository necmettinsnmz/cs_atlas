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
        tr: 'Kod yazarken çoğu zaman değişkenler, listeler ve fonksiyonlar gibi soyut kavramlarla düşünürüz; ancak yazdığımız her satırın ekranda ışığa ve diskte kalıcı veriye dönüşmesi için fiziksel bir makineden geçmesi gerekir. Klavyede tek bir tuşa bastığın anda işlemcinin içindeki milyarlarca mikroskobik elektrik anahtarı açılıp kapanmaya başlar.\n\n**Bilgisayar Mimarisi**, bu ham elektrik sinyallerinin karar veren mantık birimlerine, komut işleyen çekirdeklere, hızlı ara belleklere ve ana belleğe nasıl dönüştüğünü anlatır. Donanımın veriyi nasıl taşıdığını ve işlemcinin neyi beklediğini bilmeden yazılan tertemiz görünümlü bir kod bile fiziksel makineyle ters düşüp beklenenden onlarca kat yavaş kalabilir ve gereksiz enerji tüketebilir.\n\nBu katmanı kavradığında donanım kapalı bir kara kutu olmaktan çıkar: veriyi işlemcinin elinin altında tutan bellek düzenlerini seçer, hangi işin tek hızlı çekirdeğe hangi işin binlerce paralel birime uygun olduğunu görerek çok daha akıcı, ölçeklenebilir ve pil dostu yazılımlar tasarlarsın.',
        en: 'When writing software, we usually think in abstract variables, lists, and functions, yet a physical machine must still turn those ideas into pixels on a screen and bytes on disk. Pressing a single key sets off billions of microscopic electrical switches flipping inside silicon.\n\n**Computer Architecture** explains how raw voltage scales up into decision-making circuits, instruction-executing cores, fast temporary caches, and main memory. Without understanding how physical hardware moves data and what stalls a processor, even clean-looking code can fight the machine and run dozens of times slower than expected.\n\nOnce you see what happens underneath, silicon stops being a black box: you naturally choose memory layouts that keep active data close to the processor and route sequential decisions vs. massive math to the right chips, shaping everything from mobile battery life to cloud server costs.',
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
        tr: 'Modern genel amaçlı bilgisayarlar, program komutlarının ve işlenen verinin aynı adreslenebilir bellek uzayında yaşadığı **Von Neumann Mimarisi** üzerine kuruludur. En alt silikon katmanında milyarlarca **CMOS transistör** (düşük güç tüketen elektrik anahtarları) birleşerek mantık kapılarını, aritmetik işlemleri yürüten **ALU (Arithmetic Logic Unit)** birimlerini ve geçici tutucuları yani **Register** (yazmaç) hücrelerini kurar. Mikromimari katmanında ise **Pipelining** (komutları montaj bandı gibi aşamalara bölme), **Branch Prediction** (`if/else` yönünü önceden kestirme) ve **Out-of-Order Execution** (bağımsız komutları sırasız yürütme) teknikleri saat döngüsü başına tamamlanan komut sayısını (`IPC > 1`) yukarı taşır.\n\nÇip içi hesaplama ile harici bellek arasındaki hız uçurumu donanım tasarımının en büyük darboğazıdır: bir çekirdek iki tam sayıyı ~0.3 ns içinde toplarken ana bellekten (DRAM) veri çekmek ~80 ns, yani 250’den fazla saat döngüsü bekleme gerektirir. Donanım bu **Bellek Duvarını (Memory Wall)** çip üzerindeki çok hızlı L1/L2/L3 **SRAM** önbellekleri ve sıradaki blokları önceden çeken **Prefetcher** birimleriyle kapatır; yüksek hızlı **PCIe** veri yolları üzerindeki **DMA (Direct Memory Access)** kontrolcüleri ise SSD ve ağ kartlarının CPU’yu hiç meşgul etmeden doğrudan RAM’e blok aktarmasını sağlar.\n\nSilikon bütçesi iş yüküne göre iki farklı yönde şekillenir. Karmaşık `if/else` dallanmalarına ve ardışık veri bağımlılıklarına sahip işletim sistemi veya veritabanı iş yükleri düşük gecikme için tasarlanmış az sayıda güçlü CPU çekirdeğinde en iyi sonucu verir; buna karşılık milyonlarca bağımsız pikseli veya yapay zeka tensör matrisini işleyen işler, binlerce basit çekirdeği ve tek komutta çoklu veri işleyen **SIMD** vektör birimlerini çalıştıran GPU’larda muazzam toplam iş hacmine (**Throughput**) ulaşır.',
        en: 'Modern general-purpose computers rest on the **Von Neumann Architecture**, storing both executable instructions and program data inside the same addressable memory space. At the silicon layer, billions of **CMOS transistors** (low-power electrical switches) compose logic gates, **ALUs** (Arithmetic Logic Units that execute math and comparisons), and ultra-fast on-chip **Registers** (tiny scratchpad slots inside the core). At the microarchitecture layer, **Pipelining** (overlapping instruction stages like an assembly line), **Branch Prediction** (guessing `if/else` outcomes early), and **Out-of-Order Execution** (running ready instructions out of sequence) push instructions-per-cycle (`IPC`) above `1`.\n\nA massive speed gap—known as the **Memory Wall**—separates compute from storage: a CPU core adds two integers in ~0.3 ns, whereas fetching uncached data from main **DRAM** stalls ~80 ns (over 250 wasted cycles). Hardware bridges this gap with tiered on-chip **SRAM** caches (L1, L2, L3) and **hardware prefetchers** that anticipate sequential reads, while **DMA** (Direct Memory Access) controllers over **PCIe** buses let SSDs and network cards stream gigabytes straight into RAM without tying up CPU cores.\n\nSilicon budgets split around two distinct optimization goals. Branch-heavy, latency-sensitive code such as OS kernels, compilers, and database transactions thrives on a handful of complex CPU cores with deep speculation, whereas graphics shaders and AI tensor multiplications trade per-thread sophistication for thousands of GPU cores and wide **SIMD** (Single Instruction, Multiple Data) lanes to maximize aggregate **throughput**.',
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
        tr: 'İnsanlar on parmaklı olduğumuz için onluk sayı düzenine alışkındır; peki bilgisayarlar neden sadece `0` ve `1` ile çalışır? Bir elektrik kablosunda on farklı voltaj basamağını saniyede milyarlarca kez hatasız ayırt etmeye çalışmak elektriksel gürültü ve ısınma yüzünden son derece kırılgandır; oysa “akım yok (`0`)” ile “akım var (`1`)” ayrımı hem ucuz hem de şaşmaz bir netlik sunar.\n\nBu basit `0` ve `1` sinyalleri (**Bit**), `AND`, `OR` ve `NOT` gibi temel **Mantık Kapıları (Logic Gates)** ile birbirine bağlandığında elektrik artık karar vermeye başlar. Kapıları belli bir düzende birleştirerek sayıları toplayan veya karşılaştıran devreler kurabilir, çıkışları kendi girişine geri bağlayarak da elektrik olduğu sürece bir bilgiyi hatırlayan minik hafıza hücreleri oluşturabilirsin.\n\nBu ikili temel olmasaydı tek bir piksel rengini, karakteri veya ses dalgasını güvenilir biçimde saklayıp işleyemezdik. Ekranda gördüğün her fotoğraf, dosya izinlerinden metin kodlamalarına kadar çalışan her yazılım, milyarlarca minik anahtarın bu sade kurallarla açılıp kapanmasından doğar.',
        en: 'Humans count in base-10 because we have ten fingers, so why do computers insist on only `0` and `1`? Trying to tell ten delicate voltage levels apart on a noisy wire billions of times per second is fragile and error-prone, whereas separating “voltage off (`0`)” from “voltage on (`1`)” is fast, cheap, and rock-solid.\n\nWiring these `0` and `1` signals (**Bits**) through simple **Logic Gates** (`AND`, `OR`, `NOT`) allows electricity to make decisions. Arrange a few gates together and you build circuits that add or compare binary numbers; loop gates back onto themselves and you create tiny memory cells that hold their state over time.\n\nWithout this binary foundation, software could not reliably preserve a single text character, color channel, or file permission. Every photo, song, message, and application you touch is ultimately powered by billions of miniature switches opening and closing under these exact Boolean rules.',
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
        tr: 'Modern çiplerde tamamlayıcı **NMOS** ve **PMOS** transistör çiftlerini birleştiren **CMOS** teknolojisi kararlı durumda neredeyse sıfır sızıntı akımı çeker ve yalnızca `0 ↔ 1` geçiş anında dinamik güç tüketir. Tek başlarına herhangi bir Boolean doğruluk tablosunu kurabilen evrensel `NAND` ve `NOR` kapıları, tüm sayısal donanım sentezinin temel yapı taşlarıdır.\n\nSayısal devreler iki ana kategoriye ayrılır: geçmiş durum saklamayan **Combinational Logic** (Birleşik Mantık) katmanında **Half/Full Adder** toplama zincirleri ve **Multiplexer** (birden çok girişten birini seçen anahtar) devreleri birleşerek işlemcinin **ALU** (Aritmetik Mantık Birimi) çekirdeğini oluşturur. Buna karşılık sistem saat sinyaliyle (**Clock**) senkronize çalışan **Sequential Logic** (Ardışık Mantık) katmanında **D Flip-Flop** hücreleri saat vuruşunun yükselen kenarında tek bir biti kilitleyerek CPU **Register**’larını (yazmaç) ve ultra hızlı **SRAM** önbelleklerini meydana getirir.\n\nİkili sistemde negatif tam sayılar çıkarma işlemini mevcut toplama devresinde çözebilmek için **Two’s Complement** (`~x + 1`) biçiminde, ondalıklı sayılar ise işaret, üs ve anlamlı basamak alanlarından oluşan **IEEE 754** standardıyla kodlanır (`0.1` gibi ondalıklar ikilikte sonsuz devrettiği için yuvarlanır; bu yüzden finansal tutarlarda tam sayı kuruş veya `Decimal` kullanılır). Tek döngüde işlenen bit maskeleri ise Unix dosya izinlerinden (`chmod 755`) ağ paket başlıklarına ve ASCII uyumlu değişken uzunluklu **UTF-8** metin kodlamasına kadar her sistem katmanında yer alır.',
        en: 'Modern silicon relies on **CMOS** technology—pairing complementary **NMOS** and **PMOS** transistors so gates draw nearly zero static current and consume dynamic power mainly when switching between `0` and `1`. Universal `NAND` and `NOR` gates can synthesize any arbitrary Boolean logic table on their own, serving as the foundational building blocks of chip design and automated hardware synthesis.\n\nDigital circuits divide into two realms. Stateless **Combinational Logic**—whose outputs depend solely on present inputs—chains **Half/Full Adders** and **Multiplexers** (selector switches routing one of several inputs) to construct the CPU’s **ALU** (Arithmetic Logic Unit) for arithmetic and bitwise shifts. Clocked **Sequential Logic** adds persistent state across time: **D Flip-Flops** latch a single bit on each rising **Clock** edge, forming high-speed CPU **Registers** and **SRAM** cache cells.\n\nTo map raw bits into software data types, signed integers use **Two’s Complement** (`~x + 1`) so subtraction reuses the exact same adder circuitry, while decimals follow **IEEE 754** sign-exponent-mantissa packing (explaining why binary floats drift on `0.1 + 0.2 !== 0.3` and currency demands integer minor units or `Decimal`). Single-cycle bitwise masks further drive Unix permissions (`chmod 755`), compact packet headers, and ASCII-compatible **UTF-8** encoding.',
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
        tr: 'Bir işlemcinin karmaşık yazılımları çalıştırırken her satırda bambaşka gizemli kararlar aldığını düşünebilirsin; gerçekte CPU tek bir çok sade dört adımlı ritmi saniyede milyarlarca kez tekrarlar. Her seferinde sıradaki emri alır, ne istediğini çözer, işlemi yapar ve sonucu yerine yazar.\n\nBu temel ritme **Fetch-Decode-Execute Döngüsü** denir. Eğer işlemci birinci komut tüm aşamaları bitirene kadar ikinciye hiç dokunmasaydı, çipin içindeki birimlerin çoğu her an boş bekler ve saat hızının büyük bölümü boşa giderdi. Bunun yerine modern CPU’lar tıpkı bir fabrika montaj bandı gibi **Boru Hattı (Pipeline)** kurar: bir komut hesaplanırken aynı anda sonraki komutun anlamı çözülür, bir sonraki ise bellekten çekilir.\n\nElbette bir komut önceki sonucun bitmesini beklerse veya kodda beklenmedik bir `if` yönü seçilirse montaj bandı anlık olarak aksar. Yine de aşamaları üst üste bindiren bu tasarım sayesinde çekirdeğin tüm birimleri dolu kalır ve bilgisayarın masaüstünden telefonlara kadar akıcı çalışması sağlanır.',
        en: 'You might picture a CPU making wildly intricate decisions for every line of code, yet every processor repeats one simple four-step rhythm billions of times per second: grab the next instruction, decode what it means, perform the work, and save the outcome.\n\nThat rhythm is the **Fetch-Decode-Execute Cycle**. If the chip waited for one instruction to clear all four steps before starting the next, most of its internal circuits would sit idle every tick and overall speed would plummet. Instead, modern processors build an assembly line called a **Pipeline**: while one instruction finishes arithmetic, the next is being decoded and a third is already arriving from memory.\n\nWhenever one step depends on an unfinished result ahead of it—or takes a surprising `if` turn—the assembly line briefly stalls or clears out. Even so, overlapping stages keeps nearly every unit busy at once, turning raw clock ticks into smooth execution across laptops, phones, and servers.',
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
        tr: 'Çekirdeğin içindeki **Program Counter (PC)** (sıradaki yürütülecek komutun bellek adresini tutan özel yazmaç) her döngüyü başlatır. **Fetch** aşaması komut önbelleğinden baytları çekip **Instruction Register (IR)** içine koyar ve PC’yi ilerletir; **Decode** kontrol birimi komutun işlem kodunu (**opcode**) çözüp kaynak yazmaçları okur; **Execute** aşaması ALU’yu veya bellek adres birimini çalıştırır ve **Writeback** sonucu hedef yazmaca kalıcı olarak yazar.\n\nTekil bir 4 aşamalı döngünün ötesinde modern CPU’lar 12–19 aşamalı derin boru hatları, tek saat vuruşunda birden fazla bağımsız komutu aynı anda başlatabilen **Superscalar** yürütme ve veri bağımlılığı yoksa komutları sırasız tamamlayan **Out-of-Order (OoO) Execution** motorlarıyla saat döngüsü başına birden fazla komut (`IPC > 1`) işler. Boru hattının akışı yalnızca tehlikeler (**Hazards**) oluştuğunda duraksar: bir komut henüz yazılmamış önceki sonuca muhtaçsa (**Data Hazard** — sonuç doğrudan ara hattan iletilen **Forwarding** ile hafifletilir) veya bir `if/else` dallanmasının yönü belirsizse (**Control Hazard**).\n\n4 GHz hızında çalışan bir işlemcide tek saat döngüsü yalnızca `0.25 ns` (nanosaniye) sürer; ışık bile bu sürede yalnızca 7,5 cm yol alır. Dallanma tahmini yanlış çıktığında boru hattındaki yaklaşık `15–20` yarım kalmış komutun çöpe atılması (**Pipeline Flush**) ciddi döngü kaybına yol açar; bu yüzden sıcak döngülerde tahmin edilebilir koşullar, düşük veri bağımlılığı veya `CMOV` (koşullu taşıma) gibi dallanmasız kodlar **IPC** verimini belirler.',
        en: 'Every cycle begins with the **Program Counter (PC)**, a dedicated register holding the memory address of the next instruction. **Fetch** pulls instruction bytes from the L1 instruction cache into the **Instruction Register (IR)** and advances the PC; **Decode** parses the binary **opcode** (operation code) and reads source registers; **Execute** drives the ALU or memory address-generation unit; and **Writeback** commits the finished result into the destination register.\n\nBeyond a simple 4-stage loop, modern cores overlap 12–19 pipeline stages, dispatch multiple independent instructions per tick (**Superscalar** issue), and dynamically reorder ready instructions ahead of stalled ones (**Out-of-Order Execution**) to achieve `IPC > 1` (retiring more than one instruction per clock cycle). Flow stalls only on pipeline **Hazards**: **Data Hazards**, where an instruction needs a prior result not yet written back (often bypassed via **register forwarding**), and **Control Hazards**, where an `if/else` branch redirects execution.\n\nAt 4 GHz, a single clock tick lasts just `0.25 ns`—barely enough time for light to travel 7.5 cm. When branch prediction guesses wrong, a **Pipeline Flush** discards `~15–20` in-flight speculative instructions—making predictable branch outcomes, minimal loop-carried dependencies, or branchless `CMOV` (conditional move) instructions critical for peak IPC in CPU-bound loops.',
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
        tr: 'Madem bilgisayarlarda çok hızlı çalışan bellek türleri var, neden bütün 2 terabaytlık depolamayı aynı hızda yapmıyoruz? Bunun iki nedeni fizik ve maliyettir: en hızlı bellek çip üzerinde çok yer kaplar, bit başına çok pahalıdır ve elektrik sinyali işlemciden uzaklaştıkça yalnızca fiziksel kablo mesafesi bile hissedilir bir gecikmeye dönüşür.\n\nBu yüzden donanım mühendisleri tek tip bellek yerine piramit biçiminde kademeli bir **Bellek Hiyerarşisi** kurar: o anda işlenen birkaç sayı işlemcinin hemen içindeki minik hızlı bölmelerde tutulur, çalışan programlar daha geniş ama orta hızlı **RAM**’de yaşar, kalıcı dosyalar ve uygulamalar ise devasa ama çok daha yavaş **SSD**’de saklanır.\n\nİşlemci aradığı veriyi en yakın rafta bulursa (**Cache Hit**) iş kesintisiz akar; bulamayıp dışarıya uzanmak zorunda kalırsa (**Cache Miss**) yüzlerce adım boyunca boş bekler. Bir oyun motorundan veritabanına kadar hızlı yazılımların sırrı, sık kullanılan veriyi işlemcinin elinin altında tutmayı başarmaktır; aksi halde işlem gücünün büyük kısmı bekleyerek heba olur.',
        en: 'If ultra-fast memory exists, why not build an entire 2 TB drive that runs at processor speed? Physics and cost stand in the way: the fastest memory takes far more silicon area per bit, costs dramatically more, and electrical signals traveling further off-chip hit unavoidable distance delays.\n\nHardware solves this trade-off with a layered **Memory Hierarchy** pyramid: active numbers sit inside tiny, blazingly fast pockets right next to the core, running applications live in larger **RAM**, and permanent files rest on massive, much slower **SSDs**.\n\nWhen the processor finds what it needs in the closest pocket (**Cache Hit**), execution flies; when it misses and must fetch from further down the pyramid (**Cache Miss**), the core sits idle waiting hundreds of ticks. Without respecting this pyramid, even smart programs stall constantly—which is why fast databases, browsers, and games work hard to keep hot data within arm’s reach.',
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
        tr: 'Bellek hiyerarşisinin pratikte işe yaramasının temelinde yazılımların sergilediği iki doğal davranış yatar: **Temporal Locality** (az önce kullanılan veriye kısa süre sonra yeniden erişilmesi) ve **Spatial Locality** (erişilen bellek adresinin hemen yanındaki komşulara da ihtiyaç duyulması). Donanım bu örüntüden yararlanarak `~80 ns` gecikmeli **DRAM** (ana bellek) ve `~50.000 ns` **NVMe SSD** önünde çekirdeğe çok yakın L1 (`~32–64 KB`, `~1 ns`), L2 (`~256 KB–2 MB`, `~4 ns`) ve çekirdeklerin paylaştığı L3 (`~16–64 MB`, `~15 ns`) **SRAM** (statik hızlı önbellek) katmanları çalıştırır.\n\nİşlemci RAM’den yalnızca tek bir bayt istediğinde bellek denetleyicisi bütün **64 baytlık bir Cache Line** (önbellek satırı) bloğunu birden L1’e taşır. Bitişik bir diziyi tararken ilk okumada ödenen maliyetle sıradaki öğeler bedavaya önbelleğe girer ve donanım **Prefetcher** (erişim kalıbını izleyip sıradaki blokları önceden getiren devre) akışı besler; buna karşılık dağınık pointer atlamaları her adımda `~80 ns` Cache Miss yaratırken, aranan verinin RAM’de bile olmayıp diskten sayfa getirilmesini gerektirmesi (**Page Fault**) işletim sistemini mikrosaniyelik SSD okumasına düşürür.\n\nÇok çekirdekli işlemcilerde önbellekler **MESI** (Modified, Exclusive, Shared, Invalid — çekirdeklerin aynı verinin eski kopyasını okumasını önleyen tutarlılık protokolü) kurallarıyla 64-byte satır bazında senkronize olur; bu yüzden iki çekirdeğin aynı satır içindeki iki farklı değişkene yazması (**False Sharing**) sürekli satır iptaline yol açar. Sıcak alanları bitişik paketleyen veri odaklı tasarımlar (oyunlarda ECS, analitikte sütunlu depolama) aynı Big-O karmaşıklığında 10–50× hız kazandırır.',
        en: 'The memory hierarchy succeeds because programs naturally exhibit two forms of locality: **Temporal Locality** (reusing recently touched bytes soon after) and **Spatial Locality** (reading addresses right next to recently accessed ones). Hardware exploits these patterns by placing tiered on-chip **SRAM** (fast static cache memory)—L1 (`~32–64 KB`, `~1 ns`), L2 (`~256 KB–2 MB`, `~4 ns`), and shared L3 (`~16–64 MB`, `~15 ns`)—in front of main **DRAM** (`~80 ns`) and **NVMe SSDs** (`~50,000 ns`).\n\nWhenever a core requests even one byte from RAM, the memory controller fetches an entire **64-byte Cache Line**. Walking a contiguous array pays one miss per 64 bytes while the CPU’s **hardware prefetcher** streams upcoming lines ahead of time; conversely, scattered pointer chasing stalls `~80 ns` on nearly every hop, and an OS **Page Fault** (when a virtual page isn’t in RAM at all) drops all the way to microsecond SSD reads.\n\nAcross multicore chips, the **MESI** cache-coherency protocol (Modified, Exclusive, Shared, Invalid—keeping every core’s view consistent) tracks ownership per 64-byte line, so two cores writing independent variables inside one line trigger **False Sharing** invalidation storms. Packing hot fields contiguously—as in game Entity Component Systems (ECS) or columnar databases—routinely delivers 10–50× speedups at identical Big-O.',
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
        tr: 'Python, JavaScript veya Rust ile yazdığımız okunaklı kelimeleri bilgisayar çipi doğrudan anlamaz; bir derleyicinin veya çalışma zamanının o kodu işlemcinin kendi yerel diline çevirmesi gerekir. Bir işlemci ailesinin tanıdığı tüm ham komutların, veri kutularının ve bellek kurallarının resmi listesine **ISA (Komut Seti Mimarisi)** denir.\n\n**Assembly** ise işlemcinin yalnızca `0` ve `1` dizilerinden oluşan ham makine kodunun, insanların okuyup hata ayıklayabilmesi için `ADD`, `MOV`, `JMP` gibi kısa sembollerle yazılmış karşılığıdır. Günümüzde iki büyük aile öne çıkar: masaüstü bilgisayarlarda ve klasik sunucularda köklü `x86-64` ile akıllı telefonlarda, Apple Silicon çiplerinde ve enerji verimli bulut sunucularında yaygınlaşan `ARM64` (ve açık standart `RISC-V`).\n\nISA, donanım ile yazılım arasındaki ortak sözleşmedir: bu sözleşme olmasaydı her yeni işlemci modelinde bütün işletim sistemlerini ve uygulamaları sıfırdan yazmak gerekirdi. Farklı üreticiler çipin iç devresini bambaşka tasarlayabilir ama aynı sözleşmeye uydukları sürece aynı derlenmiş programları hatasız çalıştırırlar.',
        en: 'Processors cannot directly read high-level Python, JavaScript, or Rust keywords—a compiler or runtime must translate them into the chip’s native vocabulary. That official catalog of commands, registers, and memory rules supported by a processor family is its **ISA (Instruction Set Architecture)**.\n\n**Assembly** is simply the human-readable shorthand (`ADD`, `MOV`, `JMP`) for the raw `0` and `1` machine instructions defined by that ISA. Two major families dominate modern computing: `x86-64` across traditional desktops and legacy servers, and `ARM64` (alongside the open `RISC-V` standard) powering smartphones, Apple Silicon laptops, and energy-efficient cloud servers.\n\nBecause the ISA acts as a formal contract between software and silicon, applications don’t have to be rewritten for every new chip generation. Competing manufacturers can completely redesign internal circuits while running the exact same compiled software.',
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
        tr: 'Komut seti tasarımları iki ana felsefeye ayrılır. **CISC** (Complex Instruction Set Computer, ör. `x86-64`) `1–15` bayt arasında değişken uzunluklu, tek bir komutta hem bellekten veri okuyup hem aritmetik yapabilen karmaşık komutlar sunar. **RISC** (Reduced Instruction Set Computer, ör. `ARM64`, `RISC-V`) ise sabit 32-bit genişlikte sade **Load/Store** mimarisi izler: bellek yalnızca özel yükle/kaydet komutlarıyla okunur ve tüm matematik işlemleri doğrudan **Register** (çip içi hızlı yazmaç) birimleri üzerinde yapılır.\n\nModern `x86-64` işlemcilerinin ön ucu, karmaşık CISC komutlarını arka planda RISC benzeri küçük **μops (mikro-operasyon)** parçalarına bölerek yürütür; fakat değişken uzunluklu komut sınırlarını çözmek ekstra silikon ve elektrik harcar. Sabit genişlikli RISC komutları paralel olarak çok daha kolay çözülür, daha geniş genel yazmaç dosyaları sunar (ARM64’te 31 adet 64-bit register) ve watt başına performansta öne çıkar; her iki aile de **SIMD** (Single Instruction, Multiple Data) vektör birimleriyle (x86 `AVX2`/`AVX-512`, ARM `NEON`/`SVE`) video ve yapay zeka gibi işlerde tek komutta çoklu veri işler.\n\nDerlenmiş bir program yalnızca hedef ISA’ya değil, işletim sisteminin fonksiyon çağırma ve sistem çağrısı kurallarını belirleyen **ABI (Application Binary Interface)** sözleşmesine de bağlıdır. Bu nedenle ARM64 mimarili bir Apple Silicon bilgisayarda derlenen ikili dosya veya Docker imajı `x86-64` sunucuda `exec format error` hatasıyla çöker; üretim CI/CD hatlarında `linux/amd64` ve `linux/arm64` için çoklu mimari (**multi-arch**) derleme standarttır.',
        en: 'Instruction sets divide into two design philosophies. **CISC** (Complex Instruction Set Computer, notably `x86-64`) encodes variable-length (`1–15` byte) instructions capable of reading memory and performing arithmetic in a single command. **RISC** (Reduced Instruction Set Computer, such as `ARM64` and `RISC-V`) enforces fixed 32-bit **Load/Store** instructions, keeping memory access separate so all arithmetic executes strictly on fast on-chip **Registers**.\n\nModern `x86-64` front-ends internally crack complex commands into RISC-like **micro-ops (μops)**, spending extra silicon and power to parse variable instruction boundaries. Fixed-width RISC instructions decode cleanly in parallel, expose larger general-purpose register files (`31 × 64-bit` registers on ARM64), and lead in performance-per-watt across mobile and cloud servers; both families further add **SIMD** (Single Instruction, Multiple Data) vector units (`AVX2`/`AVX-512` on x86, `NEON`/`SVE` on ARM) to crunch packed data arrays in one cycle.\n\nEvery compiled executable is coupled to both its target ISA and the OS **ABI** (Application Binary Interface—binary rules for argument registers, stack alignment, and syscalls). Shipping an ARM64 binary or container image built on Apple Silicon straight to an `x86-64` Linux VM fails immediately with `exec format error`, making multi-arch (`linux/amd64`, `linux/arm64`) CI/CD builds standard practice.',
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
        tr: 'Bir ekrandaki milyonlarca pikselin rengini hesaplamak veya dev bir yapay zeka ağında milyonlarca ağırlığı çarpmak istediğinde, her öğeye neredeyse aynı basit formül uygulanır. Tek bir süper zeki işçinin bunları sırayla tek tek yapması ne kadar hızlı olursa olsun bu dev hacmin altında ezilir ve işlem dakikalar sürer.\n\n**GPU (Grafik İşlem Birimi)**, çipin tasarım önceliklerini tersine çevirir: az sayıda karmaşık ve karar odaklı CPU çekirdeği yerine, silikonun neredeyse tamamını binlerce küçük ve sade matematik işçisiyle doldurur. Tek bir işçi tek başına CPU çekirdeğinden yavaştır, ancak binlercesi aynı anda aynı komutu koştuğunda toplam iş hacmi (**Throughput**) devasa boyutlara ulaşır.\n\nÖte yandan her görev GPU’ya uygun değildir: sık `if/else` dallanmaları içeren işlerde paralel şeritler birbirini bekler, küçük verilerde ise taşıma süresi kazancı yutar. Başlangıçta oyun dünyalarını gerçek zamanlı çizmek için doğan GPU’lar, derin sinir ağlarının da aynı dev paralel matris çarpımlarına dayanması sayesinde modern yapay zekanın ana motoruna dönüşmüştür.',
        en: 'Computing colors for millions of pixels or multiplying weights inside a large neural network applies the exact same simple math across millions of independent numbers. Even the sharpest single worker running step-by-step cannot keep up with that sheer volume.\n\nA **GPU (Graphics Processing Unit)** flips silicon priorities upside down: instead of spending chip area on huge caches and branch logic for a few genius CPU cores, it packs thousands of small, simple math workers onto one die. Each worker alone is slower than a CPU core, yet thousands marching together produce staggering total **throughput**.\n\nNot every problem benefits, though: irregular `if/else` branching forces parallel lanes to stall and wait for one another, and tiny datasets lose more time traveling to the card than they save. Originally built for 3D games and video, GPUs became the engine of modern AI because neural networks rely on those exact same massive parallel matrix multiplications.',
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
        tr: 'GPU’lar **SIMT** (Single Instruction, Multiple Threads — tek komutla çoklu iş parçacığı) modeliyle 32 thread’lik **Warp** (AMD mimarisinde **Wavefront**) gruplarını tek bir ortak komut kontrol birimi altında kilit adımla yürütür. CPU’nun büyük L3 önbelleklere ve dallanma tahmincilerine ayırdığı silikon alanı burada devasa yazmaç dosyalarına, özel matris hızlandırıcılarına (**Tensor Core**, tek döngüde `16×16` gibi matris bloklarını çarpan birimler) ve saniyede `1–3 TB/s` bant genişliği sunan **HBM** (High Bandwidth Memory) veya **GDDR VRAM** video belleği veri yollarına ayrılır.\n\nBir GPU hesaplama işlevi (**Kernel**) başlatıldığında veriler ana sistem RAM’inden **PCIe** (Peripheral Component Interconnect Express) hattı üzerinden VRAM’e kopyalanır ve binlerce thread bloğu GPU’nun **SM (Streaming Multiprocessor)** çekirdek kümelerine dağıtılır. Bir Warp yavaş VRAM’den veri beklerken SM sıfır maliyetli donanım geçişiyle anında hazır bekleyen başka bir Warp’a geçer; yüzlerce döngülük bellek gecikmesini başka işle örtme tekniğine **Latency Hiding** denir.\n\nParalel hızlanmanın sınırını **Amdahl Yasası** belirler: bir işin paralelleştirilemeyen ardışık kısmı, ne kadar çok çekirdek eklersen ekle toplam hızlanmayı yukarıdan sınırlar. Ayrıca aynı Warp içindeki thread’ler `if/else` dallanmasında farklı yönlere saparsa (**Warp Divergence**) donanım iki dalı sırayla yürütmek zorunda kalır ve hız düşer; çok küçük veri setlerinde ise PCIe üzerinden kopyalama gecikmesi GPU’da kazanılan süreyi tamamen yutabilir.',
        en: 'GPUs execute via a **SIMT** (Single Instruction, Multiple Threads) model, issuing one shared instruction stream across 32-thread lockstep squads called **Warps** (or **Wavefronts** on AMD). Rather than spending die area on deep L3 caches and branch predictors, GPUs pack massive register files, matrix accelerators (**Tensor Cores**—dedicated units that multiply whole `16×16` tiles in a single clock cycle), and wide **HBM** (High Bandwidth Memory) or **GDDR VRAM** buses delivering `1–3 TB/s` of memory bandwidth.\n\nLaunching a GPU compute function (**Kernel**) copies tensors from host RAM over the **PCIe** (Peripheral Component Interconnect Express) bus into VRAM and assigns thread blocks across **SMs** (Streaming Multiprocessors). When one warp stalls ~400 cycles waiting on VRAM, the SM switches with zero scheduling overhead to another ready warp—masking long memory stalls through **Latency Hiding** so math pipelines stay saturated.\n\nOverall speedup remains bounded by **Amdahl’s Law**: whatever serial fraction of a program cannot run in parallel caps total acceleration no matter how many GPU cores you add (if 10% is serial, maximum speedup is 10×). Moreover, when threads inside one warp take divergent `if/else` branches (**Warp Divergence**), the hardware serializes both paths, and tiny payloads lose more time to PCIe copies than parallel compute saves.',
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

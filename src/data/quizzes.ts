import type { ConceptQuiz } from '../types/atlas';

export const CONCEPT_QUIZZES: ConceptQuiz[] = [
  // ==================== INTUITION QUIZZES (ACT 1: CORE MENTAL MODEL) ====================
  // Theory
  {
    nodeId: 'discrete-math',
    mode: 'intuition',
    question: {
      tr: 'Bilgisayarların sürekli sayılar yerine neden "ayrık" (tek tek sayılabilen) adımlarla düşünmesi gerekir?',
      en: 'Why does Computer Science rely on "discrete" (countable) math rather than smooth continuous curves?',
    },
    options: [
      {
        tr: 'Bilgisayar içinde yarım elektrik sinyali veya 1,5 düğüm yoktur; bitler ve adımlar kesiklidir',
        en: 'Inside hardware there is no "half bit" or "1.5 steps"—everything is crisp, countable units',
      },
      { tr: 'Bilgisayarlar ondalıklı sayıları hiç toplayamaz', en: 'Computers cannot add decimals at all' },
      { tr: 'İnternet kabloları yalnızca tek sayıları taşır', en: 'Cables can only carry odd integers' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Dijital sistemler 0/1 sinyalleri, tam adımlar ve sonlu kümeler üzerine kurulu olduğu için ayrık matematik doğrudan bunların dilidir.',
      en: 'Digital systems operate on discrete bits, distinct steps, and finite sets—exact fits for discrete math.',
    },
  },
  {
    nodeId: 'graph-theory',
    mode: 'intuition',
    question: {
      tr: 'Harita yollarını, sosyal ağları ve internet yönlendiricilerini modellemek için neden Graf (Düğüm + Kenar) yapısı kullanılır?',
      en: 'Why do maps, social feeds, and internet routers model their data as Graphs (Nodes + Edges)?',
    },
    options: [
      {
        tr: 'Çünkü her şeyin tek sıraya dizilemediği karmaşık bağlantıları doğal biçimde temsil eder',
        en: 'Because Graphs naturally capture arbitrary many-to-many connections that don’t fit a straight line',
      },
      { tr: 'Çünkü graflar hiç RAM tüketmez', en: 'Because Graphs use zero memory' },
      { tr: 'Sadece iki boyutlu resimleri çizmek için vardır', en: 'Graphs exist solely for drawing chart graphics' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Şehirler (düğümler) ve aralarındaki yollar (kenarlar) gibi çok yönlü ilişkiler düz listeye sığmaz; graf tam bunun için vardır.',
      en: 'Interconnected cities, friends, and links cannot live in one linear list—Graphs express relationships directly.',
    },
  },
  {
    nodeId: 'automata',
    mode: 'intuition',
    question: {
      tr: 'Otomat (Durum Makinesi) fikri günlük hayatta en çok hangi düzene benzer?',
      en: 'What everyday system best mirrors how a State Machine (Automaton) behaves?',
    },
    options: [
      {
        tr: 'Belirli kurallarla Yeşil -> Sarı -> Kırmızı arasında geçen trafik ışığı veya otomat makinesi',
        en: 'A traffic light or vending machine moving between clear states only on valid inputs',
      },
      { tr: 'Rastgele karıştırılmış bir kitap yığını', en: 'A shuffled pile of books' },
      { tr: 'Sınırsız bellekli bir video dosyası', en: 'An uncompressed video stream' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Bir sistem aynı anda yalnızca tek bir geçerli durumda bulunur ve izin verilen kurallarla sıradaki duruma geçer.',
      en: 'A machine sits in one well-defined state at a time and transitions predictably when events arrive.',
    },
  },

  // Programming
  {
    nodeId: 'memory-management',
    mode: 'intuition',
    question: {
      tr: 'Programlar artık ihtiyaç duymadıkları geçici verileri bellekten temizlemezse zamanla ne olur?',
      en: 'What happens if running programs keep claiming memory for temporary work without ever freeing it?',
    },
    options: [
      {
        tr: 'Boş RAM tükenir, sistem yavaşlar ve uygulama çöker',
        en: 'Free RAM drains away until the app slows down and crashes',
      },
      { tr: 'CPU çekirdek sayısı otomatik ikiye katlanır', en: 'CPU core count doubles automatically' },
      { tr: 'Kod otomatik olarak Python’a çevrilir', en: 'The code compiles itself into Python' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Masanın üstünde biten işin kâğıtlarını kaldırmazsan yeni iş açacak yer kalmaması gibi, bellek de düzenli geri verilmelidir.',
      en: 'Just like clearing finished scratch paper off your desk, RAM must be reclaimed for new tasks.',
    },
  },
  {
    nodeId: 'git-vcs',
    mode: 'intuition',
    question: {
      tr: 'Yeni bir özellik denerken ana projeyi bozma korkusunu ortadan kaldıran Git alışkanlığı nedir?',
      en: 'How does Git remove the fear of breaking working code when trying an experimental feature?',
    },
    options: [
      {
        tr: 'Ayrı bir dal (Branch) açıp izole çalışmak, beğenirsen ana yola birleştirmek',
        en: 'Creating an isolated Branch (like a save slot) and merging back only when ready',
      },
      { tr: 'Dosyayı `son_final_v9.zip` diye masaüstüne kopyalamak', en: 'Copying folders as `final_v9.zip` on Desktop' },
      { tr: 'Tüm yorum satırlarını silmek', en: 'Deleting all comments first' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Branch açmak çalışan ana kopyaya dokunmadan paralel bir çalışma alanı verir; beğenmezsen tek tıkla geri dönersin.',
      en: 'Branches give you a safe parallel sandbox without touching stable code.',
    },
  },
  {
    nodeId: 'rust-ownership',
    mode: 'intuition',
    question: {
      tr: 'Bir bellek parçasının aynı anda yalnızca tek bir "sahibi" (Owner) olması hangi gündelik problemi önler?',
      en: 'What everyday bug does giving each piece of memory one clear Owner prevent?',
    },
    options: [
      {
        tr: 'İki ayrı kod parçasının aynı not defterini aynı anda karalayıp veya birinin çöpe attığını diğerinin okumaya çalışmasını',
        en: 'Two parts of a program editing or throwing away the same shared note under each other’s feet',
      },
      { tr: 'İnternet modeminin ısınmasını', en: 'Wi-Fi router overheating' },
      { tr: 'CSS renklerinin değişmesini', en: 'CSS buttons shifting hue' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sahiplik kuralı, verinin kime ait olduğunu ve ne zaman temizleneceğini derleme anında netleştirerek çakışmaları önler.',
      en: 'Clear ownership avoids simultaneous edits and use-after-free surprises.',
    },
  },

  // DSA
  {
    nodeId: 'big-o',
    mode: 'intuition',
    question: {
      tr: 'Algoritmaları ölçerken neden sadece "2 milisaniye sürdü" demek yerine girdi büyüdükçe iş yükünün artış hızına bakarız?',
      en: 'Why do we measure growth trends as data scales instead of saying "my function took 2ms on my laptop"?',
    },
    options: [
      {
        tr: 'Çünkü 100 kişide 2 ms süren bir yöntem, 100.000 kişide dakikalara çıkıp sistemi kilitleyebilir',
        en: 'Because an approach taking 2ms on 100 users can explode into minutes at 100,000 users',
      },
      { tr: 'Çünkü bilgisayar saatleri saniyeleri yanlış ölçer', en: 'Because CPU clocks cannot count milliseconds' },
      { tr: 'Çünkü tüm algoritmalar aynı hızdadır', en: 'Because all algorithms grow identically' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Büyüme eğrisi, veri 10 kat arttığında emeğin aynı mı kalacağını yoksa 100 katına mı çıkacağını önceden görmeni sağlar.',
      en: 'Growth curves predict whether 10x users means 1x work or 100x meltdown.',
    },
  },
  {
    nodeId: 'hash-tables',
    mode: 'intuition',
    question: {
      tr: 'Hash Tablosu mantığı aradığın bilgiyi milyonlarca kayıt arasından neden tek adımda bulabilir?',
      en: 'Why can a Hash Table locate an item out of millions in roughly one jump?',
    },
    options: [
      {
        tr: 'Anahtardan doğrudan raf numarasını hesaplayıp diğer rafları hiç gezmeden oraya zıpladığı için',
        en: 'It computes the exact locker address straight from the key, skipping all other lockers',
      },
      { tr: 'Tüm verileri alfabetik olarak baştan sona hızlı okuduğu için', en: 'It scans every slot linearly very fast' },
      { tr: 'Sadece son eklenen öğeyi sakladığı için', en: 'It deletes old items automatically' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Vestiyerde adını söyleyip doğrudan raf numaranı almak gibi, arama yapmak yerine adresi hesaplarız.',
      en: 'Like computing a coat-check cubby directly from your name rather than searching every hook.',
    },
  },
  {
    nodeId: 'search-sort',
    mode: 'intuition',
    question: {
      tr: 'Kalın bir sözlükte aradığın kelimeyi bulmak için neden 1. sayfadan başlamak yerine tam ortayı açarsın?',
      en: 'Why do you open a thick dictionary in the middle instead of flipping from page 1?',
    },
    options: [
      {
        tr: 'Veri sıralı olduğu için tek bakışta kitabın yarısını tamamen eleyebildiğin için',
        en: 'Because sorted order lets one glance rule out an entire half of the book immediately',
      },
      { tr: 'Sözlükler rastgele dizildiği için', en: 'Because dictionaries are unsorted' },
      { tr: 'İlk sayfalar boş olduğu için', en: 'Because early pages are blank' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sıralı veride her adımda arama alanını yarıya bölmek dev listeleri bile birkaç adımda küçültür.',
      en: 'Halving a sorted range each step shrinks giant lists in just a handful of checks.',
    },
  },
  {
    nodeId: 'trees-heaps',
    mode: 'intuition',
    question: {
      tr: 'Klasörlerin iç içe durduğu bir bilgisayar diskini neden düz bir liste yerine Ağaç (Tree) yapısıyla modelleriz?',
      en: 'Why does your computer model nested folders as a Tree instead of one flat list?',
    },
    options: [
      {
        tr: 'Kapsayan-kapsanan (ebeveyn-çocuk) hiyerarşisini ve hızlı alt dal aramasını doğal olarak gösterdiği için',
        en: 'It naturally expresses parent-child hierarchy and lets you narrow into one branch fast',
      },
      { tr: 'Ağaçlarda tek kök olamadığı için', en: 'Trees disallow root nodes' },
      { tr: 'Dosyalar sadece yaprak renkte saklandığı için', en: 'Files must be green' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Şirket şemaları, dosya klasörleri ve veritabanı fihristleri kökten dallara ayrılan hiyerarşik ağaç mantığıyla hızlı gezilir.',
      en: 'Hierarchies let you skip irrelevant branches immediately.',
    },
  },

  // Architecture
  {
    nodeId: 'cpu-pipeline',
    mode: 'intuition',
    question: {
      tr: 'Çamaşırhanede bir makine yıkarken diğerinin kurutması örneği CPU’nun hangi hızlandırma fikrini anlatır?',
      en: 'How does overlapping washing and drying loads in a laundromat mirror a CPU’s main speed trick?',
    },
    options: [
      {
        tr: 'İlk iş bitmeden sıradakini önceki boşalan aşamaya sokarak işleri paralel kaydırmayı (montaj bandı)',
        en: 'Starting the next instruction’s earlier stage while the previous one finishes later stages',
      },
      { tr: 'Her işi sırayla bitmeden başlatmamayı', en: 'Waiting completely idle between each task' },
      { tr: 'Çamaşırları hiç yıkamadan paketlemeyi', en: 'Skipping decoding altogether' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Montaj bandında her istasyon aynı anda farklı bir arabanın parçasını işlediği için toplam verim katlanır.',
      en: 'Keeping every stage busy simultaneously multiplies instruction throughput.',
    },
  },
  {
    nodeId: 'memory-hierarchy',
    mode: 'intuition',
    question: {
      tr: 'Bilgisayarda neden tek bir devasa süper-hızlı bellek yerine küçük önbellek, orta RAM ve büyük SSD katmanları vardır?',
      en: 'Why do computers combine tiny ultra-fast caches, medium RAM, and large SSDs instead of one giant ultra-fast memory?',
    },
    options: [
      {
        tr: 'En hızlı bellek çok pahalı ve küçük yer kaplarken, ucuz bellek büyük ama yavaştır; katmanlar hızla maliyeti dengeler',
        en: 'Fastest memory is physically tiny and expensive while cheap storage is slow—tiers balance speed & budget',
      },
      { tr: 'SSD elektrik olmadan veriyi sildiği için', en: 'Because SSDs wipe on reboot' },
      { tr: 'RAM yalnızca ses dosyalarını tutabildiği için', en: 'Because RAM only holds audio' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Masandaki kalemlik + dolap + depo düzeni gibi, sık gerekenleri işlemcinin hemen yanına koymak maliyeti patlatmadan hız kazandırır.',
      en: 'Keeping hot items close to the CPU while storing bulk archives cheaply gives the illusion of fast + huge memory.',
    },
  },
  {
    nodeId: 'twos-complement-ieee754',
    mode: 'intuition',
    question: {
      tr: 'Sadece `0` ve `1` anahtarlarından oluşan bir makinede eksi sayıları (`-5`) ve kesirleri (`3.14`) saklamak neden özel anlaşma gerektirir?',
      en: 'Why do computers need special encoding conventions just to store `-5` or `3.14`?',
    },
    options: [
      {
        tr: 'Donanımda fiziksel olarak `-` işareti veya virgül anahtarı yoktur; her şey 0/1 desenleriyle kodlanır',
        en: 'Hardware wires have no minus sign or decimal dot—every sign and fraction must map cleanly to bits',
      },
      { tr: 'Bilgisayarlar sıfırdan küçük sayıları hesaplayamaz', en: 'Hardware cannot subtract' },
      { tr: 'Ondalık sayılar yalnızca metin olarak saklanır', en: 'All numbers are stored as plain text' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Donanım yalnızca açık/kapalı sinyali bildiği için işaret ve ondalık basamak bilgisi sabit bit kalıpları üzerinde anlaşılarak saklanır.',
      en: 'Since silicon only sees voltage highs and lows, negative signs and fractions live inside agreed bit patterns.',
    },
  },

  // OS
  {
    nodeId: 'kernel-syscalls',
    mode: 'intuition',
    question: {
      tr: 'İndirdiğin sıradan bir uygulama neden diske veya kameraya kendi başına direkt erişemez ve çekirdekten izin ister?',
      en: 'Why must a regular downloaded app ask the OS Kernel for permission instead of reading raw disk/camera directly?',
    },
    options: [
      {
        tr: 'Kötü veya hatalı bir programın başka uygulamaların sırlarını ve işletim sistemini bozmasını engellemek için',
        en: 'To stop buggy or malicious apps from spying on other apps or corrupting shared hardware',
      },
      { tr: 'Uygulamalar disk kablolarının rengini bilmediği için', en: 'Because apps don’t know SATA wire colors' },
      { tr: 'Kullanıcı arayüzünü renklendirmek için', en: 'To render rounded UI corners' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Banka veznesi güvenlik camı gibi çekirdek, donanımla uygulamalar arasında güvenli denetim kapısı görevi görür.',
      en: 'Like a bank teller window, the Kernel checks every request before touching shared hardware.',
    },
  },
  {
    nodeId: 'process-thread',
    mode: 'intuition',
    question: {
      tr: 'Bir uygulamanın kendi içindeki farklı görevleri aynı anda yapması (ör. indirme yaparken ekranı akıcı çizmesi) nasıl sağlanır?',
      en: 'How does one app download a large file while still letting you scroll smoothly at the same time?',
    },
    options: [
      {
        tr: 'Aynı programın çalışma alanını paylaşan birden çok paralel iş parçacığı (Thread) çalıştırarak',
        en: 'By running multiple worker flows (Threads) sharing that program’s workspace concurrently',
      },
      { tr: 'Bilgisayarı her saniye kapatıp açarak', en: 'By rebooting between frames' },
      { tr: 'Dosyayı önce kâğıda yazdırarak', en: 'By printing the payload first' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Tek mutfakta birden fazla aşçının çalışması gibi, iş parçacıkları aynı uygulama içinde görevleri bölüşür.',
      en: 'Like multiple cooks sharing one kitchen, worker flows divide tasks concurrently.',
    },
  },
  {
    nodeId: 'concurrency-deadlock',
    mode: 'intuition',
    question: {
      tr: 'İki işçi tek bir makası ve tek bir yapıştırıcıyı kullanmak isterken ikisi de elindekini bırakmadan diğerininkini beklerse ne olur?',
      en: 'What happens if two workers need both scissors and glue, each holds one, and neither lets go until the other yields?',
    },
    options: [
      {
        tr: 'İki iş de sonsuza kadar kilitlenir kalır (Deadlock)',
        en: 'Both freeze forever waiting on each other (Deadlock)',
      },
      { tr: 'İşler 2 kat hızlanır', en: 'Work finishes twice as fast' },
      { tr: 'İkinci bir makas kendiliğinden oluşur', en: 'A duplicate tool appears magically' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Karşılıklı bekleme döngüsü kırılmadıkça iki taraf da tek adım ilerleyemez ve sistem donar.',
      en: 'Without breaking the mutual waiting cycle, neither worker can make progress.',
    },
  },
  {
    nodeId: 'virtual-memory',
    mode: 'intuition',
    question: {
      tr: 'Bilgisayarda aynı anda 20 program açıkken her program nasıl "sanki tüm RAM sadece bana aitmiş" gibi çakışmadan adres kullanır?',
      en: 'When 20 apps run at once, how does each app use clean memory addresses without overwriting another app?',
    },
    options: [
      {
        tr: 'İşletim sistemi her uygulamaya sanal bir adres dünyası verir ve bunları fiziksel RAM’e gizlice eşler',
        en: 'The OS hands each app a private virtual address illusion and translates it behind the scenes',
      },
      { tr: 'Her program kendi fiziksel RAM çubuğunu takar', en: 'Each app buys its own RAM stick' },
      { tr: 'Programlar sırayla saatte bir açılır', en: 'Apps take hourly turns' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Her otel odasının "1. dolap" diyebilmesi gibi, sanal adresler uygulamaları hem yalıtır hem güvenli tutar.',
      en: 'Giving every app its own virtual map guarantees isolation and safety.',
    },
  },
  {
    nodeId: 'containers',
    mode: 'intuition',
    question: {
      tr: '"Benim bilgisayarımda çalışıyordu ama sunucuda bozuldu" sorununu konteynerler en pratik nasıl çözer?',
      en: 'How do containers solve the classic "it worked on my laptop, why did it break on the server?" headache?',
    },
    options: [
      {
        tr: 'Uygulamayı çalıştığı kütüphaneler ve ayarlarla birlikte tek bir izole kutu halinde paketleyerek',
        en: 'By shipping the app together with its exact dependencies in a clean isolated box',
      },
      { tr: 'Her geliştiriciye aynı fiziksel bilgisayarı kargolayarak', en: 'By mailing the same laptop to every server room' },
      { tr: 'Tüm kodları silip baştan yazarak', en: 'By rewriting code on every server' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Konteyner apartman dairesi gibidir: aynı binanın çekirdeğini paylaşırken uygulamaya her yerde özdeş bir oda verir.',
      en: 'Like standardized shipping containers, every server runs the exact same sealed environment.',
    },
  },

  // Networking
  {
    nodeId: 'dns',
    mode: 'intuition',
    question: {
      tr: 'Tarayıcıya `142.250.185.78` gibi sayılar yerine neden `google.com` yazarız ve bu çeviriyi ne yapar?',
      en: 'Why can we type readable names like `cs-atlas.dev` instead of memorizing server numbers?',
    },
    options: [
      {
        tr: 'DNS internetin telefon rehberi gibi alan adını gerçek sayısal IP adresine çevirdiği için',
        en: 'DNS acts like an internet phonebook translating readable names into numeric IP addresses',
      },
      { tr: 'Sunucular sadece kelimeleri anlayabildiği için', en: 'Routers only understand English words' },
      { tr: 'İsimler veriyi şifrelediği için', en: 'Domain names encrypt traffic' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'İnsanlar kelimeleri, ağ cihazları ise sayısal IP adreslerini kolay işler; DNS aradaki köprüdür.',
      en: 'Humans remember names; routers route numbers—DNS bridges both seamlessly.',
    },
  },
  {
    nodeId: 'tcp-udp',
    mode: 'intuition',
    question: {
      tr: 'Ağda veri gönderirken "taahhütlü mektup" (kayıpsız teslimat) ile "hızlı kartpostal" (hız öncelikli) arasındaki temel fark nedir?',
      en: 'What is the intuitive tradeoff between "registered signed delivery" vs "fast postcards" across a network?',
    },
    options: [
      {
        tr: 'Biri kayıp paketi yeniden isteyip sırayı garantilerken diğeri hız için tek tük kaybı göze alır',
        en: 'One waits and resends lost pieces to guarantee order; the other prioritizes speed over re-sending old pieces',
      },
      { tr: 'Hızlı olan daha fazla kablo kullanır', en: 'Fast postcards require two fiber cables' },
      { tr: 'Taahhütlü olan internetsiz çalışır', en: 'Signed delivery works without cables' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Dosya indirirken eksik bayt istemezsin; canlı yayında ise 1 saniye önceki donmuş kareyi beklemektense devam etmek istersin.',
      en: 'Downloads need every byte intact; live calls prefer staying live over replaying dropped frames.',
    },
  },
  {
    nodeId: 'distributed-cap',
    mode: 'intuition',
    question: {
      tr: 'İki şehirdeki sunucuların arasındaki fiber kablo koptuğunda (iletişim kesildiğinde) sistem neden zor bir seçim yapmak zorundadır?',
      en: 'When the network cable between two server cities snaps, why must a distributed system make a tough choice?',
    },
    options: [
      {
        tr: 'Ya iki tarafın verisi birbiriyle çelişmesin diye bir tarafı bekletecek ya da eski veri riskini göze alıp açık tutacaktır',
        en: 'Either pause one side to prevent conflicting truths, or stay open risking temporary disagreement',
      },
      { tr: 'Çünkü kablo kopunca elektrik tamamen kesilir', en: 'Because snapping fiber cuts wall electricity' },
      { tr: 'Çünkü sunucular aynı anda sadece 1 kullanıcı alabilir', en: 'Because each city holds only 1 user' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'İki şube birbirine telefon edemiyorken son koltuğu ikisinin birden satmaması için ya satış durur ya da sonradan düzeltme göze alınır.',
      en: 'Without live communication, two offices can’t guarantee agreement on the last seat unless one pauses.',
    },
  },
  {
    nodeId: 'consistent-hashing',
    mode: 'intuition',
    question: {
      tr: 'Bir süpermarket rafına 1 yeni dolap eklendiğinde neredeyse tüm ürünleri yerinden oynatmamak için ne yapmak mantıklıdır?',
      en: 'When adding one extra storage locker to 10 existing lockers, what smart layout avoids shuffling almost every item?',
    },
    options: [
      {
        tr: 'Dolapları bir çember üzerine koyup yeni dolaba yalnızca hemen yanındaki komşudan küçük bir pay aktarmak',
        en: 'Arrange lockers around a circle so the new locker only takes a fair slice from its neighbor',
      },
      { tr: 'Her dolaptaki ürünleri çöpe atıp baştan toplamak', en: 'Empty all 10 lockers and rebuild from scratch' },
      { tr: 'Ürün isimlerini silmek', en: 'Erase all labels' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Çembersel paylaşım sayesinde 1 sunucu eklenip çıktığında sistemin geri kalanı neredeyse hiç sarsılmaz.',
      en: 'Ring placement keeps ~90% of existing items untouched when capacity changes.',
    },
  },

  // Databases
  {
    nodeId: 'relational-sql',
    mode: 'intuition',
    question: {
      tr: 'Müşterinin adresini her sipariş satırına tekrar yazmak yerine neden Müşteriler ve Siparişler tablolarını ayırırız?',
      en: 'Why keep Customers and Orders in separate linked tables instead of copying a customer’s address onto every order?',
    },
    options: [
      {
        tr: 'Veri tekrarını önleyip adres değiştiğinde tek yerden hatasız güncellemek için',
        en: 'To avoid duplicate copies so updating an address in one row keeps every order accurate',
      },
      { tr: 'Tablolar en fazla 2 sütun alabildiği için', en: 'Tables cannot exceed 2 columns' },
      { tr: 'Diskler metinleri okuyamadığı için', en: 'Disks refuse repeated strings' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Temiz bağlanan ayrı tablolar hem yerden tasarruf ettirir hem bir yerde güncellenip başka yerde eski kalma hatalarını bitirir.',
      en: 'Linking normalized tables stops half-updated stale copies.',
    },
  },
  {
    nodeId: 'db-indexing',
    mode: 'intuition',
    question: {
      tr: '1.000 sayfalık bir ders kitabında belirli bir kavramı 1. sayfadan okuyarak aramak yerine neden arka sayfadaki fihriste bakarız?',
      en: 'Why check the index at the back of a 1,000-page textbook instead of reading page 1 through 1,000?',
    },
    options: [
      {
        tr: 'Milyonlarca satırı taramadan doğrudan aranan kaydın bulunduğu sayfaya zıplamak için',
        en: 'To jump straight to the exact page in a few hops instead of scanning every single row',
      },
      { tr: 'Fihrist kitaptaki hataları sildiği için', en: 'Indexes fix typos automatically' },
      { tr: 'Sayfa numaralarını gizlemek için', en: 'To hide page numbers' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Küçük bir ekstra fihrist tutma maliyeti sayesinde arama süresi dakikalardan milisaniyelere iner.',
      en: 'Maintaining a small ordered index cuts search time by orders of magnitude.',
    },
  },
  {
    nodeId: 'acid-transactions',
    mode: 'intuition',
    question: {
      tr: 'Para transferinde "Ali’den düş, Veli’ye ekle" iki adımının tek paket (Transaction) sayılması neyi korur?',
      en: 'Why wrap "deduct from Alice" and "credit to Bob" into one indivisible Transaction?',
    },
    options: [
      {
        tr: 'Tam ortada elektrik kesilirse paranın buhar olmamasını — ya ikisi birden olur ya hiçbiri olmaz',
        en: 'So a mid-transfer crash never vanishes money—either both steps complete or both roll back',
      },
      { tr: 'İnternet faturasını yarıya düşürmeyi', en: 'Cutting bandwidth bills in half' },
      { tr: 'Kullanıcı arayüzünü koyu tema yapmayı', en: 'Switching UI themes' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Ya hep ya hiç kuralı yarım kalmış işlemleri güvenle geri sararak sistemin tutarlılığını korur.',
      en: 'All-or-nothing guarantees ensure partial failures never corrupt real balances.',
    },
  },
  {
    nodeId: 'caching-redis',
    mode: 'intuition',
    question: {
      tr: 'Aynı anda 100.000 kişinin açtığı bir sayfanın verisini her defasında diskten hesaplamak yerine neden RAM’de hazır bekletiriz?',
      en: 'Why keep a frequently requested page ready in RAM instead of recalculating from disk for 100,000 visitors?',
    },
    options: [
      {
        tr: 'Tekrarlı ağır işi tek sefer yapıp sonraki binlerce kişiye mikrosaniyede yanıt dönmek için',
        en: 'To compute heavy results once and serve thousands of repeat reads in sub-milliseconds',
      },
      { tr: 'Diskler günde yalnızca 10 kez okunabildiği için', en: 'Disks lock after 10 reads' },
      { tr: 'RAM hiç elektrik tüketmediği için', en: 'RAM uses zero electricity' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Kütüphane masasına çok sorulan sayfanın fotokopisini koymak gibi, önbellek hem hızı uçurur hem veritabanını korur.',
      en: 'Caching shields databases from repetitive traffic and slashes user wait time.',
    },
  },

  // AI & Security
  {
    nodeId: 'cryptography',
    mode: 'intuition',
    question: {
      tr: 'İnternet gibi herkesin dinleyebileceği bir kanaldan hiç tanışmadığın bir sunucuya nasıl gizli bilgi yollayabilirsin?',
      en: 'How can you send a private message over public Wi-Fi to a server you have never met in person?',
    },
    options: [
      {
        tr: 'Herkesin kilitleyebildiği bir "açık kilit" ile kilitleyip yalnız alıcıdaki "gizli anahtar" ile açmasını sağlayarak',
        en: 'By locking it with a public padlock that only the receiver’s private key can unlock',
      },
      { tr: 'Mesajı küçük harflerle yazarak', en: 'By typing in lowercase' },
      { tr: 'Sayfayı 3 kez yenileyerek', en: 'By refreshing the page 3 times' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Matematiksel açık/gizli anahtar çifti, önceden parola paylaşmadan güvenli tünel kurmayı mümkün kılar.',
      en: 'Public/private key math solves secret exchange across untrusted wires.',
    },
  },
  {
    nodeId: 'auth-tls',
    mode: 'intuition',
    question: {
      tr: 'Kimlik Kontrolü ("Sen kimsin?") ile Yetkilendirme ("Buraya girmeye iznin var mı?") neden iki ayrı sorudur?',
      en: 'Why must systems separate "Who are you?" (Authentication) from "What can you do?" (Authorization)?',
    },
    options: [
      {
        tr: 'Biletli bir yolcu olduğunu kanıtlaman, uçağın kokpitine girme yetkin olduğu anlamına gelmez',
        en: 'Proving you hold a valid boarding pass does not grant you permission to enter the cockpit',
      },
      { tr: 'İkisi de aynı şifre kelimesini kontrol eder', en: 'They always check the same button' },
      { tr: 'Yalnızca admin kullanıcılar şifre kullanır', en: 'Only admins authenticate' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Önce kimlik doğrulanır, ardından her işlemde kullanıcının o kaynağa yetkisi olup olmadığı ayrıca denetlenir.',
      en: 'First prove identity, then verify permissions per resource every time.',
    },
  },
  {
    nodeId: 'machine-learning',
    mode: 'intuition',
    question: {
      tr: 'Bir fotoğrafta kedi olup olmadığını bulmak için neden 1.000 tane `if/else` kuralı yazmak yerine Makine Öğrenmesi kullanırız?',
      en: 'Why use Machine Learning to spot cats in photos instead of writing 1,000 manual `if/else` rules?',
    },
    options: [
      {
        tr: 'Işık, açı ve tür sonsuz çeşitlilikte olduğu için kuralları elle yazmak yerine modelin örneklerden örüntü çıkarmasını sağlamak gerekir',
        en: 'Lighting, angles, and breeds vary endlessly—models learn statistical patterns directly from examples',
      },
      { tr: 'Çünkü `if` ifadeleri resim dosyalarında çalışmaz', en: '`if` statements refuse pixel arrays' },
      { tr: 'Modeller elektrik harcamadığı için', en: 'ML needs no compute' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'İnsanların bile tarif etmekte zorlandığı görsel/dilsel örüntüler, binlerce örnek gösterilerek çok daha isabetli öğrenilir.',
      en: 'Learning from examples solves fuzzy perception problems impossible to hard-code.',
    },
  },
  {
    nodeId: 'deep-learning-llm',
    mode: 'intuition',
    question: {
      tr: '"Kedi sütü içti çünkü **o** susamıştı" cümlesinde "**o**" kelimesinin kediyi kastettiğini modern dil modelleri nasıl anlar?',
      en: 'How do modern language models resolve that "**it**" means "the cat" in "The cat drank milk because **it** was thirsty"?',
    },
    options: [
      {
        tr: 'Cümledeki kelimeleri tek başına değil, etrafındaki diğer tüm kelimelerle bağ kurarak (bağlam dikkatiyle) değerlendirdiği için',
        en: 'By weighing relationships across surrounding words together rather than reading one word in isolation',
      },
      { tr: 'Sadece cümlenin ilk harfine baktığı için', en: 'By checking only the first letter' },
      { tr: 'İnternetten her kelimeyi tek tek arattığı için', en: 'By googling every syllable' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Bağlam ilişkisi ("banka" yanında "nehir" mi yoksa "para" mı var?) kelimenin gerçek anlamını çözer.',
      en: 'Attending across the entire context resolves ambiguity and pronouns naturally.',
    },
  },

  // Engineering Craft & Industry
  {
    nodeId: 'cicd-deployment',
    mode: 'intuition',
    question: {
      tr: 'Yeni bir güncelleme yaptığında kodu otomatik robotlara test ettirip önce küçük bir kitleye açmanın temel mantığı nedir?',
      en: 'Why let automated pipelines test every change and roll out to a tiny slice of users before everyone else?',
    },
    options: [
      {
        tr: 'İnsan dalgınlığından kaçan hataları erkenden yakalamak ve bir sorun varsa tüm kullanıcıları etkilemeden hemen geri dönmek',
        en: 'To catch human slips automatically and keep any surprise bug limited before impacting 100% of users',
      },
      { tr: 'Kullanıcıların internet hızını düşürmek', en: 'To throttle user Wi-Fi' },
      { tr: 'Git geçmişini silmek', en: 'To wipe commit logs' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Küçük adımda denemek, maden kanaryası gibi riski tüm sistemi durdurmadan erkenden fark etmeni sağlar.',
      en: 'Testing incrementally catches flaws early with minimal user disruption.',
    },
  },
  {
    nodeId: 'observability-pillars',
    mode: 'intuition',
    question: {
      tr: 'Canlı bir sistem yavaşladığında tek bir gösterge yerine hem hız grafiğine hem hata kayıtlarına hem de istek rotasına neden bakarız?',
      en: 'When a live app slows down, why inspect gauges, error diaries, and request timelines together?',
    },
    options: [
      {
        tr: 'Biri "sorun var" alarmı verirken diğerleri tam olarak "hangi adımda, neden" takıldığını gösterdiği için',
        en: 'One alerts that trouble started, while the others pinpoint *why* and *where* inside the journey it stalled',
      },
      { tr: 'Ekranı renkli doldurmak için', en: 'To make dashboards look busy' },
      { tr: 'Sunucuyu yeniden başlatmaya gerek kalmadığı için', en: 'To prevent software updates' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Doktorun ateş ölçer + hasta öyküsü + röntgeni birlikte okuması gibi farklı sinyaller birleşince kör tahmin biter.',
      en: 'Combining complementary signals eliminates blind guesswork.',
    },
  },
  {
    nodeId: 'sla-slo-budget',
    mode: 'intuition',
    question: {
      tr: 'Mühendislik ekipleri neden "%100 asla bozulmayan sistem" sözü vermek yerine ölçülebilir bir hata payı bütçeler?',
      en: 'Why do engineering teams budget a small acceptable margin of hiccups instead of promising an impossible 100% uptime?',
    },
    options: [
      {
        tr: '%100 imkansızdır ve ona yaklaşmak yeni özellik çıkarmayı felç eder; bütçe hızla güvenilirliği dengeler',
        en: '100% perfection freezes shipping new features; an explicit budget balances reliability with safe innovation',
      },
      { tr: 'Kullanıcılar bozuk siteleri daha çok sevdiği için', en: 'Users enjoy frequent crashes' },
      { tr: 'Sunucuların hafta sonları kapatılması gerektiği için', en: 'Servers must sleep on weekends' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Bütçe dolmamışken cesurca yeni özellik çıkarırsın; kesinti yaşanırsa bütçe bitene kadar sağlamlaştırmaya odaklanırsın.',
      en: 'Healthy budgets let teams ship boldly; depleted budgets trigger stability work.',
    },
  },
  {
    nodeId: 'incident-postmortem',
    mode: 'intuition',
    question: {
      tr: 'Büyük bir kesintiden sonra ekibin kişileri suçlamak yerine "sistemimiz bu hataya nasıl izin verdi?" diye inceleme yapmasının faydası nedir?',
      en: 'After an outage, why focus on "how did our system let this slip through?" instead of blaming the person who clicked deploy?',
    },
    options: [
      {
        tr: 'İnsanların hataları gizlemesini önler ve aynı hatayı bir daha kimsenin yapamayacağı kalıcı güvenlik kalkanları kurar',
        en: 'People stop hiding mistakes and the team builds permanent safety checks so anyone can deploy safely',
      },
      { tr: 'Toplantıları daha kısa tutmak için', en: 'To skip writing follow-ups' },
      { tr: 'Tüm testleri silmek için', en: 'To remove automated tests' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Havacılık kara kutu incelemesi gibi suçsuz öğrenme kültürü, korku değil dayanıklı sistemler üretir.',
      en: 'Blameless reviews fix root system weaknesses instead of cycling through scared operators.',
    },
  },

  // ==================== ENGINEERING QUIZZES (ACT 2: DEEP TECHNICAL TEST) ====================
  // Theory
  {
    nodeId: 'discrete-math',
    mode: 'engineering',
    question: {
      tr: 'De Morgan kuralına göre `!(A && B)` ifadesinin mantıksal eşiti hangisidir?',
      en: 'By De Morgan’s law, what is logically equivalent to `!(A && B)`?',
    },
    options: [
      { tr: '`!A && !B`', en: '`!A && !B`' },
      { tr: '`!A || !B`', en: '`!A || !B`' },
      { tr: '`A || !B`', en: '`A || !B`' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'De Morgan’a göre parantez dışındaki DEĞİL içeri dağılırken `&&` operatörü `||` olur: `!A || !B`.',
      en: 'Distributing `!` flips `&&` into `||`, yielding `!A || !B`.',
    },
  },
  {
    nodeId: 'graph-theory',
    mode: 'engineering',
    question: {
      tr: 'Ağırlıksız (her kenarın eşit olduğu) bir arkadaşlık ağında en az aktarmalı yolu hangi algoritma garanti eder?',
      en: 'In an unweighted social graph, which traversal guarantees the fewest hops?',
    },
    options: [
      { tr: 'BFS (Genişlik Öncelikli Arama)', en: 'BFS (Breadth-First Search)' },
      { tr: 'DFS (Derinlik Öncelikli Arama)', en: 'DFS (Depth-First Search)' },
      { tr: 'QuickSort', en: 'QuickSort' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'BFS düğümleri mesafe halkaları halinde gezdiği için hedefe ilk ulaştığı yol kesinlikle en az kenarlı yoldur.',
      en: 'BFS explores ring-by-ring by distance, so the first time it sees the target is guaranteed minimum hops.',
    },
  },
  {
    nodeId: 'automata',
    mode: 'engineering',
    question: {
      tr: 'Bir sipariş sisteminde "İptal edildi" durumunun aynı anda "Kargolandı" olmasını en güvenilir nasıl engellersin?',
      en: 'What is the cleanest way to make impossible states like "Canceled & Shipped simultaneously" unreachable?',
    },
    options: [
      { tr: '5 ayrı boolean flag (`isCanceled`, `isShipped`...) tutmak', en: 'Use 5 separate boolean flags' },
      { tr: 'Tek durumlu Sonlu Durum Makinesi (FSM) kurmak', en: 'Model states with a Finite State Machine (FSM)' },
      { tr: 'Her yerde `try/catch` eklemek', en: 'Wrap UI buttons in `try/catch`' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'FSM ile sistem aynı anda yalnızca tek bir geçerli durumda bulunur ve izin verilen geçişler dışında hareket edemez.',
      en: 'An FSM enforces a single active state and explicit valid transitions.',
    },
  },

  // Programming
  {
    nodeId: 'memory-management',
    mode: 'engineering',
    question: {
      tr: 'Fonksiyon döndüğü anda içindeki yerel değişkenlerin otomatik temizlendiği çok hızlı bellek bölgesi hangisidir?',
      en: 'Which ultra-fast memory region automatically reclaims local variables when a function returns?',
    },
    options: [
      { tr: 'Heap (Öbek)', en: 'Heap' },
      { tr: 'Stack (Yığın)', en: 'Stack' },
      { tr: 'Swap Disk', en: 'Swap Disk' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Stack bellek yalnızca tek bir pointer kaydırarak çerçeve açar ve fonksiyon bitince anında geri alır.',
      en: 'Stack memory allocates and frees frames in one pointer move on function entry/exit.',
    },
  },
  {
    nodeId: 'git-vcs',
    mode: 'engineering',
    question: {
      tr: 'Ekip arkadaşlarınla ortak kullandığın `main` dalını neden `git rebase` ile yeniden yazmamalısın?',
      en: 'Why should you avoid running `git rebase` on a shared branch like `main`?',
    },
    options: [
      { tr: 'Commit hash’lerini yeniden yazarak diğerlerinin geçmişini çakıştırır', en: 'It rewrites commit hashes and diverges teammates’ history' },
      { tr: 'Git tüm dosyaları diskten siler', en: 'Git deletes untracked folders' },
      { tr: 'Sadece Python projelerinde çalışır', en: 'Rebase only works on Python files' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Rebase commit tarihçesini yeni hash’lerle yeniden oluşturur; bu yüzden sadece kendi özel feature dalında kullanılmalıdır.',
      en: 'Rebase produces new commit IDs—keep it to local/private feature branches.',
    },
  },
  {
    nodeId: 'rust-ownership',
    mode: 'engineering',
    question: {
      tr: 'Rust Borrow Checker aynı veriye aynı anda kaç adet değiştirilebilir (`&mut T`) referansa izin verir?',
      en: 'How many active mutable (`&mut T`) references to the same data does Rust’s Borrow Checker allow at once?',
    },
    options: [
      { tr: 'Sınırsız', en: 'Unlimited' },
      { tr: 'En fazla 1 (exclusive)', en: 'At most 1 (exclusive)' },
      { tr: 'CPU çekirdeği kadar', en: 'One per CPU core' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Tek yazar (`&mut T`) veya çoklu okuyucu (`&T`) kuralı Data Race hatalarını derleme anında imkansız kılar.',
      en: 'Allowing either one mutable writer OR multiple immutable readers stops data races at compile time.',
    },
  },

  // DSA
  {
    nodeId: 'big-o',
    mode: 'engineering',
    question: {
      tr: 'Bir `for` döngüsünün içinde başka bir dizide lineer arama (`array.includes()`) çağırmak toplam karmaşıklığı ne yapar?',
      en: 'Calling a linear `array.includes()` scan inside a `for` loop yields what total time complexity?',
    },
    options: [
      { tr: 'O(n)', en: 'O(n)' },
      { tr: 'O(n log n)', en: 'O(n log n)' },
      { tr: 'O(n²)', en: 'O(n²)' },
    ],
    correctIndex: 2,
    explanation: {
      tr: 'Her `n` adımda `O(n)` tarama yapıldığı için gizli bir iç içe döngü (`O(n²)`) oluşur; `Set` kullanmak `O(n)`’e düşürür.',
      en: 'Running an `O(n)` scan inside an `O(n)` loop multiplies to `O(n²)`; swap the array for a `Set` to get `O(n)`.',
    },
  },
  {
    nodeId: 'hash-tables',
    mode: 'engineering',
    question: {
      tr: 'Milyonlarca kullanıcı ID’sini `O(1)` sürede aramak için Hash Table harikadır. Peki `WHERE age BETWEEN 20 AND 30` sorgusu için neden uygun değildir?',
      en: 'Hash Tables excel at `O(1)` exact key lookups, yet fail at `WHERE age BETWEEN 20 AND 30` range queries. Why?',
    },
    options: [
      { tr: 'Hash fonksiyonu komşu sayıları rastgele kovalara dağıtıp sıralamayı bozar', en: 'Hashing scatters nearby keys across random buckets, destroying order' },
      { tr: 'Hash Tabloları tam sayı saklayamaz', en: 'Hash Tables cannot store integers' },
      { tr: 'RAM’de çalışmazlar', en: 'Hash Tables only work on SSDs' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sıralı aralık sorguları için anahtarların sırasını koruyan **B+Tree** veya dengeli ağaçlar gerekir.',
      en: 'Range queries need ordered structures like **B+Trees** since hashing intentionally scrambles order.',
    },
  },
  {
    nodeId: 'search-sort',
    mode: 'engineering',
    question: {
      tr: '1 milyar sıralı kayıt içinde Binary Search en fazla yaklaşık kaç karşılaştırmada sonuca ulaşır?',
      en: 'Roughly how many comparisons at most does Binary Search need in 1 billion sorted items?',
    },
    options: [
      { tr: '~30 adım (`log₂ 10⁹`)', en: '~30 steps (`log₂ 10⁹`)' },
      { tr: '~500.000 adım', en: '~500,000 steps' },
      { tr: '1.000.000 adım', en: '1,000,000 steps' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Her adımda arama alanını yarıya böldüğü için `2³⁰ > 1 milyar` olduğundan yalnızca ~30 adım sürer!',
      en: 'Halving the search space each step reaches 1 billion items in ~30 comparisons (`2³⁰ > 1B`)!',
    },
  },
  {
    nodeId: 'trees-heaps',
    mode: 'engineering',
    question: {
      tr: 'Veritabanı indekslerinde ikili BST yerine neden her düğümde yüzlerce anahtar tutan **B+Tree** tercih edilir?',
      en: 'Why do disk databases choose wide **B+Trees** over narrow binary BSTs?',
    },
    options: [
      { tr: 'Ağaç derinliğini 3-4’e indirip yavaş SSD sayfa okumalarını en aza indirmek için', en: 'To shrink tree depth to 3–4 and minimize slow SSD page reads' },
      { tr: 'B+Tree hiç bellek kullanmadığı için', en: 'Because B+Trees use zero memory' },
      { tr: 'İkili ağaçlar sadece metin tutabildiği için', en: 'Because binary trees cannot hold strings' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Geniş dallanma (fanout) sayesinde tek bir 8 KB disk sayfasında yüzlerce yönlendirme anahtarı sığar ve ağaç çok sığ kalır.',
      en: 'High fanout packs hundreds of routing keys per 8 KB disk page, keeping disk hops tiny.',
    },
  },

  // Architecture
  {
    nodeId: 'cpu-pipeline',
    mode: 'engineering',
    question: {
      tr: 'CPU boru hattında (Pipeline) öngörülemeyen çok sayıda `if/else` dallanması neden performansı düşürür?',
      en: 'Why do unpredictable `if/else` branches hurt pipelined CPU performance?',
    },
    options: [
      { tr: 'Tahmin yanlış çıkınca boru hattındaki yarım işler boşaltılır (Pipeline Flush)', en: 'Mispredictions force flushing in-flight speculative instructions' },
      { tr: 'CPU elektriği keser', en: 'The CPU turns off L1 cache' },
      { tr: 'SSD’ye yazma yapar', en: 'It triggers an SSD write' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Branch Misprediction yaşandığında spekülatif işlenen ~15-20 döngülük komutlar çöpe atılır.',
      en: 'Mispredicting a branch discards ~15–20 cycles of speculative pipeline work.',
    },
  },
  {
    nodeId: 'memory-hierarchy',
    mode: 'engineering',
    question: {
      tr: 'L1 Cache erişimi ~1 nanosaniyeyse, tipik bir RAM ve NVMe SSD erişimi sırasıyla hangi mertebededir?',
      en: 'If L1 Cache access is ~1 ns, what ballpark are RAM and NVMe SSD accesses?',
    },
    options: [
      { tr: 'RAM ~80 ns, NVMe SSD ~50.000 ns (50 µs)', en: 'RAM ~80 ns, NVMe SSD ~50,000 ns (50 µs)' },
      { tr: 'İkisi de 2 ns', en: 'Both are 2 ns' },
      { tr: 'RAM daha yavaştır', en: 'RAM is slower than SSD' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'RAM L1’den ~80 kat, SSD ise RAM’den yüzlerce kat yavaştır; bu yüzden bitişik Cache Locality çok değerlidir.',
      en: 'RAM is ~80x slower than L1 cache, and SSDs are hundreds of times slower than RAM.',
    },
  },
  {
    nodeId: 'twos-complement-ieee754',
    mode: 'engineering',
    question: {
      tr: 'Finansal sistemlerde ürün fiyatlarını veya bakiyeleri `float`/`double` yerine neden tam sayı (kuruş/cent) olarak tutarız?',
      en: 'Why do financial backends store money as integer cents instead of IEEE 754 `float`/`double`?',
    },
    options: [
      { tr: 'IEEE 754 `0.1 + 0.2` gibi ondalıkları 2’lik tabanda kesin tutamayıp yuvarlama hatası üretir', en: 'Binary IEEE 754 floats suffer rounding drift on decimals like `0.1 + 0.2`' },
      { tr: 'Float sayılar negatif olamaz', en: 'Floats cannot represent negatives' },
      { tr: 'JSON float desteklemez', en: 'JSON does not support decimals' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '`0.1` sayısı 2’lik tabanda sonsuz devirli olduğu için yuvarlanır; kuruşu tam sayı tutmak kaymayı önler.',
      en: '`0.1` repeats infinitely in binary floating point; integer cents stay 100% exact.',
    },
  },

  // OS
  {
    nodeId: 'kernel-syscalls',
    mode: 'engineering',
    question: {
      tr: 'Bir döngü içinde her tek bayt için `write()` sistem çağrısı yapmak neden çok yavaştır?',
      en: 'Why is calling an unbuffered `write()` syscall byte-by-byte inside a loop slow?',
    },
    options: [
      { tr: 'Her çağrıda User Space <-> Kernel Space yetki geçişi (Context/Mode Switch) maliyeti ödenir', en: 'Every call pays a User <-> Kernel privilege mode switch overhead' },
      { tr: 'Kernel tek bayt yazamaz', en: 'The kernel refuses 1-byte writes' },
      { tr: 'CPU saat hızı düşer', en: 'It throttles CPU clock speed' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Buffered I/O veriyi önce User Space’te biriktirip binlerce baytı tek bir syscall’da çekirdeğe teslim eder.',
      en: 'Buffered I/O batches thousands of bytes into a single syscall transition.',
    },
  },
  {
    nodeId: 'process-thread',
    mode: 'engineering',
    question: {
      tr: 'Google Chrome’da bir sekme çöktüğünde diğer sekmelerin açık kalmasının temel mimari sebebi nedir?',
      en: 'Why doesn’t one crashed Chrome tab bring down all your other open tabs?',
    },
    options: [
      { tr: 'Sekmeler izole sanal bellek alanına sahip ayrı OS Process’leri olarak çalışır', en: 'Tabs run in separate OS Processes with isolated virtual memory' },
      { tr: 'JavaScript tek thread olduğu için', en: 'Because JavaScript is single-threaded' },
      { tr: 'Tüm sekmeler UDP ile konuşur', en: 'Because tabs communicate via UDP' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Process’ler ayrı sanal adres alanlarına sahiptir; biri çökse diğer Process’in belleği etkilenmez.',
      en: 'Processes isolate address spaces and crash blast radii completely.',
    },
  },
  {
    nodeId: 'concurrency-deadlock',
    mode: 'engineering',
    question: {
      tr: 'İki thread’in iki kilidi ters sırada alıp sonsuza kadar birbirini beklemesini (Deadlock) önlemenin en pratik yolu nedir?',
      en: 'What is the cleanest way to prevent two threads from deadlocking over two locks?',
    },
    options: [
      { tr: 'Tüm thread’lerin kilitleri her zaman aynı küresel sırayla (ör. önce Lock 1, sonra Lock 2) alması', en: 'Enforce a consistent global Lock Ordering (always Lock 1 before Lock 2)' },
      { tr: 'Kilitleri hiç serbest bırakmamak', en: 'Never unlock mutexes' },
      { tr: 'RAM miktarını 2 katına çıkarmak', en: 'Double system RAM' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sabit kilit sırası **Circular Wait (Döngüsel Bekleme)** şartını kırarak Deadlock’u matematiksel olarak engeller.',
      en: 'Global lock ordering breaks Circular Wait, making deadlock impossible.',
    },
  },
  {
    nodeId: 'virtual-memory',
    mode: 'engineering',
    question: {
      tr: 'Bir programın erişmek istediği sanal bellek sayfası fiziksel RAM’de henüz yoksa oluşan olaya ne denir?',
      en: 'What happens when a process accesses a virtual memory page not currently loaded in physical RAM?',
    },
    options: [
      { tr: 'TLB Hit', en: 'TLB Hit' },
      { tr: 'Page Fault (OS sayfayı diskten/swap’tan RAM’e yükler)', en: 'Page Fault (OS traps and loads the page from disk into RAM)' },
      { tr: 'Branch Misprediction', en: 'Branch Misprediction' },
    ],
    correctIndex: 1,
    explanation: {
      tr: 'Page Fault bir çökme değildir (geçerli bir sayfaysa): çekirdek sayfayı RAM’e bağlar ve komutu yeniden başlatır.',
      en: 'A valid Page Fault traps to the kernel, maps a physical frame, and resumes the instruction seamlessly.',
    },
  },
  {
    nodeId: 'containers',
    mode: 'engineering',
    question: {
      tr: 'Linux’ta bir Docker konteynerinin "sadece kendi süreçlerini ve ağını görmesini" ve "en fazla 512 MB RAM yemesini" sağlayan iki çekirdek özelliği hangileridir?',
      en: 'Which two Linux kernel primitives isolate container visibility and cap CPU/RAM usage?',
    },
    options: [
      { tr: 'Namespaces (görünürlük) & cgroups (kaynak limiti)', en: 'Namespaces (visibility) & cgroups (resource caps)' },
      { tr: 'BIOS & Swap', en: 'BIOS & Swap' },
      { tr: 'DNS & DHCP', en: 'DNS & DHCP' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Namespaces PID/ağ/dosya ağacını izole ederken, cgroups RAM ve CPU sınırlarını uygular.',
      en: 'Namespaces isolate what a container sees; cgroups cap what it can consume.',
    },
  },

  // Networking
  {
    nodeId: 'dns',
    mode: 'engineering',
    question: {
      tr: 'Sunucu IP’sini değiştirmeden saatler önce DNS **TTL** değerini neden düşük bir süreye (ör. 60 sn) çekeriz?',
      en: 'Why do engineers lower a domain’s DNS **TTL** (e.g., to 60s) hours before migrating servers?',
    },
    options: [
      { tr: 'Dünya çapındaki resolver önbellekleri hızlıca yenilensin ve kullanıcılar eski IP’ye takılmasın diye', en: 'So global resolver caches expire quickly and route users to the new IP' },
      { tr: 'TLS şifrelemesini hızlandırmak için', en: 'To speed up TLS encryption' },
      { tr: 'TCP port sayısını artırmak için', en: 'To increase TCP port numbers' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Yüksek TTL (ör. 24 saat) önbellekleri eski IP’de tutar; geçiş öncesi TTL’i düşürmek kesintiyi önler.',
      en: 'Long TTLs pin resolvers to the old IP; lowering TTL early makes cutovers nearly instant.',
    },
  },
  {
    nodeId: 'tcp-udp',
    mode: 'engineering',
    question: {
      tr: 'Canlı sesli/görüntülü aramalarda (WebRTC) veya rekabetçi oyunlarda neden TCP yerine **UDP** tercih edilir?',
      en: 'Why do live voice/video calls (WebRTC) and fast-paced games prefer **UDP** over TCP?',
    },
    options: [
      { tr: 'Eski kaybolmuş 1 kareyi bekleyip tüm canlı akışı dondurmamak (HoL blocking olmaması) için', en: 'To avoid freezing live audio/frames waiting to retransmit one dropped old packet' },
      { tr: 'UDP tüm paketlerin %100 ulaşmasını garanti ettiği için', en: 'Because UDP guarantees 100% delivery' },
      { tr: 'TCP port kullanamadığı için', en: 'Because TCP does not support ports' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Gerçek zamanlı akışta 200 ms önceki kayıp ses paketini tekrar göndermek yerine yola devam etmek çok daha akıcıdır.',
      en: 'In live media, skipping a dropped millisecond packet beats stalling the real-time stream.',
    },
  },
  {
    nodeId: 'distributed-cap',
    mode: 'engineering',
    question: {
      tr: 'Banka bakiye transferi sisteminde iki veri merkezi arasındaki ağ bağlantısı koparsa (Partition) CAP teoremine göre hangisi seçilmelidir?',
      en: 'During a network partition in a bank ledger system, which CAP tradeoff should be chosen?',
    },
    options: [
      { tr: 'CP (Tutarlılık): Çift harcamayı önlemek için azınlık tarafında yazmayı reddet', en: 'CP (Consistency): reject writes on the minority side to prevent double-spend' },
      { tr: 'AP (Erişilebilirlik): İki taraf da birbirinden habersiz bakiye düşsün', en: 'AP (Availability): allow both sides to spend independently' },
      { tr: 'Her iki sunucuyu da kapat', en: 'Format both nodes' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Finansal doğruluk için CP (quorum) şarttır; sosyal beğeni sayacı gibi alanlarda ise AP seçilebilir.',
      en: 'Ledgers require CP quorum consistency; social counters can choose AP.',
    },
  },
  {
    nodeId: 'consistent-hashing',
    mode: 'engineering',
    question: {
      tr: '10 önbellek sunucusuna `hash(key) % 10` ile veri dağıtırken 11. sunucuyu eklersen neden büyük önbellek çöküşü olur?',
      en: 'Why does adding an 11th cache server with `hash(key) % 10` cause a massive cache miss storm?',
    },
    options: [
      { tr: 'Neredeyse tüm anahtarların `% 11` sonucu değişip yanlış sunucuya gider; Consistent Hashing bunu önler', en: 'Modulo `% 11` remaps ~90% of keys; Consistent Hashing limits movement to ~1/N' },
      { tr: 'Mod alma işlemi CPU’yu kilitler', en: 'Modulo arithmetic crashes the CPU' },
      { tr: '11 asal sayı olduğu için', en: 'Because 11 is prime' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Consistent Hashing halkasında yeni sunucu yalnızca komşusundan ~1/N kadar anahtar alır.',
      en: 'On a consistent hash ring, adding one node only moves ~1/N of keys.',
    },
  },

  // Databases
  {
    nodeId: 'relational-sql',
    mode: 'engineering',
    question: {
      tr: '100 siparişi çektikten sonra döngü içinde her biri için ayrı `SELECT * FROM users WHERE id = ?` atmak hangi bilinen performans hatasıdır?',
      en: 'Fetching 100 orders and running 100 separate `SELECT user` queries inside a loop is known as what?',
    },
    options: [
      { tr: 'N+1 Sorgu Problemi', en: 'The N+1 Query Problem' },
      { tr: 'Stack Overflow', en: 'Stack Overflow' },
      { tr: 'Cache Stampede', en: 'Cache Stampede' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '101 ayrı ağ gidiş-gelişi yerine tek bir `JOIN` veya `WHERE id IN (...)` sorgusu atılmalıdır.',
      en: 'Replace 101 round-trips with a single `JOIN` or `WHERE id IN (...)` query.',
    },
  },
  {
    nodeId: 'db-indexing',
    mode: 'engineering',
    question: {
      tr: '`email` sütununda B+Tree indeksi varken `WHERE LOWER(email) = ...` yazarsan genellikle ne olur?',
      en: 'What usually happens to a standard B+Tree index on `email` if you query `WHERE LOWER(email) = ...`?',
    },
    options: [
      { tr: 'Fonksiyon indeksi bozduğu için veritabanı Full Table Scan yapar (functional index yoksa)', en: 'Wrapping the column in a function bypasses the index into a Full Table Scan' },
      { tr: 'Sorgu 10 kat hızlanır', en: 'The query runs 10x faster' },
      { tr: 'Veritabanı otomatik siler', en: 'Postgres drops the table' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Ham `email` indeksli olsa da `LOWER(email)` farklı değerdir; ya veriyi küçük harf kaydet ya da Expression Index (`CREATE INDEX ON users (LOWER(email))`) aç.',
      en: 'Normalize case on write or create a functional index `ON users (LOWER(email))`.',
    },
  },
  {
    nodeId: 'acid-transactions',
    mode: 'engineering',
    question: {
      tr: 'Elektrik kesilse bile onaylanmış (`COMMIT`) verilerin kaybolmamasını (**Durability**) veritabanları en hızlı nasıl sağlar?',
      en: 'How do databases guarantee **Durability** across crashes without flushing random disk pages on every write?',
    },
    options: [
      { tr: 'Write-Ahead Logging (WAL): Önce sıralı log dosyasına yazıp `fsync` ile mühürler', en: 'Write-Ahead Logging (WAL): append sequentially and `fsync` before acknowledging' },
      { tr: 'Her şeyi sadece RAM’de tutar', en: 'Keep everything only in RAM' },
      { tr: 'Kullanıcıdan tekrar göndermesini ister', en: 'Ask the client to retry next boot' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Sıralı WAL eklemesi çok hızlıdır; çökme sonrası veritabanı WAL’ı tekrar oynatarak tüm commit’leri kurtarır.',
      en: 'Sequential WAL appends are fast and replay cleanly on crash recovery.',
    },
  },
  {
    nodeId: 'caching-redis',
    mode: 'engineering',
    question: {
      tr: 'Çok popüler bir Redis anahtarının TTL süresi dolduğu saniye binlerce isteğin aynı anda DB’ye saldırmasına ne ad verilir?',
      en: 'What do we call thousands of requests hitting the DB at once when a hot Redis key expires?',
    },
    options: [
      { tr: 'Cache Stampede / Thundering Herd', en: 'Cache Stampede / Thundering Herd' },
      { tr: 'SQL Injection', en: 'SQL Injection' },
      { tr: 'Deadlock', en: 'Deadlock' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Çözümü: istek birleştirme (`singleflight` kilidi), erken yenileme veya TTL’e rastgele jitter eklemektir.',
      en: 'Mitigate via `singleflight` request coalescing, probabilistic early refresh, or TTL jitter.',
    },
  },

  // AI & Security
  {
    nodeId: 'cryptography',
    mode: 'engineering',
    question: {
      tr: 'Kullanıcı parolalarını veritabanında neden düz SHA-256 yerine **Salt + Argon2id / bcrypt** ile saklamalıyız?',
      en: 'Why must passwords use **Salted Argon2id / bcrypt** instead of plain fast SHA-256?',
    },
    options: [
      { tr: 'GPU’lar saniyede milyarlarca SHA-256 dener; Salt + yavaş KDF kaba kuvvet saldırısını boğar', en: 'GPUs brute-force billions of SHA-256 hashes/sec; unique Salts + slow KDFs stop cracking' },
      { tr: 'Argon2id parolaları geri döndürebilir', en: 'Argon2id allows password decryption' },
      { tr: 'SHA-256 sayıları hash’leyemez', en: 'SHA-256 only accepts letters' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Salt aynı şifrelerin aynı hash çıkmasını önler; Argon2id bellek-yoğun yapısıyla GPU kırmayı aşırı pahalı hale getirir.',
      en: 'Salts stop rainbow tables, and memory-hard KDFs throttle GPU guessing.',
    },
  },
  {
    nodeId: 'auth-tls',
    mode: 'engineering',
    question: {
      tr: 'Bir JWT token’ın gövdesindeki (`payload`) verileri şifrelenmemiş olmasına rağmen sunucu sahtekârlığı nasıl anlar?',
      en: 'If a standard JWT payload is only Base64-encoded (not encrypted), how does the server detect tampering?',
    },
    options: [
      { tr: '3. kısımdaki kriptografik imzayı (`HMAC` veya `EdDSA/RSA`) doğrulayarak', en: 'By verifying the cryptographic signature in the 3rd segment' },
      { tr: 'Token uzunluğunu sayarak', en: 'By checking string length' },
      { tr: 'Tarayıcı geçmişine bakarak', en: 'By inspecting browser history' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Payload değiştirildiği an imza uyuşmaz ve sunucu token’ı reddeder—ancak içine asla gizli sır yazma!',
      en: 'Any payload edit breaks the signature check—yet never put secret data inside a plain JWT.',
    },
  },
  {
    nodeId: 'machine-learning',
    mode: 'engineering',
    question: {
      tr: 'Modelin eğitim verisinde %99.5 doğruluk alıp gerçek test verisinde %62’ye düşmesi neyi gösterir?',
      en: 'A model hitting 99.5% on Training data but only 62% on unseen Test data indicates what?',
    },
    options: [
      { tr: 'Overfitting (Model örüntüyü öğrenmek yerine eğitim verisini ezberlemiş)', en: 'Overfitting (the model memorized training noise instead of generalizing)' },
      { tr: 'Underfitting', en: 'Underfitting' },
      { tr: 'Hardware Cache Miss', en: 'Hardware Cache Miss' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Çözüm: daha fazla çeşitli veri, Regularization/Dropout, basit model veya Early Stopping.',
      en: 'Combat with more data, regularization/dropout, simpler models, or early stopping.',
    },
  },
  {
    nodeId: 'deep-learning-llm',
    mode: 'engineering',
    question: {
      tr: 'LLM’lerin sohbet üretirken her yeni kelimede önceki tüm kelimelerin hesaplarını sıfırdan yapmasını önleyen mekanizma nedir?',
      en: 'What mechanism prevents LLMs from recomputing attention over all past tokens for every single generated word?',
    },
    options: [
      { tr: 'KV-Cache (Key/Value tensörlerini VRAM’de saklama)', en: 'KV-Cache (reusing stored Key/Value tensors in VRAM)' },
      { tr: 'DNS TTL', en: 'DNS TTL' },
      { tr: '2-Way Handshake', en: '2-Way Handshake' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'KV-Cache önceki token’ların K ve V temsillerini saklayarak adım başına üretimi `O(n²)`’den `O(n)`’e indirir.',
      en: 'KV-Cache caches past K/V tensors to avoid quadratic recomputation per decode step.',
    },
  },

  // Engineering Craft & Industry (9th Pillar)
  {
    nodeId: 'cicd-deployment',
    mode: 'engineering',
    question: {
      tr: 'Riskli yeni bir `v2` sürümünü aynı anda tüm sunuculara basmak yerine önce **%5 Canary** ile açmanın temel avantajı nedir?',
      en: 'What is the main benefit of a **5% Canary rollout** before pushing `v2` to 100% of users?',
    },
    options: [
      {
        tr: 'Gizli bir hata varsa etki alanını (Blast Radius) %5 ile sınırlar ve anında geri alma (Rollback) sağlar',
        en: 'Caps blast radius to 5% if a bug slips through and enables instant rollback',
      },
      { tr: 'Sunucuların elektrik tüketimini sıfırlar', en: 'Eliminates all server electricity usage' },
      { tr: 'Veritabanı indeksine gerek bırakmaz', en: 'Removes the need for database indexes' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Canary yayınında `v1` sıcak beklediği için hata grafiği yükseldiği an trafik saniyeler içinde `v1`’e döndürülür.',
      en: 'Because `v1` stays running alongside the 5% canary, traffic shifts back to `v1` in seconds on any spike.',
    },
  },
  {
    nodeId: 'observability-pillars',
    mode: 'engineering',
    question: {
      tr: '99 kullanıcı yanıtı 10 ms alıp 1 kullanıcı 4 saniye bekliyorsa, sistemdeki gerçek acıyı ortalama yerine hangi metrik yakalar?',
      en: 'If 99 requests finish in 10 ms and 1 request stalls for 4 seconds, which metric exposes the hidden user pain?',
    },
    options: [
      { tr: '`p99` Kuyruk Gecikmesi (Tail Latency)', en: '`p99` Tail Latency' },
      { tr: 'Ortalama Yanıt Süresi (Mean)', en: 'Mean Average Latency' },
      { tr: 'Toplam CPU Çekirdek Sayısı', en: 'CPU Core Count' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'Ortalama (~50 ms) yanıltıcı derecede güzel görünürken `p99` (4.000 ms) en kötü %1’in yaşadığı donmayı net gösterir.',
      en: 'Averages (~50 ms) hide outliers, whereas `p99` (4,000 ms) immediately reveals the slowest 1% stall.',
    },
  },
  {
    nodeId: 'sla-slo-budget',
    mode: 'engineering',
    question: {
      tr: 'Aylık **%99.9** ("Three Nines") erişilebilirlik hedefi bir sisteme ayda yaklaşık ne kadar kesinti (**Error Budget**) hakkı tanır?',
      en: 'Roughly how much downtime (**Error Budget**) does a **99.9%** monthly availability SLO permit?',
    },
    options: [
      { tr: 'Yaklaşık ~43 dakika / ay', en: 'Roughly ~43 minutes / month' },
      { tr: 'Tam 0 saniye', en: 'Zero seconds ever' },
      { tr: 'Haftada 3 gün', en: '3 days per week' },
    ],
    correctIndex: 0,
    explanation: {
      tr: '30 günde 43.200 dakikanın %0.1’i ≈ 43.2 dakikadır; hiç hata harcamadıysan yeni özellikleri cesurca yayınlayabilirsin!',
      en: '0.1% of ~43,200 minutes in a month is ~43.2 minutes of safe budget for deploys and blameless learning.',
    },
  },
  {
    nodeId: 'incident-postmortem',
    mode: 'engineering',
    question: {
      tr: 'Canlı sistem çöktüğünde **Blameless Postmortem** (suçsuz inceleme) kültürünün ilk adımı ve temel amacı nedir?',
      en: 'During and after a live outage, what is the core principle of Incident Response & Blameless Postmortems?',
    },
    options: [
      {
        tr: 'Önce Rollback ile sistemi ayağa kaldır, sonra "sistem neden izin verdi?" diyerek otomatik koruma ekle',
        en: 'Mitigate/rollback first to restore service, then add systemic guardrails without blaming individuals',
      },
      { tr: 'Hemen hatayı yapan mühendisi işten çıkar', en: 'Immediately fire whoever ran the last deploy' },
      { tr: 'Kullanıcılar fark etmeden veritabanını sil', en: 'Drop the database before users notice' },
    ],
    correctIndex: 0,
    explanation: {
      tr: 'İnsan hata yapar; sağlam mühendislik o hatayı üretim öncesi yakalayacak otomatik emniyet kemerleri inşa eder.',
      en: 'Humans inevitably make mistakes—resilient systems rely on automated guardrails, never fear.',
    },
  },
];

export const INTUITION_QUIZ_MAP: Record<string, ConceptQuiz> = Object.fromEntries(
  CONCEPT_QUIZZES.filter((q) => q.mode === 'intuition').map((q) => [q.nodeId, q]),
);

export const ENGINEERING_QUIZ_MAP: Record<string, ConceptQuiz> = Object.fromEntries(
  CONCEPT_QUIZZES.filter((q) => q.mode === 'engineering').map((q) => [q.nodeId, q]),
);

export const QUIZ_MAP: Record<string, ConceptQuiz> = ENGINEERING_QUIZ_MAP;

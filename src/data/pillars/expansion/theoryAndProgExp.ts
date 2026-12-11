import type { ConceptNode } from '../../../types/atlas';

export const THEORY_AND_PROG_EXPANSION: ConceptNode[] = [
  {
    id: 'sat-smt-solvers',
    parentId: 'boolean-algebra',
    pillarId: 'theory',
    depth: 4,
    title: {
      tr: 'SAT & SMT Çözücüler (CDCL, DPLL & Z3 Doğrulama)',
      en: 'SAT & SMT Solvers (CDCL, DPLL & Z3 Verification)',
    },
    shortSummary: {
      tr: 'Milyonlarca mantıksal kısıtı kör kaba kuvvet yerine çelişkiden öğrenerek saniyeler içinde çözen doğrulama motorları.',
      en: 'Constraint engines that solve millions of logical clauses in seconds by learning from conflicts instead of brute force.',
    },
    tags: ['sat', 'smt', 'z3', 'cdcl', 'dpll', 'formal-verification'],
    intuition: {
      explanation: {
        tr: 'Bir üniversite ders programı hazırladığını veya binlerce yazılım paketinin birbirine uyumlu sürümlerini seçmeye çalıştığını düşün. Her karar başka bir kuralı tetikler: A dersi Salı sabahıysa B laboratuvarı doludur, ya da X kütüphanesinin 3. sürümü Y paketinin 2. sürümünü yasaklar. On binlerce böyle koşul varken ihtimalleri tek tek denemek evrenin yaşından bile uzun sürer.\n\n**SAT (Boolean Satisfiability)** çözücüleri, bu karmaşık kurallar yumağını yalnızca doğru-yanlış değişkenlerine indirger ve "tüm kuralları aynı anda sağlayan en az bir atama var mı?" sorusuna akıllı bir dedektif gibi yanıt arar. Bir değişkeni seçtiğinde diğer zorunlu seçimleri domino taşı gibi otomatik yayar; böylece milyarlarca gereksiz dalı daha açılmadan budar.\n\nKlasik deneme-yanılma yaklaşımından en büyük farkı ise hata yaptığında hafızasına not almasıdır. Bir çıkmaza girdiğinde yalnızca son adımını geri almakla kalmaz, çıkmazın asıl kök sebebini özetleyen yeni bir ders kuralı çıkarır ve arama boyunca aynı hatayı bir daha asla tekrarlamaz.\n\nBugün **SMT (Satisfiability Modulo Theories)** motorları bu güce sayılar, diziler ve bit vektörleri gibi zengin veri türlerini de katar. Paket yöneticilerinin bağımlılık çözmesinden AWS ağ güvenlik kurallarının kanıtlanmasına, işlemci devrelerinin hatasızlığından akıllı ders planlayıcılara kadar pek çok kritik sistem arka planda bu çözücülere dayanır.',
        en: 'Imagine scheduling university exams across hundreds of rooms or picking compatible versions for thousands of software libraries. Every choice ripples outward: placing class A on Tuesday blocks lab B, while library X version 3 forbids library Y version 2. Trying combinations blindly with brute force would outlast the age of the universe.\n\n**SAT (Boolean Satisfiability)** solvers translate that tangle of rules into pure true-or-false variables and hunt like sharp detectives for one assignment that satisfies every rule at once. Whenever a choice forces neighboring variables into a single valid option, the solver snaps them into place like falling dominoes, pruning billions of dead branches untouched.\n\nWhat separates modern solvers from naive guessing is memory for mistakes. Instead of stepping back blindly when hitting a contradiction, the solver diagnoses the exact root combination that failed, writes a new rule forbidding that dead end forever, and jumps straight back to the true culprit.\n\n**SMT (Satisfiability Modulo Theories)** extends this superpower to integers, bit vectors, and arrays. From package dependency resolution and AWS cloud firewall proofs to chip hardware verification, solvers like Z3 quietly verify correctness at industrial scale.',
      },
      analogy: {
        title: { tr: 'Hatasından Ders Çıkaran Sudoku Ustası', en: 'A Sudoku Master Who Learns From Dead Ends' },
        story: {
          tr: 'Kör bir oyuncu yanlış rakam koyup duvara çarpınca sadece son kareyi siler ve aynı hataya defalarca düşer. CDCL çözücüsü ise "Sol üst kutu doluysa sağ alt asla 7 olamaz" diye kenara yeni kural yazar ve o çıkmaz sokağa bir daha asla girmez.',
          en: 'A blind solver erases one number and repeats the same mistake nearby. A CDCL solver writes a permanent sticky note—"if top-left is 4, bottom-right can never be 7"—and skips every matching dead end forever.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Modern SAT çözücüleri problemi **CNF (Conjunctive Normal Form — tümceciklerin VE ile bağlandığı, her tümceciğin ise VEYA ile bağlı değişmezlerden oluştuğu standart biçim)** formatına çevirerek başlar. İlk sistematik algoritma olan **DPLL (Davis–Putnam–Logemann–Loveland)** iki mekanizma kullanır: **Unit Propagation** (bir tümcecikte yalnızca tek bir atanmamış değişken kaldıysa onun doğru değerini zorunlu olarak atama) ve **Pure Literal Elimination** (yalnızca tek kutupta görünen değişkenleri sabitleme). Ancak DPLL çakışma anında kronolojik olarak yalnızca bir önceki karar düzeyine döndüğü için ilgisiz karar alt ağaçlarında zaman kaybeder.\n\nEndüstri standardı **CDCL (Conflict-Driven Clause Learning)** motorları bunu kökten değiştirir. Çözücü her zorunlu çıkarımı bir **Implication Graph (Çıkarım Grafı)** üzerinde takip eder. Bir tümcecik tamamen yanlışlandığında grafikte geriye yürüyerek **1-UIP (First Unique Implication Point)** kesimini bulur ve bu kesimden yeni bir **Learned Clause (Öğrenilen Tümcecik)** türetir. Ardından yalnızca bir adım geriye değil, çelişkiyi tetikleyen en yüksek ilgili karar düzeyine **Non-Chronological Backjumping** yaparak tek hamlede binlerce geçersiz yolu atlar.\n\nBellek tarafında milyonlarca tümceciği her atamada taramamak için **Two-Watched Literals** tekniği kullanılır: çözücü her tümcecikte yalnızca iki harfi izler ve ancak bunlardan biri yanlışlandığında tümceciği ziyaret eder; böylece geri alma (**Backtrack**) sırasında tümcecik işaretçilerini geri sarmaya gerek kalmaz. Değişken seçiminde ise son çelişkilerde sık rol oynayan değişkenlere yüksek öncelik veren **VSIDS (Variable State Independent Decaying Sum)** sezgiseli aramayı doğrudan darboğaza odaklar.\n\n**SMT (Satisfiability Modulo Theories)** çözücüleri—örneğin **Microsoft Z3** ve **CVC5**—**DPLL(T)** mimarisiyle çalışır: bir CDCL çekirdeği mantıksal iskeleti yönetirken, `x + y > 10` veya 64-bit taşma (**Bit-Vector**) gibi alan kurallarını özelleşmiş **Theory Solver** modülleri denetler. Üretimde **AWS Zelkova** S3 kova politikalarının internete açık kalıp kalmadığını, **Rust** ve **LLVM** tabanlı doğrulayıcılar ise tamsayı taşması veya dizi sınırı hatalarını Z3’e sorarak kanıtlar.',
        en: 'Modern SAT solvers begin by converting constraints into **CNF (Conjunctive Normal Form)**, a flat conjunction (`AND`) of disjunctions (`OR`) called clauses. The foundational **DPLL (Davis–Putnam–Logemann–Loveland)** algorithm introduced **Unit Propagation**—forcing the lone unassigned literal in a nearly false clause—and **Pure Literal Elimination**. Yet classical DPLL backtracks chronologically one decision level at a time, getting trapped re-exploring unrelated subtrees.\n\nIndustrial **CDCL (Conflict-Driven Clause Learning)** engines solve this by recording every forced deduction inside an **Implication Graph**. Upon hitting a contradiction, the solver traverses the graph backward to identify a **1-UIP (First Unique Implication Point)** cut, synthesizes a brand-new **Learned Clause** capturing the minimal conflict reason, and performs **Non-Chronological Backjumping** straight to the relevant decision level—wiping out huge swaths of invalid assignments at once.\n\nTo scan millions of clauses without drowning in memory writes, CDCL engines rely on **Two-Watched Literals**: each clause tracks only two literals and stays completely untouched during assignments or backtracking unless one watched literal flips false. Meanwhile, **VSIDS (Variable State Independent Decaying Sum)** decision heuristics dynamically boost variables involved in recent conflicts, steering search straight into the hardest bottleneck.\n\n**SMT (Satisfiability Modulo Theories)** engines such as **Microsoft Z3** and **CVC5** wrap a CDCL core in the **DPLL(T)** architecture, pairing boolean reasoning with specialized **Theory Solvers** for linear arithmetic, arrays, and fixed-width **Bit-Vectors**. In production, **AWS Zelkova** translates IAM and S3 bucket policies into SMT formulas to mathematically prove zero unintended public access, while compilers and static analyzers query Z3 to catch integer overflows or prove branch reachability.',
      },
      complexityOrMetrics: {
        tr: 'En kötü durumda `O(2ⁿ)` (NP-Tam); pratikte CDCL + Two-Watched Literals ile milyonlarca değişkenli sanayi formülleri milisaniye–saniye bandında çözülür.',
        en: 'Worst-case `O(2ⁿ)` (NP-Complete); in practice CDCL + Two-Watched Literals solves industrial instances with millions of variables in milliseconds to seconds.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Paket bağımlılığı çözme, IAM/firewall güvenlik politikası doğrulama, çizelgeleme, derleyici optimizasyon kanıtı veya sembolik yürütme (Symbolic Execution) kurarken.',
          en: 'Use for dependency resolution, cloud IAM/firewall policy verification, constraint scheduling, compiler equivalence proofs, and symbolic execution.',
        },
        avoidWhen: {
          tr: 'Sürekli türevlenebilir optimizasyon, basit greedy sıralama veya yaklaşık puanlama işlerinde gereksiz SMT kodlaması yerine doğrudan LP/MILP ya da sezgisel arama seç.',
          en: 'Avoid encoding continuous numeric optimization or simple greedy scoring into SAT/SMT when linear programming (LP) or heuristics fit naturally.',
        },
      },
      tradeoffs: {
        tr: 'Kesin matematiksel kanıt veya geçerli örnek sunar; ancak iyi kodlanmamış aritmetik (özellikle doğrusal olmayan çarpma ve hash) kısıtları çözücüyü zaman aşımına sokabilir.',
        en: 'Delivers mathematically sound proofs or concrete counterexamples, though poorly encoded non-linear arithmetic or cryptographic hashes can stall solver timeouts.',
      },
      pitfall: {
        tr: 'Öğrenilen tümcecikleri (Learned Clauses) temizlemeden sınırsız biriktirmek RAM’i doldurup arama hızını felç eder; periyodik Clause Deletion ve Restart stratejisi şarttır.',
        en: 'Accumulating learned clauses forever without periodic clause deletion and Luby/Glucose restarts bloats RAM and slows unit propagation to a crawl.',
      },
    },
    examples: [
      {
        name: 'Microsoft Z3 & AWS Zelkova',
        category: 'Cloud Security Verification',
        usage: {
          tr: 'AWS Zelkova, müşteri S3/IAM politikalarını Z3 SMT formüllerine çevirerek yanlışlıkla dünyaya açık kaynak kalmadığını matematiksel olarak kanıtlar.',
          en: 'AWS Zelkova translates customer S3 and IAM policies into Z3 SMT queries to prove no unintended public exposure exists.',
        },
        alternatives: [
          {
            name: 'CVC5 / MiniSat / CaDiCaL',
            note: {
              tr: 'CaDiCaL saf SAT yarışmalarında öncü CDCL motorudur; CVC5 ise açık kaynaklı yüksek performanslı bir SMT çözücüsüdür.',
              en: 'CaDiCaL leads pure SAT benchmarks with compact CDCL; CVC5 is a widely used open-source SMT alternative.',
            },
          },
        ],
      },
      {
        name: 'libsolv / Cargo / uv Dependency Resolution',
        category: 'Package Managers',
        usage: {
          tr: 'Modern paket yöneticileri yüzlerce sürüm kısıtı arasında çakışmasız kurulum grafı bulmak için CDCL/PubGrub tabanlı SAT mantığı kullanır.',
          en: 'Modern package managers use CDCL/PubGrub-style conflict learning to resolve compatible dependency graphs quickly.',
        },
      },
    ],
    prerequisites: ['boolean-algebra', 'turing-halting'],
    crossLinks: [
      {
        targetId: 'rice-theorem-undecidability',
        relation: { tr: 'SMT doğrulamasının karar verilebilir kuram sınırları içinde kalmasını açıklar', en: 'Explains why SMT stays inside decidable theories rather than full program equivalence' },
      },
      {
        targetId: 'topological-scc-tarjan',
        relation: { tr: '2-SAT problemleri doğrudan Implication Graph üzerinde SCC ile O(V + E) çözülür', en: '2-SAT reduces directly to Strongly Connected Components on an implication graph in O(V + E)' },
      },
    ],
    keyTakeaways: [
      { tr: 'CDCL, çelişkiden yeni tümcecik öğrenip (1-UIP) ilgisiz alt ağaçları tek adımda atlar.', en: 'CDCL learns conflict clauses (1-UIP) and backjumps over irrelevant search subtrees.' },
      { tr: 'Two-Watched Literals, milyonlarca tümceciği her adımda tarama yükünü ortadan kaldırır.', en: 'Two-Watched Literals eliminates full-clause scans during propagation and backtracking.' },
      { tr: 'SMT (Z3), boolean CDCL çekirdeğini sayılar, diziler ve bit vektörleriyle birleştirir.', en: 'SMT (Z3) pairs a CDCL boolean core with specialized theory solvers for ints, arrays, and bit-vectors.' },
    ],
    codeSnippet: {
      language: 'python',
      title: { tr: 'Z3 ile Çakışmasız Port & Erişim Kısıtı Kanıtı', en: 'Proving Conflict-Free Firewall Rules with Z3' },
      code: `from z3 import Int, Bool, And, Or, Not, Solver, sat

port = Int('port')
is_admin = Bool('is_admin')
s = Solver()
s.add(Or(port == 80, port == 443, port == 22))
s.add(Not(And(port == 22, Not(is_admin))))  # SSH only for admins
s.add(port == 22, Not(is_admin))            # Try to find a breach

print('Breach possible?', s.check() == sat)   # False (unsat = proven safe)`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'decide', label: { tr: '1. Karar Ver (VSIDS)', en: '1. Decide (VSIDS)' } },
        { id: 'propagate', label: { tr: '2. Unit Propagation', en: '2. Unit Propagation' } },
        { id: 'conflict', label: { tr: '3. Çelişki Analizi (1-UIP)', en: '3. Conflict Analysis (1-UIP)' } },
        { id: 'learn', label: { tr: '4. Tümcecik Öğren & Geri Atla', en: '4. Learn Clause & Backjump' } },
        { id: 'result', label: { tr: '5. SAT / UNSAT Sonucu', en: '5. SAT / UNSAT Result' } },
      ],
      edges: [
        { id: 'e1', from: 'decide', to: 'propagate', label: { tr: 'Ata', en: 'Assign' } },
        { id: 'e2', from: 'propagate', to: 'conflict', label: { tr: 'Çakışma', en: 'Conflict' } },
        { id: 'e3', from: 'conflict', to: 'learn', label: { tr: 'Kesim bul', en: 'Find cut' } },
        { id: 'e4', from: 'learn', to: 'propagate', label: { tr: 'Geri atla', en: 'Backjump' } },
        { id: 'e5', from: 'propagate', to: 'result', label: { tr: 'Bitti', en: 'Done' } },
      ],
      steps: [
        {
          label: { tr: 'Seçim ve Yayılım', en: 'Decision & Propagation' },
          description: {
            tr: 'VSIDS puanı en yüksek değişken seçilir; Two-Watched Literals üzerinden zorunlu atamalar domino gibi yayılır.',
            en: 'Pick the top VSIDS variable and trigger forced assignments across clauses via Two-Watched Literals.',
          },
          activeNodeIds: ['decide', 'propagate'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: 'Çelişki ve 1-UIP Öğrenme', en: 'Conflict & 1-UIP Learning' },
          description: {
            tr: 'Bir tümcecik tamamen yanlışlandığında Implication Graph geriye taranır ve hatayı özetleyen yeni tümcecik eklenir.',
            en: 'When a clause turns false, trace the Implication Graph back to the 1-UIP cut and record a new conflict clause.',
          },
          activeNodeIds: ['conflict', 'learn'],
          activeEdgeIds: ['e2', 'e3'],
        },
        {
          label: { tr: 'Akıllı Geri Atlama', en: 'Non-Chronological Backjump' },
          description: {
            tr: 'Öğrenilen tümceciğin tetiklediği karar düzeyine doğrudan atlanır; ilgisiz alt ağaçlar tekrar denenmez.',
            en: 'Jump straight back to the asserting decision level so unrelated branches are never re-explored.',
          },
          activeNodeIds: ['learn', 'propagate'],
          activeEdgeIds: ['e4'],
        },
        {
          label: { tr: 'Kanıt Tamamlanır', en: 'Proof Reached' },
          description: {
            tr: 'Tüm değişkenler çakışmasız atanırsa SAT modeli döner; 0. düzeyde çelişki çıkarsa UNSAT kanıtlanır.',
            en: 'Assigning all variables yields SAT; hitting a conflict at decision level 0 proves UNSAT.',
          },
          activeNodeIds: ['propagate', 'result'],
          activeEdgeIds: ['e5'],
        },
      ],
    },
  },
  {
    id: 'topological-scc-tarjan',
    parentId: 'bfs-dfs',
    pillarId: 'theory',
    depth: 4,
    title: {
      tr: 'Topolojik Sıralama & Güçlü Bağlı Bileşenler (Kahn & Tarjan)',
      en: 'Topological Sort & Strongly Connected Components (Kahn’s & Tarjan’s)',
    },
    shortSummary: {
      tr: 'Bağımlılık zincirlerini doğru çalıştırma sırasına sokma ve birbirini kilitleyen döngü kümelerini tek geçişte bulma.',
      en: 'Ordering dependency graphs into valid execution sequences and isolating circular deadlock clusters in one linear pass.',
    },
    tags: ['topological-sort', 'scc', 'tarjan', 'kahn', 'dag', 'graphs'],
    intuition: {
      explanation: {
        tr: 'Bir projeyi derlerken B modülü A’ya, C modülü de B’ye ihtiyaç duyuyorsa hangi sırayla derleme yapman gerektiği açıktır: önce A, sonra B, en son C. Ancak yüzlerce mikroservisin, veritabanı tablosunun veya elektronik tablo hücresinin birbirine bağlı olduğu bir sistemde bu sırayı el yordamıyla çıkarmak imkansızlaşır.\n\n**Topolojik Sıralama**, hiçbir işin kendisinden önce bitmesi gereken ön koşuldan önce gelmediği geçerli bir çalıştırma sırası üretir. Her adım için "şu an hiçbir engeli kalmamış işler hangileri?" sorusunu sorup onları tamamladıkça yeni işlerin önünü açar. Eğer günün sonunda hala bekleyen işler varsa ama hiçbiri boşa çıkmıyorsa, ortada birbirini sonsuza dek bekleyen bir döngü var demektir.\n\nPeki bu döngüler tek bir düğümden değil, birbirine dolanmış küçük bir gruptan oluşuyorsa ne olur? Örneğin X servisi Y’yi, Y servisi Z’yi, Z servisi de tekrar X’i çağırıyorsa tüm sistem durmak zorunda değildir; bu üçlü tek bir birbirine kenetlenmiş ada gibi davranır.\n\n**Güçlü Bağlı Bileşenler (SCC)** tam olarak bu sıkışmış adaları tespit eder ve her adayı tek bir dev düğümmüş gibi sıkıştırır. Derleyicilerden `npm`/`Cargo` paket kurucularına, Airflow veri hatlarından sosyal ağ topluluk analizine kadar her bağımlılık motoru bu iki fikri birlikte çalıştırır.',
        en: 'When compiling software, if module B depends on A and module C depends on B, the build order is obvious: A first, then B, then C. But across thousands of source files, spreadsheet formulas, or data pipeline tasks, untangling the right sequence by eye quickly becomes impossible.\n\n**Topological Sort** arranges dependencies into a valid linear order where every prerequisite finishes before anything that relies on it. Conceptually, you repeatedly pick tasks with zero remaining blockers, finish them, and unlock the next wave. If tasks remain on the board yet none are unblocked, you have uncovered a circular dependency.\n\nOften, though, real systems are not broken everywhere—just knotted inside small pockets where A reaches B, B reaches C, and C loops back to A. Those tight mutual-reachability clusters behave like single fused islands inside a larger map.\n\n**Strongly Connected Components (SCCs)** isolate every circular island in one sweep and collapse each island into a single super-node, turning any tangled directed graph back into a clean dependency order. Build systems like Bazel, database query schedulers, and static deadlock detectors run on these exact twins.',
      },
      analogy: {
        title: { tr: 'Sabah Giyinme Sırası ve Döner Kavşak Adaları', en: 'Getting Dressed vs Traffic Roundabout Islands' },
        story: {
          tr: 'Önce çorap sonra ayakkabı giyersin—sırayı şaşırırsan olmaz; bu Topolojik Sıralamadır. Birbirine tek yönlü sokaklarla dönen üç kavşak ise kendi içinde sürekli tur atılabilen tek bir SCC adası oluşturur; dışarıdan bakınca o üç kavşağı tek büyük meydan sayabilirsin.',
          en: 'Socks must go on before shoes—that is Topological Sort. Meanwhile, three intersections linked in a one-way loop form one SCC island: once inside, you can reach any corner from any other, so city planners treat the whole loop as one merged plaza.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Bir yönlü graf ancak ve ancak içinde yönlü döngü yoksa, yani bir **DAG (Directed Acyclic Graph)** ise topolojik olarak sıralanabilir. **Kahn’s Algorithm**, her düğümün gelen kenar sayısını (**In-Degree**) hesaplar ve `inDegree === 0` olan düğümleri bir kuyruğa alır. Kuyruktan çıkarılan her düğüm çıkış sırasına eklenir ve komşularının `inDegree` değerini `1` azaltır; `0`’a düşen komşular kuyruğa girer. Döngü varsa döngüdeki düğümlerin gelen sayısı asla sıfırlanmayacağı için işlenen düğüm sayısı `|V|`’den küçük kalır ve döngü otomatik saptanır. Paralel derleme motorlarında kuyruk yerine bir **Min-Heap** kullanılırsa deterministik alfabetik sıralama, hazır olan tüm `inDegree === 0` düğümleri aynı anda işçi havuzuna dağıtılırsa maksimum eşzamanlılık elde edilir.\n\nDöngüleri yalnızca tespit etmekle kalmayıp izole etmek gerektiğinde **Tarjan’s SCC Algorithm** tek bir **DFS** geçişiyle tüm güçlü bağlı bileşenleri bulur. Her düğüme ziyaret sırasını tutan `disc[u]` (Discovery Time) ve `u`’nun alt ağacından tek bir geri kenarla (**Back-Edge**) ulaşılabilen en küçük ziyaret zamanını tutan `low[u]` değeri atanır; aktif ziyaret yolu ise ayrı bir **SCC Stack** üzerinde tutulur. Yalnızca şu an aktif yığında bulunan düğüme giden kenarlar `low[u]` değerini düşürebilir (daha önce bitmiş başka bir bileşene giden **Cross-Edge**’ler yok sayılır).\n\nDFS geri sararken `low[u] === disc[u]` koşulu sağlanırsa `u` bir SCC kökündedir; yığından `u`’ya kadar çekilen tüm düğümler tek bir güçlü bağlı bileşeni oluşturur. Üstelik Tarjan algoritması bileşenleri doğal olarak **Ters Topolojik Sıra** (Reverse Topological Order) ile üretir; her SCC tek bir süper düğüme indirgendiğinde oluşan yeni **Condensation Graph** her zaman garanti edilmiş bir DAG’dır.\n\nPratikte **Rust (`rustc`)** ve **TypeScript** derleyicileri karşılıklı özyinelemeli fonksiyon gruplarını tek bir SCC içinde birleştirip tip çıkarımını aynı anda çözer. Benzer biçimde **2-SAT** mantıksal problemleri, her `(A ∨ B)` tümceciğini `¬A → B` ve `¬B → A` kenarlarına çevirdikten sonra Tarjan SCC çalıştırılarak `O(V + E)` zamanda çözülür: herhangi bir `x` ve `¬x` aynı SCC içindeyse formül imkansızdır (**UNSAT**), değilse bileşenlerin ters topolojik sırası doğrudan geçerli atamayı verir.',
        en: 'A directed graph admits a valid topological order if and only if it is a **DAG (Directed Acyclic Graph)** containing no directed cycles. **Kahn’s Algorithm** computes each vertex’s **In-Degree** (incoming edge count) and seeds a queue with every `inDegree === 0` node. Popping a node appends it to the schedule and decrements its neighbors’ in-degrees, pushing any neighbor that hits `0`. If cycles exist, their members never reach `0`, so the emitted count falls short of `|V|`—immediately proving a cycle. Replacing the queue with a **Min-Heap** guarantees deterministic lexicographical order, while dispatching every `inDegree === 0` wave together maximizes parallel build throughput.\n\nWhen cycles must be isolated rather than merely rejected, **Tarjan’s SCC Algorithm** finds every Strongly Connected Component in one **DFS** pass. Each vertex tracks a discovery timestamp `disc[u]` and `low[u]`—the smallest timestamp reachable from `u`’s subtree via a single edge to a node currently on the active **SCC Stack** (ignoring **Cross-Edges** pointing to already completed components).\n\nUpon backtracking from `u`, if `low[u] === disc[u]`, `u` is the root of an SCC: popping nodes from the stack down to `u` yields one complete component. Remarkably, Tarjan emits components in exact **Reverse Topological Order**, meaning collapsing each SCC into a super-vertex automatically produces a cycle-free **Condensation Graph**.\n\nIn production, **Bazel** and **Airflow** schedule parallel DAG tasks via Kahn-style in-degree tracking, while **Rust** and **LLVM** group mutually recursive functions into one SCC to run type inference and dead-code analysis jointly. Similarly, **2-SAT** formulas convert clauses `(A ∨ B)` into implications `¬A → B` and `¬B → A` and run Tarjan in `O(V + E)`: if any variable `x` and `¬x` share an SCC, the instance is unsatisfiable; otherwise reverse topological order yields a valid solution directly.',
      },
      complexityOrMetrics: {
        tr: 'Hem Kahn’s hem Tarjan’s SCC algoritması bitişiklik listesi üzerinde `O(V + E)` zaman ve `O(V)` ek bellek kullanır.',
        en: 'Both Kahn’s and Tarjan’s SCC algorithms run in `O(V + E)` time and `O(V)` auxiliary space on adjacency lists.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kahn’s algoritmasını paralel iş/derleme sırası ve kuyruk tabanlı bağımlılık kilidi çözmede; Tarjan’s algoritmasını döngü kümelerini izole etmede, 2-SAT çözmede veya karşılıklı özyineleme analizinde seç.',
          en: 'Use Kahn’s for parallel build/task scheduling and zero-blocker queues; use Tarjan’s to isolate cyclic clusters, solve 2-SAT, or condense dependency graphs.',
        },
        avoidWhen: {
          tr: 'Derinliği milyonları bulan tek zincirli graflarda özyinelemeli Tarjan DFS yığını taşırabilir (**Stack Overflow**); bu durumlarda açık yığınlı (Iterative) Tarjan veya Kahn uygula.',
          en: 'Avoid recursive Tarjan DFS on deep million-node linear chains where the call stack can overflow; switch to iterative Tarjan or Kahn’s queue.',
        },
      },
      tradeoffs: {
        tr: 'Kahn algoritması paralel katmanları (seviye seviye işleri) doğal olarak ayırır ama döngü üyelerini tek tek kümelemez; Tarjan tüm döngü kümelerini çıkarır ancak sıralama bilgisini tersinden üretir.',
        en: 'Kahn’s cleanly exposes parallel execution waves but only flags that a cycle exists; Tarjan’s isolates every cyclic cluster in one pass at the cost of stack state management.',
      },
      pitfall: {
        tr: 'Tarjan’da `low[u]` güncellerken komşunun `visited` olup olmamasını değil, şu anda `onStack` içinde olup olmadığını kontrol etmemek başka bir SCC’ye giden cross-edge’leri yanlışlıkla döngü sanmaya yol açar.',
        en: 'Updating `low[u]` for any visited neighbor without checking `onStack` corrupts components by leaking cross-edges from finished SCCs.',
      },
    },
    examples: [
      {
        name: 'Bazel / Turborepo / Cargo Build Graphs',
        category: 'Build Systems',
        usage: {
          tr: 'Hedef paketler arasındaki bağımlılıkları in-degree sayacıyla paralel derleme dalgalarına böler ve döngüsel importları reddeder.',
          en: 'Tracks target in-degrees to dispatch parallel compilation waves and reject circular module imports.',
        },
        alternatives: [
          {
            name: 'Kosaraju’s Two-Pass SCC',
            note: {
              tr: 'Grafın transpozunu alıp iki DFS çalıştırarak daha sade yazılır; ancak grafı iki kez taradığı için bellek yerelliği Tarjan’dan biraz düşüktür.',
              en: 'Runs two simpler DFS passes (original + reversed graph) instead of tracking low-links, trading one extra pass for simpler logic.',
            },
          },
        ],
      },
      {
        name: 'Rust Compiler (`rustc`) & LLVM Call Graph',
        category: 'Compilers',
        usage: {
          tr: 'Birbirini çağıran fonksiyonları Tarjan SCC ile gruplayarak eniyileme (inlining) ve özyineleme analizini alt bileşen bazında yapar.',
          en: 'Groups mutually recursive functions into SCCs on the call graph to drive bottom-up inlining and optimization.',
        },
      },
    ],
    prerequisites: ['bfs-dfs', 'graph-theory'],
    crossLinks: [
      {
        targetId: 'sat-smt-solvers',
        relation: { tr: '2-SAT problemleri Tarjan SCC ile lineer zamanda çözülür', en: '2-SAT constraints resolve in linear time via Tarjan SCCs' },
      },
      {
        targetId: 'concurrency-deadlock',
        relation: { tr: 'Wait-For grafındaki kilitlenme döngüleri SCC ile tespit edilir', en: 'Circular Wait-For deadlock cycles appear directly as multi-node SCCs' },
      },
    ],
    keyTakeaways: [
      { tr: 'Topolojik sıra yalnızca döngüsüz yönlü graflarda (DAG) mümkündür.', en: 'Topological ordering exists if and only if the directed graph is acyclic (a DAG).' },
      { tr: 'Kahn `inDegree === 0` dalgalarıyla paralel iş planlaması için idealdir.', en: 'Kahn’s algorithm naturally surfaces parallel-ready waves via `inDegree === 0`.' },
      { tr: 'Tarjan `disc/low` ve `onStack` ile tüm SCC adalarını tek DFS geçişinde bulur.', en: 'Tarjan’s finds every SCC island in a single DFS pass using `disc`, `low`, and `onStack`.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Kahn’s Topolojik Sıralama & Döngü Tespiti', en: 'Kahn’s Topological Sort & Cycle Check' },
      code: `function topoSort(n: number, edges: [number, number][]): number[] | null {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const inDeg = new Array<number>(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); inDeg[v]++; }

  const q: number[] = [];
  for (let i = 0; i < n; i++) if (inDeg[i] === 0) q.push(i);

  const order: number[] = [];
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    order.push(u);
    for (const v of adj[u]) if (--inDeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : null; // null => cycle exists
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Kahn’s Algorithm (BFS / In-Degree)', en: 'Kahn’s Algorithm (BFS / In-Degree)' },
      rightTitle: { tr: 'Tarjan’s Algorithm (DFS / Low-Link)', en: 'Tarjan’s Algorithm (DFS / Low-Link)' },
      rows: [
        {
          aspect: { tr: 'Ana Çıktı', en: 'Primary Output' },
          left: { tr: 'DAG için geçerli topolojik sıralama (veya döngü var uyarısı)', en: 'Valid topological order for DAGs (or cycle detected)' },
          right: { tr: 'Tüm döngü adalarının (SCC) ters topolojik listesi', en: 'Every cyclic SCC cluster in reverse topological order' },
        },
        {
          aspect: { tr: 'Çalışma Mekaniği', en: 'Mechanism' },
          left: { tr: '`inDegree === 0` kuyruğu ile seviye seviye yayılım', en: 'Level-by-level BFS wave expansion using `inDegree === 0` queue' },
          right: { tr: 'Tek DFS geçişinde `disc[u]`, `low[u]` ve `onStack`', en: 'Single DFS tracking `disc[u]`, `low[u]`, and `onStack`' },
        },
        {
          aspect: { tr: 'En Güçlü Kullanım', en: 'Best Fit' },
          left: { tr: 'Paralel görev / derleme dalgaları planlama', en: 'Scheduling parallel build and task waves' },
          right: { tr: '2-SAT, karşılıklı özyineleme ve deadlock adası izolasyonu', en: '2-SAT, mutual recursion grouping, and deadlock isolation' },
        },
      ],
    },
  },
  {
    id: 'rice-theorem-undecidability',
    parentId: 'turing-halting',
    pillarId: 'theory',
    depth: 4,
    title: {
      tr: 'Rice Teoremi & Statik Kod Analizinin Sınırları',
      en: 'Rice’s Theorem & Limits of Static Code Analysis',
    },
    shortSummary: {
      tr: 'Herhangi bir programın çalışma anındaki davranışına dair hiçbir genel sorunun tüm programlar için hatasız yanıtlanamaması.',
      en: 'Why no static analyzer can decide any non-trivial semantic property for every possible program without false alarms or misses.',
    },
    tags: ['rice-theorem', 'undecidability', 'static-analysis', 'halting-problem', 'soundness'],
    intuition: {
      explanation: {
        tr: 'Bir yazılımcı olarak şu soruyu sormak çok doğaldır: "Öyle akıllı bir kod analiz aracı yazalım ki herhangi bir programı daha çalıştırmadan tarasın ve içinde sıfıra bölme hatası, bellek sızıntısı veya sonsuz döngü olup olmadığını %100 kesinlikle söylesin." Eğer derleyiciler parantez eksiklerini ve yazım yanlışlarını şaşmadan yakalıyorsa, çalışma davranışını da aynı kesinlikle yakalayamaz mı?\n\n**Rice Teoremi** bu hayalin önüne aşılmaz bir doğa yasası koyar: bir programın kod yapısına değil, çalıştığında üreteceği **anlama ve davranışa** dair önemsiz olmayan hiçbir genel soru, tüm olası programlar için hem hızlı hem de sıfır hatalı biçimde yanıtlanamaz. Yalnızca "bu fonksiyon her zaman 0 mı döndürür?" sorusu bile genel durumda çözümsüzdür.\n\nNedenini sezmek için şöyle düşün: elindeki sihirli araç gerçekten herhangi bir kodun davranışını her zaman doğru bilseydi, bir fonksiyonun sonuna "eğer önceki satır biterse `0` döndür" ekleyerek o fonksiyonun durup durmayacağını da hemen öğrenmiş olurdun. Oysa Durma Problemi zaten çözümsüzdür.\n\nBu yüzden gerçek dünyadaki **TypeScript**, **Rust**, **ESLint** veya güvenlik tarayıcıları mucize peşinde koşmaz: mükemmel doğruluk yerine ya bazı geçerli kodları fazla temkinli biçimde reddeder ya da bazı nadir hataları gözden kaçırıp gerçekçi bir denge kurar.',
        en: 'Every developer eventually wishes for a perfect code scanner: a tool that inspects any source file before execution and declares with 100% accuracy whether it can crash, leak memory, or hang forever. If compilers already catch missing semicolons and syntax typos effortlessly, why not catch every runtime bug statically too?\n\n**Rice’s Theorem** draws a hard mathematical wall across that dream: any non-trivial question about what a program *does* when run—its semantic behavior rather than its surface text—is undecidable across all possible programs. Even asking "does this function always return zero?" cannot be answered reliably for arbitrary code.\n\nThe intuition comes straight from the Halting Problem. If an analyzer could reliably judge any runtime property, you could wrap a mysterious routine inside a tiny shell that only satisfies the property after the routine finishes—turning your analyzer into an impossible halting oracle.\n\nThat limit explains why real tools like **Rust**, **TypeScript**, and **SonarQube** never promise perfection. Instead of chasing an impossible exact line, static analyzers deliberately trade off either rejecting some actually safe programs or letting tricky edge cases slip through.',
      },
      analogy: {
        title: { tr: 'Kapalı Kutuyu Açmadan Kaderini Okumak', en: 'Predicting Every Twist of a Sealed Book' },
        story: {
          tr: 'Bir kitabın kaç sayfa olduğunu veya içinde "elma" kelimesi geçip geçmediğini kapağını tarayıp kesin sayabilirsin (sözdizimsel). Ama "okuyucu bu hikayenin sonunda kesinlikle ağlar mı?" sorusu (anlamsal) her olası hikaye için mekanik bir kurala sığmaz.',
          en: 'You can count a book’s pages or check its font mechanically (syntax). Asking whether *any* conceivable story will end happily without reading through every twist (semantics) hits Rice’s boundary.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Biçimsel olarak **Rice’s Theorem (1951)** şunu ifade eder: hesaplanabilir fonksiyonların sınıfına ait `P` özelliği hem boş değilse hem de tüm programları kapsamıyorsa (**Non-Trivial Semantic Property** — örneğin "program `null` döndürür mü?", "iki program tüm girdilerde aynı çıktıyı mı verir?", "ölü kod bloğu gerçekten erişilemez mi?"), verilen bir Turing makinesinin tanıdığı dilin `P`’ye ait olup olmadığı **Karar Verilemezdir (Undecidable)**. Dikkat edilecek kritik ayrım **Sözdizimi (Syntax)** ile **Anlam (Semantics)** arasındadır: "Kodda `eval()` çağrısı var mı?" veya "Dosya 500 satırdan uzun mu?" gibi **Syntactic** sorular AST (Soyut Sözdizimi Ağacı) üzerinde kolayca karar verilebilir; Rice Teoremi yalnızca çalışma anı davranışına dokunan anlamsal soruları kapsar.\n\nKanıt, Durma Problemi’nden (**Halting Problem**) indirgeme (**Reduction**) yoluyla kurulur. `P` özelliğini sağlayan örnek bir `M_yes` programı ve sağlamayan boş program seçilir; ardından verilen `(M, w)` çifti için önce `M(w)`’yi çalıştıran, eğer durursa `M_yes(x)`’i çalıştıran yeni bir `M’` programı inşa edilir. `M’` yalnızca `M(w)` durduğunda `P` özelliğine sahip olacağından, `P`’yi çözen herhangi bir statik analiz aracı Durma Problemi’ni de çözmek zorunda kalır ki bu çelişkidir.\n\nBu sınır statik analiz mühendisliğinde temel **Soundness vs Completeness** (Sağlamlık ve Tamlık) ödünleşimini doğurur. Bir analiz **Sound** ise gerçekteki hiçbir hatayı kaçırmaz (sıfır **False Negative**), fakat güvenli kodları da reddedebilen **False Positive** uyarıları üretmek zorundadır; **Rust Borrow Checker** bu yolu seçer ve `unsafe` bloğu olmadan derleyicinin kanıtlayamadığı güvenli bellek desenlerini bile reddeder. Tersine **Complete** (veya pratik hata bulucu) araçlar (**Coverity**, **ESLint**, **Semgrep**) geliştiriciyi sahte alarmlara boğmamak için yalnızca yüksek güvenli kalıplara uyarır ve bazı karmaşık hataları bilerek atlar.\n\nDerleyiciler ve modern tarayıcılar bu engeli **Abstract Interpretation** (tüm olası değerleri tek tek yürütmek yerine aralık veya işaret gibi soyut kafesler üzerinde güvenli üst yaklaşım hesaplama) ve **Bounded Model Checking** (döngüleri belirli bir `k` adımına kadar açıp Z3 ile kontrol etme) yöntemleriyle aşar. Böylece genel programlar için imkansız olan kesinlik, daraltılmış ve pratikte değerli bir güvenlik garantisine dönüştürülür.',
        en: 'Formally, **Rice’s Theorem (1951)** states that for any non-trivial property `P` of the language recognized by a Turing machine—meaning some computable functions satisfy `P` and some do not—deciding whether an arbitrary program’s behavior has property `P` is **Undecidable**. Crucially, Rice’s Theorem governs **Semantic** properties (runtime input-output behavior such as "never dereferences null", "terminates on all inputs", or "matches another function"), not **Syntactic** properties ("contains an `eval()` AST node" or "exceeds 50 lines"), which linters check trivially.\n\nThe proof uses a direct **Reduction** from the **Halting Problem**. Pick one program `M_yes` known to satisfy `P` (assuming the always-diverging program fails `P`). Given any `(M, w)`, construct `M’` which ignores its input until simulating `M(w)` to completion, and then runs `M_yes(x)`. Thus `M’` satisfies `P` if and only if `M` halts on `w`—so any perfect detector for `P` would break the Halting Problem.\n\nIn software tooling, this forces the inescapable **Soundness vs Completeness** tradeoff. A **Sound** analyzer guarantees zero **False Negatives** (it never misses a real bug in scope) by conservatively over-approximating execution paths, inevitably flagging some valid code as **False Positives**—the exact design of **Rust’s Borrow Checker** and static type systems. Conversely, bug-finding scanners like **Coverity**, **Semgrep**, and **ESLint** prioritize low noise, accepting missed subtle paths to keep false alarms tolerable.\n\nPractical verification engines bypass general undecidability by narrowing the problem: **Abstract Interpretation** tracks safe abstract domains (like integer intervals `[min, max]` or nullability states) rather than exact execution traces, while **Bounded Model Checking** unrolls loops up to a fixed depth `k` and hands the finite trace to an SMT solver.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Statik analiz aracı, tip sistemi veya güvenlik tarayıcısı tasarlarken "sıfır yanlış alarm + sıfır kaçırma" hayali yerine hangi tarafta (Sound type checker vs düşük gürültülü linter) duracağını seçerken.',
          en: 'Apply when designing type systems, linters, or security scanners to consciously choose between sound over-approximation and low-noise heuristic bug finding.',
        },
        avoidWhen: {
          tr: 'Basit sözdizimsel kuralları (yasaklı API çağrısı, adlandırma standardı) Rice Teoremi’ne takılıyor sanıp statik denetimden vazgeçme; AST düzeyindeki kontroller her zaman karar verilebilirdir.',
          en: 'Do not invoke Rice’s Theorem to avoid syntactic AST checks like banned imports or naming rules—surface syntax properties are fully decidable.',
        },
      },
      tradeoffs: {
        tr: 'Soundness (Rust tip/ödünç alma denetleyicisi) güvenliği garanti eder ama geliştiriciden ek tür/ömür açıklaması ister; düşük gürültülü sezgisel tarayıcılar ise kolay benimsenir ama karmaşık veri akışlarını kaçırabilir.',
        en: 'Sound systems prevent entire bug classes at the cost of rejecting clever valid code; heuristic bug finders stay ergonomic but offer no completeness guarantee.',
      },
      pitfall: {
        tr: 'Güvenlik tarayıcısının "0 bulgu" raporunu tüm kodun %100 hatasız olduğunun kanıtı sanmak tehlikelidir; statik araçlar yalnızca modelediği soyutlama sınırları içinde konuşur.',
        en: 'Treating a "0 issues found" SAST report as a mathematical proof of zero bugs ignores false negatives forced by Rice’s Theorem.',
      },
    },
    examples: [
      {
        name: 'Rust Borrow Checker & TypeScript `strictNullChecks`',
        category: 'Sound Static Analysis',
        usage: {
          tr: 'Çalışma anında güvenli olabilecek bazı karmaşık desenleri bile muhafazakar biçimde reddederek bellek/null hatalarını derleme anında sıfırlar.',
          en: 'Conservatively rejects even some runtime-safe patterns to eliminate entire classes of memory and null errors at compile time.',
        },
        alternatives: [
          {
            name: 'Semgrep / SonarQube / Coverity',
            note: {
              tr: 'Düşük False Positive oranına odaklanır; kurumsal CI hatlarında geliştirici yorgunluğu yaratmadan gerçekçi hataları yakalar.',
              en: 'Tune for low false-positive noise in CI pipelines rather than proving universal soundness.',
            },
          },
        ],
      },
      {
        name: 'Astrée / CBMC (Bounded Model Checking)',
        category: 'Avionics & Embedded Verification',
        usage: {
          tr: 'Airbus uçuş kontrol yazılımları gibi döngüleri sınırlı ve dinamik belleksiz kısıtlı alt kümelerde Abstract Interpretation ile taşma yokluğu kanıtlanır.',
          en: 'Proves absence of runtime overflows on bounded avionics C code using Abstract Interpretation.',
        },
      },
    ],
    prerequisites: ['turing-halting', 'compilers'],
    crossLinks: [
      {
        targetId: 'sat-smt-solvers',
        relation: { tr: 'Sınırlı derinlikteki kod doğrulamaları (Bounded Model Checking) SMT ile çözülür', en: 'Bounded slices of program behavior reduce to decidable SMT queries' },
      },
      {
        targetId: 'lifetimes-zero-cost-abstractions',
        relation: { tr: 'Rust ömür denetleyicisi Rice sınırını muhafazakar (Sound) kurallarla aşar', en: 'Rust lifetimes deliberately choose conservative soundness over arbitrary runtime freedom' },
      },
    ],
    keyTakeaways: [
      { tr: 'Rice Teoremi yalnızca anlamsal (çalışma davranışı) soruları kapsar; sözdizimi karar verilebilirdir.', en: 'Rice’s Theorem applies only to semantic runtime behavior; surface AST syntax checks are always decidable.' },
      { tr: 'Hiçbir genel analiz aracı aynı anda hem %100 Sound hem %100 Complete olamaz.', en: 'No general static analyzer can be simultaneously 100% sound (zero misses) and 100% complete (zero false alarms).' },
      { tr: 'Abstract Interpretation ve Bounded Model Checking pratik alt kümelerde yüksek güvence sağlar.', en: 'Abstract Interpretation and Bounded Model Checking deliver strong guarantees on constrained subsets.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Sözdizimi (Karar Verilebilir) vs Anlam (Rice Sınırı)', en: 'Syntactic (Decidable) vs Semantic (Undecidable)' },
      code: `function check(x: number): number {
  // Syntactic (Decidable): Does AST contain 'while'? -> YES
  // Semantic (Undecidable in general): Will this loop terminate for all x?
  while (x > 1) {
    x = x % 2 === 0 ? x / 2 : 3 * x + 1; // Collatz: halting open problem!
  }
  return x;
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Sözdizimsel (Syntactic) Analiz', en: 'Syntactic Analysis' },
      rightTitle: { tr: 'Anlamsal (Semantic) Analiz', en: 'Semantic Analysis' },
      rows: [
        {
          aspect: { tr: 'Örnek Soru', en: 'Example Question' },
          left: { tr: '"Kodda `eval()` çağrısı veya eksik noktalı virgül var mı?"', en: '"Does the AST contain an `eval()` call or missing brace?"' },
          right: { tr: '"Bu fonksiyon tüm girdilerde durur ve asla `null` dönmez mi?"', en: '"Does this function always halt and never return `null`?"' },
        },
        {
          aspect: { tr: 'Rice Teoremi Durumu', en: 'Decidability' },
          left: { tr: 'Her zaman Karar Verilebilir (AST taraması)', en: 'Always Decidable (deterministic AST scan)' },
          right: { tr: 'Genel durumda Karar Verilemez (Sound/Complete ödünleşimi)', en: 'Undecidable in general (Soundness vs Completeness)' },
        },
        {
          aspect: { tr: 'Gerçek Araçlar', en: 'Tooling Examples' },
          left: { tr: 'Prettier, sözdizimi ayrıştırıcılar, basit ESLint kuralları', en: 'Prettier, syntax parsers, simple AST lint rules' },
          right: { tr: 'Rust Borrow Checker, Abstract Interpretation, Z3 BMC', en: 'Rust Borrow Checker, Abstract Interpretation, Z3 BMC' },
        },
      ],
    },
  },
  {
    id: 'generational-gc-zgc',
    parentId: 'garbage-collection',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'Kuşaklı GC, Üç Renkli İşaretleme & Düşük Duraklamalı GC (ZGC / G1)',
      en: 'Generational Hypothesis, Tri-Color Marking & Low-Pause GC (ZGC / G1)',
    },
    shortSummary: {
      tr: 'Terabaytlık belleklerde bile uygulamayı milisaniyenin altında duraklatarak çöp toplayan modern çalışma zamanı motorları.',
      en: 'How generational spaces, tri-color marking, and load barriers collect terabyte heaps with sub-millisecond pauses.',
    },
    tags: ['gc', 'zgc', 'g1gc', 'tri-color', 'generational', 'jvm', 'go'],
    intuition: {
      explanation: {
        tr: 'Bir web sunucusuna her saniye binlerce istek geldiğinde, her istek için geçici listeler, tarih nesneleri ve JSON parçaları oluşturulur; birkaç milisaniye sonra istek biter ve bu nesnelerin neredeyse tamamı bir anda çöpe dönüşür. Öte yandan veritabanı bağlantı havuzu veya uygulama ayarları gibi az sayıdaki nesne saatlerce bellekte kalır.\n\nEğer çöp toplayıcı her temizlikte bu dev belleğin tamamını baştan sona tarasaydı, ödeme veya oyun sunucun birkaç saniyede bir donup kalırdı. **Kuşaklı Hipotez (Weak Generational Hypothesis)** tam bu gözlemden doğar: nesnelerin büyük çoğunluğu doğduktan hemen sonra ölür. Bu yüzden bellek iki bölüme ayrılır; genç nesnelerin odası sık sık ve şimşek hızıyla temizlenirken, yaşlılar odasına yalnızca gerçekten gerekince girilir.\n\nAncak büyük bir sunucuda yaşlı nesneleri tararken bile uygulamayı tamamen durdurmamak gerekir. Çöp toplayıcı, tıpkı bir kütüphane görevlisinin okurlar kitapları taşırken rafları tasnif etmesi gibi, uygulama kodunla aynı anda çalışmak zorundadır. Bunun için nesneleri üç renkle işaretler: henüz görülmemiş beyazlar, incelenmeyi bekleyen griler ve canlılığı kesinleşmiş siyahlar.\n\n**ZGC** ve **Go GC** gibi modern motorlar bu eşzamanlı işaretlemeyi ve nesne taşımayı o kadar ustaca yapar ki, 100 GB bellek kullanan bir JVM veya Go servisi bile kullanıcıya hissettirmeden milisaniye altında akmaya devam eder.',
        en: 'Every second a busy web server handles requests, it allocates thousands of short-lived JSON buffers, iterators, and temporary strings that turn into garbage milliseconds later. Meanwhile, a small core of caches, connection pools, and configuration objects stay alive for hours.\n\nScanning the entire heap every time temporary objects pile up would freeze servers for seconds. The **Weak Generational Hypothesis** exploits this skew: most objects die young. By placing newborns in a compact nursery cleared frequently and promoting survivors to an old space scanned rarely, collectors avoid wasting work on long-lived data.\n\nStill, even scanning or compacting old objects cannot halt a latency-sensitive service. Like librarians cataloging shelves while readers keep borrowing books, modern collectors run concurrently alongside application threads using **Tri-Color Marking**: white for unvisited candidates, gray for queued work, and black for verified survivors.\n\nModern engines like **ZGC**, **Shenandoah**, and the **Go Garbage Collector** combine tri-color marking with hardware-friendly barriers so even multi-gigabyte heaps reclaim memory in sub-millisecond pauses.',
      },
      analogy: {
        title: { tr: 'Restoran Masası ve Mutfak Arşivi', en: 'Bussing Tables vs Archiving the Pantry' },
        story: {
          tr: 'Müşterilerin önündeki peçeteler (Genç Kuşak) dakikalar içinde çöpe gider; garson burayı sık ve hızlı toplar. Yıllanmış baharat kavanozları (Yaşlı Kuşak) ise yerinde durur; çalışanlar servisi durdurmadan yanından geçerken işaretleyip düzenler.',
          en: 'Used napkins on tables (Young Generation) are cleared every few minutes in seconds. Heavy pantry jars (Old Generation) stay put and get audited concurrently without shutting down the dining room.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Kuşaklı (Generational) GC**, belleği **Young Generation** (Eden + Survivor alanları) ve **Old/Tenured Generation** bölgelerine böler. Genç kuşak genellikle yeni nesnelerin yalnızca bir **Bump Pointer** artırılarak çok hızlı ayrıldığı ve yaşayan az sayıdaki nesnenin kopyalandığı **Copying Collector** ile toplanır; böylece temizlik maliyeti yaşayan nesne sayısıyla orantılı kalır (`O(live)`). Genç kuşak toplanırken yaşlı nesnelerden gençlere uzanan referansları bulmak için tüm yaşlı belleği taramamak adına **Write Barrier** (işaretçi yazımlarını yakalayan minik derleyici kodu) ile bir **Card Table / Remembered Set** güncellenir.\n\nEşzamanlı toplama **Tri-Color Marking** değişmezine dayanır: **Beyaz** (henüz ulaşılmamış), **Gri** (ulaşılmış ama çocukları taranmamış), **Siyah** (tüm çocukları taranmış). İşaretleme sırasında uygulama iş parçacıkları (**Mutator**) bir Siyah nesnenin içine yeni bir Beyaz referans yazıp orijinal Gri bağı koparırsa canlı bir nesne yanlışlıkla silinebilir. Bunu önlemek için **Go** hibrit **Write Barrier** kullanırken, **G1 GC** başlangıç anının görüntüsünü koruyan **SATB (Snapshot-At-The-Beginning)** bariyeriyle eski referansları gri kuyruğuna ekler.\n\nBellek parçalanmasını (**Fragmentation**) bitirmek için nesneleri sıkıştıran (**Compacting**) yeni nesil toplayıcılar **Stop-The-World (STW)** duraklamasını milisaniye altına çekmek için **Load Barrier** ve **Colored Pointers** kullanır. Örneğin **Generational ZGC** (Java 21+), 64-bit bellek adreslerinin kullanılmayan üst bitlerine renk meta verisi gömer. Uygulama bir referansı okuduğunda donanım dostu hızlı kontrol (**Load Barrier**) eğer nesnenin taşındığını görürse işaretçiyi anında yeni adrese günceller (**Self-Healing Pointer**) ve yeni yeri döner; böylece yüzlerce gigabaytlık sıkıştırma tamamen eşzamanlı yürür.\n\n**G1 GC** ise belleği eşit boyutlu bölgelere (**Regions**) ayırır ve önce içinde en çok çöp biriken bölgeleri (**Garbage-First**) toplayarak kullanıcıya verilen `MaxGCPauseMillis` hedefine uymaya çalışır. Üretim sistemlerinde yüksek **Allocation Rate** (saniyede üretilen gigabaytlarca geçici nesne) veya kaçırılan erken terfiler (**Premature Promotion**) kuşaklı hipotezi bozup GC CPU payını şişirebilir; bu yüzden düşük gecikmeli API’lerde ZGC/Shenandoah gibi eşzamanlı sıkıştırıcılar tercih edilir.',
        en: '**Generational Garbage Collection** partitions the heap into a **Young Generation** (Eden plus Survivor spaces) and an **Old Generation**. Young allocations happen via fast thread-local **Bump Pointers** (`O(1)`), and minor collections copy only live survivors (`O(live)`), making dead-object reclamation nearly free. To avoid scanning the entire Old Generation for pointers reaching into Young objects during minor collections, compilers emit lightweight **Write Barriers** that mark modified memory chunks in a **Card Table** or **Remembered Set**.\n\nConcurrent marking runs without halting threads by enforcing **Tri-Color Marking**: **White** (unvisited), **Gray** (discovered, children pending), and **Black** (fully scanned). If a running application thread (**Mutator**) stores a White pointer inside a Black object while deleting the last Gray path to it, live data could be lost. Collectors prevent this invariant violation either via **SATB (Snapshot-At-The-Beginning)** write barriers (used in **G1 GC**) or hybrid Dijkstra/Yuasa barriers (used in **Go**).\n\nTo eliminate heap fragmentation on multi-gigabyte heaps without long **Stop-The-World (STW)** freezes, ultra-low-latency collectors perform concurrent relocation. **Generational ZGC** (Java 21+) encodes GC metadata directly inside upper bits of 64-bit object references (**Colored Pointers**). Whenever an application thread loads an object reference, a tiny compiler-inserted **Load Barrier** verifies its color bits: if the object moved during concurrent compaction, the barrier resolves the forwarding table, patches the pointer in place (**Self-Healing**), and continues without pausing other threads.\n\nBy contrast, **G1 GC** splits the heap into uniform **Regions**, prioritizes regions holding the most garbage first, and targets predictable pause budgets (`MaxGCPauseMillis`) via incremental STW evacuation. In production, excessive **Allocation Rates** or oversized survivor spills cause **Premature Promotion** into the Old space; choosing G1 maximizes raw throughput, while ZGC or Go’s concurrent mark-sweep guarantees sub-millisecond `p99` tail latency.',
      },
      complexityOrMetrics: {
        tr: 'Generational ZGC duraklamaları bellek boyutundan bağımsız olarak `< 1 ms` bandında kalır; G1 GC genellikle `10–200 ms` hedefli yüksek aktarım (throughput) sağlar.',
        en: 'Generational ZGC keeps STW pauses `< 1 ms` regardless of heap size; G1 GC targets `10–200 ms` pauses with higher peak throughput.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Düşük `p99` kuyruk gecikmesi gereken finans, oyun ve gerçek zamanlı servislerde ZGC/Shenandoah; toplu veri işleme (Batch) ve yüksek ham aktarım gereken servislerde G1 veya Parallel GC kullan.',
          en: 'Choose ZGC or Shenandoah for strict `p99` tail-latency services (fintech, real-time APIs); pick G1 or Parallel GC when raw batch throughput outweighs sub-millisecond pauses.',
        },
        avoidWhen: {
          tr: 'Çok dar RAM bütçeli (ör. 128 MB) mikro konteynerlerde kuşaklı/eşzamanlı bariyer yükü yüksek bellek ve CPU ek maliyeti getirir; daha sade GC veya Rust/C++ seç.',
          en: 'Avoid heavy concurrent collectors in tiny RAM-constrained containers (e.g., < 128 MB) where GC metadata and headroom overheads hurt density.',
        },
      },
      tradeoffs: {
        tr: 'ZGC milisaniye altı gecikme için her referans okumasında küçük bir Load Barrier CPU payı (%3–10) ve biraz daha fazla bellek boşluğu (Headroom) ister; G1 daha az CPU harcar ama sıkıştırma sırasında kısa STW duraklamaları yapar.',
        en: 'ZGC trades ~3–10% CPU for load barriers and extra heap headroom to eliminate long pauses; G1 delivers higher raw throughput at the cost of occasional evacuation pauses.',
      },
      pitfall: {
        tr: 'Konteyner bellek sınırının sınırında (`-Xmx` neredeyse RAM limitine eşit) eşzamanlı GC çalıştırmak, toplayıcı yetişemeden **Allocation Stall** yaşanmasına ve saniyelik donmalara yol açar.',
        en: 'Running a concurrent collector with tight `-Xmx` headroom starves background marking and triggers sudden **Allocation Stalls** that freeze mutator threads.',
      },
    },
    examples: [
      {
        name: 'Netflix & Fintech JVMs (Generational ZGC)',
        category: 'Low-Latency Backend',
        usage: {
          tr: 'Yüksek trafikli akış ve ödeme servisleri büyük belleklerde bile `p99.9` gecikme sıçramalarını sıfırlamak için Generational ZGC’ye geçer.',
          en: 'High-throughput streaming and payment backends adopt Generational ZGC to flatten `p99.9` pause spikes on large heaps.',
        },
        alternatives: [
          {
            name: 'Go Concurrent Mark-Sweep GC',
            note: {
              tr: 'Sıkıştırma (relocation) yerine boyut sınıflı sayfalar ve kaçış analizi (Escape Analysis) kullanır; milisaniye altı duraklama sağlar.',
              en: 'Avoids object relocation via size-segregated spans and stack escape analysis, keeping pauses sub-millisecond without load barriers.',
            },
          },
        ],
      },
      {
        name: 'Apache Cassandra / Kafka Brokers (G1 GC)',
        category: 'Distributed Storage',
        usage: {
          tr: 'Büyük JVM yığınlarında öngörülebilir duraklama hedefleri ve dengeli CPU verimliliği için varsayılan olarak G1 veya ZGC ile ayarlanır.',
          en: 'Balances throughput and bounded pauses across large broker heaps using G1 GC or ZGC tuning.',
        },
      },
    ],
    prerequisites: ['garbage-collection', 'memory-management'],
    crossLinks: [
      {
        targetId: 'lifetimes-zero-cost-abstractions',
        relation: { tr: 'Rust ömürleri GC ve Write/Load Barrier ihtiyacını derleme anında ortadan kaldırır', en: 'Rust ownership and lifetimes eliminate GC pauses and runtime barriers entirely at compile time' },
      },
      {
        targetId: 'cache-locality',
        relation: { tr: 'Compacting GC nesneleri yan yana sıkıştırarak CPU önbellek yerelliğini iyileştirir', en: 'Compacting collectors pack live objects contiguously, improving CPU cache locality' },
      },
    ],
    keyTakeaways: [
      { tr: 'Kuşaklı Hipotez sayesinde ölen genç nesneler `O(live)` maliyetle hızla süpürülür.', en: 'The Generational Hypothesis keeps young collections proportional only to live survivors.' },
      { tr: 'Tri-Color Marking, Write/SATB bariyerleriyle uygulama çalışırken canlı nesnelerin silinmesini önler.', en: 'Tri-Color Marking plus Write/SATB barriers preserve live objects during concurrent GC.' },
      { tr: 'Generational ZGC, Colored Pointers ve Load Barrier ile terabaytlık belleklerde `< 1 ms` duraklama sağlar.', en: 'Generational ZGC achieves `< 1 ms` pauses via Colored Pointers and self-healing Load Barriers.' },
    ],
    codeSnippet: {
      language: 'bash',
      title: { tr: 'Java 21+ Generational ZGC & GC Günlük Ayarı', en: 'Enabling Generational ZGC on Java 21+' },
      code: `java -XX:+UseZGC -XX:+ZGenerational \\
  -Xms8g -Xmx8g \\
  -Xlog:gc*:file=/var/log/gc.log:time,uptime:filecount=5,filesize=50m \\
  -jar payment-service.jar`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'white', label: { tr: 'Beyaz Küme (Aday Çöp)', en: 'White Set (Unvisited)' } },
        { id: 'gray', label: { tr: 'Gri Küme (İş Kuyruğu)', en: 'Gray Set (Queued)' } },
        { id: 'black', label: { tr: 'Siyah Küme (Canlı)', en: 'Black Set (Live)' } },
        { id: 'relocate', label: { tr: 'Süpür / ZGC Taşı & İyileştir', en: 'Sweep / ZGC Relocate' } },
      ],
      edges: [
        { id: 'e1', from: 'white', to: 'gray', label: { tr: 'GC Root / Barrier', en: 'Root / Barrier' } },
        { id: 'e2', from: 'gray', to: 'black', label: { tr: 'Çocukları tara', en: 'Scan fields' } },
        { id: 'e3', from: 'white', to: 'relocate', label: { tr: 'Kalan beyazlar', en: 'Remaining white' } },
        { id: 'e4', from: 'black', to: 'relocate', label: { tr: 'Canlıları sıkıştır', en: 'Compact live' } },
      ],
      steps: [
        {
          label: { tr: 'Köklerden Başlatma', en: 'Root Discovery' },
          description: {
            tr: 'Yığın ve global değişken köklerinden erişilen doğrudan nesneler Beyazdan Griye boyanır.',
            en: 'Objects directly reachable from thread stacks and globals move from White to the Gray queue.',
          },
          activeNodeIds: ['white', 'gray'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: 'Eşzamanlı Tarama & Bariyer', en: 'Concurrent Scan & Barrier' },
          description: {
            tr: 'Gri nesnelerin tüm alt referansları taranınca Siyaha geçer; uygulama yeni referans yazarsa Write Barrier onu tekrar Gri yapar.',
            en: 'Scanning a Gray object’s fields marks it Black; write barriers intercept mutator changes so live White targets turn Gray.',
          },
          activeNodeIds: ['gray', 'black'],
          activeEdgeIds: ['e2'],
        },
        {
          label: { tr: 'Süpürme ve Self-Healing Taşıma', en: 'Sweep & Self-Healing Compaction' },
          description: {
            tr: 'Gri küme boşalınca Beyaz kalanlar toplanır; ZGC canlı Siyah nesneleri eşzamanlı taşır ve okuma bariyeriyle işaretçileri günceller.',
            en: 'Once Gray is empty, remaining White objects are reclaimed while ZGC compacts Black survivors concurrently via Load Barriers.',
          },
          activeNodeIds: ['black', 'relocate'],
          activeEdgeIds: ['e3', 'e4'],
        },
      ],
    },
  },
  {
    id: 'lifetimes-zero-cost-abstractions',
    parentId: 'rust-ownership',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'Açık Ömürler (Lifetimes), Monomorfizasyon & Sıfır Maliyetli Soyutlamalar',
      en: 'Explicit Lifetimes, Monomorphization & Zero-Cost Abstractions',
    },
    shortSummary: {
      tr: 'Çöp toplayıcı veya çalışma anı bedeli ödemeden yüksek seviyeli kod güvenliği ve C düzeyinde makine kodu üretme ilkesi.',
      en: 'How Rust lifetime bounds and generic monomorphization deliver high-level safety at native C execution speed.',
    },
    tags: ['rust', 'lifetimes', 'monomorphization', 'zero-cost', 'generics', 'borrow-checker'],
    intuition: {
      explanation: {
        tr: 'Yazılım dünyasında yıllarca süren acı bir ikilem vardı: ya C gibi donanıma çok yakın yazıp en yüksek hızı alacak ama tek bir unutulan bellek serbest bırakmasında veya ölü işaretçide sistemi çökertecektin; ya da Java, Python ve Go gibi güvenli dillere geçip yüksek seviyeli soyutlamaların hız ve bellek faturasını ödeyecektin.\n\n**Sıfır Maliyetli Soyutlamalar (Zero-Cost Abstractions)** bu iki dünyanın arasından bambaşka bir yol açar: bir özelliği kullanmıyorsan hiç bedel ödemezsin; kullandığında ise elinle en düşük seviyede yazacağın koddan daha yavaş çalışmaz. Yani yüksek seviyeli döngü zincirleri veya genel şablonlar, derleyici çalıştıktan sonra ham makine komutlarına erir.\n\nAncak güvenliği çalışma anında takip etmeden sağlamak için derleyicinin her verinin ömrünü önceden bilmesi gerekir. Bir fonksiyona ödünç verdiğin bir metin diliminin, asıl metin silindikten sonra asla kullanılmayacağını garanti etmek için derleyici ödünçlerin yaşam sürelerini birbirine bağlar.\n\n**Rust** dilindeki açık ömür etiketleri tam olarak bu sözleşmedir: çalışma zamanında hiçbir zaman damgası veya sayaç saklanmaz; her şey derleme anında kanıtlanır ve işlemci üzerinde tertemiz, ek yüklü kontrollerden arınmış makine kodu koşar.',
        en: 'For decades, programmers faced an unpleasant bargain: write low-level C for bare-metal speed and risk dangling pointers on one slip, or switch to managed languages for safety and pay runtime taxes in garbage collection, boxing, and indirection.\n\n**Zero-Cost Abstractions** break that compromise with two strict rules: what you don’t use, you don’t pay for; and what you do use, you couldn’t hand-code any faster. Expressive iterator pipelines, wrappers, and generic helpers exist purely for human clarity and vanish completely into lean assembly instructions during compilation.\n\nTo guard memory without a runtime garbage collector watching pointers, the compiler must track how long every borrowed reference stays valid. Whenever a function accepts two references and returns one, the compiler needs a clear contract proving the returned reference never outlives its source.\n\nExplicit **Lifetimes** express that contract right in the function signature. No timestamps or reference counters ever ship to production—verification happens strictly at compile time, powering everything from OS kernels and game engines to ultra-fast web proxies.',
      },
      analogy: {
        title: { tr: 'Kütüphane Ödünç Fişi ve Özel Kalıp Döküm', en: 'Library Due-Date Stamps & Custom Molds' },
        story: {
          tr: 'Ömür etiketi (`’a`), kitabın kendisi içine çip takmak yerine kapıdaki görevlinin fişte "bu ödünç, ana raftan daha uzun kalamaz" diye baştan tarih eşlemesi gibidir. Monomorfizasyon ise tek bir genel kek kalıbı yerine her boyut için ayrı çelik kalıp döküp mutfakta hiç ayar süresi harcamamaktır.',
          en: 'A lifetime (`’a`) works like matching loan due dates on paper at the library desk instead of tracking every book with GPS chips. Monomorphization casts a dedicated metal mold for each exact type beforehand so the runtime never pauses to inspect sizes.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Rust’ta **Explicit Lifetimes (`’a`)** bellek ayırmaz ve hiçbir nesnenin gerçek ömrünü uzatmaz; yalnızca iki referans arasındaki geçerlilik kapsama ilişkisini **Borrow Checker**’a kanıtlayan derleme anı kısıtlarıdır. Örneğin `fn longest<’a>(x: &’a str, y: &’a str) -> &’a str` imzası, dönen dilimin hem `x` hem `y`’nin kesişim ömrü boyunca geçerli olacağını bildirir. Günlük kodların çoğunda **Lifetime Elision** kuralları bu etiketleri otomatik çıkarır; ancak birden fazla girdi referansı veya referans saklayan `struct` tanımları açık `’a` gerektirir. Modern **NLL (Non-Lexical Lifetimes)** ise bir ödüncün ömrünü süslü parantez sonuna değil son kullanıldığı satıra kadar daraltarak gereksiz derleyici retlerini azaltır.\n\nGenel soyutlamaların sıfır maliyetli kalmasını sağlayan ana motor **Monomorphization (Statik Dağıtım / Static Dispatch)** mekanizmasıdır. `fn process<T: Read>(r: T)` şeklinde yazılan jenerik bir fonksiyon derlendiğinde, derleyici kod içinde kullanılan her somut tip (`File`, `TcpStream`, `&[u8]`) için makinenin anlayacağı ayrı bir özelleştirilmiş fonksiyon kopyası üretir. Bu sayede `r.read()` çağrısı bir **vtable** (sanal fonksiyon tablosu) üzerinden dolaylı zıplama yapmak zorunda kalmaz; derleyici doğrudan somut fonksiyonu **Inline** edebilir (çağrıyı kaldırıp gövdeyi doğrudan çağıranın içine gömebilir) ve SIMD/kayıtçı optimizasyonlarının önünü açar.\n\nBunun karşısında `dyn Trait` kullanılan **Dynamic Dispatch** ise çalışma anında tipin boyutunu gizleyen bir **Fat Pointer** (veri adresi + vtable adresi, 16 bayt) taşır. Dinamik dağıtım farklı tipleri tek bir `Vec<Box<dyn Plugin>>` dizisinde saklamaya izin verir ve derlenen ikili dosyayı şişirmez; ancak her metot çağrısında işaretçi takibi yaptığı için CPU dallanma öngörüsünü zorlaştırır ve **Inlining** fırsatını kapatır.\n\nSıfır maliyetli soyutlamanın ders kitabı örneği `iter().filter().map().sum()` zincirleridir: **LLVM** arka ucu tüm bu iterator adaptörlerini monomorfize edip satır içi gömdükten sonra ortaya çıkan makine kodu, elde yazılmış tek bir `for` döngüsüyle birebir aynı komut dizisine dönüşür. Yine de her yerde dev jenerik fonksiyonları monomorfize etmek **Code Bloat** (ikili dosya boyutunun şişip CPU **Instruction Cache** ıskalamalarını artırması) yaratabileceğinden, büyük kütüphaneler iç mantığı somut bir `inner` fonksiyona bölüp yalnızca ince jenerik sarmalayıcılar sunar (**Polymorphization** / Outline deseni).',
        en: 'In Rust, **Explicit Lifetimes (`’a`)** allocate zero memory and never extend how long a value lives; they strictly express containment bounds between references for the **Borrow Checker**. A signature like `fn longest<’a>(x: &’a str, y: &’a str) -> &’a str` proves the returned slice remains valid within the intersection of both inputs’ scopes. **Lifetime Elision** rules infer obvious cases automatically, while structs holding borrows or multi-input functions require explicit annotations. Modern **NLL (Non-Lexical Lifetimes)** tracks borrow spans down to the last point of use rather than closing braces, eliminating needless rejections.\n\nGeneric abstractions stay zero-cost via **Monomorphization** (**Static Dispatch**). Whenever you call `fn process<T: Read>(r: T)`, the compiler generates a specialized machine-code copy for each concrete type (`File`, `TcpStream`, `&[u8]`). Because every callee is known statically, the CPU never performs an indirect **vtable** (virtual method table) jump; **LLVM** freely **Inlines** the concrete body, eliminates abstraction wrappers, and unlocks vectorization.\n\nBy contrast, **Dynamic Dispatch** (`dyn Trait`) passes a 16-byte **Fat Pointer** combining a data address and a vtable pointer. While `dyn Trait` enables heterogeneous collections like `Vec<Box<dyn Plugin>>` and keeps binaries compact, indirect calls block cross-boundary inlining and pressure the CPU branch predictor.\n\nRust’s `iter().filter().map().sum()` pipelines illustrate the payoff: after monomorphization and inlining, LLVM collapses every iterator state machine into the exact assembly loop you would hand-write in C. Yet unchecked monomorphization across huge functions causes **Code Bloat**, inflating binary size and causing **Instruction Cache (L1i)** misses; seasoned Rust engineers put thin generic shims over non-generic core helpers to combine ergonomics with tight binaries.',
      },
      complexityOrMetrics: {
        tr: 'Statik dağıtım (`impl Trait`) çalışma anı ek maliyeti `0 bayt / 0 dolaylı atlama`; dinamik dağıtım (`dyn Trait`) `16 bayt` Fat Pointer + `1` vtable dolaylı yükleme/çağrı.',
        en: 'Static dispatch (`impl Trait`): `0` runtime overhead & full inlining; Dynamic dispatch (`dyn Trait`): `16-byte` Fat Pointer + `1` indirect vtable lookup per call.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Sıcak döngülerde, ayrıştırıcılarda, ses/görüntü işlemede ve düşük gecikmeli çekirdeklerde jenerikler + açık ömürlerle sıfır maliyetli statik dağıtım kullan.',
          en: 'Use generics, lifetimes, and static dispatch in hot loops, parsers, DSP/graphics kernels, and latency-critical paths where inlining matters.',
        },
        avoidWhen: {
          tr: 'Eklenti sistemlerinde, farklı tipleri tek listede tutarken veya çok büyük fonksiyonlarda derleme süresi ile ikili dosya boyutunu korumak için `dyn Trait` veya non-generic iç yardımcı kullan.',
          en: 'Prefer `dyn Trait` or non-generic inner helpers for plugin registries, heterogeneous collections, or massive functions where monomorphization bloats compile times and L1i cache.',
        },
      },
      tradeoffs: {
        tr: 'Monomorfizasyon en yüksek çalışma hızını verir ama derleme süresini ve ikili boyutunu büyütür; `dyn Trait` derlemeyi hızlandırır ve esneklik sağlar ama Inlining engelini getirir.',
        en: 'Monomorphization delivers peak runtime throughput at the cost of slower compiles and larger binaries; `dyn Trait` shrinks binaries and compiles faster while sacrificing inlining.',
      },
      pitfall: {
        tr: 'Kendine referans veren yapılarda (**Self-Referential Structs**) açık ömürlerle bir alanı başka alana bağlamaya çalışmak struct taşındığında işaretçiyi geçersiz kılar; bu durumlarda `Pin` veya indeks tabanlı yapı gerekir.',
        en: 'Trying to tie a struct field’s lifetime to another field inside the same struct creates an immovable self-referential type that breaks on moves; use arena indices or `Pin` instead.',
      },
    },
    examples: [
      {
        name: 'Serde (Zero-Copy Deserialization)',
        category: 'Serialization',
        usage: {
          tr: 'Gelen JSON tamponundan yeni `String` ayırmak yerine `Deserialize<’de>` ömür bağıyla doğrudan kaynak belleğe işaret eden `&’de str` dilimleri üretir.',
          en: 'Borrows `&’de str` slices directly from the input buffer via explicit lifetimes instead of allocating new strings.',
        },
        alternatives: [
          {
            name: 'C++ Templates & Concepts',
            note: {
              tr: 'Aynı monomorfizasyon ve sıfır maliyetli soyutlama mekanizmasını kullanır fakat ömür güvenliğini derleme anında zorunlu kılmaz.',
              en: 'Uses the same monomorphization mechanism for zero-cost speed without compile-time lifetime safety enforcement.',
            },
          },
        ],
      },
      {
        name: 'Cloudflare Pingora / Tokio Async State Machines',
        category: 'Systems Networking',
        usage: {
          tr: '`async/await` geleceklikleri (Futures) derleyici tarafından sıfır maliyetli tekil durum makinelerine monomorfize edilerek milyonlarca bağlantıyı GC’siz yönetir.',
          en: 'Compiles `async` futures into stack-allocated monomorphized state machines to proxy millions of requests with zero GC overhead.',
        },
      },
    ],
    prerequisites: ['rust-ownership', 'compilers'],
    crossLinks: [
      {
        targetId: 'generational-gc-zgc',
        relation: { tr: 'Compile-time ömür kanıtı vs çalışma zamanı GC takibi karşıt yaklaşımlarıdır', en: 'Compile-time lifetime proofs and runtime tracing GC represent opposite memory-safety models' },
      },
      {
        targetId: 'cache-locality',
        relation: { tr: 'Aşırı monomorfizasyon L1i komut önbelleği yerelliğini bozabilir (Code Bloat)', en: 'Excessive monomorphization can bloat binary code and hurt L1 instruction cache locality' },
      },
    ],
    keyTakeaways: [
      { tr: 'Ömürler (`’a`) bellekte yer tutmaz; sadece referansların birbirini aşmamasını derleme anında kanıtlar.', en: 'Lifetimes (`’a`) have zero runtime footprint; they strictly enforce reference validity at compile time.' },
      { tr: 'Monomorfizasyon jenerikleri somut tiplere açıp Inlining ve sıfır maliyetli döngüler sağlar.', en: 'Monomorphization expands generics per concrete type, unlocking full LLVM inlining.' },
      { tr: 'Heterojen listeler ve küçük ikili boyut için `dyn Trait` (vtable), ham hız için `impl Trait` seç.', en: 'Pick `impl Trait` for peak speed and `dyn Trait` for heterogeneous collections or lean binaries.' },
    ],
    codeSnippet: {
      language: 'rust',
      title: { tr: 'Zero-Copy Dilimleme & Statik vs Dinamik Dağıtım', en: 'Explicit Lifetime Borrow & Static vs Dynamic Dispatch' },
      code: `struct ConfigView<’a> {
    host: &’a str, // Zero-copy borrow tied to input buffer ’a
}

fn first_token<’a>(line: &’a str) -> &’a str {
    line.split(’:’).next().unwrap_or(line)
}

fn log_static<T: std::fmt::Display>(item: &T) { println!("{item}"); }
fn log_dynamic(item: &dyn std::fmt::Display) { println!("{item}"); }`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Statik Dağıtım (Monomorphization)', en: 'Static Dispatch (Monomorphization)' },
      rightTitle: { tr: 'Dinamik Dağıtım (`dyn Trait` / vtable)', en: 'Dynamic Dispatch (`dyn Trait` / vtable)' },
      rows: [
        {
          aspect: { tr: 'Çalışma Anı Maliyeti', en: 'Runtime Overhead' },
          left: { tr: 'Sıfır dolaylı atlama; tam Inlining', en: 'Zero indirection; full LLVM inlining' },
          right: { tr: '16-bayt Fat Pointer + vtable dolaylı çağrı', en: '16-byte Fat Pointer + indirect vtable jump' },
        },
        {
          aspect: { tr: 'İkili Dosya & Derleme', en: 'Binary Size & Compile' },
          left: { tr: 'Her somut tip için kod çoğaltır (Code Bloat riski)', en: 'Duplicates machine code per concrete type (Code Bloat risk)' },
          right: { tr: 'Tek fonksiyon gövdesi üretir, derleme hızlı ve kompakttır', en: 'Single compiled body; fast builds and compact binaries' },
        },
        {
          aspect: { tr: 'Esneklik', en: 'Collection Flexibility' },
          left: { tr: 'Aynı anda tek tip (`Vec<Dog>`) tutar', en: 'Holds homogeneous types (`Vec<Dog>`)' },
          right: { tr: 'Farklı tipleri tek listede (`Vec<Box<dyn Animal>>`) tutar', en: 'Stores mixed concrete types in one `Vec<Box<dyn T>>`' },
        },
      ],
    },
  },
  {
    id: 'git-packfiles-rebase',
    parentId: 'git-internals',
    pillarId: 'programming',
    depth: 4,
    title: {
      tr: 'Git Packfiles, Delta Sıkıştırma & Interactive Rebase İç Yapısı',
      en: 'Delta Compression, Packfiles & Interactive Rebase Internals',
    },
    shortSummary: {
      tr: 'Git’in her sürümde tüm dosyaları saklarken diski neden patlatmadığı ve `rebase` komutunun commit grafını nasıl yeniden yazdığı.',
      en: 'How Git’s delta-compressed packfiles shrink full-snapshot history and how interactive rebase replays commit DAGs.',
    },
    tags: ['git', 'packfile', 'delta-compression', 'rebase', 'internals', 'dag'],
    intuition: {
      explanation: {
        tr: 'Git’in her `commit` işleminde yalnızca değişen satırları değil, projenin o anki tüm dosyalarının tam kopyasını sakladığını öğrendiğinde aklına hemen şu soru gelir: "Yüz bin commit’lik dev bir projede her seferinde bütün dosyalar kopyalanırsa disk günler içinde dolmaz mı?"\n\nGit bu sorunu akıllıca iki aşamada çözer. Günlük çalışırken yeni dosyaları gevşek nesneler halinde hızlıca kaydeder; fakat depo büyüdüğünde veya sunucuya kod gönderdiğinde tüm o benzer dosya sürümlerini tek bir sıkıştırılmış paketin içine toplar. Bu paketin içinde yalnızca en güncel dosya tam halde tutulurken, önceki sürümler "en son halin şu satırını çıkar, bunu ekle" diyen minicik fark tarifleri olarak saklanır.\n\nÖte yandan **Interactive Rebase** komutu, projenin geçmişini tıpkı bir sinema filminin kurgu masasına yatırır. Dağınık deneme kayıtlarını tek bir temiz commit’te birleştirebilir, sırasını değiştirebilir veya başka bir güncel dalın ucuna taşıyabilirsin.\n\nElbette bu yeniden yazma işlemi eski kayıtları silip düzenlemek yerine, aynı değişiklikleri yeni bir temelin üzerine adım adım tekrar uygulayarak yepyeni kimlik numaralarına sahip temiz bir geçmiş zinciri örer—bu ayrımı bilmek hem güvenli takım çalışmasının hem de kaybolan kodu kurtarmanın anahtarıdır.',
        en: 'When developers learn that every Git commit points to a full snapshot of the repository rather than incremental diffs, an obvious alarm goes off: "If a 100,000-commit repo snapshots every file every time, wouldn’t the hard drive fill up in a week?"\n\nGit avoids that bloat with a two-stage storage strategy. During fast local commits, it writes standalone loose objects; then, during garbage collection or network pushes, it packs related versions together into a **Packfile**. Inside a packfile, Git keeps the newest snapshot intact and stores older revisions as tiny delta instructions ("start from snapshot X, keep bytes 0–400, insert these 12 bytes")—achieving dramatic compression while keeping `HEAD` checkouts blazingly fast.\n\nMeanwhile, **Interactive Rebase** acts like a film editor’s cutting room for your commit history. You can squash messy work-in-progress commits together, reorder fixes, or transplant an entire feature branch onto updated `main`.\n\nCrucially, rebase never mutates existing history in place; it replays each commit’s diff onto a new parent, minting fresh SHA hashes while leaving old commits temporarily recoverable in Git’s safety journal.',
      },
      analogy: {
        title: { tr: 'Tam Fotoğraf Albümü vs Fark Tarifli Film Makarası', en: 'Full Photo Snapshots vs Compact Film Reel' },
        story: {
          tr: 'Gündüz çektiğin her kareyi ayrı baskı (Loose Object) olarak masaya koyarsın. Akşam hepsini arşiv kutusuna (Packfile) kaldırırken sadece son karenin tam baskısını tutup önceki karelere "son kareden sadece bulutun yerini kaydır" notu eklersin.',
          en: 'During the day you drop single loose prints on your desk. At night, archiving them into a Packfile keeps the crisp final frame whole and encodes earlier frames as tiny "shift the cloud left 3 pixels" delta recipes.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '`.git/objects` içinde yeni oluşturulan her `blob`, `tree` ve `commit` başlangıçta zlib ile sıkıştırılmış tekil bir **Loose Object** dosyasıdır. `git gc` veya `git repack` çalıştığında (veya ağ üzerinden `git push/fetch` yapılırken), Git tüm nesneleri tür, dosya adı uzantısı ve boyut sırasına göre dizerek **Sliding Window** üzerinde **Delta Compression** uygular. İlginç bir mühendislik tercihi olarak Git genellikle **en yeni `blob`u tam (Base Object)**, daha eski sürümleri ise ona göre ters fark (**Reverse Delta**) olarak `.pack` dosyasında saklar; böylece en sık erişilen güncel `HEAD` dosyaları tek adımda okunurken eski geçmişe gittikçe **Delta Chain** (en fazla varsayılan `depth = 50`) çözülür.\n\nHer `.pack` dosyasının yanında ikili arama (**Binary Search**) ile O(log N) hızında nesne konumu bulan bir `.idx` (**Pack Index**) dosyası bulunur; büyük monorepolarda ise erişilebilirlik sorgularını (`git log`, `fetch`) milisaniyelere indirmek için **Reachability Bitmaps** (`.bitmap`) ve commit grafı önbelleği (`commit-graph`) eklenir. Ağ üzerinde `git clone` veya `fetch` çalışırken istemci ve sunucu **Want/Have Negotiation** aşamasında ortak ata commit’leri belirler ve sunucu yalnızca eksik nesnelerden oluşan ince bir **Thin Pack** akışı üretip gönderir.\n\n**Interactive Rebase (`git rebase -i`)** arka planda `.git/rebase-merge/` dizininde bir `git-rebase-todo` planı oluşturur ve her satırı sırayla yürütür. `pick` komutu ilgili commit’in üst atasıyla farkını (**Three-Way Merge / Cherry-Pick** motoruyla) yeni taban üzerine uygular; `squash` ve `fixup` ardışık ağaçları tek yeni commit’te birleştirir; `edit` ise duraklatıp kullanıcının dosyaları ve `HEAD`’i düzenlemesine izin verir.\n\nCommit kimliği yalnızca dosya içeriğini değil üst **Parent Hash** ve zaman damgasını da kapsadığı için, rebase ile yeniden yazılan her commit farklı bir SHA-1/SHA-256 özeti alır. Eski commit’ler hemen silinmez; yerel **Reflog** (`.git/logs/HEAD`) onları varsayılan olarak 90 gün boyunca erişilebilir tutar (`git reset --hard ORIG_HEAD` veya `HEAD@{n}`). Ancak paylaşılan dallarda rebase yaptıktan sonra `git push --force` yerine takım arkadaşının arada gönderdiği commit’leri ezmemek için mutlaka **`--force-with-lease`** kullanılmalıdır.',
        en: 'Every newly created `blob`, `tree`, and `commit` inside `.git/objects` starts as an individual zlib-compressed **Loose Object**. When `git gc`, `git repack`, or a network transfer runs, Git sorts objects by type, path suffix, and size across a sliding window to apply **Delta Compression**. Deliberately, Git stores the **newest version as the full base object** and older versions as **Reverse Deltas** inside a `.pack` file—keeping `HEAD` checkouts instant while walking short **Delta Chains** (capped by default at `depth = 50`) only when inspecting ancient history.\n\nEach `.pack` pairs with an `.idx` (**Pack Index**) sorted by object hash for `O(log N)` byte-offset lookup. On massive monorepos, Git adds **Reachability Bitmaps** (`.bitmap`) and serialized `commit-graph` files so ancestry walks during `git log` or `git fetch` complete in milliseconds instead of traversing millions of commits. Over the wire, `git fetch` runs a **Want/Have Negotiation** to pinpoint common ancestors, then streams a compact **Thin Pack** containing only missing deltas.\n\nUnder the hood, **Interactive Rebase (`git rebase -i`)** writes a step-by-step plan inside `.git/rebase-merge/git-rebase-todo`. For each `pick`, Git runs its three-way merge engine to replay the commit’s diff against its original parent onto the new upstream tip; `squash` and `fixup` fold consecutive snapshots into one new tree; `edit` pauses execution midway for amendments.\n\nBecause a commit’s cryptographic hash covers its parent pointer and committer timestamp, every rebased commit receives a brand-new hash while leaving the original commits intact—recoverable for up to 90 days via the local **Reflog** (`ORIG_HEAD` or `HEAD@{n}`). On shared branches, rewriting history requires force-pushing, where **`--force-with-lease`** verifies the remote branch still matches your last fetched tip so you never silently clobber a teammate’s new commits.',
      },
      complexityOrMetrics: {
        tr: 'Pack Index `.idx` araması `O(log N)` (fanout tablosuyla ilk byte O(1) atlama); varsayılan maksimum delta zinciri `50` katman.',
        en: 'Pack Index `.idx` lookup is `O(log N)` (with an O(1) first-byte fanout table); default max delta chain depth is `50`.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Kişisel özellik dallarını (Feature Branch) `main`’e birleştirmeden önce dağınık WIP commit’lerini temizlemek ve `git bisect` dostu atomik geçmiş kurmak için `rebase -i` kullan.',
          en: 'Use interactive rebase on unshared feature branches to squash noisy WIP commits into clean, `git bisect`-friendly history before merging.',
        },
        avoidWhen: {
          tr: 'Başka geliştiricilerin üzerine yeni iş inşa ettiği ortak `main` veya paylaşılan dalları rebase etmekten kaçın; herkesin geçmişi ayrışır ve çakışma doğar.',
          en: 'Avoid rebasing shared branches (`main` or team-shared integration branches) where other developers have already based commits.',
        },
      },
      tradeoffs: {
        tr: 'Rebase doğrusal ve okunması kolay bir geçmiş sunar ama her yeniden yazılan commit’te çakışma çözümü gerektirebilir ve eski SHA bağlamını değiştirir; Merge ise orijinal dallanma gerçeğini korur ama grafı karmaşıklaştırır.',
        en: 'Rebase yields clean linear history and effortless `git bisect`, yet replays conflicts per commit and mints new hashes; Merge preserves exact branch topology at the cost of noisier graphs.',
      },
      pitfall: {
        tr: 'Rebase sonrası kontrolsüz `git push --force` atmak başka bir geliştiricinin aynı dala az önce gönderdiği commit’leri kalıcı olarak ezebilir; her zaman `--force-with-lease` kullan.',
        en: 'Running raw `git push --force` after a rebase can silently overwrite commits pushed seconds earlier by a teammate; always use `--force-with-lease`.',
      },
    },
    examples: [
      {
        name: 'GitHub / GitLab Server-Side `repack` & Bitmaps',
        category: 'Code Hosting Infrastructure',
        usage: {
          tr: 'Milyonlarca `clone` ve `fetch` isteğini hızlı yanıtlamak için arka planda periyodik `git repack -a -d --write-bitmap-index` çalıştırır.',
          en: 'Runs scheduled repacking and reachability bitmaps so millions of clones and fetches compute minimal packs in milliseconds.',
        },
        alternatives: [
          {
            name: 'Git LFS / Partial Clone (`--filter=blob:none`)',
            note: {
              tr: 'Çok büyük ikili dosyalar veya devasa monorepolarda eski blob nesnelerini hiç indirmeden yalnızca ihtiyaç anında çeker.',
              en: 'Defers downloading historical blobs in massive monorepos until specific files are checked out.',
            },
          },
        ],
      },
      {
        name: 'Linux Kernel & Chromium Clean-History Workflows',
        category: 'Large-Scale Engineering',
        usage: {
          tr: 'Geliştiriciler `git rebase -i` ile yamaları tekil, derlenebilir ve `git bisect` edilebilir atomik commit dizilerine dönüştürür.',
          en: 'Maintainers require interactive rebasing so every commit compiles cleanly and supports automated `git bisect` regression hunts.',
        },
      },
    ],
    prerequisites: ['git-internals', 'git-vcs'],
    crossLinks: [
      {
        targetId: 'topological-scc-tarjan',
        relation: { tr: 'Git commit geçmişi bir DAG’dır; merge ve log taraması topolojik ata sırasını kullanır', en: 'Git history forms a commit DAG whose traversal relies on topological parent ordering' },
      },
      {
        targetId: 'code-review-pr',
        relation: { tr: 'Temizlenmiş atomik commit’ler kod incelemesini ve `git bisect` hata avını hızlandırır', en: 'Squashing noisy WIP commits via interactive rebase makes PR reviews and bisecting effortless' },
      },
    ],
    keyTakeaways: [
      { tr: 'Packfile en güncel `blob`u tam tutar, eski sürümleri ters delta zincirleriyle sıkıştırır.', en: 'Packfiles keep recent snapshots whole and compress older versions via reverse delta chains.' },
      { tr: 'Rebase mevcut commit’leri düzenlemez; yeni tabana yeni SHA’lı kopyalar örer, eskiler Reflog’da kalır.', en: 'Rebase never mutates commits in place—it writes fresh SHA commits while Reflog retains old tips.' },
      { tr: 'Rebase edilen dalı gönderirken daima `--force-with-lease` kullan.', en: 'Always push rebased branches with `--force-with-lease` to protect teammates’ work.' },
    ],
    codeSnippet: {
      language: 'bash',
      title: { tr: 'Packfile İnceleme & Güvenli Rebase Akışı', en: 'Inspecting Packfiles & Safe Force-With-Lease Rebase' },
      code: `git count-objects -vH                       # Show loose vs packed disk usage
git verify-pack -v .git/objects/pack/*.idx | head -n 5

git rebase -i origin/main                   # Pick/squash/fixup local commits
git push --force-with-lease origin feat/api # Fails safely if remote moved`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Loose Objects (`.git/objects/ab/cd...`)', en: 'Loose Objects (`.git/objects/ab/cd...`)' },
      rightTitle: { tr: 'Packfile (`.pack` + `.idx` + `.bitmap`)', en: 'Packfile (`.pack` + `.idx` + `.bitmap`)' },
      rows: [
        {
          aspect: { tr: 'Depolama Biçimi', en: 'Storage Layout' },
          left: { tr: 'Her `blob/tree/commit` ayrı zlib dosyası', en: 'Separate zlib file per `blob`/`tree`/`commit`' },
          right: { tr: 'Tek ikili pakette birleşik nesneler + ters deltalar', en: 'Consolidated binary pack with reverse delta chains' },
        },
        {
          aspect: { tr: 'Disk & Ağ Verimi', en: 'Disk & Network Cost' },
          left: { tr: 'Benzer sürümler için tekrarlı tam boyut; yavaş çoklu dosya okuma', en: 'Repeated full snapshots; slower multi-file disk I/O' },
          right: { tr: '10–50× daha küçük disk alanı; `fetch` için tek akış', en: '10–50× smaller footprint; streamed directly over `fetch`' },
        },
        {
          aspect: { tr: 'Oluşma Zamanı', en: 'When Created' },
          left: { tr: 'Anlık `git add` / `git commit` sırasında hızlı yazım', en: 'Written immediately on local `git add` / `git commit`' },
          right: { tr: '`git gc`, `git repack` ve ağ aktarımı sırasında', en: 'During `git gc`, `git repack`, or `push`/`fetch` transfers' },
        },
      ],
    },
  },
  {
    id: 'bidirectional-a-star-contraction',
    parentId: 'a-star-heuristics',
    pillarId: 'theory',
    depth: 5,
    title: {
      tr: 'Çift Yönlü A* & Contraction Hierarchies (Kıta Ölçeğinde Harita Rotalama)',
      en: 'Bidirectional A* & Contraction Hierarchies (Maps Routing at Continent Scale)',
    },
    shortSummary: {
      tr: 'On milyonlarca kavşaktan oluşan kıta haritalarında en kısa araba rotasını saniyeler yerine milisaniyede bulan hiyerarşik yol arama.',
      en: 'How bidirectional search and precomputed highway shortcuts route across continent-sized road graphs in under a millisecond.',
    },
    tags: ['contraction-hierarchies', 'bidirectional-astar', 'routing', 'osrm', 'maps', 'graphs'],
    intuition: {
      explanation: {
        tr: 'İstanbul’dan Berlin’e araba rotası çizerken standart Dijkstra veya tek yönlü A* çalıştırdığını hayal et. Yol bulucu yalnızca otoyollara bakmakla kalmaz; Ankara’nın, Sofya’nın ve Belgrad’ın içindeki on milyonlarca çıkmaz sokağı ve mahalle arası dönüşünü de tek tek incelemek zorunda kalır. Bu kadar büyük bir haritada tek bir sorgu bile saniyeler sürer.\n\nİlk hızlanma fikri basittir: aramayı hem başlangıç noktasından ileri doğru hem de varış noktasından geriye doğru aynı anda başlatıp iki halkanın ortada buluşmasını beklemek. İki küçük dairenin toplam alanı, tek bir dev dairenin alanının yalnızca ufak bir kesridir.\n\nAncak gerçek harita motorlarını asıl şimşek hızına çıkaran sır **Contraction Hierarchies (Kısaltma Hiyerarşileri)** fikridir. İnsanlar da rota planlarken böyle düşünür: evinin önündeki sokaktan ana caddeye, oradan çevre yoluna, oradan da otobana çıkarsın; varış şehrine yaklaşınca tekrar otoyoldan caddeye ve sokağa inersin.\n\nBu yöntemi haritaya önceden işlersen motor asla iki şehir arasındaki küçük köy yollarına dalmaz. **OSRM**, **Valhalla** ve küresel navigasyon motorları kıta büyüklüğündeki ağlarda tek bir milisaniyenin altında en kısa yolu bu hiyerarşik kestirmelerle hesaplar.',
        en: 'Imagine asking a naive pathfinder for driving directions from Madrid to Berlin. Single-source Dijkstra or standard A* expands like a giant floodlight across tens of millions of residential cul-de-sacs, alleys, and rural crossroads across half a continent—taking seconds per single route.\n\nThe first leap is **Bidirectional Search**: launch one frontier forward from the origin and a second backward from the destination until they kiss in the middle. Two small half-radius circles visit a tiny fraction of the intersections covered by one full-span circle.\n\nYet real map engines go much further with **Contraction Hierarchies (CH)**. Human drivers naturally climb a hierarchy: pull out of a quiet street onto an arterial avenue, merge onto an interstate highway, stay high up across states, and only drop back down to local streets near the destination.\n\nBy precomputing highway shortcuts across less-important intersections ahead of time, a bidirectional search only ever climbs *upward* in importance from both ends. Engines like **OSRM** and **GraphHopper** route across all of Europe or North America in under a millisecond using this exact trick.',
      },
      analogy: {
        title: { tr: 'Yalnızca Yükselen Asansörlü Otoyol Ağı', en: 'An Escalator Network That Only Climbs Up' },
        story: {
          tr: 'İki arkadaş farklı mahallelerden buluşmak isterse ikisi de sadece "yukarı" (sokak → bulvar → otoyol) çıkan yürüyen merdivenlere biner. Yukarı çıktıkça seçenekler azalır ve kimse başka şehrin ara sokaklarına inmeden merkez otoyolda buluşurlar.',
          en: 'Two travelers starting in distant suburbs only step onto escalators going *up* (alley → boulevard → expressway). Since neither ever drops back into someone else’s side streets, they meet effortlessly on the expressway.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Bidirectional A*** aramayı başlangıçtan (`f_f`) ve hedeften ters kenarlar üzerinden (`f_b`) eşzamanlı yürütür; ancak iki sınırın ilk kez bir düğümde kesişmesi her zaman kesin en kısa yolu vermez. İki yönlü A*’da tutarlı bir **Potential Function** (ör. `p_f(v) = (h_f(v) - h_b(v)) / 2`) kullanılmazsa ya da durdurma koşulu `top_f + top_b ≥ best_path_so_far + p_const` biçiminde dikkatli seçilmezse, bir yönde iyi görünen ama diğer yönden pahalı bir yol kaçırılabilir.\n\n**Contraction Hierarchies (CH)** ise ön işleme (**Preprocessing**) aşamasında bu sorunu tamamen geometriden bağımsız ve milyon kat hızlı bir hiyerarşiye dönüştürür. Haritadaki tüm düğümlere trafik kapasitesi ve yerel bağlantı ölçütüne (**Edge Difference** — düğümü kaldırınca eklenecek kestirme sayısı eksi silinen kenar sayısı) göre bir önem sırası (`rank(v)`) verilir. Düğümler en önemsizden en önemliye doğru tek tek **Contract (Sıkıştırma)** işlemine alınır: `v` kaldırılırken, `u → v → w` yolunun yerine zaten başka bir kısa yol (**Witness Search** ile kontrol edilir) yoksa doğrudan `u → w` **Shortcut Edge (Kestirme Kenar)** eklenir ve maliyeti `cost(u,v) + cost(v,w)` olarak atanır.\n\nSorgu zamanında CH yalnızca **Yukarı Doğru Çift Yönlü Dijkstra** çalıştırır: ileri arama sadece `rank(to) > rank(from)` kenarlarını, geri arama ise ters graf üzerinde yalnızca `rank(to) > rank(from)` kenarlarını izler. Ön işleme sayesinde her gerçek en kısa yol mutlaka bir tepe düğüm (`apex`) üzerinden "önce hep yukarı, sonra hep aşağı" biçiminde temsil edildiğinden, iki arama birkaç yüz düğüm ziyaret ettikten sonra tepe noktada kesin en kısa mesafeyle buluşur; ardından kestirme kenarlar özyinelemeli olarak açılarak gerçek sokak listesi çıkarılır.\n\nCanlı trafik sıkışıklığı gibi kenar ağırlıkları sık değiştiğinde CH’ın düğüm sıralaması ve kestirmeleri geçersizleşebilir; bunu çözmek için **Customizable Contraction Hierarchies (CCH)** veya **MLD (Multi-Level Dijkstra)** mimarisi kullanılır. Bu mimaride graf bölümlemesi (**Graph Partitioning**) yalnızca harita geometrisi değiştiğinde haftada bir yapılırken, canlı trafik metrikleri yalnızca birkaç saniyede kestirmelere yeniden yansıtılır—**OSRM** ve **Valhalla** üretimde bu iki modu sunar.',
        en: '**Bidirectional A*** runs one search forward from origin and another backward along reversed edges from destination, yet stopping on the very first meeting vertex is unsafe unless heuristics are balanced via a consistent **Potential Function** (such as `p_f(v) = (h_f(v) - h_b(v)) / 2`) and strict stopping criterion (`top_f + top_b ≥ best_seen`). Even then, A* still visits tens of thousands of suburban nodes across continental distances.\n\n**Contraction Hierarchies (CH)** shift the heavy lifting into an offline **Preprocessing** phase. Every intersection receives a scalar importance `rank(v)` guided by **Edge Difference** (shortcuts added minus edges removed). Nodes are contracted sequentially from least to most important: removing `v` inspects every pair `(u, w)` passing through `v`, runs a tiny local **Witness Search** to verify whether another valid path `u → ... → w` is already as fast, and inserts a direct **Shortcut Edge** `u → w` with weight `cost(u,v) + cost(v,w)` only when necessary.\n\nAt query time, CH needs zero spatial heuristics—just **Upward Bidirectional Dijkstra**. Forward search relaxes only edges where `rank(next) > rank(curr)`, and backward search climbs upward along reversed edges. By construction, every true shortest path decomposes into an ascending leg and a descending leg meeting at one highest-rank **Apex Vertex**, shrinking a 20-million-node European query down to roughly 300–500 visited nodes (< 0.5 ms). Expanding shortcuts recursively unpacks the exact turn-by-turn street geometry.\n\nBecause live traffic jams alter edge weights constantly, **Customizable Contraction Hierarchies (CCH)** and **Multi-Level Dijkstra (MLD)** decouple topology from weights: slow road-hierarchy partitioning runs weekly, while fast metric customization re-computes shortcut costs for live traffic in seconds—powering production engines like **OSRM** and **Valhalla**.',
      },
      complexityOrMetrics: {
        tr: 'Avrupa/Kuzey Amerika yol ağında (~25M düğüm) CH sorgusu tipik olarak `0.2–0.8 ms` sürer ve yalnızca `~300–600` düğüm ziyaret eder.',
        en: 'On continent-scale graphs (~25M vertices), CH queries typically finish in `0.2–0.8 ms`, relaxing only `~300–600` nodes.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Statik veya yarı-dinamik büyük yol/ulaşım ağlarında (`1M+` düğüm), mesafe matrisi (Distance Matrix) hesaplamalarında ve yüksek QPS’li harita API’lerinde CH veya CCH kullan.',
          en: 'Use CH or CCH for million-node road networks, high-QPS routing APIs, and huge distance-matrix computations.',
        },
        avoidWhen: {
          tr: 'Her sorguda farklı dinamik kısıtlar (ör. anlık araç yüksekliği/tehlikeli madde yasakları veya sık değişen ızgara haritaları) varsa ön işlenmiş CH yerine Bidirectional A* veya MLD seç.',
          en: 'Avoid rigid static CH when every query carries unique per-vehicle constraints or constantly mutating grids; prefer MLD or Bidirectional A*.',
        },
      },
      tradeoffs: {
        tr: 'CH sorgu hızını 1.000×–10.000× artırır fakat dakikalar/saatler süren ön işleme ve RAM’de ekstra kestirme kenar belleği ister; dinamik trafik için CCH ile özelleştirme katmanı eklemek gerekir.',
        en: 'CH buys 1,000×–10,000× faster queries at the expense of minutes-long offline preprocessing, extra shortcut RAM, and reduced flexibility for per-query weights.',
      },
      pitfall: {
        tr: 'Çift yönlü A* veya CH’da iki arama ilk ortak düğüme değdiği anda aramayı durdurmak, daha düşük toplam maliyetli alternatif tepe noktasını kaçırıp yanlış (suboptimal) rota döndürür.',
        en: 'Terminating Bidirectional A* or CH on the very first common vertex touched misses cheaper paths crossing elsewhere; always enforce the full priority-queue bound.',
      },
    },
    examples: [
      {
        name: 'OSRM (Open Source Routing Machine)',
        category: 'Geospatial Routing',
        usage: {
          tr: 'OpenStreetMap yol verisi üzerinde CH ve MLD algoritmalarını çalıştırarak küresel ölçekte milisaniye altı rota ve mesafe matrisi üretir.',
          en: 'Runs CH and MLD over OpenStreetMap data to answer continent-scale driving routes and distance matrices in sub-milliseconds.',
        },
        alternatives: [
          {
            name: 'Valhalla / GraphHopper',
            note: {
              tr: 'Valhalla dinamik maliyet ve çok modlu rota esnekliğini korumak için karo tabanlı (Tile-based) hiyerarşi ve çift yönlü A* kullanır.',
              en: 'Valhalla uses tiled hierarchies and bidirectional A* to support rich per-request vehicle costing without full CH rebuilds.',
            },
          },
        ],
      },
      {
        name: 'Ride-Hailing Dispatch Matrices (Uber / Bolt)',
        category: 'Logistics & Mobility',
        usage: {
          tr: 'Onlarca sürücü ve yolcu arasındaki tüm ETA eşleştirmelerini CH ön hesaplı kestirmelerle milisaniyede çözer.',
          en: 'Computes real-time many-to-many driver-rider ETA matrices in milliseconds via CH/CCH buckets.',
        },
      },
    ],
    prerequisites: ['a-star-heuristics', 'shortest-path'],
    crossLinks: [
      {
        targetId: 'trees-heaps',
        relation: { tr: 'İki yönlü aramanın iki öncelik kuyruğu aynı anda Min-Heap üzerinden yönetilir', en: 'Forward and backward frontiers each pop lowest keys from dedicated Min-Heaps' },
      },
      {
        targetId: 'capacity-estimation',
        relation: { tr: 'Yüksek QPS harita servisi tasarımında CH önişleme RAM ve CPU bütçesini belirler', en: 'CH shortcut graphs dictate RAM footprints and query QPS budgets in routing capacity planning' },
      },
    ],
    keyTakeaways: [
      { tr: 'Çift yönlü aramada ilk kesişen düğümde değil, `top_f + top_b ≥ best_path` sağlandığında durulur.', en: 'Stop bidirectional search only when `top_f + top_b ≥ best_path`, never on first touch.' },
      { tr: 'Contraction Hierarchies düğümleri önem sırasıyla kaldırıp kestirmeler (Shortcuts) ekler.', en: 'Contraction Hierarchies contract low-rank nodes offline and add witness-checked shortcuts.' },
      { tr: 'Sorgu anında yalnızca yukarı tırmanan iki Dijkstra birkaç yüz düğümde en kısa yolu bulur.', en: 'Upward-only bidirectional Dijkstra visits ~300–600 nodes across entire continents.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'CH Yukarı Yönlü Kesişim Kontrolü', en: 'CH Upward Bidirectional Relaxation Rule' },
      code: `// Forward search only climbs upward in precomputed node rank
for (const edge of forwardUpwardEdges(u)) {
  if (rank[edge.to] <= rank[u]) continue; // strictly upward invariant
  const nextDist = distF[u] + edge.weight;
  if (nextDist < distF[edge.to]) {
    distF[edge.to] = nextDist;
    if (distB[edge.to] < Infinity) {
      best = Math.min(best, nextDist + distB[edge.to]);
    }
    pqF.push(edge.to, nextDist);
  }
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'start', label: { tr: 'Başlangıç (Mahalle)', en: 'Origin (Local Street)' } },
        { id: 'upF', label: { tr: 'İleri Yukarı (rank ↑)', en: 'Forward Upward (rank ↑)' } },
        { id: 'apex', label: { tr: 'Tepe Kavşak (Apex)', en: 'Apex Highway Node' } },
        { id: 'upB', label: { tr: 'Geri Yukarı (rank ↑)', en: 'Backward Upward (rank ↑)' } },
        { id: 'goal', label: { tr: 'Hedef (Mahalle)', en: 'Goal (Local Street)' } },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'upF', label: { tr: 'Yukarı çık', en: 'Climb' } },
        { id: 'e2', from: 'upF', to: 'apex', label: { tr: 'Kestirme', en: 'Shortcut' } },
        { id: 'e3', from: 'goal', to: 'upB', label: { tr: 'Ters çık', en: 'Climb rev' } },
        { id: 'e4', from: 'upB', to: 'apex', label: { tr: 'Kestirme', en: 'Shortcut' } },
      ],
      steps: [
        {
          label: { tr: 'İleri Tırmanış', en: 'Forward Upward Climb' },
          description: {
            tr: 'Başlangıçtan ileri arama yalnızca `rank` değeri yükselen kenarları ve kestirmeleri izleyerek otoyol katmanına çıkar.',
            en: 'The forward frontier only relaxes strictly higher-rank edges and shortcuts from the origin.',
          },
          activeNodeIds: ['start', 'upF'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: 'Geri Tırmanış', en: 'Backward Upward Climb' },
          description: {
            tr: 'Hedef noktasından ters kenarlar üzerinde ikinci arama da yalnızca `rank` değeri yükselen düğümlere tırmanır.',
            en: 'Simultaneously, the backward frontier climbs upward along reversed edges from the destination.',
          },
          activeNodeIds: ['goal', 'upB'],
          activeEdgeIds: ['e3'],
        },
        {
          label: { tr: 'Tepe Düğümde Buluşma & Kestirme Açılımı', en: 'Apex Meeting & Shortcut Unpacking' },
          description: {
            tr: 'İki sınır yüksek sıralı tepe düğümde en düşük toplam maliyeti sabitler; ardından kestirmeler açılarak tam rota döner.',
            en: 'Both searches meet at the highest-rank apex node, locking optimal cost before unpacking shortcuts into real streets.',
          },
          activeNodeIds: ['upF', 'apex', 'upB'],
          activeEdgeIds: ['e2', 'e4'],
        },
      ],
    },
  },
  {
    id: 'inline-caches-deoptimization',
    parentId: 'v8-hidden-classes',
    pillarId: 'programming',
    depth: 5,
    title: {
      tr: 'Monomorfik Inline Cache & JIT Deoptimization (Bailout) Mekanizması',
      en: 'Monomorphic Inline Caches & JIT Deoptimization Bailouts',
    },
    shortSummary: {
      tr: 'JavaScript gibi dinamik dillerin nesne alanlarını tek makine komutuyla nasıl okuduğu ve sürpriz tipte nasıl güvenli yorumlayıcıya döndüğü.',
      en: 'How dynamic JIT runtimes read object fields in one instruction via Inline Caches—and bail out safely when types surprise them.',
    },
    tags: ['v8', 'inline-cache', 'jit', 'deoptimization', 'turbofan', 'hidden-class'],
    intuition: {
      explanation: {
        tr: 'JavaScript veya Python gibi dinamik dillerde bir nesnenin üzerinde `user.age` yazdığında, program çalışana kadar `user` nesnesinin içinde `age` diye bir alan olup olmadığı, varsa belleğin neresinde durduğu belli değildir. Eğer motor her satırda sözlük araması gibi alan adını metin olarak aramaya kalksaydı, basit bir döngü bile C veya Rust’a göre onlarca kat yavaş kalırdı.\n\n**Inline Cache (IC)** mekanizması çok akıllı bir gözleme dayanır: kodun bir noktasından geçen nesnelerin neredeyse tamamı hep aynı kalıptan gelir! İlk geçişte motor alanın yerini bulur ve o satırın yanına "bu kalıptaki nesnelerde `age` tam olarak 16 bayt ileridedir" diye hızlı bir not yapıştırır. Sonraki milyonlarca geçişte motor hiçbir arama yapmadan doğrudan o adresten okur.\n\nPeki işin ucunda daha da hızlı çalışmak varken neden her şey baştan en yüksek hızda derlenmez? Çünkü bazen aynı fonksiyona on bin kez `{ x, y }` nesnesi geldikten sonra on bin birinci çağrıda bambaşka bir `{ x, y, z }` nesnesi veya sayı yerine metin gelir.\n\nİşte o an JIT derleyicisi **Deoptimization (Bailout)** acil çıkışını kullanır: yüksek hızlı varsayım geçersiz olduğu için makine kodunu anında durdurur, işlemci durumunu temiz biçimde temel yorumlayıcıya geri aktarır ve programı tek bir hata bile vermeden güvenli yoldan yürütmeye devam eder.',
        en: 'In dynamic languages like JavaScript, evaluating `user.age` looks deceptively simple—yet without fixed class layouts, the runtime cannot tell in advance whether `age` even exists or where it sits in memory. Scanning a string dictionary on every property read would make loops dozens of times slower than C or Rust.\n\nAn **Inline Cache (IC)** bets on a powerful everyday pattern: most lines of code see the exact same object shape over and over. On the first visit, the engine finds `age`, remembers the object’s hidden shape, and pins a tiny note right next to the call site: "for this shape, jump straight to byte offset +16." Every subsequent visit reads the field in a single CPU load.\n\nStill, speculative optimization carries risk. After compiling a scorching-fast machine function assuming inputs are always `{ x, y }` numbers, call number 10,001 might pass `{ x, y, z }` or a string instead.\n\nAt that moment, the runtime triggers a **Deoptimization Bailout**: it safely aborts the specialized machine code, reconstructs exact interpreter frames on the fly, and continues execution without crashing—teaching engines like **V8**, **SpiderMonkey**, and **PyPy** how to be both dynamic and fast.',
      },
      analogy: {
        title: { tr: 'Hızlı Otoyol Şeridinden Güvenlik Şeridine Çekilmek', en: 'Express Lane Speculation With an Emergency Exit' },
        story: {
          tr: 'Gişe memuru (Inline Cache) ilk gün plakayı kontrol edip hızlı geçiş kartı verir; artık her sabah kapı anında açılır (Monomorfik). Bir gün aynı şeride traktör gelirse bariyer kaza yapmaz; sistem aracı hemen normal gişe sırasına (Deopt -> Yorumlayıcı) aktarır.',
          en: 'An automated toll lane caches your commuter tag on day one so the gate stays instant (Monomorphic). If an oversized truck suddenly enters that express lane, an emergency bypass cleanly routes it back to the standard booth (Deoptimization) with zero crash.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'V8 motorunda her `obj.prop` okuma noktası **Feedback Vector** içinde kendi **Inline Cache (IC)** durum makinesini tutar. Başlangıçta **Uninitialized** olan nokta, ilk **Hidden Class (Map)** görüldüğünde **Monomorphic** duruma geçer (`if obj.map === M1 → load [obj + offset]`) ve yalnızca tek bir işaretçi karşılaştırması ile bellek okuması yapar. Aynı noktaya 2 ile 4 arası farklı şekil gelirse IC **Polymorphic** olur ve küçük bir doğrusal şekil listesini tarar; 5 veya daha fazla farklı şekil görüldüğünde ise **Megamorphic** duruma düşüp genel bir **Global Stub Cache** hash tablosu aramasına iner—bu noktada sıcak döngülerdeki performans dramatik biçimde düşer.\n\nSıcak fonksiyonlar **Ignition** bayt kodu yorumlayıcısından **Sparkplug/Maglev** ve ardından en üst optimize edici **TurboFan** JIT derleyicisine yükseltilirken, derleyici bu Feedback Vector verilerini okur ve **Speculative Optimization** uygular. Örneğin bir `add(a, b)` fonksiyonunda o ana kadar hep küçük tam sayılar (**Smi — Small Integer**) görülmüşse TurboFan tip kontrolü (**Type Guard**) koyup ardından doğrudan tek makine `ADD` komutu üretir ve aradaki jenerik `ToNumber`/string birleştirme yollarını derlenen koda hiç koymaz.\n\nAncak bir gün `add(1, "2")` çağrısı gelip tip koruması başarısız olduğunda (**Guard Failure**), JIT o optimize makine kodunda ilerleyemez ve **Deoptimization (Deopt)** tetikler. Motor, TurboFan kodundaki özel **FrameState** meta verilerini okuyarak optimize edilmiş CPU kayıtçılarındaki ve yığındaki değerleri tekrar Ignition’ın beklediği yığın çerçevelerine (**Stack Frame Reconstruction**) dönüştürür ve yürütmeyi yorumlayıcının tam doğru bayt kodu adresinden devam ettirir.\n\nEğer aynı fonksiyon art arda şekil veya tip değiştirip sürekli JIT derleme → Deopt → tekrar derleme döngüsüne girerse (**Deopt Loop**), V8 o noktayı kara listeye alarak optimizasyonu tamamen kapatabilir. Pratikte yüksek performanslı JS/TS kütüphaneleri (ör. **Fastify**, **Babel** AST gezginleri) aynı alana farklı şekillerde nesne göndermemek için tüm alanları kurucuda sabit sırayla başlatır ve sıcak yardımcı fonksiyonlara polimorfik karma tipler yerine tekil tip yolları sunar.',
        en: 'Inside **V8**, every property access `obj.prop` owns an **Inline Cache (IC)** state machine stored in a **Feedback Vector**. Starting **Uninitialized**, seeing one **Hidden Class (Map)** moves the site to **Monomorphic** (`if obj.map === M1 → load [obj + offset]`), requiring just one pointer check plus one memory load. Seeing 2 to 4 distinct shapes turns the site **Polymorphic** (a tiny linear check list), whereas 5+ shapes degrade it to **Megamorphic**, falling back to a slower global hash table lookup.\n\nAs hot functions graduate from the **Ignition** bytecode interpreter through **Sparkplug** and **Maglev** up to the **TurboFan** optimizing JIT compiler, TurboFan consumes Feedback Vector history to perform **Speculative Optimization**. If `add(a, b)` has only ever seen **Smi** (Small Integers), TurboFan inserts a fast **Type Guard**, emits a single native CPU `ADD` instruction, and omits string-concatenation or floating-point branches entirely.\n\nWhen a surprise `add(1, "2")` call fails that guard, TurboFan cannot continue and triggers a **Deoptimization (Deopt) Bailout**. Consulting embedded **FrameState** metadata generated at compile time, V8 unwinds register-allocated values and **Inlined** helper calls, reconstructs standard **Ignition** interpreter stack frames cleanly, and resumes exact bytecode execution without losing state.\n\nRepeated guard failures create a destructive **Deopt Loop** (compile → bailout → recompile), burning CPU until V8 gives up optimizing the function. High-throughput Node.js libraries like **Fastify** prevent megamorphic ICs and deopt thrashing by always initializing fields in identical constructor order, avoiding `delete obj.prop`, and keeping hot helper functions monomorphic.',
      },
      complexityOrMetrics: {
        tr: 'Monomorfik IC: `1` Map karşılaştırması + `1` sabit ofset okuma (`~1–2 ns`); Megamorfik IC: global hash stub araması (`~10–30×` daha yavaş); Deopt: mikro-saniyeler + geçici yorumlayıcı dönüşü.',
        en: 'Monomorphic IC: `1` Map check + `1` fixed offset load (`~1–2 ns`); Megamorphic IC: global stub hash lookup (`~10–30×` slower); Deopt: microsecond frame reconstruction.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Oyun döngüleri, parser’lar, WebSocket/JSON serileştiriciler ve saniyede milyonlarca çağrılan hot-path JS/TS fonksiyonlarında nesne şekillerini ve girdi tiplerini monomorfik tut.',
          en: 'Keep shapes and parameter types monomorphic in hot JS/TS loops, parsers, serializers, and WebSocket/HTTP request pipelines.',
        },
        avoidWhen: {
          tr: 'Uygulama açılışında yalnızca birkaç kez çalışan konfigürasyon veya UI kurulum kodlarında mikro-monomorfizm uğruna kod okunabilirliğini bozma.',
          en: 'Avoid contorting readable UI setup or one-off startup configuration code purely to chase monomorphic micro-optimizations.',
        },
      },
      tradeoffs: {
        tr: 'Monomorfik tasarım C++’a yakın hız kazandırır ama farklı veri biçimleri için ayrı küçük yardımcı fonksiyonlar yazmayı gerektirir; dinamik polimorfik nesneler kod tekrarını azaltır fakat JIT optimizasyonunu zayıflatır.',
        en: 'Monomorphic data paths unlock near-native JIT code at the cost of splitting heterogeneous handlers; mixing shapes keeps code compact while sacrificing TurboFan specialization.',
      },
      pitfall: {
        tr: 'Aynı fonksiyonu hem `{ id: 1, name: "a" }` hem `{ name: "a", id: 1 }` veya opsiyonel alanları eksik nesnelerle çağırmak, V8’de birden fazla Hidden Class üretip sıcak döngüyü sessizce **Megamorphic** hıza düşürür.',
        en: 'Passing objects with reordered keys (`{ a, b }` vs `{ b, a }`) or dynamically `delete`d properties silently trips hot call sites from Monomorphic into Megamorphic mode.',
      },
    },
    examples: [
      {
        name: 'Fastify (`fast-json-stringify`) & V8 TurboFan',
        category: 'High-Throughput Node.js',
        usage: {
          tr: 'Şemadan monomorfik serileştirme fonksiyonları üreterek V8 Inline Cache’lerini %100 monomorfik tutar ve `JSON.stringify`’dan katbekat hızlı yanıt verir.',
          en: 'Generates shape-specific serializer functions per schema so V8 call sites stay strictly monomorphic.',
        },
        alternatives: [
          {
            name: 'WebAssembly (Wasm) / Rust N-API',
            note: {
              tr: 'Spekülatif JIT ve Deopt belirsizliği hiç istenmeyen kripto/video işleme görevlerinde statik tipli Wasm veya yerel eklenti tercih edilir.',
              en: 'Eliminates speculative JIT guards and deoptimization risk entirely for predictable compute kernels.',
            },
          },
        ],
      },
      {
        name: 'LuaJIT / PyPy Tracing JITs',
        category: 'Language Runtimes',
        usage: {
          tr: 'Sıcak döngü izleri (Trace) üzerinde tip korumalı makine kodu üretip guard bozulduğunda yan çıkış (**Side Exit**) ile yorumlayıcıya döner.',
          en: 'Emit guarded linear machine traces over hot loops and trigger fast side-exits back to the interpreter on type mismatches.',
        },
      },
    ],
    prerequisites: ['v8-hidden-classes', 'ast-bytecode-jit'],
    crossLinks: [
      {
        targetId: 'branch-prediction',
        relation: { tr: 'Monomorfik tek tip dalı CPU dallanma öngörücüsünü %99+ doğru tahmin eder', en: 'Monomorphic shape guards align cleanly with CPU branch prediction' },
      },
      {
        targetId: 'lifetimes-zero-cost-abstractions',
        relation: { tr: 'Rust monomorfizasyonu derleme anında çözüldüğü için Deopt riski sıfırdır', en: 'Static monomorphization resolves types ahead of time with zero deoptimization risk' },
      },
    ],
    keyTakeaways: [
      { tr: 'Inline Cache `1` şekil gördüğünde Monomorfik, `2–4` Polimorfik, `5+` Megamorfik olur.', en: 'Inline Caches transition from Monomorphic (`1` shape) → Polymorphic (`2–4`) → Megamorphic (`5+`).' },
      { tr: 'TurboFan iyimser tip varsayımı bozulduğunda **FrameState** ile yorumlayıcıya **Deopt** yapar.', en: 'When speculative JIT guards fail, **Deoptimization** rebuilds interpreter frames safely via **FrameState**.' },
      { tr: 'Sıcak yollarda nesne anahtar sırasını sabit tut ve `delete` yerine `undefined` ataması kullan.', en: 'Keep property initialization order consistent and assign `undefined` rather than using `delete`.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Monomorfik vs Megamorfik Çağrı Noktası', en: 'Monomorphic vs Megamorphic Property Access' },
      code: `// Hot function keeps a single Hidden Class -> Monomorphic IC
class Point {
  constructor(public x: number, public y: number) {}
}
function magnitudeSq(p: Point): number {
  return p.x * p.x + p.y * p.y; // 1 Map guard + 2 direct offset loads
}

// Pitfall: passing {x,y}, {y,x}, {x,y,z}, {x,y,w}, {x,y,k} -> Megamorphic!`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'uninit', label: { tr: 'Uninitialized', en: 'Uninitialized' } },
        { id: 'mono', label: { tr: 'Monomorphic (1 Şekil)', en: 'Monomorphic (1 Shape)' } },
        { id: 'poly', label: { tr: 'Polymorphic (2–4 Şekil)', en: 'Polymorphic (2–4 Shapes)' } },
        { id: 'mega', label: { tr: 'Megamorphic (5+ / Hash)', en: 'Megamorphic (5+ / Hash)' } },
        { id: 'deopt', label: { tr: 'Deopt -> Ignition', en: 'Deopt -> Ignition' } },
      ],
      edges: [
        { id: 'e1', from: 'uninit', to: 'mono', label: { tr: 'İlk Map', en: '1st Map' } },
        { id: 'e2', from: 'mono', to: 'poly', label: { tr: 'Yeni şekil', en: 'New shape' } },
        { id: 'e3', from: 'poly', to: 'mega', label: { tr: '5+ şekil', en: '5+ shapes' } },
        { id: 'e4', from: 'mono', to: 'deopt', label: { tr: 'Guard hatası', en: 'Guard fail' } },
      ],
      steps: [
        {
          label: { tr: 'Monomorfik Hızlı Yol', en: 'Monomorphic Fast Path' },
          description: {
            tr: 'İlk şekil görülünce IC bellek ofsetini önbellekler; TurboFan tek tip korumasıyla doğrudan makine kodu üretir.',
            en: 'Seeing one object shape caches its exact byte offset, letting TurboFan emit specialized machine loads.',
          },
          activeNodeIds: ['uninit', 'mono'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: 'Şekil Çeşitlenmesi & Bozulma', en: 'Shape Drift to Megamorphic' },
          description: {
            tr: 'Farklı anahtar sıralı nesneler geldikçe IC Polimorfik listeye, 5. şekilden sonra yavaş Megamorfik hash aramasına düşer.',
            en: 'Inconsistent shapes degrade the site to Polymorphic checks and eventually a slow Megamorphic global hash stub.',
          },
          activeNodeIds: ['poly', 'mega'],
          activeEdgeIds: ['e2', 'e3'],
        },
        {
          label: { tr: 'Güvenli Bailout (Deoptimization)', en: 'Safe Deoptimization Bailout' },
          description: {
            tr: 'Optimize edilmiş koda aykırı bir tip gelirse Guard tetiklenir; V8 yığın çerçevesini kurup Ignition yorumlayıcısına döner.',
            en: 'A mismatched runtime type fails the TurboFan guard, triggering FrameState reconstruction back to Ignition.',
          },
          activeNodeIds: ['mono', 'deopt'],
          activeEdgeIds: ['e4'],
        },
      ],
    },
  },
  {
    id: 'saga-compensation-temporal',
    parentId: 'event-driven-saga',
    pillarId: 'programming',
    depth: 5,
    title: {
      tr: 'Dayanıklı Yürütme & Deterministik Tekrar Oynatma (Temporal / Workflow Motorları)',
      en: 'Durable Execution & Deterministic Replay (Temporal / Workflow Engines)',
    },
    shortSummary: {
      tr: 'Günlerce süren iş akışlarının sunucu çökse bile tam kaldığı satırdan hatasız ve çift işlem yapmadan devam etmesi.',
      en: 'How event-sourced replay lets multi-day workflows survive process crashes and resume from the exact line without duplicate side effects.',
    },
    tags: ['temporal', 'durable-execution', 'saga', 'replay', 'workflow', 'idempotency'],
    intuition: {
      explanation: {
        tr: 'Bir kullanıcının 30 günlük deneme üyeliği bittiğinde ona ödeme çekimi yapan, 3 gün sonra hatırlatma e-postası gönderen ve ödeme hâlâ başarısızsa hesabını donduran bir kod yazmak istediğini düşün. Standart bir sunucu kodunda `sleep(3 gün)` yazarsan, o sunucu güncellenip yeniden başlatıldığı saniye hafızadaki tüm süreç buhar olur.\n\nBu yüzden geleneksel sistemlerde mühendisler kodu veritabanı durum tablolarına, zamanlayıcı **Cron** işlerine ve mesaj kuyruklarına parça parça bölmek zorunda kalırdı. Bir hata olduğunda "kart çekildi ama fatura maili atıldı mı?" sorusunu takip etmek başlı başına bir kabusa dönüşürdü.\n\n**Dayanıklı Yürütme (Durable Execution)** ise sihirli bir fikir sunar: kodunu yine baştan sona sıradan bir fonksiyon gibi yazarsın, fakat attığın her dış adım kalıcı bir günlüğe kaydedilir. Sunucu çöktüğünde yeni bir sunucu fonksiyonu baştan çalıştırır; ancak günlüğe bakarak "ödeme zaten yapılmış, gerçek bankaya gitme, kayıtlı sonucu döndür!" diyerek saniyeler içinde tam kaldığın satıra ışınlanır.\n\nÖdeme başarılı olduktan sonra sonraki aşama iptal olursa, aynı günlük sırasıyla ters geri alma adımlarını da güvenle çalıştırır—**Temporal** ve **Restate** gibi iş akışı motorları mikroservis çorbasını okunaklı ve ölümsüz kodlara dönüştürür.',
        en: 'Imagine coding a 30-day subscription trial flow: charge the card on day 30, wait 3 days if declined, send a reminder email, and freeze the account if still unpaid. Writing `sleep(3 days)` inside normal server memory breaks instantly the moment a deployment restarts or a machine crashes.\n\nHistorically, engineers split long-lived flows across database status columns, cron pollers, and scattered message queues. Tracking half-finished failures—like "we charged the card, but did the invoice email fire?"—rapidly grew into a brittle state-machine maze.\n\n**Durable Execution** flips the model: you write one straight-line function, while the runtime logs every completed external call and timer into a durable event journal. If a worker crashes mid-sleep, a fresh worker replays the code from line one, skips re-executing recorded steps by returning their saved results, and lands right back on the unfinished line.\n\nWhen a downstream failure demands rollback, the same journal orchestrates exact compensating actions safely. Platforms like **Temporal** and **Restate** turn fragile distributed workflows into crash-proof code.',
      },
      analogy: {
        title: { tr: 'Kayıtlı Checkpoint’li Hızlı İleri Sarma', en: 'Fast-Forward Replay With Saved Checkpoints' },
        story: {
          tr: 'Bir RPG oyununda 4. bölüme gelip elektriğin kesildiğini düşün. Makine açıldığında oyun 1. bölümden başlar ama kayıt dosyasındaki geçmişi okuyup ilk 3 bölümü şimşek hızıyla atlar; patronları tekrar kestirmeden seni tam 4. bölümün kapısına bırakır.',
          en: 'When power cuts out in chapter 4 of a game, restarting reads your save file and fast-forwards chapters 1–3 instantly—never re-fighting old bosses—dropping you straight back at chapter 4’s door.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: '**Temporal** ve benzeri **Durable Execution** motorları, iş mantığını iki kesin katmana ayırır: yan etkisiz ve **Deterministik** olmak zorunda olan **Workflow** orkestrasyon kodu ile dış dünyayla (API, DB, ödeme ağ geçidi) konuşan **Activity** iş birimleri. Bir Workflow çalışırken her `await executeActivity(...)` veya `await sleep(...)` çağrısı, doğrudan dış işi tekrar çağırmak yerine bir **Command** (ör. `ScheduleActivityTask`) üretir ve **Temporal Server** bunu kalıcı **Event History** (olay günlüğü) içine yazar.\n\nBir Worker süreci çöktüğünde veya bir zamanlayıcı 3 gün sonra tetiklendiğinde, başka herhangi bir Worker son **Event History** akışını çeker ve Workflow fonksiyonunu bellek içinde baştan yeniden yürütür (**Deterministic Replay**). Tekrar oynatma sırasında `executeActivity` satırına gelindiğinde motor geçmişteki `ActivityTaskCompleted` olayını görür; dış API’yi ikinci kez çağırmadan günlüğe yazılmış sonucu anında döndürür ve ancak geçmişin sonuna ulaştığında gerçek yeni bir komut üretir. Bu modelin bozulmaması için Workflow kodunun içinde doğrudan `Math.random()`, `Date.now()`, ağ çağrısı veya sıralamasız harita döngüsü kullanmak kesinlikle yasaktır; motorun sağladığı deterministik `workflow.now()` ve `workflow.uuid4()` kullanılmalıdır—aksi halde tekrar oynatmada farklı dallara sapılırsa **Non-Determinism Error** fırlatılır.\n\nBir **Saga** senaryosunda ileri adımlar (`reserveInventory`, `chargePayment`, `createShipment`) çalışırken son adımda kalıcı bir iş hatası oluşursa, Workflow kodu tıpkı yerel `try/catch` blokları gibi bir **Compensation Stack (Ters Geri Alma Yığını)** çalıştırır: her başarılı adımın ardından yığına `() => refundPayment()` gibi bir telafi fonksiyonu itilir ve hata yakalandığında yığın **LIFO** (son eklenen ilk geri alınır) sırayla boşaltılır. Telafi adımlarının kendisi de birer Activity olduğu için sunucu geri alma ortasında çökse bile yarım kalmaz, yeniden denenir.\n\nDış dünyanın (örneğin Stripe API’nin) ağ kopması sonucu aynı Activity’nin iki kez çalışmasından etkilenmemesi için ise her Activity’ye deterministik bir **Idempotency Key** (`workflowId + runId + activityId`) geçirilir ve uzun süre askıda kalabilecek süreçlerde sürüm yükseltmeleri (**Workflow Versioning / `patched()`**) ile eski açık çalışan işlerin deterministik geçmişi korunarak güvenli canlı dağıtım yapılır.',
        en: 'Engines like **Temporal** and **Restate** strictly split code into two layers: pure, **Deterministic** **Workflow** orchestration logic and side-effectful **Activities** that talk to databases, payment gateways, or external APIs. Whenever a Workflow awaits `executeActivity(...)` or `sleep(...)`, the SDK emits a **Command** recorded durably inside the server’s append-only **Event History**.\n\nIf a worker process crashes mid-flight—or wakes up days later when a durable timer fires—any healthy worker fetches the **Event History** and executes **Deterministic Replay** from the top of the Workflow function. Each time execution hits a previously completed `executeActivity` line, the runtime intercepts the call, matches the recorded `ActivityTaskCompleted` event, and injects the saved payload immediately without touching the external API again until execution reaches the frontier of new work.\n\nBecause replay relies on following the exact same code path, Workflow code must remain strictly deterministic: raw `Date.now()`, `Math.random()`, direct network I/O, or non-deterministic map iteration trigger a **Non-Determinism Error** if the replayed command sequence diverges from history. Runtimes provide deterministic `workflow.now()` and seeded RNG substitutes instead.\n\nFor distributed **Saga Compensation**, Workflows avoid brittle broker choreography by registering compensating Activities onto an explicit **LIFO Compensation Stack** inside standard `try/catch` blocks (`compensations.push(() => refundPayment())`). If shipment fails, the Workflow unwinds the stack in reverse order—and because each compensation is itself a durable Activity with exponential retries, even crashes during rollback never leak half-refunded state. Passing deterministic **Idempotency Keys** (`workflowId + activityId`) guarantees at-least-once Activity retries stay safe, while explicit versioning (`patched()`) prevents new deployments from breaking in-flight replays.',
      },
      complexityOrMetrics: {
        tr: 'Tekrar oynatma maliyeti olay günlüğü uzunluğuyla orantılıdır (`O(events)`); uzun süren iş akışları geçmişi 10.000 olay altında tutmak için periyodik **Continue-As-New** ile geçmişi sıfırlar.',
        en: 'Replay scales as `O(events)`; long-running workflows invoke **Continue-As-New** periodically to cap Event History below ~10,000 events.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Çok adımlı ödeme/sipariş Saga’ları, insan onaylı uzun iş akışları, bulut altyapı sağlama (Provisioning) ve günlerce uyuyan abonelik döngüleri için kullan.',
          en: 'Use for multi-step payment/order Sagas, human-in-the-loop approvals, cloud provisioning pipelines, and multi-day subscription timers.',
        },
        avoidWhen: {
          tr: 'Milisaniye altı gecikmeli tekil CRUD isteklerinde veya saniyede milyonlarca basit bağımsız olay işleyen akışlarda (burada doğrudan Kafka/NATS veya tek DB işlemi daha ucuzdur) kullanma.',
          en: 'Avoid for sub-millisecond CRUD endpoints or millions-per-second stateless stream transformations where event-history persistence adds unnecessary overhead.',
        },
      },
      tradeoffs: {
        tr: 'Dayanıklı yürütme geliştirme hızını ve güvenilirliği katlar ama determinizm kurallarına uymayı, Activity sonuçlarının serileştirilebilir olmasını ve açık sürüm yönetimi (`patched()`) disiplini ister.',
        en: 'Durable execution eliminates manual state tables and cron polling, trading away unconstrained non-deterministic code and demanding explicit workflow versioning for live deployments.',
      },
      pitfall: {
        tr: 'Açık çalışan haftalık iş akışları varken Workflow kodu içine doğrudan yeni bir `Activity` veya `if` dalı eklemek eski çalışan işlerin tekrar oynatmasını **Non-Determinism** ile kilitler; mutlaka sürüm kapısı (`patched`) kullan.',
        en: 'Editing live Workflow branching logic without a `patched()` version gate breaks **Deterministic Replay** for all currently sleeping workflows.',
      },
    },
    examples: [
      {
        name: 'Temporal (Stripe, Netflix, Snap, Datadog)',
        category: 'Durable Execution Platform',
        usage: {
          tr: 'Ödeme mutabakatı, sunucu kümesi oluşturma ve CI/CD dağıtım hatlarını çökme dayanıklı deterministik kodla yönetir.',
          en: 'Orchestrates financial ledgers, cluster provisioning, and multi-day deployments with crash-proof deterministic replay.',
        },
        alternatives: [
          {
            name: 'Restate / Inngest / AWS Step Functions',
            note: {
              tr: 'Step Functions görsel JSON/YAML durum makinesi sunar; Restate ve Inngest ise Temporal’a benzer kod içi dayanıklı yürütme modelleridir.',
              en: 'AWS Step Functions models states declaratively in JSON; Restate and Inngest bring code-first durable execution to serverless runtimes.',
            },
          },
        ],
      },
      {
        name: 'Uber Cadence (Temporal Atası)',
        category: 'Mobility & Trip Lifecycle',
        usage: {
          tr: 'Yolculuk yaşam döngüsü ve sürücü teşvik kampanyalarını milyonlarca eşzamanlı iş akışı üzerinde güvenle işletir.',
          en: 'Drives high-scale trip lifecycles, driver incentives, and asynchronous fulfillment workflows reliably.',
        },
      },
    ],
    prerequisites: ['event-driven-saga', 'wal-recovery'],
    crossLinks: [
      {
        targetId: 'cdc-debezium-streaming',
        relation: { tr: 'Olay günlüğü (Event History) ve Outbox kalıpları olay tabanlı tutarlılığı paylaşır', en: 'Both Event History replay and CDC Outbox eliminate dual-write state corruption' },
      },
      {
        targetId: 'rate-limiting-circuit',
        relation: { tr: 'Activity tekrar denemeleri (Retries) üstel geri çekilme ve devre kesicilerle korunur', en: 'Durable Activity retries rely on exponential backoff and circuit breakers during outages' },
      },
    ],
    keyTakeaways: [
      { tr: 'Deterministic Replay, tamamlanmış Activity sonuçlarını olay günlüğünden enjekte ederek yan etkileri tekrarlamaz.', en: 'Deterministic Replay injects logged Activity outputs from Event History so side effects never duplicate.' },
      { tr: 'Workflow kodu asla doğrudan `Date.now()`, `Math.random()` veya ham ağ çağrısı yapmamalıdır.', en: 'Workflow code must stay strictly deterministic—no raw `Date.now()`, `Math.random()`, or direct network I/O.' },
      { tr: 'Saga telafisi LIFO yığını üzerinde dayanıklı Activity’lerle geri alma çökse bile tamamlanır.', en: 'LIFO compensation stacks ensure Saga rollbacks survive crashes and finish cleanly.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Temporal Tarzı Deterministik Saga Telafi Akışı', en: 'Deterministic Workflow With LIFO Saga Compensation' },
      code: `async function orderSagaWorkflow(orderId: string) {
  const compensations: Array<() => Promise<void>> = [];
  try {
    await reserveStock(orderId);
    compensations.push(() => releaseStock(orderId));

    await chargeCard(orderId);
    compensations.push(() => refundCard(orderId));

    await dispatchCourier(orderId);
  } catch (err) {
    while (compensations.length > 0) {
      await compensations.pop()!(); // Durable LIFO rollback even across crashes
    }
    throw err;
  }
}`,
    },
    visual: {
      type: 'flow',
      nodes: [
        { id: 'history', label: { tr: 'Event History (WAL)', en: 'Event History (WAL)' } },
        { id: 'replay', label: { tr: 'Deterministik Replay', en: 'Deterministic Replay' } },
        { id: 'act', label: { tr: 'Yeni Activity Çalıştır', en: 'Run New Activity' } },
        { id: 'comp', label: { tr: 'LIFO Saga Telafisi', en: 'LIFO Saga Compensation' } },
      ],
      edges: [
        { id: 'e1', from: 'history', to: 'replay', label: { tr: 'Kayıtları yükle', en: 'Load events' } },
        { id: 'e2', from: 'replay', to: 'act', label: { tr: 'Yeni adım', en: 'New step' } },
        { id: 'e3', from: 'act', to: 'history', label: { tr: 'Sonucu yaz', en: 'Append result' } },
        { id: 'e4', from: 'act', to: 'comp', label: { tr: 'İş hatası', en: 'Business error' } },
      ],
      steps: [
        {
          label: { tr: 'Çökme Sonrası Tekrar Oynatma', en: 'Crash Recovery via Replay' },
          description: {
            tr: 'Yeni Worker, Event History’deki kayıtları okur ve tamamlanmış adımları yeniden çağırmadan tam kaldığı satıra ilerler.',
            en: 'A fresh worker replays Event History, skipping completed external calls until reaching the unfinished frontier.',
          },
          activeNodeIds: ['history', 'replay'],
          activeEdgeIds: ['e1'],
        },
        {
          label: { tr: 'Yeni Activity ve Kayıt', en: 'Execute & Persist Activity' },
          description: {
            tr: 'Sıradaki Activity idempotency anahtarıyla çalışır ve sonucu bir sonraki çökme ihtimaline karşı Event History’ye yazılır.',
            en: 'The next Activity executes with an idempotency key and durably appends its output back to Event History.',
          },
          activeNodeIds: ['replay', 'act', 'history'],
          activeEdgeIds: ['e2', 'e3'],
        },
        {
          label: { tr: 'LIFO Telafi Geri Alması', en: 'LIFO Compensation Rollback' },
          description: {
            tr: 'Kalıcı bir hata durumunda kayıtlı telafi Activity’leri ters sırayla güvenle çalıştırılır.',
            en: 'On unrecoverable failure, registered compensating Activities unwind in reverse LIFO order.',
          },
          activeNodeIds: ['act', 'comp'],
          activeEdgeIds: ['e4'],
        },
      ],
    },
  },
  {
    id: 'hexagonal-ports-adapters',
    parentId: 'dependency-injection-ioc',
    pillarId: 'programming',
    depth: 5,
    title: {
      tr: 'Heksagonal Mimari (Ports & Adapters ve Bağımlılık Tersine Çevirme)',
      en: 'Hexagonal Architecture (Ports, Adapters & Dependency Inversion)',
    },
    shortSummary: {
      tr: 'İş kurallarının merkezini veritabanı, HTTP çatısı ve harici servislerden soyutlayarak test edilebilir ve değiştirilebilir kılan mimari.',
      en: 'Isolating core domain logic inside explicit Ports so HTTP, databases, and external APIs plug in safely as swappable Adapters.',
    },
    tags: ['hexagonal', 'ports-and-adapters', 'clean-architecture', 'ddd', 'dependency-inversion'],
    intuition: {
      explanation: {
        tr: 'Pek çok yazılım projesi ilk başlarda hızlı ilerler: veritabanı sorguları doğrudan HTTP denetleyicilerinin içine yazılır, ödeme kütüphanesinin özel veri modelleri iş kurallarının içinde dolaşır. Ancak bir yıl sonra veritabanını değiştirmek, aynı iş mantığını bir de kuyruk işçisinden tetiklemek veya veritabanı açmadan tek bir fatura kuralını test etmek istediğinde sistemin kaskatı kesildiğini fark edersin.\n\n**Heksagonal Mimari (Ports & Adapters)**, uygulamanın kalbini yani saf iş kurallarını korumalı bir altıgenin ortasına yerleştirir. Çekirdek kod "ben PostgreSQL mi kullanıyorum, yoksa REST API üzerinden mi çağrıldım?" sorusunu hiç bilmez; yalnızca kendi iç dilini ve iş kurallarını tanır.\n\nDış dünyayla iletişim ise altıgenin kenarlarındaki prizler üzerinden kurulur. Bir kapı dışarıdan gelen istekleri (web isteği, CLI komutu, mesaj kuyruğu) içeri alırken, diğer kapılar çekirdeğin dışarıya ihtiyaç duyduğu işleri (kayıt saklama, ödeme çekme, bildirim atma) soyut arayüzler olarak tanımlar.\n\nBu sayede aynı iş çekirdeğine bir gün test için bellek içi sahte bir adaptör, ertesi gün canlı PostgreSQL veya gRPC adaptörü takılabilir—çünkü dış katmanlar çekirdeğe uyum sağlar, çekirdek asla dış araçların keyfine göre eğilip bükülmez.',
        en: 'Many projects start fast by mixing SQL queries directly into HTTP controllers and passing third-party SDK objects straight through core business rules. A year later, trying to trigger that same logic from a message queue, swap databases, or unit-test one pricing rule without booting Postgres reveals that everything is welded together.\n\n**Hexagonal Architecture (Ports & Adapters)** draws a protective boundary around your pure business domain. The core inside the hexagon neither knows nor cares whether a request arrived via REST, CLI, or Kafka, nor whether records live in Postgres, DynamoDB, or RAM.\n\nCommunication crosses the boundary exclusively through clean **Ports**—purpose-built interfaces owned by the domain itself. Driving ports expose how external callers invoke use cases, while driven ports define what the domain needs from outside storage or external services.\n\nConcrete **Adapters** live strictly outside the boundary and translate external formats into pure domain types. You can snap in blazing-fast in-memory fakes for tests and Postgres or gRPC adapters for production without touching a single line of business rules.',
      },
      analogy: {
        title: { tr: 'Evrensel Priz ve Ülke Fişi Adaptörleri', en: 'Standard Wall Socket vs Country Travel Adapters' },
        story: {
          tr: 'Dizüstü bilgisayarının iç devresi (Çekirdek) hangi ülkede olduğunu umursamaz; USB-C girişinden (Port) standart güç ister. İngiltere’ye veya Japonya’ya gittiğinde bilgisayarın anakartını sökmezsin, sadece dışarıdan ucuz bir priz adaptörü (Adapter) takarsın.',
          en: 'Your laptop motherboard (Core Domain) only expects standard USB-C power (a Port). When traveling to London or Tokyo, you never rewire the motherboard—you just snap on a cheap external plug Adapter.',
        },
      },
    },
    engineering: {
      explanation: {
        tr: 'Alistair Cockburn tarafından ortaya konan **Ports & Adapters** mimarisi, geleneksel katmanlı mimarinin (`UI → Service → Repository/DB`) bağımlılık oklarını **Dependency Inversion Principle (DIP)** ile tersine çevirir. Geleneksel tasarımda iş katmanı doğrudan veri erişim katmanına bağımlıdır; Heksagonal tasarımda ise hem **Domain** (çekirdek varlıklar ve saf kurallar) hem **Application** (kullanım senaryoları / Use Cases) katmanları merkezdedir ve dış dünyaya hiçbir ithalat (`import`) bağımlılığı taşımaz.\n\nAltıgenin iki tür arayüzü vardır. **Driving (Primary) Ports**, uygulamayı tetikleyen giriş sözleşmeleridir (ör. `PlaceOrderUseCase` arayüzü); **HTTP Controller**, **GraphQL Resolver**, **CLI Command** veya **Kafka Consumer** birer **Driving Adapter** olarak gelen JSON/Protobuf verisini doğrular, çekirdek komut nesnesine çevirir ve bu Portu çağırır. **Driven (Secondary) Ports** ise çekirdeğin dışarıya ihtiyaç duyduğu çıkış arayüzleridir (ör. `OrderRepository`, `PaymentGateway`); **PostgresOrderAdapter** veya **StripePaymentAdapter** bu Portu uygular.\n\nBuradaki altın kural **Bağımlılık Yönü (Dependency Rule)** ve **Anti-Corruption Layer (ACL)** disiplinidir: her kaynak kod bağımlılığı mutlaka dışarıdan içeriye doğru akmalıdır. Bir PostgreSQL adaptörü çekirdeğin `OrderRepository` arayüzünü `import` eder ve SQL satırlarını çekirdeğin `Order` nesnesine dönüştürür; buna karşılık çekirdek asla `pg`, `TypeORM @Entity`, `Express Request` veya `Stripe.Charge` tiplerini görmez. Böylece dış kütüphane şeması değiştiğinde bozulma yalnızca o tek **Adapter** dosyasıyla sınırlı kalır.\n\nBu ayrım **Test Piramidi** üzerinde muazzam etki yaratır: kullanım senaryolarının %90’ı gerçek veritabanı ve Docker konteyneri ayağa kaldırmadan **In-Memory Fake Adapter** ile milisaniyede test edilirken, yalnızca adaptör sözleşmelerinin gerçek SQL ve ağ davranışını doğrulamak için az sayıda **Contract / Integration Test** yazılır. Büyük monolitlerde her iş alanını (**Bounded Context**) ayrı birer küçük altıgen olarak kurgulamak, ileride mikroservislere bölmeyi de mekanik bir adaptör değişimine indirger.',
        en: 'Introduced by Alistair Cockburn, **Ports & Adapters** flips the classic layered dependency chain (`UI → Service → DB`) using the **Dependency Inversion Principle (DIP)**. Instead of business logic importing database models, the **Core Domain** and **Application Use Cases** sit at the center with zero imports pointing outward to frameworks, ORMs, or transport SDKs.\n\nThe boundary exposes two symmetric sides. **Driving (Primary) Ports** define inbound application capabilities (e.g., an `OrderService` interface), invoked by **Driving Adapters** such as REST controllers, gRPC handlers, CLI runners, or Kafka consumers after parsing external payloads into domain commands. **Driven (Secondary) Ports** define outbound needs owned by the core (e.g., `OrderRepository`, `PaymentGateway`), implemented externally by **Driven Adapters** like `PostgresOrderAdapter` or `StripeAdapter`.\n\nEnforcing the **Dependency Rule** alongside an **Anti-Corruption Layer (ACL)** keeps vendor leakage out: every source-code import points strictly inward. `PostgresOrderAdapter` imports the core `OrderRepository` interface and maps SQL rows or ORM entities into pure domain structs, while the core never touches `Request`, `@Entity`, or `Stripe.Charge` types. Swapping ORMs or vendor APIs stays trapped inside one adapter file.\n\nIn testing, Hexagonal Architecture transforms slow test suites: core use cases run in microseconds against deterministic **In-Memory Fake Adapters**, while narrow **Contract Tests** verify real SQL queries and HTTP serialization exclusively at the adapter edges. When a modular monolith organizes each **Bounded Context** as its own hexagon, extracting one into an independent service later merely swaps an in-process adapter for a network adapter.',
      },
      complexityOrMetrics: {
        tr: 'Saf çekirdek birim testleri DB/Docker olmadan `< 1 ms` çalışır; bağımlılık yönü ESLint/ArchUnit/TS-Arch kurallarıyla CI’da `%100` otomatik denetlenebilir.',
        en: 'Pure domain use-case tests execute in `< 1 ms` without Docker/DB; inward dependency rules can be enforced `100%` automatically in CI via ArchUnit or boundary linters.',
      },
      whenToUse: {
        useWhen: {
          tr: 'Zengin ve sık değişen iş kurallarına sahip ürün çekirdeklerinde, birden fazla giriş kanalı (REST + Kuyruk + CLI) olan servislerde ve uzun ömürlü modüler monolitlerde uygula.',
          en: 'Use for domain-rich backends with evolving business rules, multi-channel entry points (HTTP + Queue + CLI), and long-lived modular monoliths.',
        },
        avoidWhen: {
          tr: 'Hiçbir karmaşık iş mantığı içermeyen basit CRUD veri taşıyıcılarında veya kısa ömürlü prototiplerde her tablo için 4 katmanlı arayüz ve DTO eşleyici yazarak aşırı mühendislik yapma.',
          en: 'Avoid forcing Ports, Adapters, and multi-layer DTO mappers onto simple pass-through CRUD APIs or disposable prototypes.',
        },
      },
      tradeoffs: {
        tr: 'Test edilebilirliği, esnekliği ve modülerliği en üst düzeye çıkarır ama her veri akışında Domain ↔ Persistence nesne dönüşümü (**Mapping Boilerplate**) ve ekstra dosya sayısı yaratır.',
        en: 'Maximizes test speed, framework independence, and modularity at the cost of extra interfaces and Domain-to-Persistence mapping boilerplate.',
      },
      pitfall: {
        tr: 'ORM/veritabanı anotasyonlarını (`@Entity`, SQL kolon tipleri) veya HTTP hata kodlarını doğrudan Domain nesnelerinin üzerine koymak Heksagonal sınırı kağıt üstünde bırakıp mimariyi tekrar veritabanına kilitler.',
        en: 'Slapping ORM `@Entity` decorators or HTTP status codes straight onto Domain entities leaks infrastructure inward and defeats the entire boundary.',
      },
    },
    examples: [
      {
        name: 'Modular Monoliths in FinTech & E-Commerce',
        category: 'Backend Architecture',
        usage: {
          tr: 'Ödeme sağlayıcısı veya muhasebe motoru değiştiğinde yalnızca ilgili Driven Adapter güncellenir; çekirdek defter tutma kuralları dokunulmadan kalır.',
          en: 'Swapping payment gateways or ledger databases requires modifying only the outer Driven Adapter while core accounting rules remain untouched.',
        },
        alternatives: [
          {
            name: 'Vertical Slice Architecture',
            note: {
              tr: 'Her özelliği (CreateOrder, GetOrder) katmanlar yerine tek klasörde toplar; iş mantığı daha az katmanlı ama daha hızlı geliştirilen CRUD/CQRS servislerinde tercih edilir.',
              en: 'Groups code by feature slice rather than concentric layers, cutting boilerplate when complex domain isolation is unnecessary.',
            },
          },
        ],
      },
      {
        name: 'Kubernetes Controllers / Multi-Cloud CLIs',
        category: 'Infrastructure Tooling',
        usage: {
          tr: 'Çekirdek mutabakat döngüsü aynı Port üzerinden çalışırken AWS, GCP veya test ortamı için farklı bulut adaptörleri takılır.',
          en: 'Reconciliation logic targets abstract cloud Ports while AWS, GCP, and local mock adapters plug in externally.',
        },
      },
    ],
    prerequisites: ['dependency-injection-ioc', 'solid-patterns'],
    crossLinks: [
      {
        targetId: 'monolith-microservices',
        relation: { tr: 'Heksagonal sınırlar modüler monolit içinde her modülü temizce ayırır', en: 'Hexagonal boundaries keep bounded contexts isolated inside a modular monolith' },
      },
      {
        targetId: 'saga-compensation-temporal',
        relation: { tr: 'Workflow/Queue tetikleyicileri çekirdeği çağıran birer Driving Adapter olarak konumlanır', en: 'Workflow engines and queue consumers plug into the core cleanly as Driving Adapters' },
      },
    ],
    keyTakeaways: [
      { tr: 'Tüm kaynak kod bağımlılıkları dışarıdan (Adapter) içeriye (Domain Port) doğru akmalıdır.', en: 'Every source dependency must point strictly inward from Adapters toward Domain Ports.' },
      { tr: 'Portlar dış kütüphaneye değil Domain’in kendi ihtiyaç ve diline göre tasarlanır.', en: 'Ports are owned and named by the Domain, never shaped after a vendor SDK or SQL schema.' },
      { tr: 'Basit CRUD için değil, koruma değeri yüksek karmaşık iş kuralları için en yüksek getiriyi verir.', en: 'Save Hexagonal boundaries for rich business logic; avoid boilerplate on trivial CRUD.' },
    ],
    codeSnippet: {
      language: 'ts',
      title: { tr: 'Driven Port (Domain İçi) & Swappable Adapter (Dış Katman)', en: 'Domain-Owned Port & Swappable External Adapter' },
      code: `// --- Inside Core Domain (Zero external imports) ---
export interface OrderRepository {
  save(order: Order): Promise<void>;
}
export class PlaceOrderUseCase {
  constructor(private readonly repo: OrderRepository) {}
  async execute(cmd: PlaceOrderCmd) {
    const order = Order.create(cmd);
    await this.repo.save(order);
  }
}

// --- Outside Adapter (Imports Core Port & Postgres SDK) ---
export class PostgresOrderAdapter implements OrderRepository {
  async save(order: Order) { /* map Order -> SQL INSERT */ }
}`,
    },
    visual: {
      type: 'compare',
      leftTitle: { tr: 'Klasik Katmanlı Mimari', en: 'Traditional Layered Architecture' },
      rightTitle: { tr: 'Heksagonal Mimari (Ports & Adapters)', en: 'Hexagonal (Ports & Adapters)' },
      rows: [
        {
          aspect: { tr: 'Bağımlılık Yönü', en: 'Dependency Direction' },
          left: { tr: 'İş Katmanı → Veritabanı/ORM katmanına doğrudan bağımlı', en: 'Business Layer directly depends on Database/ORM' },
          right: { tr: 'Adaptör → Çekirdeğin tanımladığı Port arayüzüne bağımlı (DIP)', en: 'Adapters depend inward on Domain-owned Ports (DIP)' },
        },
        {
          aspect: { tr: 'Test Hızı', en: 'Unit Testing' },
          left: { tr: 'Çoğunlukla DB/ORM mock’u veya konteyner gerektirir', en: 'Often requires DB/ORM mocks or test containers' },
          right: { tr: 'Çekirdek In-Memory Fake ile DB’siz `< 1 ms` test edilir', en: 'Core tests run `< 1 ms` via pure In-Memory Fakes' },
        },
        {
          aspect: { tr: 'Araç Değişimi', en: 'Swapping Vendors' },
          left: { tr: 'ORM veya SDK tipleri iş koduna sızdığı için zordur', en: 'Hard because ORM or SDK types leak into business code' },
          right: { tr: 'Yalnızca dış Adaptör dosyası değişir, çekirdek korunur', en: 'Swap only the outer Adapter; zero edits to core logic' },
        },
      ],
    },
  },
];
